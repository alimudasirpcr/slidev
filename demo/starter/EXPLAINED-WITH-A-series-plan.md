# "Explained With a ___" — Series Plan

Visual-first explainer series: one simple concept per video, carried by ONE everyday
analogy, slides built from objects (not text), terminal-warm 2026 aesthetic.

> Process per video: plan → build deck + narration JSON → review aesthetics →
> backup with title names → switch `SLIDEV_ENTRY` in docker-compose.yml → export.

---

## The format (non-negotiables, learned from videos 1–3)

### YouTube retention playbook
- **Hook before title** (~40–50s): show the mystery/demo first, THEN the kinetic title reveal.
  Tease the strongest segments by number ("stick around for #4").
- **Agenda with locks** when there's a numbered list: blur the 2 best items + 🔒,
  pay them off mid-video ("time to unlock it").
- **Progress indicator** (`.cc-progress` badge) on every numbered slide — viewers see the end coming.
- **Bridge line entering the weakest segment** ("this one's quick — and it sets up what's next").
- **Cheat sheet near the end** — "pause and screenshot this" decoder ring (signature element).
- **Bonus segment AFTER the cheat sheet** (~45–60s) → pushes past 8 min for mid-roll ads,
  rewards viewers who stayed. Ideally a live terminal demo (`curl`, `nslookup`…).
- **Outro drives comments**: on-screen question in the fake input bar + narration that
  explicitly says "drop a comment — I read every one." Tease the next video by name.
- **2–3 mid-video pause questions** (Predict-Observe-Explain): ask viewers to predict
  before the reveal ("whole project or just changes?"), pay it off within ~30s, and
  drop one comment prompt mid-video, not only at the outro. (Adopted in git-works.)
- **Each video trailers the next one** (the funnel): bonus or outro plants the sequel hook.

### Analogy rules
- ONE analogy for the whole video — never mix. Every concept maps to an object in that world.
- Slides carry objects + a one-line label max; the **narration JSON does all the explaining**.
- The cheat sheet = the full analogy↔term mapping on one screen.

### Aesthetics (2026: "Technical Mono" + warm coral)
- Base: dark terminal look (`cc-deck`), Fira Code, coral `#d97757` accents.
- Film grain + vignette overlays (`mcp-deck`), CRT glow on coral (`.cc-glow`),
  ONE kinetic type moment per deck (`.cc-kinetic` on the title reveal).
- Object library already built (`.api-deck` in style.css): actors (big emoji + label),
  animated dashed arrows with travelling dot, tilted paper tickets, method chips,
  status badges, speech bubbles, closed door. **Reuse + extend; add new objects per video.**
- NO mermaid — all diagrams are styled divs. Break the grid 2–3 times per deck.
- Ligatures are disabled on `.cc-term` (keeps `--flags` and `../paths` literal). Don't undo.

### File conventions
- Deck: `demo/starter/<slug>.md` · Narration: `<slug>-narration.json`
- Narration: one entry per exported frame (base + each v-click), 0-based, validate
  `slides + v-clicks = frames` with node before calling it done.
- Backups: `backups/<Title>_v1_<date>.md` + `-narration_v1` + `-style_v1` (all three, same date).
- Preview: set `SLIDEV_ENTRY=./<slug>.md` in docker-compose.yml → `docker compose up -d`.

---

## Episodes (in order)

### ✅ Done
- **Video 1 — 10 Claude Code Tricks the Pros Use** (`my-slides.md`)
- **Video 2 — Connect Claude Code to Everything: 10 MCP Moves** (`mcp-moves.md`)
- **Video 3 — How APIs Actually Work: Explained With a Restaurant** (`api-works.md`)
  - 🤵 waiter=API · 👨‍🍳 kitchen=server · ☰ menu=docs · 🧾 ticket=request · 🍝 dish+receipt=response

- **Video 4 — How DNS Works: Explained With a Phonebook** (`dns-works.md`) ✅ built 2026-06-11
  - CONVERTED TO CHALKBOARD THEME (v3) — same 46 frames, narration JSON unchanged.
  - 📒 contacts=resolver · 🏛️→🏢→🗂️ asking around=recursive lookup · ✍️ fading ink=TTL ·
    😬 old notes=propagation · 📘📙 8.8.8.8/1.1.1.1=public resolvers · bonus: `nslookup` ·
    outro trailers the sealed envelope (HTTPS). Terminal-theme original kept in backups (v2).

