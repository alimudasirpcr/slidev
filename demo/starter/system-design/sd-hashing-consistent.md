---
theme: default
title: "Hashing and Consistent Hashing — Explained With a Coat Check"
info: |
  ## Hashing and Consistent Hashing — Explained With a Coat Check
  Video 8 of System Design Explained series.
  How hash tables work, why naive rehashing is catastrophic, and how consistent hashing solves it.
class: signal-deck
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

<div class="el-kicker"><span class="dot"></span>System Design · Video 8</div>

<div v-click class="sig-stat mt-6 sig-rise sig-bad">100%</div>
<div v-click class="sig-sub mt-2">of coats move when you add ONE hook — in naive hashing.</div>
<div v-click class="el-display mt-10 sig-pop">Hashing & Consistent Hashing,<br><span class="sig-orange">Explained With a Coat Check</span></div>
<div v-click class="sig-sub mt-8">Video 8 of System Design Explained series</div>
<div v-click class="mt-8 flex gap-4 justify-center">
  <span class="el-chip hot"><ph-hash-fill /> hash function</span>
  <span class="el-chip warm"><ph-warning-fill /> collisions</span>
  <span class="el-chip good"><ph-circle-dashed-fill /> consistent hashing</span>
</div>
<div v-click class="sig-sub mt-4 sig-dim">Prerequisites: Caching (Video 6), Scalability (Video 4)</div>

<!--
Welcome. This is Video 8 of System Design Explained. That 100% stat is
the hook — one new hook in naive hashing remaps every single coat. By the
end of this deck you'll understand why, and how consistent hashing drops
that to roughly 1/N.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>What we'll cover</div>

<div class="el-display mt-4">Six moves,<br><span class="sig-orange">one coat check.</span></div>

<div class="mt-10 flex flex-wrap gap-4 justify-center">
  <span v-click class="el-chip hot"><ph-hash-fill /> Hash function = number generator</span>
  <span v-click class="el-chip warm"><ph-door-fill /> Hash table = coat room</span>
  <span v-click class="el-chip"><ph-arrows-merge-fill /> Collisions & modulo</span>
  <span v-click class="el-chip"><ph-arrow-counter-clockwise-fill /> The rehashing problem</span>
  <span v-click class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill /> Consistent hashing</span>
  <span v-click class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill /> Hash ring & virtual nodes</span>
</div>

<div v-click class="sig-sub mt-8 sig-dim">Items 5 and 6 are locked — you'll unlock them after the rehashing problem.</div>

<!--
Roadmap. Six items. The last two are locked because you need to feel
the pain of naive rehashing before the solution makes sense.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# Who's in the coat check

<div class="sig-flow mt-12">
  <div v-click class="sig-actor"><div class="e"><ph-hash-fill /></div><div class="l"><b>Hash Function</b>number generator</div></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-door-fill /></div><div class="l"><b>Hash Table</b>coat room with hooks</div></div>
  <div v-click class="sig-actor"><div class="e"><ph-arrows-merge-fill /></div><div class="l"><b>Collision</b>two coats, one hook</div></div>
  <div v-click class="sig-actor good"><div class="e"><ph-circle-dashed-fill /></div><div class="l"><b>Hash Ring</b>circular coat rack</div></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-share-network-fill /></div><div class="l"><b>Virtual Node</b>one hook, many numbers</div></div>
</div>

<div v-click class="sig-sub mt-12">Every coat gets a <span class="sig-orange">deterministic</span> number — same coat, same hook, every time.</div>

<!--
Five actors in our coat check. The hash function hands out numbers.
The hash table stores coats on numbered hooks. A collision is when two
coats land on the same hook. The hash ring is the circular rack that
makes consistent hashing work. And the virtual node is one physical
hook pretending to be multiple positions. One rule: deterministic
means same coat always gets the same number.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 · <span class="el-badge">1</span></div>

# The coat check number generator

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card hot">
  <div class="hd"><ph-hash-fill style="color:var(--sig-orange)" /> Hash function</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Takes a coat (key) and returns a number</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Deterministic</b> — same coat, same number, always</li>
    <li><ph-check-circle-fill class="i-ok" /> Looks random — but it's a formula, not chance</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Example: <code>hash("red jacket") = 7,482</code></li>
  </ul>
