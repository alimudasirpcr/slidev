---
theme: default
title: "Caching — Explained With a Desk Drawer"
info: |
  ## Caching — Explained With a Desk Drawer
  Video 6 of System Design Explained series.
  Your pocket, desk drawer, and basement archive — three levels of closeness.
  Covers: L1/L2/L3 cache, cache hit/miss, eviction policy LRU,
  TTL, write-through, cache invalidation.
class: signal-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="el-kicker"><span class="dot"></span>System Design · Video 6</div>

<div class="el-display mt-6 sig-rise">1 billion ops/sec.</div>

<div v-click class="el-display" style="font-size:72px">Your memory: <span class="sig-amber">100M feeds/sec.</span></div>

<div v-click class="sig-display sig-orange sig-pop mt-4">Starves 90%.</div>

<div v-click class="el-subtitle mt-4">Without caching, your billion-dollar processor spends 90% of its time waiting for data that hasn't arrived yet.</div>

<div v-click class="mt-10 flex justify-center gap-4">
  <span class="el-chip hot"><ph-cpu-fill class="pi" /> Processor: ~1 ns</span>
  <span class="el-chip warm"><ph-memory-fill class="pi" /> Main memory: ~100 ns</span>
  <span class="el-chip">100x slower</span>
</div>

<div v-click class="mt-8">
  <div class="sig-display" style="font-size:72px">Caching,<br><span class="sig-orange">Explained With a Desk Drawer.</span></div>
</div>

<div v-click class="el-subtitle mt-6">Video 6 of System Design Explained</div>

<div v-click class="mt-6">
  <span class="el-chip"><ph-graduation-cap-fill class="pi" /> Prerequisites: Client-Server (Video 1), Latency vs Throughput (Video 2)</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip hot"><ph-archive-fill class="pi" /> Your pocket, desk drawer, and basement archive</span>
</div>

<!--
Your processor does a billion operations per second. Your memory feeds it data at maybe 100 million per second. Without caching, your billion-dollar processor starves 90% of the time — it's waiting for data that hasn't arrived yet. The gap between processor speed and memory speed is 100x. That's why caching exists. Today we're explaining caching using your desk drawer — because caching is really just keeping what you need close to you.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Agenda</div>

<div class="el-display mt-6" style="font-size:72px">What we'll <span class="sig-orange">cover</span></div>

<div class="mt-10 flex flex-col gap-5 items-center">
  <div v-click><span class="el-chip hot"><ph-archive-fill class="pi" /> What is caching & why it exists</span></div>
  <div v-click><span class="el-chip warm"><ph-stack-fill class="pi" /> Three levels: L1 / L2 / L3</span></div>
  <div v-click><span class="el-chip"><ph-check-circle-fill class="pi" /> Cache hit vs miss</span></div>
  <div v-click><span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill class="pi" /> Eviction policy & TTL</span></div>
  <div v-click><span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill class="pi" /> Write-through strategy</span></div>
  <div v-click><span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill class="pi" /> Cache invalidation myth-bust</span></div>
</div>

<div v-click class="el-small mt-6 sig-dim">Items 4 through 6 are locked — we'll earn them.</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-timer-fill class="pi" /> ~12 minutes — let's go</span>
</div>

<!--
Here's the roadmap. We'll start with what caching actually is and why your processor needs it. Then the three cache levels — L1, L2, L3 — mapped to your pocket, desk drawer, and filing cabinet. After that, cache hit versus miss — the fast path versus the slow path. Items 4, 5, and 6 are locked because you need the foundation first. Eviction policy and TTL come after hit/miss. Write-through comes after eviction. And the myth-bust is the payoff — it all comes together at the end. This will take about twelve minutes. Let's go.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1 class="mt-4">Office objects <span class="sig-dim">= cache concepts</span></h1>

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e"><ph-hand-palm-fill /></div><div class="l"><b>Your Pocket</b>L1 cache</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-archive-fill /></div><div class="l"><b>Desk Drawer</b>L2 cache</div></div>
</div>

<div class="sig-flow mt-8">
  <div v-click class="sig-actor"><div class="e"><ph-archive-fill /></div><div class="l"><b>Filing Cabinet</b>L3 cache</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor good"><div class="e"><ph-warehouse-fill /></div><div class="l"><b>Basement Archive</b>main memory</div></div>
</div>

<div v-click class="el-subtitle mt-10">Closer = faster. <span class="sig-orange">That's the entire idea behind caching.</span></div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-fill class="pi" /> closer = faster access</span>
  <span class="el-chip warm"><ph-arrow-down-fill class="pi" /> farther = slower access</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-lightning-fill class="pi" /> The analogy: distance from you = access time</span>
