---
theme: default
title: "The Cluster — Explained With the Shipping-Line HQ & Its Ships"
info: |
  ## The Cluster — Explained With the Shipping-Line HQ & Its Ships
  Video 2 of Kubernetes Explained series.
  A Kubernetes cluster is two things: an HQ that makes every decision (the control plane —
  API server, ledger, dispatcher, supervisors) and a fleet of ships that carry your boxes
  (the worker nodes). HQ never carries cargo; ships never make decisions.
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

<div class="el-card deep mx-auto" style="max-width:880px; text-align:left">
  <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> the diagram that scares everyone off</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-dim">control plane:</span> <span class="port-teal">api-server · etcd · scheduler · controller-manager</span></div>
    <div><span class="port-dim">each node:</span> <span class="port-blue">kubelet · kube-proxy · container runtime</span></div>
    <div><span class="port-rust"># seven weird names. one panic.</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">It all collapses<br>into <span class="port-yellow">two things.</span></div>

<div v-click class="port-sub mt-6">The Cluster — Explained With the Shipping-Line HQ &amp; Its Ships</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 2 of Kubernetes Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #2 — the four parts of "HQ," each in one sentence.</div>

<!--
Open any Kubernetes article and you hit this — a diagram that looks like an airport control panel. Boxes, arrows, and a pile of intimidating names: api-server, etcd, scheduler, controller-manager, kubelet, kube-proxy. Seven weird words, and most beginners quietly close the tab right here. But here's a promise: by the end of this video, that entire panel collapses into just two things — a headquarters, and some ships. This is The Cluster, explained with the shipping-line HQ and its ships. Welcome to Kubernetes Explained, Video 2. Stay for stop two, where we meet the four parts of HQ, each in a single sentence.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops through the cluster</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the big split: HQ vs ships</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">2</span> inside HQ: the four parts</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> the ships: what's on each node</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> the full picture, one frame</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "the control plane runs your apps"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: peek inside a real cluster</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a shipping line is just an HQ and a fleet of ships</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 2 and 5 are locked — the brains of the cluster, and where your apps really run</div>

<!--
Six stops through the cluster. One: the big split — HQ versus ships. Stop two is locked: inside HQ, its four parts, each explained simply. Three: the ships — what actually sits on every worker machine. Four: the full picture in one frame. Stop five is locked too: the myth that the control plane runs your apps. And six: we peek inside a real cluster, live. One analogy throughout: a shipping line is just an HQ and a fleet of ships.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-boat-fill /> a cluster = HQ + a fleet of ships, run as one</span>
</div>

<div v-click class="port-display mt-10">We said "headquarters."<br>But what's <span class="port-yellow">inside</span> it?</div>

<!--
Last video we said a cluster is headquarters plus a fleet of ships, run as one — many machines acting like a single system. That's the right picture. But we waved our hands at the word headquarters. What's actually inside it? What are the parts that decide where your boxes go, remember what you asked for, and notice the moment a ship sinks? Today we open the control tower and walk the ships. By the end, every scary name on that diagram has a job you can describe in a sentence.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the big split</div>

<h1>Every cluster is two halves</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card hot">
    <div class="hd"><ph-buildings-fill style="color:var(--port-yellow)" /> the control plane = HQ</div>
    <div style="font-size:26px; line-height:1.4">the <b>brains</b> — makes every decision, stores what you want</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-boat-fill style="color:var(--port-teal)" /> the nodes = ships</div>
    <div style="font-size:26px; line-height:1.4">the <b>muscle</b> — actually carry and run your boxes</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> HQ <b>decides</b> · ships <b>do</b> — neither does the other's job</span>
</div>

<!--
Stop one: the big split, and it's the whole foundation. Every Kubernetes cluster is exactly two halves. On one side, the control plane — that's HQ, the brains. It makes every decision and remembers everything you asked for. On the other side, the nodes — those are the ships, the muscle. They actually carry your boxes and run them. And the golden rule of the whole system: HQ decides, ships do. HQ never carries cargo itself; ships never make decisions. Keep those lanes separate in your head and the entire architecture stays clean.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the two halves</div>

<h1>Orders down, status up</h1>

<div class="port-flow mt-10 gap-10">
  <div v-click class="port-tower"><div class="beacon"></div><div class="mast">HQ</div><div class="l">control plane</div></div>
  <div v-click class="flex flex-col items-center gap-1">
    <div class="port-arrow"></div>
    <span style="font-size:16px;color:var(--port-yellow);font-family:'JetBrains Mono'">orders ↓ &nbsp; status ↑</span>
  </div>
  <div v-click class="port-fleet" style="gap:18px">
    <div class="port-ship" style="min-width:150px"><div class="deck"><div class="box"></div><div class="box rust"></div></div><div class="hull">ship<span class="sub">node</span></div></div>
    <div class="port-ship" style="min-width:150px"><div class="deck"><div class="box blue"></div></div><div class="hull">ship<span class="sub">node</span></div></div>
  </div>
