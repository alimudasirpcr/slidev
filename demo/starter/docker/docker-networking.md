---
theme: default
title: "Container Networking — Explained With the Port's Road System"
info: |
  ## Container Networking — Explained With the Port's Road System
  Video 10 of Docker Explained series.
  Boxes talk over the port's private internal roads, each with an address, finding each
  other by name. The outside city only reaches a box through an official gate you open
  with -p. Networking is just roads and gates.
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

<div class="el-card deep mx-auto" style="max-width:840px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> same laptop — still can't connect</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-teal">web box</span> <span class="port-dim">→ needs →</span> <span class="port-blue">database box</span></div>
    <div><span class="port-dim"># both running on your machine</span></div>
    <div><span class="port-rust">✗ connection refused — they can't see each other</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">It's just <span class="port-yellow">roads</span><br>and <span class="port-yellow">gates.</span></div>

<div v-click class="port-sub mt-6">Container Networking — Explained With the Port's Road System</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 10 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #3 — the reason your containers can't find each other by name.</div>

<!--
Your web container needs to reach your database container. They're running on the same laptop — same machine, inches apart. And by default, they cannot see each other. Connection refused. Worse, the outside world can't reach either of them until you do something specific. This stops a lot of beginners cold. But container networking isn't scary — it's just two ideas: roads between boxes, and gates to the outside. That's it. This is container networking, explained with the port's road system. Welcome to Docker Explained, Video 10. And stay for stop three — the single reason your containers can't find each other by name.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on roads &amp; gates</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> why sealed boxes can't talk</span>
  <span class="el-chip"><span class="el-badge">2</span> the private road: a docker network</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">3</span> finding each other by name (DNS)</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> the gate to the outside: <code>-p</code></span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "<code>EXPOSE</code> opens the port"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: ping by name, then open a gate</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — private roads between boxes · official gates to the city</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 3 and 5 are locked — the two things everyone gets wrong</div>

<!--
Six stops on roads and gates. One: why sealed boxes can't talk by default. Two: the private road — a docker network. Stop three is locked: how boxes find each other by name, with DNS. Four: the gate to the outside, the dash p flag. Stop five is locked too: the myth that EXPOSE opens a port. Then a cheat sheet and a live demo where two containers ping each other by name and we open a gate to the browser. One analogy throughout: private roads between boxes, and official gates to the city.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-warehouse-fill /> your data lives safely in a volume</span>
</div>

<div v-click class="port-display mt-10">Your app box and db box sit side by side.<br>So how do they <span class="port-yellow">talk?</span></div>

<!--
Last video we gave your data a safe home in a volume. So now picture a real app: a web container that handles requests, and a database container holding your data in its volume. They're sitting right next to each other on the dock. But remember way back in video three — every box is sealed and isolated, with its own private network. So how do these two sealed boxes actually talk to each other? That's today's whole puzzle.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · sealed boxes</div>

<h1>Why they can't talk</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-teal)"><ph-cube-fill /></div><div class="l"><b>callback: DK03</b>each box has its own sealed network</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-prohibit-fill style="color:var(--port-yellow)" /> isolated by default</div>
    <div style="font-size:27px; line-height:1.4">a box's network is <b>walled off</b> — it sees only itself</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-road-horizon-fill style="color:var(--port-dim)" /> so they need a shared road</div>
    <div style="font-size:27px; line-height:1.4">to talk, two boxes must sit on the <b>same network</b></div>
  </div>
</div>

</div>

<!--
Stop one: why they can't talk. Cast your mind back to video three — every container has its own sealed, private network namespace. That isolation isn't an accident; it's a security feature. Each box is walled off and, by default, sees only itself. Nothing else exists as far as it's concerned. So two boxes side by side have no way to reach one another out of the box. The fix is intuitive once you picture the port: to talk, two boxes have to sit on the same road. Build a road between them, and suddenly they can.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the problem</div>

<h1>Two boxes, no road</h1>

<div class="port-flow mt-12 gap-4">
  <div v-click class="port-container teal"><div class="id">isolated</div><div class="ttl">web</div></div>
  <div v-click class="flex flex-col items-center" style="color:var(--port-rust)"><ph-x-circle-fill style="font-size:54px" /><span style="font-size:18px;font-family:'JetBrains Mono'">no road</span></div>
  <div v-click class="port-container blue"><div class="id">isolated</div><div class="ttl">db</div></div>
