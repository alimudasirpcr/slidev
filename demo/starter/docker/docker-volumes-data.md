---
theme: default
title: "Volumes & Persistent Data — Explained With a Dockside Warehouse"
info: |
  ## Volumes & Persistent Data — Explained With a Dockside Warehouse
  Video 9 of Docker Explained series.
  Cargo written on the box itself gets scrapped with the box. To keep it, store it in a
  separate dockside warehouse the box plugs into — the warehouse outlives any box. That
  warehouse is a volume.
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
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> a thousand rows… gone</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-dim">$</span> docker run <span class="port-good">postgres</span> &nbsp;<span class="port-dim"># a database</span></div>
    <div><span class="port-teal">→ added 1,000 rows of data</span></div>
    <div><span class="port-dim">$</span> docker rm &amp; run a fresh one</div>
    <div><span class="port-rust">→ 0 rows. everything's gone.</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">It's not a bug.<br>The box is <span class="port-yellow">meant to be thrown away.</span></div>

<div v-click class="port-sub mt-6">Volumes &amp; Persistent Data — Explained With a Dockside Warehouse</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 9 of Docker Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #2 — <code>stop</code> and <code>rm</code> do very different things to your data.</div>

<!--
Run a database in a container. Add a thousand rows of data. Then remove that container and run a fresh one — and every single row is gone. This terrifies every beginner the first time it happens, and the instinct is to think Docker is broken. It isn't. This is by design. Containers are disposable boxes — they're meant to be thrown away and re-stamped — so your data has to live somewhere the box doesn't. That somewhere is a volume. This is volumes and persistent data, explained with a dockside warehouse. Welcome to Docker Explained, Video 9. And stay for stop two, because stop and rm do very different things to your data.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on keeping your cargo</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> why data vanishes — the disposable box</span>
  <span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">2</span> <code>stop</code> vs <code>rm</code> — what actually destroys data</span>
  <div v-click><span class="el-chip"><span class="el-badge">3</span> the dockside warehouse: a volume</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> plugging in: <code>-v</code></span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> two kinds: named volume vs bind mount</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: data survives <code>rm</code>, live</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — cargo on the box dies with it · cargo in a warehouse lives on</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 2 and 5 are locked — the distinctions that save your data</div>

<!--
Six stops on keeping your cargo. One: why data vanishes — the disposable box. Stop two is locked: stop versus rm, and which one actually destroys your data. Three: the dockside warehouse — a volume. Four: how you plug a box into it, with dash v. Stop five is locked too: the two kinds of warehouse, named volumes and bind mounts. Then a cheat sheet and a live demo where data survives a remove. One analogy: cargo written on the box dies with the box; cargo in a warehouse lives on.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-warehouse-fill /> a registry is a warehouse that stores molds</span>
</div>

<div v-click class="port-display mt-10">Molds have a home.<br>But where does your app's <span class="port-yellow">data</span> live?</div>

<!--
Last video we gave molds a home — the registry, a warehouse that stores images. But a registry only stores molds, not the data your running app produces: the rows in your database, the files users upload, the logs. So where does that live? As we just saw, if the answer is inside the box, you're in trouble. Let's find out exactly why — and then fix it for good.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the disposable box</div>

<h1>Why your data vanishes</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div class="flex justify-center">
  <div class="flex flex-col-reverse gap-2" style="width:300px">
    <div class="port-layer base"><span>the image (read-only)</span></div>
    <div v-click class="port-layer sheet"><span>your data → writable layer</span></div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-pencil-simple-fill style="color:var(--port-yellow)" /> callback: DK04</div>
    <div style="font-size:27px; line-height:1.4">by default, data lands on the box's <b>writable layer</b> — the scribbles</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> scrap the box…</div>
    <div style="font-size:27px; line-height:1.4">the scribbles go <b>in the bin with it</b> — data and all</div>
  </div>
</div>

</div>

<!--
Stop one: why it vanishes. Remember from video four, every container gets a thin writable layer on top of the read-only image — the scribbles. By default, everything your app writes — database rows, uploaded files, everything — lands on that writable layer, inside the box. And we learned in video seven what happens when you rm a box: its scribbles go straight in the bin with it. So your data isn't being deleted by some bug. It was sitting in the one place that's designed to be thrown away. Scrap the box, scrap the data.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · by design</div>