- **Video 5 — How HTTPS Works: Explained With a Sealed Envelope** (`https-works.md`) ✅ built 2026-06-11
  - FIRST CHALKBOARD-THEME EPISODE (`.chalk-deck` — black board, hand-drawn green/pink chalk).
  - 📮 postcard=HTTP · ✉️ envelope=HTTPS · 🔓/🔐 open padlock=public/private key ·
    🍲 recipe=session key · 🤝 dance=TLS handshake · 🪪 wax seal=certificate · 🏛️ notary=CA ·
    🥸 forged seal=MITM · ⚠️ "the scream"=cert error · myth-bust: 🔒=private NOT trustworthy.
  - Bonus: click the padlock + `curl -v` · cliffhanger trailers the barista (caching).
  - `chalk-demo.md` = the theme's design sampler, kept for reference.

### 1. What Is Caching — Explained With a Barista  ← NEXT
- First visit = full brew time · regular's cup ready before the counter = cache hit ·
  stale coffee = invalidation · "two hard problems" joke · fridge vs counter vs pantry =
  browser/CDN/server cache layers.
- Natural callback: API video already mentions speed (~200ms).
- File: `caching-works.md`

### 4. How Databases & Indexes Work — Explained With a Library ✅ built 2026-06-11
- FIRST PAPER-THEME EPISODE (`.paper-deck` — cream/orange notebook, Phosphor icons).
  11 slides / 45 frames + narration JSON. New object: `.paper-actor`.
- 📚 shelves=tables/rows · 🚶 every shelf=full table scan · 🗂️ catalog card=index ·
  👩‍🏫 librarian=query engine · 🧾 slip=SQL · 🗺️ route=query plan · 🔒 one reader=lock ·
  📋 all-or-nothing slip=transaction · 📠 photocopies=replicas · ⏱️ late copies=lag.
- Bonus: `EXPLAIN` Seq Scan → `CREATE INDEX` → Index Scan. Outro trailers git/time machine.
- File: `databases-work.md`

### 5. What Is Git, Really — Explained With a Time Machine ✅ built 2026-06-11
- PAPER THEME (`.paper-deck` — cream/orange notebook, Phosphor icons; spec in
  `theme/presentation_design_spec.md`). 11 slides / 42 frames + narration JSON.
- 📸 photograph=commit · 🖼️ album=repository · ⏪ flip back=checkout · 🌌 parallel
  universe=branch · 🔀 rejoin=merge · ✋ same sentence=conflict · ☁️ shared album=remote ·
  ⬆️⬇️ push/pull · 📓 secret diary=reflog. New object: `.paper-photo` polaroid card.
