---
theme: default
title: "Scalability (Horizontal vs Vertical) — Explained With a Call Center"
info: |
  ## Scalability (Horizontal vs Vertical) — Explained With a Call Center
  Video 4 of System Design Explained series.
  Vertical vs horizontal scaling, stateless vs stateful, bottlenecks and capacity — all through the lens of a call center surviving Black Friday.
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

<div class="el-kicker"><span class="dot"></span>System Design · Video 4</div>

<div class="el-display mt-6 sig-rise">Black Friday.<br />10 agents.</div>

<div v-click class="el-display sig-pop">Give each a faster computer,</div>

<div v-click class="el-display sig-pop"><span class="sig-orange">or hire 10 more agents?</span></div>

<div v-click class="sig-sub mt-10">One scales forever. The other hits a ceiling.</div>

<div v-click class="mt-8 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Vertical</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Horizontal</span>
</div>

<div v-click class="mt-12">
  <div class="el-kicker"><span class="dot"></span>Scalability</div>
</div>

<div v-click>
  <h1 class="mt-2">Horizontal vs Vertical — <span class="sig-orange">Explained With a Call Center</span></h1>
</div>

<div v-click class="el-subtitle mt-4">Video 4 of System Design Explained</div>

<!--
Black Friday. You've got 10 agents at a call center. The phones are ringing off the hook. You need more capacity, fast. Do you give each agent a faster computer, or hire 10 more agents? One of those approaches scales forever. The other hits a ceiling. That's the core question of scalability. Today we're answering it through one analogy — a call center. Vertical scaling, horizontal scaling, stateless versus stateful, bottlenecks, capacity — all of it. By the end, you'll never confuse the two scaling strategies again. Welcome to Video 4 of System Design Explained.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Agenda</div>

<h1 class="mt-2">Six things you'll learn</h1>

<div class="mt-12" style="max-width:1100px; margin-left:auto; margin-right:auto">
  <div class="flex flex-wrap gap-4 justify-center">
    <span class="el-chip hot"><ph-arrow-up-bold /> 1 · Vertical scaling</span>
    <span class="el-chip warm"><ph-arrows-out-bold /> 2 · Horizontal scaling</span>
  </div>
</div>

<div v-click class="mt-6" style="max-width:1100px; margin-left:auto; margin-right:auto">
  <div class="flex flex-wrap gap-4 justify-center">
    <span class="el-chip"><ph-user-circle-bold /> 3 · Stateless vs stateful</span>
    <span class="el-chip"><ph-warning-bold /> 4 · Bottlenecks</span>
  </div>
</div>

<div v-click class="mt-6" style="max-width:1100px; margin-left:auto; margin-right:auto">
  <div class="flex flex-wrap gap-4 justify-center">
    <span class="el-chip"><ph-gauge-bold /> 5 · Capacity and load</span>
    <span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-simple-bold /> 6 · When horizontal fails</span>
  </div>
</div>

<div v-click class="el-small mt-10" style="color:var(--el-dim)">Item 6 is locked — we'll unlock it in the myth-bust segment.</div>

<!--
Here's your agenda. Six topics. Vertical scaling, horizontal scaling, stateless versus stateful, bottlenecks, capacity and load, and one that's locked — when horizontal scaling actually fails. We'll unlock that one when we hit the myth-bust segment. Five items you can see right now, one surprise waiting for you. Let's meet the cast first.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1 class="mt-2">Who's in the call center</h1>

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e" style="position:relative"><ph-headset-bold style="font-size:52px" /><div class="el-badge" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">1</div></div><div class="l"><b>Agent</b>a server</div></div>
  <div class="sig-actor warm"><div class="e" style="position:relative"><ph-desktop-bold style="font-size:52px" /><div class="el-badge" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">2</div></div><div class="l"><b>Better Desk</b>vertical scale</div></div>
</div>

<div v-click class="sig-flow mt-8">
  <div class="sig-actor good"><div class="e" style="position:relative"><ph-users-four-bold style="font-size:52px" /><div class="el-badge" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">3</div></div><div class="l"><b>More Agents</b>horizontal scale</div></div>
</div>

