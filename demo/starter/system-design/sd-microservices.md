---
theme: default
title: "Microservices — Explained With a Food Truck Festival"
info: |
  ## Microservices — Explained With a Food Truck Festival
  Video 10 of System Design Explained series.
  One truck per cuisine, or one restaurant with a 50-page menu — that's the whole debate.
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

<div class="el-kicker"><span class="dot"></span>Video 10 of System Design Explained</div>

<div class="sig-display mt-6">Amazon's retail site runs<br /><span class="sig-orange">hundreds</span> of microservices.</div>

<div class="sig-sub mt-6">Cart. Checkout. Search. Recommendations. Shipping.<br />Each one deployed, scaled, and broken independently.</div>

<div v-click class="mt-10">
<div class="sig-display" style="font-size:88px">A taco truck does tacos.<br />It does <span class="sig-orange">not</span> also make sushi.</div>
</div>

<div v-click class="mt-8">
<div class="sig-display" style="font-size:88px">That is the idea —<br />and the <span class="sig-orange">problem.</span></div>
</div>

<div v-click class="mt-10 flex gap-4 justify-center flex-wrap">
<span class="el-chip hot">Microservices</span>
<span class="el-chip warm">Food Truck Festival</span>
</div>

<div v-click class="sig-sub mt-4">Prerequisites: Client-Server · Scalability · Load Balancing · Caching · Proxies · CAP Theorem</div>

<!--
Hook: Amazon's retail site runs hundreds of microservices. Each one deployed and scaled independently.
A taco truck does tacos — it does not also make sushi. That is the idea, and the problem.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Agenda</div>

# What we'll cover

<div class="mt-10 flex flex-wrap justify-center gap-4">
  <span class="el-chip hot">1. The 50-Page Menu</span>
  <span v-click class="el-chip warm">2. One Truck Per Cuisine</span>
  <span v-click class="el-chip">3. How Trucks Talk</span>
  <span v-click class="el-chip">4. Scaling — More Tacos</span>
  <span v-click class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-key-fill class="pi" /> 5. Complexity + Data</span>
  <span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-key-fill class="pi" /> 6. Service Mesh</span>
</div>

<div v-click class="sig-sub mt-8">Items 5 and 6 are locked — you'll earn them.</div>

<!--
Agenda: six topics. Items 5 and 6 are locked. Item 5 is locked — viewer earns it by understanding the first four.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# The food truck festival

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e"><ph-building-fill /></div><div class="l"><b>Mega Restaurant</b>the monolith</div></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-truck-fill /></div><div class="l"><b>Taco Truck</b>one microservice</div></div>
  <div v-click class="sig-actor good"><div class="e"><ph-chat-centered-dots-fill /></div><div class="l"><b>Order Window</b>API calls</div></div>
  <div v-click class="sig-actor"><div class="e"><ph-traffic-cone-fill /></div><div class="l"><b>Festival Organizer</b>service mesh</div></div>
  <div v-click class="sig-actor dim"><div class="e"><ph-users-three-fill /></div><div class="l"><b>Customer</b>the user request</div></div>
</div>

<div v-click class="el-subtitle mt-10">One restaurant with a <span class="el-hl-accent">50-page menu</span>, or one truck per cuisine. That's the whole debate.</div>

<!--
Cast: five actors. The Mega Restaurant is the monolith. The Taco Truck is one microservice. The Order Window is how they communicate. The Festival Organizer is the service mesh. The Customer is the user request.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">01</div>

# The 50-page menu

<div class="sig-sub">One kitchen. Every cuisine. Every chef bumping into every other chef.</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card bad">
    <div class="hd"><ph-warning-fill style="color:var(--sig-bad)" /> The Mega Restaurant</div>
    <ul class="sig-list tight">
      <li v-click><ph-x-circle-fill class="i-no" /> One kitchen, 20 chefs, zero elbow room</li>
      <li v-click><ph-x-circle-fill class="i-no" /> A 50-page menu — nobody knows it all</li>
      <li v-click><ph-x-circle-fill class="i-no" /> Sushi chef breaks a fish knife — taco line stops too</li>
      <li v-click><ph-x-circle-fill class="i-no" /> New chef? Good luck learning the whole kitchen</li>
    </ul>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-code-fill style="color:var(--sig-orange)" /> In software terms</div>
    <ul class="sig-list tight">
      <li v-click><ph-arrow-right-fill class="i-do" /> One codebase, one deploy unit</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> In a tightly-coupled monolith, a bug in shipping breaks checkout</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> One database, one schema, one team</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> Scaling = scale everything, even what's fine</li>
    </ul>
  </div>
