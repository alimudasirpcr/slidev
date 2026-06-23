---
theme: default
title: "Docker Interview Questions · Part 9 — Kubernetes & Security"
info: |
  ## Docker Interview Questions · Part 9 — Kubernetes & Security
  Docker Explained series — interview special (9 of 10). Questions sourced from DataCamp's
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 9 of 10</div>

<div class="port-display port-kinetic mt-4">Part 9<br><span class="port-yellow">Kubernetes &amp; Security</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!-- Part nine: Kubernetes and security — where Docker meets the orchestrator, and how to keep it safe. Pause and answer each out loud before the reveal; stay for the unanswered bonus question. -->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8"><span class="port-yellow">Docker</span> vs <span class="port-yellow">Kubernetes</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question one, very easy: what is the primary difference between Docker and Kubernetes? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Docker makes containers; K8s runs them at scale</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-cube-fill style="color:var(--port-yellow)" /> Docker</div>
    <div style="font-size:26px; line-height:1.45"><b>builds &amp; runs</b> containers — mostly on a single host</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-steering-wheel-fill style="color:var(--port-teal)" /> Kubernetes</div>
    <div style="font-size:26px; line-height:1.45"><b>orchestrates</b> many containers across a <b>cluster</b> — scaling, scheduling, self-healing</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> not rivals — Docker <b>makes</b> the container, Kubernetes <b>runs</b> it at scale</span>
</div>

<!-- Docker builds and runs containers, mostly on one host. Kubernetes orchestrates many containers across a cluster — scaling, scheduling, self-healing. They're not rivals: Docker makes the container, Kubernetes runs it at scale. -->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">What is a <span class="port-yellow">Pod</span>,<br>vs a container?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question two, easy: what is a Pod, and how is it different from a container? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>A Pod wraps one or more containers</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-package-fill style="color:var(--port-teal)" /> Pod</div>
    <div style="font-size:24px; line-height:1.4">k8s' <b>smallest deployable unit</b> — 1+ containers that <b>share a network (IP) &amp; storage</b>, scheduled together</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-cube-fill style="color:var(--port-yellow)" /> container</div>
    <div style="font-size:24px; line-height:1.4">the app itself — in k8s you don't deploy bare containers, you deploy <b>Pods</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-package-fill /> container = the app · Pod = the Kubernetes wrapper around it</span>
</div>

<!-- A Pod is Kubernetes' smallest deployable unit: one or more containers that share a network IP and storage and are scheduled together. A container is the app itself. In Kubernetes you don't deploy bare containers — you deploy Pods. Container is the app; the Pod is the wrapper around it. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">Why do containers need<br><span class="port-yellow">health checks</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question three, medium: why do containers need health checks? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>"Running" doesn't mean "working"</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-heartbeat-fill style="color:var(--port-teal)" /> liveness</div>
    <div style="font-size:24px; line-height:1.4">is it <b>alive</b>? if it's hung, <b>restart it</b> automatically</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-traffic-signal-fill style="color:var(--port-yellow)" /> readiness</div>
    <div style="font-size:24px; line-height:1.4">is it <b>ready for traffic</b>? <b>hold requests</b> until it says yes</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-warning-fill /> a container can be <b>up but broken</b> — a health check detects it and the orchestrator reacts</span>
</div>

<!-- Because running doesn't mean working — a container can be up but hung, or up but not ready for traffic. A liveness check asks "is it alive?" and restarts it if not. A readiness check asks "is it ready for requests?" and holds traffic until yes. Health checks let the orchestrator detect a broken container and react. -->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Warm-ups done. The last two are where juniors and pros split. Difficulty's jumping. -->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">Managing <span class="port-yellow">secrets</span> in<br>Docker &amp; Kubernetes?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question four, hard: how do you manage sensitive data like passwords in Docker and Kubernetes? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Never bake them in — inject at runtime</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-whale-fill style="color:var(--port-teal)" /> Docker</div>
    <div style="font-size:23px; line-height:1.4">BuildKit <b>build secrets</b> · Swarm <code>docker secret</code> · runtime <b>env from a vault</b> — never <code>COPY</code> a secret into a layer</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-key-fill style="color:var(--port-yellow)" /> Kubernetes</div>
    <div style="font-size:23px; line-height:1.4"><b>Secret objects</b> mounted as env or volumes · integrate <b>Vault / cloud secret managers</b> · enable <b>encryption at rest</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> a secret in a layer <b>persists in image history</b> even if later deleted</span>
</div>

<!-- The rule: never bake secrets into the image — inject them at runtime. In Docker, use BuildKit build secrets, Swarm's docker secret, or runtime environment from a vault; never COPY a secret into a layer. In Kubernetes, use Secret objects mounted as env or volumes, integrate Vault or a cloud secret manager, and enable encryption at rest. Remember: a secret baked into a layer persists in the image history even if a later step deletes it. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">Three best practices to keep<br>a container <span class="port-yellow">safe</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!-- Question five, very hard: name three best practices to keep a Docker container safe. Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Small base · non-root · scanned &amp; no secrets</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> 1 · the image</div>
    <div style="font-size:22px; line-height:1.35">slim / trusted base, <b>pinned by digest</b>, and <b>scanned</b> (Trivy / Docker Scout)</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-user-fill style="color:var(--port-rust)" /> 2 · the runtime</div>
    <div style="font-size:22px; line-height:1.35">run as a <b>non-root <code>USER</code></b>, <b>drop capabilities</b>, read-only FS, restrict syscalls with <b>seccomp / AppArmor</b></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-key-fill style="color:var(--port-yellow)" /> 3 · the secrets</div>
    <div style="font-size:22px; line-height:1.35"><b>no secrets in layers</b>, least-privilege access, keep base images patched</div>
  </div>
</div>

<!-- The expert answer, three areas. One, the image: a slim, trusted base, pinned by digest, and scanned with Trivy or Docker Scout. Two, the runtime: run as a non-root USER, drop the Linux capabilities you don't need, use a read-only filesystem, and restrict syscalls with seccomp or AppArmor. Three, the secrets: never bake them into layers, use least-privilege access, and keep your base images patched. Small base, non-root, scanned, and no secrets — that's the checklist. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(242,183,5,.16);border-color:rgba(242,183,5,.55);color:var(--port-yellow)"><ph-chat-circle-dots-fill /> Bonus · YOUR TURN</div>

<div class="port-display mt-8">Keep secrets out of your image layers<br><span class="port-yellow">AND</span> out of your Git history — how?</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">No answer from me. <span class="port-yellow">Comment your exact setup</span> — tools, flags, the works.</div>

<!-- Bonus question, unanswered. How do you keep secrets out of your image layers and out of your Git history at the same time? Comment your exact setup — the tools, the flags, all of it. -->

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

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 10 — Networking &amp; Real-World Scenarios</div>

<!-- How many did you get? One or two solid, three good, four strong, five — hire this person. Drop your score and bonus answer, subscribe to learn Docker the easy way, and next is the finale, Part 10 — Networking and Real-World Scenarios. -->
