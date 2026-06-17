---
theme: default
title: "Registries & Docker Hub — Explained With a Central Warehouse"
info: |
  ## Registries & Docker Hub — Explained With a Central Warehouse
  Video 8 of Docker Explained series.
  A registry is a giant shared warehouse that stores molds (images). Docker Hub is the big
  public one. Crates wear stencilled version labels (tags) so you grab the exact one you
  mean — and ":latest" is just the default label, not "newest".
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
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> you never built this</div>
  <div class="port-mono" style="font-size:25px; line-height:1.8">
    <div><span class="port-dim">$</span> docker run <span class="port-good">nginx</span></div>
    <div class="port-dim"># …2 seconds later</div>
    <div><span class="port-teal">✓ a production-grade web server is running</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">You didn't build it.<br>You <span class="port-yellow">ordered it</span> from a warehouse.</div>

<div v-click class="port-sub mt-6">Registries &amp; Docker Hub — Explained With a Central Warehouse</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 8 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #4 — the one word that silently breaks production builds: <code>latest</code>.</div>

<!--
You type docker run nginx, and two seconds later a full, production-grade web server is running on your machine. You didn't write a Dockerfile. You didn't build anything. So where did it come from? You ordered it — from a warehouse holding millions of pre-packed molds, shared by the entire planet. That warehouse is called a registry, and it's the missing piece behind every Docker command you've run so far. That's registries and Docker Hub, explained with a central warehouse. Welcome to Docker Explained, Video 8. And stay for stop four — the single word that silently breaks production builds: latest.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops at the warehouse</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the warehouse: what a registry is</span>
  <span class="el-chip"><span class="el-badge">2</span> Docker Hub: the public warehouse</span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> the crate label: an image's full name</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the <code>:latest</code> trap</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> trust: who packed this crate?</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: pull, tag &amp; push a crate, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a giant shared warehouse of molds, each crate labelled</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 4 and 5 are locked — they're the two ways beginners get burned</div>

<!--
Six stops at the warehouse. One: what a registry actually is. Two: Docker Hub, the big public warehouse everyone shares. Three: the crate label — how to read an image's full name. Stops four and five are locked, and they're the two ways beginners get burned: the latest trap, and the question of trust — who actually packed this crate? Then a cheat sheet and a live demo where we pull, tag, and push a crate ourselves. One analogy throughout: a giant shared warehouse of molds, each crate labelled.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-upload-simple-fill /> push &amp; pull move molds to and from a warehouse</span>
</div>

<div v-click class="port-display mt-10">But what <span class="port-yellow">is</span> that warehouse —<br>and how was <code>nginx</code> already in it?</div>

<!--
Last video we met push and pull — the commands that move molds to and from a warehouse. But we left two questions hanging. What exactly is that warehouse? And how did an image like nginx end up sitting in it, ready for anyone to pull, when none of us built it? Answer both and you understand how Docker images travel the world.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the warehouse</div>

<h1>First, the warehouse</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>the warehouse</b>stores molds for everyone</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> the real word: a registry</div>
    <div style="font-size:28px; line-height:1.4">a server whose only job is to <b>store and serve images</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrows-down-up-fill style="color:var(--port-dim)" /> callback: push &amp; pull</div>
    <div style="font-size:28px; line-height:1.4"><code>push</code> puts a mold in · <code>pull</code> takes a copy out</div>
  </div>
</div>

</div>

<!--
Stop one: the warehouse. A registry is a server whose entire job is to store and serve images — molds. That's it. It doesn't run anything; it's a shelf. You push a mold up to it, and anyone with access can pull a copy down. That's the push and pull from last video, now with a place to point at. So whenever you hear registry, just think warehouse for molds. Now — which warehouse does Docker use by default?
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · Docker Hub</div>

<h1>Docker Hub — the public warehouse</h1>

<div class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-yellow)" /> the default warehouse</div>
    <div style="font-size:28px; line-height:1.45">Docker Hub is the <b>big public registry</b> — millions of molds, shared by the whole planet</div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card">
    <div class="hd"><ph-magic-wand-fill style="color:var(--port-teal)" /> why nginx "just worked"</div>
    <div style="font-size:25px; line-height:1.4"><code>docker run nginx</code> quietly <b>pulled it from Docker Hub</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-cube-fill style="color:var(--port-dim)" /> it's the default</div>
    <div style="font-size:25px; line-height:1.4">if you don't name a registry, Docker <b>assumes Docker Hub</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> that's why an image you never built was ready in seconds</span>
