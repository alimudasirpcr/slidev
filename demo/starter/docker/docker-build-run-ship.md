---
theme: default
title: "Build, Run, Ship — Explained With the Port Workflow"
info: |
  ## Build, Run, Ship — Explained With the Port Workflow
  Video 7 of Docker Explained series.
  A day at the port: build casts the mold from the manifest, run drops a box on the ship
  and opens it, push sends molds to the warehouse — and a background crane operator (the
  daemon) does all the lifting on your spoken orders.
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

<div class="el-card deep mx-auto" style="max-width:820px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> the whole job, three words</div>
  <div class="port-mono" style="font-size:26px; line-height:1.8">
    <div><span class="port-dim">$</span> docker <span class="port-blue">build</span> -t myapp .</div>
    <div><span class="port-dim">$</span> docker <span class="port-teal">run</span> myapp</div>
    <div><span class="port-dim">$</span> docker <span class="port-yellow">push</span> myapp</div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">build · run · push<br>= <span class="port-yellow">90% of all Docker.</span></div>

<div v-click class="port-sub mt-6">Build, Run, Ship — Explained With the Port Workflow</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 7 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #4 — when you type "run," YOU don't actually run anything.</div>

<!--
Three words. Build, run, push. That's it — those three commands cover about ninety percent of everything you will ever do with Docker. The other ten percent is just these three with extra flags bolted on. So instead of drowning you in a hundred commands, today we walk one single box through the entire port, start to finish: we cast it, we run it, and we ship it. That's build, run, ship, explained with the port workflow. Welcome to Docker Explained, Video 7. And stay for stop four — because when you type the word run, you don't actually run anything. Someone else does.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops, one box through the port</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> build — cast the mold from the manifest</span>
  <span class="el-chip"><span class="el-badge">2</span> run — drop a box on the ship &amp; open it</span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> push — ship the mold to the warehouse</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the crane operator — who really does the lifting</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "you run the container"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: one box through its whole life, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a single day at the port, one box from cast to ship</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 4 and 5 are locked — they reveal who's actually doing the work</div>

<!--
Six stops, and we follow one box the whole way. One: build — cast the mold from the manifest. Two: run — drop a box on the ship and open it. Three: push — ship the mold off to the warehouse. Stops four and five are locked, and they reveal who is actually doing the work: the crane operator, and the myth that you run the container. Then a cheat sheet and a full live loop. One analogy: a single day at the port, one box from cast to ship.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-clipboard-text-fill /> a Dockerfile is the manifest that builds the mold</span>
</div>

<div v-click class="port-display mt-10">You've got a manifest.<br>Now what do you actually <span class="port-yellow">do</span> with it?</div>

<!--
Last video you learned to write the manifest — the Dockerfile that builds the mold. But a manifest just sitting in a folder doesn't do anything. So what do you actually do with it, day to day? What are the handful of commands that turn that file into a running app, and then send it across the world? That's today: the everyday workflow.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The workflow</div>

<h1>A day at the port, in one line</h1>

<div class="port-flow mt-12 gap-6">
  <div v-click class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-clipboard-text-fill /></div><div class="l"><b>manifest</b>Dockerfile</div></div>
  <div v-click class="port-arrow" style="position:relative"><span style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:18px;color:var(--port-yellow);font-family:'JetBrains Mono'">build</span></div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-teal)"><ph-snowflake-fill /></div><div class="l"><b>mold</b>image</div></div>
  <div v-click class="port-arrow" style="position:relative"><span style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:18px;color:var(--port-teal);font-family:'JetBrains Mono'">run</span></div>
  <div v-click class="port-actor teal"><div class="e"><ph-cube-fill /></div><div class="l"><b>box</b>container</div></div>
  <div v-click class="port-arrow" style="position:relative"><span style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:18px;color:var(--port-yellow);font-family:'JetBrains Mono'">push</span></div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-dim)"><ph-warehouse-fill /></div><div class="l"><b>warehouse</b>registry</div></div>
</div>