<h1>Disposable is a feature</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card" style="max-width:880px">
    <div class="hd"><ph-recycle-fill style="color:var(--port-teal)" /> boxes are ephemeral</div>
    <div style="font-size:28px; line-height:1.45">you scrap and re-stamp them constantly — deploys, crashes, scaling</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><ph-lightbulb-fill class="port-good" /> so the rule is…</div>
    <div style="font-size:28px; line-height:1.45">never keep anything you care about <b>inside</b> a box — it must outlive the box</div>
  </div>
</div>

<!--
And here's the mindset shift: that disposability is a feature, not a flaw. The whole power of containers is that you can scrap and re-stamp them constantly — every deploy, every crash recovery, every time you scale up replaces boxes with fresh ones. That only works if boxes are throwaway. So the rule that falls out is simple but absolute: never keep anything you care about inside a box. Anything that matters has to live somewhere that outlives the box. The question is just — where?
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You <code>docker stop</code> the container<br>(not <code>rm</code>). Is your data <span class="port-yellow">gone?</span></div>

<!--
Quick prediction, and this one catches almost everyone. You don't remove the container — you just stop it. docker stop, not docker rm. The box is powered down but still sitting on deck. Is your data gone? Yes or no? Picture your answer before the reveal.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · stop vs rm <span class="port-dim">— locked</span></div>

<h1><code>stop</code> keeps it · <code>rm</code> destroys it</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card good">
    <div class="hd"><ph-pause-circle-fill class="port-good" /> docker stop</div>
    <div style="font-size:26px; line-height:1.4">box powered down, still on deck — <b>scribbles intact</b>. Start it again, data's there</div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> docker rm</div>
    <div style="font-size:26px; line-height:1.4">box scrapped — <b>scribbles binned</b>. That's when inside-the-box data dies</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><span class="el-badge ghost">2</span> stopping is safe · <b>removing</b> is what deletes data held inside the box</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> careful: <code>docker run</code> a "fresh" box is a <b>new box</b> — old scribbles aren't in it</span>
</div>

<!--
Stop two, the first locked one — and the distinction that confuses everyone. docker stop powers the box down, but it's still sitting on deck, and its scribbles are completely intact. Start that same box again with docker start, and your data is right where you left it. Stopping is safe. It's docker rm that scraps the box and bins the scribbles — that is the exact moment inside-the-box data dies. So the headline: stopping is safe, removing is what deletes data held inside the box. One gotcha, though — and it's the one from the intro: when you docker run a fresh box, that's a brand-new box. It doesn't inherit the old box's scribbles. That's why our database came up empty.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 2</div>

<h1>"Stopping a container deletes my data"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"My data disappears whenever the container stops."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body"><b>Stopping</b> keeps everything — <b>removing</b> is what deletes data that lived inside the box.</div>
    <div class="el-body">The real fix: don't store it in the box at all. Put it in a <span class="port-yellow">volume</span>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">2</span> unlocked: the box is the wrong place for data — full stop</span>
</div>

<!--
Let's bust the myth cleanly. The myth: my data disappears whenever the container stops. The reality: no — stopping keeps everything; it's removing that deletes data that lived inside the box. But here's the deeper point. Relying on never removing your container is a terrible plan, because removing and re-stamping boxes is normal, healthy Docker. The real fix isn't to baby your container — it's to not store data in the box at all. Put it somewhere outside. That unlocks stop two: the box is the wrong place for data, full stop. Now let's build the right place.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the dockside warehouse</div>

<h1>Store cargo outside the box</h1>

<div class="grid grid-cols-2 gap-10 mt-8 items-center">

<div v-click class="flex justify-center">
  <div class="port-actor" style="max-width:340px"><div class="e" style="width:150px;height:150px;font-size:72px;color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>dockside warehouse</b>outlives every box</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-database-fill style="color:var(--port-yellow)" /> the real word: a volume</div>
    <div style="font-size:28px; line-height:1.4">storage that lives <b>outside the box</b>, managed separately</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><ph-shield-check-fill class="port-good" /> it survives everything</div>
    <div style="font-size:28px; line-height:1.4">scrap the box, re-stamp it — the warehouse and its cargo <b>stay put</b></div>
  </div>