</div>

<!--
Stop two: Docker Hub. Docker Hub is the big public registry — the default warehouse — holding millions of molds shared by the whole planet: databases, web servers, language runtimes, you name it. And this finally answers last video's cliffhanger. When you typed docker run nginx, Docker quietly pulled that image from Docker Hub. You didn't specify a warehouse, so Docker assumed the default — Docker Hub. That's the whole reason an image you never built was up and running in seconds. Someone packed that crate, shipped it to the warehouse, and you just ordered it down.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the round trip</div>

<h1>Push up, pull down</h1>

<div class="port-flow mt-12 gap-8">
  <div v-click class="port-actor teal"><div class="e"><ph-desktop-fill /></div><div class="l"><b>your machine</b>build the mold</div></div>
  <div v-click class="flex flex-col items-center gap-1">
    <div class="port-arrow"></div>
    <span style="font-size:17px;color:var(--port-yellow);font-family:'JetBrains Mono'">push ↑ &nbsp; pull ↓</span>
  </div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>the registry</b>Docker Hub</div></div>
  <div v-click class="flex flex-col items-center gap-1">
    <div class="port-arrow"></div>
    <span style="font-size:17px;color:var(--port-teal);font-family:'JetBrains Mono'">pull ↓</span>
  </div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-dim)"><ph-cloud-fill /></div><div class="l"><b>any server</b>run the mold</div></div>
</div>

<!--
Here's the round trip in one picture. You build a mold on your machine and push it up to the registry — Docker Hub. Now it's sitting on a shared shelf. Any server, anywhere, can pull that exact mold down and run it. That's how your laptop build reaches production: not by copying files around, but by going up to the warehouse and back down somewhere else. One shelf in the middle, and the whole world can reach it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the crate label</div>

<h1>Read an image's full name</h1>

<div class="el-card deep mt-6" style="max-width:920px">
  <div class="hd"><ph-tag-fill style="color:var(--port-yellow)" /> the name you usually skip past</div>
  <div class="port-mono mt-2" style="font-size:30px; line-height:1.7; text-align:center">
    <span v-click style="color:var(--port-dim)">docker.io/</span><span v-click style="color:var(--port-blue)">library/</span><span v-click style="color:var(--port-teal)">nginx</span><span v-click style="color:var(--port-yellow)">:1.27</span>
  </div>
  <div class="grid grid-cols-4 gap-2 mt-5" style="font-size:18px">
    <div v-click style="color:var(--port-dim)">registry<br>(which warehouse)</div>
    <div v-click style="color:var(--port-blue)">namespace<br>(whose shelf)</div>
    <div v-click style="color:var(--port-teal)">repository<br>(which shelf)</div>
    <div v-click style="color:var(--port-yellow)">tag<br>(which crate)</div>
  </div>
</div>

<!--
Stop three: that little word you usually skip past is actually a four-part address. Take docker.io slash library slash nginx colon 1.27. The first part, docker.io, is the registry — which warehouse. The second, library, is the namespace — whose shelf; library is Docker's own official namespace. Then nginx is the repository — which shelf. And 1.27 is the tag — which exact crate on that shelf. Registry, namespace, repository, tag. When you just type nginx, Docker fills in the rest with defaults — and those defaults are where things get interesting.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the shelf</div>

