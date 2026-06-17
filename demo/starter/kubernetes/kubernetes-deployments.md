---
theme: default
title: "Deployments — Explained With a Standing Order: Always Keep N Boxes Afloat"
info: |
  ## Deployments — Explained With "Always Keep N Boxes Afloat"
  Video 4 of Kubernetes Explained series.
  You never place pods by hand. You give HQ a standing order — "always keep N of these boxes
  running" — written in the ledger as desired state. HQ's reconciliation loop closes any gap
  between what you want and what's afloat, forever. That's a Deployment.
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
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> try to kill it the obvious way</div>
  <div class="port-mono" style="font-size:22px; line-height:1.7">
    <div><span class="port-dim">$</span> kubectl delete pod web-7c9f</div>
    <div><span class="port-good">pod "web-7c9f" deleted</span></div>
    <div><span class="port-teal">$</span> kubectl get pods</div>
    <div><span class="port-rust">web-2x8q   Running   3s ago</span> <span class="port-dim"># …a new one already took its place</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">You can't turn it off<br>by <span class="port-yellow">deleting it.</span></div>

<div v-click class="port-sub mt-6">Deployments — Explained With "Always Keep N Boxes Afloat"</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 4 of Kubernetes Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #3 — the one loop behind every "it just fixed itself."</div>

<!--
Let's start with something that genuinely confuses people the first time. You've got an app running in Kubernetes, and you want to kill one of its pods — so you do the obvious thing: kubectl delete pod. It says deleted. But list your pods a second later, and a brand-new one has already taken its place. You delete it again, it comes back again. You literally cannot turn the app off by deleting its pods. Beginners think Kubernetes is fighting them. It isn't — this is the single best feature in the whole system, and today you'll see exactly why. This is Deployments, explained with a standing order: always keep N boxes afloat. Welcome to Video 4. Stay for stop three — the one loop behind every "it just fixed itself."
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops on the standing order</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the standing order: a Deployment</span>
  <span class="el-chip"><span class="el-badge">2</span> desired vs actual</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">3</span> the reconciliation loop</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> the tally: a ReplicaSet</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> the myth: "just stop the pods"</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: delete a pod, watch it return</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — you give HQ an order; HQ keeps reality matching it, forever</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 3 and 5 are locked — the loop that heals, and why you never touch pods directly</div>

<!--
Six stops on the standing order. One: the Deployment itself. Two: desired versus actual state. Stop three is locked — the reconciliation loop, the heartbeat we teased back in the cluster video. Four: the tally underneath, called a ReplicaSet. Stop five is locked too: the myth that you stop an app by stopping its pods. And six: we delete a pod live and watch it march right back. One analogy throughout: you give headquarters an order, and HQ keeps reality matching it, forever.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-package-fill /> pods are disposable strangers — new one, new IP, gone any moment</span>
</div>

<div v-click class="port-display mt-10">If pods vanish constantly…<br>who keeps the <span class="port-yellow">right number</span> running?</div>

<!--
Last video we learned pods are disposable strangers: they come and go, crash, get replaced, each one a new box with a new address. Which leaves a glaring hole — if pods are that flimsy, who makes sure you always have the right number of them running? If you wanted three copies of your app and one dies at 3am, what brings it back? You're not going to babysit them by hand — that was the whole point of getting off one machine. So Kubernetes gives you something to declare your intent to, and it takes responsibility from there.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the standing order</div>

<h1>You don't place boxes — you place an order</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-ledger" style="max-width:330px">
    <div class="hd"><ph-clipboard-text-fill /> standing order</div>
    <div class="row">app: web</div>
    <div class="row">always keep: 3</div>
  </div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-clipboard-text-fill style="color:var(--port-yellow)" /> the real word: a Deployment</div>
    <div style="font-size:25px; line-height:1.4">an order that says <b>"always keep N identical boxes of this app running"</b></div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-hand-fill style="color:var(--port-dim)" /> you stop hand-placing pods</div>
    <div style="font-size:25px; line-height:1.4">you state the goal once — <b>HQ owns the pods</b> from then on</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> this is what you create in real life — <b>almost never bare pods</b></span>
</div>

</div>

