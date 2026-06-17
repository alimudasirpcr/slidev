---
theme: default
title: "The Dockerfile — Explained With a Packing Manifest"
info: |
  ## The Dockerfile — Explained With a Packing Manifest
  Video 6 of Docker Explained series.
  A Dockerfile is the step-by-step packing manifest the crane crew follows to build the
  mold. One instruction per line; each line stacks one more pallet (a layer). Order
  decides whether your cache survives a rebuild.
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
  <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> Dockerfile — 6 lines of plain text</div>
  <div class="port-mono" style="font-size:23px; line-height:1.65">
    <div><span class="port-blue">FROM</span> node:20-slim</div>
    <div><span class="port-blue">WORKDIR</span> /app</div>
    <div><span class="port-blue">COPY</span> package.json .</div>
    <div><span class="port-blue">RUN</span> npm install</div>
    <div><span class="port-blue">COPY</span> . .</div>
    <div><span class="port-blue">CMD</span> ["node", "server.js"]</div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">Six lines rebuild your<br>whole app <span class="port-yellow">on any machine.</span></div>

<div v-click class="port-sub mt-6">The Dockerfile — Explained With a Packing Manifest</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 6 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">It's not code. It's a packing manifest a robot follows — top to bottom.</div>

<!--
Look at this. Six lines of plain text. That's a Dockerfile. And those six lines can rebuild your entire application — same operating system, same libraries, same versions, right down to the patch number — on any machine on Earth. Your laptop, a teammate's, a server in another country. Here's the mental shift for today: a Dockerfile is not code. You don't run it line by line like a program. It's a packing manifest — a checklist a robot crew follows, top to bottom, to build the mold. That's the Dockerfile, explained with a packing manifest. Welcome to Docker Explained, Video 6.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on the manifest</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the manifest: what a Dockerfile is</span>
  <span class="el-chip"><span class="el-badge">2</span> the instructions: FROM · COPY · RUN · CMD</span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> build: the crew follows it top to bottom</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the cache & order — your biggest speed win</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "every line is free"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: build a real image, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — the packing manifest the crew follows to build the mold</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 4 and 5 are locked — together they decide how fast your builds run</div>

<!--
Six stops on the manifest. One: what a Dockerfile actually is. Two: the handful of instructions you'll use ninety percent of the time — FROM, COPY, RUN, CMD. Three: the build — how the crew follows the manifest top to bottom. Stops four and five are locked, and together they decide how fast every future build runs: the cache and instruction order, and the myth that every line is free. Then a cheat sheet and a live build. One analogy throughout: the packing manifest the crew follows to build the mold.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-stack-fill /> an image is a stack of read-only pallets (layers)</span>
</div>

<div v-click class="port-display mt-10">But who decides <span class="port-yellow">which pallets</span><br>get stacked — and in what order?</div>

<!--
Last video we pried the mold open: an image is a stack of read-only pallets — layers, bottom to top. But we ended on a cliffhanger. Who decides which pallets go on, and in what order? Something has to spell out the recipe. That something is a single plain-text file, and it's the whole subject of today.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the manifest</div>

<h1>First, the manifest</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-clipboard-text-fill /></div><div class="l"><b>the packing manifest</b>one instruction per line</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> the real word: a Dockerfile</div>
    <div style="font-size:28px; line-height:1.4">a plain-text file named <code>Dockerfile</code> — <b>the recipe for an image</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-list-numbers-fill style="color:var(--port-dim)" /> read top to bottom</div>
    <div style="font-size:28px; line-height:1.4">each line is <b>one instruction</b> — the crew runs them in order</div>
  </div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip teal"><ph-robot-fill /> you write the manifest once · the crew rebuilds the mold <b>identically, anywhere</b></span>
</div>

<!--
Stop one: the manifest. On a real dock, before you build anything, you write a packing manifest — a numbered checklist of exactly what goes where. Docker's version is a plain-text file, literally named Dockerfile, and it's the recipe for an image. Every line is one instruction, and the crew reads them strictly top to bottom, in order. You write that manifest once. From then on, any machine can hand it to its own crew and rebuild the exact same mold — identically, anywhere. That's the entire promise of Docker in one file.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the manifest</div>

