/**
 * record-html.mjs — record a standalone HTML page (with CSS animation) to MP4.
 *
 *   node record-html.mjs --file demo/starter/lb-anim.html --seconds 8 --out lb-anim.mp4
 *
 * No Slidev needed: opens the HTML in headless Chromium, records the live
 * animation for N seconds, then encodes an MP4 with ffmpeg.
 */
import { chromium } from 'playwright-chromium'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = {}
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a.startsWith('--')) {
    const next = process.argv[i + 1]
    if (next && !next.startsWith('--')) { args[a.slice(2)] = next; i++ }
    else args[a.slice(2)] = true
  }
}

const FILE = resolve(args.file)
const SECONDS = parseFloat(args.seconds || '8')
const SIZE = (args.size || '1920x1080').split('x').map(Number)
const OUT = resolve(args.out || 'html-animation.mp4')
const URL = args.url || pathToFileURL(FILE).href

const tmp = mkdtempSync(join(tmpdir(), 'html-rec-'))
console.log(`[rec] ${URL}  →  recording ${SECONDS}s at ${SIZE[0]}x${SIZE[1]}`)

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({
  viewport: { width: SIZE[0], height: SIZE[1] },
  recordVideo: { dir: tmp, size: { width: SIZE[0], height: SIZE[1] } },
  deviceScaleFactor: 1,
})
const page = await context.newPage()
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
await page.waitForTimeout(SECONDS * 1000)
const video = page.video()
await context.close()
await browser.close()
const webm = await video.path()

console.log('[rec] encoding MP4 with ffmpeg ...')
const ff = spawnSync('ffmpeg', [
  '-y', '-i', webm,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
  OUT,
], { stdio: ['ignore', 'ignore', 'inherit'] })

rmSync(tmp, { recursive: true, force: true })
if (ff.status === 0 && existsSync(OUT)) console.log(`\n  ✓ done → ${OUT}`)
else { console.error('\n  ✗ ffmpeg failed'); process.exit(1) }
