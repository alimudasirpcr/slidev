---
theme: default
title: "Why Kubernetes Exists — Explained With Outgrowing One Port"
info: |
  ## Why Kubernetes Exists — Explained With Outgrowing One Port
  Video 1 of Kubernetes Explained series.
  Docker gave you the box, running on ONE machine. The moment that machine dies, 10×'s, or
  crashes at 3am, one port isn't enough — you need a shipping line coordinating many ships.
  That coordination layer is orchestration: Kubernetes.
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

<div class="el-card deep mx-auto" style="max-width:860px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> your app, on one machine</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-teal">3:04am</span> <span class="port-dim">— the server reboots</span></div>
    <div><span class="port-rust">✗ your app is down… and stays down until you wake up</span></div>
    <div><span class="port-dim"># big companies don't have this problem. why?</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">One port… meet a whole<br><span class="port-yellow">shipping line.</span></div>

<div v-click class="port-sub mt-6">Why Kubernetes Exists — Explained With Outgrowing One Port</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 1 of Kubernetes Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #3 — the moment "run my container" becomes "run a thousand, and heal them."</div>

<!--
Your app runs perfectly — on one machine. Then at three in the morning, that machine reboots, and your app goes down… and stays down until you wake up and notice. Now here's the thing: big companies don't have this problem. A service crashes at 3am and it's replaced in seconds, by nobody — no human involved. That's not magic, and it's not luck. It's a thing called orchestration, and it's the entire reason Kubernetes exists. This is Kubernetes Explained, Video 1: why it exists. Welcome aboard — and stay for stop three, where "run my container" becomes "run a thousand of them, and heal them automatically."
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops from one port to a fleet</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> one port: where Docker left you</span>
  <span class="el-chip"><span class="el-badge">2</span> the cracks: what breaks at scale</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">3</span> the shipping line: orchestration</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> what the line does for you</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "Kubernetes replaces Docker"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: your first cluster, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a single port grows into a coordinated shipping line</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 3 and 5 are locked — what orchestration is, and what it isn't</div>

<!--
Six stops, from one port to a fleet. One: where Docker left you — everything running on a single machine. Two: the cracks — what actually breaks when you grow. Stop three is locked: the shipping line, which is what orchestration really means. Four: what that line does for you, day to day. Stop five is locked too: the big myth that Kubernetes replaces Docker. And six: we spin up your very first cluster, live. One analogy the whole way: a single port growing into a coordinated shipping line.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Where we are</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-cube-fill /> Docker gave you the box — a container you can run anywhere</span>
</div>

<div v-click class="port-display mt-10">But everything you've built<br>runs on <span class="port-yellow">one machine.</span></div>

<!--
Quick grounding. If you've seen the Docker series, you've got the box — a container, a standardized unit of software you can run on any machine. And even if you haven't, that's the one idea to hold: Docker packages your app into a box that runs the same everywhere. But here's the quiet limitation behind all of it: everything we built — the boxes, the volumes, the networks, even a whole Compose file — runs on one machine. One port on the dock. And for a huge amount of work, that's completely fine… until it isn't.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · one port</div>

<h1>One port = one machine</h1>

<div class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-desktop-fill style="color:var(--port-yellow)" /> the whole thing, one dock</div>
    <div style="font-size:28px; line-height:1.45">your containers, their storage, their network — <b>all on a single host</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-check-circle-fill class="port-good" /> perfect for a side project, a demo, a small app</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-package-fill /> a tool like Docker Compose runs the whole fleet — on that one dock</span>
</div>

<!--
Stop one: one port equals one machine. Picture everything you run today sitting on a single dock — your containers, the storage they use, the network between them, all on one host. And honestly? That's perfect for a lot of things: a side project, a demo, a small app with modest traffic. A tool like Docker Compose can bring up your whole multi-container app with one command — but it brings it up on that one dock. Every box you own is sitting on the same pier. Hold that picture, because it's also the weakness.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the catch</div>

<h1>One dock, one point of failure</h1>