</div>

<!--
Here's how the two halves talk. HQ sits up top, the control tower. The ships sit below, each carrying its boxes. And there's a constant two-way conversation between them: orders flow down — HQ telling ships which boxes to run — and status flows up — ships reporting back what's actually running and how it's doing. That loop never stops. HQ is always sending instructions and always listening for the truth from the water. Now let's go inside the tower and meet the four people working in it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · inside HQ <span class="port-dim">— locked</span></div>

<h1>Four jobs inside headquarters</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card" style="max-width:880px">
    <div class="hd"><ph-buildings-fill style="color:var(--port-yellow)" /> HQ isn't one thing — it's a team of four</div>
    <div style="font-size:27px; line-height:1.45">a <b>radio room</b>, a <b>logbook</b>, a <b>dispatcher</b>, and the <b>supervisors</b></div>
  </div>
</div>

<div v-click class="port-sub mt-6">meet them one at a time — each is just one job</div>

<!--
Stop two, the first locked one — and the part everyone dreads. But headquarters isn't one mysterious blob; it's a team of exactly four, each with one clear job. There's a radio room that takes every incoming order. A logbook that records what you asked for. A dispatcher who decides which ship each box rides. And the supervisors who make sure reality always matches the logbook. That's it — four roles. Let's meet them one at a time, and you'll see each is genuinely just one sentence.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · HQ, part 1</div>

<h1>The radio room — the API server</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:320px"><div class="e" style="width:140px;height:140px;font-size:64px;color:var(--port-yellow)"><ph-broadcast-fill /></div><div class="l"><b>the radio room</b>every order comes through here</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-broadcast-fill style="color:var(--port-yellow)" /> the real name: the API server</div>
    <div style="font-size:25px; line-height:1.4">the <b>one door into the cluster</b> — every command goes through it</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-terminal-fill style="color:var(--port-dim)" /> it's who <code>kubectl</code> talks to</div>
    <div style="font-size:25px; line-height:1.4">you, dashboards, even other HQ parts — all radio the API server</div>
  </div>
</div>

</div>

<!--
HQ, part one: the radio room — officially, the API server. Think of it as the single door into the entire cluster. Every order, no matter who's giving it, comes through this one room. When you typed kubectl get nodes last video, that request went straight to the API server. Your dashboards talk to it, your teammates talk to it, and — this is key — even the other parts of HQ talk to each other through it. Nothing in Kubernetes acts without going through the radio room first. It's the front desk, the gatekeeper, and the switchboard all in one.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · HQ, part 2</div>

<h1>The logbook — etcd</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-ledger" style="max-width:340px">
    <div class="hd"><ph-notebook-fill /> HQ logbook</div>
    <div class="row">want: 3 × web boxes</div>
    <div class="row">want: 1 × database</div>
    <div class="row">on ship-2: cache box</div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-notebook-fill style="color:var(--port-yellow)" /> the real name: etcd</div>
    <div style="font-size:25px; line-height:1.4">the cluster's <b>single source of truth</b> — what you WANT (desired state)</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> lose the logbook, lose the cluster's memory</div>
    <div style="font-size:25px; line-height:1.4">it's so critical it's <b>backed up and replicated</b> obsessively</div>
  </div>
</div>

</div>

<!--
HQ, part two: the logbook — its real name is etcd, and yes, it's an awkward name, but the job is simple. It's the cluster's single source of truth: a database that records what you want running. "I want three web boxes. I want one database. This cache box belongs on ship two." Everything you ask Kubernetes for is written here as desired state. And because it's the cluster's entire memory, it's treated as sacred — backed up and replicated obsessively. Lose the logbook and HQ forgets what it was supposed to be doing. Whenever you hear etcd, just think: the logbook of what you asked for.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · HQ, part 3</div>

<h1>The dispatcher — the scheduler</h1>

<div class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-shuffle-fill style="color:var(--port-yellow)" /> the real name: the scheduler</div>
    <div style="font-size:27px; line-height:1.45">when a new box needs a home, it <b>picks which ship</b> the box rides</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-scales-fill /> weighs each ship: room? right kind? not overloaded?</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><span class="mk" style="color:var(--port-rust)">!</span> it only <b>decides placement</b> — it does NOT run the box (that's the ship's job)</span>
