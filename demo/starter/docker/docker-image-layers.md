---
theme: default
title: "Image Layers — Explained With Stacked Pallets"
info: |
  ## Image Layers — Explained With Stacked Pallets
  Video 5 of Docker Explained series.
  An image isn't one solid blob — it's a stack of sealed, read-only pallets (layers).
  Pallets are shared between images and reused on rebuild, which is the whole trick
  behind Docker's speed and small disk footprint.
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
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> pull two images, back to back</div>
  <div class="port-mono" style="font-size:24px; line-height:1.7">
    <div><span class="port-dim">$</span> docker pull <span class="port-good">node:20</span> <span class="port-dim">→</span> 380&nbsp;MB &nbsp;<span class="port-rust">…45 seconds</span></div>
    <div><span class="port-dim">$</span> docker pull <span class="port-good">node:20-slim</span> <span class="port-dim">→</span> 240&nbsp;MB &nbsp;<span class="port-teal">…2 seconds</span></div>
    <div><span class="port-dim"># second one is 240MB — how did it land in 2 seconds?</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-8">An image isn't a <span class="port-yellow">blob</span>.<br>It's a stack of <span class="port-yellow">pallets</span>.</div>

<div v-click class="port-sub mt-6">Image Layers — Explained With Stacked Pallets</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 5 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #3 — it's why your rebuilds can be 50× faster (or painfully slow).</div>

<!--
Watch this. We pull the node 20 image — 380 megabytes, takes about 45 seconds. Then we pull node 20 slim — 240 megabytes. And it lands in two seconds. Two seconds, for 240 megabytes. That should be impossible. The secret is that Docker already had most of the pieces. An image isn't one solid blob you download in one go — it's a stack of pallets, and Docker only fetches the pallets it's missing. That's image layers, explained with stacked pallets. Welcome to Docker Explained, Video 5. Stay for stop three — it's the reason your rebuilds can be fifty times faster, or painfully slow.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops at the loading bay</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the stack: an image is layers, not a blob</span>
  <span class="el-chip"><span class="el-badge">2</span> shared pallets: stored once, reused everywhere</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">3</span> the cache: why rebuilds are fast — or slow</span></div>
  <div v-click><span class="el-chip warm"><span class="el-badge">4</span> the myth: "layers are copies"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: stack → base, shared, writable</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: read the stack with docker history</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a mold built by stacking sealed pallets</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stop 3 is locked — it's the single biggest speed lever in Docker</div>

<!--
Six stops at the loading bay. One: the stack — an image is layers, not a blob. Two: shared pallets, stored once and reused everywhere. Stop three is locked — the cache, the reason rebuilds are fast, or painfully slow. Then the myth that layers are copies, a cheat sheet, and a bonus where we read a real image's stack line by line. One analogy the whole way: a mold built by stacking sealed pallets.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-snowflake-fill /> an image is a frozen, read-only mold</span>
</div>

<div v-click class="port-display mt-10">But a frozen 900&nbsp;MB mold<br>had to be <span class="port-yellow">built</span> somehow…</div>

<!--
Last video we settled what an image is: a frozen, read-only mold. You stamp boxes from it, you never change it. But that leaves the question I ended on. If the mold is frozen and read-only — sometimes hundreds of megabytes — how was it built in the first place? You can't carve something that big in one piece. So let's pry the mold open and look inside.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the stack</div>

<h1>Pry the mold open</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div class="flex justify-center">
  <div v-click class="flex flex-col-reverse gap-2" style="width:300px">
    <div class="port-layer base"><span>base OS · Linux</span></div>
    <div v-click class="port-layer"><span>runtime · Node 20</span></div>
    <div v-click class="port-layer"><span>your dependencies</span></div>
    <div v-click class="port-layer top"><span>your app code</span></div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> it's not one block</div>
    <div style="font-size:28px; line-height:1.4">an image is a <b>stack of sealed pallets</b>, bottom to top</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-cards-fill style="color:var(--port-dim)" /> the real word: a layer</div>
    <div style="font-size:28px; line-height:1.4">each pallet is one <b>read-only layer</b> — frozen, never edited</div>
  </div>