</div>

<!--
Concept 01: The monolith problem. Left: the restaurant analogy. Right: software translation. Every restaurant problem maps to a monolith problem.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">02</div>

# One truck, one cuisine

<div class="sig-sub">Each truck has its own kitchen, its own ingredients, its own chef.</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> The food truck way</div>
    <ul class="sig-list tight">
      <li v-click><ph-check-circle-fill class="i-ok" /> Taco truck does tacos. Sushi truck does sushi.</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Each truck has its own kitchen — no shared stove</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Sushi chef calls in sick — tacos still serve</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> New taco recipe? Only the taco truck changes</li>
    </ul>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-code-fill style="color:var(--sig-orange)" /> In software terms</div>
    <ul class="sig-list tight">
      <li v-click><ph-arrow-right-fill class="i-do" /> Each service owns one domain</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> Independent deployment — ship cart, don't touch search</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> Independent failure — shipping down, checkout still works</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> Independent scaling — scale just what's hot</li>
    </ul>
  </div>
</div>

<!--
Concept 02: The microservice answer. Each truck is independent. Each service is independent. Independence means resilience, agility, and focused teams.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">03</div>

# How trucks talk

<div class="sig-sub">A customer orders a combo. The taco truck passes the drink order to the beverage truck.</div>

<div class="sig-card mt-6">
  <div class="hd"><ph-chat-centered-dots-fill style="color:var(--sig-orange)" /> Communication patterns</div>
  <div class="grid grid-cols-2 gap-8 mt-4">
    <div>
      <div class="sig-small sig-amber mb-2">Sync — the order window</div>
      <ul class="sig-list tight">
        <li v-click><ph-arrow-right-fill class="i-do" /> Taco truck yells to beverage truck: "Need a horchata!"</li>
        <li v-click><ph-arrow-right-fill class="i-do" /> Waits for the response before serving the combo</li>
        <li v-click><ph-arrow-right-fill class="i-do" /> Beverage truck slammed — taco line stalls</li>
      </ul>
    </div>
    <div>
      <div class="sig-small sig-amber mb-2">Async — the ticket pass</div>
      <ul class="sig-list tight">
        <li v-click><ph-arrow-right-fill class="i-do" /> Taco truck slides a ticket to beverage truck's rack</li>
        <li v-click><ph-arrow-right-fill class="i-do" /> Serves the taco now, beverage truck catches up</li>
        <li v-click><ph-arrow-right-fill class="i-do" /> Beverage truck falls behind — ticket pile grows, tacos keep moving</li>
      </ul>
    </div>
  </div>
</div>

<div v-click class="el-callout mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Key insight:</b> Sync = REST/gRPC. Async = message queues (Kafka, RabbitMQ). The pattern you pick decides what breaks when something is slow.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-lightning-fill /> Wrong pattern = cascade of stalls. Choose wisely.</span>
</div>

<!--
Concept 03: Communication patterns. Sync = yell and wait (REST/gRPC). Async = ticket pass (message queues). The wrong pattern causes cascading failures.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">04</div>

# Scaling — more tacos