</div>

<!--
Here's the cast. Your pocket is L1 cache — you reach in instantly, it's right there. The desk drawer is L2 — one reach away, slightly slower but still fast. The filing cabinet is L3 — you have to walk across the room. And the basement archive is main memory — a long trip downstairs. The one rule: closer means faster. That's the entire idea behind caching. Distance from you equals access time. Keep that mapping in your head — we'll use it all video.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 <span class="el-badge">1</span></div>

<h1>Why <span class="sig-orange">caching</span> exists</h1>

<div class="el-subtitle mt-2">The processor-memory speed gap.</div>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="el-card hot">
    <div class="hd"><ph-cpu-fill style="color:var(--el-accent)" /> Processor speed</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> CPU executes in ~0.3 ns</li>
      <li><ph-check-circle-fill class="i-ok" /> Billions of operations per second</li>
      <li><ph-check-circle-fill class="i-ok" /> Starves without fast data feed</li>
    </ul>
  </div>

  <div v-click class="el-card bad">
    <div class="hd"><ph-memory-fill style="color:var(--el-bad)" /> Main memory (DRAM)</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Access time: ~100 ns</li>
      <li><ph-x-circle-fill class="i-no" /> 100–200x slower than CPU</li>
      <li><ph-x-circle-fill class="i-no" /> Processor waits 99+ cycles for data</li>
    </ul>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:1000px">
    <div class="hd"><ph-info-fill style="color:var(--el-accent-2)" /> The gap</div>
    <div>Every DRAM access costs <span class="sig-orange">~100 ns</span>. In that time, the CPU could have executed <b>300+ instructions</b>. That's the gap caching fills.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-meter" style="max-width:700px; width:100%">
    <div class="m-head"><span>Processor speed</span><span class="v">0.3 ns</span></div>
    <div class="el-meter-track"><div class="el-meter-fill" style="width:0.3%"></div></div>
  </div>
</div>

<div v-click class="mt-3 flex justify-center">
  <div class="el-meter" style="max-width:700px; width:100%">
    <div class="m-head"><span>Main memory (DRAM)</span><span class="v" style="color:var(--el-bad)">100 ns</span></div>
    <div class="el-meter-track"><div class="el-meter-fill" style="width:100%; background:var(--el-bad)"></div></div>
  </div>
</div>

<!--
Concept one: why caching exists. Your CPU executes in about 0.3 nanoseconds. Main memory takes about 100 nanoseconds. That's a 300x gap. The meters show it — the processor bar is invisible at 0.3 nanoseconds, the DRAM bar fills the whole track at 100 nanoseconds.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 <span class="el-badge">1</span> (continued)</div>

<h1>The <span class="sig-orange">speed gap</span> in numbers</h1>

<div class="el-subtitle mt-2">Caching keeps hot data close to the CPU.</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-pill accent"><ph-lightning-fill class="pi" /> Caching = keeping hot data close to the CPU</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-stat-strip" style="max-width:900px">
    <div class="el-stat-cell" style="padding-left:0"><div class="fig">0.3 ns</div><div class="cap">CPU cycle</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--el-bad)">100 ns</div><div class="cap">DRAM access</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--el-accent)">300x</div><div class="cap">the gap</div></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">Without caches, modern CPUs would run at <b>1–2% of their potential</b>. Caching isn't optional — it's the reason your processor works at all.</div>
  </div>
</div>

<!--
The numbers behind the gap. Zero point three nanoseconds for a CPU cycle, one hundred nanoseconds for DRAM access — a 300x gap. Caching means keeping hot data close to the CPU. Without caches, modern CPUs would run at 1 to 2% of their potential. Caching isn't optional — it's the reason your processor works at all.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 <span class="el-badge">2</span></div>

<h1>Three levels of <span class="sig-orange">closeness</span></h1>

<div class="el-subtitle mt-2">The closer it is, the faster you get it.</div>

<div class="mt-8 grid grid-cols-2 gap-8">

  <div>
    <div class="el-card hot">
      <div class="hd"><ph-hand-palm-fill style="color:var(--el-accent)" /> Your pocket = L1 cache</div>
      <ul class="sig-list tight">
        <li><ph-check-circle-fill class="i-ok" /> Reach in instantly — ~0.5 ns</li>
        <li><ph-check-circle-fill class="i-ok" /> Tiny: 32–64 KB per core</li>
        <li><ph-check-circle-fill class="i-ok" /> Registers + L1 = zero-wait data</li>
      </ul>
    </div>
  </div>

  <div v-click>
    <div class="el-card warm">
      <div class="hd"><ph-archive-fill style="color:var(--el-accent-2)" /> Desk drawer = L2 cache</div>
      <ul class="sig-list tight">
        <li><ph-dot-outline-fill class="i-be" /> One reach away — ~5 ns</li>
        <li><ph-dot-outline-fill class="i-be" /> Small: 256 KB–1 MB per core</li>
        <li><ph-dot-outline-fill class="i-be" /> Slightly slower, but still fast</li>
      </ul>
    </div>
  </div>

