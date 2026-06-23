---
theme: default
title: "Docker Interview Questions · Part 6 — Engine & Architecture"
info: |
  ## Docker Interview Questions · Part 6 — Engine & Architecture
  Docker Explained series — interview special (6 of 10). Questions sourced from DataCamp's
  Docker interview question set. Five questions easy → very hard, one slide per Q / per A,
  no incremental reveals, plus a final unanswered bonus question for the comments.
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 6 of 10</div>

<div class="port-display port-kinetic mt-4">Part 6<br><span class="port-yellow">Engine &amp; Architecture</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
Part six of the Docker interview pack: engine and architecture — how Docker is actually put together. Same rules: one slide is the question, the next is the answer, so pause and answer out loud before each reveal. First three are warm-ups; the last two separate juniors from real engineers. And stay to the very end — there's a bonus question I won't answer, for the comments.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What is a <span class="port-yellow">Docker host</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question one, very easy: what is a Docker host? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>The machine that runs the Docker Engine</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-desktop-fill style="color:var(--port-yellow)" /> where Docker lives</div>
    <div style="font-size:26px; line-height:1.45">the physical or virtual machine where the <b>Docker daemon</b> is installed — your laptop, a VM, or a cloud server</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-cpu-fill style="color:var(--port-teal)" /> it provides the kernel</div>
    <div style="font-size:26px; line-height:1.45">every container runs on the host and <b>shares its kernel &amp; resources</b></div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-cube-fill /> no host = no containers — it's the ground everything runs on</span>
</div>

<!-- A Docker host is the machine where Docker is installed and runs — laptop, VM, or cloud server. Every container runs on it and shares its kernel and resources. -->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8"><span class="port-yellow">Client</span> vs <span class="port-yellow">daemon</span> —<br>what's the difference?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud (with an example) before the next slide</div>

<!-- Question two, easy: how is the Docker client different from the daemon? Give an example. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>The CLI asks; the daemon does the work</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-terminal-fill style="color:var(--port-teal)" /> client (the <code>docker</code> CLI)</div>
    <div style="font-size:24px; line-height:1.4">you type commands — it sends <b>API requests</b> to the daemon</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-gear-fill style="color:var(--port-yellow)" /> daemon (<code>dockerd</code>)</div>
    <div style="font-size:24px; line-height:1.4">the background service that <b>builds, runs &amp; manages</b> images and containers</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <div class="port-card" style="max-width:900px">
    <div class="hd"><span class="mk port-good">→</span> example</div>
    <div style="font-size:25px; line-height:1.4"><code>docker run nginx</code> → the client sends the request → the daemon pulls the image and starts the container</div>
  </div>
</div>

<!-- The client is the docker CLI — it sends API requests. The daemon, dockerd, does the real work: build, run, manage. Example: docker run nginx — the client asks, the daemon pulls the image and starts the container. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">The <span class="port-yellow">lifecycle</span> of a container?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question three, medium: explain the lifecycle of a Docker container. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Created → running → paused → stopped → removed</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-flow-arrow-fill style="color:var(--port-dim)" /> the states</div>
    <div style="font-size:23px; line-height:1.4"><b>created</b> (made, not started) → <b>running</b> → <b>paused</b> → <b>stopped/exited</b> → <b>removed</b></div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-cursor-click-fill style="color:var(--port-teal)" /> what moves it</div>
    <div style="font-size:23px; line-height:1.4"><code>create</code> · <code>start</code> · <code>pause/unpause</code> · <code>stop</code> · <code>rm</code> — it also exits when its <b>main process ends</b> (or OOM)</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrow-clockwise-fill /> a container is just a <b>process</b> with a lifecycle — it lives only while PID 1 runs</span>
</div>

<!-- A container moves through created, running, paused, stopped/exited, and removed. Commands like create, start, pause, stop, rm drive it; it also exits when its main process ends or is OOM-killed. A container is a process with a lifecycle. -->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. The first three were warm-ups. If you call yourself a Docker engineer, you should answer the last two — this is where juniors and pros split. Difficulty is jumping. -->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">What is an image <span class="port-yellow">repository</span> &amp; <span class="port-yellow">registry</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question four, hard: what is a Docker image repository, and how does it relate to a registry? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>A registry hosts repositories; a repo holds tags</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-folders-fill style="color:var(--port-teal)" /> repository</div>
    <div style="font-size:24px; line-height:1.4">one named image with <b>many tagged versions</b> — e.g. <code>nginx:1.27</code>, <code>nginx:latest</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-cloud-fill style="color:var(--port-yellow)" /> registry</div>
    <div style="font-size:24px; line-height:1.4">the <b>server</b> that stores &amp; serves repos — Docker Hub (default), ECR, GHCR, GCR</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrows-down-up-fill /> <code>docker pull / push</code> move <b>repo:tag</b> between your host and a registry</span>
</div>

<!-- A repository is a named image with many tagged versions, like nginx:1.27 and nginx:latest. A registry is the server that stores and serves repositories — Docker Hub by default, or ECR, GHCR, GCR. docker pull and push move a repo:tag between your host and a registry. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">What are <span class="port-yellow">dangling images</span>,<br>and how do you remove them?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!-- Question five, very hard: what are dangling images, and how do you find and remove them? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Untagged orphan layers — prune them</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card">
    <div class="hd"><ph-ghost-fill style="color:var(--port-dim)" /> what they are</div>
    <div style="font-size:23px; line-height:1.4">images shown as <code>&lt;none&gt;:&lt;none&gt;</code> — old layers left behind when you <b>rebuild or retag</b>; they just waste disk</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-magnifying-glass-fill style="color:var(--port-rust)" /> find them</div>
    <div style="font-size:23px; line-height:1.4"><code>docker images -f dangling=true</code></div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> remove them</div>
    <div style="font-size:23px; line-height:1.4"><code>docker image prune</code> (dangling only) · <code>docker image prune -a</code> removes <b>all unused</b> images</div>
  </div>
</div>

<!-- Dangling images show as none-colon-none: orphaned layers left behind when you rebuild or retag, wasting disk. Find them with docker images dash f dangling=true; clear them with docker image prune, or prune dash a to remove all unused images. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(242,183,5,.16);border-color:rgba(242,183,5,.55);color:var(--port-yellow)"><ph-chat-circle-dots-fill /> Bonus · YOUR TURN</div>

<div class="port-display mt-8">Step by step: what happens when you run<br><code>docker run hello-world</code>?</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">No answer from me on this one. <span class="port-yellow">Drop your full walkthrough in the comments</span> — CLI → daemon → registry → container.</div>

<!-- Bonus question — and I'm not answering this one. Step by step, what happens when you run docker run hello-world on a fresh machine? Drop your full walkthrough in the comments, from the CLI to the daemon to the registry to the running container. The best answer gets pinned. -->

---
class: port-deck center
---

<div class="port-display mt-2">How many did you get?</div>

<div class="port-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="port-yellow">5 = hire this person</span></div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your score — and your answer to the bonus question above.</div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-bell-fill class="port-yellow" /> to learn Docker the easy way — <b>subscribe to the channel</b></span>
</div>

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 7 — Compose, Volumes &amp; Data</div>

<!-- So how many did you get? One or two is a solid start, three is good, four is strong, and five means hire this person. Drop your score and your bonus answer in the comments. Subscribe to learn Docker the easy way — and next up is Part 7, Compose, Volumes and Data. -->