</div>

<div v-click class="mt-12 flex justify-center">
  <span class="el-chip warm"><ph-prohibit-fill class="port-rust" /> no shared network = <b>no way to connect</b>, even on one machine</span>
</div>

<!--
Here's the problem in one picture. The web box on the left, the database box on the right — both running, both isolated, each on its own private network. Between them: nothing. No road. So when web tries to reach db, the request hits a wall and bounces — connection refused. And this is true even though they're on the very same physical machine. Same laptop, no shared network, no connection. The distance isn't the problem. The missing road is.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · the private road</div>

<h1>Build a road: a docker network</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-road-horizon-fill /></div><div class="l"><b>the private road</b>boxes on it can reach each other</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-graph-fill style="color:var(--port-yellow)" /> the real word: a network</div>
    <div style="font-size:27px; line-height:1.4">a <b>docker network</b> is a private internal road for boxes</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-bridge-fill style="color:var(--port-dim)" /> the default kind: bridge</div>
    <div style="font-size:27px; line-height:1.4">the standard internal road type Docker sets up for you</div>
  </div>
</div>

</div>

<!--
Stop two: build a road. A docker network is exactly that — a private, internal road that boxes can be placed on. Put two boxes on the same network and they can reach each other directly; that's the whole job of a network. The most common type is called a bridge network — it's the standard internal road Docker uses for containers on a single machine. So whenever you hear network, picture a road; whenever you hear bridge, picture the default road. Simple enough. But there's a subtlety in the default that causes more confusion than almost anything else in Docker.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · addresses</div>

<h1>Every box gets an address</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card" style="max-width:880px">
    <div class="hd"><ph-map-pin-fill style="color:var(--port-teal)" /> an IP on the road</div>
    <div style="font-size:27px; line-height:1.45">on a network, each box gets its own <b>IP address</b> — like <code>172.18.0.3</code></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><ph-warning-fill style="color:var(--port-rust)" /> but IPs are fragile</div>
    <div style="font-size:27px; line-height:1.45">scrap and re-stamp a box and its number can <b>change</b> — you can't hard-code that</div>
  </div>
</div>

<!--
Once a box is on a road, it gets an address — its own IP, something like 172.18.0.3. So in theory, web could talk to db by its IP. But here's the trap: those IPs are fragile. Containers are disposable, remember — you scrap and re-stamp them all the time, and when db comes back as a fresh box, its IP can be completely different. If you'd hard-coded the old number into your web app, it's now pointing at nothing. So addresses by number are a dead end for connecting boxes. There has to be a stabler way to find each other — and there is.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">So how should <span class="port-yellow">web</span> find <span class="port-yellow">db</span><br>if the IP keeps changing?</div>

<!--
Quick prediction. We've established that IP numbers change every time a box is re-stamped, so hard-coding them is hopeless. So how should the web box find the database box reliably? What could you point at that doesn't change when the box is replaced? Picture your answer — it's the key to the whole stop.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · find by name <span class="port-dim">— locked</span></div>

<h1>Boxes find each other by name</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="el-card deep" style="max-width:360px">
    <div class="port-mono" style="font-size:22px; line-height:1.7">
      <div><span class="port-dim"># from the web box</span></div>
      <div>connect to <span class="port-teal">db</span>:5432</div>
      <div class="port-good">✓ it just works</div>
    </div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-address-book-fill style="color:var(--port-yellow)" /> the real word: DNS</div>
    <div style="font-size:26px; line-height:1.4">Docker lets boxes reach each other by <b>container name</b>, not number</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-check-circle-fill class="port-good" /> names don't change</div>
    <div style="font-size:26px; line-height:1.4">re-stamp <code>db</code> all you like — the <b>name still resolves</b></div>
  </div>
</div>

</div>

<!--
Stop three, the first locked one — and the thing that makes Docker networking actually pleasant. Docker runs a little built-in directory, a DNS service, on your network. It means a box can reach another box just by its name. From the web box, you literally connect to db colon 5432 — using the word db, the container's name, as the address. No IP numbers anywhere. And the beauty is, names don't change. Scrap and re-stamp the db box a hundred times; as long as it's still named db, the name resolves to wherever it is right now. That's the real word: DNS — name-based discovery — and it's how every multi-container app wires itself together.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the gotcha</div>