<!--
Here's the entire day at the port in one line, and the three words map onto it perfectly. You start with the manifest. Build casts it into a mold — an image. Run drops a box off that mold and opens it — a container. And push sends the mold off to a shared warehouse so others can use it. Manifest, mold, box, warehouse — build, run, push. Keep this picture on screen in your head; everything else today is just zooming into one of these arrows.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · build</div>

<h1>build — cast the mold</h1>

<div class="el-card deep mt-4" style="max-width:880px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-dim">$</span> docker <span class="port-blue">build</span> -t <span class="port-good">myapp</span> .</div>
    <div v-click><span class="port-dim"># reads the Dockerfile, stacks the pallets…</span></div>
    <div v-click><span class="port-good">✓ built image: myapp</span></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card">
    <div class="hd"><ph-clipboard-text-fill style="color:var(--port-teal)" /> input: the manifest</div>
    <div style="font-size:26px; line-height:1.4">the crew reads your <b>Dockerfile</b> top to bottom</div>
  </div>
  <div v-click class="port-card hot">
    <div class="hd"><ph-snowflake-fill style="color:var(--port-yellow)" /> output: a mold</div>
    <div style="font-size:26px; line-height:1.4">a finished, frozen <b>image</b> — nothing's running yet</div>
  </div>
</div>

<!--
Stop one: build. You type docker build, dash t myapp, dot. The crew reads your Dockerfile, stacks the pallets exactly as we saw last video, and out comes a finished mold — an image called myapp. Notice the two ends of this command. The input is the manifest, your Dockerfile. The output is a mold, a frozen image. And here's the key: nothing is running yet. Build only produces the mold. It doesn't start anything. To get a running box, you need the next command.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · run</div>

<h1>run — drop a box and open it</h1>

<div class="el-card deep mt-4" style="max-width:880px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-dim">$</span> docker <span class="port-teal">run</span> -d -p 8080:80 <span class="port-good">myapp</span></div>
    <div v-click><span class="port-dim"># stamps a box from the mold and starts it</span></div>
    <div v-click><span class="port-good">✓ container running: a1b2c3</span></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> callback: DK04</div>
    <div style="font-size:25px; line-height:1.4">run takes the <b>mold → a live box</b> (image → container)</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-flag-fill style="color:var(--port-dim)" /> two flags you'll always see</div>
    <div style="font-size:25px; line-height:1.4"><code>-d</code> run in background · <code>-p 8080:80</code> open a door to it</div>
  </div>
</div>

<!--
Stop two: run — the command you'll type most. docker run, then your image name, stamps a box from the mold and immediately starts it. That's the image-to-container step from video four, now as a single command: mold in, live box out. Two flags show up constantly. Dash d runs the box in the background — detached — so it doesn't hog your terminal. And dash p, 8080 colon 80, opens a door: it maps port 8080 on your machine to port 80 inside the box, so you can actually reach the app. Run is the workhorse — build once, run as many boxes as you like.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · run</div>

<h1>docker ps — what's on deck</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:21px; line-height:1.7">
    <div><span class="port-dim">$</span> docker <span class="port-teal">ps</span></div>
    <div v-click><span class="port-dim">CONTAINER   IMAGE   STATUS         PORTS</span></div>
    <div v-click><span class="port-good">a1b2c3</span>      myapp   Up 2 minutes   8080-&gt;80</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-list-checks-fill /> <code>docker ps</code> = the manifest of <b>boxes currently on deck</b> (running)</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-eye-fill /> add <code>-a</code> to also see boxes that have been <b>stopped</b></span>
</div>

<!--
Once boxes are running, you need to see what's on deck. docker ps prints exactly that: every box currently running, with its ID, which mold it came from, how long it's been up, and which doors are open. Think of it as the deck manifest — a live list of boxes on the ship right now. One handy variant: docker ps dash a shows all boxes, including ones that have been stopped but not yet scrapped. ps is how you check the state of the port at a glance.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · run</div>