<!--
Stop one: you don't place boxes one by one — you place an order. Instead of creating pods by hand, like we did in the last video's bonus, you hand headquarters a standing order: "for the app called web, always keep three identical boxes running." That order has a name: a Deployment. It's the thing you almost always create in real life, never bare pods. And the shift in responsibility is the whole point — you state the goal exactly once, and from that moment, HQ owns the pods. Creating them, watching them, replacing them: not your job anymore. You manage the order; HQ manages the boxes.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the order, written</div>

<h1>The order is tiny</h1>

<div class="el-card deep mt-4" style="max-width:760px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> deployment (the gist)</div>
  <div class="port-mono" style="font-size:21px; line-height:1.7">
    <div><span class="port-blue">kind:</span> Deployment</div>
    <div v-click><span class="port-blue">replicas:</span> <span class="port-yellow">3</span> &nbsp;<span class="port-dim"># how many boxes</span></div>
    <div v-click><span class="port-blue">image:</span> <span class="port-good">web:1.4</span> &nbsp;<span class="port-dim"># which cargo</span></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-target-fill /> you state <b>what</b> and <b>how many</b> — never the steps to get there</span>
</div>

<!--
And the order itself is surprisingly small. The heart of a Deployment is two lines: replicas, three — how many boxes you want — and image, web version 1.4 — which cargo goes in them. That's the gist. Notice what's not there: there are no instructions for how to create them, which ship to use, what to do if one dies. You state what you want and how many, and nothing about the steps to get there. That style of "describe the result, not the recipe" is going to matter enormously in a couple of stops. For now: a Deployment is a short wish list.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · desired vs actual</div>

<h1>Two numbers HQ always compares</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card hot">
    <div class="hd"><ph-notebook-fill style="color:var(--port-yellow)" /> desired state</div>
    <div style="font-size:26px; line-height:1.4">what the order says — <b>"I want 3"</b> — recorded in HQ's ledger</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-eye-fill style="color:var(--port-teal)" /> actual state</div>
    <div style="font-size:26px; line-height:1.4">what's <b>really afloat</b> right now — maybe 3, maybe 2</div>
  </div>
</div>

<div v-click class="mt-7 flex justify-center">
  <span class="el-chip"><ph-arrows-left-right-fill /> HQ's entire job: make <b>actual</b> match <b>desired</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> placing, healing, scaling — all just <b>chasing that match</b></span>
</div>

<!--
Stop two: the two numbers headquarters is obsessed with. The first is desired state — what your order says you want. "I want three." That's written into HQ's logbook, the ledger from the cluster video. The second is actual state — what's genuinely afloat on the water right now. Maybe it's three and all is well. Maybe a pod just crashed and it's two. And here is the entire job of Kubernetes, in one sentence: make actual state match desired state. That's it. Everything HQ does — placing, healing, scaling — is just chasing that match. Hold those two words, desired and actual, because the next stop is the engine that closes the gap between them.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">You ordered 3. One pod dies.<br>What does HQ <span class="port-yellow">do?</span></div>

<!--
Quick prediction. Your Deployment says you want three boxes, and three are running happily. Then one of them crashes and dies — now only two are afloat. What does headquarters do about it, and how fast? Picture the answer — you basically already know it from the intro, but now you'll see the mechanism.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the reconciliation loop <span class="port-dim">— locked</span></div>

<h1>The loop that never sleeps</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-yellow)" /> the reconciliation loop</div>
    <div style="font-size:27px; line-height:1.45">HQ <b>constantly</b> compares desired to actual, and acts to close any gap</div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip"><ph-eye-fill /> want 3, sees 2 → <b>starts 1 more</b> · want 3, sees 4 → <b>removes 1</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip teal"><ph-infinity-fill /> callback: this IS the "supervisors" from the cluster video — running forever</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">3</span> unlocked: "self-healing" is just this loop, doing its job</span>
</div>

<!--
Stop three, the locked one — and the single most important idea in all of Kubernetes: the reconciliation loop. Headquarters runs a loop that never sleeps. Over and over, forever, it asks: what do I want, and what do I have? If you want three and it sees two, it starts one more. If you want three and somehow there are four, it removes one. It is always, quietly, pulling reality toward your wish. And this is exactly the supervisors — the controllers — from the cluster video, finally doing their job in front of you. So the answer to the prediction: a pod dies, the loop notices the gap within seconds, and creates a replacement, with no human involved. That unlocks stop three: self-healing isn't a special feature — it's just this loop, doing what it always does.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · the loop, drawn</div>