<div v-click class="sig-flow mt-8">
  <div class="sig-actor"><div class="e" style="position:relative"><ph-note-blank-bold style="font-size:52px" /><div class="el-badge" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">4</div></div><div class="l"><b>Personal Notes</b>stateful</div></div>
  <div class="sig-actor warm"><div class="e" style="position:relative"><ph-note-bold style="font-size:52px" /><div class="el-badge" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">5</div></div><div class="l"><b>No Notes</b>stateless</div></div>
</div>

<div v-click class="el-subtitle mt-10">Five down. Two more — the ones that make or break the system.</div>

<!--
Here's our cast. The Agent is a server — they take the calls. The Better Desk is vertical scaling — you upgrade what you already have. More Agents is horizontal scaling — you add more of them. Personal Notes means the agent remembers who called last time — that's stateful. No Notes means the agent starts fresh every call — that's stateless. Five down, two more — the ones that make or break the system.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast (continued)</div>

<h1 class="mt-2">The <span class="sig-orange">pressure</span> players</h1>

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e" style="position:relative"><ph-shield-star-bold style="font-size:52px" /><div class="el-badge ghost" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">6</div></div><div class="l"><b>Supervisor</b>the bottleneck</div></div>
  <div class="sig-actor dim"><div class="e" style="position:relative"><ph-phone-call-fill style="font-size:52px" /><div class="el-badge ghost" style="position:absolute;top:-8px;left:-8px;font-size:18px;width:32px;height:32px;border-radius:10px">7</div></div><div class="l"><b>Call Volume</b>the load</div></div>
</div>

<div v-click class="el-subtitle mt-10">Seven actors. One call center. Every system design concept maps here.</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Vertical = better desk</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Horizontal = more agents</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-note-blank-bold /> Notes = stateful</span>
  <span class="el-chip good"><ph-note-bold /> No notes = stateless</span>
</div>

<!--
The Supervisor is the bottleneck — everything flows through one person. And Call Volume is the load — how many calls are coming in. Seven actors, one analogy, every system design concept maps to one of them. Vertical is a better desk. Horizontal is more agents. Let's start with vertical.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 1 · <span class="el-badge">1</span></div>

<h1 class="mt-2">Vertical scaling — give the agent a <span class="sig-orange">better desk</span></h1>

<div class="el-subtitle mt-2">Same agent. Bigger monitor. Faster computer. More RAM. One machine, more power.</div>

<div class="sig-card good mt-8">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> What works</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Zero code changes — same app, bigger box</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> No distributed-system headaches</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Data stays on one machine — no replication lag</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Fast to implement — swap hardware, done</li>
  </ul>
</div>

<div v-click class="sig-card hot mt-6">
  <div class="hd"><ph-arrow-up-bold style="color:var(--sig-orange)" /> Call center analogy</div>
  <div class="el-body">You give <b>one agent</b> a faster computer, a bigger screen, a better headset. They handle calls faster — but they're still <b>one person</b>. When they go on break, every caller waits.</div>
</div>

<!--
Vertical scaling — the "better desk" strategy. You take your existing agent and give them a faster computer, more RAM, a bigger screen. They handle calls faster, but they're still one person. What works: zero code changes because your app doesn't know the difference. No distributed-system headaches — everything's on one box. Data stays local, no replication lag. And it's fast to implement — swap hardware and you're done. The call center analogy: one agent, better tools, still one person. When they go on break, every caller waits. When they hit their limit, there's nobody else.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 1 · <span class="el-badge">1</span> (continued)</div>

<h1 class="mt-2">Vertical scaling — the <span class="sig-bad">ceiling</span></h1>

<div class="sig-card bad mt-8">
  <div class="hd"><ph-x-circle-fill style="color:var(--sig-bad)" /> The ceiling</div>
  <ul class="sig-list tight">
    <li v-click><ph-x-circle-fill class="i-no" /> Hardware has a max — you can't add RAM forever</li>
    <li v-click><ph-x-circle-fill class="i-no" /> One machine = one point of failure</li>
    <li v-click><ph-x-circle-fill class="i-no" /> Upgrade = downtime (you reboot the agent)</li>
    <li v-click><ph-x-circle-fill class="i-no" /> Cost grows exponentially at the top end</li>
  </ul>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Vertical hits a ceiling. What if instead of going bigger, we go wider?</div>
</div>