</div>

</div>

<!--
Pry the mold open and you find it was never one solid block. It's a stack of sealed pallets. At the bottom, a base — a minimal Linux. On top of that, a runtime, say Node 20. Then a pallet for your dependencies. And at the very top, a thin pallet with your own app code. Each of those pallets is what Docker calls a layer — and every layer is read-only. Once a pallet is sealed and set on the stack, it is frozen. It never gets edited. That's the first key idea: an image is a stack of read-only layers.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the stack</div>

<h1>Bottom pallet, top pallet</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card">
    <div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-teal)" /> the base layer</div>
    <div style="font-size:27px; line-height:1.4">the bottom pallet — a <b>shared starting point</b> like <code>ubuntu</code> or <code>node</code></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-arrow-fat-up-fill style="color:var(--port-rust)" /> the top layers</div>
    <div style="font-size:27px; line-height:1.4">the pallets <b>you add</b> — your libraries, your code, stacked last</div>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip"><ph-ruler-fill /> image size = the <b>total height</b> of the whole stack</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip teal"><ph-lightbulb-fill /> thin top pallets · heavy shared base at the bottom</span>
</div>

<!--
Two ends of the stack matter most. The bottom pallet is the base layer — a shared starting point, like the ubuntu or node base image that thousands of other images also begin from. The top pallets are the ones you add: your libraries, your application code, stacked on last. Add up every pallet's height and you get the image's size. And notice the shape that tends to win: a heavy, shared base at the bottom, and thin little pallets of your own stuff on top. Hold onto that — it's about to pay off.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">Two images share the same <span class="port-yellow">node base</span>.<br>How much disk do the two use together?</div>

<!--
Quick prediction. You have two different images on your machine — say your web app and your worker — and both were built from the same node base. The base alone is 300 megabytes. So between the two images, how much disk do they actually use together? Six hundred megabytes? Picture your answer before we reveal it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · shared pallets</div>

<h1>Stored once, reused everywhere</h1>

<div v-click class="port-flow mt-8 gap-10">
  <div class="flex flex-col-reverse gap-2" style="width:230px">
    <div class="port-layer base"><span>node base</span></div>
    <div class="port-layer top"><span>web app</span></div>
  </div>
  <div class="flex flex-col-reverse gap-2" style="width:230px">
    <div class="port-layer base"><span>node base</span></div>
    <div class="port-layer top"><span>worker</span></div>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> the shared base pallet is stored <b>exactly once</b> on disk</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-arrows-in-fill /> two images, one copy of the base — <b>not 2× the disk</b></span>
</div>

<!--
Here's the reveal. Both images list the same node base pallet at the bottom. Docker is not naive about this — it does not store that base twice. Each layer has a unique fingerprint, and if two images reference the same pallet, it lives on disk exactly once. Both images just point at it. So two images sharing a 300-megabyte base don't cost 600 megabytes — they cost 300, plus whatever thin pallets each one adds on top. Shared pallets are stored once and reused everywhere. That's the same reason that second pull earlier was instant: Docker already had the shared pallets.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the cache <span class="port-dim">— locked</span></div>

<h1>Why rebuilds are fast — or slow</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card teal" style="max-width:860px">
    <div class="hd"><ph-lightning-fill style="color:var(--port-teal)" /> the build cache</div>
    <div style="font-size:28px; line-height:1.4">rebuild an image and Docker <b>reuses every pallet that didn't change</b></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-7">
  <div v-click class="port-card good">
    <div class="hd"><ph-arrow-fat-up-fill class="port-good" /> change the top pallet</div>
    <div style="font-size:26px; line-height:1.4">only re-stack <b>that one</b> — base + deps reused · seconds</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-rust)" /> change a bottom pallet</div>
    <div style="font-size:26px; line-height:1.4"><b>everything above it</b> must re-stack too · slow</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">3</span> unlocked: cache only reuses pallets <b>up to the first change</b></span>