</div>

<div class="sig-card warm">
  <div class="hd"><ph-door-fill style="color:var(--sig-amber)" /> Hash table = coat room</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Array of numbered hooks (buckets)</li>
    <li><ph-check-circle-fill class="i-ok" /> Hook number = <code>hash(coat) % total_hooks</code></li>
    <li v-click><ph-check-circle-fill class="i-ok" /> 100 hooks? <code>7,482 % 100 = hook 82</code></li>
    <li v-click><ph-check-circle-fill class="i-ok" /> O(1) lookup — walk straight to the hook</li>
  </ul>
</div>

</div>

<div v-click class="sig-sub mt-6 sig-dim"><ph-skip-forward-fill style="color:var(--sig-orange)" /> Already know hash tables? Skip ahead to collisions — Concept 02.</div>

<!--
Concept one. The hash function is the coat-check number generator.
Feed it a coat, get a number. Deterministic — always the same output
for the same input. The hash table is the coat room: an array of
numbered hooks. The hook number is the hash modulo the total hooks.
That modulo operation is the bouncer that fits any hash into your
table, and it's what gives you O(1) lookup. Skip-forward cue for
viewers who already know hash tables.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 · <span class="el-badge">2</span></div>

# Two coats, one hook

<div class="sig-card bad mt-6" style="max-width:900px">
  <div class="hd"><ph-warning-fill style="color:var(--sig-bad)" /> Collision</div>
  <div class="el-body">
    <code>hash("red jacket") % 100 = 82</code><br>
    <div v-click><code>hash("blue parka") % 100 = 82</code></div>
  </div>
  <div v-click class="sig-sub mt-4">Two coats land on the <b>same hook</b>. That's a collision.</div>
</div>

<div v-click class="sig-sub mt-8">How do we handle it?</div>

<!--
Concept two, part one. Collisions. Two coats land on the same hook because
their hash values produce the same modulo. We'll see the strategies next.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 · <span class="el-badge">2</span> (continued)</div>

# Handling collisions

<div class="grid grid-cols-3 gap-6 mt-6">
  <div v-click class="sig-card">
    <div class="hd"><ph-link-fill style="color:var(--sig-amber)" /> Chaining</div>
    <div class="el-small">Hang a second hanger on the same hook. A linked list per bucket.</div>
  </div>
  <div v-click class="sig-card">
    <div class="hd"><ph-arrow-right-fill style="color:var(--sig-orange)" /> Open addressing</div>
    <div class="el-small">Hook's taken? Walk to the next one. Keep going until you find empty.</div>
  </div>
  <div v-click class="sig-card good">
    <div class="hd"><ph-gauge-fill style="color:var(--sig-good)" /> Load factor</div>
    <div class="el-small">Collisions increase as the room fills. Keep load factor < 0.75.</div>
  </div>
</div>

<div v-click class="el-callout mt-8" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body">Collisions are <b>normal</b>. Good hash functions minimize them. Good strategies handle them. But there's a bigger problem lurking.</div>
</div>

<!--
Concept two, part two. Three strategies for handling collisions:
chaining, open addressing, and by watching the load factor. But the
real problem isn't collisions — it's what happens when you change the
number of hooks.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 · <span class="el-badge">3</span></div>

# Add one hook, move <span class="sig-bad">every</span> coat

<div v-click class="sig-stat mt-6 sig-bad sig-pop">100%</div>
<div v-click class="sig-sub">of coats get remapped when you add a hook — in naive hashing.</div>

<!--
Concept three intro. This is the catastrophe. Change the modulo from 100 to
101 and every coat moves. One hook, every single key remapped.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 · <span class="el-badge">3</span> (continued)</div>

# Before vs. after: one hook added

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> Before: 100 hooks</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> <code>hash("red jacket") % 100 = 82</code></li>
    <li v-click><ph-check-circle-fill class="i-ok" /> <code>hash("blue parka") % 100 = 82</code></li>
    <li v-click><ph-check-circle-fill class="i-ok" /> <code>hash("green vest") % 100 = 37</code></li>
  </ul>
</div>