</div>

<div class="mt-6 grid grid-cols-2 gap-8">
  <div v-click class="el-card">
    <div class="hd"><ph-archive-fill style="color:var(--el-dim)" /> Filing cabinet = L3 cache</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-be" /> Walk across the room — ~15 ns</li>
      <li><ph-dot-outline-fill class="i-be" /> Shared: 4–64 MB across cores</li>
      <li><ph-dot-outline-fill class="i-be" /> Slower but much bigger</li>
    </ul>
  </div>

  <div v-click class="el-card bad">
    <div class="hd"><ph-warehouse-fill style="color:var(--el-bad)" /> Basement archive = Main memory</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Trip to basement — ~100 ns</li>
      <li><ph-x-circle-fill class="i-no" /> Huge: 8–128 GB shared</li>
      <li><ph-x-circle-fill class="i-no" /> 200x slower than L1</li>
    </ul>
  </div>
</div>

<!--
Concept two: three levels of closeness. Your pocket is L1 cache — you reach in instantly, about 0.5 nanoseconds, but it's tiny at 32 to 64 KB per core. Your desk drawer is L2 — one reach away, about 5 nanoseconds, small at 256 KB to 1 MB. Your filing cabinet is L3 — you have to walk across the room, about 15 nanoseconds, but much bigger at 4 to 64 MB shared across cores. And the basement archive is main memory — a long trip downstairs at about 100 nanoseconds, huge at 8 to 128 GB, but 200x slower than L1.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Three levels <span class="sig-dim">(continued)</span></div>

<h1>The cache <span class="sig-orange">hierarchy</span></h1>

<div class="el-subtitle mt-2">Each level catches what the one above missed.</div>

<div v-click class="mt-8">
  <div class="el-flow">
    <div class="el-node"><div class="n-step">L1</div><div class="n-title">Pocket</div><div class="n-desc">0.5 ns · 64 KB</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">L2</div><div class="n-title">Drawer</div><div class="n-desc">5 ns · 512 KB</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">L3</div><div class="n-title">Cabinet</div><div class="n-desc">15 ns · 32 MB</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">DRAM</div><div class="n-title">Basement</div><div class="n-desc">100 ns · 32 GB</div></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-3">
  <span class="el-chip hot"><ph-arrow-up-fill class="pi" /> closer = faster + smaller</span>
  <span class="el-chip warm"><ph-arrow-down-fill class="pi" /> farther = slower + bigger</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-stack-fill class="pi" /> Each level is 3–10x slower than the one above it</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill amber"><ph-swap-fill class="pi" /> Speed vs size: you can't have both</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">Speed and size are a trade-off. <b>You can't have everything close.</b> The cache hierarchy is a cascade — each level catches what the one above missed.</div>
  </div>
</div>

<!--
The flow shows it: pocket to drawer to cabinet to basement. Each level is 3 to 10x slower than the one above it. Speed and size are a trade-off. You can't have everything close. The cache hierarchy is a cascade — each level catches what the one above missed.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge">3</span></div>

<h1>Cache <span class="sig-good">hit</span> vs cache <span class="sig-bad">miss</span></h1>

<div class="el-subtitle mt-2">Found in the drawer or trip to the basement.</div>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="el-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Cache hit</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> You open the drawer — it's there</li>
      <li><ph-check-circle-fill class="i-ok" /> No trip to the basement needed</li>
      <li><ph-check-circle-fill class="i-ok" /> Data served in nanoseconds</li>
      <li><ph-check-circle-fill class="i-ok" /> This is the fast path</li>
    </ul>
  </div>

  <div v-click class="el-card bad">
    <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Cache miss</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> You open the drawer — it's not there</li>
      <li><ph-x-circle-fill class="i-no" /> You walk down to the basement</li>
      <li><ph-x-circle-fill class="i-no" /> 100x slower than a hit</li>
      <li><ph-x-circle-fill class="i-no" /> This is the slow path</li>
    </ul>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:1100px">
    <div class="hd"><ph-chart-bar-fill style="color:var(--el-accent-2)" /> Hit rate is everything</div>
    <div>A 95% hit rate means only 5% of requests take the slow path. <span class="sig-orange">Every 1% improvement in hit rate is a massive performance win.</span></div>
  </div>
</div>

