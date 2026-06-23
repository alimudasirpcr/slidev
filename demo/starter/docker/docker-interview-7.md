---
theme: default
title: "Docker Interview Questions · Part 7 — Compose, Volumes & Data"
info: |
  ## Docker Interview Questions · Part 7 — Compose, Volumes & Data
  Docker Explained series — interview special (7 of 10). Questions sourced from DataCamp's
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 7 of 10</div>

<div class="port-display port-kinetic mt-4">Part 7<br><span class="port-yellow">Compose, Volumes &amp; Data</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!-- Part seven: Compose, volumes and data — how multi-container apps run and how data survives. Pause and answer each question out loud before the reveal. Stay to the end for a bonus question I won't answer, just for the comments. -->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">Why do we use <span class="port-yellow">volumes</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question one, very easy: why do we use volumes in Docker? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>To keep data after the container is gone</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-floppy-disk-fill style="color:var(--port-yellow)" /> persistence</div>
    <div style="font-size:26px; line-height:1.45">a volume lives <b>outside</b> the container's writable layer — so data <b>survives</b> stop, rm &amp; rebuild</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-share-network-fill style="color:var(--port-teal)" /> sharing &amp; speed</div>
    <div style="font-size:26px; line-height:1.45">can be <b>shared</b> between containers and has <b>better I/O</b> than the writable layer</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-cube-fill /> the container is disposable — the <b>volume</b> keeps your data</span>
</div>

<!-- We use volumes to keep data alive after a container is gone. A volume lives outside the writable layer, so data survives stop, rm, and rebuild; it can be shared between containers and has better I/O. The container is disposable; the volume keeps your data. -->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8"><span class="port-yellow">Compose</span> vs <span class="port-yellow">Dockerfile</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question two, easy: what is Docker Compose, and how is it different from a Dockerfile? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Dockerfile builds one image; Compose runs many</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-file-text-fill style="color:var(--port-teal)" /> Dockerfile</div>
    <div style="font-size:24px; line-height:1.4">a recipe that <b>builds a single image</b> → <code>docker build</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> Compose</div>
    <div style="font-size:24px; line-height:1.4">a <code>compose.yaml</code> that <b>runs a multi-service app</b> — services, networks, volumes → <code>docker compose up</code></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> <b>build</b> an image with a Dockerfile · <b>run</b> the whole app with Compose</span>
</div>

<!-- A Dockerfile is a recipe that builds one image with docker build. Compose is a YAML file that runs a whole multi-service app — wiring services, networks, and volumes — with docker compose up. You build an image with a Dockerfile; you run the app with Compose. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8"><span class="port-yellow">Bind mounts</span> vs <span class="port-yellow">volumes</span> —<br>and why prefer volumes?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question three, medium: bind mounts vs volumes — and why do we prefer volumes? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Bind mount = a host path; volume = Docker-managed</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-folder-open-fill style="color:var(--port-dim)" /> bind mount</div>
    <div style="font-size:24px; line-height:1.4">maps an <b>exact host path</b> in — great for <b>dev live-reload</b>, but host-dependent &amp; a security risk</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-database-fill style="color:var(--port-teal)" /> volume</div>
    <div style="font-size:24px; line-height:1.4"><b>Docker-managed</b> storage — portable, decoupled from the host, easy to back up</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="mk port-good">✓</span> dev → bind mount · <b>prod data → named volume</b></span>
</div>

<!-- A bind mount maps an exact host path into the container — perfect for dev live-reload, but it's tied to the host layout and is a security risk. A volume is Docker-managed: portable, decoupled, easy to back up. Best practice: bind mounts for dev, named volumes for production data. -->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Those were the warm-ups. If you call yourself a Docker engineer, you should answer the last two — where juniors and pros split. Difficulty's jumping. -->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">How do you <span class="port-yellow">scale services</span><br>with Docker Compose?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!-- Question four, hard: how do you scale services with Docker Compose? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Run more replicas — for stateless services</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-copy-fill style="color:var(--port-teal)" /> the command</div>
    <div style="font-size:23px; line-height:1.4"><code>docker compose up --scale web=3</code> · or <code>deploy.replicas</code> in the YAML</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> the caveats</div>
    <div style="font-size:23px; line-height:1.4"><b>stateless only</b> · put a <b>reverse proxy / load balancer</b> in front · don't hard-code host ports</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-gauge-fill style="color:var(--port-yellow)" /> the honest limit</div>
    <div style="font-size:23px; line-height:1.4">Compose scales on <b>command</b>, not on load — no auto-scaling (use Swarm/k8s for that)</div>
  </div>
</div>

<!-- You scale with docker compose up dash dash scale web equals 3, or deploy-replicas in YAML. Caveats: only for stateless services, put a reverse proxy or load balancer in front, and don't hard-code host ports. The honest limit: Compose scales on command, not on load — there's no auto-scaling; that's Swarm or Kubernetes. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">Migrate a <span class="port-yellow">stateful</span> container<br>to a new server — no data loss?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert scenario. answer out loud before the reveal</div>

<!-- Question five, very hard, a scenario: migrate a stateful container — say WordPress — to a new server with zero data loss. How? Pause and answer. -->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Move the volumes, not the container</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-target-fill style="color:var(--port-teal)" /> the state lives in volumes + the DB</div>
    <div style="font-size:22px; line-height:1.35">back up <b>both</b>: the files volume (uploads) <b>and</b> a database dump (e.g. <code>mysqldump</code>)</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-list-numbers-fill style="color:var(--port-rust)" /> the procedure</div>
    <div style="font-size:22px; line-height:1.35">stop → <b>snapshot the volume</b> (<code>docker run --volumes-from … tar</code>) → <code>scp</code> to new host → <b>restore</b> into a fresh volume → <code>compose up</code> → <b>verify</b></div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> the principle</div>
    <div style="font-size:22px; line-height:1.35">the container is disposable — you migrate the <b>data</b>, then re-create the container from the image</div>
  </div>
</div>

<!-- The expert answer. The state isn't in the container — it's in the volumes and the database. So back up both: the files volume and a database dump like mysqldump. Procedure: stop the app, snapshot the volume by running a helper container with volumes-from that tars it out, scp it to the new host, restore into a fresh volume, bring it up with compose, and verify. The principle: the container is disposable — you migrate the data, then re-create the container from the image. -->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(242,183,5,.16);border-color:rgba(242,183,5,.55);color:var(--port-yellow)"><ph-chat-circle-dots-fill /> Bonus · YOUR TURN</div>

<div class="port-display mt-8">Back up &amp; restore a single named volume —<br>what are the <span class="port-yellow">exact commands</span>?</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">No answer from me. <span class="port-yellow">Comment your exact commands</span> — the cleanest one-liner wins a pin.</div>

<!-- Bonus question, and I'm not answering it. Back up and restore a single named volume — what are the exact commands? Comment your approach; the cleanest one-liner gets pinned. -->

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

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 8 — Swarm &amp; Orchestration</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your score and bonus answer below, subscribe to learn Docker the easy way, and next is Part 8, Swarm and Orchestration. -->
