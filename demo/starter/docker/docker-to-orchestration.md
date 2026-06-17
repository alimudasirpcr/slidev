---
theme: default
title: "From One Box to a Fleet — Docker → Orchestration (Series Finale)"
info: |
  ## From One Box to a Fleet — Explained With a Whole Shipping Line
  Video 12 (finale) of Docker Explained series.
  Compose runs one port. A global shipping LINE coordinates hundreds of ports, scales on
  demand, and auto-replaces boxes that fall overboard — that's orchestration (Kubernetes).
  Docker packs and runs the boxes; orchestration decides where they go. Plus the grand recap.
class: port-deck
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

<div class="el-card deep mx-auto" style="max-width:840px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> everything so far: one machine</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-teal">your laptop</span> <span class="port-dim">→ a handful of boxes</span></div>
    <div><span class="port-rust">Netflix</span> <span class="port-dim">→ thousands of boxes, thousands of servers</span></div>
    <div><span class="port-dim"># a box crashes at 3am → it's replaced before you wake</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">One port… meet a whole<br><span class="port-yellow">shipping line.</span></div>

<div v-click class="port-sub mt-6">From One Box to a Fleet — Docker → Orchestration</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 12 · the finale</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">First, the grand recap — the entire port you've built, in one frame.</div>

<!--
Everything we've built across this whole series runs on one machine — your laptop, one server, a single port on the dock. And that's genuinely powerful. But Netflix doesn't run on one machine. It runs thousands of containers across thousands of servers, and when one crashes at three in the morning, something replaces it automatically, before anyone wakes up. The port you've learned is real — now picture a thousand of them, coordinated. That's where Docker hands off to the next layer. This is the finale: From One Box to a Fleet. Welcome to Docker Explained, Video 12. And first, we're going to recap the entire port you've built — in one frame.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The final route</div>

<h1>6 stops to finish the journey</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the grand recap: the whole port</span>
  <span class="el-chip"><span class="el-badge">2</span> the ceiling: it's all one machine</span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> the shipping line: orchestration</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> self-healing &amp; scaling — the magic</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "Kubernetes replaces Docker"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> where you go from here</span></div>
</div>

<div v-click class="port-sub mt-8">one last analogy — many coordinated ports make a global shipping line</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 4 and 5 are locked — the leap from one port to a thousand</div>

<!--
Six stops to finish the journey. One: the grand recap — the whole port, in a single frame. Two: the ceiling we've hit — everything's on one machine. Three: the shipping line — what orchestration is. Stop four is locked: self-healing and scaling, the genuinely magical part. Stop five is locked too: the myth that Kubernetes replaces Docker. And six: where you go from here. One last analogy: many coordinated ports make a global shipping line.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Eleven videos ago</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-question-fill /> "what even is a container?"</span>
</div>

<div v-click class="port-display mt-10">Look how far<br>you've <span class="port-yellow">actually come.</span></div>

<!--
Before we go forward, look back. Eleven videos ago, the word container probably meant nothing to you — it was just jargon people threw around. Now you understand the entire system: how a container is built, shipped, stored, connected, and orchestrated. That's a real, professional mental model, and you earned it one analogy at a time. So let's assemble the whole picture — every piece you've learned — into one frame.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · grand recap (I)</div>

<h1>The container idea</h1>

<div class="grid grid-cols-1 gap-3 mt-6" style="max-width:920px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card teal"><div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> the sealed box → a <b>container</b> <span class="port-dim">· a fenced, capped process (DK03)</span></div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> the frozen mold → an <b>image</b> <span class="port-dim">· read-only, stamps boxes (DK04)</span></div></div>
  <div v-click class="port-card"><div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> stacked pallets → <b>layers</b> <span class="port-dim">· shared, cached (DK05)</span></div></div>
  <div v-click class="port-card"><div class="hd"><ph-clipboard-text-fill style="color:var(--port-dim)" /> the packing manifest → a <b>Dockerfile</b> <span class="port-dim">· the recipe (DK06)</span></div></div>
</div>