<h1>The name picks the shelf</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card teal">
    <div class="hd"><ph-seal-check-fill style="color:var(--port-teal)" /> a bare name</div>
    <div style="font-size:25px; line-height:1.4"><code>nginx</code> → an <b>official shelf</b> (Docker's <code>library</code> namespace)</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-user-fill style="color:var(--port-dim)" /> a name with a slash</div>
    <div style="font-size:25px; line-height:1.4"><code>yourname/app</code> → <b>someone's personal shelf</b></div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-info-fill /> the slash tells you <b>whose</b> crate it is — official, or a user's</span>
</div>

<!--
Let's zoom in on the name itself, because it tells you something important. A bare name, like nginx with no slash, points at an official shelf — Docker's own library namespace, the verified stuff. But a name with a slash in it, like yourname slash app, points at someone's personal shelf — a specific user or organization's account. So the slash is a quick tell: no slash means official, a slash means it's a user's crate. Keep that in mind — it matters a lot when we get to trust.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the label</div>

<h1>The tag picks the crate</h1>

<div class="port-flow mt-8 gap-6">
  <div v-click class="port-container teal"><div class="id">:1.27</div><div class="ttl">nginx</div></div>
  <div v-click class="port-container blue"><div class="id">:1.25</div><div class="ttl">nginx</div></div>
  <div v-click class="port-container"><div class="id">:alpine</div><div class="ttl">nginx</div></div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip teal"><ph-tag-fill /> same shelf (<code>nginx</code>) · different <b>stencilled version labels</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-target-fill /> the tag is how you grab the <b>exact crate</b> you mean</span>
</div>

<!--
Now the tag — the part after the colon. One shelf, nginx, can hold many crates, each wearing a different stencilled label: 1.27, 1.25, alpine, and dozens more. Same shelf, different versions. The tag is simply how you say which exact crate you want. docker pull nginx colon 1.27 grabs that specific crate; nginx colon alpine grabs the slim one. Without a tag, you're not pointing at any particular crate — and that, as we're about to see, is where people get burned.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You run <code>docker pull nginx</code><br>with <span class="port-yellow">no tag</span>. Which crate arrives?</div>

<!--
Quick prediction. You type docker pull nginx — just the shelf name, no colon, no version label. Which crate comes down off that shelf? The newest one? A random one? Picture your answer, because the real behavior trips up almost everyone.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the <code>:latest</code> trap <span class="port-dim">— locked</span></div>

<h1>No tag? You get <code>:latest</code></h1>

<div class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-tag-fill style="color:var(--port-yellow)" /> the default label</div>
    <div style="font-size:28px; line-height:1.45"><code>docker pull nginx</code> is really <code>nginx<span class="port-yellow">:latest</span></code> — Docker fills it in</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> here's the trap</div>
    <div style="font-size:28px; line-height:1.45"><code>latest</code> does <b>NOT</b> mean "newest" — it's just a <b>label someone chose to stick on a crate</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><span class="el-badge ghost">4</span> <code>:latest</code> is a <b>default name</b>, not a promise about the version</span>
</div>

<!--
Stop four, the first locked one — and one of the most common mistakes in all of Docker. When you pull nginx with no tag, Docker doesn't pick the newest version. It silently fills in a default tag called latest — so docker pull nginx is really docker pull nginx colon latest. And here is the trap, the thing the word actively lies about: latest does not mean newest. It's just a label — a piece of text someone chose to stick on one particular crate, exactly like 1.27 or alpine. Nothing forces latest to point at the most recent build. It's a default name, not a promise about the version.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · why it bites</div>

<h1>Why <code>:latest</code> breaks builds</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> the same word, two crates</div>
    <div style="font-size:24px; line-height:1.4">pull <code>:latest</code> today and next month → you can <b>silently get different images</b></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> "works on my machine" returns</div>
    <div style="font-size:24px; line-height:1.4">your laptop and the server pull <code>:latest</code> on different days → <b>mismatch</b></div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> the fix</div>
    <div style="font-size:26px; line-height:1.4">in production, <b>always pin a real tag</b> — <code>nginx:1.27</code>, not <code>nginx:latest</code></div>
  </div>
</div>

<!--
So why does that bite? Because latest is a moving label. The crate it points to gets reassigned whenever the maintainer publishes a new build. Pull latest today, pull it again next month, and you can silently get two completely different images — with no warning. Worse, your laptop and your production server might pull latest on different days, and suddenly that works on my machine problem from video one is back, in a new disguise. The fix is simple and non-negotiable for production: always pin a real, specific tag. Write nginx colon 1.27, never nginx colon latest. Name the exact crate you tested.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"<code>:latest</code> means the newest version"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"<code>:latest</code> always gives me the most recent version of the image."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body"><code>:latest</code> is just the <b>default label</b> Docker uses when you don't specify one.</div>
    <div class="el-body">It points wherever the maintainer last stuck it — <b>pin a real tag</b> to be sure.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: <code>:latest</code> is a default, not "newest"</span>
</div>

<!--
Let's make it a clean myth-bust. The myth: latest always gives me the most recent version of the image. The reality: latest is just the default label Docker uses when you don't type one. It points wherever the maintainer last decided to stick it — which is usually recent, but is never guaranteed, and can change under you at any time. If you need certainty, pin a real tag. That unlocks stop four: latest is a default, not newest. Burn that into memory and you've dodged one of the nastiest beginner traps.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">Anyone can <span class="port-yellow">push</span> to Docker Hub.<br>So can you trust the crate you pulled?</div>

<!--
Here's the prediction for the second locked stop. We said push uploads a mold to the warehouse — and Docker Hub is open: basically anyone can create an account and push images to it. So when you pull a crate down and run it, can you actually trust what's inside? Who packed it? Hold that thought.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · trust <span class="port-dim">— locked</span></div>

<h1>Who packed this crate?</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card good">
    <div class="hd"><ph-seal-check-fill class="port-good" /> Official Images</div>
    <div style="font-size:24px; line-height:1.4">curated &amp; verified by Docker — the <code>library</code> shelf (<code>nginx</code>, <code>postgres</code>)</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-shield-check-fill style="color:var(--port-teal)" /> Verified Publishers</div>
    <div style="font-size:24px; line-height:1.4">known companies with a checked badge (<code>grafana/…</code>)</div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><ph-user-fill style="color:var(--port-rust)" /> everyone else</div>
    <div style="font-size:24px; line-height:1.4">a random <code>user/app</code> crate — <b>could be anything</b>; check pulls, stars, the source</div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: prefer official / verified · treat random crates with care</span>
</div>

<!--
Stop five, the second locked one: trust. The warehouse has three tiers of crate. At the top, Official Images — curated and verified by Docker itself, living on that library shelf: nginx, postgres, python. These are your safest default. Next, Verified Publishers — known companies, like grafana or bitnami, with a checked badge proving the account is really them. And then everyone else: a random user-slash-app crate, which could be excellent, or could be malware. For those, do a little due diligence — check the pull count, the stars, and whether it links to real source code. That unlocks stop five: prefer official or verified crates, and treat random ones with care. You're running this code on your machine; know who packed it.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · public vs private</div>

<h1>Public shelf, or your own locked one</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card">
    <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-teal)" /> public (Docker Hub)</div>
    <div style="font-size:25px; line-height:1.4">anyone can pull — great for open tools &amp; sharing</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-lock-key-fill style="color:var(--port-dim)" /> private registry</div>
    <div style="font-size:25px; line-height:1.4">your company's <b>locked warehouse</b> — only your team can reach it</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-buildings-fill /> same commands — <code>push</code>/<code>pull</code> — just pointed at <b>a different warehouse</b></span>