<h1>Want 3 · see 2 · fix · repeat</h1>

<div class="port-flow mt-12 gap-5" style="flex-wrap:wrap">
  <div v-click class="port-actor"><div class="e" style="color:var(--port-yellow);font-size:38px"><ph-notebook-fill /></div><div class="l"><b>want 3</b>(ledger)</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor warm"><div class="e" style="font-size:38px"><ph-eye-fill /></div><div class="l"><b>see 2</b>(reality)</div></div>
  <div v-click class="port-arrow"></div>
  <div v-click class="port-actor good"><div class="e" style="font-size:38px"><ph-plus-circle-fill /></div><div class="l"><b>start 1</b>back to 3</div></div>
</div>

<!--
Here's the loop drawn out, and it's worth burning into memory because it's the shape of everything. Step one: check the ledger — I want three. Step two: look at reality — I see two. Step three: act — start one more, and we're back to three. Then the loop immediately starts over: want three, see three, nothing to do, wait a moment, check again. It runs continuously for the entire life of your app. Crash a pod, drain a whole ship, delete one by hand — doesn't matter; the loop sees the gap and closes it. This is why your app feels indestructible.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the tally</div>

<h1>Who actually counts the boxes?</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-card teal" style="max-width:300px"><div class="hd"><ph-list-numbers-fill style="color:var(--port-teal)" /> the tally</div><div style="font-size:24px;line-height:1.4">running: 3 / wanted: 3 ✓</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-stack-fill style="color:var(--port-yellow)" /> the real word: a ReplicaSet</div>
    <div style="font-size:25px; line-height:1.4">the thing that <b>enforces the exact count</b> — keep precisely N pods</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-eye-slash-fill style="color:var(--port-dim)" /> you rarely touch it</div>
    <div style="font-size:25px; line-height:1.4">the Deployment <b>creates and manages</b> the ReplicaSet for you</div>
  </div>
</div>

</div>

<!--
Stop four: who's actually counting? Between your Deployment and your pods sits a quiet middle-manager called a ReplicaSet. Its single job is to enforce the exact count — keep precisely N pods running, no more, no fewer. When the reconciliation loop needs to add or remove a box, it's really the ReplicaSet doing the tallying. Here's the good news, though: you almost never create or touch a ReplicaSet directly. The Deployment creates one for you and manages it behind the scenes. You'll see them in listings and now you'll know what they are — the tally keeper — but the Deployment is what you actually work with.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the chain of command</div>

<h1>Deployment → ReplicaSet → Pods</h1>

<div class="port-flow mt-10 gap-4" style="flex-direction:column; align-items:center">
  <div v-click class="port-card hot" style="min-width:360px;text-align:center"><div class="hd" style="justify-content:center"><ph-clipboard-text-fill style="color:var(--port-yellow)" /> Deployment <span class="port-dim">— the order you write</span></div></div>
  <div v-click class="port-arrow" style="transform:rotate(90deg)"></div>
  <div v-click class="port-card teal" style="min-width:360px;text-align:center"><div class="hd" style="justify-content:center"><ph-list-numbers-fill style="color:var(--port-teal)" /> ReplicaSet <span class="port-dim">— keeps the count</span></div></div>
  <div v-click class="port-arrow" style="transform:rotate(90deg)"></div>
  <div class="flex gap-3">
    <div class="port-container teal" style="min-width:78px;padding:12px"><div class="ttl" style="font-size:15px">pod</div></div>
    <div class="port-container blue" style="min-width:78px;padding:12px"><div class="ttl" style="font-size:15px">pod</div></div>
    <div class="port-container rust" style="min-width:78px;padding:12px"><div class="ttl" style="font-size:15px">pod</div></div>
  </div>
</div>

<div v-click class="port-sub mt-7">you create the <b style="color:var(--port-ink)">Deployment</b> — everything below is managed for you</div>

<!--
Here's the chain of command, top to bottom. You create a Deployment — the order. The Deployment creates a ReplicaSet — the tally that keeps the count. And the ReplicaSet creates the pods — the actual boxes, each wrapping your container from last video. Three layers, but you only ever touch the top one. You write the Deployment; the ReplicaSet and the pods are created and managed for you, all the way down. That's the power of declaring intent: you describe the top of the chain, and Kubernetes builds and maintains everything beneath it.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">You want to <span class="port-yellow">stop</span> your app.<br>Do you delete the pods?</div>