<div v-click class="port-flow mt-12 gap-4">
  <div class="port-container teal" style="min-width:90px;padding:14px"><div class="ttl" style="font-size:18px">web</div></div>
  <div class="port-container blue" style="min-width:90px;padding:14px"><div class="ttl" style="font-size:18px">db</div></div>
  <div class="port-container rust" style="min-width:90px;padding:14px"><div class="ttl" style="font-size:18px">cache</div></div>
</div>

<div v-click class="port-sub mt-8" style="color:var(--port-dim)">all on the same dock…</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> the dock goes down → <b>every box goes down with it</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-info-fill /> no backup pier, no second machine ready to catch them</span>
</div>

<!--
Here's the catch in one picture. All your boxes — web, database, cache — sitting on the same dock. Convenient, until you ask the uncomfortable question: what happens to all of them if that one dock has a bad day? They're all on the same machine, so they share the same fate. The dock goes down, and every single box goes down with it. There's no backup pier, no second machine ready to catch them. One point of failure, holding your entire app. So let's name exactly what breaks.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the cracks</div>

<h1>Three cracks that appear at scale</h1>

<div class="grid grid-cols-1 gap-3 mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card warm">
    <div class="hd"><ph-plugs-fill style="color:var(--port-rust)" /> the machine dies</div>
    <div style="font-size:25px; line-height:1.4">reboot, hardware fault, crash → <b>your whole app is offline</b></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-trend-up-fill style="color:var(--port-rust)" /> traffic 10×'s</div>
    <div style="font-size:25px; line-height:1.4">one dock can only hold so many boxes → <b>it buckles under load</b></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-moon-stars-fill style="color:var(--port-rust)" /> a box crashes at 3am</div>
    <div style="font-size:25px; line-height:1.4">nothing notices, nothing restarts it → <b>down until a human wakes up</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> one root cause: <b>it all lives on one machine</b></span>
</div>

<!--
Stop two: the three cracks that show up the moment you grow. Crack one: the machine dies — a reboot, a hardware fault, a kernel panic — and because everything lives there, your whole app is offline. Crack two: traffic ten-x's overnight, maybe a product launch or a viral post, and one dock can only hold so many boxes; it simply buckles under the load. Crack three, the cruel one: a single box crashes at three in the morning. On one machine, nothing is watching, nothing restarts it, and you're down until a human happens to wake up and notice. Three cracks — and notice they all have the same root cause.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">A box crashes at <span class="port-yellow">3am.</span><br>On one machine — who brings it back?</div>

<!--
Quick prediction, and be honest about today's reality. One of your containers crashes at three in the morning. On a single machine, with the tools we've covered so far — who, or what, notices it's gone, and who brings a replacement up? Picture the actual answer before we reveal it.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the honest answer</div>

<div v-click class="port-display mt-4">You do.</div>

<div v-click class="port-sub mt-8">at 3am, on your phone, half-awake — <b style="color:var(--port-ink)">that's the system today</b></div>

<div v-click class="port-small mt-6" style="color:var(--port-dim)">there has to be something that does this for you. there is.</div>

<!--
The honest answer is: you do. You, at three in the morning, woken by an alert, fumbling for your laptop to restart a container by hand. That's genuinely the system for a lot of teams on one machine — a human as the recovery mechanism. And it doesn't scale: humans sleep, humans make mistakes, and you can't manually babysit a hundred boxes across many machines. There has to be something that watches your boxes and fixes them for you, automatically, forever. And there is — that's the whole reveal of this stop.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the shipping line <span class="port-dim">— locked</span></div>

<h1>From one port to a shipping line</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-boat-fill /></div><div class="l"><b>the shipping line</b>coordinates the whole fleet</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-network-fill style="color:var(--port-yellow)" /> the real word: orchestration</div>
    <div style="font-size:26px; line-height:1.4">software that runs your boxes across <b>many machines as one system</b></div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-check-circle-fill class="port-good" /> it answers all three cracks</div>
    <div style="font-size:26px; line-height:1.4">machine dies → move the boxes · load spikes → add ships · box crashes → auto-replace</div>
  </div>
