---
theme: default
title: "Docker Interview Questions · Part 4 — Production & Ops"
info: |
  ## Docker Interview Questions · Part 4 — Production & Ops
  Docker Explained series — interview special (4 of 5).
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 4 of 5</div>

<div class="port-display port-kinetic mt-4">Part 4<br><span class="port-yellow">Production &amp; Ops</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
Welcome to part four of the Docker interview pack: production and operations. These are five of the most-asked Docker questions about running containers in the real world, and they climb from very easy to genuinely hard. Here's how this works: one slide is the question, the next slide is the answer — so when you see a question, pause the video and try to answer it out loud before I reveal it. The first three are warm-ups most people can handle. The last two are the ones that separate juniors from real Docker engineers. Let's see how far you get.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What is <span class="port-yellow">Docker Compose</span>,<br>and why use it?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — the most common Docker Compose question there is. What is Docker Compose, and why would you use it? Pause here and answer it out loud before I show the answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>One YAML file to run a multi-container app</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card teal">
    <div class="hd"><ph-file-text-fill style="color:var(--port-teal)" /> declare it once</div>
    <div style="font-size:26px; line-height:1.45">define your <b>services, networks, and volumes</b> in <code>docker-compose.yml</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-play-fill style="color:var(--port-yellow)" /> bring it all up</div>
    <div style="font-size:26px; line-height:1.45"><code>docker compose up</code> starts the <b>whole stack</b> — no pile of <code>docker run</code> commands</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-list-checks-fill /> <b>declarative</b> · great for local dev &amp; single-host setups</span>
</div>

<!--
The answer. Docker Compose lets you define a whole multi-container application in a single YAML file. In docker-compose.yml you declare your services, the networks they talk over, and the volumes they use. Then one command — docker compose up — brings the entire stack up together, instead of typing a pile of separate docker run commands and wiring them by hand. The key word is declarative: you describe the desired state and Compose makes it happen. It's perfect for local development and single-host setups. Say that cleanly and question one is done.
-->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8"><span class="port-yellow">docker stop</span> vs <span class="port-yellow">docker kill</span><br>vs <span class="port-yellow">docker rm</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What's the difference between docker stop, docker kill, and docker rm? People mix these up all the time. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>stop = graceful · kill = immediate · rm = delete</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-hand-fill style="color:var(--port-teal)" /> docker stop</div>
    <div style="font-size:24px; line-height:1.4">sends <b>SIGTERM</b>, waits (~10s), then <b>SIGKILL</b> — the container stays around (stopped)</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-lightning-fill style="color:var(--port-rust)" /> docker kill</div>
    <div style="font-size:24px; line-height:1.4">an immediate <b>SIGKILL</b> — <b>no grace period</b>, the process is killed at once</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-trash-fill /> <b>docker rm</b> deletes a <b>stopped</b> container and its writable layer</span>
</div>

<!--
The answer. docker stop is graceful: it sends SIGTERM to the main process, gives it about ten seconds to shut down cleanly, and only then sends SIGKILL if it's still running — and either way the container stays around in a stopped state. docker kill skips the grace period entirely: it sends SIGKILL immediately and the process dies at once, no chance to clean up. And docker rm is different from both — it doesn't stop anything, it deletes a stopped container and its thin writable layer from disk. Stop and kill end a running container; rm removes one that's already stopped. Get that distinction right and question two is yours.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">What are <span class="port-yellow">restart policies</span><br>and <span class="port-yellow">healthchecks</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What are restart policies and healthchecks? This is where ops interviews start filtering. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Restart policy auto-restarts · healthcheck proves readiness</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-teal)" /> restart policy</div>
    <div style="font-size:24px; line-height:1.4"><code>no</code> / <code>on-failure</code> / <code>always</code> / <code>unless-stopped</code> — decides whether to <b>auto-restart</b> a container that exits</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-heartbeat-fill style="color:var(--port-yellow)" /> HEALTHCHECK</div>
    <div style="font-size:24px; line-height:1.4">a command Docker runs to mark the container <b>healthy or unhealthy</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> the line that lands the point</div>
    <div style="font-size:25px; line-height:1.4"><b>'running' ≠ 'ready'</b> — the healthcheck gates traffic and triggers restarts</div>
  </div>
</div>