<!--
But vertical scaling has a ceiling. Hardware has a max — you literally cannot add RAM forever. One machine means one point of failure. Upgrading means downtime — you have to reboot the agent. And cost grows exponentially at the top end — those last few gigabytes of RAM cost way more than the first ones. Vertical hits a ceiling. What if instead of going bigger, we go wider?
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 2 · <span class="el-badge">2</span></div>

<h1 class="mt-2">Horizontal scaling — <span class="sig-orange">hire more agents</span></h1>

<div class="el-subtitle mt-2">More machines. Same app. Distribute the load. Scale out, not up.</div>

<div class="sig-card good mt-8">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> What works</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Near-infinite capacity — just add machines</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> No single point of failure</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Rolling upgrades — zero downtime</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Commodity hardware — cheap, replaceable</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Auto-scale groups spin up on demand</li>
  </ul>
</div>

<div v-click class="sig-card warm mt-6">
  <div class="hd"><ph-arrows-out-bold style="color:var(--sig-amber)" /> Call center analogy</div>
  <div class="el-body">You <b>hire more agents</b> and put them at more desks. Each one takes calls. The queue shrinks. If one goes on break, the others keep working. But now you need a <b>way to distribute calls</b> — that's a load balancer.</div>
</div>

<!--
Horizontal scaling — the "hire more agents" strategy. You add more machines running the same application and distribute the load across them. Scale out, not up. What works: near-infinite capacity because you can always add more machines. No single point of failure. Rolling upgrades with zero downtime. Commodity hardware that's cheap and replaceable. Auto-scaling groups that spin up on demand. The call center analogy: you hire more agents, put them at more desks. Each one takes calls. The queue shrinks. If one goes on break, the others keep working. But now you need a way to distribute calls — that's a load balancer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 2 · <span class="el-badge">2</span> (continued)</div>

<h1 class="mt-2">Horizontal scaling — the <span class="sig-bad">complexity</span></h1>

<div class="sig-card bad mt-8">
  <div class="hd"><ph-x-circle-fill style="color:var(--sig-bad)" /> The complexity</div>
  <ul class="sig-list tight">
    <li v-click><ph-x-circle-fill class="i-no" /> Data must be replicated or shared</li>
    <li v-click><ph-x-circle-fill class="i-no" /> Network calls replace local calls — latency</li>
    <li v-click><ph-x-circle-fill class="i-no" /> Consistency is hard — who has the latest data?</li>
    <li v-click><ph-x-circle-fill class="i-no" /> Deployment, monitoring, debugging get harder</li>
  </ul>
</div>

<div v-click class="mt-8 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Vertical = bigger box, ceiling</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Horizontal = more boxes, complexity</span>
</div>

<!--
But horizontal scaling brings complexity. Data must be replicated or shared across machines. Local function calls become network calls with real latency. Consistency becomes hard — which machine has the latest data? Deployment, monitoring, and debugging all get harder. Vertical is a bigger box with a ceiling. Horizontal is more boxes with complexity.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 3 · <span class="el-badge">3</span></div>

<h1 class="mt-2">Stateless vs stateful — <span class="sig-orange">notes or no notes</span></h1>

<div class="el-subtitle mt-2">Can the agent remember you from the last call? That answer determines how easily you scale horizontally.</div>

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">S</span>STATEFUL</div>
    <div class="el-body" style="color:var(--el-ink)">The agent keeps <b>personal notes</b> about each client — past issues, preferences, open tickets.</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">L</span>STATELESS</div>
    <div class="el-body" style="color:var(--el-ink)">The agent keeps <b>no personal notes</b>. Everything is in the shared system. Any agent handles any call.</div>
  </div>
</div>

<div v-click class="mt-6">
  <div class="sig-card bad">
    <div class="hd"><ph-x-circle-fill style="color:var(--sig-bad)" /> Stateful problem</div>
    <div class="el-body">If that agent goes on break, the replacement starts from zero. "Let me pull up your file..." — but the file is <b>on their desk</b>, not in the shared system.</div>
  </div>
</div>

<div v-click class="mt-4">
  <div class="sig-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> Stateless solution</div>
    <div class="el-body">"How can I help you today?" — fresh start, every call, any agent. Swap agents freely. Scale horizontally without headaches.</div>
  </div>
</div>