<div class="sig-sub">Taco line is 40 people deep. Sushi line is empty. What do you do?</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card bad">
    <div class="hd"><ph-building-fill style="color:var(--sig-bad)" /> The restaurant way</div>
    <ul class="sig-list tight">
      <li v-click><ph-x-circle-fill class="i-no" /> Build a second kitchen — for the whole restaurant</li>
      <li v-click><ph-x-circle-fill class="i-no" /> Double the rent, double the chefs, double everything</li>
      <li v-click><ph-x-circle-fill class="i-no" /> Sushi station sits idle while tacos are swamped</li>
      <li v-click><ph-x-circle-fill class="i-no" /> In software: scale the entire monolith — even parts nobody uses</li>
    </ul>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-truck-fill style="color:var(--sig-good)" /> The food truck way</div>
    <ul class="sig-list tight">
      <li v-click><ph-check-circle-fill class="i-ok" /> Pull up a second taco truck. Done.</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Sushi truck? Doesn't change. Doesn't care.</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Festival ends? Drive the extra taco truck away.</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> In software: scale cart to 10 instances. Search stays at 2.</li>
    </ul>
  </div>
</div>

<!--
Concept 04: Scaling. The restaurant scales everything. The food truck scales only what's busy. Independent horizontal scaling is the microservices superpower.
-->

---
class: signal-deck center
---

<div class="el-cue mt-20">
  <span class="ico"></span>Pause and predict
</div>

<div class="sig-display mt-6" style="font-size:88px">If every truck is independent,<br />what <span class="sig-orange">breaks</span> when you<br />have 20 trucks?</div>

<div v-click class="sig-sub mt-8">Think about it. You already know the answer.</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-brain-fill /> The coordination problem</span>
</div>

<!--
POE pause: If every truck is independent, what breaks when you have 20 trucks? Think about it. You already know the answer — the coordination problem.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 05</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">05</div>

# The coordination problem

<div class="sig-sub">20 trucks at a festival. Who directs traffic? Who handles the complaints?</div>

<div class="sig-card hot mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-warning-fill style="color:var(--sig-orange)" /> Complexity arrives</div>
  <ul class="sig-list tight">
    <li v-click><ph-warning-fill class="i-be" /> Where's the taco truck? Customer doesn't know the layout</li>
    <li v-click><ph-warning-fill class="i-be" /> Taco truck is down — who tells the customer?</li>
    <li v-click><ph-warning-fill class="i-be" /> Beverage truck changed its recipe — taco truck expects the old one</li>
    <li v-click><ph-warning-fill class="i-be" /> Customer wants a refund — which truck took the payment?</li>
    <li v-click><ph-warning-fill class="i-be" /> In software: service discovery, circuit breakers, distributed tracing, saga patterns</li>
  </ul>
</div>

<div v-click class="el-callout mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Key insight:</b> Every coordination problem in a food truck festival maps directly to a distributed systems problem. Discovery, resilience, contracts, and transactions.</div>
</div>

<!--
Concept 05 part 1: The coordination problem — complexity arrives. Service discovery, circuit breakers, distributed tracing, saga patterns.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 05 (continued)</div>
<div class="sig-badge" style="position:absolute;top:96px;right:120px">05</div>

# The coordination problem — Data isolation

<div class="sig-sub">Each truck has its own fridge. What happens when you need the full picture?</div>

<div class="sig-card mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-database-fill style="color:var(--sig-amber)" /> Data isolation</div>
  <ul class="sig-list tight">
    <li v-click><ph-arrow-right-fill class="i-do" /> Each truck has its own ingredients — own fridge, own pantry</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> Taco truck runs out of cilantro — sushi truck has some, but can't share</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> Festival organizer wants total inventory — must visit every truck</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> In software: each service owns its database</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> Cross-service queries? Now you need event sourcing or CQRS</li>
  </ul>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-lightning-fill /> No shared database — isolation is the point, and the cost.</span>
</div>

<!--
Concept 05 part 2: Data isolation. Each service owns its database. Cross-service queries require event sourcing or CQRS.
-->

---
class: signal-deck center
---

<div class="el-cue mt-20">
  <span class="ico"></span>Quick check
</div>

<div class="sig-display mt-6" style="font-size:88px">You've seen the benefits<br />and the <span class="sig-orange">costs</span>.</div>

<div v-click class="sig-sub mt-8">Before we go further — can you name all five costs of microservices we just covered?</div>

