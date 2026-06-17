---
theme: default
title: "Docker Compose — Explained With a Fleet Manifest"
info: |
  ## Docker Compose — Explained With a Fleet Manifest
  Video 11 of Docker Explained series.
  A real app is a convoy of boxes — web + db + cache. Instead of ordering each box by hand,
  you write ONE fleet manifest (docker-compose.yml) describing the whole convoy and launch
  it with one word: up. Compose is declarative convenience, not orchestration.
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

<div class="el-card deep mx-auto" style="max-width:860px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-rust)" /> one app, by hand</div>
  <div class="port-mono" style="font-size:20px; line-height:1.6">
    <div><span class="port-dim">$</span> docker network create appnet</div>
    <div><span class="port-dim">$</span> docker volume create dbdata</div>
    <div><span class="port-dim">$</span> docker run -d --network appnet --name db -v dbdata:/… postgres</div>
    <div><span class="port-dim">$</span> docker run -d --network appnet --name web -p 8080:80 myapp</div>
    <div><span class="port-rust"># …and you do this every single time</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">One file.<br>One word: <span class="port-yellow">up.</span></div>

<div v-click class="port-sub mt-6">Docker Compose — Explained With a Fleet Manifest</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 11 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #4 — the mental shift from "type the steps" to "describe the result."</div>

<!--
Look at what it takes to run one real app by hand. Create a network. Create a volume. Run the database with the right network, name, and volume. Run the web app with the network, a name, and a published port. Four commands, in the right order, with the right flags — and you do this every single time you bring the app up. It's tedious and easy to get wrong. Docker Compose replaces that whole pile with one file and one word: up. This is Docker Compose, explained with a fleet manifest. Welcome to Docker Explained, Video 11. And stay for stop four — the mental shift from typing the steps to simply describing the result.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on the fleet manifest</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the convoy: one app is many boxes</span>
  <span class="el-chip"><span class="el-badge">2</span> the fleet manifest: <code>docker-compose.yml</code></span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> Compose wires the whole fleet for you</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> <code>up</code>, <code>down</code> &amp; the declarative idea</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "Compose replaces Docker"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: a whole stack online in one command</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a single fleet manifest describing the whole convoy</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 4 and 5 are locked — what Compose really is, and really isn't</div>

<!--
Six stops on the fleet manifest. One: the convoy — why one app is actually many boxes. Two: the fleet manifest itself, the docker-compose.yml file. Three: how Compose wires the whole fleet together for you. Stop four is locked: up, down, and the declarative idea behind them. Stop five is locked too: the myth that Compose replaces Docker. Then a cheat sheet and a live demo where a whole stack comes online with one command. One analogy throughout: a single fleet manifest describing the entire convoy.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-road-horizon-fill /> roads connect boxes · a gate lets the world in</span>
</div>

<div v-click class="port-display mt-10">That was a <span class="port-yellow">pile of commands</span> for one app.<br>What if one file did it all?</div>

<!--
Last video we connected boxes with networks and opened a gate with dash p. But getting there took a real pile of commands — create the network, run each box with the right names and flags, in the right order. And that was a tiny app with two boxes. Add a cache, a worker, a queue, and it spirals. So here's the obvious question we ended on: what if one file could describe the whole thing, and one command could bring it all up? That's exactly what Compose does.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the convoy</div>

<h1>One app is a convoy of boxes</h1>

<div class="port-flow mt-10 gap-5">
  <div v-click class="port-container teal"><div class="id">:80</div><div class="ttl">web</div></div>
  <div v-click class="port-container blue"><div class="id">:5432</div><div class="ttl">db</div></div>
  <div v-click class="port-container rust"><div class="id">:6379</div><div class="ttl">cache</div></div>
</div>

<div v-click class="mt-10 flex justify-center">
  <span class="el-chip"><ph-boat-fill /> a real app = several boxes that must <b>find each other &amp; start in order</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> ordering all of them by hand is where the headache lives</span>
</div>

