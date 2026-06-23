/**
 * Deck Router — Serves an index page listing all slide decks.
 * Click any deck to switch the running Slidev instance to that file.
 *
 * Usage:
 *   node deck-router.mjs              # defaults to port 3030
 *   node deck-router.mjs 4040         # custom port
 *
 * Environment:
 *   SLIDEV_PORT  — internal Slidev port (default 3031)
 *   DECKS_DIR    — where .md slide files live (default ./demo/starter)
 */

import { readdir } from 'node:fs/promises'
import { resolve, basename, relative, sep } from 'node:path'
import { spawn, execSync } from 'node:child_process'
import { createServer, request as httpRequest } from 'node:http'

// ── config ──────────────────────────────────────────────────────
const ROUTER_PORT = parseInt(process.argv[2] || process.env.ROUTER_PORT || '3030', 10)
const SLIDEV_PORT = parseInt(process.env.SLIDEV_PORT || '3031', 10)
const DECKS_DIR   = resolve(process.env.DECKS_DIR || './demo/starter')

// Episode numbers shown as a badge in the UI (keyed by deck slug / leaf name).
// Decks with a code also sort by it inside their folder, so they read in order.
const EPISODE = {
  // Harness Engineering
  'harness-engineering': 'HARNESS',
  // Agentic AI (beginner course)
  'agentic-ai-for-beginners': 'AGENTIC',
  // n8n build course
  'n8n-invoice-to-pay-agent': 'N8N',
  // Microsoft Agent Framework
  'ms-agent-framework-getting-started': 'MSAF',
  // CS concepts
  'concurrency-parallelism-async': 'CONC',
  // AI news / explainers
  'subq-breakthrough-or-hype': 'SUBQ',
  // Vectors by hand (math)
  'vector-operations': 'VEC',
  // ReAct explained with the detective analogy
  'react-detective': 'REACT',
  // Backpropagation (3blue1brown, slate theme)
  'backpropagation': 'BP',
  // Backpropagation — granular math build (slate theme, layer by layer)
  'backprop-calculus': 'BPC',
  // Backpropagation — "who's to blame?" original intuition (slate theme, credit-assignment angle)
  'backprop-blame': 'BPB',
  // Multi-Agent Systems Explained (teal-trust theme, white/teal/coral)
  'multi-agent-systems': 'MAS',
  // "What is X? — explained with an analogy" agentic-AI slate series
  'agentic-architecture': 'AG01', 'agent-orchestration': 'AG02', 'rew00': 'AG03',
  'agent-development-lifecycle': 'AG04', 'multi-agent-system': 'AG05', 'agentgpt': 'AG06',
  'babyagi': 'AG07', 'langchain': 'AG08', 'langgraph': 'AG09', 'agentic-automation': 'AG10',
  // Docker Explained
  'docker-why-containers': 'DK01', 'docker-vms-vs-containers': 'DK02', 'docker-what-is-a-container': 'DK03',
  'docker-images-vs-containers': 'DK04', 'docker-image-layers': 'DK05', 'docker-the-dockerfile': 'DK06',
  'docker-build-run-ship': 'DK07', 'docker-registries-hub': 'DK08', 'docker-volumes-data': 'DK09',
  'docker-networking': 'DK10', 'docker-compose': 'DK11', 'docker-to-orchestration': 'DK12',
  // System Design Explained
  'sd-client-server': 'SD01', 'sd-latency-throughput': 'SD02', 'sd-availability': 'SD03',
  'sd-scalability': 'SD04', 'sd-load-balancing': 'SD05', 'sd-caching': 'SD06',
  'sd-proxies': 'SD07', 'sd-hashing-consistent': 'SD08', 'sd-cap-theorem': 'SD09',
  'sd-microservices': 'SD10',
  // Kubernetes Explained
  'kubernetes-why-orchestration': 'K01', 'kubernetes-cluster-architecture': 'K02', 'kubernetes-pods': 'K03',
  'kubernetes-deployments': 'K04', 'kubernetes-self-healing-rollouts': 'K05', 'kubernetes-scaling': 'K06',
  'kubernetes-services': 'K07', 'kubernetes-ingress': 'K08', 'kubernetes-config-secrets': 'K09',
  'kubernetes-storage-volumes': 'K10', 'kubernetes-namespaces-labels': 'K11', 'kubernetes-kubectl-manifests': 'K12',
  'kubernetes-scheduling-reconciliation': 'K13', 'kubernetes-when-to-use': 'K14',
}