</div>

<!--
Stop three, the locked one — and the single biggest speed lever in Docker. When you rebuild an image, Docker doesn't redo the whole stack. It reuses every pallet that didn't change — that's the build cache. So if you change only your app code, the top pallet, Docker re-stacks just that one. The base and your dependencies are pulled straight from cache, and the build finishes in seconds. But change a bottom pallet — say you tweak the base or reinstall dependencies — and every pallet above it has to be re-stacked too, because each one sits on the one below. That unlocks stop three: the cache reuses pallets only up to the first change. Which is exactly why, two videos from now, the order of lines in your Dockerfile will matter so much.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the cache</div>

<h1>So where do a container's changes go?</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div class="flex justify-center">
  <div class="flex flex-col-reverse gap-2" style="width:300px">
    <div class="port-layer base"><span>read-only pallets (the image)</span></div>
    <div class="port-layer ro"><span>read-only</span></div>
    <div v-click class="port-layer sheet"><span>thin writable sheet</span></div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-pencil-simple-fill style="color:var(--port-yellow)" /> the writable layer</div>
    <div style="font-size:27px; line-height:1.4">running a container adds <b>one thin sheet on top</b> of the read-only stack</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrows-down-up-fill style="color:var(--port-dim)" /> copy-on-write</div>
    <div style="font-size:27px; line-height:1.4">every scribble — last video's edits — lands <b>only on that sheet</b></div>
  </div>
</div>

</div>

<!--
This also finally explains last video's scribbles. The image's pallets are all read-only — so where do a running container's changes actually go? When you start a container, Docker lays one thin writable sheet on top of the read-only stack. Every change you make — every scribble from last video — lands on that sheet, never on the frozen pallets below. That mechanism has a name: copy-on-write. And because the sheet belongs to that one container, throw the container away and the sheet goes with it. The pallets underneath never moved.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #4</div>

<div v-click class="port-display mt-8">You run <span class="port-yellow">10 containers</span> from one image.<br>How much disk for the 10 copies?</div>

<!--
Here's the prediction for the myth. You take one image — say it's 300 megabytes — and you run ten containers from it. Ten running copies. How much disk do those ten copies cost? Three gigabytes? Hold your number.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"Layers are copies"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"10 containers from a 300MB image = 3GB of copies on disk."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">All 10 <b>share the same read-only pallets</b> — stored <span class="port-yellow">once</span>.</div>
    <div class="el-body">Each adds only its <b>own thin writable sheet</b> — kilobytes, not gigabytes.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: read-only layers are <b>shared</b>, never copied</span>
</div>

<!--
The myth: ten containers from a 300-megabyte image must be three gigabytes of copies. The reality: nowhere close. All ten containers share the exact same read-only pallets — stored once on disk. The only thing each container adds is its own thin writable sheet, and those are typically kilobytes, not gigabytes. So ten containers cost roughly 300 megabytes plus ten tiny sheets — not three gigs. That unlocks stop four: read-only layers are shared, never copied. It's the whole reason you can run dozens of containers on a laptop without filling the disk.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Pallet Stack <span class="port-yellow">→</span> Layer Cache</div>

<div class="port-sub mt-4">the model behind every fast pull and rebuild</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> <b>the stack</b> → an image = read-only layers</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-teal)" /> <b>bottom pallet</b> → base layer · shared, stored once</div></div>
  <div v-click class="port-card"><div class="hd"><ph-lightning-fill style="color:var(--port-teal)" /> <b>cache</b> → rebuild reuses pallets up to the first change</div></div>
  <div v-click class="port-card warm"><div class="hd"><ph-pencil-simple-fill style="color:var(--port-rust)" /> <b>thin sheet on top</b> → the container's writable layer</div></div>
</div>

<div v-click class="port-sub mt-6">pause and screenshot — this is the model behind Docker's speed</div>