<!--
Stop one: the convoy. One box is rarely a whole app. A real application is usually several boxes working together — a web server out front, a database holding state, maybe a cache like Redis for speed, and on bigger apps a worker or a message queue too. They form a little convoy. And these boxes aren't independent: they have to find each other over a network, and they often have to start in a sensible order — the database up before the web app that needs it. Coordinating that convoy by hand, every time, with the right flags and order, is exactly where the headache lives.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · by hand</div>

<h1>The by-hand way doesn't scale</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> per box, every launch</div>
    <div style="font-size:26px; line-height:1.45">a network, a volume, and a long <code>docker run</code> with names, ports &amp; flags — <b>×3, ×5, ×10</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> nowhere to read "what is this app?"</div>
    <div style="font-size:26px; line-height:1.45">the recipe lives in your <b>memory and shell history</b>, not in the project</div>
  </div>
</div>

<!--
And the by-hand way has two real problems. First, it doesn't scale: every box needs its own network setup, its volume, and a long docker run packed with names, ports, and flags — multiply that by three boxes, by five, by ten, and it's unmanageable, and a teammate has to memorize the exact same dance. Second, and just as bad: there's nowhere that actually describes what this app is. The recipe to bring it up lives in your head and your shell history, not in the project. New developer joins? Good luck. We need the convoy written down — in one place, in the repo.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the fleet manifest</div>

<h1>One file for the whole convoy</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-clipboard-text-fill /></div><div class="l"><b>the fleet manifest</b>describes every box</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> the real word: <code>docker-compose.yml</code></div>
    <div style="font-size:27px; line-height:1.4">one text file listing <b>every box and how it runs</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-cube-fill style="color:var(--port-dim)" /> each box = a "service"</div>
    <div style="font-size:27px; line-height:1.4">one entry per box type — <code>web</code>, <code>db</code>, <code>cache</code></div>
  </div>
</div>

</div>

<!--
Stop two: the fleet manifest. Just like a single Dockerfile is the manifest for one box, Compose gives you a manifest for the whole convoy — a text file named docker-compose.yml. It lists every box in your app and exactly how each one should run. In Compose's language, each box type is called a service: you'll have a web service, a db service, a cache service. One file, all your services, checked into the repo right next to your code. Anyone who clones the project now holds the complete recipe for the entire app. Let's actually read one.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the manifest, read it</div>

<h1>A real <code>docker-compose.yml</code></h1>

<div class="el-card deep mt-4" style="max-width:760px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> docker-compose.yml</div>
  <div class="port-mono" style="font-size:19px; line-height:1.55">
    <div><span class="port-blue">services:</span></div>
    <div v-click>&nbsp; <span class="port-teal">web:</span></div>
    <div v-click>&nbsp;&nbsp;&nbsp; image: myapp &nbsp;<span class="port-dim"># which mold</span></div>
    <div v-click>&nbsp;&nbsp;&nbsp; ports: ["8080:80"] &nbsp;<span class="port-dim"># the gate</span></div>
    <div v-click>&nbsp;&nbsp;&nbsp; depends_on: [db] &nbsp;<span class="port-dim"># start db first</span></div>
    <div v-click>&nbsp; <span class="port-teal">db:</span></div>
    <div v-click>&nbsp;&nbsp;&nbsp; image: postgres</div>
    <div v-click>&nbsp;&nbsp;&nbsp; volumes: ["dbdata:/var/lib/postgresql/data"] &nbsp;<span class="port-dim"># warehouse</span></div>
    <div v-click>&nbsp;&nbsp;&nbsp; environment: { POSTGRES_PASSWORD: secret }</div>
  </div>
</div>

<!--
Here's a real one, and we'll read it line by line. At the top, services — the list of boxes. First service, web. Its image is myapp — which mold to stamp it from. Its ports, 8080 colon 80 — that's the gate from last video, written right into the file. depends_on db — meaning start the database before the web app. Then the second service, db. Its image is postgres. Its volumes line plugs in a warehouse — dbdata — exactly the persistent storage from video nine. And environment sets a config value, the database password, stencilled onto the box. That's the entire two-box app — gate, warehouse, startup order, config — in about a dozen readable lines.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · Compose wires it</div>

<h1>Compose wires the fleet for you</h1>

