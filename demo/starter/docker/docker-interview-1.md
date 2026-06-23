---
theme: default
title: "Docker Interview Questions · Part 1 — The Essentials"
info: |
  ## Docker Interview Questions · Part 1 — The Essentials
  Docker Explained series — interview special (1 of 5).
  Five most-asked Docker interview questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 1 of 5</div>

<div class="port-display port-kinetic mt-4">Part 1<br><span class="port-yellow">The Essentials</span></div>

<div class="port-sub mt-6">the 5 most-asked Docker questions — easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
These are five of the most-asked Docker interview questions, and they climb from very easy to genuinely hard. Here's how this works: one slide is the question, the next slide is the answer — so when you see a question, pause the video and try to answer it out loud before I reveal it. The first three are warm-ups most people can handle. The last two are the ones that separate juniors from real Docker engineers. Let's see how far you get.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What's the difference between<br>an <span class="port-yellow">image</span> and a <span class="port-yellow">container</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — the single most common Docker question there is. What is the difference between an image and a container? Pause here and answer it out loud before I show the answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Image = blueprint · Container = running instance</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> an image</div>
    <div style="font-size:26px; line-height:1.45">a <b>read-only template</b> built from a Dockerfile — static, on disk, made of layers</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> a container</div>
    <div style="font-size:26px; line-height:1.45">a <b>running instance</b> of an image — a live process with a thin writable layer</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-copy-fill /> one image → <b>many</b> containers · image is the recipe, container is the dish</span>
</div>

<!--
The answer. An image is a read-only template — a blueprint built from a Dockerfile, sitting on disk, made of stacked layers. A container is a running instance of that image: a live process with a thin writable layer on top. The key line: one image can spin up many containers. The image is the recipe; the container is the dish you cook from it. If you can say that cleanly, question one is done.
-->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">How is a container different<br>from a <span class="port-yellow">virtual machine</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. How is a container different from a virtual machine? This one trips people who use the words interchangeably. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>VM virtualizes hardware · container shares the kernel</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-dim)" /> virtual machine</div>
    <div style="font-size:24px; line-height:1.4">runs a <b>full guest OS</b> (its own kernel) on a hypervisor — GBs, boots in minutes</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> container</div>
    <div style="font-size:24px; line-height:1.4"><b>shares the host kernel</b>, isolates one process — MBs, starts in milliseconds</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill /> container = <b>process isolation</b>, not hardware virtualization</span>
</div>

<div class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-scales-fill class="port-rust" /> trade-off: VMs = stronger isolation · containers = speed &amp; density</span>
</div>

<!--
The answer. A virtual machine virtualizes hardware: it runs a full guest operating system, with its own kernel, on top of a hypervisor — so it's heavy, gigabytes in size, and boots in minutes. A container shares the host's kernel and just isolates a single process — so it's lightweight, megabytes, and starts in milliseconds. The one-liner: a container is process isolation, not hardware virtualization. And mention the trade-off — VMs give stronger isolation, containers give you speed and density. That earns full marks.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">In a Dockerfile, what's the difference<br>between <span class="port-yellow">CMD</span> and <span class="port-yellow">ENTRYPOINT</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. In a Dockerfile, what is the difference between CMD and ENTRYPOINT? This is where interviews start filtering. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>CMD = default (overridable) · ENTRYPOINT = fixed</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> CMD</div>
    <div style="font-size:24px; line-height:1.4">the <b>default</b> command/args — easily <b>overridden</b> by args passed to <code>docker run</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-lock-fill style="color:var(--port-yellow)" /> ENTRYPOINT</div>
    <div style="font-size:24px; line-height:1.4">the <b>fixed</b> executable that always runs — run args are <b>appended</b> to it</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> the common pattern</div>
    <div style="font-size:25px; line-height:1.4"><b>ENTRYPOINT</b> = the binary · <b>CMD</b> = its default arguments (CMD feeds args to ENTRYPOINT)</div>
  </div>
</div>

