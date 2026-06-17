---
theme: default
title: "Why Containers Exist — Explained With Cargo Before the Box"
info: |
  ## Why Containers Exist — Explained With Cargo Before the Box
  Video 1 of Docker Explained series.
  Before 1956, loose cargo was re-rigged at every port. One standardized steel box
  rewired global trade — and software just had its 1956 moment. It's called Docker.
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

<div class="el-card deep mx-auto" style="max-width:760px; text-align:left">
  <div class="hd"><ph-chat-circle-fill style="color:var(--port-yellow)" /> #deploy — 4:58pm Friday</div>
  <div class="port-mono" style="font-size:27px; line-height:1.7">
    <div><span class="port-teal">dev</span> <span class="port-dim">›</span> ships it — <span class="port-good">works on my machine ✓</span></div>
    <div><span class="port-rust">ops</span> <span class="port-dim">›</span> deployed to the server — <span class="port-bad">crashes on startup ✗</span></div>
  </div>
</div>

<div v-click class="port-stat mt-8">25×</div>
<div v-click class="port-sub mt-2">cheaper. That's what one standardized steel box did to global shipping in 1956.</div>

<div v-click class="port-display port-kinetic mt-8">Why Containers Exist,<br><span class="port-yellow">Explained With Cargo Before the Box</span></div>

<div v-click class="port-sub mt-6">Video 1 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Software just had its 1956 moment. Stick around for stop #4 — the one most people get backwards.</div>

<!--
It's 4:58 on a Friday. The developer ships it — works on my machine. Ops deploys it to the server, and it crashes on startup. Every developer alive has lived this exact moment. Here's the strange part: the fix isn't a smarter server. It's the same idea that, in 1956, made global shipping twenty-five times cheaper — one standardized steel box. Software just had its own 1956 moment, and it's called Docker. Welcome to Docker Explained, Video 1. Stick around for stop number four — it's the one most people get backwards.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops, one shipping port</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the old dock: why loose cargo was a nightmare</span>
  <span class="el-chip"><span class="el-badge">2</span> the box: one standard that changed everything</span>
  <div v-click><span class="el-chip warm"><span class="el-badge">3</span> the myth: "Docker invented containers"</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the real answer: the genius was the standard, not the steel</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: old dock → Docker</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: open your first box, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy, one shipping port — every idea maps to an object on the dock</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stop 4 is locked — we'll earn it together</div>

<!--
Here's the route: six stops, one shipping port. First, the old dock — why loose cargo was a nightmare. Second, the box — one standard that changed everything. Then the myth: that Docker invented containers. Stop four is locked for now — it's the real answer, and it's the one people get backwards. Then a cheat sheet, and a live bonus where we open your very first box. One analogy the whole way — one shipping port, every idea maps to an object on the dock.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the old dock</div>

<h1>Before the box: chaos</h1>

<div class="port-flow mt-12 gap-8">
  <div v-click class="port-cargo" style="--rot:-3deg"><div class="e"><ph-cylinder-fill /></div><div class="l">barrels</div></div>
  <div v-click class="port-cargo" style="--rot:2deg"><div class="e"><ph-shopping-bag-fill /></div><div class="l">sacks</div></div>
  <div v-click class="port-cargo" style="--rot:-1deg"><div class="e"><ph-package-fill /></div><div class="l">crates</div></div>
  <div v-click class="port-cargo" style="--rot:3deg"><div class="e"><ph-cube-fill /></div><div class="l">odd lots</div></div>
</div>

<div v-click class="port-sub mt-12">every shipment a different shape — hand-loaded, hand-counted, <span class="port-rust">re-rigged at every port</span></div>

<!--
Picture a dock in 1955. Barrels. Sacks. Crates. Odd lots of every shape and weight. Every single shipment was different, so every shipment was loaded by hand, counted by hand, and re-rigged from scratch at every port it passed through. Nothing fit together, because nothing was the same shape twice.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the old dock</div>

<h1>Loading cost more than the cargo</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card deep" style="max-width:880px">
    <ul class="port-list tight">
      <li><ph-clock-countdown-fill class="i-be" /> a ship sat in port for <b>days</b> while dockhands loaded it piece by piece</li>
      <li><ph-warning-fill class="i-no" /> things got <b>dropped, broken, and "lost"</b> — every loose item a chance to fail</li>
      <li><ph-currency-circle-dollar-fill class="i-be" /> the labor to load often cost <b>more than the goods themselves</b></li>
    </ul>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-lightbulb-fill /> the bottleneck was never the ship — it was the <b>packing</b></span>
</div>

<!--
And that was the real cost. A ship could sit in port for days while dockhands loaded it one piece at a time. Things got dropped, broken, and conveniently lost. The labor to load a ship often cost more than the goods inside it. Here's the key insight: the bottleneck was never the ship. The ship was fine. The bottleneck was the packing.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the old dock</div>