<div v-click class="mt-6 flex justify-center flex-wrap gap-3">
  <span class="el-chip">Discovery</span>
  <span class="el-chip">Circuit breakers</span>
  <span class="el-chip">Distributed tracing</span>
  <span class="el-chip">Data isolation</span>
  <span class="el-chip warm">Contract versioning</span>
</div>

<div v-click class="sig-sub mt-6 sig-dim">If you got at least three, you're on track.</div>

<!--
Quick check: cognitive break after the dense Concept 05 stretch. Recall prompt — name the costs of microservices covered so far.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

# Microservices are NOT always better

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">M</span>MYTH</div>
    <div class="el-body" style="color:var(--el-ink)"><b>Microservices are the modern default.</b> If you're not using them, you're behind. Every company should split their monolith into services.</div>
    <div class="el-small" style="color:var(--el-dim)">The thinking: Netflix did it, Amazon did it, so should you.</div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">R</span>REALITY</div>
    <div class="el-body" style="color:var(--el-ink)"><b>A 50-page menu is only a problem when 20 chefs keep bumping into each other.</b> Team of 3? Monolith is faster to build, easier to debug, simpler to deploy.</div>
    <div class="el-small" style="color:var(--el-dim)">The cost: distributed complexity, network failures, data consistency headaches.</div>
  </div>
</div>

<div v-click class="el-callout mt-8" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Rule of thumb:</b> If your monolith doesn't hurt yet, don't split it. Pain first, refactor second.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> Microservices solve organization problems, not code problems.</span>
</div>

<!--
Myth-bust: Microservices are NOT always better. A 50-page menu is only a problem when 20 chefs keep bumping into each other. Pain first, refactor second.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust (continued)</div>

# When to start, split, or tread carefully

<div class="grid grid-cols-3 gap-6 mt-10">
  <div class="sig-card">
    <div class="hd"><ph-arrow-up-right-fill style="color:var(--sig-good)" /> Start monolith when</div>
    <ul class="sig-list tight">
      <li v-click><ph-check-circle-fill class="i-ok" /> Small team (under 8)</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> One domain</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Still exploring the problem</li>
    </ul>
  </div>
  <div v-click class="sig-card">
    <div class="hd"><ph-arrows-out-fill style="color:var(--sig-orange)" /> Split when</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-be" /> Deploy bottlenecks</li>
      <li><ph-dot-outline-fill class="i-be" /> Team communication overhead</li>
      <li><ph-dot-outline-fill class="i-be" /> Independent scaling needed</li>
    </ul>
  </div>
  <div v-click class="sig-card warm">
    <div class="hd"><ph-warning-fill style="color:var(--sig-amber)" /> Never forget</div>
    <ul class="sig-list tight">
      <li><ph-warning-fill class="i-be" /> Network calls replace function calls</li>
      <li><ph-warning-fill class="i-be" /> Data is now distributed</li>
      <li><ph-warning-fill class="i-be" /> Debugging is 10x harder</li>
    </ul>
  </div>
</div>

<!--
Myth-bust continued: When to start monolith, when to split, and what never to forget.
-->

---
class: signal-deck center
---

<div class="el-cue mt-20">
  <span class="ico"></span>Pause and recall
</div>

<div class="sig-display mt-6" style="font-size:88px">Before the cheat sheet —<br />can you map the <span class="sig-orange">festival</span><br />to the software?</div>

<div v-click class="sig-sub mt-8">If you can explain each analogy row to a friend, you own this topic.</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-brain-fill /> Decoder ring coming up next.</span>
</div>

<!--
POE pause 2: Before the cheat sheet, pause and recall. Can you map each festival concept to its software term? If you can explain it to a friend, you own it.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

# The decoder ring

<div class="sig-card mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-map-trifold-fill style="color:var(--sig-orange)" /> Food Truck Festival → Microservices</div>
  <table class="sig-table">
    <thead><tr><th>Festival</th><th>Software</th></tr></thead>
    <tbody>
      <tr v-click><td class="band">Mega restaurant with 50-page menu</td><td class="who">Monolith</td></tr>
      <tr v-click><td class="band">One truck per cuisine</td><td class="who">Microservice</td></tr>
      <tr v-click><td class="band">Each truck has own kitchen</td><td class="who">Independent deployment</td></tr>
      <tr v-click><td class="band">Order window (yell and wait)</td><td class="who">Synchronous API (REST / gRPC)</td></tr>
    </tbody>
  </table>