</div>

</div>

<!--
Stop three, the locked one. A single port handles its own boxes and nothing more. But a global shipping line coordinates a whole fleet — dozens of ports and ships at once — deciding where every box goes, rerouting around storms, and replacing anything lost overboard. That coordination layer, for your software, has a real name: orchestration. It's software that runs your containers across many machines and manages them as a single system. And look how cleanly it answers our three cracks: a machine dies, so it moves those boxes to another ship; load spikes, so it adds more boxes and more ships; a box crashes at 3am, so it replaces it on its own — no human, no alarm clock. That is why orchestration exists.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the famous one</div>

<h1>Meet Kubernetes</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-steering-wheel-fill style="color:var(--port-yellow)" /> the shipping line everyone names</div>
    <div style="font-size:28px; line-height:1.45">Kubernetes is the orchestration platform that won — often written <b>K8s</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> "K8s" = K + 8 letters + s — just shorthand for the long word</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-check-circle-fill class="port-good" /> not the only one — but the one you'll see in every job post</span>
</div>

<!--
So what's the shipping line called? Kubernetes — the orchestration platform that, frankly, won. You'll constantly see it written K8s: that's just K, then eight letters, then s — shorthand for a word nobody enjoys typing. It is not the only orchestrator out there; there's Nomad, there's Docker Swarm. But Kubernetes is the one in nearly every job posting, every cloud, every "we're hiring" list — so it's the one worth understanding deeply. For the rest of this series, the shipping line is Kubernetes.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the fleet</div>

<h1>What the fleet looks like</h1>

<div v-click class="flex justify-center mt-6">
  <div class="port-tower"><div class="beacon"></div><div class="mast">HQ</div><div class="l">coordinates everything</div></div>
</div>

<div v-click class="port-fleet mt-8">
  <div class="port-ship"><div class="deck"><div class="box"></div><div class="box rust"></div></div><div class="hull">ship<span class="sub">a machine</span></div></div>
  <div class="port-ship"><div class="deck"><div class="box blue"></div><div class="box"></div></div><div class="hull">ship<span class="sub">a machine</span></div></div>
  <div class="port-ship"><div class="deck"><div class="box yellow"></div><div class="box rust"></div></div><div class="hull">ship<span class="sub">a machine</span></div></div>
</div>

<div v-click class="port-sub mt-7">many machines, carrying your boxes, run as <b style="color:var(--port-ink)">one</b></div>

<!--
Here's the shape of the whole thing — and we'll spend the next videos zooming into each piece. At the top, a control tower: that's the headquarters, the brains that coordinate everything. Below it, a fleet of ships — each ship is just a machine — and your boxes ride on their decks. The magic is that you stop thinking about individual machines at all. You hand the whole fleet to headquarters, say what you want running, and it spreads your boxes across the ships and keeps them healthy. Many machines, carrying your boxes, run as one. That mental model — HQ plus ships carrying boxes — is the spine of this entire series.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · what you get</div>

<h1>What the line does for you</h1>

<div class="grid grid-cols-2 gap-4 mt-6" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card good"><div class="hd"><ph-heartbeat-fill class="port-good" /> <b>self-healing</b> → a crashed box is auto-replaced</div></div>
  <div v-click class="port-card teal"><div class="hd"><ph-arrows-out-fill style="color:var(--port-teal)" /> <b>scaling</b> → add boxes &amp; ships when busy</div></div>
  <div v-click class="port-card"><div class="hd"><ph-boat-fill style="color:var(--port-teal)" /> <b>spread load</b> → boxes shared across many machines</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-teal)" /> <b>zero-downtime updates</b> → swap versions live</div></div>
</div>

<div v-click class="port-sub mt-7">you describe what you <b style="color:var(--port-ink)">want</b> — the line keeps it true, 24/7</div>