<!--
Grand recap, part one — the container idea. The sealed box is a container: an ordinary process, fenced off with namespaces and capped with cgroups, from video three. The frozen mold is an image: a read-only template you stamp boxes from, video four. Stacked pallets are layers: the shared, cached slices an image is built from, video five. And the packing manifest is a Dockerfile: the plain-text recipe a crew follows to build the mold, video six. Four ideas, and you already feel how they click together.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · grand recap (II)</div>

<h1>Shipping &amp; connecting</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:920px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-arrows-left-right-fill style="color:var(--port-teal)" /> <b>build · run · push</b> <span class="port-dim">· cast, stamp, ship — the daemon does the lifting (DK07)</span></div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-warehouse-fill style="color:var(--port-yellow)" /> the central warehouse → a <b>registry</b> <span class="port-dim">· Docker Hub, pinned tags (DK08)</span></div></div>
  <div v-click class="port-card teal"><div class="hd"><ph-database-fill style="color:var(--port-teal)" /> the dockside warehouse → a <b>volume</b> <span class="port-dim">· data that outlives the box (DK09)</span></div></div>
  <div v-click class="port-card"><div class="hd"><ph-road-horizon-fill style="color:var(--port-dim)" /> roads &amp; gates → <b>networking</b> <span class="port-dim">· name DNS + published ports (DK10)</span></div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-clipboard-text-fill style="color:var(--port-yellow)" /> the fleet manifest → <b>Compose</b> <span class="port-dim">· one file, one machine (DK11)</span></div></div>
</div>

<!--
Grand recap, part two — shipping and connecting. Build, run, push: cast the mold, stamp a box, ship it — and remember, a background daemon does the actual lifting, video seven. The central warehouse is a registry, like Docker Hub, where molds live under pinned version tags, video eight. The dockside warehouse is a volume: storage that outlives the disposable box, so your data survives, video nine. Roads and gates are networking: boxes find each other by name on a network you create, and a published port is the gate to the outside, video ten. And the fleet manifest is Compose: one file that brings up your whole convoy on one machine, video eleven. That's the entire port.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the whole port, one frame</div>

<h1>Everything you've built</h1>

<div v-click class="port-flow mt-8 gap-3" style="flex-wrap:wrap; justify-content:center">
  <span class="el-chip"><ph-clipboard-text-fill /> Dockerfile</span>
  <div class="port-arrow" style="min-width:30px"></div>
  <span class="el-chip hot"><ph-snowflake-fill /> image</span>
  <div class="port-arrow" style="min-width:30px"></div>
  <span class="el-chip teal"><ph-cube-fill /> container</span>
  <div class="port-arrow" style="min-width:30px"></div>
  <span class="el-chip"><ph-warehouse-fill /> registry</span>
</div>

<div v-click class="port-flow mt-4 gap-3" style="flex-wrap:wrap; justify-content:center">
  <span class="el-chip teal"><ph-database-fill /> volume</span>
  <span class="el-chip"><ph-road-horizon-fill /> network</span>
  <span class="el-chip hot"><ph-clipboard-text-fill /> Compose</span>
</div>

<div v-click class="port-sub mt-7">pause and screenshot — this is the whole mental model, one frame</div>

<!--
And here it is, the whole port in one frame. A Dockerfile builds an image; an image stamps a container; images live in a registry. Volumes keep your data, networks connect your boxes, and Compose ties the whole fleet together. Every video you watched is one tile in this picture. Pause and screenshot this one — this is the complete Docker mental model, and if you understand this single frame, you understand Docker. Genuinely well done. Now — the one thing it can't do yet.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the ceiling</div>

<h1>It all runs on one machine</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card" style="max-width:880px">
    <div class="hd"><ph-desktop-fill style="color:var(--port-teal)" /> one port = one machine</div>
    <div style="font-size:28px; line-height:1.45">Compose, volumes, networks — brilliant, but all on a <b>single host</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> so what happens when…</div>
    <div style="font-size:28px; line-height:1.45">that machine <b>dies</b>? traffic <b>10×'s</b>? a box <b>crashes</b> at 3am?</div>
  </div>
</div>

