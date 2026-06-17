---
theme: default
title: How Graphs & Trees Work — Explained With a City Map
info: |
  ## How Graphs & Trees Work — Explained With a City Map
  Chalkboard episode of "Explained With a ___": nodes, edges, directed & weighted
  graphs, pathfinding, and trees — one city-map analogy, hand-drawn slides.
class: chalk-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Gloria Hallelujah'
  mono: 'Fira Code'
duration: 8min
---

<div class="text-center chalk-dim">three things that could not look more different…</div>

<div class="chalk-flow mt-6 gap-8">
  <div class="chalk-actor"><div class="e">🗺️</div><div class="l">your <b>GPS map</b></div></div>
  <div v-click class="chalk-actor pink"><div class="e">🌳</div><div class="l">your <b>family tree</b></div></div>
  <div v-click class="chalk-actor"><div class="e">🧠</div><div class="l"><b>ChatGPT</b></div></div>
</div>

<div v-click class="mt-8 text-center chalk-dim">
…are secretly the <span class="chalk-o">exact same picture</span>
</div>

<div v-click class="mt-6 text-center chalk-pop">
  <h1 class="text-4xl">How <span class="chalk-pink">graphs &amp; trees</span> work</h1>
  <div class="chalk-dim mt-1">explained with a <span class="chalk-u">city map</span> 🗺️ — one picture, everything clicks</div>
</div>

<!--
Narration (HOOK — ~40s, standalone): Look at three things that could not seem more different. Your GPS map.
Your family tree. And ChatGPT. I promise you — they are secretly the exact same picture. Dots, connected by
lines. That's it. Master that one picture and you understand graphs, trees, and the hidden shape of almost all
of computer science — including AI. Let's draw it.
-->

---
class: chalk-deck
layout: center
---

# It's just dots &amp; lines

<div class="chalk-flow mt-10 gap-2">
  <div class="chalk-actor"><div class="e">📍</div><div class="l">a corner</div></div>
  <div class="chalk-arrow green"></div>
  <div class="chalk-actor pink"><div class="e">📍</div><div class="l">a corner</div></div>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor"><div class="e">📍</div><div class="l">a corner</div></div>
</div>

<div v-click class="mt-9 text-center chalk-item green text-lg">the dots — street corners — are <b>NODES</b></div>
<div v-click class="text-center chalk-item text-lg mt-2">the lines — the roads — are <b>EDGES</b></div>

<div v-click class="chalk-box mt-7 max-w-lg mx-auto text-center">
a <span class="chalk-green">graph</span> is just nodes joined by edges. you already know one — it's a map.
</div>

<!--
Narration: Here's the whole foundation. A city is a bunch of street corners, joined by roads. In computer
science, the corners are called nodes, and the roads are called edges. Dots and lines. That's a graph — the
most important picture in all of software, and you've been reading one every time you open a map.
-->

---
class: chalk-deck
layout: center
---

# Some streets are one-way ➡️

<div class="chalk-flow mt-8 gap-10">
  <div class="chalk-box" style="max-width: 240px">
    <div class="chalk-green">↔️ two-way street</div>
    <div class="chalk-dim text-sm mt-1">friends on Facebook — both directions</div>
  </div>
  <div v-click class="chalk-box pink" style="max-width: 240px">
    <div class="chalk-pink">➡️ one-way street</div>
    <div class="chalk-dim text-sm mt-1">following on Instagram — you → them, not back</div>
  </div>
</div>

<div v-click class="mt-8 text-center chalk-dim">
arrows on the edges = a <span class="chalk-u green">directed graph</span> — the connection has a <b>direction</b>
</div>

<!--
Narration: But not every road runs both ways. Some are two-way — like a friendship on Facebook: if I'm your
friend, you're mine. Both directions. But some are one-way — like following someone on Instagram: you follow
them, they don't have to follow back. When the edges have arrows, we call it a directed graph. The connection
points one way. Already you can describe every social network on earth.
-->

---
class: chalk-deck
layout: center
---

# Every road has a cost 🔢

<div class="chalk-flow mt-8 gap-3">
  <div class="chalk-actor"><div class="e">🏠</div><div class="l">home</div></div>
  <div class="chalk-arrow"></div>
  <span class="chalk-chip">🚗 12 min</span>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor pink"><div class="e">☕</div><div class="l">café</div></div>
</div>

<div v-click class="mt-8 text-center chalk-item text-lg">the number on a road — time, distance, traffic — is its <b>WEIGHT</b></div>

<div v-click class="chalk-box mt-7 max-w-lg mx-auto text-center">
add weights and the map gets <span class="chalk-pink">opinions</span> — now some routes are better than others
</div>

<!--
Narration: Now make the map smarter. Every road has a cost — how long it takes, how far it is, how bad the
traffic. That number is called the weight. A plain graph just says "these corners connect." A weighted graph
says "and here's what each road costs you." The moment you add weights, the map develops opinions — some routes
are genuinely better than others. Which raises the question your GPS answers a billion times a day…
-->

