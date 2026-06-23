---
theme: default
title: "Images vs Containers — Explained With a Mold and the Boxes It Stamps"
info: |
  ## Images vs Containers — Explained With a Mold and the Boxes It Stamps
  Video 4 of Docker Explained series.
  The image is the frozen mold. The container is the box stamped from it. Scribble on a
  box and the mold never knows — confusing the two is the #1 beginner trap.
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

<div class="el-card deep mx-auto" style="max-width:820px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> same image, run three times</div>
  <div class="port-mono" style="font-size:25px; line-height:1.9">
    <div><span class="type-line" style="--n:26;--d:0.2s"><span class="port-dim">$</span> docker run <span class="port-good">myapp</span> <span class="port-dim">→</span> box A</span></div>
    <div><span class="type-line" style="--n:26;--d:1.4s"><span class="port-dim">$</span> docker run <span class="port-good">myapp</span> <span class="port-dim">→</span> box B</span></div>
    <div><span class="type-line" style="--n:26;--d:2.6s"><span class="port-dim">$</span> docker run <span class="port-good">myapp</span> <span class="port-dim">→</span> box C</span></div>
    <div><span class="type-line caret port-teal" style="--n:44;--d:3.8s">edit a file in box A — B and C don't change.</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-6">One <span class="port-yellow">mold</span>.<br>Three stamped <span class="port-yellow">boxes</span>.</div>

<div v-click class="port-sub mt-6">Images vs Containers — Explained With a Mold and the Boxes It Stamps</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 4 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stick around for stop #4 — confusing these two is the single most common beginner mistake.</div>

<!--
Run the same image three times and you get three separate containers — call them box A, B, and C. Now edit a file inside box A. Boxes B and C don't change at all. How can three things made from the exact same source behave independently? Because one of them is a mold, and the other three are boxes stamped from it. That's images versus containers, explained with a mold and the boxes it stamps. Welcome to Docker Explained, Video 4. Stick around for stop four — confusing these two is the single most common mistake beginners make.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops at the stamping press</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the mold: what an image is</span>
  <span class="el-chip"><span class="el-badge">2</span> the stamped box: what a container is</span>
  <div v-click><span class="el-chip warm"><span class="el-badge">3</span> the myth: "editing a container edits the image"</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the real answer: the mold is frozen</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: mold & box → image & container</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: watch a file vanish, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a mold, and the boxes it stamps</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stop 4 is locked — it untangles the #1 beginner mix-up</div>

<!--
Six stops at the stamping press. First, the mold — what an image is. Second, the stamped box — what a container is. Then the myth: that editing a container edits the image. Stop four is locked — it's the real answer and it untangles the number one beginner mix-up. Then a cheat sheet, and a live bonus where we watch a file vanish. One analogy throughout: a mold, and the boxes it stamps.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-cube-fill /> a container is a running process — fenced off and capped</span>
</div>

<div v-click class="port-display mt-10">But where does the box<br><span class="port-yellow">come from</span> before it runs?</div>

<!--
Last time we cracked open the box: a container is just a running process, fenced off and capped. But we skipped a question. Before that box is running — before there's any process at all — where does the box itself come from? What is it stamped out of? That template is today's whole story.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the mold</div>

<h1>First, the mold</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-stamp-fill /></div><div class="l"><b>the mold</b>a master template, frozen</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> the real word: an image</div>
    <div style="font-size:28px; line-height:1.4">a <b>frozen, read-only blueprint</b> sitting in storage</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-moon-stars-fill style="color:var(--port-dim)" /> it isn't running</div>
    <div style="font-size:28px; line-height:1.4">an image does <b>nothing</b> on its own — it's a recipe on a shelf</div>
  </div>
</div>

</div>

<!--
Stop one: the mold. In a factory, a mold is the master template — it's carved once, it's frozen, and you never change it during production. In Docker, that mold is called an image. An image is a frozen, read-only blueprint that just sits in storage. And here's the part beginners miss: an image is not running. It does nothing on its own. It's a recipe sitting on a shelf, waiting to be used.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamped box</div>