<!--
This is the critical concept. Stateful versus stateless. On the left: stateful — the agent keeps personal notes about each client. Past issues, preferences, open tickets. On the right: stateless — the agent keeps no personal notes. Everything is in the shared system. Any agent handles any call. The stateful problem: if that agent goes on break, the replacement starts from zero. "Let me pull up your file" — but the file is on their desk, not in the shared system. The stateless solution: "How can I help you today?" — fresh start, every call, any agent. Swap agents freely. Scale horizontally without headaches.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 3 · <span class="el-badge">3</span> (continued)</div>

<h1 class="mt-2">The <span class="sig-orange">scaling rule</span> and where state goes</h1>

<div v-click class="sig-card deep">
  <div class="hd"><ph-lightbulb-bold style="color:var(--sig-amber)" /> The scaling rule</div>
  <div class="el-body"><b>Stateless services scale horizontally trivially.</b> Stateful services do not — you have to solve data replication, session stickiness, and consistency first.</div>
</div>

<div v-click class="sig-card good mt-6">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> Where state goes instead</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Database — the shared filing cabinet every agent accesses</li>
    <li><ph-check-circle-fill class="i-ok" /> Cache (Redis, Memcached) — the sticky note wall for fast lookups</li>
    <li><ph-check-circle-fill class="i-ok" /> Client-side (cookies, JWT) — the caller keeps their own ticket</li>
  </ul>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Pause — if your service stores sessions in memory, can you scale it horizontally?</div>
</div>

<div v-click class="mt-4 flex justify-center gap-4">
  <span class="el-chip"><ph-note-blank-bold /> Personal notes = stateful</span>
  <span class="el-chip good"><ph-note-bold /> No notes = stateless</span>
</div>

<!--
The scaling rule: stateless services scale horizontally trivially. Stateful services do not — you have to solve data replication, session stickiness, and consistency first. Where does state go instead? The database is the shared filing cabinet every agent can access. The cache is the sticky note wall for fast lookups like Redis or Memcached. Client-side tokens like cookies and JWTs mean the caller keeps their own ticket. Pause and think — if your service stores sessions in memory, can you scale it horizontally? The answer is no, because a request routed to a different machine won't find that session data.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Pause and predict</div>

<div class="el-display mt-6">Which scaling strategy<br /><span class="sig-orange">survives Black Friday?</span></div>

<div v-click class="el-subtitle mt-10">10x call volume. You have 60 seconds to choose before I reveal the answer.</div>

<div v-click class="mt-14 flex justify-center gap-6">
  <div class="sig-card hot" style="max-width:480px">
    <div class="hd"><ph-arrow-up-bold style="color:var(--sig-orange)" /> Vertical</div>
    <div class="el-body">Bigger box. Faster CPU. More RAM. One machine does 10x the work.</div>
  </div>
  <div class="sig-card good" style="max-width:480px">
    <div class="hd"><ph-arrows-out-bold style="color:var(--sig-good)" /> Horizontal</div>
    <div class="el-body">10x the machines. Same app. Load balancer distributes calls.</div>
  </div>
</div>

<div v-click class="el-small mt-8" style="color:var(--sig-dim)">Hint: think about the ceiling we talked about in Concept 1.</div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>If you guessed horizontal, you're right — but there's a catch.</div>
</div>

<!--
Pause and predict. 10x call volume on Black Friday. Which scaling strategy survives? You have 60 seconds. Vertical: bigger box, faster CPU, more RAM, one machine doing 10x the work. Horizontal: 10x the machines, same app, load balancer distributes calls. Think about the ceiling we talked about in Concept 1. Vertical has a hard limit — hardware maxes out. Horizontal just adds more machines. If you guessed horizontal, you're right — but there's a catch. Some systems can't be split across machines. And that's the myth we need to bust right now.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Myth-bust</div>

<h1 class="mt-2">Horizontal scaling is <span class="sig-bad">NOT</span> always better</h1>

<div class="el-subtitle mt-2">Some systems cannot be split across machines. Period.</div>

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body" style="color:var(--el-ink)">"Just scale horizontally — it always works. Add more nodes to any system and you're good."</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">!</span>REALITY</div>
    <div class="el-body" style="color:var(--el-ink)"><b>Some databases are very difficult to horizontally scale while preserving strong consistency.</b> Relational databases with strong consistency — banking, inventory, reservations — need a single source of truth.</div>
  </div>
</div>