<!--
Concept three: cache hit versus cache miss. A cache hit — you open the drawer and the document is right there. No trip to the basement. Data served in nanoseconds. This is the fast path. A cache miss — you open the drawer and it's not there. You have to walk down to the basement, find the document, bring it back. 100x slower. This is the slow path. Hit rate is everything. A 95% hit rate means only 5% of requests take the slow path. Every 1% improvement in hit rate is a massive performance win. Look at the bar chart — 95% hits, 5% misses.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Cache hit vs miss <span class="sig-dim">(continued)</span></div>

<h1>Hit rate is the <span class="sig-orange">#1</span> metric</h1>

<div class="el-subtitle mt-2">Why even small improvements in hit rate matter enormously.</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-pill accent"><ph-target-fill class="pi" /> Hit rate is the #1 cache metric</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">A CPU with a 95% L1 hit rate is <b>20x faster on average</b> than one that goes to DRAM every time. The hit rate isn't a nice-to-have — it's the whole point.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-3">
  <span class="el-chip good"><ph-check-circle-fill class="pi" /> hit = fast path</span>
  <span class="el-chip" style="color:var(--el-bad);border-color:rgba(248,113,113,.5)"><ph-x-circle-fill class="pi" /> miss = slow path</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill amber"><ph-chart-line-up-fill class="pi" /> Optimize for hits, minimize miss penalty</span>
</div>

<!--
A CPU with a 95% L1 hit rate is 20x faster on average than one that goes to DRAM every time. The hit rate isn't a nice-to-have — it's the whole point. Hit equals fast path. Miss equals slow path. Optimize for hits, minimize miss penalty.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Pause & predict</div>

<div class="el-display mt-10" style="font-size:72px">If your cache hit rate<br>drops from <span class="sig-orange">95%</span> to <span class="sig-bad">85%</span>,<br>how much <span class="sig-bad">slower</span> is your system?</div>

<div v-click class="mt-8">
  <span class="el-cue accent"><span class="ico"></span>Pause — actually estimate before we reveal the answer.</span>
</div>

<div v-click class="mt-10">
  <div class="el-card deep" style="max-width:800px; margin-left:auto; margin-right:auto">
    <div class="hd"><ph-calculator-fill style="color:var(--el-accent)" /> Answer</div>
    <div>At 95% hit rate: avg = 0.95 x 0.5ns + 0.05 x 100ns = <span class="sig-good">5.5 ns</span></div>
    <div class="mt-2">At 85% hit rate: avg = 0.85 x 0.5ns + 0.15 x 100ns = <span class="sig-bad">15.4 ns</span></div>
    <div class="el-small mt-3 sig-dim">That's <b style="color:var(--el-ink)">nearly 3x slower</b> from just a 10% drop in hit rate. Cache hits compound.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-lightbulb-fill class="pi" /> Small hit-rate changes have outsized performance impact</span>
</div>

<!--
Time for a pause-and-predict. If your cache hit rate drops from 95% to 85%, how much slower is your system? Pause and actually estimate before we reveal the answer. Here's the math. At 95% hit rate, the average access time is 0.95 times 0.5 nanoseconds plus 0.05 times 100 nanoseconds — that's 5.5 nanoseconds. At 85% hit rate, it's 0.85 times 0.5 plus 0.15 times 100 — that's 15.4 nanoseconds. Nearly 3x slower from just a 10% drop in hit rate. Small hit-rate changes have outsized performance impact because the miss penalty is so large.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04 <span class="el-badge">4</span></div>

<h1>Eviction policy & <span class="sig-orange">TTL</span></h1>

<div class="el-subtitle mt-2">When the drawer is full, what do you remove?</div>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="el-card hot">
    <div class="hd"><ph-trash-fill style="color:var(--el-accent)" /> Eviction = drawer is full</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Drawer can only hold so many items</li>
      <li><ph-check-circle-fill class="i-ok" /> New item comes in → oldest unused goes out</li>
      <li><ph-check-circle-fill class="i-ok" /> <b>LRU</b>: Least Recently Used — the standard policy</li>
      <li><ph-check-circle-fill class="i-ok" /> If you haven't touched it in a while, out it goes</li>
    </ul>
  </div>

  <div v-click class="el-card warm">
    <div class="hd"><ph-clock-fill style="color:var(--el-accent-2)" /> TTL = expiration date</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-be" /> Every item gets an expiration date</li>
      <li><ph-dot-outline-fill class="i-be" /> After TTL, the item is automatically removed</li>
      <li><ph-dot-outline-fill class="i-be" /> Prevents stale data from sitting in the drawer</li>
      <li><ph-dot-outline-fill class="i-be" /> Short TTL = fresher data, more cache misses</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-arrows-clockwise-fill class="pi" /> LRU handles space, TTL handles time</span>