<div class="sig-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--sig-bad)" /> After: 101 hooks</div>
  <ul class="sig-list tight">
    <li v-click><ph-x-circle-fill class="i-no" /> <code>hash("red jacket") % 101 = 8</code> — moved!</li>
    <li v-click><ph-x-circle-fill class="i-no" /> <code>hash("blue parka") % 101 = 31</code> — moved!</li>
    <li><ph-x-circle-fill class="i-no" /> <code>hash("green vest") % 101 = 88</code> — moved!</li>
  </ul>
</div>

</div>

<div v-click class="el-callout mt-8" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body">In a distributed system with millions of keys, adding one server means <b>every single key</b> gets remapped. That's a thundering herd of cache misses.</div>
</div>

<!--
Concept three, continued. Red jacket goes from hook 82 to hook 8.
Blue parka from 82 to 31. Green vest from 37 to 88. Every single
mapping changes. In a real distributed system that's millions of
cache misses at once.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Pause & predict</div>

<div class="el-display mt-6">How do you add a hook<br>without moving <span class="sig-orange">every</span> coat?</div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>Before we answer — can you guess the trick?</div>
</div>

<div v-click class="sig-sub mt-8 sig-dim">Think about it. What if coats could just... stay nearby?</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip good"><ph-lightbulb-fill /> The answer is: consistent hashing</span>
</div>

<!--
POE pause. Ask yourself: how do you add a hook without remapping
every coat? The hint is in the question — nearby. What if coats
didn't need brand-new hook numbers, they just stayed at a nearby
hook? That's consistent hashing.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth vs reality</div>

# Consistent hashing, unpacked

<div class="el-compare mt-6">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">0</span>MYTH</div>
    <div class="el-body" style="color:var(--el-ink)">Consistent hashing means <b>zero</b> data moves when you add a node.</div>
    <div class="el-small" style="color:var(--el-dim)">No. That's not what it means at all.</div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">1/N</span>REALITY</div>
    <div class="el-body" style="color:var(--el-ink)">Consistent hashing means <b>minimal</b> data moves — about <code>1/N</code> of the keys. Naive hashing moves <b>100%</b>.</div>
    <div class="el-small" style="color:var(--el-dim)">With 4 nodes, adding a 5th moves ~25% — not 0%, not 100%.</div>
  </div>
</div>

<div v-click class="sig-sub mt-8">Not zero. Not one hundred. About 1/N. That's consistent hashing's promise.</div>

<!--
Myth bust. Consistent hashing does NOT mean zero data movement.
It means minimal — about 1/N of the keys move. With 4 nodes, adding
a 5th moves roughly 25% of keys, not 100%.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth vs reality · <span class="sig-orange">By the numbers</span></div>

# The 1/N guarantee in action

<div class="el-stat-strip mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig sig-bad">100%</div><div class="cap">naive hashing remap</div></div>
  <div v-click class="el-stat-cell"><div class="fig sig-good">~25%</div><div class="cap">consistent hashing remap (4 to 5)</div></div>
  <div v-click class="el-stat-cell"><div class="fig sig-orange">75%</div><div class="cap">keys that DON'T move at all</div></div>
</div>

<div v-click class="sig-sub mt-8">Three out of four caches stay warm. That's the breakthrough. Not zero, but 75% better than naive.</div>

<!--
The numbers behind the 1/N guarantee. Naive hashing remaps 100%.
Consistent hashing remaps only ~25% when going from 4 to 5 nodes.
That means 75% of keys don't move at all. Three out of four caches
stay warm. That's the breakthrough.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04 · <span class="el-badge">4</span></div>

# The circular coat rack

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card hot">
  <div class="hd"><ph-circle-dashed-fill style="color:var(--sig-orange)" /> Hash ring</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Wrap hash space into a circle (0 to 2<sup>32</sup> - 1)</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Both keys <b>and</b> nodes get placed on the ring</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> A coat goes to the <b>first node clockwise</b> from its position</li>
  </ul>
</div>

<div class="sig-card good">
  <div class="hd"><ph-plus-circle-fill style="color:var(--sig-good)" /> Adding a node</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> New node lands at its hash position on the ring</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Only keys between new node and its <b>predecessor</b> move</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Every other key stays exactly where it is</li>
  </ul>
</div>

</div>

<div v-click class="sig-sub mt-6">The ring localizes the change. Keys only move when <b>their</b> arc changes.</div>

