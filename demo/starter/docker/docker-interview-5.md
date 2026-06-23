---
theme: default
title: "Docker Interview Questions · Part 5 — Internals & Architecture"
info: |
  ## Docker Interview Questions · Part 5 — Internals & Architecture
  Docker Explained series — interview special (5 of 5).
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 5 of 5</div>

<div class="port-display port-kinetic mt-4">Part 5<br><span class="port-yellow">Internals &amp; Architecture</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — the hardest pack. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
Welcome to part five — the final pack: internals and architecture. This is the hardest set in the series, so even question one here is only relatively easy. Same rules as always: one slide is the question, the next is the answer — when you see a question, pause and answer it out loud before I reveal it. These five go right down to how Docker is wired internally and how containers actually work at the filesystem level. If you can clear all five, you genuinely understand what's happening under the hood. Let's go.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What actually happens when you<br>run <span class="port-yellow">docker run nginx</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question one — relatively easy for this pack. What actually happens when you type docker run nginx and hit enter? Walk the request from the command line all the way to a running container. Pause and answer it out loud.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>CLI → daemon → image → running container</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card teal">
    <div class="hd"><ph-terminal-fill style="color:var(--port-teal)" /> the CLI sends the request</div>
    <div style="font-size:26px; line-height:1.45">the <code>docker</code> CLI doesn't run anything itself — it sends the request to the <b>Docker daemon</b></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-gear-fill style="color:var(--port-yellow)" /> the daemon does the work</div>
    <div style="font-size:26px; line-height:1.45">finds the image locally (<b>pulls</b> from a registry if missing), <b>creates</b> the container, and <b>starts</b> your process as PID 1</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-out-line-horizontal-fill /> pull (if needed) → <b>create</b> → <b>start</b></span>
</div>

<!--
The answer. The docker CLI doesn't actually run anything — it just packages your request and sends it to the Docker daemon. The daemon does the work: it looks for the nginx image locally, and if it's not there, it pulls it from a registry. Then it creates the container from that image and starts your process as PID 1 inside it. The clean one-liner is the lifecycle: pull if needed, create, start. Say that and question one is done.
-->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">What is the <span class="port-yellow">Docker daemon</span>,<br>and why is Docker client-server?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What is the Docker daemon, and why is Docker built as a client-server system? You touched the daemon in question one — now explain what it is and why that split matters. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>dockerd does the work · the CLI just sends orders</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card hot">
    <div class="hd"><ph-gear-fill style="color:var(--port-yellow)" /> dockerd — the daemon</div>
    <div style="font-size:24px; line-height:1.4">a <b>background service</b> that builds, runs, and manages everything — images, containers, networks, volumes</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-terminal-fill style="color:var(--port-teal)" /> the docker CLI — the client</div>
    <div style="font-size:24px; line-height:1.4">a <b>client</b> that talks to the daemon over an <b>API</b> — it issues orders, the daemon carries them out</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-globe-fill class="port-rust" /> because of that split, the daemon can run on <b>another machine</b> — the same CLI drives a remote host</span>
</div>

<!--
The answer. The Docker daemon — dockerd — is a long-running background service that does all the real work: building images, running containers, and managing networks and volumes. The docker CLI you type into is just a client; it talks to the daemon over an API, issuing orders that the daemon actually carries out. And here's why the client-server split matters: because the two are separate and talk over an API, the daemon doesn't have to be on your machine. The same CLI can point at a daemon on a remote host and drive Docker there. That's the payoff of the architecture.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">What are <span class="port-yellow">containerd</span><br>and <span class="port-yellow">runc</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What are containerd and runc? People say "Docker" as if it's one program — but underneath, the work is split across these components. Explain what each one does. This is where interviews start filtering. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>dockerd → containerd → runc (the OCI runtime)</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> containerd</div>
    <div style="font-size:24px; line-height:1.4">manages <b>image pulls</b> and the <b>container lifecycle</b> — Docker isn't one monolith, it delegates here</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-gear-fill style="color:var(--port-yellow)" /> runc</div>
    <div style="font-size:24px; line-height:1.4">the low-level <b>OCI runtime</b> that actually creates the container — sets up <b>namespaces/cgroups</b> and execs the process</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> why this matters</div>
    <div style="font-size:25px; line-height:1.4"><b>OCI</b> = open standards for images &amp; runtimes — so the tools <b>interoperate</b> instead of locking you in</div>
  </div>
</div>

