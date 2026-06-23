---
theme: default
title: "System Design Interview · Part 3 — Scaling & Performance"
info: |
  ## System Design Interview · Part 3 — Scaling & Performance
  System Design Explained — interview special (3 of 5).
  Five most-asked system-design interview questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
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

<div class="el-kicker"><span class="dot"></span>System Design Interview · Part 3 of 5</div>

<div class="sig-display sig-pop mt-4">Part 3<br><span class="sig-orange">Scaling &amp; Performance</span></div>

<div class="sig-sub mt-6">the 5 most-asked system-design questions — easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="sig-chip good">1 · very easy</span>
  <span class="sig-chip">2 · easy</span>
  <span class="sig-chip warm">3 · medium</span>
  <span class="sig-chip hot">4 · hard</span>
  <span class="sig-chip" style="border-color:var(--sig-bad);color:var(--sig-bad)">5 · very hard</span>
</div>

<!--
Welcome to Part three of the System Design interview pack: scaling and performance. Five of the most-asked questions, climbing from very easy to genuinely hard. Same rules: one slide is the question, the next is the answer — so when you see a question, pause and answer it out loud before I reveal it. The first three are warm-ups most candidates can handle. The last two separate mid-level from senior. Let's see how far you get.
-->

---
class: signal-deck center
---

<div class="sig-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="sig-display mt-8">What is <span class="sig-orange">caching</span>,<br>and why use it?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — and one of the most common opening questions there is. What is caching, and why would you use it? Pause here and answer it out loud before I show the answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Keep hot data close — skip the slow path</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="sig-card good">
    <div class="hd"><ph-lightning-fill style="color:var(--sig-good)" /> what it is</div>
    <div style="font-size:26px; line-height:1.45">store frequently-used results in <b>fast</b> storage (memory) so you don't recompute or re-fetch from a slow source — DB, disk, network</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-stack-fill style="color:var(--sig-amber)" /> the layers</div>
    <div style="font-size:26px; line-height:1.45">browser · CDN · app-layer (<b>Redis / Memcached</b>) · DB query cache</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> caching trades a little staleness for big speed and load reduction</span>
</div>

<!--
The answer. A cache stores frequently-used results in fast storage — usually memory — so you don't have to recompute them or re-fetch them from a slow source like a database, disk, or network. It shows up at every layer: the browser caches assets, a CDN caches content near users, the app layer caches with Redis or Memcached, and the database has its own query cache. The point that earns the mark: caching trades a little staleness for a big win in speed and a big drop in load on your slow backends.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="sig-display mt-8">What are cache<br><span class="sig-orange">eviction policies</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What are cache eviction policies? This one comes up almost any time caching does. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>When the cache is full, what gets dropped?</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card">
    <div class="hd"><ph-database-fill style="color:var(--sig-amber)" /> why evict at all</div>
    <div style="font-size:24px; line-height:1.4">a cache is <b>small</b> and lives in expensive memory — so when it fills, something must be dropped to make room</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-list-bullets-fill style="color:var(--sig-good)" /> the policies</div>
    <div style="font-size:24px; line-height:1.4"><b>LRU</b> least recently used · <b>LFU</b> least frequently used · <b>TTL</b> expire after a time</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> LRU is the common default · TTL bounds how stale data can get</span>
</div>

<!--
The answer. A cache is small — it lives in expensive memory — so when it fills up, it has to drop something to make room. That choice is the eviction policy. The common ones: LRU, least recently used, drops whatever hasn't been touched in the longest time. LFU, least frequently used, drops whatever gets the fewest hits. And TTL, time to live, simply expires entries after a set duration. The one-liner: LRU is the common default, and TTL is what bounds how stale your data can get.
-->

---
class: signal-deck center
---

<div class="sig-chip warm" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="sig-display mt-8">What is <span class="sig-orange">rate limiting</span>,<br>and how does it work?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What is rate limiting, and how does it actually work? This is where interviews start filtering. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Cap requests per client — token / leaky bucket</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-shield-check-fill style="color:var(--sig-orange)" /> what it does</div>
    <div style="font-size:23px; line-height:1.4">protects a service from <b>overload and abuse</b> by limiting requests per user/IP per time window</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-drop-fill style="color:var(--sig-amber)" /> the algorithms</div>
    <div style="font-size:23px; line-height:1.4"><b>token bucket</b> (allows bursts) · <b>leaky bucket</b> (smooths) · fixed / sliding window</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the bonus point</div>
    <div style="font-size:23px; line-height:1.4">it returns HTTP <b>429</b> (Too Many Requests) and is often enforced at the <b>API gateway</b></div>
  </div>
</div>

<!--
The answer. Rate limiting protects a service from overload and abuse by capping how many requests a given user or IP can make in a time window. The classic algorithms: token bucket hands out tokens at a steady rate and lets you spend a burst when you have them saved up; leaky bucket drains requests at a fixed rate, smoothing traffic out; and fixed or sliding window simply counts requests per interval. The bonus point that earns the mark: when a client exceeds the limit, the service returns HTTP 429, Too Many Requests, and this is usually enforced up front at the API gateway rather than deep in your code.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="sig-display mt-4">That was the easy half.</div>

<div class="sig-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you're interviewing for a <b style="color:var(--sig-ink)">senior role</b>, you should be able to answer the <span class="sig-orange">last two</span> — this is where mid-level and senior split.</div>