<!--
Stop four: what that line actually buys you — a quick tour of the headline features we'll unpack across the series. Self-healing: a crashed box is replaced automatically, our 3am problem, solved. Scaling: it adds more boxes, and more ships under them, when the harbor gets busy, and removes them when it's quiet. Spreading load: your boxes are distributed across many machines, so no single one is overwhelmed and no single one is fatal. And zero-downtime updates: it swaps your app to a new version while live traffic keeps flowing. And the thread tying all four together — the single most important idea in Kubernetes — is this: you describe what you want, and the line works continuously to keep reality matching it. You state the goal; it maintains it.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">So does Kubernetes<br><span class="port-yellow">replace</span> Docker?</div>

<!--
Here's the prediction for the locked myth. Kubernetes sounds enormous — it heals, it scales, it runs across thousands of machines. So the natural question, and a genuinely common one: does Kubernetes replace Docker? If you're learning containers, did you just learn the wrong tool? Hold your answer — this is the most important takeaway of the whole video.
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
    <div class="el-body">Docker still <b>builds and runs the boxes</b>. Kubernetes just <b>decides which ship each box rides</b> and what to do when one sinks.</div>
    <div class="el-body">Orchestration sits <span class="port-yellow">on top of</span> containers — that's why you learn Docker first.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: Kubernetes coordinates containers — it doesn't replace them</span>
</div>

<!--
The myth: Kubernetes is the real thing and it replaces Docker once you get serious. The reality: not even close. The boxes Kubernetes moves around are still containers — built from images, run by a container runtime, exactly the Docker world. Kubernetes doesn't build boxes and it doesn't fundamentally run them itself; it's the shipping line that decides which ship each box rides on, watches for ones that sink, and scales the fleet. Orchestration sits on top of containers — it assumes they already exist. That's precisely why you learn Docker first: you can't coordinate boxes you don't understand. That unlocks stop five: Kubernetes coordinates containers, it does not replace them.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · the relationship</div>

<h1>Partners, not rivals</h1>

<div class="port-flow mt-10 gap-6">
  <div v-click class="port-actor teal"><div class="e"><ph-cube-fill /></div><div class="l"><b>Docker</b>builds &amp; runs one box</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-boat-fill /></div><div class="l"><b>Kubernetes</b>runs thousands, across machines</div></div>
</div>

<div v-click class="port-sub mt-12">Docker makes the box. Kubernetes runs the <span class="port-yellow">fleet of them.</span></div>

<!--
So picture them as partners, layered, not rivals. Docker lives at the bottom: it builds your box and knows how to run one. Kubernetes lives on top: it takes those boxes and runs thousands of them across many machines, healing and scaling as it goes. One makes the box; the other runs the fleet. Every single thing in the rest of this series is Kubernetes coordinating the very containers you already know. So nothing you learned about Docker is wasted — it's the foundation the whole shipping line is built on.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">One Port <span class="port-yellow">→</span> a Shipping Line</div>

<div class="port-sub mt-4">why orchestration exists, on one card</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-desktop-fill style="color:var(--port-yellow)" /> <b>one machine</b> → a single point of failure</div></div>
  <div v-click class="port-card"><div class="hd"><ph-boat-fill style="color:var(--port-teal)" /> <b>a cluster</b> → many machines run as one</div></div>
  <div v-click class="port-card good"><div class="hd"><ph-heartbeat-fill class="port-good" /> <b>you restart it</b> → it self-heals</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrows-out-fill style="color:var(--port-teal)" /> <b>fixed capacity</b> → scales on demand</div></div>
  <div v-click class="port-card"><div class="hd"><ph-network-fill style="color:var(--port-yellow)" /> <b>orchestration</b> → the coordination layer (Kubernetes)</div></div>
  <div v-click class="port-card warm"><div class="hd"><span class="mk" style="color:var(--port-rust)">!</span> <b>Kubernetes</b> → runs containers · doesn't replace Docker</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — this is the "why" the whole series builds on</div>