<!--
Stop two: the ceiling. Notice that everything in that frame lives on one machine — one port. Compose, volumes, networks: all brilliant, all confined to a single host. And for a huge amount of real work, that's completely fine. But it raises the questions that define serious production. What happens when that one machine dies — does your whole app go down with it? What happens when traffic suddenly ten-x's and one box can't keep up? What happens when a container crashes at three in the morning and you're asleep? On one machine, the answer to all of these is: you, manually, in a panic. There has to be something better.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">A box <span class="port-yellow">crashes</span> at 3am.<br>Who notices, and who restarts it?</div>

<!--
Quick prediction. It's three in the morning. One of your containers — a box on the dock — crashes and falls overboard. In everything we've learned so far, who notices that it's gone? And who brings a replacement box back up? Picture how that works today, on one machine — and then imagine how you'd want it to work.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the shipping line</div>

<h1>From one port to a shipping line</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-boat-fill /></div><div class="l"><b>the shipping line</b>coordinates many ports</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-network-fill style="color:var(--port-yellow)" /> the real word: orchestration</div>
    <div style="font-size:26px; line-height:1.4">a layer that runs containers across <b>many machines at once</b></div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-steering-wheel-fill style="color:var(--port-teal)" /> the famous one: Kubernetes</div>
    <div style="font-size:26px; line-height:1.4">the shipping-line HQ everyone talks about (a.k.a. <b>K8s</b>)</div>
  </div>
</div>

</div>

<!--
Stop three: the answer is a whole shipping line. A single port handles its own boxes. A global shipping line coordinates hundreds of ports and ships at once — it decides where every box goes, reroutes around storms, and replaces anything lost overboard. That coordination layer, for containers, is called orchestration: software that runs your containers across many machines at once and manages them as one system. And the famous one — the shipping-line HQ everyone talks about — is Kubernetes, often written K8s. It's not the only one, but it's the one you'll hear about constantly.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · what it does</div>

<h1>What the shipping line handles</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:920px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> <b>scheduling</b> → decides which ship (machine) each box rides</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrows-out-fill style="color:var(--port-teal)" /> <b>scaling</b> → adds more identical boxes when demand spikes</div></div>
  <div v-click class="port-card"><div class="hd"><ph-boat-fill style="color:var(--port-teal)" /> <b>load across ships</b> → spreads boxes over many machines <span class="port-dim">(callback DK02)</span></div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-heartbeat-fill style="color:var(--port-yellow)" /> <b>self-healing</b> → replaces a box that goes overboard</div></div>
</div>

<!--
So what does a shipping line actually handle that one port can't? Four big jobs. Scheduling: it decides which ship — which machine — each box should ride on, packing them efficiently across the fleet. Scaling: when demand spikes, it spins up more identical boxes automatically, and removes them when the rush passes. Load across ships: it spreads your boxes over many machines — and remember, way back in video two, those machines are the ships. And the one that feels like magic — self-healing. Let's give that its own stop, because it's the single most impressive thing orchestration does.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · self-healing <span class="port-dim">— locked</span></div>

<h1>A box falls overboard — and comes back</h1>

<div class="port-flow mt-8 gap-4">
  <div v-click class="port-container teal"><div class="ttl">box</div></div>
  <div v-click class="flex flex-col items-center" style="color:var(--port-rust)"><ph-warning-fill style="font-size:46px" /><span style="font-size:16px;font-family:'JetBrains Mono'">crashes</span></div>
  <div v-click class="flex flex-col items-center" style="color:var(--port-good)"><ph-arrow-clockwise-fill style="font-size:46px" /><span style="font-size:16px;font-family:'JetBrains Mono'">auto-replaced</span></div>
  <div v-click class="port-container teal"><div class="ttl">fresh box</div></div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> you declared "I want 3 boxes" — the line <b>keeps it true</b>, 24/7</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-target-fill /> declarative again (callback DK11) — but now across the <b>whole fleet</b></span>
</div>

<!--
Stop four, the first locked one — self-healing, the genuinely magical part. You tell the shipping line: I want three web boxes running, always. That's your desired state. Now at three in the morning, one box crashes and falls overboard. The line notices within seconds that reality no longer matches your wish — only two boxes are up. So it stamps a fresh box and slots it in, automatically, with no human involved. You wake up to three healthy boxes and a log entry, instead of an outage. And notice what's happening: it's the exact same declarative idea from Compose — you describe the end state, the system keeps it true — except now it's enforced continuously, across the entire fleet of machines. That unlocks stop four.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">So does Kubernetes<br><span class="port-yellow">replace</span> Docker?</div>

