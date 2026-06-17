---
theme: default
title: "What a Container Really Is — Explained With a Sealed Cargo Box"
info: |
  ## What a Container Really Is — Explained With a Sealed Cargo Box
  Video 3 of Docker Explained series.
  Inside, a container is convinced it's a whole computer. Outside, it's one ordinary
  process wearing a blindfold (namespaces) and a weight limit (cgroups).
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

<div class="el-card deep mx-auto" style="max-width:800px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> inside a running container</div>
  <div class="port-mono" style="font-size:25px; line-height:1.7">
    <div><span class="port-dim">/ #</span> <span class="port-yellow">ps</span> <span class="port-dim">→</span> only <b>its own</b> processes</div>
    <div><span class="port-dim">/ #</span> <span class="port-yellow">hostname</span> <span class="port-dim">→</span> <b>its own</b> name</div>
    <div><span class="port-dim">/ #</span> <span class="port-yellow">ls /</span> <span class="port-dim">→</span> <b>its own</b> filesystem</div>
    <div><span class="port-teal">it's convinced it's a whole computer.</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-8">It's actually <span class="port-yellow">one process</span><br>on your laptop, wearing a blindfold.</div>

<div v-click class="port-sub mt-6">What a Container Really Is — Explained With a Sealed Cargo Box</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 3 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stick around for stop #4 — most people think there's a tiny computer in there. There isn't.</div>

<!--
Open a shell inside a running container and look around. List the processes — you only see its own. Check the hostname — it has its own. List the filesystem — its own, top to bottom. From the inside, this thing is utterly convinced it's a whole separate computer. But here's the truth: it's actually just one ordinary process on your laptop, wearing a blindfold. That's what a container really is, and today we explain it with a sealed cargo box. Welcome to Docker Explained, Video 3. Stick around for stop four — most people are sure there's a tiny computer running in there. There isn't.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops inside the box</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the walls: what the box can SEE</span>
  <span class="el-chip"><span class="el-badge">2</span> the stamp: what the box can USE</span>
  <div v-click><span class="el-chip warm"><span class="el-badge">3</span> the myth: "a container is a tiny computer"</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the real answer: it's a process, fenced + capped</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: sealed box → container</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: prove it's one process, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a sealed cargo box on a shared ship</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stop 4 is locked — it's the "aha" of this whole video</div>

<!--
Six stops, all inside the box. First, the walls — what the box can see. Second, the stamp — what the box can use. Then the myth: that a container is a tiny computer. Stop four is locked — it's the real answer and the aha of this whole video. Then a cheat sheet, and a live bonus where we prove a container is just one process. One analogy throughout: a sealed cargo box on a shared ship.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-engine-fill /> all the boxes share the ship's one engine — the host kernel</span>
</div>

<div v-click class="port-display mt-10">So if they share everything…<br>why can't one box <span class="port-yellow">see into</span> another?</div>

<!--
Last time we learned that all the boxes share the ship's one engine — the host kernel. Nothing is duplicated. But that raises a puzzle. If every box is sitting on the same ship, sharing the same engine, the same machine — then why can't one box see into another one's cargo? Why does each one feel completely alone? Answering that is the heart of today.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>The object</div>

<h1>A sealed box on a shared ship</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-container" style="min-width:280px"><div class="id">MAEU 7741 · sealed</div><div class="ttl">opaque steel walls</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card warm">
    <div class="hd"><ph-eye-slash-fill style="color:var(--port-rust)" /> from outside</div>
    <div style="font-size:28px; line-height:1.4">just <b>one labelled box</b> among many on the deck</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> from inside</div>
    <div style="font-size:28px; line-height:1.4">looks like you've got the <b>whole ship to yourself</b></div>
  </div>
</div>

</div>

<!--
Picture a sealed cargo box — opaque steel walls, no windows. From outside, on the deck, it's just one labelled box among hundreds. Nothing special. But from inside that box, you can't see any of the others. As far as you're concerned, you've got the whole ship to yourself. Same box, two completely different points of view. That gap between outside and inside is the entire secret of a container.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the walls</div>

<h1>What the box can SEE</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card deep" style="max-width:860px">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> inside the box, it sees…</div>
    <ul class="port-list tight">
      <li><ph-list-numbers-fill class="i-ok" /> its own <b>process list</b> — nobody else's</li>
      <li><ph-network-fill class="i-ok" /> its own <b>network</b> and address</li>
      <li><ph-folders-fill class="i-ok" /> its own <b>filesystem</b>, root to tip</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-cube-fill /> the real word: <b>namespaces</b> — Linux gives the process a <b>private view</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-info-fill /> the deck isn't empty around it — it just <b>can't see past its own walls</b></span>
</div>

<!--
Stop one: the walls — what the box can see. Inside, the container sees its own process list and nobody else's. Its own network and its own address. Its own filesystem, from root to tip. Here's the real word for those walls: namespaces. A namespace is Linux handing a process a private view of the system — its own little world. And this is the crucial part: the deck isn't empty around it. There are dozens of other boxes right there. The container just can't see past its own walls.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the walls</div>

