---
theme: default
title: "Docker Interview Questions · Part 10 — Networking & Scenarios"
info: |
  ## Docker Interview Questions · Part 10 — Networking & Real-World Scenarios
  Docker Explained series — interview special (10 of 10, finale). Questions sourced from
  DataCamp's Docker interview set. Five questions easy → very hard, one slide per Q / per A,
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 10 of 10 · FINALE</div>

<div class="port-display port-kinetic mt-4">Part 10<br><span class="port-yellow">Networking &amp; Scenarios</span></div>

<div class="port-sub mt-6">the finale — 5 questions, easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!-- The finale — part ten: networking and real-world scenarios. Pause and answer each out loud before the reveal, and stay for the last-ever bonus question, which I leave for the comments. Let's finish strong. -->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What is <span class="port-yellow">Docker networking</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question one, very easy: what is Docker networking? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>How containers talk — to each other &amp; the world</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-share-network-fill style="color:var(--port-yellow)" /> the idea</div>
    <div style="font-size:26px; line-height:1.45">virtual networks connect containers, the host, and the outside — each container gets its own <b>IP</b></div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-plugs-fill style="color:var(--port-teal)" /> drivers</div>
    <div style="font-size:26px; line-height:1.45"><b>bridge</b> (default, single host) · <b>overlay</b> (multi-host) · <b>host</b> · <b>none</b></div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-globe-fill /> containers communicate over Docker-managed <b>virtual networks</b></span>
</div>

<!-- Docker networking is how containers communicate — with each other, the host, and the outside world — over virtual networks, with each container getting its own IP. It works through drivers: bridge by default on a single host, overlay for multi-host, plus host and none. -->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">How does <span class="port-yellow">bridge networking</span> work?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question two, easy: explain how Docker bridge networking works. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>A private subnet per host, NAT to the outside</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-bridge-fill style="color:var(--port-dim)" /> default bridge (docker0)</div>
    <div style="font-size:24px; line-height:1.4">containers get <b>private IPs</b> on <code>docker0</code>, can talk to each other, and reach outside via <b>NAT</b></div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-textbox-fill style="color:var(--port-teal)" /> user-defined bridge</div>
    <div style="font-size:24px; line-height:1.4">adds <b>automatic DNS</b> — containers reach each other <b>by name</b> (the default bridge can't)</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="mk port-good">✓</span> always use a <b>user-defined bridge</b> so names resolve</span>
</div>

<!-- The default bridge, docker0, gives containers private IPs; they can talk to each other and reach the outside via NAT. But a user-defined bridge adds automatic DNS, so containers reach each other by name — the default bridge can't. Best practice: always create a user-defined bridge so names resolve. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">Create a <span class="port-yellow">bridge</span> and an <span class="port-yellow">overlay</span> network?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud (the commands) before the next slide</div>

<!-- Question three, medium: which commands create a bridge network and an overlay network? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>One driver flag changes the scope</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-bridge-fill style="color:var(--port-teal)" /> bridge · single host</div>
    <div style="font-size:23px; line-height:1.4"><code>docker network create -d bridge mynet</code><br>attach with <code>--network mynet</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--port-yellow)" /> overlay · multi-host</div>
    <div style="font-size:23px; line-height:1.4"><code>docker network create -d overlay myover</code><br>spans hosts — <b>needs Swarm</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrows-out-fill /> <b>bridge</b> = one machine · <b>overlay</b> = many machines</span>
</div>

<!-- It's the driver flag. For a bridge on a single host: docker network create dash d bridge mynet, then attach with dash dash network. For an overlay that spans multiple hosts: docker network create dash d overlay — which requires Swarm mode. Bridge is one machine; overlay is many machines. -->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">Final stretch — if you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should answer the <span class="port-yellow">last two</span>.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint, final stretch. Those were the warm-ups. If you call yourself a Docker engineer, you should answer the last two. Difficulty's jumping one more time. -->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">Push an image to <span class="port-yellow">Docker Hub</span><br>from <span class="port-yellow">Jenkins</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the scenario. answer out loud before the next slide</div>