</div>

<!--
Concept four: eviction policy and TTL. When the drawer is full, what do you remove? Eviction is the drawer being full. You can only hold so many items. When a new item comes in, the oldest unused one goes out. That's LRU — Least Recently Used. If you haven't touched it in a while, out it goes. TTL is the expiration date. Every item gets one, and after TTL expires, the item is automatically removed. This prevents stale data from sitting in the drawer. Short TTL means fresher data but more cache misses — more basement trips. LRU handles space — when the drawer is full. TTL handles time — when the data is old.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Eviction & TTL <span class="sig-dim">(continued)</span></div>

<h1>The eviction <span class="sig-orange">process</span></h1>

<div class="el-subtitle mt-2">What happens when a new item arrives and the drawer is full?</div>

<div v-click class="mt-8">
  <div class="el-flow">
    <div class="el-node"><div class="n-step">01</div><div class="n-title">New item</div><div class="n-desc">Data arrives from basement</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">02</div><div class="n-title">Drawer full?</div><div class="n-desc">Check if space available</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">03</div><div class="n-title">Evict LRU</div><div class="n-desc">Remove least recently used</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">04</div><div class="n-title">Store item</div><div class="n-desc">Place new data in drawer</div></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-trash-fill class="pi" /> LRU = evict the least recently used</span>
  <span class="el-chip warm"><ph-clock-fill class="pi" /> TTL = auto-expire after N seconds</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-flow-arrow-fill class="pi" /> New item → check capacity → evict if needed → store</span>
</div>

<!--
The eviction process, step by step. Step one: a new item arrives from the basement. Step two: check if the drawer has space. Step three: if it's full, evict the least recently used item. Step four: store the new data in the drawer. Simple, deterministic, fast. LRU evicts the least recently used. TTL auto-expires after N seconds. The process is always the same: new item, check capacity, evict if needed, store.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Eviction & TTL <span class="sig-dim">(continued)</span></div>

<h1>The <span class="sig-orange">trade-off</span>: freshness vs performance</h1>

<div class="el-subtitle mt-2">Short TTL = fresher but slower. Long TTL = faster but staler.</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:900px">
    <div class="hd"><ph-lightbulb-fill style="color:var(--el-accent-2)" /> The trade-off</div>
    <div>Short TTL → fresher data but more cache misses (more basement trips). <span class="sig-orange">Long TTL → fewer misses but risk of stale data.</span> Pick based on how fast your source data changes.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-scales-fill class="pi" /> TTL is the freshness vs performance trade-off</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill amber"><ph-clock-countdown-fill class="pi" /> LRU handles space, TTL handles time</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">LRU is the most common eviction policy, but not the only one. <b>FIFO</b> (first in, first out) and <b>LFU</b> (least frequently used) exist too. LRU wins in practice because recency is the best predictor of future access.</div>
  </div>
</div>

<!--
Short TTL means fresher data but more cache misses — more basement trips. Long TTL means fewer misses but risk of stale data. Pick based on how fast your source data changes. TTL is the freshness versus performance trade-off. LRU handles space, TTL handles time. And the callout: LRU is the most common policy, but FIFO and LFU exist too. LRU wins in practice because recency is the best predictor of future access.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 05 <span class="el-badge">5</span></div>

<h1>Write-through: update <span class="sig-orange">both</span></h1>

<div class="el-subtitle mt-2">When you change what's in the drawer, update the basement too.</div>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="el-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Write-through</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Update the drawer AND the basement</li>
      <li><ph-check-circle-fill class="i-ok" /> Cache and source are always in sync</li>
      <li><ph-check-circle-fill class="i-ok" /> No stale data — zero inconsistency window</li>
      <li><ph-check-circle-fill class="i-ok" /> Every write goes to both places</li>
    </ul>
  </div>

  <div v-click class="el-card bad">
    <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Write-back (lazy)</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Update only the drawer</li>
      <li><ph-x-circle-fill class="i-no" /> Write to basement later (or never)</li>
      <li><ph-x-circle-fill class="i-no" /> Faster writes, but stale basement</li>
      <li><ph-x-circle-fill class="i-no" /> Crash before flush = data lost</li>
    </ul>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:1100px">
    <div class="hd"><ph-info-fill style="color:var(--el-accent-2)" /> The desk drawer analogy</div>
    <div>You update a file in your desk drawer. <span class="sig-orange">Write-through</span> means you immediately walk down to the basement and update the master copy too. Slower, but the drawer and basement always match.</div>
  </div>
</div>