<h1>The manifest, line by line</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> Dockerfile</div>
  <div class="port-mono" style="font-size:24px; line-height:1.75">
    <div v-click><span class="port-blue">FROM</span> node:20-slim <span class="port-dim"># start from a pre-packed base pallet</span></div>
    <div v-click><span class="port-blue">WORKDIR</span> /app <span class="port-dim"># work inside this folder</span></div>
    <div v-click><span class="port-blue">COPY</span> package.json . <span class="port-dim"># bring the parts list aboard</span></div>
    <div v-click><span class="port-blue">RUN</span> npm install <span class="port-dim"># stack a pallet of dependencies</span></div>
    <div v-click><span class="port-blue">COPY</span> . . <span class="port-dim"># load your app code on top</span></div>
    <div v-click><span class="port-blue">CMD</span> ["node","server.js"] <span class="port-dim"># what to do when the box opens</span></div>
  </div>
</div>

<!--
Here's the whole manifest, and we'll reveal it one line at a time, because each line has a job. FROM — start from a pre-packed base pallet. WORKDIR — set the folder we'll work inside. COPY package dot json — bring the parts list aboard. RUN npm install — stack a pallet of dependencies. COPY dot dot — load your app code on top. And CMD — the note that says what to do when someone opens the box. Six lines, six jobs. For the rest of this video, we'll unpack the four instructions you'll use constantly.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · FROM</div>

<h1>FROM — don't build the dock from scratch</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="flex flex-col-reverse gap-2" style="width:280px">
    <div class="port-layer base"><span>FROM node:20-slim</span></div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-yellow)" /> always the first line</div>
    <div style="font-size:27px; line-height:1.4">FROM lays the <b>base pallet</b> — a ready-made image to build on</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-dim)" /> callback: layers</div>
    <div style="font-size:27px; line-height:1.4">you inherit <b>all of its pallets</b> — Linux, Node — already stacked</div>
  </div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> nobody hand-builds an OS — you start from a <b>shared base</b></span>
</div>

<!--
Stop two: FROM — and it's almost always your very first line. FROM lays the base pallet: a ready-made image you build on top of, like node 20 slim. And remember layers from last video? When you write FROM node, you inherit all of that image's pallets — a Linux base, Node already installed — stacked and ready. Nobody hand-builds an operating system for every app. You start from a shared, trusted base that someone else maintains, and you only add what's yours on top. That single line is doing an enormous amount of work.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · COPY &amp; RUN</div>

<h1>COPY &amp; RUN — every line stacks a pallet</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-copy-fill style="color:var(--port-teal)" /> COPY</div>
    <div style="font-size:27px; line-height:1.4">bring files <b>from your machine into the image</b> — code, configs, the parts list</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-terminal-fill style="color:var(--port-rust)" /> RUN</div>
    <div style="font-size:27px; line-height:1.4">execute a command <b>while building</b> — install, compile, set things up</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> the key idea</div>
    <div style="font-size:28px; line-height:1.4">every COPY and every RUN <b>seals one more pallet</b> onto the stack</div>
  </div>
</div>

<!--
Stop two continues with the two workhorses: COPY and RUN. COPY brings files from your machine into the image — your source code, your config, your parts list. RUN executes a command while the image is being built — installing packages, compiling, setting things up. And here's the idea that ties straight back to last video: every COPY and every RUN seals one more pallet onto the stack. Each instruction that changes the filesystem creates a new layer. Keep that in your head — it's the hinge the whole cache discussion swings on.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · lines → layers</div>

<h1>One line, one pallet</h1>

<div class="grid grid-cols-2 gap-12 mt-6 items-center">

<div class="port-mono" style="font-size:23px; line-height:2">
  <div v-click><span class="port-blue">FROM</span> node:20-slim</div>
  <div v-click><span class="port-blue">COPY</span> package.json .</div>
  <div v-click><span class="port-blue">RUN</span> npm install</div>
  <div v-click><span class="port-blue">COPY</span> . .</div>
</div>

<div class="flex justify-center">
  <div class="flex flex-col-reverse gap-2" style="width:280px">
    <div v-click class="port-layer base"><span>base · node</span></div>
    <div v-click class="port-layer ro"><span>package.json</span></div>
    <div v-click class="port-layer"><span>dependencies</span></div>
    <div v-click class="port-layer top"><span>your code</span></div>
  </div>
</div>

</div>