---
class: chalk-deck
layout: center
---

# Finding the best route 🧭

<div class="chalk-flow mt-8 gap-3">
  <div class="chalk-actor"><div class="e">📍</div><div class="l">start</div></div>
  <div class="chalk-arrow"></div>
  <span class="chalk-chip chalk-dim">try every path</span>
  <div class="chalk-arrow green"></div>
  <div class="chalk-actor pink"><div class="e">🏁</div><div class="l">end</div></div>
</div>

<div v-click class="mt-8 text-center chalk-item green text-lg">add up the weights · keep the <b>cheapest total</b></div>
<div v-click class="text-center chalk-dim mt-2">that's <span class="chalk-u">pathfinding</span> — the heart of your GPS</div>

<div v-click class="chalk-box pink mt-7 max-w-lg mx-auto text-center">
same trick finds the <b>cheapest flight</b>, the <b>fastest delivery</b>, even moves in a <b>chess engine</b>
</div>

<!--
Narration: Getting from A to B. Your phone quietly explores the possible paths, adds up the weights along each,
and keeps the one with the smallest total. That's it — that's pathfinding. And here's the beautiful part: the
exact same trick that finds your route to work also finds the cheapest flight across the world, the fastest
delivery route for a thousand packages, and the next move in a chess engine. One picture, endless uses.
-->

---
class: chalk-deck
layout: center
---

# Now — a map with rules 🌳

<div class="text-center chalk-dim mt-2">take a graph, add two rules, and it becomes a <b>tree</b></div>

<div class="mt-7 max-w-xl mx-auto">
  <div v-click class="chalk-item green text-lg">rule 1 — it flows <b>one way down</b> · a parent points to children, never back up</div>
  <div v-click class="chalk-item text-lg mt-3">rule 2 — <b>no loops</b> · you can't be your own grandparent 😅</div>
</div>

<div v-click class="chalk-box mt-7 max-w-xl mx-auto text-center">
a family tree is exactly this — a <span class="chalk-green">graph that behaves</span>
</div>

<!--
Narration: Now take everything we drew and add just two rules. Rule one: it only flows one way down — a parent
connects to its children, and you never loop back up. Rule two: no loops at all — you can't be your own
grandparent. Follow those two rules and your graph becomes something special: a tree. A family tree is the
perfect example — it's just a graph that agreed to behave.
-->

---
class: chalk-deck
layout: center
---

# The tree's family 🍃

<div class="text-center mt-2 chalk-dim">fun fact: in computer science, trees grow <b>upside down</b> 🙃</div>

<div class="mt-7 max-w-xl mx-auto">
  <div v-click class="chalk-item text-lg">🔝 the one at the top = the <b>ROOT</b> (where everything starts)</div>
  <div v-click class="chalk-item green text-lg mt-3">⬇️ each connection = a <b>parent</b> and its <b>child</b></div>
  <div v-click class="chalk-item text-lg mt-3">🍃 the dead-ends at the bottom = the <b>LEAVES</b></div>
</div>

<!--
Narration: Trees come with a little family vocabulary — and a funny quirk: in computer science, trees grow
upside down, with the root at the top. That root is where everything begins. Each link down is a parent and a
child, exactly like the family tree it's named after. And the dead-ends at the very bottom — the ones with no
children — are called leaves. Root at the top, leaves at the bottom. That's the whole family.
-->

---
class: chalk-deck
layout: center
---

# You've used trees all day 📱

<div class="chalk-flow mt-8 gap-6">
  <div v-click class="chalk-actor"><div class="e">📁</div><div class="l">folders inside folders</div></div>
  <div v-click class="chalk-actor pink"><div class="e">💬</div><div class="l">replies under replies</div></div>
  <div v-click class="chalk-actor"><div class="e">📋</div><div class="l">menus inside menus</div></div>
</div>

<div v-click class="chalk-box mt-9 max-w-xl mx-auto text-center">
anytime things <span class="chalk-o green">nest inside things</span> — that's a tree, quietly running your day
</div>

<!--
Narration: And once you can see trees, you'll spot them everywhere. The folders on your computer — folders
inside folders — that's a tree. The reply threads under a comment — replies under replies — a tree. The settings
menus on your phone — menus inside menus — a tree. Anytime something nests inside something else, you're looking
at a tree. It's quietly organizing your entire day.
-->

---
class: chalk-deck
layout: center
---

# Graph or tree? One question

<div class="text-center mt-4">
  <span class="chalk-o text-xl">can you walk in a circle and end up where you started?</span>
</div>