</div>

</div>

<!--
Stop three: the dockside warehouse. Instead of scribbling cargo on the box, you build a separate warehouse on the dock and keep the cargo there. Docker's name for that warehouse is a volume — storage that lives outside the container, managed independently of it. And this is the whole payoff: a volume survives everything that happens to the box. Stop the box, remove it, re-stamp a fresh one — the warehouse and every crate of cargo in it stay exactly where they are. The box is disposable; the warehouse is permanent.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · plug it in</div>

<h1>The box plugs into the warehouse</h1>

<div class="port-flow mt-12 gap-8">
  <div v-click class="port-container teal"><div class="id">disposable</div><div class="ttl">the box</div></div>
  <div v-click class="flex flex-col items-center gap-1">
    <div class="port-arrow"></div>
    <span style="font-size:17px;color:var(--port-yellow);font-family:'JetBrains Mono'">writes to →</span>
  </div>
  <div v-click class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>the volume</b>permanent</div></div>
</div>

<div v-click class="mt-10 flex justify-center">
  <span class="el-chip"><ph-plugs-connected-fill /> the app writes to a folder that's actually <b>the warehouse</b>, not the box</span>
</div>

<!--
Here's how it connects. You plug the box into the warehouse. From inside, the app just writes to a normal folder — say, slash var slash lib slash postgresql. But that folder isn't part of the box's scribbles anymore; it's wired straight through to the volume. So every write lands in the permanent warehouse, not on the disposable box. The app doesn't even know the difference — it writes files like always. You just told Docker that one particular folder lives in the warehouse instead of the box.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · plugging in</div>

<h1><code>-v</code> — the plug</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:22px; line-height:1.75">
    <div><span class="port-dim">$</span> docker run <span class="port-yellow">-v</span> <span class="port-teal">pgdata</span>:<span class="port-blue">/var/lib/postgresql/data</span> postgres</div>
    <div v-click class="mt-2"><span class="port-teal">pgdata</span> <span class="port-dim">= the warehouse (the volume)</span></div>
    <div v-click><span class="port-blue">/var/lib/postgresql/data</span> <span class="port-dim">= the folder inside the box</span></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-plugs-connected-fill /> read it as <b>warehouse : folder-inside-the-box</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip"><ph-info-fill /> <code>--mount</code> does the same thing, just more explicitly</span>
</div>

<!--
Stop four: the plug itself, the dash v flag. You write docker run, dash v, then pgdata colon slash var slash lib slash postgresql slash data, then the image. Two halves, split by the colon. The left half, pgdata, is the warehouse — the volume's name. The right half is the folder inside the box that should be wired to it. So read dash v as warehouse colon folder-inside-the-box. Now everything Postgres writes to that data folder flows into the pgdata warehouse, safe outside the container. You'll also see the longer dash dash mount syntax — it does exactly the same job, just spelled out more explicitly. Dash v is the quick one you'll use most.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">Two kinds of warehouse: one Docker <span class="port-yellow">manages</span>,<br>one points at <span class="port-yellow">your own folder</span>. Which when?</div>

<!--
Here's the prediction for the second locked stop. There are actually two kinds of warehouse you can plug a box into. One is fully managed by Docker — it picks the spot and looks after it. The other points directly at a folder on your own computer. Both keep your data outside the box. So when would you reach for each one? Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · two kinds <span class="port-dim">— locked</span></div>

<h1>Named volume vs bind mount</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card hot">
    <div class="hd"><ph-warehouse-fill style="color:var(--port-yellow)" /> named volume</div>
    <div style="font-size:25px; line-height:1.4">a <b>labelled warehouse Docker builds &amp; manages</b> for you (<code>-v pgdata:/...</code>)</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-arrow-bend-down-right-fill style="color:var(--port-teal)" /> bind mount</div>
    <div style="font-size:25px; line-height:1.4">a <b>direct conveyor to one of YOUR folders</b> (<code>-v ./code:/app</code>)</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill /> the tell: a <b>name</b> → named volume · a <b>path</b> (<code>./</code> or <code>/</code>) → bind mount</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> same <code>-v</code> plug — Docker's warehouse, or a conveyor to yours</span>
