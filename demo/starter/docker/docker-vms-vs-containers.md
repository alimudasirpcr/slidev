---
theme: default
title: "VMs vs Containers — Explained With Ships vs Boxes"
info: |
  ## VMs vs Containers — Explained With Ships vs Boxes
  Video 2 of Docker Explained series.
  A VM boots a whole second computer to run one app — a whole cargo ship for one box.
  Containers asked: why not just share the ship?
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

<div class="el-card deep mx-auto" style="max-width:780px; text-align:left">
  <div class="hd"><ph-boat-fill style="color:var(--port-yellow)" /> to run ONE 40&nbsp;MB app…</div>
  <div class="port-mono" style="font-size:27px; line-height:1.7">
    <div><span class="port-teal">virtual machine</span> <span class="port-dim">›</span> boots a whole <span class="port-rust">2 GB operating system</span> first</div>
    <div><span class="port-dim">›</span> a <b>second computer</b>, in software, just to run your app</div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-8">…why commission a whole <span class="port-yellow">ship</span><br>to move one <span class="port-yellow">box</span>?</div>

<div v-click class="port-sub mt-6">VMs vs Containers — Explained With Ships vs Boxes</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 2 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stick around for stop #4 — the line that separates people who "get" Docker from people who don't.</div>

<!--
To run one little forty-megabyte app, a virtual machine boots an entire two-gigabyte operating system first. It spins up a whole second computer, in software, just to run your program. Last video we packed our app into a box — a container. So here's the obvious question: why would you commission an entire cargo ship just to move one box? That's VMs versus Containers, explained with ships versus boxes. Welcome to Docker Explained, Video 2. Stick around for stop four — it's the one line that separates people who get Docker from people who don't.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on the water</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> a ship per shipment: what a VM really is</span>
  <span class="el-chip"><span class="el-badge">2</span> boxes share one ship: what a container really is</span>
  <div v-click><span class="el-chip warm"><span class="el-badge">3</span> the myth: "a container is a lightweight VM"</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the real answer: containers virtualize nothing</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: ship vs box</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: time a box vs a ship, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — ships and boxes — every idea maps to the harbor</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stop 4 is locked — it's the whole point of this video</div>

<!--
Six stops on the water. First, a ship per shipment — what a virtual machine really is. Second, boxes sharing one ship — what a container really is. Then the myth: that a container is just a lightweight VM. Stop four is locked — it's the real answer and the whole point of this video. Then a cheat sheet, and a live bonus where we time a box against a ship. One analogy throughout — ships and boxes.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-shipping-container-fill /> a container = your app, sealed in one standard box</span>
</div>

<div v-click class="port-display mt-10">But what's the box<br><span class="port-yellow">sitting on?</span></div>

<!--
Quick recap from last time: a container is your app, sealed into one standard box that runs the same way anywhere. But we never asked the next question — what is that box actually sitting on? What's underneath it? Answering that is the whole job of today's video.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the old way</div>

<h1>One whole ship per shipment</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor warm" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px"><ph-boat-fill /></div><div class="l"><b>a virtual machine</b>a full ship, built for one cargo</div></div>
</div>

<div v-click class="port-card">
  <ul class="port-list tight">
    <li><ph-engine-fill class="i-be" /> its own <b>engine</b> → its own full operating system</li>
    <li><ph-users-three-fill class="i-be" /> its own <b>crew</b> → its own kernel, running solo</li>
    <li><ph-gas-pump-fill class="i-be" /> its own <b>fuel</b> → RAM &amp; CPU reserved up front</li>
  </ul>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-info-fill /> a VM is a <b>whole computer, in software</b> — engine, crew, fuel and all</span>
</div>

<!--
Stop one, the old way: one whole ship per shipment. That's a virtual machine. To carry your cargo it brings its own engine — a complete operating system. Its own crew — its own kernel, running all by itself. And its own fuel — a chunk of RAM and CPU reserved up front, whether you use it or not. A virtual machine is a whole computer, in software: engine, crew, fuel, and all.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the old way</div>

<h1>A ship is heavy</h1>

<div v-click class="mt-8 flex justify-center gap-6">
  <div class="port-card deep" style="min-width:240px; text-align:center"><div class="port-stat" style="font-size:84px">GBs</div><div class="port-sub" style="font-size:28px">a full OS, per app</div></div>
  <div class="port-card deep" style="min-width:240px; text-align:center"><div class="port-stat" style="font-size:84px">minutes</div><div class="port-sub" style="font-size:28px">to boot, like docking a ship</div></div>
  <div class="port-card deep" style="min-width:240px; text-align:center"><div class="port-stat" style="font-size:84px">a few</div><div class="port-sub" style="font-size:28px">fit on one machine</div></div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill /> you wanted to move a box — and you built a <b>navy</b></span>