<!--
The answer. Both define what runs when the container starts. CMD sets the default command and arguments, and it's easily overridden — anything you pass to docker run replaces it. ENTRYPOINT sets the fixed executable that always runs, and arguments you pass to docker run are appended to it instead of replacing it. The pattern that shows you really get it: set ENTRYPOINT to the binary and CMD to its default arguments — then CMD just feeds default args into ENTRYPOINT, and users can override the args without changing the program. Nail that and you've cleared the warm-ups.
-->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should be able to answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!--
Quick checkpoint. If you answered the first three, nice — but those were the easy half, the questions almost anyone using Docker can handle. Here's the honest line: if you call yourself a Docker engineer, you should be able to answer the last two. This is exactly where juniors and pros split. The difficulty is about to jump — question four is hard, question five is genuinely tough. Keep going.
-->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">How does the <span class="port-yellow">build cache</span> work,<br>and how do you order a Dockerfile to use it?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. How does Docker's build cache actually work, and how do you order a Dockerfile to take advantage of it? This is a real engineer's question — it's about builds that take seconds instead of minutes. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Cache reuses layers up to the first change</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> each instruction = a layer, and layers are cached</div>
    <div style="font-size:23px; line-height:1.4">on rebuild, Docker reuses cached layers <b>until the first changed instruction</b> — then rebuilds everything after it</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> so order stable → volatile</div>
    <div style="font-size:23px; line-height:1.4">put rarely-changing steps first; <code>COPY package.json</code> + <code>RUN install</code> <b>before</b> <code>COPY . .</code> — deps stay cached when only code changes</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-plus-circle-fill style="color:var(--port-rust)" /> and the extras that win the point</div>
    <div style="font-size:23px; line-height:1.4"><code>.dockerignore</code> to avoid cache-busting · combine <code>RUN</code> steps · <b>multi-stage builds</b> for small final images</div>
  </div>
</div>

<!--
The answer. Every instruction in a Dockerfile creates a layer, and Docker caches those layers. On a rebuild, it reuses cached layers in order until it hits the first instruction whose inputs changed — and from that point down, it rebuilds everything. So the optimization is: order your Dockerfile from stable to volatile. Copy your dependency manifest and install dependencies before you copy your application source — that way, when only your code changes, the expensive dependency layer stays cached and the rebuild is nearly instant. The extras that win you the point: use a dot-dockerignore so stray files don't bust the cache, combine related RUN steps to cut layers, and use multi-stage builds to keep the final image small. If you can explain cache invalidation and the COPY-before-install trick, you've answered like a pro.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">Under the hood, how does a container<br>actually <span class="port-yellow">isolate</span> a process?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. Under the hood, how does a container actually isolate a process? No analogies allowed here; they want the real Linux mechanics. This is the one that proves you understand what a container truly is. Pause, and give it your best shot.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>A normal process — fenced by kernel features</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> namespaces — what it can SEE</div>
    <div style="font-size:22px; line-height:1.35">PID, network, mount, UTS, IPC, user → its own process tree, network stack &amp; filesystem view</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-gauge-fill style="color:var(--port-rust)" /> cgroups — what it can USE</div>
    <div style="font-size:22px; line-height:1.35">limit &amp; meter CPU, memory, and I/O per container</div>
  </div>
  <div class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-dim)" /> union/overlay filesystem</div>
    <div style="font-size:22px; line-height:1.35">read-only image layers + a thin writable layer, stacked into one view</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-gear-fill style="color:var(--port-yellow)" /> the runtime ties it together</div>
    <div style="font-size:22px; line-height:1.35"><code>docker run</code> → daemon → <b>containerd → runc</b> sets up namespaces + cgroups, mounts the overlay, execs your process. Same kernel — no guest OS, no hypervisor</div>
  </div>
</div>

<!--
The expert answer. A container is not a tiny machine — it's an ordinary Linux process on the host, made to look isolated by three kernel features. First, namespaces control what the process can see: PID, network, mount, UTS, IPC, and user namespaces give it its own process tree, its own network stack, and its own filesystem view, so it thinks it's alone. Second, cgroups — control groups — control what it can use: they limit and meter CPU, memory, and I/O per container. Third, a union or overlay filesystem stacks the read-only image layers plus a thin writable layer into a single view. Tying it together is the runtime: docker run goes to the daemon, down to containerd, down to runc, which actually creates the namespaces and cgroups, mounts the overlay filesystem, and execs your process as PID 1 inside. Same host kernel — no guest OS, no hypervisor. Bonus points for mentioning capabilities, seccomp, and AppArmor for security hardening. Answer that, and you're interviewing as a Docker engineer.
-->

---
class: port-deck center
---

<div class="port-display mt-2">How many did you get?</div>

<div class="port-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="port-yellow">5 = hire this person</span></div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your score below — and the one question you want explained in full.</div>
</div>

<div class="port-sub mt-8" style="color:var(--port-dim)">every one of these has a full episode in the Docker Explained series</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-bell-fill class="port-yellow" /> to learn Docker the easy way — <b>subscribe to the channel</b></span>
</div>

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 2 — Images &amp; Builds</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the internals — honestly, hire this person. Drop your score in the comments, and tell me which question you'd like explained in full. Every one of these has a complete episode in the Docker Explained series. To learn Docker the easy way, subscribe to the channel. And next up in this pack is Part 2 — Images and Builds.
-->