</div>

<!--
Stop five, the second locked one. Both kinds use the same dash v plug, but the left side tells them apart. A named volume — like pgdata — is a labelled warehouse that Docker builds and manages entirely for you. You don't know or care where on disk it lives; Docker handles it. A bind mount, by contrast, points at a specific folder on your own machine — like dot slash code colon slash app. It's a direct conveyor belt between one of your own buildings and the box. The quick tell is the left side: if it's a plain name, it's a named volume; if it's a file path, starting with dot-slash or slash, it's a bind mount. Same plug, two destinations: Docker's warehouse, or a conveyor straight to yours.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · which when</div>

<h1>Which one do I reach for?</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card hot">
    <div class="hd"><ph-database-fill style="color:var(--port-yellow)" /> named volume → <b>data</b></div>
    <div style="font-size:25px; line-height:1.4">databases, uploads, anything in production — let Docker manage it</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-code-fill style="color:var(--port-teal)" /> bind mount → <b>dev</b></div>
    <div style="font-size:25px; line-height:1.4">live-edit code on your machine, see it <b>instantly</b> in the box</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-lightbulb-fill /> rule of thumb: <b>named volume</b> for real data · <b>bind mount</b> for local development</span>
</div>

<!--
So which do you reach for? The rule of thumb is clean. Use a named volume for real data — databases, user uploads, anything in production. You want Docker managing that storage properly, and you don't want it tangled up in your project folder. Use a bind mount for development — when you want to edit code on your laptop and have the running container pick up the change instantly, with no rebuild. That live-reload workflow is powered by a bind mount. So: named volume for data you must keep, bind mount for code you're actively editing.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Why it matters</div>

<h1>This is why databases need volumes</h1>

<div v-click class="mt-8 flex justify-center">
  <div class="port-card good" style="max-width:900px">
    <div class="hd"><ph-database-fill class="port-good" /> the whole point, in one line</div>
    <div style="font-size:30px; line-height:1.45">a database that <b>loses its data every restart</b> is worse than useless</div>
  </div>
</div>

<div v-click class="port-sub mt-7">every real database container runs with a volume — <b style="color:var(--port-ink)">always</b></div>

<!--
And this is the punchline of the whole video. A database whose data evaporates every time the container restarts isn't just inconvenient — it's worse than useless; you can't trust it with anything. That single fact is the reason volumes exist. So here's the rule you'll never break once you've learned it the hard way: every real database container runs with a volume attached, always. The moment you run Postgres, MySQL, Mongo — anything that holds state — you give it a named volume in the same breath. No exceptions.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Box Scribbles <span class="port-yellow">→</span> Dockside Warehouse</div>

<div class="port-sub mt-4">where your data lives, and what survives what</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card warm"><div class="hd"><ph-pencil-simple-fill style="color:var(--port-rust)" /> <b>writable layer</b> → in the box · dies on <code>rm</code></div></div>
  <div v-click class="port-card"><div class="hd"><ph-pause-circle-fill style="color:var(--port-teal)" /> <b><code>stop</code> vs <code>rm</code></b> → stop keeps · rm destroys</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-warehouse-fill style="color:var(--port-yellow)" /> <b>volume</b> → storage outside the box, survives</div></div>
  <div v-click class="port-card"><div class="hd"><ph-database-fill style="color:var(--port-teal)" /> <b>named volume</b> → Docker-managed · for data</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrow-bend-down-right-fill style="color:var(--port-teal)" /> <b>bind mount</b> → your host folder · for dev</div></div>
  <div v-click class="port-card"><div class="hd"><ph-plugs-connected-fill style="color:var(--port-yellow)" /> <b><code>-v</code></b> → warehouse : folder-in-box</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — keep data you care about out of the box</div>