<h1>The catch nobody mentions</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> the <b>default</b> bridge</div>
    <div style="font-size:25px; line-height:1.4">the road you get automatically gives <b>no name DNS</b> — names won't resolve</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> a <b>user-defined</b> network</div>
    <div style="font-size:25px; line-height:1.4">one you create yourself <b>does</b> — <code>docker network create appnet</code></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><span class="el-badge ghost">3</span> unlocked: name DNS only works on a network <b>you created</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> the #1 networking surprise — always make your own network</span>
</div>

<!--
But here's the catch nobody warns you about, and it's the reason for stop three's lock. The default bridge network — the one your containers land on automatically if you do nothing — does not give you name-based DNS. On that default road, web cannot find db by name; it just fails, and beginners lose hours to it. To get name resolution, you have to create your own network — a user-defined network — with one command: docker network create appnet. Put your boxes on that, and names work perfectly. That unlocks stop three: name DNS only works on a network you created yourself. So the habit is simple — for any real app, always make your own network. Never rely on the default.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the road, working</div>

<h1>On one road, reachable by name</h1>

<div class="port-flow mt-12 gap-4">
  <div class="port-container teal"><div class="id">on appnet</div><div class="ttl">web</div></div>
  <div class="flex flex-col items-center" style="color:var(--port-good)"><ph-arrows-left-right-fill style="font-size:46px" /><span style="font-size:17px;font-family:'JetBrains Mono'">"db:5432"</span></div>
  <div class="port-container blue"><div class="id">on appnet</div><div class="ttl">db</div></div>
</div>

<div v-click class="mt-12 flex justify-center">
  <span class="el-chip good"><ph-road-horizon-fill class="port-good" /> same user-defined road → web reaches db <b>by name</b>, every time</span>
</div>

<!--
Here's the fixed picture. Both boxes now sit on the same user-defined road — appnet. Web reaches db simply by the address db colon 5432, the name and the port. No IP, no guessing, and it survives db being re-stamped. That little arrow is the entire goal of internal networking: two sealed boxes, joined by a road you built, finding each other by name. Get this far and your containers can talk amongst themselves. But the outside world still can't reach any of them — and that's a deliberate, separate door.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the gate</div>

<h1>The gate to the outside city</h1>

<div class="el-card deep mt-4" style="max-width:900px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:23px; line-height:1.75">
    <div><span class="port-dim">$</span> docker run <span class="port-yellow">-p</span> <span class="port-teal">8080</span>:<span class="port-blue">80</span> web</div>
    <div v-click class="mt-2"><span class="port-teal">8080</span> <span class="port-dim">= the gate on your machine (the outside)</span></div>
    <div v-click><span class="port-blue">80</span> <span class="port-dim">= the door inside the box</span></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-door-open-fill /> <code>-p</code> <b>publishes</b> a port — builds a gangway from the city to the box</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-info-fill /> now <code>localhost:8080</code> in your browser reaches the box</span>
</div>

<!--
Stop four: the gate. The internal road connects boxes to each other, but the outside world — your browser, your users — is a separate city, and it can't step onto the port at all unless you open an official gate. That gate is the dash p flag, the one we met back in video seven. docker run dash p, 8080 colon 80. The left number, 8080, is the gate on your machine — the side the outside world knocks on. The right number, 80, is the door inside the box. Dash p publishes the port: it builds a gangway connecting that outside gate to the box's door. Once it's open, typing localhost colon 8080 in your browser travels through the gate, down the gangway, and into the container. That's how the public actually reaches your app.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · door vs gate</div>

<h1>A door that exists vs a door you can use</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card">
    <div class="hd"><ph-door-fill style="color:var(--port-dim)" /> a door exists</div>
    <div style="font-size:25px; line-height:1.4">the app inside listens on port 80 — there <b>is</b> a door</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-door-open-fill class="port-good" /> a door the public can use</div>
    <div style="font-size:25px; line-height:1.4">only <code>-p</code> builds the <b>gangway</b> so the city can reach it</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-info-fill /> a listening door is useless to the outside until a <b>gate</b> connects to it</span>