<div class="grid grid-cols-2 gap-6 mt-6">
  <div v-click class="port-card good">
    <div class="hd"><ph-road-horizon-fill class="port-good" /> a shared road, free</div>
    <div style="font-size:24px; line-height:1.4">callback DK10: Compose puts every service on <b>one network automatically</b> — no <code>network create</code></div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-warehouse-fill style="color:var(--port-teal)" /> warehouses declared</div>
    <div style="font-size:24px; line-height:1.4">callback DK9: <code>volumes:</code> attaches persistent storage right in the file</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-sort-ascending-fill style="color:var(--port-dim)" /> startup order</div>
    <div style="font-size:24px; line-height:1.4"><code>depends_on</code> brings boxes up in the <b>right sequence</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-sliders-fill style="color:var(--port-dim)" /> config per box</div>
    <div style="font-size:24px; line-height:1.4"><code>environment</code> stencils settings onto each box</div>
  </div>
</div>

<!--
Stop three, and this is where Compose earns its keep: it wires the whole fleet together for you. Remember the user-defined network you had to create by hand last video? Compose does it automatically — it puts every service on one shared road, so web can reach db by name with zero setup from you. Volumes from video nine? Just declare them in the file and Compose attaches them. depends_on handles startup order, bringing the database up before the web app. And environment stencils configuration — passwords, ports, settings — onto each box. Everything you wired up manually across the last three videos, Compose assembles from this one file.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You run <code>compose up</code>, it starts 3 boxes.<br>You run it <span class="port-yellow">again</span>. Now 6 boxes?</div>

<!--
Quick prediction before the locked stop. You run docker compose up and it starts your three boxes — web, db, cache. Then, for whatever reason, you run docker compose up a second time, while they're still running. Do you now have six boxes — two of each? Picture your answer; it reveals how Compose actually thinks.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · up, down &amp; declarative <span class="port-dim">— locked</span></div>

<h1>One word brings up the fleet</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card good">
    <div class="hd"><ph-play-circle-fill class="port-good" /> docker compose up</div>
    <div style="font-size:25px; line-height:1.4">launch the <b>whole fleet</b>, wired together, in order — one word</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-stop-circle-fill style="color:var(--port-rust)" /> docker compose down</div>
    <div style="font-size:25px; line-height:1.4">lift the <b>entire fleet</b> off at once — boxes &amp; network gone</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-target-fill style="color:var(--port-yellow)" /> the key idea: declarative</div>
    <div style="font-size:26px; line-height:1.4">you describe the <b>END STATE</b> you want — Compose figures out the steps</div>
  </div>
</div>

<!--
Stop four, the first locked one. The payoff for that whole manifest is two commands. docker compose up reads the file and launches the entire fleet — every box, on a shared network, with volumes attached, in dependency order — from one word. docker compose down lifts the whole fleet off at once, cleaning up the boxes and the network together. But here's the deeper idea, and it's the real unlock: Compose is declarative. You don't write a script of steps. You describe the end state you want — these services, wired like this — and Compose figures out whatever steps are needed to make reality match. You state the destination; it works out the route.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · declarative</div>

<h1>Describe the result, not the steps</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">↻</span> imperative (by hand)</div>
    <div style="font-size:24px; line-height:1.4">"do this, then this, then this" — <b>ten commands you run yourself</b></div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><span class="mk port-good">◎</span> declarative (Compose)</div>
    <div style="font-size:24px; line-height:1.4">"this is the fleet I want" — <b>Compose makes reality match</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">4</span> so <code>up</code> twice ≠ double — Compose only changes what's <b>not already right</b></span>
</div>

<!--
Let's nail the declarative idea, because it's the heart of everything that follows. The old way is imperative: do this, then this, then that — a list of commands you personally execute, in order. Compose is declarative: you simply state this is the fleet I want, and Compose makes reality match that description. And that answers the prediction. Run compose up twice and you do not get six boxes. Compose compares the end state in your file against what's actually running, sees the three boxes already exist and are correct, and leaves them alone. It only ever changes what isn't already right. You're describing a destination, not firing off duplicate actions — that's what declarative buys you.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">Is Compose a <span class="port-yellow">new tool</span> that<br>replaces Docker — and scales production?</div>