<!--
Here's the prediction for the last locked stop. Kubernetes sounds enormous — it schedules, scales, heals, runs across thousands of machines. So is it the thing that replaces everything you just spent eleven videos learning? Did you learn Docker only to throw it away? Hold your answer — and this is the most important takeaway of the whole finale.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"Kubernetes replaces Docker"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"Kubernetes is the real thing — it replaces Docker once you're serious."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Docker still <b>packs and runs the boxes</b>. Orchestration just <b>decides where they go</b> and what to do when one sinks.</div>
    <div class="el-body">It sits <span class="port-yellow">on top of</span> everything you learned — that's why you learn Docker <b>first</b>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: orchestration coordinates containers — it doesn't replace them</span>
</div>

<!--
The myth: Kubernetes is the real thing, and it replaces Docker once you're serious. The reality: not even close. Kubernetes doesn't pack boxes or run them — it orchestrates them. The boxes are still images and containers, built from Dockerfiles, pulled from registries: everything you learned. Kubernetes is the shipping line deciding which ship each box rides, watching for ones that sink, and scaling the fleet. It sits on top of Docker's whole model — it doesn't erase it. And that is precisely why you learn Docker first: orchestration only makes sense once you understand the boxes it's coordinating. That unlocks stop five: orchestration coordinates containers, it doesn't replace them.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · don't rush it</div>

<h1>When do you actually need it?</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card good">
    <div class="hd"><ph-check-circle-fill class="port-good" /> stay simple while you can</div>
    <div style="font-size:25px; line-height:1.4">one machine? <b>Compose is plenty.</b> most projects live here happily</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-arrows-out-fill style="color:var(--port-teal)" /> reach for orchestration when…</div>
    <div style="font-size:25px; line-height:1.4">you need <b>many machines</b>, high availability, or auto-scale</div>
  </div>
</div>

<div v-click class="port-sub mt-7">Kubernetes is powerful and complex — <b style="color:var(--port-ink)">don't reach for it too early</b></div>

<!--
One honest word of advice before we close the loop. Kubernetes is powerful, but it is also genuinely complex, and a very common mistake is reaching for it far too early. If your app runs on one machine, Compose is plenty — and the vast majority of projects live there perfectly happily for years. You reach for orchestration when you actually need many machines, high availability so one server dying doesn't take you down, or automatic scaling for big, spiky traffic. Until then, simpler is better. Knowing when not to use Kubernetes is as valuable as knowing how.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet · the ladder</div>

<div class="port-display mt-2">The Ladder You Climbed</div>

<div class="port-sub mt-4">every rung, in order</div>

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-clipboard-text-fill style="color:var(--port-yellow)" /> <b>Dockerfile</b> → recipe for an image</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> <b>image</b> → frozen mold (layers inside)</div></div>
  <div v-click class="port-card teal"><div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> <b>container</b> → a running box</div></div>
  <div v-click class="port-card"><div class="hd"><ph-warehouse-fill style="color:var(--port-teal)" /> <b>registry</b> → warehouse for molds</div></div>
  <div v-click class="port-card"><div class="hd"><ph-database-fill style="color:var(--port-teal)" /> <b>volume</b> → data that survives</div></div>
  <div v-click class="port-card"><div class="hd"><ph-road-horizon-fill style="color:var(--port-teal)" /> <b>network</b> → roads &amp; gates</div></div>
  <div v-click class="port-card"><div class="hd"><ph-clipboard-text-fill style="color:var(--port-teal)" /> <b>Compose</b> → fleet on one machine</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-boat-fill style="color:var(--port-yellow)" /> <b>orchestration</b> → fleet across many</div></div>
</div>

