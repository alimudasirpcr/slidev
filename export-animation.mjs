/**
 * export-animation.mjs — record a LIVE Slidev deck (with its animations) to MP4.
 *
 * The built-in `slidev export` only screenshots slides (static). This records the
 * real browser playing the deck — CSS animations, v-click reveals, flowing packets —
 * then encodes an MP4 with ffmpeg.
 *
 * PREREQ: start Slidev first (in another terminal), e.g.:
 *     cd demo/starter && npx slidev load-balancer-animated.md --port 3030
 *   (or run your deck-router, which serves Slidev on :3030)
 *
 * USAGE:
 *     node export-animation.mjs --frames 4 --hold 4000 --out load-balancer.mp4
 *     node export-animation.mjs --url http://localhost:3030 --start 1 --frames 4 --hold 4000
 *     node export-animation.mjs --narration demo/starter/<slug>-narration.json --out out.mp4
 *
 * OPTIONS:
 *   --url        base URL of the running Slidev   (default http://localhost:3030)
 *   --start      first slide number               (default 1)
 *   --frames     total frames = slides + v-clicks (REQUIRED unless --narration given)
 *   --hold       ms to dwell on each frame        (default 4000)
 *   --narration  path to <slug>-narration.json → time each frame to its narration
 *                (words / ~2.6 wps, min 1.8s) instead of a fixed --hold
 *   --size       WxH of the video                 (default 1920x1080)
 *   --out        output .mp4 path                  (default ./deck-animation.mp4)
 *   --headed     show the browser (default headless)
 */

import { chromium } from 'playwright-chromium'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, existsSync, readFileSync, rmSync, renameSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

// ── parse args ──────────────────────────────────────────────
const args = {}
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a.startsWith('--')) {
    const key = a.slice(2)
    const next = process.argv[i + 1]
    if (next && !next.startsWith('--')) { args[key] = next; i++ }
    else args[key] = true
  }
}

const URL_BASE = (args.url || 'http://localhost:3030').replace(/\/$/, '')
const START = parseInt(args.start || '1', 10)
const SIZE = (args.size || '1920x1080').split('x').map(Number)
const HOLD = parseInt(args.hold || '4000', 10)
const OUT = resolve(args.out || 'deck-animation.mp4')
const HEADLESS = !args.headed

// per-frame durations: from narration JSON, or a uniform hold
let holds = null
let frames = args.frames ? parseInt(args.frames, 10) : null
if (args.narration) {
  const data = JSON.parse(readFileSync(resolve(args.narration), 'utf8'))
  const wps = 2.6 // spoken words per second
  holds = data.slides.map(s => Math.max(1800, Math.round((String(s.narration_text).split(/\s+/).length / wps) * 1000)) + 400)
  frames = holds.length
  console.log(`[export] narration: ${frames} frames, total ~${Math.round(holds.reduce((a, b) => a + b, 0) / 1000)}s`)
}
if (!frames) { console.error('ERROR: pass --frames N (or --narration <file>)'); process.exit(1) }
if (!holds) holds = Array.from({ length: frames }, () => HOLD)

// ── record ──────────────────────────────────────────────────
const tmp = mkdtempSync(join(tmpdir(), 'slidev-rec-'))
console.log(`[export] recording ${frames} frames from ${URL_BASE}/${START} at ${SIZE[0]}x${SIZE[1]} ...`)

const browser = await chromium.launch({ headless: HEADLESS })
const context = await browser.newContext({
  viewport: { width: SIZE[0], height: SIZE[1] },
  recordVideo: { dir: tmp, size: { width: SIZE[0], height: SIZE[1] } },
  deviceScaleFactor: 1,
})
const page = await context.newPage()
await page.goto(`${URL_BASE}/${START}`, { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(1200) // let fonts/first paint settle
await page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {}) // focus for key nav

for (let f = 0; f < frames; f++) {
  await page.waitForTimeout(holds[f])           // dwell on this frame (animation plays)
  if (f < frames - 1) await page.keyboard.press('ArrowRight') // advance to next frame
}

const video = page.video()
await context.close()      // finalizes the .webm
await browser.close()
const webm = await video.path()

// ── encode to mp4 ───────────────────────────────────────────
console.log('[export] encoding MP4 with ffmpeg ...')
const ff = spawnSync('ffmpeg', [
  '-y', '-i', webm,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
  OUT,
], { stdio: ['ignore', 'ignore', 'inherit'] })

rmSync(tmp, { recursive: true, force: true })

if (ff.status === 0 && existsSync(OUT)) {
  console.log(`\n  ✓ done → ${OUT}`)
} else {
  console.error('\n  ✗ ffmpeg failed. Is ffmpeg on PATH? (the raw .webm was in the temp dir)')
  process.exit(1)
}