<h1>Then the stamped box</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex flex-col items-center gap-2">
  <div class="stamp-press" style="width:128px;height:66px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:rgba(242,184,7,0.12);border:2px solid var(--port-yellow);color:var(--port-yellow);font-size:34px"><ph-stamp-fill /></div>
  <span class="el-chip hot"><ph-arrow-fat-down-fill /> docker run</span>
  <div class="stamp-eject port-container teal"><div class="id">stamped · alive</div><div class="ttl">a box</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> the real word: a container</div>
    <div style="font-size:28px; line-height:1.4">a <b>running instance</b> stamped from the mold — alive, doing work</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrows-left-right-fill style="color:var(--port-dim)" /> the difference, in one line</div>
    <div style="font-size:28px; line-height:1.4">image = the mold <span class="port-dim">(static)</span> · container = the box <span class="port-dim">(running)</span></div>
  </div>
</div>

</div>

<!--
Stop two: the stamped box. When you type docker run, Docker presses the mold and stamps out a box. That box is a container — a running instance made from the image, alive and doing actual work. So here's the whole distinction in one line: the image is the mold, static and frozen; the container is the box, running and alive. Same source, totally different states.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamped box</div>

<h1>One mold, many boxes</h1>

<div v-click class="flex justify-center mt-8">
<div style="position:relative;width:1280px;height:420px">
<svg viewBox="0 0 1280 420" style="position:absolute;inset:0;width:100%;height:100%">
<defs><marker id="dk4ah" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#f2b807"/></marker></defs>
<path class="flow-edge" d="M280 210 C600 210 680 88 960 88" fill="none" stroke="#f2b807" stroke-width="3" opacity="0.5" marker-end="url(#dk4ah)"/>
<path class="flow-edge" d="M280 210 L960 210" fill="none" stroke="#f2b807" stroke-width="3" opacity="0.5" marker-end="url(#dk4ah)"/>
<path class="flow-edge" d="M280 210 C600 210 680 332 960 332" fill="none" stroke="#f2b807" stroke-width="3" opacity="0.5" marker-end="url(#dk4ah)"/>
<rect x="70" y="150" width="210" height="120" rx="16" fill="rgba(242,184,7,0.12)" stroke="#f2b807" stroke-width="3"/>
<text x="175" y="205" text-anchor="middle" fill="#f2b807" font-size="8" font-weight="700">THE MOLD</text>
<text x="175" y="224" text-anchor="middle" fill="#c7cdd4" font-size="6.5">one image · frozen</text>
<rect x="960" y="36" width="240" height="104" rx="14" fill="rgba(74,134,216,0.14)" stroke="#4a86d8" stroke-width="2.5"/>
<text x="1080" y="82" text-anchor="middle" fill="#eef3f7" font-size="9" font-weight="700">box A</text>
<text x="1080" y="112" text-anchor="middle" fill="#8a97a6" font-size="6.5">container · alive</text>
<rect x="960" y="158" width="240" height="104" rx="14" fill="rgba(215,89,63,0.14)" stroke="#d7593f" stroke-width="2.5"/>
<text x="1080" y="204" text-anchor="middle" fill="#eef3f7" font-size="9" font-weight="700">box B</text>
<text x="1080" y="234" text-anchor="middle" fill="#8a97a6" font-size="6.5">container · alive</text>
<rect x="960" y="280" width="240" height="104" rx="14" fill="rgba(47,179,163,0.14)" stroke="#2fb3a3" stroke-width="2.5"/>
<text x="1080" y="326" text-anchor="middle" fill="#eef3f7" font-size="9" font-weight="700">box C</text>
<text x="1080" y="356" text-anchor="middle" fill="#8a97a6" font-size="6.5">container · alive</text>
</svg>
<div class="flow-packet" style="offset-path:path('M280 210 C600 210 680 88 960 88');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s"></div>
<div class="flow-packet" style="offset-path:path('M280 210 C600 210 680 88 960 88');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s;--flow-delay:1.1s"></div>
<div class="flow-packet" style="offset-path:path('M280 210 L960 210');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s;--flow-delay:0.4s"></div>
<div class="flow-packet" style="offset-path:path('M280 210 L960 210');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s;--flow-delay:1.5s"></div>
<div class="flow-packet" style="offset-path:path('M280 210 C600 210 680 332 960 332');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s;--flow-delay:0.8s"></div>
<div class="flow-packet" style="offset-path:path('M280 210 C600 210 680 332 960 332');background:#f2b807;box-shadow:0 0 12px rgba(242,184,7,0.7);--flow-dur:2.2s;--flow-delay:1.9s"></div>
</div>
</div>

