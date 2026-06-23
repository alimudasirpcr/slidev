---
theme: default
title: "System Design Interview · Part 1 — Fundamentals"
info: |
  ## System Design Interview · Part 1 — Fundamentals
  System Design Explained — interview special (1 of 5).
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

<div class="el-kicker"><span class="dot"></span>System Design Interview · Part 1 of 5</div>

<div class="sig-display sig-pop mt-4">Part 1<br><span class="sig-orange">Fundamentals</span></div>

<div class="sig-sub mt-6">the 5 most-asked system-design questions — easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="sig-chip good">1 · very easy</span>
  <span class="sig-chip">2 · easy</span>
  <span class="sig-chip warm">3 · medium</span>
  <span class="sig-chip hot">4 · hard</span>
  <span class="sig-chip" style="border-color:var(--sig-bad);color:var(--sig-bad)">5 · very hard</span>
</div>

<!--
These are five of the most-asked system design interview questions, and they climb from very easy to genuinely hard. Here's how this works: one slide is the question, the next slide is the answer — so when you see a question, pause the video and answer it out loud before I reveal it. The first three are warm-ups most candidates can handle. The last two are the ones that separate mid-level from senior. This is Part one: the fundamentals. Let's see how far you get.
-->

---
class: signal-deck center
---

<div class="sig-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="sig-display mt-8">What's the difference between<br><span class="sig-orange">latency</span> and <span class="sig-orange">throughput</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — and one of the most common opening questions there is. What is the difference between latency and throughput? Pause here and answer it out loud before I show the answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Latency = delay per request · Throughput = volume per second</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="sig-card hot">
    <div class="hd"><ph-timer-fill style="color:var(--sig-orange)" /> latency</div>
    <div style="font-size:26px; line-height:1.45">how long <b>one</b> request takes — the wait, measured in milliseconds</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-gauge-fill style="color:var(--sig-good)" /> throughput</div>
    <div style="font-size:26px; line-height:1.45">how <b>many</b> requests you handle <b>per second</b> — the volume</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-car-fill /> a highway: latency = one car's travel time · throughput = cars per hour — improving one need not improve the other</span>
</div>

<!--
The answer. Latency is how long a single request takes — the delay, the wait, measured in milliseconds. Throughput is how many requests you can handle per second — the volume. The cleanest mental model is a highway: latency is how long it takes one car to drive from end to end; throughput is how many cars pass through per hour. And the key insight that earns the point: you can improve one without improving the other. Adding lanes raises throughput but doesn't make any single car faster; raising the speed limit lowers latency but may not change cars-per-hour. Different problems, different fixes.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="sig-display mt-8">Vertical vs horizontal<br><span class="sig-orange">scaling</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What is the difference between vertical and horizontal scaling? This one comes up in almost every interview. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Vertical = a bigger machine · Horizontal = more machines</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card">
    <div class="hd"><ph-arrow-fat-up-fill style="color:var(--sig-amber)" /> vertical (scale up)</div>
    <div style="font-size:24px; line-height:1.4">add CPU/RAM to <b>one</b> box — simple, but has a <b>ceiling</b> and a single point of failure</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-arrows-out-line-horizontal-fill style="color:var(--sig-good)" /> horizontal (scale out)</div>
    <div style="font-size:24px; line-height:1.4">add <b>more</b> boxes behind a load balancer — near-limitless &amp; resilient, but more complex</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> scale up is the easy first move · scale out is how you actually get big</span>
</div>

<!--
The answer. Vertical scaling — scaling up — means making one machine bigger: add CPU, add RAM. It's the simplest move and needs no code changes, but it hits a hard ceiling, it gets expensive fast, and that one big box is still a single point of failure. Horizontal scaling — scaling out — means adding more machines behind a load balancer. It's near-limitless and resilient, because losing one box doesn't take you down, but it's more complex: you have to handle distributing requests and, crucially, where state lives. The one-liner interviewers want: scale up is the easy first move, scale out is how you actually get big.
-->

---
class: signal-deck center
---

<div class="sig-chip warm" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="sig-display mt-8">What is a <span class="sig-orange">load balancer</span>,<br>and how does it pick a server?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What is a load balancer, and how does it decide which server to send each request to? This is where interviews start filtering. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>It spreads traffic across servers — by an algorithm</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-arrows-split-fill style="color:var(--sig-orange)" /> what it does</div>
    <div style="font-size:23px; line-height:1.4">sits in front of your servers and distributes incoming requests so no single box is overwhelmed</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-list-numbers-fill style="color:var(--sig-amber)" /> how it picks</div>
    <div style="font-size:23px; line-height:1.4">round-robin · least-connections · IP-hash (sticky to the same server)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the bonus point</div>
    <div style="font-size:23px; line-height:1.4">it runs <b>health checks</b> and quietly drops a dead server from rotation — users never see the failure</div>
  </div>