</div>

<!--
Now a distinction that sets up the myth. There's a difference between a door existing and a door the public can actually use. Inside the box, your app listens on port 80 — so yes, a door exists. But a door on a sealed box, with no gangway to the outside, is useless to the city; nobody out there can walk through it. Only dash p — publishing — builds the gangway that connects an outside gate to that internal door. So: the app listening is one thing; the public being able to reach it is a completely separate thing, and only publishing makes it happen. Keep that split in mind for the next stop.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">You put <code>EXPOSE 80</code> in your Dockerfile.<br>Can the world reach it <span class="port-yellow">now?</span></div>

<!--
Here's the prediction for the second locked stop. You've seen EXPOSE 80 in plenty of Dockerfiles, and it sounds like it opens port 80. So you add EXPOSE 80 to your Dockerfile and build the image. Can the outside world now reach your app on port 80? It really sounds like yes. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"<code>EXPOSE</code> opens the port"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"<code>EXPOSE 80</code> in my Dockerfile opens port 80 to the world."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body"><code>EXPOSE</code> is just <b>documentation</b> — a note saying "this box has a door at 80."</div>
    <div class="el-body">It opens <b>nothing</b>. Only <code>-p</code> / publishing builds the <span class="port-yellow">actual gangway</span>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: <code>EXPOSE</code> = a door on paper · <code>-p</code> = the real gate</span>
</div>

<!--
The myth: EXPOSE 80 in my Dockerfile opens port 80 to the world. The reality: it does not open anything at all. EXPOSE is pure documentation — a note inside the image that says, for the record, this box has a door at port 80. It's helpful for humans and tools reading your Dockerfile, but it builds zero gangways. The outside world still can't reach the box. Only dash p — actually publishing the port when you run the container — constructs the real gate and gangway. That unlocks stop five: EXPOSE is a door on paper; dash p is the real gate. If you remember one thing about networking, make it this — it trips up almost everyone.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · one more option</div>

<h1>Host networking — skip the gate</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card" style="max-width:900px">
    <div class="hd"><ph-house-line-fill style="color:var(--port-teal)" /> host networking</div>
    <div style="font-size:27px; line-height:1.45">park the box <b>right on the public street</b> — it shares the host's network directly</div>
  </div>
</div>

<div v-click class="port-sub mt-7">fast, but no isolation — a niche choice, not your default</div>

<!--
One more option you'll hear about, just so the name isn't a mystery: host networking. Instead of giving the box its own private road behind a gate, you park it right on the public street — it shares the host machine's network directly, with no gate in between. That can be a little faster and occasionally handy, but you lose the isolation that makes containers safe, and a lot of normal features stop working. So it's a niche tool, not your everyday choice. For almost everything, you want private roads plus published gates — the model we just built.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Roads &amp; Gates <span class="port-yellow">→</span> Docker Networking</div>

<div class="port-sub mt-4">how boxes reach each other, and how the world reaches them</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-graph-fill style="color:var(--port-yellow)" /> <b>network</b> → a private road between boxes</div></div>
  <div v-click class="port-card"><div class="hd"><ph-bridge-fill style="color:var(--port-teal)" /> <b>bridge</b> → the default internal road type</div></div>
  <div v-click class="port-card good"><div class="hd"><ph-address-book-fill class="port-good" /> <b>name DNS</b> → reach boxes by name (user-defined net!)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-door-open-fill style="color:var(--port-teal)" /> <b><code>-p 8080:80</code></b> → publish a gate to the outside</div></div>
  <div v-click class="port-card warm"><div class="hd"><span class="mk" style="color:var(--port-rust)">!</span> <b><code>EXPOSE</code></b> → just documentation, opens nothing</div></div>
  <div v-click class="port-card"><div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> <b><code>network create</code></b> → make your own road</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — for real apps, always create your own network</div>

<!--
Your decoder ring for networking. A network is a private road between boxes. Bridge is the default road type. Name DNS lets boxes reach each other by name — but only on a network you created yourself. Dash p, 8080 colon 80, publishes a gate so the outside world can reach a box. EXPOSE is just documentation; it opens nothing. And docker network create is how you make your own road. Pause and screenshot this, and burn in the golden habit: for any real app, always create your own network.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Ping by name, then open a gate — live</h1>

