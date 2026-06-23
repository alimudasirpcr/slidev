---
theme: default
title: "System Design Interview · Part 4 — Communication & Architecture"
info: |
  ## System Design Interview · Part 4 — Communication & Architecture
  System Design Explained — interview special (4 of 5).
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

<div class="el-kicker"><span class="dot"></span>System Design Interview · Part 4 of 5</div>

<div class="sig-display sig-pop mt-4">Part 4<br><span class="sig-orange">Communication &amp; Architecture</span></div>

<div class="sig-sub mt-6">the 5 most-asked system-design questions — easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="sig-chip good">1 · very easy</span>
  <span class="sig-chip">2 · easy</span>
  <span class="sig-chip warm">3 · medium</span>
  <span class="sig-chip hot">4 · hard</span>
  <span class="sig-chip" style="border-color:var(--sig-bad);color:var(--sig-bad)">5 · very hard</span>
</div>

<!--
These are five of the most-asked system design interview questions, and they climb from very easy to genuinely hard. Here's how this works: one slide is the question, the next slide is the answer — so when you see a question, pause the video and answer it out loud before I reveal it. The first three are warm-ups most candidates can handle. The last two are the ones that separate mid-level from senior. This is Part four: communication and architecture — how services talk to each other and how you wire them together. Let's see how far you get.
-->

---
class: signal-deck center
---

<div class="sig-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="sig-display mt-8">Monolith vs<br><span class="sig-orange">microservices</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — and one of the most common opening questions in any architecture interview. What is the difference between a monolith and microservices? Pause here and answer it out loud before I show the answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>One deployable vs many small services</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="sig-card">
    <div class="hd"><ph-cube-fill style="color:var(--sig-amber)" /> monolith</div>
    <div style="font-size:25px; line-height:1.45">one codebase, one deploy — simple to build, test, and deploy, but it scales and evolves as <b>one big unit</b></div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-squares-four-fill style="color:var(--sig-good)" /> microservices</div>
    <div style="font-size:25px; line-height:1.45">many small <b>independently-deployable</b> services — independent scaling and team ownership, but network complexity and ops overhead</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> start with a monolith · split into microservices when team size or scale demands it — don't start distributed</span>
</div>

<!--
The answer. A monolith is one codebase deployed as a single unit. It's simple to build, test, and deploy — everything is in one place — but it scales and evolves as one big unit, so a small change means redeploying the whole thing, and you can't scale just the busy part. Microservices are many small, independently-deployable services. Each can be scaled on its own and owned by its own team, which is great as you grow — but you pay for it with network complexity, distributed failures, and a lot more operational overhead. The line interviewers want to hear: start with a monolith, and split into microservices only when team size or scale actually demands it. Don't start distributed — it's a tax you pay before you need it.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="sig-display mt-8">REST vs gRPC —<br>when do you use <span class="sig-orange">each</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. REST versus gRPC — when do you use each one? This comes up the moment you start designing how services talk. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>REST = simple/universal · gRPC = fast/typed</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card">
    <div class="hd"><ph-globe-fill style="color:var(--sig-amber)" /> REST + JSON / HTTP</div>
    <div style="font-size:24px; line-height:1.4">human-readable and <b>universal</b> — great for public APIs and browsers</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-lightning-fill style="color:var(--sig-good)" /> gRPC + protobuf / HTTP/2</div>
    <div style="font-size:24px; line-height:1.4">binary, <b>typed contracts</b> and streaming, low-latency — great for internal service-to-service calls</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> public edge → REST · high-throughput internal calls → gRPC</span>
</div>

<!--
The answer. REST with JSON over HTTP is human-readable and universal — every language, every browser, every tool speaks it. That makes it the right default for public APIs and anything a browser talks to. gRPC uses protobuf over HTTP/2: it's binary, so it's compact and fast; it has typed contracts defined in a schema, so the client and server agree on shape; and it supports streaming. That makes it ideal for low-latency, high-volume internal service-to-service calls. The one-liner: at the public edge, reach for REST; for high-throughput internal calls between your own services, reach for gRPC.
-->

---
class: signal-deck center
---

<div class="sig-chip warm" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="sig-display mt-8">What is a <span class="sig-orange">message queue</span>,<br>and why go asynchronous?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What is a message queue, and why would you go asynchronous instead of just calling a service directly? This is where interviews start filtering. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Decouple producers from consumers — buffer the spikes</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-queue-fill style="color:var(--sig-orange)" /> what it does</div>
    <div style="font-size:23px; line-height:1.4">a queue (Kafka / RabbitMQ / SQS) lets a producer hand off work and move on while consumers process at their own pace</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-check-circle-fill style="color:var(--sig-amber)" /> why it helps</div>
    <div style="font-size:23px; line-height:1.4">decoupling · smoothing traffic spikes · retries and durability · background jobs</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> sync vs async</div>
    <div style="font-size:23px; line-height:1.4">synchronous = wait for the answer <b>now</b> · asynchronous = do it <b>later, reliably</b></div>
  </div>