</div>

<!--
The answer. A load balancer sits in front of your pool of servers and distributes incoming requests across them, so no single box gets overwhelmed — it's what makes horizontal scaling actually work. How does it choose? Common algorithms: round-robin just rotates through servers in order; least-connections sends the next request to whichever server is least busy; and IP-hash, or sticky sessions, always routes a given user to the same server. And here's the point that earns you bonus marks: a load balancer also runs health checks, and the moment a server stops responding, it quietly takes it out of rotation — so a server can die and no user ever notices. It's both distribution and availability.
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

<div class="sig-display mt-8">What does <span class="sig-orange">"high availability"</span> mean,<br>and how do you reach four nines?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What does high availability actually mean, and how do you design a system to reach "four nines"? This is a real architecture question. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>No single point of failure — redundancy + failover</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-percent-fill style="color:var(--sig-orange)" /> what it means</div>
    <div style="font-size:23px; line-height:1.4">availability = % uptime · "four nines" = 99.99% ≈ <b>52 minutes</b> of downtime per year</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> how you get there</div>
    <div style="font-size:23px; line-height:1.4">redundancy (N+1), <b>eliminate every single point of failure</b>, health checks + automatic failover, spread across availability zones/regions</div>
  </div>
  <div class="sig-card warm">
    <div class="hd"><ph-shield-warning-fill style="color:var(--sig-amber)" /> the mindset</div>
    <div style="font-size:23px; line-height:1.4">design assuming <b>everything fails</b> — and set an SLA you can actually measure</div>
  </div>
</div>

<!--
The answer. Availability is the percentage of time your system is up and serving. People quote it in nines: three nines is 99.9%, about eight hours of downtime a year; four nines is 99.99%, only about fifty-two minutes a year. How do you reach four nines? You make sure no single failure can take you down. That means redundancy — run N-plus-one of everything so you can lose one and keep going; eliminate every single point of failure, including sneaky shared ones like one database or one load balancer; add health checks with automatic failover so a dead component is replaced without humans; and spread across multiple availability zones or regions so a whole data center can die. The mindset interviewers want to hear: design assuming everything fails, and set an SLA you can actually measure and defend.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px;border-color:var(--sig-bad);color:var(--sig-bad)"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="sig-display mt-8">Explain the <span class="sig-orange">CAP theorem</span> —<br>what does it force you to choose?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. Explain the CAP theorem, and what it forces you to choose. Almost everyone can recite the three letters; far fewer can explain what the trade-off actually is. This is the one that proves you understand distributed systems. Pause, and give it your best shot.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Under a partition: pick Consistency or Availability</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-textbox-fill style="color:var(--sig-orange)" /> the three letters</div>
    <div style="font-size:22px; line-height:1.35"><b>C</b> every read sees the latest write · <b>A</b> every request gets an answer · <b>P</b> the system survives dropped messages between nodes</div>
  </div>
  <div class="sig-card hot">
    <div class="hd"><ph-lightning-fill style="color:var(--sig-orange)" /> the real trade-off</div>
    <div style="font-size:22px; line-height:1.35">networks <b>will</b> partition, so P isn't optional → when one happens you must choose <b>CP</b> (refuse/wait to stay correct) or <b>AP</b> (answer, possibly stale)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the nuance that wins it</div>
    <div style="font-size:22px; line-height:1.35">it's <b>not</b> "pick 2 of 3 forever" — it's the choice you make <b>only during a partition</b>. banks lean CP; feeds/carts lean AP</div>
  </div>
</div>

<!--
The expert answer. CAP stands for Consistency, Availability, and Partition tolerance. Consistency means every read sees the most recent write — everyone sees the same data. Availability means every request gets a response, even if it's not the newest data. Partition tolerance means the system keeps working even when the network drops messages between nodes. Now the part most people get wrong: in any real distributed system, network partitions will happen — so P is not something you get to give up. Which means CAP is really a choice between just C and A, and only during a partition. You either stay consistent by refusing or delaying requests until you can guarantee correctness — that's CP — or you stay available by answering immediately and risk returning stale data — that's AP. The nuance that wins the interview: it is not "pick two of three forever." When the network is healthy you get all three; the trade-off only bites during a partition. A bank balance leans CP — better to error than show wrong money. A social feed or shopping cart leans AP — better to show slightly stale data than go down.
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

<div class="sig-sub mt-5" style="color:var(--sig-dim)">next up: Part 2 — Data &amp; Storage</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including CAP — that's senior-level. Drop your score in the comments, and tell me which concept you'd like explained in full. Every one of these has a complete episode in the System Design Explained series. To learn system design the easy way, subscribe to the channel. And next up in this pack is Part 2 — Data and Storage.
-->