</div>

<!--
And a ship is heavy. Each virtual machine carries a full operating system, so it weighs gigabytes — per app. It takes minutes to boot, like docking and crewing a real ship. And because each one is so big, only a few fit on a single machine. Think about what that means: you wanted to move one box, and to do it you built an entire navy.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">10 apps on one server —<br>10 <span class="port-yellow">ships</span>, or 10 <span class="port-yellow">boxes</span> on one ship?</div>

<!--
Quick prediction. You need to run ten apps on one server. Do you launch ten separate ships — ten full operating systems — or do you drop ten boxes onto one ship they all share? Hold that thought, because the answer is the entire idea behind containers.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the new way</div>

<h1>Boxes share one ship</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-flow" style="gap:10px">
    <div class="port-container blue" style="min-width:130px; padding:18px 20px"><div class="ttl" style="font-size:24px">box</div></div>
    <div class="port-container rust" style="min-width:130px; padding:18px 20px"><div class="ttl" style="font-size:24px">box</div></div>
    <div class="port-container" style="min-width:130px; padding:18px 20px"><div class="ttl" style="font-size:24px">box</div></div>
  </div>
</div>

<div v-click class="port-card teal">
  <div class="hd"><ph-engine-fill style="color:var(--port-teal)" /> one engine, shared</div>
  <div style="font-size:29px; line-height:1.45">all the boxes ride <b>one ship</b> and share its <b>one engine</b> — that engine is the <span class="port-teal">host's kernel</span>, already running.</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-check-circle-fill class="port-good" /> no second ship per box — they share the one that's already at sea</span>
</div>

<!--
Stop two, the new way: boxes share one ship. Instead of a ship per app, you drop all your boxes onto one ship — that ship is your actual machine, the host. And here's the key: they all share its one engine. That engine is the host's kernel — the core of the operating system — and it's already running. So there's no second ship per box. No second operating system to boot. They just share the one that's already at sea.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Side by side <span class="el-badge ghost">01</span></div>

<h1>The same machine, two ways</h1>

<div class="grid grid-cols-2 gap-8 mt-6">

<div v-click class="port-card warm">
  <div class="hd"><ph-boat-fill style="color:var(--port-rust)" /> Virtual machines</div>
  <div class="port-mono" style="font-size:23px; line-height:1.5; display:flex; flex-direction:column; gap:6px">
    <div style="display:flex; gap:6px"><span style="flex:1; background:rgba(215,89,63,.18); border:1px solid rgba(215,89,63,.4); border-radius:6px; padding:6px 10px">App + OS</span><span style="flex:1; background:rgba(215,89,63,.18); border:1px solid rgba(215,89,63,.4); border-radius:6px; padding:6px 10px">App + OS</span><span style="flex:1; background:rgba(215,89,63,.18); border:1px solid rgba(215,89,63,.4); border-radius:6px; padding:6px 10px">App + OS</span></div>
    <div style="background:var(--port-deep); border:1px solid var(--port-line); border-radius:6px; padding:6px 10px; text-align:center">Hypervisor</div>
    <div style="background:var(--port-deep); border:1px solid var(--port-line); border-radius:6px; padding:6px 10px; text-align:center">Host hardware</div>
  </div>
  <div class="port-small mt-2" style="color:var(--port-dim)">a full OS repeated for every app</div>
</div>

<div v-click class="port-card teal">
  <div class="hd"><ph-shipping-container-fill style="color:var(--port-teal)" /> Containers</div>
  <div class="port-mono" style="font-size:23px; line-height:1.5; display:flex; flex-direction:column; gap:6px">
    <div style="display:flex; gap:6px"><span style="flex:1; background:rgba(47,179,163,.18); border:1px solid rgba(47,179,163,.4); border-radius:6px; padding:6px 10px">App</span><span style="flex:1; background:rgba(47,179,163,.18); border:1px solid rgba(47,179,163,.4); border-radius:6px; padding:6px 10px">App</span><span style="flex:1; background:rgba(47,179,163,.18); border:1px solid rgba(47,179,163,.4); border-radius:6px; padding:6px 10px">App</span></div>
    <div style="background:var(--port-deep); border:1px solid var(--port-line); border-radius:6px; padding:6px 10px; text-align:center">Docker engine</div>
    <div style="background:rgba(47,179,163,.12); border:1px solid rgba(47,179,163,.3); border-radius:6px; padding:6px 10px; text-align:center">Host OS — one shared kernel</div>
    <div style="background:var(--port-deep); border:1px solid var(--port-line); border-radius:6px; padding:6px 10px; text-align:center">Host hardware</div>
  </div>
  <div class="port-small mt-2" style="color:var(--port-dim)">one OS, shared by every app</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> the VM <b>repeats the whole operating system</b> per app — the container <b>shares</b> it</span>