<!--
Concept five: write-through. When you change what's in the drawer, you need to update the basement too. Write-through means you update the drawer and the basement simultaneously. Cache and source are always in sync. No stale data, zero inconsistency window. Every write goes to both places. The alternative is write-back — update only the drawer, write to the basement later or never. Faster writes, but the basement gets stale. If you crash before the flush, data is lost. The desk drawer analogy: you update a file in your drawer, and write-through means you immediately walk down to the basement and update the master copy too. Slower, but they always match.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Write-through <span class="sig-dim">(continued)</span></div>

<h1>Write-through: <span class="sig-orange">safe but slower</span></h1>

<div class="el-subtitle mt-2">The choice depends on what's worse: slow writes or stale reads.</div>

<div v-click class="mt-8 flex justify-center gap-3">
  <span class="el-chip good">Write-through = safe + consistent</span>
  <span class="el-chip warm">Write-back = fast + risky</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-pencil-fill class="pi" /> Write-through: never stale, but every write is slower</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">Most CPU caches use write-through for L1. Application-level caches (Redis, CDN) often use write-back with a TTL safety net. <b>The choice depends on what's worse: slow writes or stale reads.</b></div>
  </div>
</div>

<!--
Write-through equals safe plus consistent. Write-back equals fast plus risky. Most CPU caches use write-through for L1. Application-level caches like Redis or CDN often use write-back with a TTL safety net. The choice depends on what's worse: slow writes or stale reads.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>"Cache invalidation" is <span class="sig-bad">not</span> just a meme.</h1>

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div style="color:var(--el-ink)"><b>"Cache invalidation is one of the two hard problems in CS. Just accept stale data sometimes."</b></div>
    <div class="el-small mt-3" style="color:var(--el-ink-2)">Stale cache seems harmless — the old data is "close enough." You can always fix it later.</div>
    <ul class="sig-list tight mt-3">
      <li><ph-x-circle-fill class="i-no" /> Stale data in a banking system = wrong balance</li>
      <li><ph-x-circle-fill class="i-no" /> Stale session data = security vulnerability</li>
      <li><ph-x-circle-fill class="i-no" /> Stale config = serving from a decommissioned server</li>
    </ul>
  </div>

  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div style="color:var(--el-ink)"><b>"Stale cache causes more production incidents than almost anything else."</b></div>
    <div class="el-small mt-3" style="color:var(--el-ink-2)">The hard part isn't caching — it's knowing when the cache is wrong.</div>
    <ul class="sig-list tight mt-3">
      <li><ph-check-circle-fill class="i-ok" /> TTL: auto-expire stale entries</li>
      <li><ph-check-circle-fill class="i-ok" /> Write-through: keep cache + source in sync</li>
      <li><ph-check-circle-fill class="i-ok" /> Event-based invalidation: purge on change</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-warning-fill class="pi" /> Every stale cache entry is a ticking time bomb</span>
</div>

<!--
Myth-bust time. The myth: cache invalidation is just one of those hard problems you accept. Stale data is close enough, you can fix it later. Wrong. Stale data in a banking system means a wrong balance. Stale session data means a security vulnerability. Stale configuration means serving traffic from a decommissioned server. The reality: stale cache causes more production incidents than almost anything else. And now you know the solutions — TTL to auto-expire stale entries, write-through to keep cache and source in sync, and event-based invalidation to purge on change. Every stale cache entry is a ticking time bomb.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust <span class="sig-dim">(continued)</span></div>

<h1>The <span class="sig-orange">famous quote</span> — and the reality</h1>

<div class="el-subtitle mt-2">The quote is a joke. The incidents are not.</div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:36ch; text-align:center">
    <span class="mark">"</span>There are only two hard problems in CS: <span class="sig-orange">cache invalidation</span> and naming things.<span class="mark">"</span>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">The quote is a joke. <b>The incidents are not.</b> Stale cache causes more production outages than almost anything else in distributed systems.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-shield-warning-fill class="pi" /> Cache invalidation isn't optional — it's survival</span>
</div>

<!--
The famous quote — there are only two hard problems in computer science, cache invalidation and naming things — that's a joke. The incidents are not. Stale cache causes more production outages than almost anything else in distributed systems. Cache invalidation isn't optional — it's survival.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<h1 class="mt-4">Office <span class="sig-dim">=</span> Cache</h1>

<div class="el-subtitle mt-2">The full analogy-to-term mapping.</div>