<!--
Let's make that literal. On the left, four manifest lines. On the right, the pallet stack they build. FROM node lays the base pallet. COPY package dot json adds a thin pallet with your parts list. RUN npm install stacks a fat pallet of dependencies. And COPY dot dot lays your application code on top. One line, one pallet — the manifest on the left becomes the stack on the right. This picture is exactly why the order of these lines is about to matter so much.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · setup notes</div>

<h1>WORKDIR &amp; ENV — notes in the margin</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card">
    <div class="hd"><ph-folder-open-fill style="color:var(--port-teal)" /> WORKDIR</div>
    <div style="font-size:27px; line-height:1.4">set the folder the crew works in — like <code>cd /app</code>, once</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-sliders-fill style="color:var(--port-teal)" /> ENV</div>
    <div style="font-size:27px; line-height:1.4">set an environment variable — e.g. <code>ENV PORT=3000</code></div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-note-pencil-fill /> these are <b>setup notes on the manifest</b> — cheap, no heavy pallet</span>
</div>

<!--
Two more you'll meet quickly: WORKDIR and ENV. WORKDIR sets the folder the crew works inside — think of it as typing cd slash app once, so every later line runs there. ENV sets an environment variable, like ENV PORT equals 3000, that your app can read. Think of these as setup notes scribbled in the margin of the manifest. They configure the build, but they don't haul a heavy pallet aboard — they're cheap. Good to know they exist; you'll use them constantly.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · CMD</div>

<h1>CMD — what to do when the box opens</h1>

<div class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-play-circle-fill style="color:var(--port-yellow)" /> the final instruction</div>
    <div style="font-size:28px; line-height:1.45">CMD is the note taped inside the box: <b>"when you start me, run this"</b></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card teal">
    <div class="hd"><ph-play-fill style="color:var(--port-teal)" /> runs at <code>docker run</code></div>
    <div style="font-size:26px; line-height:1.4">not during build — it fires <b>when a container starts</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrows-left-right-fill style="color:var(--port-dim)" /> CMD vs ENTRYPOINT</div>
    <div style="font-size:26px; line-height:1.4">CMD = default command · ENTRYPOINT = fixed command, hard to override</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill /> every other line <b>builds</b> the mold · CMD says how to <b>run</b> the box</span>
</div>

<!--
Last instruction for now: CMD. Every line before it builds the mold. CMD is different — it's the note taped inside the finished box that says, when you start me, run this. Crucially, CMD does not run during the build. It fires later, when you do docker run and a container actually starts. You'll also see ENTRYPOINT, its close cousin: the quick rule of thumb is that CMD sets a default command you can easily override, while ENTRYPOINT sets a fixed command that's meant to always run. So: every other line builds the mold; CMD says how to run the box.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You change <span class="port-yellow">one line of app code</span><br>and rebuild. Which pallets get redone?</div>

<!--
Quick prediction before the big stop. You've built this image once. Now you change a single line in your app code — not your dependencies, just your own code — and you rebuild. Which pallets does Docker redo? All of them from scratch? Or just some? Picture your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the build</div>

<h1>Build — the crew follows the manifest</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-dim">$</span> docker build -t <span class="port-good">myapp</span> .</div>
    <div v-click><span class="port-teal">[1/5]</span> FROM node:20-slim <span class="port-dim">→ layer</span></div>
    <div v-click><span class="port-teal">[2/5]</span> COPY package.json . <span class="port-dim">→ layer</span></div>
    <div v-click><span class="port-teal">[3/5]</span> RUN npm install <span class="port-dim">→ layer</span></div>
    <div v-click><span class="port-teal">[4/5]</span> COPY . . <span class="port-dim">→ layer</span></div>
    <div v-click><span class="port-good">✓ built myapp — one mold, six pallets</span></div>
  </div>
</div>

<!--
Stop three: the build. You run docker build, dash t to name it myapp, and a dot — that dot means build using the manifest in this folder. Now watch the crew work. Step one: FROM, lay the base, that's a layer. Step two: COPY the parts list, a layer. Step three: RUN npm install, a layer. Step four: COPY your code, a layer. And it's done — one mold called myapp, built from six pallets. The crew did exactly what the manifest said, top to bottom. Notice each step announces a layer — that's not decoration, it's the cache being built.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the cache <span class="port-dim">— locked</span></div>