<div class="mt-8 max-w-xl mx-auto">
  <div v-click class="chalk-item text-lg">🔁 <b>yes</b> → it's a <b>graph</b> · loops are allowed (drive around the block)</div>
  <div v-click class="chalk-item green text-lg mt-3">🚫 <b>no</b> → it's a <b>tree</b> · one root, no way back</div>
</div>

<div v-click class="chalk-box pink mt-8 max-w-xl mx-auto text-center">
that's the whole difference: <span class="chalk-pink">a tree is just a graph with no loops</span>
</div>

<!--
Narration: So how do you tell a graph from a tree? One question: can you walk in a circle and end up where you
started? If yes — loops allowed — it's a graph. You can drive around the block all day. If no — one starting
point, no way back to it — it's a tree. That's the entire difference, and now you'll never mix them up: a tree
is simply a graph that isn't allowed to loop.
-->

---
class: chalk-deck
layout: center
---

# The decoder ring

<div class="chalk-box mt-4 max-w-2xl mx-auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2">
    <div>📍 <span class="chalk-green">street corner</span> <span class="chalk-dim">= node</span></div>
    <div>🛣️ <span class="chalk-pink">a road</span> <span class="chalk-dim">= edge</span></div>
    <div>➡️ <span class="chalk-green">one-way street</span> <span class="chalk-dim">= directed graph</span></div>
    <div>🔢 <span class="chalk-pink">road's cost</span> <span class="chalk-dim">= weight</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
    <div>🧭 <span class="chalk-green">best route</span> <span class="chalk-dim">= pathfinding</span></div>
    <div>🌳 <span class="chalk-pink">family tree</span> <span class="chalk-dim">= tree</span></div>
    <div>🔝 <span class="chalk-green">the top</span> <span class="chalk-dim">= root</span></div>
    <div>🍃 <span class="chalk-pink">a dead-end</span> <span class="chalk-dim">= leaf</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
      <div>🔁 <span class="chalk-green">a loop</span> <span class="chalk-dim">= cycle</span></div>
      <div>🚫🔁 <span class="chalk-pink">no loops + one root</span> <span class="chalk-dim">= tree</span></div>
    </div>
    <div class="text-center chalk-dim mt-3 text-sm">📸 pause &amp; screenshot — <span class="chalk-u green">the whole video on one board</span></div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot it as it builds. The map: a street corner is a node, a road is an edge,
a one-way street makes it directed, and each road's cost is its weight. The payoff: finding the best route is
pathfinding, a family tree is a tree, the top is the root, a dead-end is a leaf. And the one rule that separates
them: a loop is called a cycle — and a graph with no loops and a single root is a tree. That's the whole map.
-->

---
class: chalk-deck
layout: center
---

# See a real tree · 10 seconds

<div class="chalk-box mx-auto mt-5 text-left" style="max-width: 470px; font-family:'Fira Code',monospace; font-size:.82rem">
  <div class="chalk-green">$ tree my-project</div>
  <div v-click class="chalk-dim mt-1">my-project/<br/>├── src/<br/>│&nbsp;&nbsp;&nbsp;├── app.js<br/>│&nbsp;&nbsp;&nbsp;└── utils.js<br/>└── README.md</div>
  <div v-click class="chalk-pink mt-1">↑ a root, branches, and leaves — a real tree, on your disk</div>
</div>

<div v-click class="chalk-box pink mt-6 max-w-xl mx-auto text-center">
now imagine a map where the <span class="chalk-o">roads themselves could LEARN</span> which way to send you…<br/>
<span class="chalk-pink">that's a neural network — the next video 🧠</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — let's see a real tree on your own machine. Open
a terminal and type "tree" followed by a folder name. There it is: a root at the top, folders branching down,
and files as the leaves. A genuine tree data structure, sitting on your hard drive. And here's the cliffhanger
that ties this whole series together: imagine a map where the roads themselves could learn — getting stronger
or weaker every time you use them — until the map taught itself to think. That map has a name. It's a neural
network. And it's the next video.
-->

---
class: chalk-deck
layout: center
---

<div class="text-center">
  <div class="chalk-flow">
    <div class="chalk-actor"><div class="e">🗺️</div><div class="l">the map</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor pink"><div class="e">🌳</div><div class="l">the tree</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor"><div class="e">🧠</div><div class="l">next: it learns</div></div>
  </div>
  <h1 class="mt-8">Dots and lines. The hidden shape of everything. ✏️</h1>
  <div class="chalk-dim mt-2">Thanks for watching 🙌</div>
  <div v-click class="chalk-box pink mx-auto mt-6 text-center chalk-pop" style="max-width: 470px">
    which "how does it work" should I explain next? <span class="chalk-pink">▊</span>
  </div>
</div>

<!--
Narration: And that's graphs and trees — dots and lines, the hidden shape of your map, your family, your files,
and the AI we're building toward. See that question on the board? Drop a comment with the next how-does-it-work
I should explain — I read every one. Like, subscribe — and the neural network video is coming next.
-->