<!--
The answer. These two work together to keep a service alive. A restart policy — set to no, on-failure, always, or unless-stopped — tells Docker whether and when to automatically restart a container after it exits. A HEALTHCHECK is a command Docker runs periodically inside the container, like hitting a health endpoint, to mark the container as healthy or unhealthy. The line that lands the point: running is not the same as ready. A container can be running while the app inside is still booting or wedged — the healthcheck is what actually proves readiness, gates traffic away from unhealthy instances, and can trigger restarts. Explain that they complement each other and you've cleared the warm-ups.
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
Quick checkpoint. If you answered the first three, nice — but those were the easy half, the questions almost anyone running Docker can handle. Here's the honest line: if you call yourself a Docker engineer, you should be able to answer the last two. This is exactly where juniors and pros split. The difficulty is about to jump — question four is hard, question five is genuinely tough. Keep going.
-->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">A container <span class="port-yellow">exits immediately</span> /<br>keeps crashing. How do you <span class="port-yellow">debug</span> it?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. A container exits immediately, or it keeps crash-looping. How do you actually debug it? This is a real engineer's question — it's about reading the signals instead of guessing. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Logs, exit code, PID 1 signals, exec in</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card">
    <div class="hd"><ph-scroll-fill style="color:var(--port-teal)" /> start with logs and the exit code</div>
    <div style="font-size:23px; line-height:1.4"><code>docker logs</code> for the error + the exit code via <code>docker ps -a</code> — <b>137</b> = OOM/SIGKILL, <b>143</b> = SIGTERM, <b>1/2</b> = app error</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-number-circle-one-fill style="color:var(--port-rust)" /> remember your process is PID 1</div>
    <div style="font-size:23px; line-height:1.4">it must <b>handle signals &amp; reap children</b> (use <code>--init</code>/tini) and run in the <b>foreground</b>, not daemonized</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> and the line that wins the point</div>
    <div style="font-size:23px; line-height:1.4">a container exits when its <b>main process exits</b> — use <code>docker exec -it … sh</code> to poke inside a live one</div>
  </div>
</div>

<!--
The answer. Don't guess — read the evidence. Start with docker logs to see the actual error the process printed, then check the exit code with docker ps -a, because the number tells you a lot: 137 means it was SIGKILLed, usually an out-of-memory kill; 143 means it got SIGTERM; and 1 or 2 are ordinary application errors. Next, remember the big gotcha: your process runs as PID 1 inside the container, which means it has to handle signals and reap zombie children itself — if it doesn't, add Docker's --init flag or tini — and it must run in the foreground, not daemonize, or the container thinks it's done and exits. The line that wins the point: a container lives exactly as long as its main process, so it exits the instant that process exits. And for a container that's still up, use docker exec -it with a shell to poke around inside. Explain logs, exit codes, and PID 1 and you've answered like a pro.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">What are the <span class="port-yellow">:latest</span> &amp; tagging pitfalls,<br>and how do you <span class="port-yellow">ship images safely</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. What are the latest and tagging pitfalls in production, and how do you ship images safely? This is the one that proves you've actually run Docker in production and felt the pain. Pause, and give it your best shot.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1><code>:latest</code> is mutable, not 'newest' — pin a digest</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card warm">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> :latest is just a default tag</div>
    <div style="font-size:22px; line-height:1.35">it can point to <b>different images over time</b> → non-reproducible deploys, "works on my machine"</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-push-pin-fill style="color:var(--port-teal)" /> pin a version — then pin a digest</div>
    <div style="font-size:22px; line-height:1.35">pin a specific <b>version tag</b>, and for true immutability pin by <b>digest</b> (<code>image@sha256:…</code>)</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-shield-check-fill style="color:var(--port-yellow)" /> ship it safely</div>
    <div style="font-size:22px; line-height:1.35"><b>scan</b> images (trivy/scout), use a <b>real registry</b>, and promote the <b>same digest</b> across environments — tags move, digests don't</div>
  </div>
</div>

<!--
The expert answer. The trap is that :latest is not "the newest version" — it's just the default tag Docker applies when you don't specify one, and it's mutable. The image it points to can change over time, so two deploys that both pull :latest can get completely different images — that's non-reproducible, and it's where "works on my machine" comes from. The fix has two levels: first, always pin a specific version tag instead of latest; and for true immutability, pin by digest — the image@sha256 content hash — because a digest always refers to the exact same bytes. Then ship safely: scan your images for vulnerabilities with something like Trivy or Docker Scout, push to a real registry instead of relying on local images, and promote the very same digest from staging to production rather than rebuilding. The mantra: tags move, digests don't. Answer that, and you're interviewing as a Docker engineer.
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

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 5 — Internals &amp; Architecture</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the latest and digest internals — honestly, hire this person. Drop your score in the comments, and tell me which question you'd like explained in full. Every one of these has a complete episode in the Docker Explained series. To learn Docker the easy way, subscribe to the channel. And next up in this pack is Part 5 — Internals and Architecture.
-->