<!--
The answer. Docker isn't a single monolithic program — the work is layered. The daemon, dockerd, hands off to containerd, which manages pulling images and the whole container lifecycle. containerd in turn calls runc, the low-level OCI runtime that does the actual creation: it sets up the namespaces and cgroups and execs your process inside them. So the chain is dockerd to containerd to runc. The reason this matters: OCI — the Open Container Initiative — defines open standards for images and runtimes, so all these tools interoperate instead of locking you into one vendor. Nail that layering and you've cleared the warm-ups.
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

<div class="port-display mt-8">Kubernetes "deprecated Docker" —<br>does that mean Docker is <span class="port-yellow">dead</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. You probably saw the headlines: Kubernetes deprecated Docker. Does that mean Docker is dead, and that your images won't run on Kubernetes anymore? This is a real engineer's question — and the headline scared a lot of people for no reason. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>No — it dropped dockershim, not your images</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-plugs-fill style="color:var(--port-teal)" /> what actually changed</div>
    <div style="font-size:23px; line-height:1.4">Kubernetes removed the <b>dockershim</b> and now talks to runtimes via the <b>CRI</b> — containerd, CRI-O — dropping the special Docker-engine glue</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> your images are fine</div>
    <div style="font-size:23px; line-height:1.4">images you build with Docker are <b>OCI images</b> and run perfectly — Docker uses <b>containerd</b> under the hood anyway</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-arrows-left-right-fill style="color:var(--port-rust)" /> the takeaway</div>
    <div style="font-size:23px; line-height:1.4"><b>build with Docker, run on containerd</b> — only the K8s↔Docker-engine glue went away, not the format</div>
  </div>
</div>

<!--
The answer. No — Docker is not dead, and your images are completely fine. What Kubernetes actually deprecated was the dockershim — the special adapter that let the kubelet talk to the full Docker engine. Kubernetes now talks to runtimes directly through the CRI, the Container Runtime Interface, using runtimes like containerd or CRI-O. The part people miss: the images you build with Docker are OCI images, and they run perfectly on those runtimes — in fact Docker itself uses containerd under the hood. So the takeaway is: build with Docker, run on containerd. Only the Kubernetes-to-Docker-engine glue went away; the image format and your workflow didn't change. If you can separate "the dockershim" from "Docker images," you've answered like a pro.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">How do <span class="port-yellow">image layers</span> and<br><span class="port-yellow">copy-on-write</span> work at the filesystem level?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. How do image layers and copy-on-write actually work at the filesystem level? No analogies allowed here; they want the real storage-driver mechanics — how read-only layers and the writable layer become one filesystem, and what happens when you write to a file. This is the one that proves you understand what an image really is. Pause, and give it your best shot.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>overlay2 stacks read-only layers + a writable upper</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> the storage driver merges layers</div>
    <div style="font-size:22px; line-height:1.35">a driver (commonly <b>overlay2</b>) merges the read-only image layers (<b>lower dirs</b>) and the container's writable layer (<b>upper dir</b>) into one view</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-copy-fill style="color:var(--port-rust)" /> copy-on-write</div>
    <div style="font-size:22px; line-height:1.35">on write, a file is <b>copied up</b> from a lower layer then modified — so lower layers stay <b>immutable</b> and are shared across containers</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-lightning-fill style="color:var(--port-yellow)" /> why it matters</div>
    <div style="font-size:22px; line-height:1.35">containers start instantly and many <b>share one image</b> cheaply — and <code>docker commit</code> snapshots the writable upper into a new image layer</div>
  </div>
</div>

<!--
The expert answer. An image is a stack of read-only layers, and a running container adds one thin writable layer on top. A storage driver — most commonly overlay2 — is what merges them: the read-only image layers become the lower directories, the container's writable layer is the upper directory, and overlay2 presents all of them as a single unified filesystem the process sees. The key mechanism is copy-on-write. As long as you only read a file, you read it straight from the lower layer. The moment you write to it, the file is copied up from the lower layer into the writable upper directory, and your change is made to that copy. So the lower layers are never modified — they stay immutable, which means many containers can share the exact same image layers on disk cheaply. That's why containers start almost instantly: nothing is copied up front, only on write. And as a bonus — docker commit works by snapshotting that writable upper directory into a brand-new image layer. Explain overlay2, lower-versus-upper, and copy-on-write, and you're interviewing as a Docker engineer.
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

<div class="port-sub mt-5" style="color:var(--port-dim)">that's the 5-part pack — rewatch Part 1 to test yourself again</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the internals — honestly, hire this person. Drop your score in the comments, and tell me which question you'd like explained in full. Every one of these has a complete episode in the Docker Explained series. To learn Docker the easy way, subscribe to the channel. And that's the full five-part pack — go rewatch Part 1 to test yourself again from the top.
-->