<!--
Your decoder ring for layers. The stack: an image is read-only layers, bottom to top. The bottom pallet is the base layer — shared, and stored only once. The cache: a rebuild reuses every pallet up to the first thing you changed. And the thin sheet on top is the container's writable layer, where all its scribbles live. Pause and screenshot this — this single model is what's behind every fast pull and every fast rebuild in Docker.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Read the stack, line by line</h1>

<div class="el-card deep mt-6" style="max-width:880px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-dim">$</span> docker <span class="port-yellow">history</span> <span class="port-good">node:20-slim</span></div>
    <div v-click class="mt-2"><span class="port-dim">SIZE   CREATED BY</span></div>
    <div v-click><span class="port-teal">3.5kB</span>  COPY . . <span class="port-dim"># your app — the top pallet</span></div>
    <div v-click><span class="port-teal">62MB</span>   RUN npm install <span class="port-dim"># dependencies pallet</span></div>
    <div v-click><span class="port-teal">170MB</span>  /bin/sh -c #(nop) … node <span class="port-dim"># base pallets</span></div>
    <div v-click><span class="port-good">✓ every line is one pallet — top is yours, bottom is shared</span></div>
  </div>
</div>

<!--
Let's actually see a stack. docker history, then an image name — node 20 slim. Docker prints the pallets, newest on top. Look at the sizes. Your app copy is three and a half kilobytes — a tiny top pallet. The npm install layer is 62 megabytes of dependencies. And down at the bottom, the big base pallets — 170 megabytes of Node and Linux that you didn't build and that dozens of other images share. Every single line is one pallet: the top is yours, the bottom is shared. That's the whole image, laid open.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:860px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-stack-fill class="i-ok" /> an image is a <b>visible stack of layers</b> — you can list them</li>
    <li><ph-arrows-in-fill class="i-ok" /> the heavy bottom pallets are <b>shared</b> across many images</li>
    <li><ph-lightning-fill class="i-ok" /> only your <b>thin top pallets</b> ever need rebuilding</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">put the stuff that rarely changes <b style="color:var(--port-ink)">at the bottom</b> — and your cache stays warm</div>

<!--
What did that prove? Three things. An image is a visible stack of layers — you can literally list them with one command. The heavy bottom pallets are shared across many images, so they cost you almost nothing. And only your thin top pallets ever need rebuilding. Which points straight at the one habit that makes builds fast: put the stuff that rarely changes at the bottom of your stack, and your cache stays warm. We'll turn that habit into real Dockerfile lines very soon.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="flex flex-col-reverse gap-1" style="width:200px">
    <div class="port-layer base" style="padding:8px 14px;font-size:18px"><span>base</span></div>
    <div class="port-layer" style="padding:8px 14px;font-size:18px"><span>deps</span></div>
    <div class="port-layer top" style="padding:8px 14px;font-size:18px"><span>code</span></div>
  </div>
  <div class="port-arrow"></div>
  <div class="port-actor teal"><div class="e"><ph-snowflake-fill /></div><div class="l"><b>one frozen mold</b>= a stack of pallets</div></div>
</div>

<div class="port-display mt-12">An image is layers.<br>Shared below, <span class="port-yellow">yours on top.</span></div>

<!--
So here's the whole video in one line. An image isn't a blob — it's a stack of read-only layers. The heavy ones at the bottom are shared and stored once; the thin ones on top are yours. That's why pulls are fast, why rebuilds can be instant, and why ten containers barely dent your disk. Shared below, yours on top.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 5 · Image Layers — Explained With Stacked Pallets</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">Who decides <span class="port-yellow">which pallets</span> get stacked, and in what order?</div>
  <div class="port-sub mt-2">Drop your guess — there's a single plain-text file that controls all of it.</div>
</div>

<div v-click class="port-sub mt-8">next video: The Dockerfile — Explained With a Packing Manifest</div>

<!--
Challenge before you go: we kept saying pallets get stacked bottom to top — but who decides which pallets, and in what order? Here's the spoiler: it's one short, plain-text file. Drop your guess in the comments. Next video we read that file line by line — every line stacks one more pallet onto the mold. That's the Dockerfile, explained with a packing manifest. See you on the dock.
-->
