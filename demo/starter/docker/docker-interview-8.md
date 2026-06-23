---
theme: default
title: "Docker Interview Questions · Part 8 — Swarm & Orchestration"
info: |
  ## Docker Interview Questions · Part 8 — Swarm & Orchestration
  Docker Explained series — interview special (8 of 10). Questions sourced from DataCamp's
  Docker interview set. Five questions easy → very hard, one slide per Q / per A, no
  incremental reveals, plus a final unanswered bonus question for the comments.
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 8 of 10</div>

<div class="port-display port-kinetic mt-4">Part 8<br><span class="port-yellow">Swarm &amp; Orchestration</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!-- Part eight: Swarm and orchestration — running containers across many machines. Pause and answer each one out loud before the reveal, and stay for the bonus question I leave for the comments. -->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What is <span class="port-yellow">Docker Swarm</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question one, very easy: what is Docker Swarm? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Docker's built-in container orchestrator</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> one cluster</div>
    <div style="font-size:26px; line-height:1.45">turns many Docker hosts (<b>managers + workers</b>) into a single virtual Docker engine</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-arrows-out-fill style="color:var(--port-teal)" /> services</div>
    <div style="font-size:26px; line-height:1.45">deploys <b>services</b> with replicas, <b>built-in load balancing</b> &amp; rolling updates</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-cube-fill /> Swarm = clustering &amp; scaling, <b>built into Docker</b> itself</span>
</div>

<!-- Docker Swarm is Docker's native orchestrator: it turns many Docker hosts — managers and workers — into one virtual engine, and deploys services with replicas, built-in load balancing, and rolling updates. It's clustering and scaling built right into Docker. -->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">Can a container <span class="port-yellow">restart itself</span>?<br>default vs always?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question two, easy: can a container restart by itself? Name the default and the always policies. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Yes — via restart policies</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-list-bullets-fill style="color:var(--port-dim)" /> the policies</div>
    <div style="font-size:24px; line-height:1.4"><code>no</code> (default) · <code>on-failure[:N]</code> · <code>always</code> · <code>unless-stopped</code></div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-arrow-clockwise-fill style="color:var(--port-teal)" /> the behavior</div>
    <div style="font-size:24px; line-height:1.4"><b>always</b> = restart even after a <b>daemon reboot</b> · <b>unless-stopped</b> = same, unless <b>you</b> stopped it</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-power-fill /> long-running service? <code>--restart unless-stopped</code></span>
</div>

<!-- Yes, via restart policies. The default is no. Options are on-failure with an optional retry count, always, and unless-stopped. Always restarts even after a daemon reboot; unless-stopped does the same except when you stopped it manually. For a long-running service, use restart unless-stopped. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">Can you <span class="port-yellow">autoscale</span> Docker Swarm?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question three, medium: can you autoscale Docker Swarm? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Not natively — you scale on command, or DIY it</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card warm">
    <div class="hd"><ph-x-circle-fill style="color:var(--port-rust)" /> no built-in autoscaler</div>
    <div style="font-size:24px; line-height:1.4">you scale manually: <code>docker service scale web=5</code> or <code>--replicas</code></div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-wrench-fill style="color:var(--port-teal)" /> roll your own</div>
    <div style="font-size:24px; line-height:1.4">wire <b>metrics</b> (Prometheus) to a script that calls <code>service scale</code> — or move to <b>k8s HPA</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-gauge-fill /> Swarm scales on a <b>command</b> · Kubernetes scales on <b>metrics</b></span>
</div>

<!-- Not natively — Swarm has no built-in autoscaler. You scale manually with docker service scale, or set replicas. To get autoscaling, you roll your own: feed metrics from something like Prometheus into a script that calls service scale, or move to Kubernetes and its Horizontal Pod Autoscaler. Swarm scales on a command; Kubernetes scales on metrics. -->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Warm-ups done. If you call yourself a Docker engineer, you should answer the last two. Difficulty's jumping. -->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8"><span class="port-yellow">Swarm</span> vs <span class="port-yellow">Kubernetes</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question four, hard: compare Docker Swarm with Kubernetes. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Swarm = simple &amp; native; K8s = powerful &amp; complex</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> Docker Swarm</div>
    <div style="font-size:23px; line-height:1.4">built into Docker · <b>fast to set up</b> · easy LB · great for <b>small/simple</b> deployments · less powerful</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-steering-wheel-fill style="color:var(--port-yellow)" /> Kubernetes</div>
    <div style="font-size:23px; line-height:1.4"><b>self-healing</b>, autoscaling, declarative, huge ecosystem · <b>steeper learning curve</b> · the industry standard at scale</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="mk port-good">✓</span> simple &amp; small → Swarm · complex &amp; large → Kubernetes</span>
</div>

<!-- Swarm is built into Docker, fast to set up, with easy load balancing — great for small, simple deployments, but less powerful. Kubernetes is self-healing, autoscaling, declarative, with a huge ecosystem and a steep learning curve — the industry standard at scale. Rule: simple and small, choose Swarm; complex and large, choose Kubernetes. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">How does <span class="port-yellow">Kubernetes</span> manage<br>thousands of containers?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!-- Question five, very hard: how does Kubernetes manage a large number of containers? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Scheduler places them; control loops keep them right</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-squares-four-fill style="color:var(--port-teal)" /> scheduling</div>
    <div style="font-size:23px; line-height:1.35">the <b>scheduler</b> bin-packs Pods onto nodes by their <b>resource requests &amp; limits</b></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-yellow)" /> control loops</div>
    <div style="font-size:23px; line-height:1.35">controllers constantly drive <b>actual state → desired state</b>: self-healing, rolling updates, <b>HPA autoscaling</b></div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> discovery</div>
    <div style="font-size:23px; line-height:1.35"><b>Services + DNS</b> give stable addresses as Pods come and go</div>
  </div>
</div>

<!-- The expert answer. The scheduler bin-packs Pods onto nodes based on their resource requests and limits. Then control loops — controllers — constantly compare actual state to your declared desired state and fix the gap: that's self-healing, rolling updates, and Horizontal Pod Autoscaling. And Services plus DNS provide stable addresses even as Pods come and go. You declare the desired state; Kubernetes makes reality match it. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(242,183,5,.16);border-color:rgba(242,183,5,.55);color:var(--port-yellow)"><ph-chat-circle-dots-fill /> Bonus · YOUR TURN</div>

<div class="port-display mt-8">In 2026, when would you still pick<br><span class="port-yellow">Swarm over Kubernetes</span> — and when not?</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">No answer from me. <span class="port-yellow">Make your case in the comments</span> — team size, scale, ops budget.</div>

<!-- Bonus question, unanswered. In 2026, when would you still pick Docker Swarm over Kubernetes — and when absolutely not? Make your case in the comments: think team size, scale, and ops budget. -->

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

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 9 — Kubernetes &amp; Security</div>

<!-- How many did you get? One or two solid, three good, four strong, five — hire this person. Drop your score and bonus answer, subscribe to learn Docker the easy way, and next is Part 9, Kubernetes and Security. -->