</div>

<!--
One more distinction before the cheat sheet. Docker Hub is public — anyone can pull from it, which is perfect for open-source tools and sharing. But companies don't want their proprietary app images on a public shelf. So they run a private registry: a locked warehouse — on AWS, Google Cloud, GitHub, or self-hosted — that only their team can reach. And here's the nice part: it's the exact same push and pull commands you already know. You just point them at a different warehouse address. Public or private, the mechanics never change.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Warehouse <span class="port-yellow">→</span> Registry</div>

<div class="port-sub mt-4">everything you need to fetch the right crate</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-warehouse-fill style="color:var(--port-yellow)" /> <b>registry</b> → a warehouse that stores molds</div></div>
  <div v-click class="port-card"><div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-teal)" /> <b>Docker Hub</b> → the default public warehouse</div></div>
  <div v-click class="port-card"><div class="hd"><ph-package-fill style="color:var(--port-teal)" /> <b>name</b> → which shelf (<code>nginx</code> vs <code>user/app</code>)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-tag-fill style="color:var(--port-yellow)" /> <b>tag</b> → which crate (<code>:1.27</code>)</div></div>
  <div v-click class="port-card warm"><div class="hd"><span class="mk" style="color:var(--port-rust)">!</span> <b><code>:latest</code></b> → a default label, NOT "newest"</div></div>
  <div v-click class="port-card good"><div class="hd"><ph-seal-check-fill class="port-good" /> <b>official / verified</b> → trust these first</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — and always pin a real tag in production</div>