<div v-click class="mt-8">
  <div class="grid grid-cols-3 gap-6">
    <div class="sig-card bad">
      <div class="hd"><ph-database-bold style="color:var(--sig-bad)" /> Hard to split</div>
      <ul class="sig-list tight">
        <li><ph-x-circle-fill class="i-no" /> Relational DBs (PostgreSQL, MySQL)</li>
        <li><ph-x-circle-fill class="i-no" /> Banking ledgers</li>
      </ul>
    </div>
    <div class="sig-card good">
      <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> Easy to split</div>
      <ul class="sig-list tight">
        <li><ph-check-circle-fill class="i-ok" /> Web servers (stateless)</li>
        <li><ph-check-circle-fill class="i-ok" /> API gateways</li>
      </ul>
    </div>
    <div class="sig-card warm">
      <div class="hd"><ph-warning-bold style="color:var(--sig-amber)" /> Possible but complex</div>
      <ul class="sig-list tight">
        <li><ph-warning-fill class="i-be" /> Sharded databases</li>
        <li><ph-warning-fill class="i-be" /> Caches with invalidation</li>
      </ul>
    </div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Database = scale up</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Web tier = scale out</span>
  <span class="el-chip good"><ph-lightning-bold /> Cache = both</span>
</div>

<!--
Time to bust a myth. "Just scale horizontally — it always works." This sounds great in a blog post. It falls apart the moment your data has to be consistent. The reality: some databases are very difficult to horizontally scale while preserving strong consistency. Relational databases with strong consistency guarantees — banking, inventory, reservations — often need a single source of truth. Hard to split: relational databases like PostgreSQL and MySQL, banking ledgers. Easy to split: stateless web servers, API gateways. Possible but complex: sharded databases, caches with invalidation. Database equals scale up. Web tier equals scale out. Cache equals both.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Myth-bust (continued)</div>

<h1 class="mt-2">Why horizontal <span class="sig-bad">fails</span> — and the practical answer</h1>

<div class="sig-card bad mt-8">
  <div class="hd"><ph-x-circle-fill style="color:var(--sig-bad)" /> Why horizontal fails for databases</div>
  <div class="el-body">Splitting a banking ledger across machines <b>without proper distributed consensus</b> means <b>two machines could approve the same funds</b>. That's not a scaling problem — that's a correctness problem.</div>
</div>

<div v-click class="mt-6">
  <div class="sig-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> The practical answer</div>
    <div class="el-body">Most production systems use <b>both</b>. Scale the stateless parts horizontally. Scale the database vertically. Put a cache in front of everything.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-lock-simple-open-bold /> Item 6 unlocked: horizontal fails when data must be consistent.</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>So if horizontal scaling has limits, what actually stops a system from scaling? That's the bottleneck.</div>
</div>

<!--
Why does horizontal fail for databases? Splitting a banking ledger across machines without proper distributed consensus means two machines could approve the same funds simultaneously. That's not a scaling problem — that's a correctness problem. The practical answer: most production systems use both. Scale the stateless parts horizontally. Scale the database vertically. Put a cache in front of everything. And item 6 from our agenda is now unlocked — horizontal fails when data must be consistent. So if horizontal scaling has limits, what actually stops a system from scaling? That's the bottleneck.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 4 · <span class="el-badge">4</span> + Concept 5 · <span class="el-badge">5</span></div>

<h1 class="mt-2">Bottlenecks and <span class="sig-orange">capacity</span></h1>

<div class="el-subtitle mt-2">The supervisor can't keep up. And every system has a supervisor.</div>

<div class="sig-card hot mt-8">
  <div class="hd"><ph-shield-star-bold style="color:var(--sig-orange)" /> The bottleneck — the supervisor</div>
  <div class="el-body mt-2">Every call center has a <b>supervisor</b> — the one person who approves refunds, escalations, exceptions. Every agent goes through them. They are the <b>serial chokepoint</b>.</div>
</div>

<div v-click class="sig-card mt-6">
  <div class="hd"><ph-gauge-bold style="color:var(--sig-amber)" /> Capacity — max calls before hold times spike</div>
  <div class="el-body mt-2">Capacity is not "how many agents you have." It's <b>how many calls the slowest link in the chain can process</b>. Throughput at the bottleneck equals system throughput. Always.</div>
</div>