<div v-click class="mt-10 flex justify-center">
  <span class="el-chip"><ph-copy-fill /> each box is <b>independent and alive</b> — its own processes, its own scribbles</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> one image can stamp out <b>hundreds</b> of containers</span>
</div>

<!--
And one mold can stamp many boxes. From a single image, you can run box A, box B, box C — as many containers as you want, all from the same blueprint. Each box is independent and alive: its own processes, its own scribbles, its own little life. This is exactly how a website handles a traffic spike — it stamps out hundreds of identical containers from one image. One mold, hundreds of boxes.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You edit a file in <span class="port-yellow">box A</span>.<br>What happens to box B… and the mold?</div>

<!--
Quick prediction. You go into box A — one running container — and you edit a file inside it. What happens to box B, which came from the same image? And what happens to the mold, the image itself? Picture your answer before we reveal it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamped box</div>

<h1>Scribble on a box…</h1>

<div class="flex justify-center mt-6">
<div style="position:relative;width:760px;height:140px">
<svg viewBox="0 0 760 140" style="position:absolute;inset:0;width:100%;height:100%">
<rect x="30" y="22" width="210" height="96" rx="12" fill="rgba(215,89,63,0.12)" stroke="#d7593f" stroke-width="2.5"/>
<text x="135" y="48" text-anchor="middle" fill="#eef3f7" font-size="8" font-weight="700">box A</text>
<path class="draw-on" style="--len:260;--d:0.4s" d="M58 86 q18 -22 36 0 t36 0 t36 0 t34 0" fill="none" stroke="#d7593f" stroke-width="3" stroke-linecap="round"/>
<rect x="275" y="22" width="210" height="96" rx="12" fill="rgba(47,179,163,0.10)" stroke="#2fb3a3" stroke-width="2.5"/>
<text x="380" y="48" text-anchor="middle" fill="#eef3f7" font-size="8" font-weight="700">box B</text>
<text x="380" y="92" text-anchor="middle" fill="#8a97a6" font-size="6">untouched</text>
<rect x="520" y="22" width="210" height="96" rx="12" fill="rgba(74,134,216,0.10)" stroke="#4a86d8" stroke-width="2.5"/>
<text x="625" y="48" text-anchor="middle" fill="#eef3f7" font-size="8" font-weight="700">box C</text>
<text x="625" y="92" text-anchor="middle" fill="#8a97a6" font-size="6">untouched</text>
</svg>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card" style="max-width:840px">
    <div class="hd"><ph-pencil-simple-fill style="color:var(--port-teal)" /> change a file inside a running container</div>
    <div style="font-size:29px; line-height:1.45">that's a <b>scribble on that one box</b> — and nowhere else</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-stack-fill /> the real word: the <b>writable layer</b> — changes live <b>only in that container</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-info-fill /> box B is untouched · <b>the mold never even knows</b></span>
</div>

<!--
Here's the answer. When you change a file inside a running container, that's a scribble on that one box — and nowhere else. Docker gives each container a thin writable layer on top of the frozen mold, and every change you make lands there. So those changes live only in that one container. Box B is completely untouched. And the mold — the image — never even knows it happened.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamped box</div>