<div class="mt-10 flex justify-center">
  <div class="el-card deep" style="max-width:1100px; width:100%">
    <div class="grid grid-cols-2 gap-x-12 gap-y-5 text-left">
      <div><ph-hand-palm-fill class="pi sig-orange" /> Your pocket <span class="sig-dim">=</span> <b>L1 cache</b></div>
      <div><ph-archive-fill class="pi sig-amber" /> Desk drawer <span class="sig-dim">=</span> <b>L2 cache</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-archive-fill class="pi sig-dim" /> Filing cabinet <span class="sig-dim">=</span> <b>L3 cache</b></div>
      <div><ph-warehouse-fill class="pi sig-bad" /> Basement archive <span class="sig-dim">=</span> <b>Main memory (DRAM)</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-check-circle-fill class="pi sig-good" /> Found in drawer <span class="sig-dim">=</span> <b>Cache hit</b></div>
      <div><ph-x-circle-fill class="pi sig-bad" /> Trip to basement <span class="sig-dim">=</span> <b>Cache miss</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-trash-fill class="pi sig-orange" /> Drawer full, remove oldest <span class="sig-dim">=</span> <b>LRU eviction</b></div>
      <div><ph-clock-fill class="pi sig-amber" /> Expiration date <span class="sig-dim">=</span> <b>TTL</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-pencil-fill class="pi sig-good" /> Update drawer AND basement <span class="sig-dim">=</span> <b>Write-through</b></div>
      <div><ph-shield-warning-fill class="pi sig-bad" /> Stale data bomb <span class="sig-dim">=</span> <b>Cache invalidation</b></div>
    </div>
    <div v-click class="mt-6 text-center sig-dim el-small"><ph-camera-fill class="pi" /> Pause and screenshot this — your decoder ring.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill amber"><ph-map-trifold-fill class="pi" /> 10 terms mapped — one analogy, one card</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-arrow-right-fill class="pi" /> Next video: Proxies — Concierge</span>
</div>

<!--
Cheat sheet time. The full analogy-to-term mapping on one card. Your pocket equals L1 cache. Desk drawer equals L2. Filing cabinet equals L3. Basement archive equals main memory — DRAM. Found in drawer equals cache hit. Trip to basement equals cache miss. Drawer full remove oldest equals LRU eviction. Expiration date equals TTL. Update drawer and basement equals write-through. Stale data bomb equals cache invalidation. Pause and screenshot this — it's your decoder ring for the whole episode. Ten terms mapped, one analogy, one card. And coming up next: Proxies, Explained With a Concierge.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Bonus</div>

<h1 class="mt-4">Real <span class="sig-orange">nanosecond</span> numbers</h1>

<div class="el-subtitle mt-2">L1 / L2 / L3 / DRAM — how fast is each level?</div>

<div class="mt-8 grid grid-cols-2 gap-8">
  <div>
    <table class="sig-table">
      <thead><tr><th>Level</th><th>Analogy</th><th>Access time</th><th>Size</th></tr></thead>
      <tbody>
        <tr><td class="band">L1</td><td>Pocket</td><td style="color:var(--el-good)">0.5 ns</td><td>64 KB</td></tr>
        <tr><td class="band">L2</td><td>Desk drawer</td><td style="color:var(--el-accent-2)">5 ns</td><td>512 KB</td></tr>
        <tr><td class="band">L3</td><td>Filing cabinet</td><td style="color:var(--el-accent)">15 ns</td><td>32 MB</td></tr>
        <tr><td class="band">DRAM</td><td>Basement</td><td style="color:var(--el-bad)">100 ns</td><td>32 GB</td></tr>
      </tbody>
    </table>
  </div>

  <div v-click>
    <div class="el-card hot">
      <div class="hd"><ph-lightning-fill style="color:var(--el-accent)" /> In human time</div>
      <div class="el-small mt-1">If 1 L1 access = 1 second, then:</div>
      <ul class="sig-list tight mt-2">
        <li><ph-check-circle-fill class="i-ok" /> L2 = 10 seconds (grab from drawer)</li>
        <li><ph-check-circle-fill class="i-ok" /> L3 = 30 seconds (walk to cabinet)</li>
        <li><ph-x-circle-fill class="i-no" /> DRAM = 3+ minutes (trip to basement)</li>
        <li><ph-x-circle-fill class="i-no" /> SSD = 1.5 days (drive to warehouse)</li>
      </ul>
    </div>
  </div>
</div>

<!--
Bonus segment: the real nanosecond numbers. L1 access time is about 0.5 nanoseconds, at 64 KB. L2 is about 5 nanoseconds, at 512 KB. L3 is about 15 nanoseconds, at 32 MB. DRAM is about 100 nanoseconds, at 32 GB. In human time, if one L1 access equals 1 second, then L2 is 10 seconds, L3 is 30 seconds, DRAM is over 3 minutes, and an SSD would be 1.5 days.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Bonus <span class="sig-dim">(continued)</span></div>

