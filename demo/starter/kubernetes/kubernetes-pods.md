---
theme: default
title: "Pods — Explained With a Box That Always Travels Together"
info: |
  ## Pods — Explained With a Box That Always Travels Together
  Video 3 of Kubernetes Explained series.
  Kubernetes never runs a bare container — it wraps it in a pod (a box). Usually one
  container per box, but tightly-bound helpers ride in the SAME box, sharing one address and
  one crate. Pods are disposable, and a re-created pod gets a brand-new IP.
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
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> the word every tutorial assumes you know</div>
  <div class="port-mono" style="font-size:23px; line-height:1.7">
    <div><span class="port-dim">"Kubernetes runs your containers."</span></div>
    <div><span class="port-rust">✗ not directly. it runs… pods.</span></div>
    <div><span class="port-teal"># get this one word wrong and nothing else lands</span></div>
  </div>
</div>

<div v-click class="port-display port-kinetic mt-7">It doesn't run containers.<br>It runs <span class="port-yellow">boxes.</span></div>

<div v-click class="port-sub mt-6">Pods — Explained With a Box That Always Travels Together</div>

<div v-click class="port-sub mt-3" style="font-size:32px">Video 3 of Kubernetes Explained</div>

<div v-click class="port-small mt-4" style="color:var(--port-dim)">Stay for stop #3 — yes, one box can carry more than one container. Here's when.</div>

<!--
Here's a sentence you'll read everywhere: "Kubernetes runs your containers." It's not quite true. Kubernetes doesn't run containers directly — the smallest thing it will ever touch is something called a pod. And this is the word that quietly breaks people: get the relationship between a pod and a container wrong, and every tutorial after this stops making sense. So we're going to nail it. Kubernetes doesn't run containers — it runs boxes. This is Pods, explained with a box that always travels together. Welcome to Kubernetes Explained, Video 3. Stay for stop three, where yes, one box can carry more than one container — and you'll see exactly when.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>The route</div>

<h1>6 stops inside the box</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the pod: the smallest unit</span>
  <span class="el-chip"><span class="el-badge">2</span> inside: usually one container</span>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">3</span> what the box's contents share</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">4</span> the rule: one concern per box</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">5</span> pods are disposable (and lose their address)</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: run a pod, watch its IP vanish</span></div>
</div>

<div v-click class="port-sub mt-8">one analogy — a pod is a box that wraps your cargo and travels as one</div>

<div v-click class="port-small mt-3" style="color:var(--port-dim)">stops 3 and 5 are locked — what's shared inside, and why a pod's address can't be trusted</div>

<!--
Six stops inside the box. One: the pod — the smallest unit. Two: what's inside it — usually a single container. Stop three is locked: what the contents of a box share with each other. Four: the rule of thumb — one concern per box. Stop five is locked too: pods are disposable, and when one comes back, it loses its address. And six: we run a real pod and watch its IP vanish, live. One analogy throughout: a pod is a box that wraps your cargo and travels as one.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Last time</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-boat-fill /> HQ ships "boxes" to the worker ships and runs them</span>
</div>

<div v-click class="port-display mt-10">All series we've said "box."<br>Time to open <span class="port-yellow">one.</span></div>

<!--
Last video, headquarters spent the whole time shipping, placing, and healing things we kept calling boxes — assigning them to ships, restarting them when they sank. And in the very first video too: boxes, boxes, boxes. We've leaned on that word the entire series without ever opening one. Today we open the box. Because in Kubernetes, that box has a precise name and a precise job — and it is not simply a container.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 1 · the smallest unit</div>

<h1>Kubernetes wraps every container in a box</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">

<div v-click class="flex justify-center">
  <div class="port-container teal" style="min-width:240px"><div class="id">the pod</div><div class="ttl">a box</div></div>
</div>

<div class="flex flex-col gap-4">
  <div v-click class="port-card hot">
    <div class="hd"><ph-package-fill style="color:var(--port-yellow)" /> the real word: a pod</div>
    <div style="font-size:26px; line-height:1.4">the <b>smallest thing</b> Kubernetes will create, schedule, or heal</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-cube-fill style="color:var(--port-dim)" /> it never touches a bare container</div>
    <div style="font-size:26px; line-height:1.4">your container is always <b>wrapped in a pod</b> first</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> everything HQ placed &amp; healed last video — those were all <b>pods</b></span>
</div>

</div>