<h1>…then throw the box away</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card warm">
    <div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> docker rm</div>
    <div style="font-size:28px; line-height:1.4">scrap the box — and its scribbles go <b>in the bin with it</b></div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-stamp-fill style="color:var(--port-teal)" /> stamp a fresh one</div>
    <div style="font-size:28px; line-height:1.4">identical to the mold again — <b>the scribbles are gone</b></div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><span class="el-badge ghost">!</span> last video's question, answered: a container's own files <b>vanish when it's removed</b></span>
</div>

<!--
And what if you throw the box away? When you run docker rm, you scrap that container — and its scribbles go in the bin right along with it. Stamp a fresh box from the same mold and it comes out identical to the blueprint again, with none of those edits. Which finally answers the question I left you with last video: a container's own files vanish the moment it's removed. By default, your changes are throwaway.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the stamped box</div>

<h1>The mold never changes</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card hot" style="max-width:840px">
    <div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> read-only, always</div>
    <div style="font-size:30px; line-height:1.45">no matter what you scribble in any box, the image stays <b>frozen and untouched</b></div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip good"><ph-repeat-fill /> every fresh box starts <b>identical, every time</b> — that's reproducibility</span>
</div>

<!--
The flip side of all this is the mold's superpower: it never changes. No matter what you scribble inside any container, the image stays frozen and untouched, read-only, always. And that's not a limitation — it's the whole point. Because the mold never drifts, every fresh box starts out identical, every single time. That's reproducibility, and it's why a container that works on your laptop works exactly the same on the server.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #4</div>

<div v-click class="port-display mt-8">You installed a package<br>in a container. Is it in the <span class="port-yellow">image</span> now?</div>

<!--
Here's the locked stop, number four. You shelled into a running container and installed a package — say, a tool you needed. Is that package now part of your image? It feels like it should be; you did change the container, after all. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"Editing a container edits the image"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"I installed a package inside my container — so my image has it now."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">The mold is <b>frozen</b>. Your change lives in that <span class="port-yellow">one box's writable layer</span> and <b>vanishes on docker rm</b>.</div>
    <div class="el-body">To keep it, you must bake a <b>new mold</b> (commit / rebuild) — or mount a <b>volume</b> for data.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: the mold is frozen — container changes are throwaway by default</span>
</div>

<!--
The myth: I installed a package inside my container, so my image has it now. The reality: it does not. The mold is frozen. Your change lives in that one box's writable layer, and it vanishes the moment you run docker rm. If you want that change to stick, you have two real options: bake a brand-new mold — that's committing or, much better, rebuilding the image — or, for data specifically, mount a volume, which we'll cover soon. That unlocks stop four: the mold is frozen, and container changes are throwaway by default.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Mold &amp; Box <span class="port-yellow">→</span> Image &amp; Container</div>

<div class="port-sub mt-4">the #1 distinction in all of Docker</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-stamp-fill style="color:var(--port-yellow)" /> <b>the mold</b> → the image · read-only, on disk</div></div>
  <div v-click class="port-card"><div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> <b>a stamped box</b> → a container · a running instance</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-teal)" /> <b>docker run</b> → stamp a fresh box from the mold</div></div>
  <div v-click class="port-card warm"><div class="hd"><ph-pencil-simple-fill style="color:var(--port-rust)" /> <b>scribbles on a box</b> → the writable layer · gone on rm</div></div>
</div>

<div v-click class="port-sub mt-6">pause and screenshot this — get this and Docker clicks</div>

<!--
Here's your decoder ring — and honestly, this is the single most important distinction in all of Docker. The mold is the image: read-only, sitting on disk. A stamped box is a container: a running instance. docker run stamps a fresh box from the mold. And scribbles on a box are the writable layer — gone the moment you remove the container. Pause and screenshot this one. Get this distinction, and Docker suddenly clicks.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Watch a file vanish, live</h1>