<h1>The <span class="sig-orange">speed gap</span> visualized</h1>

<div class="el-subtitle mt-2">The bar chart makes the 200x gap obvious.</div>

<div v-click class="mt-8">
  <div class="el-chart" style="height:260px; max-width:1000px; margin-left:auto; margin-right:auto">
    <div class="col-item"><div class="col-bar" style="height:0.5%"><div class="val">0.5ns</div></div></div>
    <div class="col-item"><div class="col-bar amber" style="height:5%"><div class="val">5ns</div></div></div>
    <div class="col-item"><div class="col-bar" style="height:15%"><div class="val">15ns</div></div></div>
    <div class="col-item"><div class="col-bar" style="height:100%; background:var(--el-bad)"><div class="val">100ns</div></div></div>
  </div>
  <div class="el-chart-x" style="max-width:1000px; margin-left:auto; margin-right:auto">
    <span>L1</span><span>L2</span><span>L3</span><span>DRAM</span>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-3">
  <span class="el-chip hot"><ph-cpu-fill class="pi" /> L1: 0.5 ns — instant</span>
  <span class="el-chip warm"><ph-archive-fill class="pi" /> L2: ~5 ns — one reach</span>
</div>

<div v-click class="mt-4 flex justify-center gap-3">
  <span class="el-chip"><ph-archive-fill class="pi" /> L3: ~15 ns — walk across room</span>
  <span class="el-chip" style="color:var(--el-bad);border-color:rgba(248,113,113,.5)"><ph-warehouse-fill class="pi" /> DRAM: ~100 ns — basement trip</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-cue"><span class="ico"></span>POE: if 80% L1 hits, 15% L2 hits, 4% L3 hits, 1% DRAM — what's the average access time?</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-timer-fill class="pi" /> 0.8 x 0.5 + 0.15 x 5 + 0.04 x 15 + 0.01 x 100 = 2.75 ns average</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill amber"><ph-chart-line-fill class="pi" /> The 80% L1 hit rate saves you from a 100ns world</span>
</div>

<!--
The bar chart shows the gap visually — the L1 bar is almost invisible, the DRAM bar fills the whole chart. L1 at 0.5 nanoseconds, L2 at about 5, L3 at about 15, DRAM at 100. Now for a POE pause: if you have 80% L1 hits, 15% L2 hits, 4% L3 hits, and 1% DRAM accesses, what's the average access time? The answer: 0.8 times 0.5 plus 0.15 times 5 plus 0.04 times 15 plus 0.01 times 100 equals 2.75 nanoseconds average. The 80% L1 hit rate saves you from a 100-nanosecond world. That's the power of caching.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-20" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:64px">What's the biggest<br><span class="sig-orange">stale cache incident</span><br>you've debugged?</div>
  <div class="el-subtitle mt-6">Tell us in the comments — what broke, and how long did it take to find it?</div>
</div>

<div v-click class="mt-10">
  <div class="el-stat-strip" style="max-width:1000px; margin-left:auto; margin-right:auto">
    <div class="el-stat-cell" style="padding-left:0"><div class="fig" style="color:var(--el-good)">0.5ns</div><div class="cap">L1 — pocket</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--el-accent-2)">5ns</div><div class="cap">L2 — drawer</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--el-accent)">15ns</div><div class="cap">L3 — cabinet</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--el-bad)">100ns</div><div class="cap">DRAM — basement</div></div>
  </div>
</div>

<div v-click class="el-subtitle mt-12">Closer = faster. Fuller = evict. Stale = bomb. <span class="sig-orange">That's caching.</span></div>

<div v-click class="mt-10 flex justify-center">
  <span class="el-chip warm"><ph-arrow-right-fill class="pi" /> Next video: Proxies — Concierge</span>
</div>

<div v-click class="mt-6 flex justify-center gap-3">
  <span class="el-chip"><ph-video-fill class="pi" /> Video 6 of System Design Explained</span>
  <span class="el-chip"><ph-graduation-cap-fill class="pi" /> Prerequisites: Client-Server (V1), Latency vs Throughput (V2)</span>
</div>

<!--
The comment challenge: what's the biggest stale cache incident you've debugged? What broke? How long did it take you to find the root cause? Drop it in the comments. Four numbers to remember: L1 at 0.5 nanoseconds, L2 at 5 nanoseconds, L3 at 15 nanoseconds, DRAM at 100 nanoseconds. Closer equals faster. Fuller equals evict. Stale equals bomb. That's caching in one sentence. Next video: Proxies, Explained With a Concierge. That's video 7. It builds on client-server and caching because a proxy sits between the client and the server, deciding what to forward and what to cache. See you there.
-->