<h1>Software ships the same way</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-laptop-fill style="color:var(--port-teal)" /> on your machine</div>
    <ul class="port-list tight">
      <li><ph-dot-outline-fill class="i-ok" /> the exact OS you have</li>
      <li><ph-dot-outline-fill class="i-ok" /> the libraries you installed</li>
      <li><ph-dot-outline-fill class="i-ok" /> the versions, the env vars, the luck</li>
    </ul>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-hard-drives-fill style="color:var(--port-rust)" /> on the server</div>
    <ul class="port-list tight">
      <li><ph-dot-outline-fill class="i-no" /> a different OS</li>
      <li><ph-dot-outline-fill class="i-no" /> different library versions</li>
      <li><ph-dot-outline-fill class="i-no" /> → it breaks on startup</li>
    </ul>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> "works on my machine" = loose cargo, re-rigged at every port</span>
</div>

<!--
Now look at software. On your machine, your app rides on the exact operating system you have, the libraries you installed, the specific versions, the environment variables — and a little bit of luck. Ship that same app to a server with a different OS and different versions, and it breaks on startup. That's "works on my machine." It's the exact same problem as the old dock: loose cargo, re-rigged at every port, breaking somewhere along the way.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">What finally fixed shipping —<br>a better <span class="port-yellow">ship</span>, or a better <span class="port-yellow">box</span>?</div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-compare" style="max-width:820px">
    <div class="el-compare-card no">
      <div class="badge"><span class="mk">X</span>FIRST GUESS</div>
      <div>"Build a bigger, faster ship"</div>
    </div>
  </div>
</div>

<!--
Quick prediction before I show you. What actually fixed global shipping — a better ship, or a better box? Think about it. Most people reach for the ship: build it bigger, build it faster. That's the intuitive answer. And it's the wrong one.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>The answer</div>

<div class="port-display mt-4">A standardized <span class="port-yellow">box</span></div>

<div v-click class="mt-10 flex justify-center">
  <div class="port-container" style="--rot:0deg">
    <div class="id">MAEU 642 851 · 1×</div>
    <div class="ttl">one standard box</div>
  </div>
</div>

<div v-click class="port-sub mt-10">same size, same corners, same locks — every <span class="port-ink" style="color:var(--port-ink)">ship, crane, truck, and port</span> already knows how to handle it</div>

<!--
The answer was a box. In 1956, a trucking entrepreneur named Malcom McLean put cargo into identical steel boxes — same size, same corners, same locking points, every time. Suddenly it didn't matter what was inside. Every ship, every crane, every truck, every port already knew how to handle the box. You stopped solving the cargo problem and started solving it once, for a box.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the box</div>

<h1>Pack once. Move anywhere.</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click>
  <div class="port-stat">days → mins</div>
  <div class="port-sub mt-2">loading time collapsed · ~25× cheaper per ton</div>
</div>

<div v-click class="port-card">
  <ul class="port-list tight">
    <li><ph-lock-key-fill class="i-ok" /> <b>sealed</b> — what's inside is isolated, can't spill onto the deck</li>
    <li><ph-arrows-out-cardinal-fill class="i-ok" /> <b>standard</b> — fits any ship, crane, truck, port</li>
    <li><ph-stack-fill class="i-ok" /> <b>stackable</b> — pack a deck densely, thousands at a time</li>
  </ul>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-lightbulb-fill /> the box never changed the cargo — it changed everything <b>around</b> it</span>
</div>

<!--
And the payoff was staggering. Loading went from days to minutes. Shipping got about twenty-five times cheaper per ton. Why? Three properties of the box. It's sealed — what's inside is isolated and can't spill onto the deck. It's standard — it fits any ship, crane, truck, or port. And it's stackable — you can pack a deck densely, thousands of boxes at a time. Notice what happened: the box never changed the cargo inside. It changed everything around it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the box</div>

<h1>Docker is that box — for software</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-package-fill style="color:var(--port-teal)" /> what goes in the box</div>
    <div style="font-size:29px; line-height:1.45">your app <span class="port-dim">+</span> its libraries <span class="port-dim">+</span> its runtime <span class="port-dim">+</span> its config — <b>sealed in one standard container</b></div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-good)" /> where the box runs</div>
    <div style="font-size:29px; line-height:1.45">your laptop, a teammate's laptop, a server, any cloud — <b>all run it the exact same way</b></div>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip hot"><ph-shipping-container-fill /> pack once, runs anywhere — the 1956 idea, for code</span>
</div>

<!--
That is exactly what Docker does for software. A Docker container is the box: your app, plus its libraries, plus its runtime, plus its config — everything it needs, sealed into one standard container. And because it's standard, it runs the same way on your laptop, your teammate's laptop, a server, or any cloud. Pack once, runs anywhere. It's the 1956 idea, applied to code.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #4</div>

<div v-click class="port-display mt-8">Did Docker <span class="port-yellow">invent</span><br>the container?</div>

<!--
Now we've reached the locked stop, number four. Here's the question: did Docker actually invent the container? It feels like it must have — the whale, the boxes, the name. Hold your answer for a second.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"Docker invented containers"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"Docker created the technology that isolates apps."</b></div>
    <div class="el-body">Linux already had the pieces — process isolation and resource limits — for <b>years</b>.</div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Docker invented the <span class="port-yellow">standard box and the workflow</span> around it — easy to build, share, and run.</div>
    <div class="el-body">Same as 1956: the genius wasn't the steel. It was the <b>standard</b>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: the genius was the standard, not the steel</span>