<!--
Here's the prediction for the second locked stop. Compose feels powerful — one file, one command, a whole app. So is it a separate, bigger tool that replaces plain Docker? And is this how the big companies run apps in production at massive scale? It would be reasonable to assume yes to both. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"Compose replaces Docker"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"Compose is a different tool that replaces Docker — and it's how you scale in production."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Compose is a <b>convenience layer over the same Docker</b> — one YAML instead of ten <code>docker run</code>s.</div>
    <div class="el-body">It runs on <b>one machine</b>. Real multi-machine scaling is <span class="port-yellow">orchestration</span> — the next video.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: Compose = convenience on one host, not orchestration</span>
</div>

<!--
The myth has two halves, and both are false. First: Compose is a different tool that replaces Docker. No — Compose sits on top of the very same Docker engine; under the hood it's running the exact build and run we already learned, just driven from one YAML file instead of ten commands you type by hand. Second: that Compose is how you scale in production. Also no. Compose runs your fleet on one machine. It's brilliant for development and simple single-server setups, but it doesn't spread containers across many machines or auto-replace crashed ones. That job — real, multi-machine scaling — is called orchestration, and it's the entire next video. That unlocks stop five: Compose is convenience on one host, not orchestration.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · the right tool</div>

<h1>What Compose is — and isn't — for</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card good">
    <div class="hd"><ph-check-circle-fill class="port-good" /> great for</div>
    <div style="font-size:25px; line-height:1.4">local dev · a demo · a small app on <b>one server</b></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> not for</div>
    <div style="font-size:25px; line-height:1.4">spreading across <b>many machines</b> · auto-healing · big-scale production</div>
  </div>
</div>

<div v-click class="port-sub mt-7">when you outgrow one machine, you reach for <b style="color:var(--port-ink)">orchestration</b> <span class="port-dim">(coming up)</span></div>

<!--
So let's be precise about when to reach for it. Compose is fantastic for local development — clone a repo, compose up, and the whole stack is running in seconds. It's great for demos, and perfectly fine for a small app living on a single server. What it's not for: spreading your app across many machines, automatically replacing containers that crash, or handling big-scale production traffic. The moment you outgrow one machine, you graduate to orchestration — and that's exactly where we go next. Compose is the right tool right up until you need more than one port.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Fleet Manifest <span class="port-yellow">→</span> Compose</div>

<div class="port-sub mt-4">a whole app, in one file and one word</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> <b><code>docker-compose.yml</code></b> → the fleet manifest</div></div>
  <div v-click class="port-card"><div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> <b>service</b> → one box type (web/db/cache)</div></div>
  <div v-click class="port-card good"><div class="hd"><ph-play-circle-fill class="port-good" /> <b><code>compose up</code></b> → launch the whole fleet</div></div>
  <div v-click class="port-card warm"><div class="hd"><ph-stop-circle-fill style="color:var(--port-rust)" /> <b><code>compose down</code></b> → lift it all off</div></div>
  <div v-click class="port-card"><div class="hd"><ph-road-horizon-fill style="color:var(--port-teal)" /> <b>auto-wired</b> → one network, volumes, order, env</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-target-fill style="color:var(--port-yellow)" /> <b>declarative</b> → describe the end state</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — one file, one machine, your whole app</div>

<!--
Your decoder ring for Compose. The docker-compose.yml file is the fleet manifest. A service is one box type — web, db, cache. compose up launches the whole fleet; compose down lifts it all off. Compose auto-wires everything — one shared network, your volumes, startup order, and config. And the big idea under it all is declarative: you describe the end state, not the steps. Pause and screenshot this. One file, one machine, your whole app — that's Compose.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>A whole stack online — one command</h1>