<div class="mt-8 flex justify-center">
  <span class="sig-chip warm"><ph-warning-fill /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!--
Quick checkpoint. If you answered the first three, nice — but those were the easy half, the questions almost any developer can handle. Here's the honest line: if you're interviewing for a senior role, you should be able to answer the last two. This is exactly where mid-level and senior candidates split. The difficulty is about to jump — question four is hard, question five is genuinely tough. Keep going.
-->

---
class: signal-deck center
---

<div class="sig-chip hot" style="font-size:24px;padding:8px 20px"><ph-fire-fill /> Question 4 · HARD</div>

<div class="sig-display mt-8">What is <span class="sig-orange">consistent hashing</span>,<br>and what problem does it solve?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What is consistent hashing, and what problem does it actually solve? This is a real distributed-systems question. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Map keys to nodes so adding/removing one moves few keys</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-warning-fill style="color:var(--sig-orange)" /> the problem</div>
    <div style="font-size:23px; line-height:1.4">naive <b>hash(key) % N</b> remaps almost everything when N changes (a node added or removed) → cache stampede / massive reshuffle</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the fix</div>
    <div style="font-size:23px; line-height:1.4">place nodes and keys on a <b>ring</b> — adding/removing a node only moves the keys near it (about <b>1/N</b>), not all of them</div>
  </div>
  <div class="sig-card warm">
    <div class="hd"><ph-circles-three-fill style="color:var(--sig-amber)" /> the detail</div>
    <div style="font-size:23px; line-height:1.4"><b>virtual nodes</b> balance the ring — used by caches, sharded DBs, and CDNs</div>
  </div>
</div>

<!--
The answer. Start with the problem. The naive way to spread keys across N servers is hash the key, mod N. It works — until N changes. Add or remove a single node and the modulus shifts, so almost every key now maps somewhere new. For a cache that means a stampede: nearly every entry misses at once and slams the database. Consistent hashing fixes this. You place both the nodes and the keys on a ring — a hash circle — and each key belongs to the next node clockwise. Now when you add or remove a node, only the keys sitting near that one spot move — about one over N of them — and everything else stays put. The detail that earns the mark: real systems add virtual nodes, many points on the ring per physical server, to keep the load balanced. It's what powers distributed caches, sharded databases, and CDNs.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px;border-color:var(--sig-bad);color:var(--sig-bad)"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="sig-display mt-8"><span class="sig-orange">Cache invalidation</span> at scale —<br>how do you avoid stale data and stampedes?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. Cache invalidation at scale: how do you avoid serving stale data, and how do you avoid stampedes? Almost everyone can name a cache; far fewer can explain how to keep it correct under load. This is the one that proves you understand distributed systems. Pause, and give it your best shot.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>The hard part: keeping cache and source in sync</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--sig-orange)" /> the strategies</div>
    <div style="font-size:22px; line-height:1.35"><b>write-through</b> (write cache + DB together) · <b>write-behind</b> · <b>cache-aside</b> + invalidate on write · <b>TTL</b></div>
  </div>
  <div class="sig-card hot">
    <div class="hd"><ph-lightning-fill style="color:var(--sig-orange)" /> the stampede</div>
    <div style="font-size:22px; line-height:1.35">the <b>thundering herd</b>: many cache misses hit the DB at once → fix with <b>request coalescing</b> (single-flight), <b>TTL jitter</b>, and <b>stale-while-revalidate</b></div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the nuance that wins it</div>
    <div style="font-size:22px; line-height:1.35">"there are only two hard things in CS… cache invalidation" — choose <b>consistency per key</b> based on need</div>
  </div>
</div>

<!--
The expert answer. The genuinely hard part of caching isn't reading — it's keeping the cache and the source of truth in sync. There are a handful of strategies. Write-through writes to the cache and the database together, so the cache is always current but writes are slower. Write-behind writes the cache now and the database asynchronously. Cache-aside is the common pattern: the app reads from cache, falls back to the DB on a miss, and invalidates the cache entry on every write. And TTL just lets entries expire on their own. Then there's the failure mode at scale: the thundering herd, or stampede. A popular key expires, and suddenly thousands of requests all miss at once and hammer the database. You fix that with request coalescing — single-flight, where only one request fetches and the rest wait on it; with TTL jitter, so keys don't all expire at the same instant; and with stale-while-revalidate, serving the old value while you refresh in the background. The nuance that wins the interview: as the joke goes, there are only two hard things in computer science, and cache invalidation is one of them — so the real skill is choosing the consistency level per key based on what that data actually needs.
-->

---
class: signal-deck center
---

<div class="sig-display mt-2">How many did you get?</div>

<div class="sig-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="sig-orange">5 = senior-level</span></div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your score below — and the one concept you want explained in full.</div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-bell-fill style="color:var(--sig-orange)" /> to learn system design the easy way — <b>subscribe to the channel</b></span>
</div>

<div class="sig-sub mt-5" style="color:var(--sig-dim)">next up: Part 4 — Communication &amp; Architecture</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including cache invalidation — that's senior-level. Drop your score in the comments, and tell me which concept you'd like explained in full. Every one of these has a complete episode in the System Design Explained series. To learn system design the easy way, subscribe to the channel. And next up in this pack is Part 4 — Communication and Architecture.
-->