</div>

<!--
Here's the myth: that Docker created the technology that isolates apps. It didn't. Linux already had the raw pieces — ways to isolate a process and cap its resources — for years before Docker existed. What Docker actually invented was the standardized box and the whole workflow around it: a dead-simple way to build a box, share it, and run it anywhere. And that's the exact lesson from 1956. Malcom McLean didn't invent steel. He invented the standard. The genius was never the steel — it was the standard. That unlocks stop four.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Old Dock <span class="port-yellow">→</span> Docker</div>

<div class="port-sub mt-4">your decoder ring for the whole series</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:980px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-cylinder-fill style="color:var(--port-dim)" /> <b>loose cargo</b> → app tangled with its host</div></div>
  <div v-click class="port-card"><div class="hd"><ph-shipping-container-fill style="color:var(--port-teal)" /> <b>the steel box</b> → a container</div></div>
  <div v-click class="port-card"><div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-good)" /> <b>any ship / crane / port</b> → any laptop / server / cloud</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-anchor-fill style="color:var(--port-yellow)" /> <b>the shipping standard</b> → Docker</div></div>
</div>

<div v-click class="port-sub mt-7">pause and screenshot this — we build on it every video</div>

<!--
Here's your decoder ring, and we build on it every single video in this series. Loose cargo maps to an app tangled up with its host machine. The steel box is a container. Any ship, crane, or port maps to any laptop, server, or cloud. And the shipping standard itself — that's Docker. Four mappings, one dock. Pause and screenshot this one.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Open your first box, live</h1>

<div class="el-card deep mt-6" style="max-width:820px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:26px; line-height:1.7">
    <div><span class="port-dim">$</span> <span class="port-yellow">docker</span> run <span class="port-good">hello-world</span></div>
    <div v-click><span class="port-dim">Unable to find image 'hello-world' locally</span></div>
    <div v-click><span class="port-teal">→</span> pulling box from the warehouse… <span class="port-good">done</span></div>
    <div v-click class="mt-2"><span class="port-ink" style="color:var(--port-ink)">Hello from Docker!</span></div>
    <div v-click><span class="port-good">✓ one box pulled, opened, printed, and gone</span></div>
  </div>
</div>

<!--
Let's actually open a box. You type docker run hello-world. First, Docker checks your machine — it can't find that box locally. So it pulls the box down from the warehouse, the public registry, in a couple of seconds. Then it opens the box and runs it. Out prints "Hello from Docker!" — and the box is done. One box: pulled, opened, printed, and gone.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What just happened</h1>

<div v-click class="port-card good mt-6" style="max-width:820px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-magnifying-glass-fill class="i-ok" /> looked on your machine — no box there yet</li>
    <li><ph-warehouse-fill class="i-ok" /> pulled the sealed box down from the warehouse</li>
    <li><ph-package-fill class="i-ok" /> ran the box — same result on any machine on Earth</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">you didn't <b style="color:var(--port-ink)">install</b> anything — you ordered a sealed box and opened it</div>

<!--
So what just happened, in plain English? Docker looked on your machine and there was no box there yet. It pulled the sealed box down from the warehouse. Then it ran the box — and it would produce that exact same result on any machine on Earth. Notice what you did not do: you didn't install anything, configure anything, or fight any versions. You ordered a sealed box and opened it. That's the whole idea.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="port-cargo" style="--rot:-3deg"><div class="e"><ph-cylinder-fill /></div><div class="l">loose cargo</div></div>
  <div class="port-arrow"></div>
  <div class="port-container"><div class="id">1×</div><div class="ttl">the box</div></div>
  <div class="port-arrow"></div>
  <div class="port-actor good"><div class="e"><ph-globe-hemisphere-west-fill /></div><div class="l"><b>any port</b></div></div>
</div>

<div class="port-display mt-12">Stop shipping loose cargo.<br><span class="port-yellow">Ship the box.</span></div>

<!--
Loose cargo, the box, any port. That's the arc of this entire video, and of Docker itself. The lesson is one line: stop shipping loose cargo, and start shipping the box. Everything else in this series is just learning how the box works.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 1 · Why Containers Exist — Explained With Cargo Before the Box</div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">What's the worst <span class="port-yellow">"works on my machine"</span> story you've lived through?</div>
  <div class="port-sub mt-2">Drop it in the comments — the more painful, the better.</div>
</div>

<div v-click class="port-sub mt-8">next video: VMs vs Containers — Explained With Ships vs Boxes</div>

<!--
Quick challenge before you go: what's the worst "works on my machine" story you've ever lived through? Drop it in the comments — the more painful, the better, I read every one. Next video, we answer the question everyone has right now: if a container is the box, then what's a virtual machine? That's VMs versus Containers, explained with ships versus boxes. See you on the dock.
-->