</div>

<!--
HQ, part three: the dispatcher — the scheduler. When a new box needs a home, the dispatcher decides which ship it rides on. It weighs each ship in the fleet: does this one have enough room? Is it the right kind of ship for this cargo? Is it already overloaded? Then it assigns the box to the best fit. But here's the crucial limit, and it'll come back in a later video: the dispatcher only decides placement. It points and says "that box goes on ship two." It does not actually load or run the box — that's the ship's own crew. Deciding where is a completely separate job from doing it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · HQ, part 4</div>

<h1>The supervisors — the controllers</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor warm" style="max-width:320px"><div class="e" style="width:140px;height:140px;font-size:64px"><ph-eye-fill /></div><div class="l"><b>the supervisors</b>watch the logbook vs reality</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-yellow)" /> the real name: the controller manager</div>
    <div style="font-size:25px; line-height:1.4">compares <b>what you want</b> (logbook) to <b>what's real</b>, then fixes the gap</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-infinity-fill class="port-good" /> this loop never stops</div>
    <div style="font-size:25px; line-height:1.4">want 3, see 2 → start 1 more · forever, automatically</div>
  </div>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">2</span> unlocked: HQ = radio room · logbook · dispatcher · supervisors</span>
</div>

<!--
HQ, part four, and it's the heartbeat of the whole system: the supervisors — the controller manager. Their entire job is to compare two things, constantly. What you want, from the logbook. And what's actually running, out on the water. The moment those don't match, they act to close the gap. You wanted three web boxes; only two are running? The supervisors notice and start one more. And this loop never, ever stops — it runs forever, automatically. That's the self-healing from last video, and it has a name we'll go deep on later: the reconciliation loop. That unlocks stop two: HQ is just a radio room, a logbook, a dispatcher, and the supervisors. Four jobs.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">A box dies on a ship.<br>Which part of HQ <span class="port-yellow">notices and acts?</span></div>

<!--
Quick prediction, now that you've met all four. Out on the water, one of your boxes crashes and dies on its ship. Which of HQ's four parts is the one that notices it's gone — and kicks off bringing a replacement? Is it the radio room? The logbook? The dispatcher? The supervisors? Picture your answer.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The answer</div>

<div v-click class="port-display mt-4">The supervisors.</div>

<div v-click class="port-sub mt-8">they see the logbook says <b style="color:var(--port-ink)">3</b>, the water shows <b style="color:var(--port-ink)">2</b> — and act</div>

<div v-click class="port-small mt-6" style="color:var(--port-dim)">then the dispatcher places the new box · the ship runs it · the logbook updates — teamwork</div>

<!--
The answer: the supervisors. They're the ones constantly comparing the logbook to reality, so they catch that the logbook says three but the water only shows two. They request a replacement box — then the chain kicks in: the dispatcher picks a ship for it, that ship's crew actually runs it, and the logbook updates to reflect the new reality. Notice it's a team play — four roles, each doing its one job, passing the work along. No single part does everything; that separation is exactly what makes Kubernetes so robust. Now let's go down to the ships.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the ships</div>

<h1>The ships — the worker nodes</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-ship" style="min-width:240px"><div class="deck"><div class="box"></div><div class="box rust"></div><div class="box blue"></div></div><div class="hull">worker node<span class="sub">a machine that runs boxes</span></div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card teal">
    <div class="hd"><ph-boat-fill style="color:var(--port-teal)" /> the real name: a node</div>
    <div style="font-size:25px; line-height:1.4">a worker machine (VM or physical) — <b>where your boxes actually run</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-dim)" /> a cluster = many nodes</div>
    <div style="font-size:25px; line-height:1.4">add ships to grow the fleet; HQ spreads boxes across them</div>
  </div>
</div>

</div>

<!--
Stop three: the ships — the worker nodes. A node is just a worker machine, virtual or physical, and it is where your boxes actually run. This is the muscle half of the cluster. A real cluster has many of them, and that's how you grow: you add ships to the fleet, and HQ automatically spreads boxes across them. So when someone says "our cluster has twenty nodes," they mean twenty worker machines, all carrying boxes, all coordinated by one HQ. But a ship isn't just an empty hull — it has a small crew that takes HQ's orders and gets boxes running.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the ship's crew</div>

<h1>Who's aboard each ship</h1>