let slidevProc  = null
let currentDeck = null
let slidevReady = false
let switching   = false

// ── deck discovery ──────────────────────────────────────────────
// Decks may live at the top level OR grouped into per-series subfolders
// (e.g. docker/, system-design/). We walk recursively, skipping config/
// asset dirs, and use the posix-relative path (minus .md) as the deck name
// so the switch route /deck/<series>/<slug> resolves correctly.
const IGNORE_DIRS = new Set([
  'node_modules', 'backups', 'components', 'layouts', 'pages', 'public',
  'setup', 'snippets', 'styles', 'theme', 'dist',
])

async function walkDecks(dir) {
  const out = []
  const entries = await readdir(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = resolve(dir, e.name)
    if (e.isDirectory()) {
      if (IGNORE_DIRS.has(e.name) || e.name.startsWith('.')) continue
      out.push(...await walkDecks(full))
    }
    else if (e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md') {
      const rel = relative(DECKS_DIR, full).split(sep).join('/')
      out.push({ file: rel, name: rel.replace(/\.md$/, '') })
    }
  }
  return out
}

async function getDecks() {
  const decks = await walkDecks(DECKS_DIR)
  return decks.sort((a, b) => a.name.localeCompare(b.name))
}

// ── Slidev process management ────────────────────────────────────
function killSlidev() {
  return new Promise(resolve => {
    if (!slidevProc || slidevProc.exitCode !== null) {
      slidevProc = null
      return resolve()
    }
    slidevProc.kill('SIGTERM')
    const timeout = setTimeout(() => {
      if (slidevProc) slidevProc.kill('SIGKILL')
      resolve()
    }, 5000)
    slidevProc.on('exit', () => { clearTimeout(timeout); slidevProc = null; resolve() })
  })
}

async function startSlidev(deckFile) {
  await killSlidev()
  slidevReady = false
  currentDeck  = deckFile

  const entry = resolve(DECKS_DIR, deckFile)
  console.log(`▶ Starting Slidev: ${deckFile} on port ${SLIDEV_PORT}`)

  slidevProc = spawn('npx', ['slidev', entry, `--port=${SLIDEV_PORT}`, '--open=false', '--remote', '--log=warn'], {
    cwd: DECKS_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true,
    env: { ...process.env, FORCE_COLOR: '0' }
  })

  slidevProc.stdout.on('data', d => {
    const msg = d.toString()
    if (msg.includes('localhost') || msg.includes('running')) slidevReady = true
  })
  slidevProc.stderr.on('data', d => {
    const msg = d.toString()
    if (msg.includes('localhost') || msg.includes('running')) slidevReady = true
  })
  slidevProc.on('exit', code => {
    if (currentDeck === deckFile) { slidevReady = false; slidevProc = null }
    console.log(`⏹ Slidev exited (code ${code})`)
  })

  // Wait up to 30s for Slidev to be ready
  for (let i = 0; i < 60; i++) {
    if (slidevReady) return true
    await new Promise(r => setTimeout(r, 500))
  }
  // Fallback: assume ready after 30s even without signal
  slidevReady = true
  return true
}