<!--
Here's the prediction for the locked myth. You're done for the day and you want to shut your app down completely. The instinct, coming from the old world, is to go delete the running pods. Will that work? We saw in the intro that deleting a pod just brings a new one back — so what actually stops the app? Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust · stop 5</div>

<h1>"To stop it, just delete the pods"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"I start and stop my app by creating and deleting its pods directly."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">The Deployment <b>owns the pods</b>. Delete one and the loop replaces it — you're fighting HQ.</div>
    <div class="el-body">To really stop it, change the <span class="port-yellow">desired number</span>: set replicas to 0 (or delete the Deployment).</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: change the wish, not the boxes</span>
</div>

<!--
The myth: I start and stop my app by creating and deleting its pods directly. The reality: you don't, and you can't — the Deployment owns those pods. Delete one and the reconciliation loop instantly replaces it; you're literally fighting headquarters, and headquarters always wins. So how do you actually stop the app? You change the desired number. Set replicas to zero, and HQ dutifully removes all the boxes and keeps it at zero — because now zero is what you want. Or delete the Deployment itself, which retires the order entirely. That unlocks stop five, the mantra for all of Kubernetes: change the wish, not the boxes. You never manipulate reality directly; you change what you've declared, and let the loop make it so.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · why this is the whole game</div>

<h1>Declarative, not step-by-step</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div v-click class="port-card warm">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">↻</span> imperative (old way)</div>
    <div style="font-size:24px; line-height:1.4">"start a box, start another, watch them, restart on crash…" — you run every step</div>
  </div>
  <div v-click class="port-card good">
    <div class="hd"><span class="mk port-good">◎</span> declarative (Kubernetes)</div>
    <div style="font-size:24px; line-height:1.4">"I want 3 of web:1.4" — HQ figures out <b>every step</b> to make it true</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-arrows-clockwise-fill /> callback Compose: you describe the END STATE — re-applying the same order changes <b>nothing</b></span>
</div>

<!--
And let's name why this design is the whole game. The old way is imperative: you issue step-by-step commands — start a box, start another, now watch them, now restart the one that crashed. You are the loop, and you never get to sleep. Kubernetes is declarative: you state the end result — I want three of web 1.4 — and headquarters figures out every step needed to make reality match, and keep matching. If you've seen the Docker series, this is the same leap Compose made, now supercharged and running forever. One beautiful consequence: re-applying the exact same order changes nothing, because you're already in the desired state. You describe the destination; the loop owns the route.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Deployment = the Standing Order</div>

<div class="port-sub mt-4">how you actually run apps in Kubernetes</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-clipboard-text-fill style="color:var(--port-yellow)" /> <b>Deployment</b> → "always keep N boxes" (the order)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-notebook-fill style="color:var(--port-teal)" /> <b>desired vs actual</b> → what you want vs what's afloat</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-arrows-clockwise-fill style="color:var(--port-yellow)" /> <b>reconciliation loop</b> → closes the gap, forever</div></div>
  <div v-click class="port-card"><div class="hd"><ph-list-numbers-fill style="color:var(--port-teal)" /> <b>ReplicaSet</b> → the tally (managed for you)</div></div>
  <div v-click class="port-card good"><div class="hd"><ph-heartbeat-fill class="port-good" /> <b>self-healing</b> → just the loop doing its job</div></div>
  <div v-click class="port-card warm"><div class="hd"><span class="mk" style="color:var(--port-rust)">!</span> <b>to stop</b> → change the wish (replicas), not the pods</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — the pattern every Kubernetes object follows</div>