<div class="el-card deep mt-4" style="max-width:940px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> docker <span class="port-yellow">network create</span> appnet &nbsp;<span class="port-good">→ ✓ road built</span></div>
    <div v-click><span class="port-dim">$</span> docker run -d <span class="port-blue">--network appnet --name db</span> postgres</div>
    <div v-click><span class="port-dim">$</span> docker run -d <span class="port-blue">--network appnet --name web</span> -p 8080:80 myapp</div>
    <div v-click><span class="port-dim">$</span> docker exec web ping <span class="port-teal">db</span></div>
    <div v-click><span class="port-good">64 bytes from db (172.18.0.2): icmp_seq=1 ✓ name resolved</span></div>
    <div v-click><span class="port-dim">$</span> open <span class="port-teal">http://localhost:8080</span> &nbsp;<span class="port-good">→ ✓ the app loads</span></div>
  </div>
</div>

<!--
Let's wire a real two-box app, live. First, docker network create appnet — we build our own road, so name DNS works. Then we run the database, dash dash network appnet, dash dash name db — it's on the road, named db. Then the web app, same network, named web, and this time with dash p 8080 colon 80 to open a gate. Now the test: docker exec web ping db. And it resolves — web found db purely by its name, over our road. Finally, we open localhost colon 8080 in the browser, and the app loads — that request came through the published gate. Two boxes talking by name on a private road, and the outside world reaching in through one gate. The whole model, working.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-road-horizon-fill class="i-ok" /> our <b>own network</b> let the boxes find each other — by name</li>
    <li><ph-address-book-fill class="i-ok" /> <code>web</code> reached <code>db</code> with <b>zero IP addresses</b> involved</li>
    <li><ph-door-open-fill class="i-ok" /> only the <code>-p</code> box was reachable <b>from the browser</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">internal roads stay private · the gate is the <b style="color:var(--port-ink)">only public way in</b></div>

<!--
What did that prove? Three things. Our own network let the two boxes find each other by name — exactly the user-defined-network rule from stop three. Web reached db with zero IP addresses anywhere in sight. And only the box we published with dash p was reachable from the browser; the database, with no gate, stayed completely private. That last point matters for security: internal roads stay private, and the gate is the only public way in. You expose just the front door and keep the database tucked safely behind the walls.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-5">
  <div class="port-container teal" style="min-width:110px;padding:16px"><div class="ttl" style="font-size:22px">web</div></div>
  <div class="flex flex-col items-center" style="color:var(--port-good)"><ph-arrows-left-right-fill style="font-size:34px" /></div>
  <div class="port-container blue" style="min-width:110px;padding:16px"><div class="ttl" style="font-size:22px">db</div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow);font-size:38px"><ph-door-open-fill /></div><div class="l"><b>-p</b>gate</div></div>
</div>

<div class="port-display mt-12">Roads connect the boxes.<br>A <span class="port-yellow">gate</span> lets the world in.</div>

<!--
So here's the whole video in one line. Boxes are isolated by default. A network is the private road that lets them reach each other — by name, on a network you create. And dash p is the gate that lets the outside world reach one box, while the rest stay private. Roads connect the boxes; a gate lets the world in. That's container networking, start to finish.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 10 · Container Networking — Explained With the Port's Road System</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:35px; font-family:'Space Grotesk',sans-serif; font-weight:700">Network, volume, two <code>run</code>s, flags everywhere… for <span class="port-yellow">one app?</span> There has to be a better way.</div>
  <div class="port-sub mt-2">Drop your guess — next video replaces all of it with a single file.</div>
</div>

<div v-click class="port-sub mt-8">next video: Docker Compose — Explained With a Fleet Manifest</div>

<!--
Challenge before you go: look at what it took to run that simple two-box app. Create a network. Run the database with a volume and a name. Run the web app with the same network, a name, and a published port. That's a pile of commands and flags you have to type in the right order, every time — for one app. There has to be a better way. Drop your guess in the comments. Next video we replace that entire pile with a single text file that brings up your whole fleet at once. That's Docker Compose, explained with a fleet manifest. See you on the dock.
-->