<div class="el-card deep mt-4" style="max-width:940px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> docker <span class="port-yellow">compose up</span> -d</div>
    <div v-click><span class="port-good">✓ Network myapp_default Created</span> <span class="port-dim"># the road, automatically</span></div>
    <div v-click><span class="port-good">✓ Volume dbdata Created</span> <span class="port-dim"># the warehouse</span></div>
    <div v-click><span class="port-good">✓ Container db Started</span> <span class="port-dim"># first (depends_on)</span></div>
    <div v-click><span class="port-good">✓ Container web Started</span> <span class="port-dim"># then web, on the gate</span></div>
    <div v-click class="mt-2"><span class="port-dim">$</span> docker <span class="port-rust">compose down</span> &nbsp;<span class="port-good">→ ✓ whole fleet lifted off</span></div>
  </div>
</div>

<!--
Let's bring the whole thing up, live. docker compose up, dash d for detached. Watch what Compose does on its own from that one file. It creates the network — the road — automatically. It creates the dbdata volume — the warehouse. It starts the db container first, because of depends_on. Then it starts the web container, on its published gate. Four boxes-worth of setup, the network, the volume, the order — all from one command, no flags to remember. And when you're done, docker compose down lifts the entire fleet off at once. Up to bring the convoy in, down to send it out. That's the whole workflow.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-file-text-fill class="i-ok" /> the whole app lives in <b>one readable file</b>, in the repo</li>
    <li><ph-road-horizon-fill class="i-ok" /> network, volume &amp; order were <b>handled for us</b> — no manual flags</li>
    <li><ph-target-fill class="i-ok" /> we described the fleet; Compose <b>made it real</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">one machine, one file — but the world's biggest apps need <b style="color:var(--port-ink)">more</b></div>

<!--
What did that prove? Three things. The entire app now lives in one readable file, checked into the repo, so anyone can bring it up identically. The network, the volume, and the startup order were all handled for us — none of the manual flags from last video. And we never listed steps; we described the fleet we wanted, and Compose made it real. That's the power, and also the limit: it's all on one machine, from one file. Which is plenty for most of what you'll build — but the world's very biggest apps need something more.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-5">
  <div class="port-actor"><div class="e" style="color:var(--port-yellow);font-size:38px"><ph-clipboard-text-fill /></div><div class="l"><b>one manifest</b></div></div>
  <div class="port-arrow" style="position:relative"><span style="position:absolute;top:-26px;left:50%;transform:translateX(-50%);font-size:16px;color:var(--port-yellow);font-family:'JetBrains Mono'">up</span></div>
  <div class="flex gap-3">
    <div class="port-container teal" style="min-width:80px;padding:12px"><div class="ttl" style="font-size:16px">web</div></div>
    <div class="port-container blue" style="min-width:80px;padding:12px"><div class="ttl" style="font-size:16px">db</div></div>
    <div class="port-container rust" style="min-width:80px;padding:12px"><div class="ttl" style="font-size:16px">cache</div></div>
  </div>
</div>

<div class="port-display mt-12">Describe the fleet once.<br>Bring it up with <span class="port-yellow">one word.</span></div>

<!--
So here's the whole video in one line. A real app is a convoy of boxes, and Compose lets you describe that entire convoy in one declarative file — then bring it all up, wired together, with one word: up. It's the same Docker underneath, just civilized. Describe the fleet once; bring it up with one word. That's Docker Compose.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 11 · Docker Compose — Explained With a Fleet Manifest</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:35px; font-family:'Space Grotesk',sans-serif; font-weight:700">Netflix runs <span class="port-yellow">thousands</span> of containers across thousands of servers. Compose can't. So what does?</div>
  <div class="port-sub mt-2">Drop your guess — the finale connects every dot you've learned.</div>
</div>

<div v-click class="port-sub mt-8">next video (finale): From One Box to a Fleet — Docker → Orchestration</div>

<!--
Challenge before you go: Compose runs your convoy beautifully — on one machine. But Netflix runs thousands of containers across thousands of servers, automatically replacing any that crash, rerouting around failures, scaling up when a show drops. Compose simply can't do that. So what does? Drop your guess in the comments. The finale ties together every single thing you've learned across this series — and shows you where Docker hands off to the next layer. That's From One Box to a Fleet: Docker to orchestration. See you on the dock, one last time.
-->