<div v-click class="mt-6">
  <div class="sig-card deep">
    <div class="hd"><ph-chart-line-up-bold style="color:var(--sig-amber)" /> What happens at capacity</div>
    <ul class="sig-list tight">
      <li><ph-arrow-line-up-bold class="i-do" /> Below capacity — agents handle it, queue is empty</li>
      <li><ph-arrow-line-up-bold class="i-be" /> At capacity — every agent busy, queue starts growing</li>
      <li><ph-arrow-line-up-bold class="i-no" /> Above capacity — hold times explode, callers abandon</li>
    </ul>
  </div>
</div>

<!--
Now bottlenecks and capacity. Every call center has a supervisor — the one person who approves refunds, handles escalations, signs off on exceptions. Every agent goes through them. They are the serial chokepoint. In system design, this is the database, the message queue, the single sign-on service. Capacity is not how many agents you have. It's how many calls the slowest link in the chain can process. Throughput at the bottleneck equals system throughput. Always. What happens at capacity? Below capacity, agents handle it and the queue is empty. At capacity, every agent is busy and the queue starts growing. Above capacity, hold times explode and callers abandon.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 4 + 5 (continued)</div>

<h1 class="mt-2">How to <span class="sig-orange">fix</span> the bottleneck</h1>

<div class="sig-card good mt-8">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> How to fix the bottleneck</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Scale the bottleneck first — always</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Add agents (horizontal) for the call floor</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Add a co-supervisor (shard the bottleneck)</li>
  </ul>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:30ch; text-align:center">
    <span class="mark">"</span>A system's throughput is determined by its <span class="el-hl-accent">slowest component.</span><span class="mark">"</span>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip bad"><ph-prohibit-bold /> Scaling non-bottlenecks first = wasted money</span>
</div>

<div v-click class="mt-4 flex justify-center gap-4">
  <span class="el-chip hot"><ph-shield-star-bold /> Supervisor = bottleneck</span>
  <span class="el-chip warm"><ph-gauge-bold /> Call volume = load</span>
  <span class="el-chip"><ph-phone-call-fill /> Max calls = capacity</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-callout" style="max-width:1200px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Real-world:</b> your database is usually the supervisor. Scale it vertically, cache aggressively in front of it, and scale everything else horizontally.</div>
  </div>
</div>

<!--
How to fix the bottleneck? Scale the bottleneck first — always. Add agents horizontally for the call floor. Add a co-supervisor — that's sharding the bottleneck. The quote: a system's throughput is determined by its slowest component. Scaling non-bottlenecks first is wasted money. Supervisor equals bottleneck, call volume equals load, max calls equals capacity. And the callout at the bottom: in the real world, your database is usually the supervisor. Scale it vertically, cache aggressively in front of it, and scale everything else horizontally.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<h1 class="mt-2">Call center <span class="sig-orange">decoder ring</span></h1>

<div class="sig-card mt-10" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Call center</th><th>System design</th><th>What it means</th></tr></thead>
    <tbody>
      <tr v-click><td class="who">Agent</td><td class="band">Server</td><td>A single machine running your service</td></tr>
      <tr v-click><td class="who">Better desk</td><td class="band">Vertical scaling</td><td>Upgrade one machine — more CPU, RAM, storage</td></tr>
      <tr v-click><td class="who">More agents</td><td class="band">Horizontal scaling</td><td>Add more machines running the same service</td></tr>
      <tr v-click><td class="who">Personal notes</td><td class="band">Stateful service</td><td>Server keeps session data in memory — hard to scale out</td></tr>
      <tr v-click><td class="who">No notes</td><td class="band">Stateless service</td><td>Server keeps no session data — easy to scale out</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="el-subtitle mt-10" style="color:var(--sig-dim)">First five terms — pause and screenshot.</div>

<!--
Here's your cheat sheet — the full mapping from call center to system design. Agent is a server. Better desk is vertical scaling. More agents is horizontal scaling. Personal notes is a stateful service. No notes is a stateless service. First five terms — pause and screenshot.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet (continued)</div>

<h1 class="mt-2">Call center <span class="sig-orange">decoder ring</span></h1>