<h1>stop &amp; rm — lift off and scrap</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card warm">
    <div class="hd"><ph-pause-circle-fill style="color:var(--port-rust)" /> docker stop</div>
    <div style="font-size:26px; line-height:1.4">power the box down — it <b>stays on deck</b>, just not running</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> docker rm</div>
    <div style="font-size:26px; line-height:1.4">lift the box off and <b>scrap it</b> — gone for good</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><span class="el-badge ghost">!</span> callback DK04: <code>rm</code> bins the box's <b>scribbles too</b> — the mold is untouched</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><ph-repeat-fill /> scrapped a box by mistake? just <code>run</code> a <b>fresh one</b> from the mold</span>
</div>

<!--
Boxes don't live forever. Two commands end their life. docker stop powers a box down — it's no longer running, but it's still sitting on deck, and you can start it again. docker rm lifts it off the ship and scraps it completely — gone for good. And here's the callback to video four: when you rm a box, its scribbles — the writable layer — go in the bin with it. The mold is never touched. Which means there's no real fear here: scrap a box by accident, and you just run a fresh one from the same mold. Boxes are cheap and disposable; the mold is what's precious.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the box's life</div>

<h1>One box, cradle to grave</h1>

<div class="port-flow mt-12 gap-5">
  <div v-click class="port-actor"><div class="e" style="color:var(--port-blue);font-size:40px"><ph-hammer-fill /></div><div class="l"><b>build</b>mold</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor teal"><div class="e" style="font-size:40px"><ph-play-fill /></div><div class="l"><b>run</b>box runs</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-rust);font-size:40px"><ph-pause-fill /></div><div class="l"><b>stop</b>powered down</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor warm"><div class="e" style="font-size:40px"><ph-trash-fill /></div><div class="l"><b>rm</b>scrapped</div></div>
</div>

<!--
So here's the whole life of one box, cradle to grave. Build casts the mold. Run stamps a box and starts it. Stop powers it down. And rm scraps it. Build, run, stop, rm — four commands, one complete lifecycle. Master just these and you can already do real work with Docker. But there's a fifth command that takes your mold beyond your own laptop.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · push</div>

<h1>push — ship the mold to the warehouse</h1>

<div class="el-card deep mt-4" style="max-width:880px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-dim">$</span> docker <span class="port-yellow">push</span> <span class="port-good">yourname/myapp</span></div>
    <div v-click><span class="port-dim"># uploads the mold to a shared registry…</span></div>
    <div v-click><span class="port-good">✓ pushed — anyone can now docker pull it</span></div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card">
    <div class="hd"><ph-upload-simple-fill style="color:var(--port-teal)" /> push = send up</div>
    <div style="font-size:25px; line-height:1.4">your mold goes to a shared <b>warehouse</b> (a registry)</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-download-simple-fill style="color:var(--port-dim)" /> pull = order down</div>
    <div style="font-size:25px; line-height:1.4">any machine can <code>pull</code> it and <b>run the exact same mold</b></div>
  </div>
</div>

<div v-click class="port-sub mt-5" style="color:var(--port-dim)">the warehouse itself is the whole next video</div>

<!--
Stop three: push — the command that gets your mold off your laptop and out into the world. docker push uploads your image to a shared warehouse, called a registry. Once it's up there, any machine on Earth can pull it down and run the exact same mold — that's how your laptop build ends up running on a server. Push sends up, pull orders down. That's the answer to last video's cliffhanger: the mold travels by going through a warehouse. We'll spend the entire next video inside that warehouse — for now, just know push is how your box leaves home.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You type <span class="port-yellow">docker run</span>.<br>Who actually starts the container?</div>

<!--
Quick prediction before the locked stops. You type docker run and hit enter. Who, or what, actually starts that container? Is it the docker command you just typed? Picture your answer — because the real one surprises almost every beginner.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the crane operator <span class="port-dim">— locked</span></div>

<h1>You don't lift the boxes</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div class="flex flex-col gap-4">
  <div v-click class="port-card teal">
    <div class="hd"><ph-microphone-stage-fill style="color:var(--port-teal)" /> the CLI = you, shouting orders</div>
    <div style="font-size:25px; line-height:1.4">the <code>docker</code> command just <b>radios your order in</b></div>
  </div>
  <div v-click class="port-card hot">
    <div class="hd"><ph-crane-tower-fill style="color:var(--port-yellow)" /> the daemon = the crane operator</div>
    <div style="font-size:25px; line-height:1.4">a background service that does <b>all the real lifting</b></div>
  </div>