</div>

<div class="sig-sub mt-6 sig-dim">Pause and screenshot — part 1 of 2.</div>

<!--
Cheat sheet part 1: first four rows of the analogy-to-term mapping.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet (continued)</div>

# The decoder ring — part 2

<div class="sig-card mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-map-trifold-fill style="color:var(--sig-orange)" /> Food Truck Festival → Microservices</div>
  <table class="sig-table">
    <thead><tr><th>Festival</th><th>Software</th></tr></thead>
    <tbody>
      <tr v-click><td class="band">Ticket pass (slide and serve)</td><td class="who">Async messaging (Kafka / RabbitMQ)</td></tr>
      <tr v-click><td class="band">Festival organizer</td><td class="who">Service mesh / API gateway</td></tr>
      <tr v-click><td class="band">Pull up a second taco truck</td><td class="who">Independent horizontal scaling</td></tr>
      <tr v-click><td class="band">Each truck has own ingredients</td><td class="who">Database per service</td></tr>
    </tbody>
  </table>
</div>

<div class="sig-sub mt-6 sig-dim">Pause and screenshot — part 2 of 2.</div>

<!--
Cheat sheet part 2: last four rows of the analogy-to-term mapping.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

# From monolith to service mesh

<div class="sig-sub mt-2">The Mega Restaurant doesn't become a festival overnight. Here's the journey.</div>

<div class="el-flow mt-10">
  <div class="el-node"><div class="n-step">01</div><div class="n-title">Monolith</div><div class="n-desc">One app, one DB, one deploy</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">02</div><div class="n-title">Extract service</div><div class="n-desc">Pull out the highest-traffic domain first</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">03</div><div class="n-title">API gateway</div><div class="n-desc">Single entry point, routes to services</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">04</div><div class="n-title">Service mesh</div><div class="n-desc">Sidecar proxies handle discovery, retries, tracing</div></div>
</div>

<div v-click class="el-callout mt-8" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>The Strangler Fig pattern:</b> Don't rewrite. Extract one service at a time. Route traffic through the gateway. In practice, some domains may stay in the monolith permanently.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-lightning-fill /> The restaurant didn't close — it became the festival, one truck at a time.</span>
</div>

<!--
Bonus: The migration journey from monolith to service mesh. Step by step: monolith → extract service → API gateway → service mesh. The Strangler Fig pattern: don't rewrite, extract incrementally.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-20" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="sig-display mt-4" style="font-size:64px">Have you worked on a system<br />that <span class="sig-orange">broke</span> after splitting<br />into microservices?</div>
  <div class="sig-sub mt-6">Tell us in the comments — what broke, and how long did it take to fix?</div>
</div>

<div v-click class="el-stat-strip mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">1</div><div class="cap">truck, 1 cuisine — the principle</div></div>
  <div class="el-stat-cell"><div class="fig">2</div><div class="cap">ways to talk — sync and async</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--sig-bad)">0</div><div class="cap">shared kitchens — isolation is the point</div></div>
</div>

<div v-click class="sig-sub mt-10">One truck per cuisine. Own kitchen. Own ingredients. Talk when you need to.</div>

<div v-click class="sig-sub mt-4 sig-dim">Next video: <span class="sig-orange">Rate Limiting — Turnstile</span></div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip"><ph-thumbs-up-fill /> Like if you learned something</span>
  <span class="el-chip warm"><ph-share-fill /> Share with your team</span>
  <span class="el-chip good"><ph-bell-fill /> Subscribe for Video 11</span>
</div>

<div v-click class="sig-small mt-6 sig-dim">System Design Explained — Video 10 of 50</div>

<!--
Outro: Comment challenge about systems that broke after splitting. Three takeaway numbers. Next video tease: Rate Limiting — Turnstile.
-->