<h1>Inside, your app is process #1</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> inside the box</div>
    <div class="port-mono" style="font-size:26px">PID <span class="port-teal">1</span> · your app</div>
    <div class="port-small mt-2" style="color:var(--port-dim)">like it just booted a brand-new machine</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-eye-slash-fill style="color:var(--port-rust)" /> out on the host</div>
    <div class="port-mono" style="font-size:26px">PID <span class="port-rust">5829</span> · your app</div>
    <div class="port-small mt-2" style="color:var(--port-dim)">just one of hundreds of processes</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> <b>same process, two viewpoints</b> — that's the blindfold doing its job</span>
</div>

<!--
Here's a concrete example of those walls. Inside the box, your app is process number one — PID 1. It looks like it just booted a brand-new machine and it's the very first thing running. But out on the host, that exact same app is PID 5829, just one of hundreds of processes your laptop is juggling. Same process, two different numbers, two different viewpoints. That's the blindfold doing its job — the namespace renumbering the world so the container thinks it's alone.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">One box hogs <span class="port-yellow">all the CPU</span>.<br>What happens to the other boxes?</div>

<!--
Quick prediction. The walls control what a box can see. But what about what it can take? Suppose one greedy box tries to hog all the CPU on the ship. What happens to every other box sharing that ship? Think about it before we reveal the second half of the trick.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamp</div>

<h1>What the box can USE</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:820px">
    <div class="hd"><ph-gauge-fill style="color:var(--port-yellow)" /> every box wears a stamped limit</div>
    <ul class="port-list tight">
      <li><ph-cpu-fill class="i-do" /> max <b>CPU</b> — you get this many cores, no more</li>
      <li><ph-memory-fill class="i-do" /> max <b>memory</b> — hit the cap and you're stopped, not the ship</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-cube-fill /> the real word: <b>cgroups</b> — Linux <b>caps the resources</b> a process can use</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> namespaces = what it <b>SEES</b> · cgroups = what it <b>USES</b></span>
</div>

<!--
And here's the answer. Every box wears a stamped limit on the side — a maximum weight and size. For a container, that's a max on CPU and a max on memory. So a greedy box can't sink the ship: it hits its own stamped ceiling and gets stopped, while every other box sails on untouched. The real word for that stamp is cgroups — control groups — Linux capping the resources a process is allowed to use. So now you've got both halves: namespaces are what the box can see; cgroups are what the box can use.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>That's the whole trick</div>

<h1>A container, fully defined</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> the walls → namespaces</div>
    <div style="font-size:28px; line-height:1.4">a <b>private view</b>: own processes, own network, own filesystem</div>
  </div>
  <div v-click class="port-card hot">
    <div class="hd"><ph-gauge-fill style="color:var(--port-yellow)" /> the stamp → cgroups</div>
    <div style="font-size:28px; line-height:1.4">a <b>hard limit</b>: this much CPU, this much memory</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> a container = a normal process <b>+ walls + a stamp</b>. That's it.</span>
</div>

<!--
Put the two together and you've fully defined a container. The walls are namespaces — a private view, with its own processes, network, and filesystem. The stamp is cgroups — a hard limit on CPU and memory. And that's the entire thing. A container is a normal process, plus walls, plus a stamp. Nothing more is hiding in there.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Still on the same ship</div>

<h1>It never brought its own engine</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card" style="max-width:840px">
    <div style="font-size:30px; line-height:1.45">the box runs on the <b>ship's one engine</b> — the host kernel from last video. It never packed an engine of its own.</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-engine-fill /> nothing to boot, nothing emulated — just a fenced-off process on the host</span>
</div>

<!--
And remember where all this is happening. The box is running on the ship's one engine — the host kernel we met last video. It never packed an engine of its own. That's why there's nothing to boot and nothing being emulated. It's just a fenced-off process running directly on the host. Hold onto that, because it's about to bust the biggest myth about containers.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #4</div>

<div v-click class="port-display mt-8">So inside the box…<br>is a <span class="port-yellow">tiny computer</span> running?</div>

<!--
Here's the locked stop, number four. With its own processes, its own network, its own filesystem — surely there must be a tiny computer running inside that box? It really feels like there is. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"A container is a tiny computer"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"It has its own processes, files, and network — so it must be a little machine in there."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">It's an <b>ordinary process on your host</b>, fenced off by two Linux features:</div>
    <div class="el-body"><span class="port-yellow">namespaces</span> (what it can SEE) + <span class="port-yellow">cgroups</span> (what it can USE).</div>
    <div class="el-body"><b>Nothing is emulated. Nothing is booted.</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: it's a process, fenced + capped — not a machine</span>
</div>