<div class="grid grid-cols-1 gap-3 mt-6" style="max-width:920px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card hot">
    <div class="hd"><ph-user-fill style="color:var(--port-yellow)" /> the first mate — the kubelet</div>
    <div style="font-size:25px; line-height:1.4">takes HQ's orders, <b>gets boxes running</b>, and reports status back up</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-engine-fill style="color:var(--port-teal)" /> the engine — the container runtime</div>
    <div style="font-size:25px; line-height:1.4">the thing that <b>actually runs the container</b> (Docker / containerd) — callback Docker</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-flag-fill style="color:var(--port-dim)" /> the signal flags — kube-proxy</div>
    <div style="font-size:25px; line-height:1.4">handles network routing so boxes can be reached (more in a later video)</div>
  </div>
</div>

<!--
Every ship has three crew members. First, the first mate — the kubelet. It's HQ's agent on board: it takes the orders coming down ("run this box"), makes sure the box gets running, and continuously reports status back up to HQ. If the kubelet goes quiet, HQ assumes the ship is in trouble. Second, the engine — the container runtime. This is the thing that literally runs your container, and it's our old friend from the Docker world: Docker itself, or more commonly containerd. The kubelet doesn't run containers directly; it tells the engine to. And third, the signal flags — kube-proxy — which handles network routing so your boxes can actually be reached. We'll give networking its own video; for now, just know it's the ship's comms.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the full picture</div>

<h1>The whole cluster, one frame</h1>

<div v-click class="flex justify-center mt-4">
  <div class="port-tower"><div class="beacon"></div><div class="mast">HQ</div><div class="l">radio · logbook · dispatcher · supervisors</div></div>
</div>

<div v-click class="flex justify-center my-3" style="color:var(--port-yellow)"><ph-arrows-down-up-fill style="font-size:34px" /></div>

<div v-click class="port-fleet" style="gap:20px">
  <div class="port-ship" style="min-width:170px"><div class="deck"><div class="box"></div><div class="box rust"></div></div><div class="hull">node<span class="sub">kubelet · runtime · proxy</span></div></div>
  <div class="port-ship" style="min-width:170px"><div class="deck"><div class="box blue"></div><div class="box yellow"></div></div><div class="hull">node<span class="sub">kubelet · runtime · proxy</span></div></div>
  <div class="port-ship" style="min-width:170px"><div class="deck"><div class="box rust"></div></div><div class="hull">node<span class="sub">kubelet · runtime · proxy</span></div></div>
</div>

<!--
Here's the entire cluster in one frame — and look how unscary it is now. Up top, HQ: the radio room, the logbook, the dispatcher, and the supervisors. Below, the fleet: each ship a worker node carrying your boxes, each with a first mate, an engine, and signal flags. Between them, that constant loop — orders down, status up. That intimidating seven-name diagram from the start of the video? This is it. Every name now has a one-sentence job, and the whole thing reduces to: HQ decides, ships do.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">Your app's containers —<br>do they run in <span class="port-yellow">HQ</span>, or on the ships?</div>

<!--
Here's the prediction for the locked myth. You deploy your application to the cluster. Your actual containers — your web server, your database — where do they physically run? Up in headquarters, the control plane? Or out on the worker ships? It's tempting to think the important stuff lives in the important-sounding place. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"The control plane runs your apps"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"My containers run in the control plane — that's the main part, right?"</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Your apps run on the <b>worker ships (nodes)</b>. HQ only <b>coordinates</b> — it carries no cargo.</div>
    <div class="el-body">Give HQ zero apps and it still hums; lose a worker and your apps <span class="port-yellow">feel it</span>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: HQ decides · ships run your apps</span>
</div>

<!--
The myth: my containers run in the control plane — that's the main, important part, isn't it? The reality: no. Your applications run on the worker ships, the nodes. HQ only coordinates; it deliberately carries no cargo of its own. In fact, in production you keep app workloads off the control plane entirely, so the brains stay responsive. Here's the tell: give HQ zero apps to manage and it still hums along happily — but lose a worker node and your actual apps feel it immediately, because that's where they live. That unlocks stop five: HQ decides, ships run your apps. The important-sounding place is not where the work happens.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Shipping Line <span class="port-yellow">→</span> Cluster</div>

<div class="port-sub mt-4">every scary name, one job each</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-boat-fill style="color:var(--port-yellow)" /> <b>cluster</b> → the whole shipping line</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-buildings-fill style="color:var(--port-yellow)" /> <b>control plane</b> → HQ (decides, carries nothing)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-broadcast-fill style="color:var(--port-teal)" /> <b>API server</b> → the radio room (the one door in)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-notebook-fill style="color:var(--port-teal)" /> <b>etcd</b> → the logbook (desired state)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-shuffle-fill style="color:var(--port-teal)" /> <b>scheduler</b> → the dispatcher (which ship)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-teal)" /> <b>controllers</b> → the supervisors (match reality)</div></div>
  <div v-click class="port-card teal"><div class="hd"><ph-user-fill style="color:var(--port-teal)" /> <b>node</b> → a ship · <b>kubelet</b> = first mate</div></div>
  <div v-click class="port-sub" style="grid-column:1 / -1; margin-top:6px">pause and screenshot — the whole architecture on one card</div>