<!--
Concept four. The hash ring. Wrap the hash space into a circle. Both
keys and nodes get positions on this ring. A key goes to the first
node clockwise from its position. When you add a node, only the keys
in the arc between the new node and its predecessor move. Everything
else stays put. That's the breakthrough — the ring localizes change
to one small arc instead of remapping everything.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04 · <span class="el-badge">4</span> (continued)</div>

# How a key finds its node

<div class="mt-8 flex justify-center gap-6">
  <span v-click class="el-chip hot"><ph-key-fill /> Key hashes onto ring</span>
  <div class="sig-arrow"></div>
  <span v-click class="el-chip warm"><ph-arrow-clockwise-fill /> Walks clockwise</span>
  <div class="sig-arrow"></div>
  <span v-click class="el-chip good"><ph-check-circle-fill /> Lands on first node</span>
</div>

<div v-click class="el-callout mt-8" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body">Adding node 5 to a 4-node ring? Only the keys in the arc between node 5 and node 4 move. That's roughly <b>1/5 = 20%</b>, not 100%.</div>
</div>

<div v-click class="sig-sub mt-6 sig-amber"><ph-scales-fill /> The ring works — but some hooks get way more coats than others. That's where virtual nodes come in.</div>

<!--
Concept four, continued. The key lookup process: hash the key onto
the ring, walk clockwise, land on the first node. Adding node 5 means
only the arc between node 5 and its predecessor moves — about 20%
of keys, not 100%. But the ring has a flaw: random placement means
some nodes get way more keys. That's why virtual nodes exist.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 05 · <span class="el-badge">5</span></div>

# One hook, many numbers

<div v-click class="sig-card warm mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-share-network-fill style="color:var(--sig-amber)" /> Virtual nodes</div>
  <div class="el-body mt-2">A single physical node places <b>multiple points</b> on the ring — each one is a "virtual node."</div>
</div>

<div class="grid grid-cols-2 gap-8 mt-6">

<div v-click class="sig-card bad">
  <div class="hd"><ph-warning-fill style="color:var(--sig-bad)" /> Without virtual nodes</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Uneven key distribution across the ring</li>
    <li><ph-x-circle-fill class="i-no" /> One node might get 40% of keys, another 10%</li>
    <li><ph-x-circle-fill class="i-no" /> Small clusters are especially skewed</li>
  </ul>
</div>

<div class="sig-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> With virtual nodes</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Each real node = 100-200 virtual positions on the ring</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Distribution evens out statistically</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Adding or removing still moves only ~1/N keys</li>
  </ul>
</div>

</div>

<div v-click class="sig-sub mt-6">Virtual nodes: the balance upgrade that keeps the 1/N guarantee intact.</div>

<!--
Concept five. Virtual nodes. Without them, the ring has hot spots —
some nodes get way more keys than others. With virtual nodes, each
real server places 100-200 points around the ring. The distribution
evens out. And the 1/N guarantee still holds.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Decoder ring</div>

# Coat check to system design

<div class="sig-card mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Coat check</th><th>System design</th></tr></thead>
    <tbody>
      <tr v-click><td class="band">Coat-check number generator</td><td class="who">Hash function (deterministic mapping)</td></tr>
      <tr v-click><td class="band">Coat room with numbered hooks</td><td class="who">Hash table (array of buckets)</td></tr>
      <tr v-click><td class="band">Two coats, one hook</td><td class="who">Collision (chaining / open addressing)</td></tr>
      <tr v-click><td class="band">Hook number = hash % total hooks</td><td class="who">Modulo operation (bucket index)</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="sig-sub mt-6 sig-dim"><ph-camera-fill style="color:var(--sig-orange)" /> Pause and screenshot this — your decoder ring for the whole video.</div>

<!--
Cheat sheet, part one. The mapping from coat check to system design:
hash function, hash table, collision, and modulo operation.
Screenshot this.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Decoder ring · <span class="sig-orange">continued</span></div>

# Coat check to system design

<div class="sig-card mt-6" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Coat check</th><th>System design</th></tr></thead>
    <tbody>
      <tr><td class="band">Add a hook, every coat moves</td><td class="who">Rehashing problem (100% remap)</td></tr>
      <tr><td class="band">Circular coat rack</td><td class="who">Hash ring (0 to 2<sup>32</sup>-1)</td></tr>
      <tr><td class="band">Coat walks clockwise to nearest hook</td><td class="who">Key assigned to first node clockwise</td></tr>
      <tr><td class="band">One hook pretending to be multiple</td><td class="who">Virtual nodes (even distribution)</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="sig-sub mt-6 sig-dim"><ph-camera-fill style="color:var(--sig-orange)" /> This plus the previous slide = your full decoder ring.</div>