<div class="sig-card mt-10" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <tbody>
      <tr v-click><td class="who">Supervisor</td><td class="band">Bottleneck</td><td>The single slow component that limits throughput</td></tr>
      <tr v-click><td class="who">Call volume</td><td class="band">Load</td><td>Incoming requests per second</td></tr>
      <tr v-click><td class="who">Max calls before hold times spike</td><td class="band">Capacity</td><td>Throughput at the bottleneck = system throughput</td></tr>
      <tr v-click><td class="who">Shared filing cabinet</td><td class="band">Database</td><td>External store for state — any agent can access</td></tr>
      <tr v-click><td class="who">Sticky note wall</td><td class="band">Cache</td><td>Fast shared lookups — Redis, Memcached</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="el-subtitle mt-10" style="color:var(--sig-dim)">Pause and screenshot this — your decoder ring for the whole video.</div>

<div v-click class="mt-8 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Vertical = scale up</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Horizontal = scale out</span>
  <span class="el-chip good"><ph-check-circle-bold /> Both = how real systems survive</span>
</div>

<!--
Supervisor is the bottleneck. Call volume is load. Max calls before hold times spike is capacity. Shared filing cabinet is a database. Sticky note wall is a cache. Pause and screenshot this — it's your decoder ring for the whole video. Vertical is scale up, horizontal is scale out, and both is how real systems actually survive.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1 class="mt-2">Visual comparison — <span class="sig-orange">growing vs multiplying</span></h1>

<div class="el-subtitle mt-2">One server getting bigger vs many servers appearing. Watch the difference.</div>

<div class="grid grid-cols-2 gap-10 mt-10">

<div>
  <div class="el-kicker"><span class="dot"></span>Vertical</div>
  <div class="mt-4">
    <div class="sig-card deep" style="width:180px; height:80px; display:flex; align-items:center; justify-content:center;">
      <ph-desktop-bold style="font-size:36px; color:var(--sig-dim)" />
      <span class="sig-mono sig-dim" style="font-size:20px; margin-left:8px">1x</span>
    </div>
  </div>

  <div v-click class="mt-4">
    <div class="sig-card deep" style="width:240px; height:100px; display:flex; align-items:center; justify-content:center; border-color:rgba(255,200,87,.4)">
      <ph-desktop-bold style="font-size:42px; color:var(--sig-amber)" />
      <span class="sig-mono" style="font-size:24px; color:var(--sig-amber); margin-left:8px">4x</span>
    </div>
    <div class="el-small mt-2" style="color:var(--sig-dim)">More RAM, faster CPU</div>
  </div>

  <div v-click class="mt-4">
    <div class="sig-card hot" style="width:300px; height:120px; display:flex; align-items:center; justify-content:center;">
      <ph-desktop-bold style="font-size:50px; color:var(--sig-orange)" />
      <span class="sig-mono sig-orange" style="font-size:28px; margin-left:8px">16x</span>
    </div>
    <div class="el-small mt-2" style="color:var(--sig-dim)">Premium hardware — diminishing returns</div>
  </div>

  <div v-click class="mt-4">
    <div style="width:300px; display:flex; align-items:center; justify-content:center; padding:12px; border:1px dashed var(--sig-bad); border-radius:14px; color:var(--sig-bad); font-family:'JetBrains Mono',monospace; font-size:22px">
      <ph-prohibit-bold style="font-size:28px" /> <span style="margin-left:8px">HARD LIMIT</span>
    </div>
    <div class="el-small mt-2" style="color:var(--sig-bad)">Can't go bigger — hardware ceiling hit</div>
  </div>
</div>