<!--
Your decoder ring for this whole video. One machine is a single point of failure; a cluster is many machines run as one. Where you used to restart things by hand, the cluster self-heals. Where you had fixed capacity, it scales on demand. Orchestration is the name of that coordination layer, and Kubernetes is the one that won. And the line to never forget: Kubernetes runs containers — it does not replace Docker. Pause and screenshot this one. It's the "why" that every other video in this series builds on top of.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Your first cluster — live</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:20px; line-height:1.65">
    <div><span class="port-dim">$</span> kind create cluster <span class="port-dim"># a whole cluster, on your laptop</span></div>
    <div v-click><span class="port-good">✓ Cluster created</span></div>
    <div v-click class="mt-2"><span class="port-dim">$</span> kubectl get nodes</div>
    <div v-click><span class="port-dim">NAME            STATUS   ROLES</span></div>
    <div v-click><span class="port-good">kind-control-plane</span>   Ready   control-plane <span class="port-dim"># the HQ</span></div>
    <div v-click><span class="port-good">kind-worker / worker2</span>   Ready   &lt;none&gt; <span class="port-dim"># two ships</span></div>
  </div>
</div>

<!--
Let's make it real — you can do this on your own laptop today. With a tool like kind — Kubernetes-in-Docker, and notice, it literally runs on Docker — you type kind create cluster, and a few seconds later you have a real Kubernetes cluster. Then the command you'll type more than any other: kubectl get nodes. kubectl is how you talk to headquarters. And look at the output: one node marked control-plane — that's your HQ tower — and a couple of worker nodes — those are your ships. A complete shipping line, headquarters and fleet, running on one laptop. That's the whole mental model, alive in your terminal.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-boat-fill class="i-ok" /> a cluster is just <b>machines (nodes) acting as one</b> — HQ + ships</li>
    <li><ph-cube-fill class="i-ok" /> it ran <b>on Docker</b> — containers are still underneath</li>
    <li><ph-terminal-fill class="i-ok" /> you talk to the whole fleet through <b>one tool: kubectl</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">you didn't manage a single machine — you talked to the <b style="color:var(--port-ink)">whole line</b></div>

<!--
What did that prove? Three things. A cluster is just machines — nodes — acting as one, an HQ plus its ships, exactly the picture from stop three. It ran on Docker — kind spun those nodes up as containers, proving again that Kubernetes sits on top of the container world, it doesn't replace it. And you spoke to the entire fleet through a single tool, kubectl, never logging into an individual machine. That's the shift: you stop managing servers one by one and start telling the whole line what you want. Which is exactly where the next videos take us.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-5">
  <div class="port-actor teal"><div class="e"><ph-desktop-fill /></div><div class="l"><b>one port</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-boat-fill /></div><div class="l"><b>a whole fleet</b></div></div>
</div>

<div class="port-display mt-12">Outgrow one machine,<br>and you need a <span class="port-yellow">shipping line.</span></div>

<!--
So here's the whole video in one line. Everything you run on one machine shares one fate — one point of failure, manual recovery, fixed capacity. The moment you outgrow that, you need something coordinating many machines as one: orchestration, and the shipping line that won is Kubernetes. It doesn't replace Docker — it runs the very boxes Docker builds, across a fleet, and keeps them healthy for you. Outgrow one port, and you need a shipping line.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 1 · Why Kubernetes Exists — Explained With Outgrowing One Port</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">If headquarters coordinates the fleet… <span class="port-yellow">what's actually inside HQ?</span></div>
  <div class="port-sub mt-2">Drop your guess — next video cracks open the control tower and the ships.</div>
</div>

<div v-click class="port-sub mt-8">next video: The Cluster — Explained With the Shipping-Line HQ &amp; Its Ships</div>

<!--
Challenge before you go: we keep saying headquarters coordinates the whole fleet — but what is actually inside HQ? What are the parts that decide where boxes go, store what you asked for, and notice when a ship sinks? Drop your guess in the comments. Next video we crack open the control tower and walk every ship — the cluster, piece by piece. That's The Cluster, explained with the shipping-line HQ and its ships. See you on the dock.
-->