</div>

<!--
The answer. A message queue — Kafka, RabbitMQ, or SQS — sits between a producer and a consumer. The producer drops a message and immediately moves on; the consumer picks it up and processes it at its own pace. Why does that help? Four big wins: decoupling, so the producer doesn't care if the consumer is up, fast, or even exists yet; smoothing traffic spikes, because the queue absorbs a burst and the consumers drain it steadily; retries and durability, because a message survives until it's actually handled; and background jobs, so slow work like sending email or encoding video happens off the request path. The clean framing: synchronous means wait for the answer now; asynchronous means do it later, reliably.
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

<div class="sig-display mt-8">What does an <span class="sig-orange">API gateway</span> do,<br>and how is it different from a load balancer?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What does an API gateway actually do, and how is it different from a load balancer? People conflate these constantly, and the difference matters. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>One front door: routing + cross-cutting concerns</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-door-open-fill style="color:var(--sig-orange)" /> what a gateway does</div>
    <div style="font-size:23px; line-height:1.4">a single entry point that routes to backend services and handles <b>auth, rate limiting, TLS termination, request aggregation, and logging</b></div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> how it differs from an LB</div>
    <div style="font-size:23px; line-height:1.4">a load balancer just spreads traffic across <b>identical</b> servers · a gateway is <b>application-aware</b> and does layer-7 logic</div>
  </div>
  <div class="sig-card warm">
    <div class="hd"><ph-stack-fill style="color:var(--sig-amber)" /> how they fit together</div>
    <div style="font-size:23px; line-height:1.4">the gateway is the <b>smart edge</b> for microservices — and often sits in front of load balancers</div>
  </div>
</div>

<!--
The answer. An API gateway is a single front door for your system. Every request comes in through it, and it routes to the right backend service — but it also handles all the cross-cutting concerns you don't want each service reimplementing: authentication, rate limiting, TLS termination, aggregating several backend calls into one response, and logging. Now the difference. A load balancer just spreads traffic across a pool of identical servers — it doesn't care what the request is, it only cares about distributing load. A gateway is application-aware: it inspects the request at layer seven and makes routing and policy decisions based on what's in it. The framing that nails it: the gateway is the smart edge for microservices, and it often sits in front of load balancers — gateway decides where the request goes, load balancer decides which instance handles it.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px;border-color:var(--sig-bad);color:var(--sig-bad)"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="sig-display mt-8">Idempotency and delivery guarantees —<br><span class="sig-orange">at-least-once vs exactly-once</span>?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. Idempotency and delivery guarantees: explain at-least-once versus exactly-once. Almost everyone has heard the terms; far fewer can explain why exactly-once is mostly a myth and what you actually do about it. This is the one that proves you understand distributed systems. Pause, and give it your best shot.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Networks retry → make operations safe to repeat</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--sig-orange)" /> at-least-once is the reality</div>
    <div style="font-size:22px; line-height:1.35">most systems guarantee <b>at-least-once</b> delivery, so <b>duplicates happen</b> — retries, redeliveries</div>
  </div>
  <div class="sig-card hot">
    <div class="hd"><ph-target-fill style="color:var(--sig-orange)" /> "exactly-once" is a trick</div>
    <div style="font-size:22px; line-height:1.35">true exactly-once is mostly achieved as <b>at-least-once + idempotency</b> — an idempotency key or dedup so a repeated request has <b>no extra effect</b></div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the design rule</div>
    <div style="font-size:22px; line-height:1.35">design writes to be <b>idempotent</b> (e.g., upsert by key) — never assume a message arrives exactly once</div>
  </div>
</div>

<!--
The expert answer. Start with the reality: in a distributed system, networks fail and time out, so senders retry. That means most systems can only promise at-least-once delivery — the message will arrive, but it might arrive more than once. Duplicates are not an edge case; they're guaranteed to happen eventually through retries and redeliveries. So what about exactly-once? Here's the part that wins the interview: true end-to-end exactly-once is mostly a fiction. What people actually build is at-least-once delivery plus idempotency on the receiving side — you attach an idempotency key, or you deduplicate, so that if the same request shows up twice, the second one has no extra effect. The design rule to state out loud: make your writes idempotent — for example, upsert by key instead of blindly inserting, or check a dedup table before acting. Never assume a message arrives exactly once; assume it can arrive twice and make that harmless.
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

<div class="sig-sub mt-5" style="color:var(--sig-dim)">next up: Part 5 — Distributed Systems</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including idempotency — that's senior-level. Drop your score in the comments, and tell me which concept you'd like explained in full. Every one of these has a complete episode in the System Design Explained series. To learn system design the easy way, subscribe to the channel. And next up in this pack is Part 5 — Distributed Systems.
-->