<!--
The myth: it has its own processes, its own files, its own network — so there must be a little machine running in there. And the reality: there isn't. A container is an ordinary process on your host, fenced off by exactly two Linux features. Namespaces — what it can see. And cgroups — what it can use. Nothing is emulated, nothing is booted, no second operating system exists. That unlocks stop four: a container is a process, fenced and capped — not a machine.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Sealed Box <span class="port-yellow">→</span> Container</div>

<div class="port-sub mt-4">what's really going on inside</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> <b>opaque walls</b> → namespaces · what it can SEE</div></div>
  <div v-click class="port-card"><div class="hd"><ph-gauge-fill style="color:var(--port-yellow)" /> <b>stamped limit</b> → cgroups · what it can USE</div></div>
  <div v-click class="port-card"><div class="hd"><ph-engine-fill style="color:var(--port-teal)" /> <b>the ship's engine</b> → the shared host kernel</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-list-numbers-fill style="color:var(--port-yellow)" /> <b>"I'm #1" inside</b> → PID 1 in its own namespace</div></div>
</div>

<div v-click class="port-sub mt-6">pause and screenshot this — the anatomy of a container</div>

<!--
Here's your decoder ring for what's really going on inside. The opaque walls are namespaces — what the box can see. The stamped limit is cgroups — what the box can use. The ship's engine is the shared host kernel. And the fact that your app is process number one inside — that's PID 1 within its own namespace. Pause and screenshot this — it's the anatomy of a container.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Prove it's one process, live</h1>

<div class="el-card deep mt-6" style="max-width:860px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:24px; line-height:1.7">
    <div><span class="port-dim"># inside the box:</span></div>
    <div><span class="port-dim">/ #</span> <span class="port-yellow">ps</span> <span class="port-dim">→</span> PID <span class="port-teal">1</span>  node server.js</div>
    <div v-click class="mt-2"><span class="port-dim"># now on the host, same moment:</span></div>
    <div v-click><span class="port-dim">$</span> <span class="port-yellow">ps</span> <span class="port-dim">→</span> PID <span class="port-rust">5829</span>  node server.js</div>
    <div v-click><span class="port-dim">$</span> <span class="port-yellow">docker top</span> web <span class="port-dim">→</span> maps <span class="port-teal">1</span> ⇄ <span class="port-rust">5829</span></div>
    <div v-click class="mt-2"><span class="port-good">✓ one process, two PIDs — not a separate machine</span></div>
  </div>
</div>

<!--
Let's prove it. Inside the box, we run ps — and there's our app, node server dot js, sitting at PID 1. Now, at the very same moment, we run ps out on the host — and there's the exact same process, node server dot js, at PID 5829. Then docker top shows the mapping directly: PID 1 inside is PID 5829 outside. One process, two PIDs. That is hard proof: it's not a separate machine — it's your host process wearing a blindfold.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:840px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-arrows-left-right-fill class="i-ok" /> the container's PID 1 is just a <b>renumbered host process</b></li>
    <li><ph-eye-fill class="i-ok" /> the box is a <b>view</b>, not a machine — change the view, not the hardware</li>
    <li><ph-x-circle-fill class="i-ok" /> kill it on the host and the box is gone — it's an ordinary process</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">no VM, no emulation — <b style="color:var(--port-ink)">a process wearing a blindfold and a weight limit</b></div>

<!--
What did that prove? Three things. The container's PID 1 is just a renumbered host process — same process, friendlier number. The box is a view, not a machine — Docker changed what the process can see, not the hardware it runs on. And you can kill it from the host like any normal process, and the box simply vanishes. No VM, no emulation. A container is a process wearing a blindfold and a weight limit. That's the whole story.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="port-actor"><div class="e"><ph-cpu-fill /></div><div class="l"><b>a process</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor teal"><div class="e"><ph-eye-fill /></div><div class="l"><b>walls</b>namespaces</div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-gauge-fill /></div><div class="l"><b>a stamp</b>cgroups</div></div>
</div>

<div class="port-display mt-12">A container is just a process —<br><span class="port-yellow">fenced off, and capped.</span></div>

<!--
So here's the whole video in one line. Take an ordinary process. Put walls around it — namespaces — so it sees only its own world. Stamp a limit on it — cgroups — so it can only use so much. That's a container: just a process, fenced off and capped. Once you see it that way, Docker stops being magic.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 3 · What a Container Really Is — Explained With a Sealed Cargo Box</div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">A container is just a process — so what do you think happens to its <span class="port-yellow">files</span> when it stops?</div>
  <div class="port-sub mt-2">Drop your guess — we settle it in a couple of videos.</div>
</div>

<div v-click class="port-sub mt-8">next video: Images vs Containers — Explained With a Mold and the Boxes It Stamps</div>

<!--
Challenge before you go: a container is just a process — so what do you think happens to the files inside it when it stops? Drop your guess in the comments; we settle it for good in a couple of videos. Next up: we've been talking about the box, but where does the box come from? What's the template it's stamped from? That's Images versus Containers, explained with a mold and the boxes it stamps. See you on the dock.
-->
