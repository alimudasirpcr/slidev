---
theme: default
title: "System Design Interview · Part 5 — Distributed Systems"
info: |
  ## System Design Interview · Part 5 — Distributed Systems
  System Design Explained — interview special (5 of 5).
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

<div class="el-kicker"><span class="dot"></span>System Design Interview · Part 5 of 5</div>

<div class="sig-display sig-pop mt-4">Part 5<br><span class="sig-orange">Distributed Systems</span></div>

<div class="sig-sub mt-6">the 5 most-asked system-design questions — easy → expert. the hardest pack — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="sig-chip good">1 · very easy</span>
  <span class="sig-chip">2 · easy</span>
  <span class="sig-chip warm">3 · medium</span>
  <span class="sig-chip hot">4 · hard</span>
  <span class="sig-chip" style="border-color:var(--sig-bad);color:var(--sig-bad)">5 · very hard</span>
</div>

<!--
This is Part five — the final pack, distributed systems, and the hardest of the lot. These are five of the most-asked system design interview questions, climbing from very easy to genuinely hard. Here's how this works: one slide is the question, the next slide is the answer — so when you see a question, pause the video and answer it out loud before I reveal it. Fair warning: even question one here is only "relatively easy" for this pack. The last two are senior-and-above territory. Let's see if you can run the table.
-->

---
class: signal-deck center
---

<div class="sig-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="sig-display mt-8">What is a <span class="sig-orange">single point of failure</span>,<br>and how do you remove it?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question one — relatively easy, for this pack. What is a single point of failure, and how do you remove it? Pause here and answer it out loud before I show the answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>A part whose failure kills the system — so duplicate it</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="sig-card hot">
    <div class="hd"><ph-warning-octagon-fill style="color:var(--sig-orange)" /> what it is</div>
    <div style="font-size:26px; line-height:1.45">any component with <b>no backup</b> — if it dies, everything dies (one DB, one load balancer, one server)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-copy-fill style="color:var(--sig-good)" /> how you remove it</div>
    <div style="font-size:26px; line-height:1.45"><b>redundancy + failover</b> — run multiples across zones, health-check them, auto-promote a standby</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-magnifying-glass-fill /> hunt for the hidden SPOF — the shared thing everyone quietly depends on</span>
</div>

<!--
The answer. A single point of failure is any component with no backup — if it dies, the whole system goes down with it. Classic examples: one database, one load balancer, one application server. You remove it with redundancy plus failover: run multiple copies, ideally spread across availability zones, health-check them, and automatically promote a standby the moment the primary fails. The point that earns it: the dangerous SPOFs are the hidden ones — the shared thing everyone quietly depends on, like that single database or that one DNS provider. Hunt those down.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="sig-display mt-8">Stateless vs stateful services —<br>why does <span class="sig-orange">stateless</span> scale better?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What is the difference between stateless and stateful services, and why does stateless scale better? This one shows up constantly. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>No local state → any instance can serve any request</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card good">
    <div class="hd"><ph-arrows-out-line-horizontal-fill style="color:var(--sig-good)" /> stateless</div>
    <div style="font-size:24px; line-height:1.4">keeps <b>no</b> client/session data locally — add or remove instances freely; load-balancing &amp; failover are trivial</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-floppy-disk-fill style="color:var(--sig-amber)" /> stateful</div>
    <div style="font-size:24px; line-height:1.4">holds data (sessions/files) — forces <b>sticky routing</b>, hard to scale or replace</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-export-fill /> push state OUT — to a database, cache, or session store — and keep the app tier stateless</span>
</div>

<!--
The answer. A stateless service keeps no client or session data locally, so any instance can serve any request. That means you can add or remove instances freely, and load-balancing and failover become trivial — if one box dies, the next request just goes to another. A stateful service holds data locally, like in-memory sessions or uploaded files, which forces sticky routing — a user has to keep hitting the same box — and that makes it hard to scale out or replace a node. The fix interviewers want to hear: push state OUT — to a database, a cache like Redis, or a dedicated session store — and keep your application tier stateless.
-->

---
class: signal-deck center
---

<div class="sig-chip warm" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="sig-display mt-8">How do you handle<br><span class="sig-orange">failure gracefully</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. In a distributed system things fail constantly — how do you handle that failure gracefully? This is where interviews start filtering. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Timeouts, retries with backoff, circuit breakers</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-timer-fill style="color:var(--sig-orange)" /> timeouts &amp; retries</div>
    <div style="font-size:23px; line-height:1.4">never wait forever — set timeouts; retry with <b>exponential backoff + jitter</b> so you don't stampede a recovering service</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-circuitry-fill style="color:var(--sig-amber)" /> circuit breaker</div>
    <div style="font-size:23px; line-height:1.4">stop hammering a dead dependency — trip open, give it time, then test before resuming</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> graceful degradation</div>
    <div style="font-size:23px; line-height:1.4">serve a <b>fallback or cached result</b> instead of erroring</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-shield-check-fill /> fail fast, retry smart, degrade — don't cascade the failure</span>
