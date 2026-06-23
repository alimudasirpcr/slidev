---
theme: default
title: "Docker Interview Questions · Part 3 — Data & Networking"
info: |
  ## Docker Interview Questions · Part 3 — Data & Networking
  Docker Explained series — interview special (3 of 5).
  Five most-asked Docker data & networking interview questions, escalating from very easy to very hard.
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 3 of 5</div>

<div class="port-display port-kinetic mt-4">Part 3<br><span class="port-yellow">Data &amp; Networking</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
Welcome to part three of the Docker interview pack: data and networking. Five of the most-asked questions about where your data lives and how containers talk — climbing from very easy to genuinely hard. Same rules: one slide is the question, the next is the answer, so when you see a question, pause and answer it out loud before I reveal it. The first three are warm-ups. The last two are where real Docker engineers earn their title. Let's see how far you get.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">You write data inside a running container,<br>then <span class="port-yellow">delete</span> the container. What happens to the data?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy. You write some data inside a running container, then you delete that container. What happens to the data? Pause here and answer it out loud before I show the answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>It's gone — the writable layer dies with the container</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-trash-fill style="color:var(--port-yellow)" /> the writable layer is ephemeral</div>
    <div style="font-size:26px; line-height:1.45">a container's <b>thin writable layer</b> is created with it and <b>destroyed</b> with it — data written there does not survive</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-floppy-disk-fill style="color:var(--port-teal)" /> to keep data, store it outside</div>
    <div style="font-size:26px; line-height:1.45">persist anything you care about <b>outside the container</b> — in a <b>volume</b></div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-cube-fill /> delete the box → its scribbles go with it</span>
</div>

<!--
The answer. The data is gone. A container has a thin writable layer that's created when the container starts and destroyed when the container is removed — anything you wrote there goes with it. If you want data to survive, you store it outside the container, in a volume. The one-liner: delete the box and its scribbles go with it. That's question one.
-->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">What's the difference between a<br><span class="port-yellow">volume</span> and a <span class="port-yellow">bind mount</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What's the difference between a named volume and a bind mount? Both keep data alive past the container, but they're not the same thing. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Named volume = Docker-managed · bind mount = a host path</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-database-fill style="color:var(--port-teal)" /> named volume</div>
    <div style="font-size:24px; line-height:1.4"><b>managed by Docker</b> — best for databases &amp; app data, portable across hosts</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-folder-open-fill style="color:var(--port-yellow)" /> bind mount</div>
    <div style="font-size:24px; line-height:1.4">maps a <b>specific host folder</b> in — best for local dev: edit code on the host, see it live</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-magnifying-glass-fill /> the tell — a <b>name</b> → volume · a <b>path</b> (<code>./</code> or <code>/</code>) → bind mount</span>
</div>

<!--
The answer. A named volume is managed by Docker — Docker decides where on disk it lives, and it's the right choice for databases and application data because it's portable and easy to back up. A bind mount maps a specific folder from your host machine into the container — it's the right choice for local development, where you edit code on the host and want the container to see the changes live. The quick tell: if the left side of the mount is a name, it's a volume; if it's a path starting with dot-slash or slash, it's a bind mount. That's question two.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8">How do two containers<br><span class="port-yellow">talk to each other</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. How do two containers talk to each other? This is where networking interviews start filtering. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Same user-defined network → reach by name (DNS)</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-network-fill style="color:var(--port-teal)" /> put them on one network</div>
    <div style="font-size:24px; line-height:1.4">attach both containers to the <b>same user-defined network</b></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-address-book-fill style="color:var(--port-yellow)" /> resolve by name</div>
    <div style="font-size:24px; line-height:1.4">Docker's <b>built-in DNS</b> resolves container / service names — <b>no IPs</b> needed</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> the DEFAULT bridge gives <b>no name DNS</b> — <code>docker network create</code> your own</span>
</div>

<!--
The answer. You put both containers on the same user-defined network. Once they're on it, Docker's built-in DNS lets them reach each other by container or service name — so your app can connect to a host called db instead of chasing a changing IP address. The catch that earns the point: the default bridge network does not give you name-based DNS — you have to create your own network with docker network create, or let Docker Compose do it for you. Nail that and you've cleared the warm-ups.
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