</div>

<!--
Your decoder ring for the entire architecture. The cluster is the whole shipping line. The control plane is HQ — it decides and carries nothing. Inside HQ: the API server is the radio room, the one door into the cluster; etcd is the logbook of what you want; the scheduler is the dispatcher that picks which ship; and the controllers are the supervisors that keep reality matching the logbook. Out on the water, a node is a ship, and the kubelet is its first mate. Pause and screenshot this — every name that scared you at the start, now one job each, on a single card.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Peek inside a real cluster — live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> kubectl get nodes -o wide</div>
    <div v-click><span class="port-good">control-plane</span>  Ready  <span class="port-dim"># the HQ ship</span></div>
    <div v-click><span class="port-good">worker-1 / worker-2</span>  Ready  <span class="port-dim"># the fleet</span></div>
    <div v-click class="mt-2"><span class="port-dim">$</span> kubectl get pods -n kube-system</div>
    <div v-click><span class="port-teal">kube-apiserver · etcd · kube-scheduler · kube-controller-manager</span></div>
    <div v-click><span class="port-good">✓ HQ's four parts… are themselves running as boxes</span></div>
  </div>
</div>

<!--
Let's peek inside a real cluster. First, kubectl get nodes dash o wide — the wide view shows roles: one node tagged control-plane, that's the HQ ship, and the workers, that's your fleet. Now the genuinely cool part: kubectl get pods dash n kube-system. The kube-system namespace is where HQ's own machinery lives. And look what's listed — kube-apiserver, etcd, kube-scheduler, kube-controller-manager. The four parts of HQ we just met are themselves running as boxes — as containers — inside the cluster. Kubernetes runs its own brain the same way it runs your apps. That's the whole architecture, proven in two commands.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-buildings-fill class="i-ok" /> the control-plane node is real and <b>labelled differently</b> from workers</li>
    <li><ph-cube-fill class="i-ok" /> HQ's four parts run as <b>containers</b> too (in <code>kube-system</code>)</li>
    <li><ph-arrows-down-up-fill class="i-ok" /> one tool, <code>kubectl</code>, talked to the <b>API server</b> for all of it</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">the brain isn't magic — it's <b style="color:var(--port-ink)">four programs</b>, each doing one job</div>

<!--
What did that prove? Three things. The control-plane node really is distinct — it's labelled differently from the worker ships. HQ's four parts run as containers too, tucked away in a namespace called kube-system. And every one of those commands went through a single tool, kubectl, talking to the API server — the radio room — exactly as we described. The takeaway that should stick: the brain of Kubernetes isn't magic and it isn't one monolith. It's four small programs, each doing one job, plus a crew on every ship. Demystified.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-6">
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-buildings-fill /></div><div class="l"><b>HQ decides</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor teal"><div class="e"><ph-boat-fill /></div><div class="l"><b>ships do</b></div></div>
</div>

<div class="port-display mt-12">A cluster is an HQ<br>and a <span class="port-yellow">fleet of ships.</span></div>

<!--
So here's the whole video in one line. A cluster is two halves: HQ, the control plane, which decides everything — through a radio room, a logbook, a dispatcher, and the supervisors — and the ships, the worker nodes, which actually run your boxes, each with a first mate, an engine, and signal flags. HQ decides; ships do. That scary diagram is just an HQ and a fleet of ships.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 2 · The Cluster — Explained With the Shipping-Line HQ &amp; Its Ships</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:35px; font-family:'Space Grotesk',sans-serif; font-weight:700">HQ keeps saying it runs your "boxes." But what exactly <span class="port-yellow">is</span> a box?</div>
  <div class="port-sub mt-2">Drop your guess — next video opens the smallest unit Kubernetes will ever touch.</div>
</div>

<div v-click class="port-sub mt-8">next video: Pods — Explained With a Box That Always Travels Together</div>

<!--
Challenge before you go: all video long, HQ has been shipping, placing, and healing things we keep calling boxes. But what exactly is a box in Kubernetes? It's not quite a container — it's something that wraps one. Drop your guess in the comments. Next video we open the smallest unit Kubernetes will ever touch: the pod, explained with a box that always travels together. See you on the dock.
-->