<!--
Stop one: the smallest unit. In Kubernetes, you never hand the system a naked container. You wrap it in a box — and that box is called a pod. The pod is the smallest thing Kubernetes will ever create, schedule onto a ship, or heal. Everything HQ did last video — placing boxes, replacing sunk ones — it was doing to pods, not to bare containers. So whenever you heard "box" in this series, the real word was pod. Kubernetes touches the box; it never touches the cargo inside directly. That one rule reorganizes everything.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · inside the box</div>

<h1>Inside: usually just one container</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card teal" style="max-width:860px">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> the cargo = your container</div>
    <div style="font-size:27px; line-height:1.45">most pods hold <b>exactly one container</b> — your app, from the Docker world</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrow-down-fill /> "one box, one container" is the normal, everyday case</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> so 90% of the time: pod ≈ "my container, plus a Kubernetes wrapper"</span>
</div>

<!--
Stop two: what's inside the box. And the reassuring news first — most of the time, a pod holds exactly one container. That container is your app, the exact same container from the Docker world, built from an image. So the common, everyday case is dead simple: one box, one container. Ninety percent of the time, you can read "pod" as "my container, plus a thin Kubernetes wrapper around it." If that were the whole story, you might ask why bother with the wrapper at all. The answer is the locked stop coming up — because sometimes a box carries more than one.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 2 · why a wrapper?</div>

<h1>Why wrap it at all?</h1>

<div class="grid grid-cols-1 gap-3 mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card">
    <div class="hd"><ph-identification-card-fill style="color:var(--port-teal)" /> a stable identity</div>
    <div style="font-size:25px; line-height:1.4">the pod gets a name, an address, and labels — things HQ can track</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrows-in-fill style="color:var(--port-teal)" /> a unit to move as one</div>
    <div style="font-size:25px; line-height:1.4">scheduled, healed, and scaled <b>as a single thing</b> — not piece by piece</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-package-fill style="color:var(--port-dim)" /> room for a helper</div>
    <div style="font-size:25px; line-height:1.4">if a container needs a tightly-bound buddy, the box can hold both</div>
  </div>
</div>

<!--
So why wrap a container in a box at all? Three reasons. First, identity: the pod gives the cargo a stable name, an address, and labels — handles that headquarters can actually track and manage. A bare container has none of that in Kubernetes' eyes. Second, it's a unit that moves as one: the pod is scheduled, healed, and scaled as a single thing, rather than HQ juggling loose containers piece by piece. And third — the interesting one — the box has room for a helper. Sometimes your main container needs a tightly-bound buddy riding along, and the box is what lets them travel together. Which raises the obvious question.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="port-display mt-8">Can a single box carry<br><span class="port-yellow">more than one</span> container?</div>

<!--
Quick prediction. We just hinted at it: can a single pod — one box — actually carry more than one container at the same time? And if it can, when on earth would you want that, instead of just two separate boxes? Picture your answer before the reveal.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · multi-container pods</div>

<h1>Sometimes a box carries a helper</h1>

<div v-click class="flex justify-center mt-6">
  <div class="port-card hot" style="max-width:680px">
    <div class="hd"><ph-package-fill style="color:var(--port-yellow)" /> one pod</div>
    <div class="flex gap-4 mt-2">
      <span class="el-chip teal"><ph-cube-fill /> main app</span>
      <span class="el-chip"><ph-cube-fill /> helper (sidecar)</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-arrows-in-fill /> a <b>sidecar</b> = a helper container that lives in the SAME box as the main app</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> they're so tightly coupled they should <b>live and die together</b></span>
</div>

<!--
Stop three: yes — a pod can carry more than one container. When your main app has a helper that's so tightly coupled it should always run right beside it, you put both in the same box. That helper has a name you'll hear constantly: a sidecar — a second container that lives in the same pod as the main app. The key word is tightly coupled: a sidecar isn't a separate service, it's a buddy that exists only to support the main container, and the two should live and die together. If the box is thrown away, both go with it. That shared fate is exactly why they're in one box instead of two.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · sidecar examples</div>

<h1>What a sidecar actually does</h1>

<div class="grid grid-cols-1 gap-3 mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card teal">
    <div class="hd"><ph-scroll-fill style="color:var(--port-teal)" /> a log shipper</div>
    <div style="font-size:24px; line-height:1.4">reads the main app's logs and forwards them somewhere central</div>
  </div>
  <div v-click class="port-card teal">
    <div class="hd"><ph-shield-check-fill style="color:var(--port-teal)" /> a proxy / security buddy</div>
    <div style="font-size:24px; line-height:1.4">handles encrypted traffic in and out, so the app doesn't have to</div>
  </div>
  <div v-click class="port-card">
    <div class="hd"><ph-arrow-fat-down-fill style="color:var(--port-dim)" /> an init container (runs first)</div>
    <div style="font-size:24px; line-height:1.4">a one-shot setup container that finishes <b>before</b> the main app starts</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip teal"><ph-info-fill /> different roles, same box — all <b>in support of the one main app</b></span>