<div class="port-display mt-8">What's the difference between <span class="port-yellow">-p</span> and <span class="port-yellow">EXPOSE</span>,<br>and bridge vs host networking?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What's the difference between publishing a port with dash-p and the EXPOSE instruction — and while you're at it, bridge versus host networking? This is a real engineer's question. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>EXPOSE documents · -p actually opens the gate</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card">
    <div class="hd"><ph-note-fill style="color:var(--port-dim)" /> EXPOSE is documentation only</div>
    <div style="font-size:23px; line-height:1.4">it records which port the app listens on — it <b>opens nothing</b> by itself</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> -p actually maps the port</div>
    <div style="font-size:23px; line-height:1.4"><code>-p 8080:80</code> maps a <b>host port to the container</b> so the outside world can reach it</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-network-fill style="color:var(--port-rust)" /> bridge vs host</div>
    <div style="font-size:23px; line-height:1.4"><b>bridge</b> (default) = each container its own network namespace behind a NAT'd virtual bridge · <b>host</b> shares the host's stack (faster, no isolation, Linux-only)</div>
  </div>
</div>

<!--
The answer. EXPOSE is documentation only — it records which port your application listens on inside the image, but it doesn't open or publish anything by itself. To actually let the outside world in, you publish with dash-p: dash-p 8080 colon 80 maps a port on the host to a port in the container. On networking modes: bridge is the default — every container gets its own network namespace and sits behind a NAT'd virtual bridge, isolated from the host. Host networking, by contrast, shares the host's network stack directly — it's faster and skips the NAT, but you lose network isolation, and it's Linux-only. If you can separate documentation from publishing, and explain the bridge-versus-host trade-off, you've answered like a pro.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">Under the hood, how does container<br><span class="port-yellow">networking</span> actually work?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. Under the hood, how does container networking actually work? No analogies; they want the real Linux mechanics — namespaces, virtual interfaces, bridges, and iptables. Pause, and give it your best shot.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Net namespace + veth pair + docker0 bridge + iptables</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> network namespace — its own stack</div>
    <div style="font-size:22px; line-height:1.35">each container gets its own <b>network namespace</b> — its own interfaces, routes &amp; ports</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-plugs-connected-fill style="color:var(--port-yellow)" /> veth pair + docker0 bridge</div>
    <div style="font-size:22px; line-height:1.35">a <b>veth pair</b> connects <code>eth0</code> inside the container to the <b>docker0 bridge</b> on the host, which routes between containers</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-shuffle-fill style="color:var(--port-rust)" /> iptables — NAT &amp; port forwarding</div>
    <div style="font-size:22px; line-height:1.35">outbound traffic is <b>NAT'd</b> (masquerade) · published ports are <b>DNAT</b> rules forwarding <code>host:port → container:port</code></div>
  </div>
  <div class="port-card">
    <div class="hd"><ph-address-book-fill style="color:var(--port-dim)" /> built-in DNS</div>
    <div style="font-size:22px; line-height:1.35">on user-defined networks, an embedded <b>DNS server</b> resolves names to container IPs</div>
  </div>
</div>

<!--
The expert answer. Each container gets its own network namespace — its own set of interfaces, routing table, and ports, fully isolated from the host. To connect it, Docker creates a veth pair: a virtual ethernet cable with two ends. One end becomes eth0 inside the container's namespace; the other end plugs into the docker0 bridge on the host, which acts like a virtual switch and routes traffic between containers. Then iptables does the plumbing: outbound traffic from containers is NAT'd — masqueraded behind the host's IP — and every published port is a DNAT rule that forwards host colon port to container colon port. Finally, on user-defined networks, Docker runs an embedded DNS server that resolves container and service names to their current IPs. Namespace, veth pair, docker0 bridge, iptables, and DNS — say that, and you're interviewing as a Docker engineer.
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

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 4 — Production &amp; Ops</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the internals — honestly, hire this person. Drop your score in the comments, and tell me which question you'd like explained in full. Every one of these has a complete episode in the Docker Explained series. To learn Docker the easy way, subscribe to the channel. And next up in this pack is Part 4 — Production and Ops.
-->