</div>

<!--
Here's the same machine drawn two ways. On the left, virtual machines: every app sits on top of its own full operating system, those stack on a hypervisor, and the hypervisor sits on the hardware. The operating system is repeated for every single app. On the right, containers: the apps sit on the Docker engine, which sits on one host operating system — a single shared kernel — on the hardware. Same apps, but the operating system is shared, not copied. That one difference — repeat the OS versus share the OS — is the whole story.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the new way</div>

<h1>Seconds, not minutes</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card warm" style="text-align:center"><div class="hd" style="justify-content:center"><ph-boat-fill style="color:var(--port-rust)" /> a ship</div><div class="port-stat" style="font-size:72px">~30–60s</div><div class="port-sub" style="font-size:27px">boot a whole OS, every time</div></div>
  <div v-click class="port-card teal" style="text-align:center"><div class="hd" style="justify-content:center"><ph-shipping-container-fill style="color:var(--port-teal)" /> a box</div><div class="port-stat" style="font-size:72px">&lt; 1s</div><div class="port-sub" style="font-size:27px">engine's already running — just start</div></div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip good"><ph-stack-fill /> same hardware → a <b>handful</b> of ships, or <b>hundreds</b> of boxes</span>
</div>

<!--
And that's why containers feel like magic: seconds, not minutes. A ship — a virtual machine — takes thirty to sixty seconds to start, because it boots a whole operating system every time. A box starts in under a second, because the engine is already running — it just starts your process. Same hardware: you fit a handful of ships, or hundreds of boxes.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #4</div>

<div v-click class="port-display mt-8">So a container is just<br>a tiny, lightweight <span class="port-yellow">VM</span>… right?</div>

<!--
So here we are at the locked stop, number four. The natural conclusion: a container is just a tiny, lightweight virtual machine. A smaller ship. That sounds right — and it's exactly the thing to get straight. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 4</div>

<h1>"A container is a lightweight VM"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"A container is just a smaller virtual machine."</b></div>
    <div class="el-body">It feels true — both isolate apps and both feel "boxed off."</div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">A VM <b>virtualizes hardware</b> and runs <b>its own kernel</b> — a real second ship.</div>
    <div class="el-body">A container <span class="port-yellow">virtualizes nothing</span>. It shares the host's kernel and just fences off your app. That's why it starts in <b>milliseconds, not minutes</b>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> unlocked: a container virtualizes nothing — it shares the one engine</span>
</div>

<!--
Here's the myth: a container is just a smaller virtual machine. It feels true, because both isolate your app and both feel boxed off. But here's the reality. A virtual machine virtualizes hardware and runs its own kernel — it really is a second ship, with its own engine. A container virtualizes nothing. There is no second engine. It shares the host's one kernel and simply fences off your app from the others. That is exactly why it starts in milliseconds instead of minutes — there's no ship to build. That unlocks stop four: a container virtualizes nothing; it shares the one engine.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>The trade-off</div>

<h1>So why do ships still exist?</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card warm">
    <div class="hd"><ph-boat-fill style="color:var(--port-rust)" /> the ship's hull</div>
    <div style="font-size:28px; line-height:1.4">heavy, but a <b>hard wall</b>: its own kernel means stronger isolation — run untrusted or very different systems safely.</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-shipping-container-fill style="color:var(--port-teal)" /> the box walls</div>
    <div style="font-size:28px; line-height:1.4">light and fast, a <b>softer wall</b>: shares the engine. Good enough for most apps — and far cheaper to run hundreds.</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-info-fill /> it's rarely either/or — in the cloud you usually run <b>boxes on a ship</b></span>
</div>

<!--
So if boxes are so much lighter, why do ships still exist? Because the weight buys you something: isolation. The ship's hull is heavy, but it's a hard wall — its own kernel means stronger separation, which matters for untrusted code or wildly different systems. The box walls are light and fast — a softer wall that shares the engine — but they're good enough for most apps and far cheaper to run by the hundred. And honestly, it's rarely either-or: in the cloud, you usually run boxes on a ship — containers inside a VM. They're partners, not enemies.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Ship <span class="port-yellow">vs</span> Box</div>