</div>

<!--
What does a sidecar actually do? A few classic jobs. One: a log shipper — it reads the main app's logs and forwards them to a central system, so your app code doesn't have to care where logs go. Two: a proxy or security buddy — it handles encrypted traffic coming in and out, so the main container stays simple; this is the whole idea behind service meshes. And a close cousin: an init container — a one-shot setup container in the same pod that runs first and finishes before the main app even starts, perfect for prep work like waiting on a database or fetching config. Same box, different roles — all in support of the one main app.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 3 · what they share <span class="port-dim">— locked</span></div>

<h1>Inside one box, two things are shared</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card hot">
    <div class="hd"><ph-broadcast-fill style="color:var(--port-yellow)" /> one address</div>
    <div style="font-size:25px; line-height:1.4">all containers in a pod share <b>one network address</b> — they reach each other on <code>localhost</code></div>
  </div>
  <div v-click class="port-card hot">
    <div class="hd"><ph-package-fill style="color:var(--port-yellow)" /> shared crates</div>
    <div style="font-size:25px; line-height:1.4">they can mount the <b>same volumes</b> — pass files crate-to-crate</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill /> that's the whole point: a sidecar can talk to the app like it's <b>on the same machine</b></span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">3</span> unlocked: same box → one address + shared storage</span>
</div>

<!--
Stop three's lock: what do containers in the same box actually share? Two things, and they're the entire reason multi-container pods exist. First, one network address: every container in a pod shares the same IP, which means they reach each other over localhost, as if they were on the same machine. A sidecar proxy can forward to the main app at localhost, no network hops, no discovery. Second, shared storage: containers in a pod can mount the same volumes, so one can write a file and the other can read it — passing crates back and forth inside the box. That tight sharing — same address, same crates — is exactly what you can't get from two separate pods. That unlocks stop three: same box means one address plus shared storage.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 4 · the rule</div>

<h1>The rule: one concern per box</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> default to one container per pod</div>
    <div style="font-size:26px; line-height:1.45">one box = one job; add a sidecar <b>only</b> for a tightly-bound helper</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card warm" style="max-width:880px">
    <div class="hd"><span class="mk" style="color:var(--port-rust)">✗</span> don't cram unrelated apps together</div>
    <div style="font-size:26px; line-height:1.45">web + database in one pod? <b>no</b> — they scale and fail separately</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-lightbulb-fill /> if two things <b>scale or fail independently</b>, they belong in separate pods</span>
</div>

<!--
Stop four, the rule of thumb that keeps you out of trouble: one concern per box. Default to a single container per pod — one box, one job. Only add a sidecar when it's a genuinely tightly-bound helper that must share the app's fate. The classic beginner mistake is cramming unrelated apps into one pod — say, your web server and your database in the same box — because it feels tidy. Don't. They have different lifecycles: you'll want to scale the web app to ten copies but keep one database; one might crash without the other. Things that scale or fail independently belong in separate pods. One concern per box.
-->

---
class: port-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — stop #5</div>

<div v-click class="port-display mt-8">You delete a pod and run a fresh one.<br>Same <span class="port-yellow">IP address?</span></div>

<!--
Here's the prediction for the second locked stop. You have a pod running, and it has a network address — an IP. You delete that pod and start a brand-new one from the same definition. Does the new pod come up with the same IP address as the old one? It feels like it should — same app, same config. Hold your answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · pods are disposable <span class="port-dim">— locked</span></div>

<h1>Pods are cattle, not pets</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div v-click class="port-card warm">
    <div class="hd"><ph-trash-fill style="color:var(--port-rust)" /> ephemeral by design</div>
    <div style="font-size:25px; line-height:1.4">disposable like a container (callback Docker) — deleted, crashed, or moved, it's <b>gone</b></div>
  </div>
  <div v-click class="port-card warm">
    <div class="hd"><ph-broadcast-fill style="color:var(--port-rust)" /> a new pod = a new address</div>
    <div style="font-size:25px; line-height:1.4">the replacement is a <b>brand-new box</b> with a <b>brand-new IP</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill /> you never "fix" a pod — you throw it away and HQ makes a fresh one</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><span class="el-badge ghost">5</span> unlocked: pods come and go · their IPs are never stable</span>
</div>