<h1>The cache: rebuilds reuse pallets</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card teal" style="max-width:880px">
    <div class="hd"><ph-lightning-fill style="color:var(--port-teal)" /> callback: DK05</div>
    <div style="font-size:28px; line-height:1.4">on a rebuild, Docker reuses <b>every cached pallet up to the first changed line</b></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-7">
  <div v-click class="port-card good">
    <div class="hd"><ph-check-circle-fill class="port-good" /> change the last COPY</div>
    <div style="font-size:26px; line-height:1.4">FROM, deps all <b>cached</b> — only your code re-stacks · seconds</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> change an early line</div>
    <div style="font-size:26px; line-height:1.4"><b>every line after it</b> re-runs — including npm install · slow</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: a changed line <b>invalidates everything below it</b></span>
</div>

<!--
Stop four, the first locked one — and it's a direct callback to last video. When you rebuild, Docker doesn't redo the whole stack. It reuses every cached pallet up to the first line that changed. So the answer to the prediction: change only your last COPY — your app code — and FROM and the dependencies come straight from cache. Only your code re-stacks. The build takes seconds. But change an early line, and every line after it has to re-run, including that slow npm install. That unlocks stop four: a changed line invalidates everything below it. The cache survives only as far down as your first change.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · order</div>

<h1>The one trick: stable lines first</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> the slow order</div>
    <div class="port-mono" style="font-size:21px; line-height:1.7">
      <div>COPY . .</div>
      <div>RUN npm install</div>
    </div>
    <div style="font-size:23px; line-height:1.35; margin-top:8px">code changes every commit → <b>npm install re-runs every build</b></div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> the fast order</div>
    <div class="port-mono" style="font-size:21px; line-height:1.7">
      <div>COPY package.json .</div>
      <div>RUN npm install</div>
      <div>COPY . .</div>
    </div>
    <div style="font-size:23px; line-height:1.35; margin-top:8px">deps cached until <b>package.json</b> changes → code edits are instant</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-lightbulb-fill /> rule: copy the <b>parts list</b> and install <b>before</b> copying all your code</span>
</div>

<!--
And here's the one trick that follows from it — the single most useful habit in this whole video. The slow order: COPY everything, then RUN npm install. Because your code changes on every commit, that early COPY changes every build, which busts the cache, which forces npm install to re-run every single time. Now the fast order: first COPY just package dot json — your parts list — then RUN npm install, and only then COPY the rest of your code. Your dependencies stay cached until package dot json itself changes, so day-to-day code edits rebuild instantly. The rule: copy the parts list and install before copying all your code. Memorize that one.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">You add a harmless line<br>that "doesn't really do anything." <span class="port-yellow">Free?</span></div>

<!--
Here's the prediction for the locked myth, stop five. You add a line to your Dockerfile that feels harmless — it doesn't install anything big, doesn't really do much. Is that line free? No cost, no downside? Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"Every line is free"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"Adding a line to my Dockerfile is harmless — it's just one more step."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Every COPY/RUN <b>stacks a pallet</b> — bigger image, and a new cache boundary.</div>
    <div class="el-body">Put it <span class="port-yellow">early</span> and it can invalidate the cache for <b>every line below it</b>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: lines aren't free — each is a pallet <b>and</b> a cache boundary</span>
</div>

<!--
The myth: adding a line to my Dockerfile is harmless, it's just one more step. The reality: not free at all. Every COPY and RUN stacks another pallet — that's more bytes in your image and another cache boundary. And worse, if you put that line early, it can invalidate the cache for every line below it, turning fast rebuilds slow. So a single carelessly placed line can cost you minutes on every build. That unlocks stop five: lines aren't free — each one is a pallet and a cache boundary. Write your manifest with that in mind.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Manifest Lines <span class="port-yellow">→</span> Dockerfile Instructions</div>

<div class="port-sub mt-4">the handful you'll use 90% of the time</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-yellow)" /> <b>FROM</b> → start from a base pallet (image)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-copy-fill style="color:var(--port-teal)" /> <b>COPY</b> → bring files into the image</div></div>
  <div v-click class="port-card"><div class="hd"><ph-terminal-fill style="color:var(--port-teal)" /> <b>RUN</b> → run a command at build time</div></div>
  <div v-click class="port-card"><div class="hd"><ph-folder-open-fill style="color:var(--port-dim)" /> <b>WORKDIR / ENV</b> → setup notes</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-play-circle-fill style="color:var(--port-yellow)" /> <b>CMD</b> → what runs when the box starts</div></div>
  <div v-click class="port-card warm"><div class="hd"><ph-lightning-fill style="color:var(--port-rust)" /> <b>order</b> → stable lines first, code last</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — this is 90% of every Dockerfile you'll ever write</div>