<div>
  <div class="el-kicker"><span class="dot"></span>Horizontal</div>
  <div class="mt-4">
    <div style="display:flex; gap:10px">
      <div class="sig-card deep" style="width:100px; height:80px; display:flex; align-items:center; justify-content:center;">
        <ph-desktop-bold style="font-size:28px; color:var(--sig-dim)" />
      </div>
    </div>
  </div>

  <div v-click class="mt-4">
    <div style="display:flex; gap:10px; flex-wrap:wrap">
      <div class="sig-card deep" style="width:100px; height:80px; display:flex; align-items:center; justify-content:center;">
        <ph-desktop-bold style="font-size:28px; color:var(--sig-dim)" />
      </div>
      <div class="sig-card deep" style="width:100px; height:80px; display:flex; align-items:center; justify-content:center;">
        <ph-desktop-bold style="font-size:28px; color:var(--sig-dim)" />
      </div>
      <div class="sig-card deep" style="width:100px; height:80px; display:flex; align-items:center; justify-content:center;">
        <ph-desktop-bold style="font-size:28px; color:var(--sig-dim)" />
      </div>
      <div class="sig-card deep" style="width:100px; height:80px; display:flex; align-items:center; justify-content:center;">
        <ph-desktop-bold style="font-size:28px; color:var(--sig-dim)" />
      </div>
    </div>
    <div class="el-small mt-2" style="color:var(--sig-dim)">4 cheap machines — same capacity</div>
  </div>

  <div v-click class="mt-4">
    <div style="display:flex; gap:8px; flex-wrap:wrap; max-width:400px">
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
      <div class="sig-card" style="width:70px; height:56px; display:flex; align-items:center; justify-content:center; border-color:rgba(52,211,153,.4)">
        <ph-desktop-bold style="font-size:22px; color:var(--sig-good)" />
      </div>
    </div>
    <div class="el-small mt-2" style="color:var(--sig-dim)">16 cheap machines — just keep adding</div>
  </div>

  <div v-click class="mt-4">
    <div style="display:flex; align-items:center; gap:8px; color:var(--sig-good); font-family:'JetBrains Mono',monospace; font-size:22px">
      <ph-arrows-out-bold style="font-size:28px" /> <b>NO CEILING</b> — add more on demand
    </div>
    <div class="el-small mt-2" style="color:var(--sig-good)">Auto-scale group spins up machines when load spikes</div>
  </div>
</div>

</div>

<div v-click class="mt-10 flex justify-center">
  <span class="el-chip warm"><ph-lightning-bold /> Real systems: scale the database up, scale the web tier out, cache everything in between.</span>
</div>

<!--
This is the visual you need to burn into your memory. On the left: vertical scaling. You start with one server at 1x. Then you make it bigger — 4x with more RAM and a faster CPU. Then you go premium — 16x on one machine. And then you hit a hard limit. You literally cannot go bigger. That's the hardware ceiling. On the right: horizontal scaling. You start with one cheap machine. Then you add three more — four cheap machines give you the same capacity as that big vertical box. Then you add twelve more — sixteen cheap machines. And there's no ceiling. You just keep adding on demand. Auto-scale groups spin up machines when load spikes and spin them down when it drops. The chip at the bottom is the practical answer: scale the database up, scale the web tier out, cache everything in between.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-14" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:64px">Have you ever hit a<br /><span class="el-hl-accent">scaling ceiling</span> in production?</div>
  <div class="el-subtitle mt-6">Tell us — which bottleneck surprised you? Was it the database, the network, or something you didn't expect?</div>
</div>

<div v-click class="mt-12">
  <div class="el-stat-strip" style="max-width:1200px; margin-left:auto; margin-right:auto">
    <div class="el-stat-cell" style="padding-left:0"><div class="fig">2</div><div class="cap">scaling strategies</div></div>
    <div class="el-stat-cell"><div class="fig">1</div><div class="cap">question: can your data be split?</div></div>
    <div class="el-stat-cell"><div class="fig" style="color:var(--sig-good)">0</div><div class="cap">systems that scale only one way</div></div>
  </div>
</div>

<div v-click class="el-subtitle mt-10">Scale up what can't be split. Scale out what can. Cache everything in between.</div>

<div v-click class="mt-8">
  <div class="el-subtitle" style="color:var(--sig-dim)">Next video: <b style="color:var(--sig-orange)">Load Balancing</b> — Explained With a Hotel Front Desk</div>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-info-bold /> Prerequisites: Client-Server (Video 1), Latency vs Throughput (Video 2)</span>
</div>

<div v-click class="mt-4 flex justify-center gap-4">
  <span class="el-chip hot"><ph-arrow-up-bold /> Vertical</span>
  <span class="el-chip warm"><ph-arrows-out-bold /> Horizontal</span>
  <span class="el-chip good"><ph-check-circle-bold /> Both</span>
</div>

<!--
Here's your comment challenge: have you ever hit a scaling ceiling in production? Which bottleneck surprised you? Was it the database, the network, or something you didn't expect at all? Drop it in the comments — real stories make this content stick. Three numbers to remember: two scaling strategies, one question that determines everything — can your data be split? And zero — zero systems that scale only one way. Every real system uses both. Scale up what can't be split. Scale out what can. Cache everything in between. Next video: Load Balancing — Explained With a Hotel Front Desk. If you've ever wondered how a load balancer decides which server gets your request, that's exactly what we're covering next. See you there.
-->