</div>

<!--
The answer. The starting assumption is that everything fails, so you design for it. First, timeouts: never wait forever on a call — a hung dependency should fail fast, not block your whole thread pool. Second, retries with exponential backoff plus jitter — retry, but space the attempts out and randomize them, so you don't stampede a service that's just coming back. Third, a circuit breaker: when a dependency is clearly dead, stop hammering it — trip the breaker open, give it time to recover, then test cautiously before resuming. And graceful degradation: when something is down, serve a fallback or a cached result instead of throwing an error. The one-liner: fail fast, retry smart, degrade — don't let one failure cascade into a full outage.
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

<div class="sig-display mt-8">Why do distributed systems need<br><span class="sig-orange">consensus / leader election</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. Why do distributed systems need consensus, or leader election? This is a real architecture question. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Many nodes must agree on one truth</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-users-three-fill style="color:var(--sig-orange)" /> the problem</div>
    <div style="font-size:23px; line-height:1.4">to avoid <b>split-brain</b>, nodes must agree on who the leader is and what value is committed — even when some nodes fail</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> how it's solved</div>
    <div style="font-size:23px; line-height:1.4"><b>quorum (majority)</b> algorithms like Raft or Paxos — a value is committed once a <b>majority</b> acknowledges it</div>
  </div>
  <div class="sig-card warm">
    <div class="hd"><ph-tree-structure-fill style="color:var(--sig-amber)" /> where you see it</div>
    <div style="font-size:23px; line-height:1.4">how <b>etcd</b> and <b>ZooKeeper</b> keep one consistent source of truth — use an <b>odd</b> number of nodes to break ties</div>
  </div>
</div>

<!--
The answer. In a distributed system, multiple nodes have to agree on a single truth — and they have to do it even when some of them crash or the network misbehaves. Why does that matter? Split-brain: if two nodes both think they're the leader, they'll accept conflicting writes and corrupt your data. So the cluster runs a leader election and agrees on one leader, and it agrees on which values are actually committed. The way you do this is with quorum — majority — algorithms like Raft or Paxos: a value is committed only once a majority of nodes acknowledges it, which guarantees there's always one consistent decision even if a minority fails. This is exactly how systems like etcd and ZooKeeper keep one consistent source of truth — and it's why you run an odd number of nodes, so a majority can always break a tie.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px;border-color:var(--sig-bad);color:var(--sig-bad)"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="sig-display mt-8">Design a <span class="sig-orange">URL shortener</span> —<br>how do you approach it?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question, and a true design problem. Design a URL shortener — how do you approach it? Notice the word "approach": they care less about the perfect answer than about how you structure one. Pause, and give it your best shot.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Requirements → estimates → API → data → scale</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-list-checks-fill style="color:var(--sig-orange)" /> requirements + estimates</div>
    <div style="font-size:22px; line-height:1.35">clarify scale — <b>reads ≫ writes</b> — then a back-of-envelope estimate of QPS and storage</div>
  </div>
  <div class="sig-card hot">
    <div class="hd"><ph-code-fill style="color:var(--sig-orange)" /> API + data</div>
    <div style="font-size:22px; line-height:1.35"><b>POST</b> long URL → short code · <b>GET</b> short → redirect · store id↔URL, generate the key via <b>base62 of an ID</b> or a hash (handle collisions)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> scale + the real skill</div>
    <div style="font-size:22px; line-height:1.35"><b>cache</b> hot links, <b>shard</b> the store, <b>CDN/edge</b> for redirects — but the test is the <b>structured approach</b>, not the answer</div>
  </div>
</div>

<!--
The expert answer. Don't jump to a schema — walk the structure. Start with requirements and scale: clarify what's being built, and notice that reads vastly outnumber writes — people click short links far more than they create them. Then a back-of-envelope estimate: rough QPS, rough storage. Next, define the API: POST a long URL and get back a short code; GET the short code and you're redirected. Then the data: store the mapping between an id and the URL, and generate the short key by taking base62 of a numeric ID, or hashing the URL — and have a plan for collisions. Finally, scale: cache the hot links since reads dominate, shard the store as it grows, and push redirects to a CDN or edge for low latency. And the nuance that wins it: the skill being tested isn't the specific answer — it's the structured approach. Requirements, estimates, high-level design, then deep-dive the bottlenecks.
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

<div class="sig-sub mt-5" style="color:var(--sig-dim)">that's the 5-part pack — rewatch Part 1 to test yourself again</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the URL shortener design — that's senior-level. Drop your score in the comments, and tell me which concept you'd like explained in full. Every one of these has a complete episode in the System Design Explained series. To learn system design the easy way, subscribe to the channel. And that's the five-part pack — go back and rewatch Part one to test yourself again.
-->