<!--
Your decoder ring for Deployments. A Deployment is the standing order: always keep N boxes. Desired versus actual is the comparison at its heart — what you want against what's afloat. The reconciliation loop closes that gap, forever. The ReplicaSet is the tally underneath, managed for you. Self-healing isn't magic — it's just that loop doing its job. And to stop an app, you change the wish — set replicas down — never delete the pods. Pause and screenshot this, because here's the secret: desired-state, reconciliation, change-the-wish — this exact pattern is how every single Kubernetes object works, not just Deployments.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Delete a pod, watch it return — live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> kubectl create deployment web --image=nginx --replicas=3</div>
    <div v-click><span class="port-dim">$</span> kubectl get pods <span class="port-dim">→</span> <span class="port-good">web-aaa, web-bbb, web-ccc</span> <span class="port-dim"># 3 afloat</span></div>
    <div v-click class="mt-1"><span class="port-dim">$</span> kubectl delete pod web-aaa <span class="port-dim"># throw one overboard</span></div>
    <div v-click><span class="port-dim">$</span> kubectl get pods <span class="port-dim">→</span> web-bbb, web-ccc, <span class="port-rust">web-ddd</span> <span class="port-dim"># still 3! a new one appeared</span></div>
    <div v-click class="mt-1"><span class="port-dim">$</span> kubectl scale deployment web --replicas=0 <span class="port-dim"># the real off switch</span></div>
    <div v-click><span class="port-dim">$</span> kubectl get pods <span class="port-dim">→ No resources found</span></div>
    <div v-click><span class="port-good">✓ now 0 boxes — because 0 is what you asked for</span></div>
  </div>
</div>

<!--
Let's prove it live. kubectl create deployment web, image nginx, replicas three — one command, the standing order is placed. get pods shows three boxes afloat: web-aaa, bbb, ccc. Now the fun part: kubectl delete pod web-aaa — throw one overboard. List again, and there are still three — bbb, ccc, and a brand-new web-ddd that the loop created within seconds. You did not get two; you got three, because three is what you declared. Try as you might, you can't reduce the count by deleting. So here's the real off switch: kubectl scale deployment web replicas zero. Now you get zero boxes — and they stay gone — because zero is now your desired state. Change the wish, and reality follows.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-arrows-clockwise-fill class="i-ok" /> deleting a pod <b>can't beat the loop</b> — it replaced it instantly</li>
    <li><ph-clipboard-text-fill class="i-ok" /> the only real lever is the <b>desired count</b> (replicas)</li>
    <li><ph-heartbeat-fill class="i-ok" /> you never managed pods — you <b>managed the order</b></li>
  </ul>
</div>

<div v-click class="port-sub mt-7">stop fighting reality — <b style="color:var(--port-ink)">change what you declared</b></div>

<!--
What did that prove? Three things. Deleting a pod can't beat the reconciliation loop — it replaced the box instantly, every time. The only real lever you have is the desired count, the replicas number; that's the knob, not the pods. And across the whole demo you never actually managed a pod — you managed the order, and let HQ manage the pods. That's the mental flip this whole video is about: stop fighting reality directly, and instead change what you declared. Internalize that, and Deployments — and honestly most of Kubernetes — suddenly feel calm and predictable.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-5">
  <div class="port-actor"><div class="e" style="color:var(--port-yellow);font-size:38px"><ph-clipboard-text-fill /></div><div class="l"><b>you declare N</b></div></div>
  <div class="port-arrow"></div>
  <div class="port-actor good"><div class="e" style="font-size:38px"><ph-infinity-fill /></div><div class="l"><b>HQ keeps it true</b></div></div>
</div>

<div class="port-display mt-12">Declare the number.<br>The loop <span class="port-yellow">keeps it true.</span></div>

<!--
So here's the whole video in one line. You never place or babysit pods. You write a Deployment — a standing order for N identical boxes — and that desired number lives in HQ's ledger. A reconciliation loop runs forever, comparing what you want to what's afloat, and closing any gap: a crashed box is replaced, an extra is removed, all on its own. To change anything, you change the wish, never the boxes. Declare the number; the loop keeps it true.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 4 · Deployments — Explained With "Always Keep N Boxes Afloat"</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:35px; font-family:'Space Grotesk',sans-serif; font-weight:700">If changing the wish replaces boxes… can you ship a <span class="port-yellow">new version</span> with zero downtime?</div>
  <div class="port-sub mt-2">Drop your guess — next video swaps cargo on a moving ship.</div>
</div>

<div v-click class="port-sub mt-8">next video: Self-Healing &amp; Rollouts — Explained With Man-Overboard Recovery</div>

<!--
Challenge before you go: we just saw that changing your desired state makes Kubernetes add and remove boxes to match. So here's the natural next question — if you change the image from version 1.4 to 1.5, can Kubernetes swap your app to the new version while it's serving live traffic, with zero downtime? And what happens if the new version is broken? Drop your guess in the comments. Next video we swap cargo on a moving ship: self-healing and rolling updates, explained with man-overboard recovery. See you on the dock.
-->