<div class="el-card deep mt-6" style="max-width:860px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:24px; line-height:1.7">
    <div><span class="port-dim">$</span> docker run -it <span class="port-good">ubuntu</span> bash</div>
    <div><span class="port-dim">root@box-A:/#</span> <span class="port-yellow">touch</span> hello.txt <span class="port-dim"># scribble</span></div>
    <div><span class="port-dim">root@box-A:/#</span> exit</div>
    <div v-click class="mt-2"><span class="port-dim">$</span> docker run -it <span class="port-good">ubuntu</span> bash <span class="port-dim"># fresh box from the same mold</span></div>
    <div v-click><span class="port-dim">root@box-B:/#</span> <span class="port-yellow">ls</span> hello.txt <span class="port-dim">→</span> <span class="port-rust">No such file</span></div>
    <div v-click><span class="port-dim"># the ubuntu image never changed</span></div>
    <div v-click><span class="port-good">✓ scribble lived in box A — box B came clean from the mold</span></div>
  </div>
</div>

<!--
Let's watch it happen. We run docker run with ubuntu and drop into a bash shell — that's box A. Inside, we create a file: touch hello dot txt. That's our scribble. We exit. Now we run a completely fresh box from the same ubuntu image — box B. We list hello dot txt — and it's gone. No such file. The ubuntu image never changed; box B was stamped clean from the frozen mold. The scribble only ever existed in box A.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:840px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-snowflake-fill class="i-ok" /> the image is a <b>frozen template</b> — it didn't budge</li>
    <li><ph-stamp-fill class="i-ok" /> every <code>run</code> gives you a <b>fresh box</b>, identical to the mold</li>
    <li><ph-pencil-simple-fill class="i-ok" /> a container's own changes are <b>throwaway by default</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">want changes to persist? bake a <b style="color:var(--port-ink)">new image</b>, or mount a <b style="color:var(--port-ink)">volume</b> <span class="port-dim">(coming up)</span></div>

<!--
What did that prove? Three things. The image is a frozen template — it didn't budge an inch. Every run gives you a fresh box, identical to the mold. And a container's own changes are throwaway by default. So what if you actually want changes to stick around? Two answers, and we'll cover both: bake them into a new image, or, for data, mount a volume. Hold that thought — volumes are coming up in this series.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-stamp-fill /></div><div class="l"><b>the mold</b>image</div></div>
<div style="position:relative;width:240px;height:60px">
<svg viewBox="0 0 240 60" style="position:absolute;inset:0;width:100%;height:100%">
<defs><marker id="dk4end" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#f2b807"/></marker></defs>
<path class="flow-edge" d="M14 30 L214 30" fill="none" stroke="#f2b807" stroke-width="3" opacity="0.55" marker-end="url(#dk4end)"/>
</svg>
<div class="flow-packet" style="offset-path:path('M14 30 L214 30');background:#f2b807;box-shadow:0 0 10px rgba(242,184,7,0.7);--flow-dur:1.6s"></div>
<div class="flow-packet" style="offset-path:path('M14 30 L214 30');background:#f2b807;box-shadow:0 0 10px rgba(242,184,7,0.7);--flow-dur:1.6s;--flow-delay:0.8s"></div>
</div>
  <div class="port-actor teal"><div class="e"><ph-cube-fill /></div><div class="l"><b>the box</b>container</div></div>
</div>

<div class="port-display mt-12">The image is the mold.<br>The container is <span class="port-yellow">the box.</span></div>

<!--
So here's the whole video in one line. The image is the mold — frozen, read-only, one of them. The container is the box — running, alive, and you can stamp out as many as you like. Confuse the two and Docker feels like chaos. Keep them straight, and everything else in this series falls into place.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 4 · Images vs Containers — Explained With a Mold and the Boxes It Stamps</div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">If the mold is frozen… how is a 900&nbsp;MB image <span class="port-yellow">built</span> in the first place?</div>
  <div class="port-sub mt-2">Drop your theory — the next video opens the mold up.</div>
</div>

<div v-click class="port-sub mt-8">next video: Image Layers — Explained With Stacked Pallets</div>

<!--
Challenge before you go: if the mold is frozen and read-only, how does a nine-hundred-megabyte image get built in the first place? What's actually inside it? Drop your theory in the comments. Next video we pry the mold open and discover it isn't one solid block at all — it's a stack of layers. That's Image Layers, explained with stacked pallets. See you on the dock.
-->