<!--
Your decoder ring for data. The writable layer is inside the box and dies on rm. Stop versus rm: stop keeps your data, rm destroys it. A volume is storage outside the box that survives everything. A named volume is Docker-managed, and you use it for real data. A bind mount points at your own host folder, and you use it for development. And dash v is the plug — read it as warehouse colon folder-in-the-box. Pause and screenshot this, and live by the one rule: keep data you care about out of the box.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Data survives <code>rm</code> — live</h1>

<div class="el-card deep mt-4" style="max-width:940px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> docker run -d <span class="port-yellow">-v</span> mydata:/data --name box1 alpine sleep 1d</div>
    <div v-click><span class="port-dim">$</span> docker exec box1 sh -c <span class="port-good">'echo hello &gt; /data/note.txt'</span></div>
    <div v-click><span class="port-dim">$</span> docker <span class="port-rust">rm -f</span> box1 &nbsp;<span class="port-dim"># scrap the box completely</span></div>
    <div v-click class="mt-2"><span class="port-dim">$</span> docker run <span class="port-yellow">-v</span> mydata:/data --name box2 alpine cat /data/note.txt</div>
    <div v-click><span class="port-good">hello</span></div>
    <div v-click><span class="port-good">✓ box1 is gone — the data came back on box2, from the volume</span></div>
  </div>
</div>

<!--
Let's prove it live. We run box one and plug in a named volume, mydata, at slash data. Then we exec into it and write a file — echo hello into slash data slash note dot txt. Now the destructive part: docker rm dash f box1. The box is completely scrapped, gone. If that file had been on the box's scribbles, it would be gone too. But watch — we run a brand-new box, box two, and plug in the same mydata volume, and cat the file. There it is: hello. Box one is gone, but the data came right back on box two, straight out of the warehouse. That's persistence — the data outlived the box.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-trash-fill class="i-ok" /> the box was <b>fully removed</b> — data inside it would have died</li>
    <li><ph-warehouse-fill class="i-ok" /> the volume <b>outlived the box</b> and attached to a fresh one</li>
    <li><ph-plugs-connected-fill class="i-ok" /> same <code>-v</code> name → <b>same warehouse</b>, any box can plug in</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">boxes come and go — the <b style="color:var(--port-ink)">warehouse stays</b></div>

<!--
What did that prove? Three things. The box was fully removed — anything on its scribbles would have died with it. The volume outlived the box and happily attached to a fresh one. And because we used the same volume name, both boxes plugged into the same warehouse — any box can. That's the entire model in three lines. Boxes come and go; the warehouse stays. Internalize that and you'll never lose data to a container again.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-6">
  <div class="port-container teal"><div class="id">disposable</div><div class="ttl">box</div></div>
  <div class="port-arrow"></div>
  <div class="port-actor"><div class="e" style="color:var(--port-yellow)"><ph-warehouse-fill /></div><div class="l"><b>volume</b>permanent</div></div>
</div>

<div class="port-display mt-12">Boxes are throwaway.<br>Keep your data in <span class="port-yellow">the warehouse.</span></div>

<!--
So here's the whole video in one line. Boxes are throwaway by design — that's their strength, not their weakness. So anything you need to keep can't live in the box; it lives in a volume, the dockside warehouse that outlasts every container. Use a named volume for data, a bind mount for dev, and plug in with dash v. Boxes are throwaway — keep your data in the warehouse.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 9 · Volumes &amp; Persistent Data — Explained With a Dockside Warehouse</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">Your app box and your database box are <span class="port-yellow">side by side</span>. How do they even talk?</div>
  <div class="port-sub mt-2">Drop your guess — next video lays down the port's roads between boxes.</div>
</div>

<div v-click class="port-sub mt-8">next video: Container Networking — Explained With the Port's Road System</div>

<!--
Challenge before you go: you've now got a database box with a safe volume, and an app box that needs to read from it. They're sitting right next to each other on the dock — but each box is sealed and isolated, remember, from way back in video three. So how do they actually talk to each other? And how does the outside world reach your app at all? Drop your guess in the comments. Next video we lay down the roads and gates of the port — how boxes find each other and connect. That's Container Networking, explained with the port's road system. See you on the dock.
-->