<div class="port-sub mt-4">virtual machine vs container, on one screen</div>

<div class="mt-7" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <table class="port-table">
    <thead><tr><th></th><th>Ship · VM</th><th>Box · Container</th></tr></thead>
    <tbody>
      <tr v-click><td class="who">weight</td><td class="band">whole OS — GBs</td><td class="band">shares OS — MBs</td></tr>
      <tr v-click><td class="who">boot</td><td class="band">minutes</td><td class="band">milliseconds</td></tr>
      <tr v-click><td class="who">isolation</td><td class="band">hardware-level (strong)</td><td class="band">process-level (light)</td></tr>
      <tr v-click><td class="who">density</td><td class="band">a few per machine</td><td class="band">hundreds per machine</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="port-sub mt-6">pause and screenshot this — your ship-vs-box decoder</div>

<!--
Here's your decoder ring — ship versus box on one screen. Weight: a VM carries a whole operating system, gigabytes; a container shares the OS, megabytes. Boot: minutes versus milliseconds. Isolation: a VM is hardware-level and strong; a container is process-level and light. Density: a few VMs per machine, or hundreds of containers. Pause and screenshot this one.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Time a box, live</h1>

<div class="el-card deep mt-6" style="max-width:840px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:25px; line-height:1.7">
    <div><span class="port-dim">$</span> <span class="port-yellow">time</span> docker run <span class="port-good">alpine</span> echo hi</div>
    <div v-click><span class="port-ink" style="color:var(--port-ink)">hi</span></div>
    <div v-click><span class="port-teal">real</span> 0m0.7s <span class="port-dim">— box dropped on the ship in under a second</span></div>
    <div v-click class="mt-2"><span class="port-dim"># the same OS booting as a VM:</span> <span class="port-rust">~30–60s</span></div>
    <div v-click><span class="port-good">✓ same isolation job — ~50× faster to start</span></div>
  </div>
</div>

<!--
Let's prove it. We run: time docker run alpine echo hi. Alpine is a tiny Linux box. Out comes hi — and look at the clock: zero point seven seconds, start to finish. The box was dropped on the ship in under a second. Now compare: booting that same Linux as a full virtual machine takes thirty to sixty seconds. Same isolation job, roughly fifty times faster to start.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>Why it was instant</h1>

<div v-click class="port-card good mt-6" style="max-width:820px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-engine-fill class="i-ok" /> no operating system to boot — the engine was <b>already running</b></li>
    <li><ph-package-fill class="i-ok" /> Docker just <b>started your process</b> inside a fenced-off box</li>
    <li><ph-x-circle-fill class="i-ok" /> nothing was virtualized — no second ship was ever built</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">the ship was already at sea — <b style="color:var(--port-ink)">we just dropped a box on it</b></div>

<!--
Why was it instant? Three reasons. There was no operating system to boot — the engine, the host kernel, was already running. Docker just started your process inside a fenced-off box. And nothing was virtualized — no second ship was ever built. In one line: the ship was already at sea, and we just dropped a box onto it.
-->

---
class: port-deck center
---

<div class="port-flow mt-10">
  <div class="port-actor warm"><div class="e"><ph-boat-fill /></div><div class="l"><b>VM</b>ships the whole computer</div></div>
  <div class="port-arrow"></div>
  <div class="port-container"><div class="id">1×</div><div class="ttl">container</div></div>
  <div class="port-actor good"><div class="e"><ph-package-fill /></div><div class="l"><b>ships just the app</b></div></div>
</div>

<div class="port-display mt-12">A VM ships a whole computer.<br>A container ships <span class="port-yellow">just the app.</span></div>

<!--
So here's the whole video in one picture. A virtual machine ships a whole computer — engine, crew, fuel, and your app. A container ships just the app, and shares the engine that's already running. That's the difference, and it's why the world moved to boxes.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 2 · VMs vs Containers — Explained With Ships vs Boxes</div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">Containers share the host's <span class="port-yellow">one engine</span> — so what's the catch?</div>
  <div class="port-sub mt-2">Guess the trade-off in the comments — next video proves you right or wrong.</div>
</div>

<div v-click class="port-sub mt-8">next video: What a Container Really Is — Explained With a Sealed Cargo Box</div>

<!--
Challenge before you go: containers all share the host's one engine — so what's the catch? What do you give up for all that speed? Drop your guess in the comments. Next video we crack open the box and look inside — what a container really is, explained with a sealed cargo box. We'll see exactly how one process gets fenced off to think it owns the whole ship. See you on the dock.
-->