// ── HTML index page ─────────────────────────────────────────────
function renderIndex(decks) {
  // Group decks by their top-level folder (e.g. "docker", "system-design").
  // Decks with no folder fall into the "" (ungrouped) bucket.
  const groups = new Map()
  for (const d of decks) {
    const slash = d.name.indexOf('/')
    const folder = slash === -1 ? '' : d.name.slice(0, slash)
    const leaf   = slash === -1 ? d.name : d.name.slice(slash + 1)
    if (!groups.has(folder)) groups.set(folder, [])
    groups.get(folder).push({ ...d, leaf })
  }
  // Named folders first (alphabetical), ungrouped bucket last.
  const folderNames = [...groups.keys()].sort((a, b) =>
    a === '' ? 1 : b === '' ? -1 : a.localeCompare(b))

  // Which folder holds the currently-live deck? (expanded by default)
  const activeDeck = decks.find(d => d.file === currentDeck)
  const activeFolder = activeDeck
    ? (activeDeck.name.includes('/') ? activeDeck.name.split('/')[0] : '')
    : null

  const openBtnFor = isActive => isActive
    ? `<a href="http://localhost:${SLIDEV_PORT}" target="_blank" rel="noopener" class="btn-open" title="Open presentation in new tab">
         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
         Open
       </a>`
    : ''

  const treeHtml = folderNames.map(folder => {
    const label = folder === '' ? 'ungrouped' : folder
    const isOpen = folder === activeFolder
    // Sort by episode code when present (DK01, SD01…), else alphabetical.
    const items = groups.get(folder).slice().sort((a, b) => {
      const ca = EPISODE[a.leaf], cb = EPISODE[b.leaf]
      if (ca && cb) return ca.localeCompare(cb)
      if (ca) return -1
      if (cb) return 1
      return a.leaf.localeCompare(b.leaf)
    })
    const rows = items.map(d => {
      const isActive = currentDeck === d.file
      const ep = EPISODE[d.leaf]
      const epBadge = ep ? `<span class="ep">${ep}</span>` : ''
      const liveBadge = isActive ? `<span class="badge-live">LIVE</span>` : ''
      return `<div class="deck-row${isActive ? ' active' : ''}" data-name="${d.name}" data-ep="${ep || ''}">
        ${epBadge}<a href="/deck/${d.name}" class="deck-link">${d.leaf}</a>${liveBadge}
        ${openBtnFor(isActive)}
      </div>`
    }).join('\n')
    return `<div class="folder${isOpen ? ' open' : ''}" data-folder="${label}">
      <button class="folder-head" type="button">
        <span class="chev">▸</span>
        <span class="folder-name">${label}</span>
        <span class="folder-count">${items.length}</span>
      </button>
      <div class="folder-body">${rows}</div>
    </div>`
  }).join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FRONTTECH — Slide Decks</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { background:#0A0E24; color:#E8ECF4; font-family:'Segoe UI',system-ui,sans-serif; min-height:100vh; display:flex; flex-direction:column; align-items:center; padding:60px 24px 40px; }

    h1 { font-size:28px; font-weight:700; margin-bottom:8px; }
    h1 span.brand { color:#2AA7E1; }
    .sub { color:#7B8DB5; font-size:15px; margin-bottom:32px; }

    /* ── search bar ─────────────────────────────── */
    .search-wrap { width:100%; max-width:720px; margin-bottom:28px; position:relative; }
    .search-wrap input {
      width:100%; padding:14px 20px 14px 50px;
      background:rgba(33,45,93,.55); border:1px solid rgba(42,167,225,.25);
      border-radius:14px; color:#E8ECF4; font-size:16px;
      font-family:'Segoe UI',system-ui,sans-serif;
      outline:none; transition:border-color .2s, box-shadow .2s;
    }
    .search-wrap input:focus {
      border-color:rgba(42,167,225,.6);
      box-shadow:0 0 0 3px rgba(42,167,225,.12);
    }
    .search-wrap input::placeholder { color:#6B7BA3; }
    .search-icon {
      position:absolute; left:18px; top:50%; transform:translateY(-50%);
      width:20px; height:20px; color:#6B7BA3; pointer-events:none;
    }
    .search-count { color:#6B7BA3; font-size:13px; margin-top:8px; min-height:20px; }

    /* ── folder tree ────────────────────────────── */
    .tree { width:100%; max-width:720px; }
    a:hover { text-decoration:underline !important; }

    .folder {
      border:1px solid rgba(255,255,255,.07); border-radius:12px;
      margin-bottom:10px; overflow:hidden; background:rgba(33,45,93,.22);
    }
    .folder-head {
      width:100%; display:flex; align-items:center; gap:10px;
      padding:14px 18px; background:none; border:none; cursor:pointer;
      color:#E8ECF4; font-size:16px; font-weight:700;
      font-family:inherit; text-align:left;
    }
    .folder-head:hover { background:rgba(42,167,225,.06); }
    .chev { display:inline-block; transition:transform .15s; color:#5CC0F0; font-size:12px; width:12px; }
    .folder.open > .folder-head .chev,
    .folder.force-open > .folder-head .chev { transform:rotate(90deg); }
    .folder-name { letter-spacing:.2px; }
    .folder-count {
      margin-left:auto; background:rgba(42,167,225,.15); color:#5CC0F0;
      border-radius:999px; padding:2px 11px; font-size:13px; font-weight:600;
    }
    .folder-body { display:none; padding:2px 0 8px; }
    .folder.open > .folder-body,
    .folder.force-open > .folder-body { display:block; }
    .folder.search-hide { display:none; }

    .deck-row {
      display:flex; align-items:center; gap:0;
      padding:9px 18px 9px 42px; border-top:1px solid rgba(255,255,255,.04);
    }
    .deck-row:hover { background:rgba(42,167,225,.06); }
    .deck-row.hidden { display:none; }
    .deck-row.active { background:rgba(42,167,225,.08); }
    .ep {
      flex:0 0 auto; margin-right:12px; min-width:46px; text-align:center;
      font-family:'Consolas','SF Mono',monospace; font-size:12px; font-weight:700;
      letter-spacing:.5px; color:#0A0E24; background:#5CC0F0;
      border-radius:6px; padding:2px 7px;
    }
    .deck-link { color:#2AA7E1; text-decoration:none; font-weight:600; font-size:15px; }

    .badge-live {
      background:#2AA7E1; color:#0A0E24; padding:2px 10px;
      border-radius:999px; font-size:13px; font-weight:700; margin-left:12px;
    }
    .btn-open {
      display:inline-flex; align-items:center; gap:6px; margin-left:auto;
      padding:6px 16px; border-radius:999px;
      background:rgba(42,167,225,.12); border:1px solid rgba(42,167,225,.45);
      color:#5CC0F0; font-size:13px; font-weight:600;
      text-decoration:none !important; transition:background .15s, border-color .15s;
      white-space:nowrap;
    }
    .btn-open:hover {
      background:rgba(42,167,225,.22) !important;
      border-color:rgba(42,167,225,.7);
      text-decoration:none !important;
    }
    .footer { margin-top:40px; color:#6B7BA3; font-size:13px; }

    /* ── toast ──────────────────────────────────── */
    .switch-msg {
      position:fixed; top:20px; left:50%; transform:translateX(-50%);
      background:rgba(42,167,225,.15); border:1px solid rgba(42,167,225,.4);
      color:#5CC0F0; padding:10px 24px; border-radius:12px;
      font-size:14px; display:none; z-index:100;
    }
  </style>
</head>
<body>
  <div id="switchMsg" class="switch-msg">Switching deck…</div>

  <h1><span class="brand">FRONTTECH</span> Slide Decks</h1>
  <p class="sub">Click a <strong>folder</strong> to expand it, then click a <strong>deck</strong> to make it LIVE — then <strong>Open</strong> to view it.</p>

  <div class="search-wrap">
    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <input id="searchBox" type="text" placeholder="Search decks…  (folders auto-expand)" autocomplete="off" />
    <div id="searchCount" class="search-count"></div>
  </div>

  <div class="tree" id="deckTree">${treeHtml}</div>
  <p class="footer">Deck router · <span id="visibleCount">${decks.length}</span> of ${decks.length} decks · Port ${ROUTER_PORT}</p>

  <script>
    const box = document.getElementById('searchBox');
    const folders = Array.from(document.querySelectorAll('.folder'));
    const rows = Array.from(document.querySelectorAll('.deck-row'));
    const countEl = document.getElementById('searchCount');
    const visibleEl = document.getElementById('visibleCount');

    // Expand / collapse a folder when its header is clicked.
    folders.forEach(f => {
      f.querySelector('.folder-head').addEventListener('click', () => {
        f.classList.toggle('open');
      });
    });

    // Search: filter decks, auto-expand folders with matches, hide empty folders.
    box.addEventListener('input', () => {
      const q = box.value.toLowerCase().trim();
      let visible = 0;
      folders.forEach(f => {
        let any = false;
        f.querySelectorAll('.deck-row').forEach(row => {
          const hay = (row.dataset.name + ' ' + (row.dataset.ep || '')).toLowerCase();
          const match = !q || hay.includes(q);
          row.classList.toggle('hidden', !match);
          if (match) { any = true; visible++; }
        });
        f.classList.toggle('search-hide', !!q && !any);
        f.classList.toggle('force-open', !!q && any);
      });
      visibleEl.textContent = visible;
      countEl.textContent = q ? (visible === 0 ? 'No matches' : visible + ' match' + (visible > 1 ? 'es' : '')) : '';
    });

    // Make a deck LIVE: show toast, switch, then reload to show the LIVE badge.
    document.querySelectorAll('a.deck-link').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        document.getElementById('switchMsg').style.display = 'block';
        fetch(a.getAttribute('href')).then(() => { window.location.reload(); });
      });
    });

    // "/" focuses search, Escape clears it.
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== box) { e.preventDefault(); box.focus(); }
      if (e.key === 'Escape') { box.blur(); box.value = ''; box.dispatchEvent(new Event('input')); }
    });
  </script>
</body>
</html>`
}

// ── HTTP proxy helper ────────────────────────────────────────────
function proxyRequest(req, res) {
  const options = {
    hostname: 'localhost',
    port: SLIDEV_PORT,
    path: req.url,
    method: req.method,
    headers: { ...req.headers, host: `localhost:${SLIDEV_PORT}` }
  }

  const proxy = httpRequest(options, proxyRes => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers)
    proxyRes.pipe(res, { end: true })
  })

  proxy.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'text/html' })
    res.end('<h2 style="font-family:sans-serif;color:#E8ECF4;background:#0A0E24;padding:60px">⏳ Slidev is starting… <a href="/" style="color:#2AA7E1">Refresh</a></h2>')
  })

  req.pipe(proxy, { end: true })
}

// ── HTTP router server ───────────────────────────────────────────
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${ROUTER_PORT}`)

  // Index page
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const decks = await getDecks()
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end(renderIndex(decks))
  }

  // Switch deck: /deck/{name}  (called via fetch from JS — returns JSON)
  const deckMatch = url.pathname.match(/^\/deck\/(.+)$/)
  if (deckMatch) {
    const name = decodeURIComponent(deckMatch[1])
    const deckFile = name.endsWith('.md') ? name : `${name}.md`
    const decks = await getDecks()
    if (!decks.find(d => d.file === deckFile)) {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({ error: 'not found' }))
    }
    switching = true
    await startSlidev(deckFile)
    switching = false
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ ok: true, deck: deckFile }))
  }

  // Open presentation: /slides  (proxies to Slidev for the new-tab view)
  if (url.pathname === '/slides' || url.pathname.startsWith('/slides/')) {
    // Rewrite path: /slides → / , /slides/anything → /anything
    const slidevPath = url.pathname.replace(/^\/slides/, '') || '/'
    req.url = slidevPath + (url.search || '')
    if (slidevReady && !switching) {
      return proxyRequest(req, res)
    }
    res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end('<h2 style="font-family:sans-serif;color:#5CC0F0;background:#0A0E24;padding:60px">⏳ Starting Slidev… <a href="/" style="color:#2AA7E1">Back to index</a></h2>')
    return
  }

  // Everything else → proxy to Slidev
  if (slidevReady && !switching) {
    return proxyRequest(req, res)
  }

  // Slidev not ready yet
  res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end('<h2 style="font-family:sans-serif;color:#5CC0F0;background:#0A0E24;padding:60px">⏳ Starting Slidev… <a href="/" style="color:#2AA7E1">Refresh</a></h2>')
})

// ── Start ─────────────────────────────────────────────────────────
server.listen(ROUTER_PORT, () => {
  console.log(`\n  ╔══════════════════════════════════════════╗`)
  console.log(`  ║  FRONTTECH Deck Router                    ║`)
  console.log(`  ║  http://localhost:${ROUTER_PORT}                  ║`)
  console.log(`  ║  Click a deck name to switch presentations ║`)
  console.log(`  ╚══════════════════════════════════════════╝\n`)
})

// Auto-start the default deck
const defaultDeck = process.env.SLIDEV_ENTRY || 'pr-approval-tool.md'
const deckName = defaultDeck.replace(/^\.\//, '')
startSlidev(deckName)