<!--
Stop five's lock, and it's a mindset, not just a fact: pods are cattle, not pets. They're ephemeral by design — disposable, exactly like the containers from the Docker series. A pod that's deleted, crashes, or gets moved to another ship is simply gone; you don't nurse it back to health. And here's the answer to the prediction: when a replacement comes up, it is a brand-new box with a brand-new IP. The old address is dead. You never log in and fix a pod — you throw it away, and headquarters stamps a fresh one with the supervisors we met last video. That unlocks stop five: pods come and go, and their IP addresses are never stable. Which creates an obvious problem.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Stop 5 · the problem this creates</div>

<h1>So how does anything find them?</h1>

<div v-click class="mt-6 flex justify-center">
  <div class="port-card hot" style="max-width:880px">
    <div class="hd"><ph-warning-fill style="color:var(--port-yellow)" /> if pod IPs keep changing…</div>
    <div style="font-size:27px; line-height:1.45">your frontend can't just memorize the backend pod's address — it'll be wrong by lunch</div>
  </div>
</div>

<div v-click class="port-sub mt-7">you need a <b style="color:var(--port-ink)">stable front desk</b> that always points to the live pods <span class="port-dim">(that's a Service — a couple videos away)</span></div>

<!--
If pods come and go and their addresses change every time, here's the problem that falls out immediately: how does anything reliably find them? Your frontend needs to reach your backend, but if it memorizes a backend pod's IP, that pod gets replaced and the address is wrong within hours. You clearly can't hard-code pod IPs. The fix is a stable front desk that always knows where the live pods are right now — and in Kubernetes that's called a Service. We'll give it a whole video soon. For now, just plant the flag: pods are disposable, their IPs aren't trustworthy, and something else will handle stable addressing.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>"A pod is just a container"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"A pod and a container are the same thing — just Kubernetes jargon for a container."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">A pod is a <b>wrapper</b> around one or more containers that share a network and storage.</div>
    <div class="el-body">The pod — never the bare container — is what Kubernetes <span class="port-yellow">schedules, heals, and scales</span>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><ph-check-circle-fill class="port-good" /> you manage <b>pods</b>; the container just rides inside</span>
</div>

<!--
Let's make it a clean myth-bust, because this is the one that trips everyone. The myth: a pod and a container are the same thing — pod is just Kubernetes jargon for container. The reality: a pod is a wrapper around one or more containers that share a network and storage. Usually it wraps just one, but the pod is the unit — the pod is what Kubernetes schedules onto a ship, what it heals when it dies, what it scales when you want more. You never operate on the bare container; you operate on the pod, and the container simply rides inside. Pod is the noun of Kubernetes. Get that, and the docs suddenly read clearly.
-->

---
class: port-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="port-display mt-2">Pod = the Box</div>

<div class="port-sub mt-4">the unit Kubernetes actually runs</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div v-click class="port-card"><div class="hd"><ph-package-fill style="color:var(--port-yellow)" /> <b>pod</b> → the smallest unit K8s runs (a box)</div></div>
  <div v-click class="port-card"><div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> <b>usually 1 container</b> → your app inside</div></div>
  <div v-click class="port-card"><div class="hd"><ph-arrows-in-fill style="color:var(--port-teal)" /> <b>sidecar</b> → a tightly-bound helper in the same box</div></div>
  <div v-click class="port-card"><div class="hd"><ph-broadcast-fill style="color:var(--port-teal)" /> <b>shared</b> → one IP (localhost) + same volumes</div></div>
  <div v-click class="port-card warm"><div class="hd"><span class="mk" style="color:var(--port-rust)">!</span> <b>ephemeral</b> → disposable; new pod = new IP</div></div>
  <div v-click class="port-card hot"><div class="hd"><ph-check-circle-fill style="color:var(--port-yellow)" /> <b>you manage pods</b> → not bare containers</div></div>
</div>

<div v-click class="port-sub mt-5">pause and screenshot — the one noun the rest of Kubernetes is built on</div>

<!--
Your decoder ring for pods. A pod is the smallest unit Kubernetes runs — the box. It usually holds one container, your app. A sidecar is a tightly-bound helper sharing that same box. Inside a pod, containers share one IP — reachable over localhost — and can share the same volumes. Pods are ephemeral: disposable, and a new pod always gets a new IP. And the headline: you manage pods, not bare containers. Pause and screenshot this one — pod is the single noun the entire rest of Kubernetes is built on top of.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Run a pod, watch its IP vanish — live</h1>

<div class="el-card deep mt-4" style="max-width:920px">
  <div class="hd"><ph-terminal-fill style="color:var(--port-yellow)" /> terminal</div>
  <div class="port-mono" style="font-size:19px; line-height:1.6">
    <div><span class="port-dim">$</span> kubectl run web --image=nginx</div>
    <div v-click><span class="port-good">pod/web created</span></div>
    <div v-click class="mt-1"><span class="port-dim">$</span> kubectl get pod web -o wide</div>
    <div v-click>web   Running   <span class="port-teal">10.244.0.7</span>   on <span class="port-good">worker-1</span> <span class="port-dim"># its IP + its ship</span></div>
    <div v-click class="mt-1"><span class="port-dim">$</span> kubectl delete pod web &amp;&amp; kubectl run web --image=nginx</div>
    <div v-click><span class="port-dim">$</span> kubectl get pod web -o wide</div>
    <div v-click>web   Running   <span class="port-rust">10.244.0.9</span>   on worker-2 <span class="port-dim"># DIFFERENT IP, maybe a different ship</span></div>
  </div>
</div>

<!--
Let's see it for real. kubectl run web, image nginx — that creates a pod with one container inside, the simplest possible case. Now kubectl get pod web dash o wide: the wide view shows its IP, say 10.244.0.7, and which ship — which node — it landed on, worker-1. Note that address. Now I delete the pod and immediately run a new one with the same command. Check again with get pod dash o wide — and the IP is different, 10.244.0.9, and it may even be on a different ship entirely. Same command, same image, brand-new box, brand-new address. That's ephemerality and the unstable IP, proven in four commands — and exactly why we'll need Services.
-->

---
class: port-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>What that proved</h1>

<div v-click class="port-card good mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <ul class="port-list tight">
    <li><ph-package-fill class="i-ok" /> <code>kubectl run</code> made a <b>pod</b>, not a bare container</li>
    <li><ph-boat-fill class="i-ok" /> the pod got <b>placed on a ship</b> (a node) by the dispatcher</li>
    <li><ph-broadcast-fill class="i-ok" /> the replacement got a <b>new IP</b> — addresses are never stable</li>
  </ul>
</div>

<div v-click class="port-sub mt-7">a pod is born, lives on a ship, dies — and the next one is <b style="color:var(--port-ink)">a stranger</b></div>

<!--
What did that prove? Three things. kubectl run created a pod — Kubernetes wrapped that nginx container in a box, exactly as we said; it never deals in bare containers. The pod got placed on a specific ship by the dispatcher, the scheduler from last video, doing its one job. And the replacement came back with a completely new IP, confirming addresses are never stable across a pod's life. The mental model to keep: a pod is born, lives on a ship for a while, and dies — and the next one is a stranger with a new name and address. That impermanence is a feature, and it's what the next few videos are built to handle.
-->

---
class: port-deck center
---

<div class="port-flow mt-10 gap-5">
  <div class="port-container teal" style="min-width:110px;padding:14px"><div class="ttl" style="font-size:18px">pod</div></div>
  <div class="flex flex-col items-center" style="color:var(--port-dim)"><ph-arrow-right-fill style="font-size:30px" /></div>
  <div class="port-actor"><div class="e" style="color:var(--port-teal);font-size:38px"><ph-cube-fill /></div><div class="l"><b>your container</b>rides inside</div></div>
</div>

<div class="port-display mt-12">A pod is the box.<br>Your container <span class="port-yellow">rides inside.</span></div>

<!--
So here's the whole video in one line. Kubernetes doesn't run containers directly — it runs pods. A pod is a box that wraps one container, or occasionally a main container plus a tightly-bound sidecar, all sharing one address and the same crates. Pods are disposable, and every new pod is a stranger with a new IP. You manage the box; your container just rides inside. A pod is the box — your container rides inside.
-->

---
class: port-deck center
---

<div class="port-sub mt-6">Video 3 · Pods — Explained With a Box That Always Travels Together</div>

<div class="el-challenge mt-10" style="max-width:1060px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:35px; font-family:'Space Grotesk',sans-serif; font-weight:700">If a pod is disposable… why would you ever create one <span class="port-yellow">by hand?</span></div>
  <div class="port-sub mt-2">Drop your guess — next video reveals what you actually create instead.</div>
</div>

<div v-click class="port-sub mt-8">next video: Deployments — Explained With "Always Keep N Boxes Afloat"</div>

<!--
Challenge before you go: if a pod is this disposable — if it can vanish at any moment and you never nurse it back — why would you ever create one by hand, the way we just did in the bonus? Here's the spoiler: in real life, you almost never do. You tell headquarters how many you want, and let it own the pods for you. Drop your guess in the comments for what that looks like. Next video we meet it: Deployments, explained with a standing order — always keep N boxes afloat. See you on the dock.
-->