<!--
Your decoder ring for the warehouse. A registry is a warehouse that stores molds. Docker Hub is the default public one. The name picks the shelf — bare names are official, names with a slash are a user's. The tag picks the exact crate, like colon 1.27. Latest is just a default label, not newest — never rely on it in production. And prefer official or verified crates before random ones. Pause and screenshot this, and remember the golden rule: always pin a real tag in production.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Pull, tag &amp; push — live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:20px; line-height:1.65">
    <div><span class="port-dim">$</span> docker <span class="port-teal">pull</span> nginx:1.27 &nbsp;<span class="port-good">→ ✓ pulled exact crate</span></div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-blue">tag</span> nginx:1.27 <span class="port-good">yourname/web:1.0</span></div>
    <div v-click><span class="port-dim"># relabel the crate for your own shelf</span></div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-yellow">push</span> yourname/web:1.0</div>
    <div v-click><span class="port-dim">The push refers to repository [docker.io/yourname/web]</span></div>
    <div v-click><span class="port-good">✓ 1.0: pushed — now on your shelf, anyone can pull it</span></div>
  </div>
</div>

<!--
Let's do the full round trip ourselves. First, docker pull nginx colon 1.27 — we grab that exact crate, no latest guesswork. Next, docker tag: we take that image and stick our own label on it — yourname slash web colon 1.0. Tagging doesn't copy anything; it just adds a name pointing at the same image, ready for our shelf. Then docker push yourname slash web colon 1.0. Docker uploads it to our Docker Hub repository, and — done. That crate is now on our shelf in the warehouse, and anyone we allow can pull it down and run it. Pull, tag, push: the whole life of a crate, in three commands.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:880px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-warehouse-fill class="i-ok" /> images live in a <b>registry</b> — push to share, pull to use</li>
    <li><ph-tag-fill class="i-ok" /> a <b>tag</b> names the exact crate — pin it, don't trust <code>:latest</code></li>
    <li><ph-seal-check-fill class="i-ok" /> tagging just <b>adds a name</b> — it never copies the image</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">the warehouse is how one mold <b style="color:var(--port-ink)">reaches every machine</b> on Earth</div>

<!--
What did that prove? Three things. Images live in a registry — you push to share them and pull to use them. A tag names the exact crate, so pin a real one and never lean on latest. And tagging just adds a name to an existing image — it never copies or duplicates it. Put it together and you see the registry's real role: it's how one mold, built once, reaches every machine on Earth. That's the backbone of how Docker ships software.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-6">
  <div class="port-actor teal"><div class="e"><ph-desktop-fill /></div><div class="l"><b>build</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>registry</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-dim)"><ph-cloud-fill /></div><div class="l"><b>run anywhere</b></div></div>
</div>

<div class="port-display mt-12">A registry is a warehouse —<br>pull the <span class="port-yellow">exact crate</span> you mean.</div>

<!--
So here's the whole video in one line. A registry is a shared warehouse for molds, Docker Hub is the default public one, and every image wears a label — so pull the exact crate you mean, not whatever latest happens to point at today. Build once, push to the warehouse, pull and run anywhere. A registry is a warehouse — pull the exact crate you mean.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 8 · Registries &amp; Docker Hub — Explained With a Central Warehouse</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">You pull a database, add 1,000 rows, restart the box — and they're <span class="port-yellow">gone.</span> Why?</div>
  <div class="port-sub mt-2">Drop your theory — next video is where your data actually has to live.</div>
</div>

<div v-click class="port-sub mt-8">next video: Volumes &amp; Persistent Data — Explained With a Dockside Warehouse</div>

<!--
Challenge before you go: you pull a database image from the warehouse, run it, add a thousand rows of data, then restart the container — and every row is gone. This terrifies every beginner the first time. Why does it happen? Drop your theory in the comments. Here's the clue from earlier in this series: a box's scribbles get scrapped with the box. Next video we give your data a real home that outlives any container. That's Volumes and Persistent Data, explained with a dockside warehouse. See you on the dock.
-->