<!--
Your decoder ring for the manifest. FROM starts you from a base pallet. COPY brings files into the image. RUN runs a command at build time. WORKDIR and ENV are setup notes. CMD is what runs when the box starts. And the golden rule across all of them: stable lines first, your code last, so the cache survives. Pause and screenshot this one — honestly, this is ninety percent of every Dockerfile you will ever write. The rest is just variations on these six.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Build a real image, live</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:21px; line-height:1.65">
    <div><span class="port-dim">$</span> docker build -t <span class="port-good">myapp</span> .</div>
    <div v-click><span class="port-teal">[+] Building 18.2s</span></div>
    <div v-click><span class="port-good">✓ [2/5] COPY package.json .</span> <span class="port-dim">0.1s</span></div>
    <div v-click><span class="port-good">✓ [3/5] RUN npm install</span> <span class="port-dim">14.0s</span></div>
    <div v-click class="mt-2"><span class="port-dim">$</span> <span class="port-yellow"># edit one line of server.js, rebuild…</span></div>
    <div v-click><span class="port-good">✓ [3/5] RUN npm install</span> <span class="port-teal">CACHED</span> <span class="port-dim">0.0s</span></div>
    <div v-click><span class="port-good">✓ rebuilt in 0.9s — deps came from cache</span></div>
  </div>
</div>

<!--
Let's build for real. docker build, dash t myapp, dot. First build: eighteen seconds — and look, RUN npm install took fourteen of them. That's the expensive pallet. Now I change one line in server dot js and rebuild. Watch the npm install step: it says CACHED, zero seconds. Because nothing above my code changed, Docker reused that whole dependency pallet. The rebuild finishes in under a second. That's the cache and good ordering, working together, live. Eighteen seconds down to under one.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:880px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-file-text-fill class="i-ok" /> a Dockerfile is a <b>repeatable recipe</b> — same build, any machine</li>
    <li><ph-stack-fill class="i-ok" /> each instruction became <b>one cached pallet</b></li>
    <li><ph-lightning-fill class="i-ok" /> good order turned an <b>18s build into a 0.9s rebuild</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">the manifest isn't code — it's the <b style="color:var(--port-ink)">blueprint your whole team shares</b></div>

<!--
What did that prove? Three things. A Dockerfile is a repeatable recipe — the same build, on any machine, for anyone on your team. Each instruction became exactly one cached pallet. And good ordering turned an eighteen-second build into a nine-tenths-of-a-second rebuild. That's the payoff of everything today. The manifest isn't code you babysit — it's the blueprint your whole team shares, checked into the repo right next to the app.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-clipboard-text-fill /></div><div class="l"><b>the manifest</b>Dockerfile</div></div>
  <div class="port-arrow"></div>
  <div class="port-actor teal"><div class="e"><ph-snowflake-fill /></div><div class="l"><b>the mold</b>image</div></div>
</div>

<div class="port-display mt-12">The manifest builds the mold —<br><span class="port-yellow">one line at a time.</span></div>

<!--
So here's the whole video in one line. A Dockerfile is the packing manifest, and the crew follows it top to bottom to build the mold — one line, one pallet, every time. Write it once, order it well, and you get a fast, repeatable, shareable build that works the same everywhere. The manifest builds the mold, one line at a time.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 6 · The Dockerfile — Explained With a Packing Manifest</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">You built the mold on your laptop. How does it get to a <span class="port-yellow">server across the world?</span></div>
  <div class="port-sub mt-2">Drop your guess — next video is the full port workflow: build, run, ship.</div>
</div>

<div v-click class="port-sub mt-8">next video: Build, Run, Ship — Explained With the Port Workflow</div>

<!--
Challenge before you go: you've built the mold right here on your laptop. But how does that exact image get to a server on the other side of the world, and start running there? Drop your guess in the comments. Next video we follow the full dock workflow end to end — build the mold, run a box from it, and ship it across the ocean. That's Build, Run, Ship, explained with the port workflow. See you on the dock.
-->