- Hook: 2 a.m. lost-work horror story (final_v2_REAL(2).js) — paid off by `git reflog`
  bonus. Outro trailers passwords/meat-grinder (#6).
- File: `git-works.md`

### 5b. Gen-AI vs AI Agents vs Agentic AI — Explained in a Restaurant Kitchen ✅ built 2026-06-11
- PAPER THEME (`.paper-deck` — cream/orange notebook, Phosphor icons; spec in
  `theme/presentation_design_spec.md`). 12 slides / 45 frames + narration JSON.
- 🧠 brainstorming the menu = Gen-AI · 🛠️ kitchen utensil = API/Tool · 👨‍🍳 line cook =
  AI Agent (executes a task with a specific tool) · 🧑‍🍳 executive chef = Agentic AI
  (orchestrates, plans, delegates) · 📋 order ticket = User Intent · 🔄 tasting &
  re-cooking = Reflection/Self-Correction · 🗂️ recipe box = State/Memory.
- New object: `.order-ticket` docket receipt card.
- Hook: the classic API integration trap — asking a vanilla LLM to pull a live database
  record, and it just writes the Python code instead of actually fetching the data.
  Paid off by the "Executive Chef" dynamically routing the task, using the database
  tool, and validating the JSON response before serving.
- Outro trailers: the "Health Inspector" (evaluating outputs/hallucinations) /
  multi-agent routing (#7).
- File: `agentic-orchestration-works.md`

### 6. How Passwords Are Stored — Explained With a Meat Grinder
- Hashing = grinder (one direction only) · salt = personal spice · rainbow table =
  cookbook of pre-ground results · "sites never actually know your password" = the wow.
- High shareability; security angle fits channel credibility.
- File: `passwords-work.md`

### 7. MCP vs APIs — Explained With a Drawer Full of Chargers 🔌 ✅ built 2026-06-12
- PAPER THEME (`.paper-deck`, Phosphor icons). 11 slides / 42 frames + narration JSON.
  New objects: `.paper-plug` (shape variants = incompatible APIs), `.paper-tangle`
  (junk drawer scatter), `.paper-wrap-mcp` (adapter snaps onto legacy plug),
  `.paper-host` (laptop with universal slot), `.paper-say` (tool introduces itself).
- Hook FLIPPED for retention: AI problem first (10 apps × 50 tools = 500 hand-built
  connections), THEN the drawer dump. POE elevated: not "how many cables?" but
  "ONE tool changes its API — how many do you redesign?" (all ten break overnight).
- 🔌 each device's charging port = an API (every app speaks its own interface —
  callback to the restaurant waiter, Video 3) · 🧵 one-off cable = custom integration ·
  🤯 N apps × M tools = N×M custom cables (POE pause point: "10 AI apps, 50 tools —
  how many cables?") · ⚡ USB-C = MCP, one standard plug · 🗣️ "hi, I'm a keyboard,
  here's what I can do" on plug-in = capability discovery (the killer difference vs a
  raw API: MCP servers are self-describing) · 🔄 adapter snapped onto an old port =
  MCP server wrapping an existing API · 💻 the laptop with USB-C ports = the host
  (Claude) · anything-plugs-into-anything = interoperability.
- Myth-bust: "MCP replaces APIs" — no. Behind every USB-C port the device's own
  electronics still run; behind every MCP server the API still runs. MCP standardizes
  the PLUG, not the device.
- Bonus: live terminal — `claude mcp add` + the tools list appearing: plug it in,
  watch it announce itself.
- Natural callbacks: restaurant/API (Video 3), kitchen utensils = tools (5b), and this
  is the missing PREQUEL to Video 2 (10 MCP Moves assumed you knew what MCP was).
- File: `mcp-vs-api.md`

### 8. Make Your Own MCP Server — Explained With a Workbench 🔨 ✅ built 2026-06-12 (v2)
- PAPER THEME (`.paper-deck`, Phosphor icons). 12 slides / 42 frames + narration JSON.
  New object: `.paper-tape` (Dymo label strip; `.dead` strikethrough / `.hot` orange).
- Sequel to #7 — same charger world. v2 REWORKED AS A PRACTICAL FOLLOW-ALONG:
  5 numbered steps (STEP x/5 chips), building a real todo plug (add_todo/list_todos,
  zero API keys) and testing it live on Claude. Step 5 is LOCKED on the agenda slide
  ("the magic moment"), unlocked after the bench test. Pays off Video 2's move #9.
- 🧰 workbench = building an MCP server · 🗜️ mold = FastMCP SDK · 🏷️ label = THE
  DOCSTRING (twist: Claude only reads that sentence — "does stuff" = dead plug) ·
  🔌 wires = handler code (text file today, DB/API tomorrow, same plug) ·
  Steps: 1 `pip install "mcp[cli]"` · 2 empty plug (3 lines, already runs) ·
  3 label + wire two buttons · 4 bench test `mcp dev` (MCP Inspector — press your
  own buttons) · 5 `claude mcp add todo -- python server.py` + `/mcp` ✓ + live chat
  test ("add buy milk" → ⏺ add_todo; "what's on my list?" → ⏺ list_todos).
- Magic-moment takeaway: you never named the tool — Claude read the labels and CHOSE.
- Myth-bust: an MCP server is NOT an AI — dumb wiring; intelligence stays in the host.
- Bonus: whole server on one screenshot (the template) + swap-the-wires + stdio→HTTP.
- Outro trailers the health inspector (evals). Funnel: prequel #7 → this → 10 MCP Moves.
- File: `mcp-server-build.md`

---

## SEASON 2 — "AI, Explained With Everyday Objects" (7 episodes)

Trending angles unpacked 2026-06: neural nets as graphs, vector embeddings, LLM
next-word prediction. Chalkboard theme. Built-in cliffhanger chain:
map → committee → blame game → supermarket → librarian → sentence-finisher → bluffer.

**Start order options:** ride search traffic first → begin with E6 (standalone, biggest
audience), then E7, then foundations. Pedagogical arc → run E1→E7 as listed.
Embeddings (E4) is the least-crowded niche if owning a gap matters more.

### E1. How Graphs & Trees Work — Explained With a City Map 🗺️ ✅ built 2026-06-11
- 12 slides / 45 frames. 📍 corner=node · 🛣️ road=edge · ➡️ one-way=directed ·
  🔢 cost=weight · 🧭 best route=pathfinding · 🌳 family tree=tree · 🔝 root · 🍃 leaf ·
  🔁 loop=cycle · "tree = graph with no loops + one root".
- Hook: "your GPS, your family tree and ChatGPT are secretly the same picture."
- Bonus: `tree my-project` (real tree on disk). Cliffhanger → neural networks (E2).
- File: `graphs-work.md` · Backup title: `How-Graphs-Trees-Work`

### E2. How Neural Networks Work — Explained With a Committee 🙋
- Each member hears a few inputs, raises a hand with some strength · weights = how much
  each member trusts each voice · layers = committees reporting to committees ·
  activation = "convinced enough to speak up."
- Pays off E1: a neural net IS the city map with adjustable roads.
- Cliffhanger: "but who tells the committee it was WRONG?"
- File: `neural-works.md`

### E3. How AI Learns — Explained With a Blame Game 🎯 ✅ built 2026-06-11
- PAPER THEME (`.paper-deck`, Phosphor icons). 11 slides / 44 frames + narration JSON.
- 🙋 committee = network (recapped in cast — standalone, E2 not required) · 🎚️ trust
  dials = weights · ✅ answer key = labels · 🎯 measurable miss = loss · 📢 blame passed
  backwards = backpropagation (explicit v-click order: arrows reveal right-to-left) ·
  tiny adjustment = gradient step · 🌡️ nudge size = learning rate (goldilocks slide) ·
  🔁 millions of rounds = training · frozen dials = the model ("weights ARE knowledge").
- Hook: cat photo → brand-new AI → "toaster, 92% confident".
- Bonus: training log, loss 2.31 → 0.84 → 0.03 ("loss falling = blame shrinking").
- Cliffhanger delivered: "it eats numbers — how does it understand WORDS?" → E4 supermarket.
- File: `training-works.md`

### E4. What Vector Embeddings Are — Explained With a Supermarket 🛒 ✅ built 2026-06-12
- PAPER THEME (`.paper-deck`, Phosphor icons). 11 slides / 49 frames + narration JSON.
- 📍 shelf address=embedding · 🏬 supermarket=embedding space · hundreds-to-thousands of directions=dimensions ·
  📏 shelf distance=similarity · 👣 walking an aisle=vector math · 👑 king−man+woman=analogy
  (+ Paris−France+Japan=Tokyo, + why: training bakes meaning into geometry) ·
  🧠 the shelver=training ("company it keeps", + nudge bridge: cat/kitten inch closer) ·
  🖼️ photos & songs too=multimodal · apps slide: search/music-discovery/chat-with-docs.
- Bonus: `embed("cat")` + `similarity()` calls (0.92 vs 0.11) + threshold guide (below 0.5=unrelated, above 0.7=good match, ~0.7 cutoff). Cliffhanger → E5 librarian
  (semantic search). Pairs with paper tokenization deck (`tokenization.md` teases this).
- File: `embeddings-work.md`

### E5. Why AI Finds What You MEAN — Explained With a Librarian 📚 ✅ built 2026-06-11
- PAPER THEME (`.paper-deck`, Phosphor icons). 11 slides / 43 frames + narration JSON.
- 🔍 matching exact words = keyword search · 👩‍🏫 understanding librarian = semantic
  search · 📍 shelf address = embedding (E4 callback: she shops the supermarket) ·
  ✂️ tearing the books = chunking · 👣 nearest shelves = vector search/top-k ·
  📚 the library = vector database · 📖 answering from open books = RAG ·
  ❝ page citations = grounding.
- Hook: wiki search "how do I get reimbursed?" → 0 results, but Expense_Policy.pdf
  existed all along — words didn't match, meaning did.
- Bonus: build her in four lines (split → embed+store → ask → cited answer).
- Cliffhanger delivered verbatim: "the voice doing the answering only knows ONE game…" → E6.
- File: `semantic-search-works.md`

### E6. How LLMs Actually Work — Explained With a Sentence-Finisher 💬
- A friend who read everything ever written, playing one game: finish the sentence,
  one word at a time · each new word reconsiders everything so far · tokens = puzzle
  pieces · temperature = how adventurous the guess · context window = how much of the
  conversation he can hold in his head.
- BIGGEST search volume of the season — can run FIRST as a standalone entry point.
- Cliffhanger: "one problem: this friend never, ever says 'I don't know'…"
- File: `llm-works.md`

### E7. Why AI Makes Things Up — Explained With a Trivia-Night Bluffer 🃏
- The sentence-finisher never says "I don't know" — finishing confidently is the only
  game he knows · hallucination = a fluent bluff, not a lie · why citations get invented
  (they're plausible sentence-endings) · grounding/RAG = handing him the open book.
- Most shareable of the set; reframes E6 instead of repeating it.
- Outro: recruit into E1–E5 for the "how is this even possible" crowd.
- File: `hallucinations-work.md`

## DEEP-DIVE TRACK (no analogy format — ByteByteGo-style system design)

### D1. Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents ✅ built 2026-06-12 (v3)
- NEON GLASS THEME (`.glass-deck`). v3 POST-REVIEW edition: 21 slides / 79 frames,
  ~21 min, zero-to-master (every jargon term defined at first use). Review fixes
  applied: visceral "it's 3 AM, your phone is vibrating" hook with split thesis +
  "still asleep" on its own pulsing v-click · toolbox compressed 3 slides → 1
  (sense/think/act lanes, causal-chain narration) · THREE POE pause slides (you-are-
  the-agent after bundle; shell-command-impossible after tool calling; what-if-the-
  rollback-failed after demo) · structure reordered demo → pause → healer-fails ·
  architecture slide = 4-beat animation (sense lights up → reflex arc → policy fork
  ✓/✗ → reverse verification line closes the loop, then recap chips — no "pause here"
  cue) · prompt output-contract cut · tool rules absorbed as guardrails layer 0 ·
  governance/data-decision frames cut, credibility line added ("teams run this today —
  nobody deployed it day one") · p99/error recovery sparkline in the demo transcript.
  New CSS: `.neon-line.rev` (reverse pulse).
- Chapters: MTTR's hidden 80% (diagnose+decide) → closed-loop control plane
  (OTel SDK → Collector → Tempo/Mimir/Loki → Alertmanager → agent → guarded tool
  runtime → K8s/Argo/flags, verified through the same telemetry) → context propagation
  (traceparent anatomy, exemplars = metrics→trace link, the incident bundle) →
  LLM tool calling (typed schemas, tool_use/tool_result, "model never touches a
  shell") → tool design rules (idempotent/scoped/dry-run/observable) → 4 guardrail
  layers (blast-radius RBAC, HITL approval tiers, circuit breakers, OPA semantic
  validation) + healer-fails slide (flapping, audit, kill-switch flag) → DEMO:
  500 cascade from un-indexed query (seq scan 48M rows → pool exhaustion), full
  transcript heal in 2m04s → crawl/walk/run/autonomous adoption ladder.
- Outro CTA: "which failure class would you trust an agent with?" + repo link.
- File: `selfhealing-infra.md`

---

## Series branding
- Umbrella: **"Explained With a ___"** — consistent thumbnail format (one big object +
  coral accent on dark), recognizable franchise, every cheat sheet is a shareable decoder ring.
- Cross-link: every outro question seeds the next episode's comments.