</div>

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:320px"><div class="e" style="width:140px;height:140px;font-size:66px;color:var(--port-yellow)"><ph-crane-tower-fill /></div><div class="l"><b>dockerd</b>the daemon</div></div>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip"><ph-info-fill /> you never touch the crane — you just <b>call the order in</b></span>
</div>

<!--
Stop four, the first locked one. On a real dock, you don't climb into the crane and lift containers yourself. You stand on the ground and call orders to a crane operator who does the lifting. Docker works exactly the same way. The docker command you type — the CLI — is just you shouting orders. It doesn't lift anything. Behind it runs a background service called the daemon, or dockerd — that's the crane operator, and it does all the real work: building images, starting containers, managing them. You never touch the crane directly. You just radio the order in, and the operator carries it out.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the architecture</div>

<h1>How an order travels</h1>

<div class="port-flow mt-12 gap-6">
  <div v-click class="port-actor"><div class="e" style="color:var(--port-teal)"><ph-microphone-stage-fill /></div><div class="l"><b>docker CLI</b>your order</div></div>
  <div v-click class="port-arrow" style="position:relative"><span style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:17px;color:var(--port-yellow);font-family:'JetBrains Mono'">API</span></div>
  <div v-click class="port-actor warm"><div class="e"><ph-crane-tower-fill /></div><div class="l"><b>dockerd</b>crane operator</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="flex gap-3">
    <div class="port-container teal" style="min-width:90px;padding:14px"><div class="ttl" style="font-size:18px">box</div></div>
    <div class="port-container blue" style="min-width:90px;padding:14px"><div class="ttl" style="font-size:18px">box</div></div>
  </div>
</div>

<!--
Here's the path your order travels. You type into the docker CLI. The CLI sends that order, over an API, to dockerd — the daemon, the crane operator. And the daemon is what actually creates and runs the boxes. Three pieces: you call it in, the operator does it, the boxes appear. That little API hop in the middle is small, but it's about to explain something powerful — and it's the heart of the myth.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"docker run runs the container"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"When I type docker run, the command I typed starts the container."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">The CLI just <b>radios the order to the daemon</b> — the daemon starts it.</div>
    <div class="el-body">So the daemon can live on <span class="port-yellow">another machine</span> — you can run boxes on a server you never logged into.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: the CLI gives orders · the <b>daemon</b> does the work</span>
</div>

<!--
The myth: when I type docker run, the command I typed is what starts the container. The reality: it isn't. The CLI just radios the order to the daemon, and the daemon does the starting. And once you see that split, something powerful falls out: the daemon doesn't have to be on your machine. Point your CLI at a daemon running on a server in another country, and docker run starts a box over there — on a machine you never logged into. That's why the same docker commands drive your laptop and a remote production host. That unlocks stop five: the CLI gives orders, the daemon does the work.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Port Operations <span class="port-yellow">→</span> Docker Commands</div>

<div class="port-sub mt-4">the five that cover almost everything</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-hammer-fill style="color:var(--port-blue)" /> <b>build</b> → cast the mold from the manifest</div></div>
  <div v-click class="port-card"><div class="hd"><ph-play-fill style="color:var(--port-teal)" /> <b>run</b> → stamp &amp; start a box (image → container)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-list-checks-fill style="color:var(--port-teal)" /> <b>ps</b> → list boxes on deck (<code>-a</code> for stopped)</div></div>
  <div v-click class="port-card warm"><div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> <b>stop / rm</b> → power down / scrap a box</div></div>
  <div v-click class="port-card"><div class="hd"><ph-upload-simple-fill style="color:var(--port-yellow)" /> <b>push / pull</b> → ship / fetch a mold</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-crane-tower-fill style="color:var(--port-yellow)" /> <b>the daemon</b> → does all the real lifting</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — this is your daily Docker, on one card</div>