<!--
Cheat sheet, part two. The second half of the mapping: rehashing
problem, hash ring, clockwise assignment, and virtual nodes.
Together with the previous slide, this captures the entire video.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus · Hash ring visualization</div>

# Watch the remap: 4 nodes → 5 nodes

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card bad">
  <div class="hd"><ph-arrow-counter-clockwise-fill style="color:var(--sig-bad)" /> Naive: 100% remap</div>
  <div class="el-body mt-2">
    <code>key % 4 → key % 5</code>
    <div v-click class="mt-4">
      <div class="sig-small">Node A: keys 0,5,10,15… → <span class="sig-bad">scattered</span></div>
      <div class="sig-small">Node B: keys 1,6,11,16… → <span class="sig-bad">scattered</span></div>
      <div class="sig-small">Node C: keys 2,7,12,17… → <span class="sig-bad">scattered</span></div>
      <div class="sig-small">Node D: keys 3,8,13,18… → <span class="sig-bad">scattered</span></div>
    </div>
  </div>
  <div v-click class="sig-sub mt-4 sig-bad">Every key gets a new home. Cache: destroyed.</div>
</div>

<div class="sig-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> Consistent: ~25% remap</div>
  <div class="el-body mt-2">
    <code>Node E joins the ring</code>
    <div v-click class="mt-4">
      <div class="sig-small">Node A: keys stay → <span class="sig-good">stable</span></div>
      <div class="sig-small">Node B: keys stay → <span class="sig-good">stable</span></div>
      <div class="sig-small">Node C: keys stay → <span class="sig-good">stable</span></div>
      <div class="sig-small">Node D: arc moves to E → <span class="sig-amber">~25% moved</span></div>
    </div>
  </div>
  <div v-click class="sig-sub mt-4 sig-good">3 out of 4 nodes untouched. Cache: preserved.</div>
</div>

</div>

<!--
Bonus segment. Side-by-side comparison. Naive hashing: changing from
%4 to %5 scatters every key. Consistent hashing: Node E joins, only
the arc between E and D's predecessor moves. Three out of four nodes
completely untouched.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Bonus · By the numbers</div>

# 4× fewer cache misses

<div class="el-stat-strip mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig sig-bad">100%</div><div class="cap">naive remap</div></div>
  <div v-click class="el-stat-cell"><div class="fig sig-good">~25%</div><div class="cap">consistent remap</div></div>
  <div v-click class="el-stat-cell"><div class="fig sig-orange">4×</div><div class="cap">fewer cache misses</div></div>
</div>

<div v-click class="sig-sub mt-10">Naive moves everything. Consistent moves 1/N. Four times fewer cache misses.</div>

<!--
The stat strip tells the story. Naive: 100% remap. Consistent: ~25%.
Four times fewer cache misses. That's the consistent hashing upgrade.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-20" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:64px">Where does <span class="sig-orange">consistent hashing</span><br>show up in your stack?</div>
  <div class="sig-sub mt-6">Tell us in the comments — CDN, database, cache? Where have you seen it?</div>
</div>

<div v-click class="mt-10 flex justify-center gap-4">
  <span class="el-chip warm"><ph-trophy-fill /> Key takeaway</span>
</div>

<div v-click class="sig-sub mt-4">Naive hashing: add a node, move everything. Consistent hashing: add a node, move ~1/N. <b>That's the whole game.</b></div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-repeat-fill /> 100% remap → ~1/N remap. That's the consistent hashing upgrade.</span>
</div>

<div v-click class="sig-sub mt-8 sig-dim">Next video: <span class="sig-orange">CAP Theorem — Explained With a Group Chat</span></div>

<!--
Outro. Comment challenge: where does consistent hashing show up in
your stack? CDN routing, database sharding, distributed caches —
it's everywhere. The key takeaway in one line: naive moves
everything, consistent moves 1/N. Next video: CAP Theorem, explained
with a group chat.
-->