<!-- Question four, hard, a scenario: how would you push a Docker image to Docker Hub from a Jenkins pipeline? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Build → login (stored creds) → tag → push</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-list-numbers-fill style="color:var(--port-teal)" /> the pipeline steps</div>
    <div style="font-size:23px; line-height:1.4"><code>docker build</code> → <code>docker login</code> → <code>docker tag</code> → <code>docker push</code> (in a <code>Jenkinsfile</code>)</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-key-fill style="color:var(--port-yellow)" /> the credentials</div>
    <div style="font-size:23px; line-height:1.4"><b>never hard-code</b> — pull a Hub <b>access token</b> from the <b>Jenkins credentials store</b> (<code>withCredentials</code>)</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> the polish</div>
    <div style="font-size:23px; line-height:1.4">tag with the <b>build number / git SHA</b>, not just <code>latest</code> · log out after</div>
  </div>
</div>

<!-- The answer. In a Jenkinsfile: docker build, docker login, docker tag, docker push. The key is credentials — never hard-code them; pull a Docker Hub access token from the Jenkins credentials store with withCredentials. And the polish: tag with the build number or git SHA, not just latest, and log out after. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">Your image is <span class="port-yellow">huge</span> —<br>how do you shrink it?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert scenario. answer out loud before the reveal</div>

<!-- Question five, very hard, a scenario: you've built an image — say a Maven API — and it's far too large. How do you reduce it? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Ship the artifact, not the toolchain</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> multi-stage + small base</div>
    <div style="font-size:22px; line-height:1.35">build in a heavy JDK/Maven stage, then <code>COPY --from</code> <b>only the JAR</b> into a slim <b>JRE / distroless</b> runtime</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-broom-fill style="color:var(--port-rust)" /> trim the rest</div>
    <div style="font-size:22px; line-height:1.35">add a <code>.dockerignore</code> · <b>combine RUN layers</b> &amp; clean caches in the same step · no dev deps</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-magnifying-glass-fill style="color:var(--port-yellow)" /> measure</div>
    <div style="font-size:22px; line-height:1.35"><code>docker history</code> / <b>dive</b> to find the fat layers — then cut them</div>
  </div>
</div>

<!-- The expert answer. Use a multi-stage build with a small base: build in a heavy JDK and Maven stage, then COPY dash dash from only the JAR into a slim JRE or distroless runtime — ship the artifact, not the toolchain. Trim the rest: add a dot-dockerignore, combine RUN layers and clean package caches in the same step, and don't install dev dependencies. And measure: use docker history or the dive tool to find the fat layers, then cut them. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(242,183,5,.16);border-color:rgba(242,183,5,.55);color:var(--port-yellow)"><ph-chat-circle-dots-fill /> Bonus · YOUR TURN</div>

<div class="port-display mt-8">A container <span class="port-yellow">can't reach another</span> by name<br>on the same network — debug it?</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">No answer from me — the final challenge. <span class="port-yellow">Comment your debugging steps</span> in order.</div>

<!-- The final bonus question, unanswered. A container can't reach another container by name even though they're on the same network — how do you debug it, step by step? Comment your debugging steps in order; best answer gets pinned. -->

---
class: port-deck center
---

<div class="port-display mt-2">That's all 10 parts.</div>

<div class="port-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="port-yellow">5 = hire this person</span></div>

<div class="el-challenge mt-9" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your Part 10 score — and your total across all 50 questions.</div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-bell-fill class="port-yellow" /> <b>subscribe</b> — every concept has a full episode in the Docker Explained series</span>
</div>

<div class="port-sub mt-5" style="color:var(--port-dim)">that's the full 10-part pack — rewatch Part 1 and test yourself from the top</div>

<!-- And that's the finale — all ten parts, fifty questions. How did you do? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 10 score, and your total across all fifty questions. Subscribe — every concept here has a full episode in the Docker Explained series. That's the complete ten-part pack; go rewatch Part 1 and test yourself again from the top. -->