<!--
Your decoder ring for the whole workflow. build casts the mold from the manifest. run stamps and starts a box — image to container. ps lists the boxes on deck, with dash a for stopped ones. stop and rm power down or scrap a box. push and pull ship or fetch a mold from the warehouse. And underneath all of them, the daemon — the crane operator — does the actual lifting. Pause and screenshot this. This single card is your daily Docker; you'll use these every time you touch it.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>One box through its whole life, live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:20px; line-height:1.65">
    <div><span class="port-dim">$</span> docker <span class="port-blue">build</span> -t myapp . &nbsp;<span class="port-good">→ ✓ image myapp</span></div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-teal">run</span> -d --name box1 myapp &nbsp;<span class="port-good">→ a1b2c3</span></div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-teal">ps</span> &nbsp;<span class="port-dim">→</span> box1 &nbsp;Up 3s</div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-rust">stop</span> box1 &nbsp;<span class="port-dim">→</span> stopped</div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-rust">rm</span> box1 &nbsp;<span class="port-dim">→</span> scrapped</div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-teal">ps</span> -a &nbsp;<span class="port-dim">→</span> <span class="port-good">(empty — box1 is gone, myapp mold remains)</span></div>
  </div>
</div>

<!--
Let's run one box through its entire life, live. Build myapp — the mold is cast. Run it, dash d, named box1 — the box is on deck and running. docker ps confirms it: box1, up three seconds. Now docker stop box1 — powered down. docker rm box1 — scrapped. And docker ps dash a shows the deck is empty: box1 is completely gone. But notice what's still here — the myapp mold. We can run a fresh box from it any time. That's the whole cycle, in six commands, on one screen.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:880px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-hammer-fill class="i-ok" /> <b>build</b> makes a mold · <b>run</b> makes a box — they're different steps</li>
    <li><ph-trash-fill class="i-ok" /> boxes are <b>disposable</b>; scrapping one never harms the mold</li>
    <li><ph-crane-tower-fill class="i-ok" /> every command was an <b>order to the daemon</b>, not work you did</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">you can drive Docker all day with <b style="color:var(--port-ink)">just these few commands</b></div>

<!--
What did that prove? Three things. Build makes a mold and run makes a box — they are different steps, and confusing them is the classic beginner stumble. Boxes are disposable; scrapping one never harms the mold underneath. And every single command you typed was an order handed to the daemon — the crane operator did the work, not you. That's the whole mental model. You can drive Docker all day long with just these few commands.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-6">
  <div class="port-actor"><div class="e" style="color:var(--port-blue);font-size:38px"><ph-hammer-fill /></div><div class="l"><b>build</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor teal"><div class="e" style="font-size:38px"><ph-play-fill /></div><div class="l"><b>run</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow);font-size:38px"><ph-upload-simple-fill /></div><div class="l"><b>push</b></div></div>
</div>

<div class="port-display mt-12">Build the mold. Run the box.<br>Ship it <span class="port-yellow">to the world.</span></div>

<!--
So here's the whole video in one line. Build the mold, run the box, ship it to the world — and behind every order, a crane operator does the lifting. Three words cover ninety percent of Docker, and you now know all three, plus the architecture nobody told you about. Build, run, ship.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 7 · Build, Run, Ship — Explained With the Port Workflow</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">You typed <span class="port-yellow">docker run nginx</span> and never built it. Where did that mold come from?</div>
  <div class="port-sub mt-2">Drop your guess — next video opens the warehouse that holds millions of molds.</div>
</div>

<div v-click class="port-sub mt-8">next video: Registries &amp; Docker Hub — Explained With a Central Warehouse</div>

<!--
Challenge before you go: you can type docker run nginx right now, without ever writing a Dockerfile or building anything — and a full web server appears. So where did that mold come from? Who built it, and where was it stored? Drop your guess in the comments. Next video we walk into the giant shared warehouse that holds millions of pre-built molds for the entire planet. That's Registries and Docker Hub, explained with a central warehouse. See you on the dock.
-->