<!--
Here's the whole ladder you climbed, every rung in order. A Dockerfile is the recipe for an image. An image is the frozen mold, with layers inside it. A container is a running box stamped from that mold. A registry is the warehouse where molds are stored. A volume is data that survives the box. A network is the roads and gates between boxes. Compose runs the whole fleet on one machine. And orchestration runs the fleet across many. Eight rungs — and you climbed every single one. This is your map of the entire container world.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>A taste of scaling — live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:20px; line-height:1.65">
    <div><span class="port-dim">$</span> docker compose up <span class="port-yellow">--scale web=3</span></div>
    <div v-click><span class="port-good">✓ web-1 Started</span></div>
    <div v-click><span class="port-good">✓ web-2 Started</span></div>
    <div v-click><span class="port-good">✓ web-3 Started</span> <span class="port-dim"># three identical boxes from one image</span></div>
    <div v-click class="mt-2"><span class="port-yellow"># now imagine this across 100 machines…</span></div>
    <div v-click><span class="port-teal"># …auto-healing, auto-scaling. That's orchestration.</span></div>
  </div>
</div>

<!--
One last demo — a tiny taste of scaling you can run today. With Compose, add dash dash scale web equals three. And just like that, three identical web boxes start, all stamped from the same image. That's horizontal scaling in miniature — more boxes to share the load. Now make the leap: imagine that, but across a hundred machines, with the system automatically healing crashed boxes and scaling the count up and down with traffic, all on its own. You don't manage the boxes one by one anymore — you declare what you want and the shipping line maintains it. That is orchestration, and you now understand exactly what problem it solves and why.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>You can now…</div>

<h1>What you can actually do now</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-check-circle-fill class="i-ok" /> <b>write a Dockerfile</b> and build a real image of your own app</li>
    <li><ph-check-circle-fill class="i-ok" /> run it with <b>volumes &amp; networks</b>, and ship it to a registry</li>
    <li><ph-check-circle-fill class="i-ok" /> bring up a <b>multi-service app with Compose</b> in one command</li>
    <li><ph-check-circle-fill class="i-ok" /> understand <b>where &amp; why</b> orchestration takes over</li>
  </ul>
</div>

<div v-click class="port-sub mt-6">that's not "Docker basics" — that's <b style="color:var(--port-ink)">working Docker fluency</b></div>

<!--
Step back and look at what you can actually do now. You can write a Dockerfile and build a real image of your own application. You can run it with volumes and networks, and push it to a registry for anyone to pull. You can stand up a multi-service app — web, database, cache — with Compose in a single command. And you understand where and why orchestration takes over when one machine isn't enough. That is not Docker basics. That is working Docker fluency — the level that actually lets you build and ship real software.
-->

---
class: port-deck center
---

<div class="port-flow mt-8 gap-3" style="flex-wrap:wrap; justify-content:center">
  <span class="el-chip teal"><ph-cube-fill /> box</span>
  <span class="el-chip hot"><ph-snowflake-fill /> mold</span>
  <span class="el-chip"><ph-warehouse-fill /> warehouse</span>
  <span class="el-chip"><ph-road-horizon-fill /> roads</span>
  <span class="el-chip"><ph-boat-fill /> shipping line</span>
</div>

<div class="port-display mt-10">From one box…<br>to a <span class="port-yellow">whole fleet.</span></div>

<!--
So here's the whole series in one breath. A box is a container. A mold is an image. A warehouse is a registry, a dockside warehouse is a volume, roads and gates are the network, a fleet manifest is Compose — and a shipping line is orchestration. You started not knowing what a container was, and you've arrived at coordinating fleets of them across machines. From one box, to a whole fleet. That's the journey.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Docker Explained · the finale</div>

<div class="el-challenge mt-8" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>One Last Comment</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Which analogy made it finally <span class="port-yellow">click</span> — the mold, the warehouse, the roads?</div>
  <div class="port-sub mt-2">Tell me below. And tell me what series you want explained next.</div>
</div>

<div v-click class="port-display mt-8" style="font-size:46px">Thanks for sailing<br>the whole port with me. <ph-anchor-fill style="color:var(--port-yellow)" /></div>

<!--
That's the series. One last comment before you go: which analogy made it finally click for you — the mold, the dockside warehouse, the roads and gates? Drop it below, it genuinely helps me know what lands. And tell me what you want explained next, with this same kind of analogy. If this series made Docker make sense, subscribe so you catch the next one, and share it with the one friend who keeps saying it works on their machine. Thank you for sailing the whole port with me, from one box all the way to a fleet. See you on the next dock.
-->
