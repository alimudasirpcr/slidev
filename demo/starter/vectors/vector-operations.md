---
theme: default
title: "Vectors by Hand — 10 Operations Every Data Scientist Uses"
info: |
  ## Vectors by Hand
  The 10 core vector operations, explained for beginners — math on one side, a chalkboard
  diagram on the other, every step shown and the diagram builds in sync. Slate theme.
  PILOT: Operation 1 — Addition & Subtraction (the rest get appended into this one deck).
class: slate-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Caveat'
---

<div class="text-center">
<h1 style="font-size:3.2rem">Vectors, <span class="sl-rose">by hand</span></h1>
<div class="sl-dim mt-1" style="font-size:1.25rem">the 10 operations every data scientist uses — explained from scratch</div>
</div>

<div v-click class="mt-8 flex justify-center gap-5">
<span class="sl-chip">math on one side</span>
<span class="sl-chip">a picture on the other</span>
<span class="sl-chip">every step shown</span>
</div>

<div v-click class="mt-8 flex justify-center">
<div class="note-card note-stick" style="max-width:340px">
<div class="hd">OPERATION 1 of 10</div>
Adding &amp; subtracting vectors — the easiest place to start.
</div>
</div>

<!--
Welcome to Vectors, by hand. We're going to walk through the ten vector operations that show up everywhere in data science — and we'll do every one the same way: the math on one side of the board, a picture of what's happening on the other, and every single step shown, nothing skipped. We start with the easiest one: adding and subtracting vectors.
-->

---
class: slate-deck
---

# First — what even is a vector?

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-4">
<div class="sl-box"><b>A vector is just a list of numbers.</b><br><span class="sl-yellow" style="font-size:1.4rem">v = [3, 1]</span></div>
<div v-click="1" class="sl-item">Read it as a <b>recipe of moves</b>: go <span class="sl-yellow">3 right</span>, then <span class="sl-rose">1 up</span>.</div>
<div v-click="2" class="sl-item">So a list of numbers is also an <b>arrow</b> — it points somewhere.</div>
<div v-click="3"><div class="note-card" style="max-width:330px"><div class="hd">REMEMBER</div>same thing, two views: a <span class="pen">list</span> you can do math with, and an <span class="pen">arrow</span> you can draw.</div></div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g1)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7">
<text x="34" y="274" text-anchor="end">0</text>
<text x="80" y="274" text-anchor="middle">1</text>
<text x="120" y="274" text-anchor="middle">2</text>
<text x="160" y="274" text-anchor="middle">3</text>
<text x="200" y="274" text-anchor="middle">4</text>
<text x="240" y="274" text-anchor="middle">5</text>
<text x="32" y="223" text-anchor="end">1</text>
<text x="32" y="183" text-anchor="end">2</text>
<text x="32" y="143" text-anchor="end">3</text>
<text x="32" y="103" text-anchor="end">4</text>
<text x="32" y="63" text-anchor="end">5</text>
<text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text>
<text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text>
</g>
<g v-click="1">
<line x1="160" y1="260" x2="160" y2="220" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="40" y1="220" x2="160" y2="220" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="40" y1="260" x2="160" y2="220" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY1)"/>
<text x="166" y="216" fill="#F5D27A" font-size="8">[3, 1]</text>
<text x="92" y="276" fill="#9DABA2" font-size="6">3 right →</text>
<text x="6" y="242" fill="#9DABA2" font-size="6">1 up ↑</text>
</g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
</svg>
</div>
</div>

<!--
First, the basic question: what even is a vector? A vector is just a list of numbers. Here's one: v equals open-bracket three, one. You can read that list as a recipe of moves — go three steps right, then one step up — and watch: that's the arrow drawing itself on the grid. Once you say it that way, you can see a list of numbers is also an arrow: it points from the start to wherever those moves land you. So hold both pictures in your head — it's the same thing two ways: a list you can do arithmetic with, and an arrow you can draw on a grid.
-->

---
class: slate-deck
---

# Adding vectors: add slot by slot

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [3, 1]</span> &nbsp; <span class="sl-rose">b = [1, 2]</span></div>
<div v-click="1" class="sl-item"><b>Slot 1:</b> 3 + 1 = <span class="sl-yellow">4</span> &nbsp;<span class="sl-dim" style="font-size:.85rem">(draw a)</span></div>
<div v-click="2" class="sl-item"><b>Slot 2:</b> 1 + 2 = <span class="sl-yellow">3</span> &nbsp;<span class="sl-dim" style="font-size:.85rem">(add b, tip-to-tail)</span></div>
<div v-click="3"><div class="sl-box rose"><b>a + b = [4, 3]</b></div></div>
<div v-click="4" class="sl-dim" style="font-size:1.05rem">Walk along <span class="sl-yellow">a</span>, then keep walking along <span class="sl-rose">b</span> — you land at <b>a + b</b>.</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="ahW2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g2)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7">
<text x="34" y="274" text-anchor="end">0</text>
<text x="80" y="274" text-anchor="middle">1</text>
<text x="120" y="274" text-anchor="middle">2</text>
<text x="160" y="274" text-anchor="middle">3</text>
<text x="200" y="274" text-anchor="middle">4</text>
<text x="240" y="274" text-anchor="middle">5</text>
<text x="32" y="223" text-anchor="end">1</text>
<text x="32" y="183" text-anchor="end">2</text>
<text x="32" y="143" text-anchor="end">3</text>
<text x="32" y="103" text-anchor="end">4</text>
<text x="32" y="63" text-anchor="end">5</text>
<text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text>
<text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text>
</g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<g v-click="1"><line x1="40" y1="260" x2="160" y2="220" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY2)"/><text x="96" y="250" fill="#F5D27A" font-size="8">a</text></g>
<g v-click="2"><line x1="160" y1="220" x2="200" y2="140" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR2)"/><text x="186" y="186" fill="#E8A98F" font-size="8">b</text></g>
<g v-click="3"><line x1="40" y1="260" x2="200" y2="140" stroke="#F2EFE4" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#ahW2)"/><text x="118" y="184" fill="#F2EFE4" font-size="8">a + b</text></g>
</svg>
</div>
</div>

<!--
Now, adding two vectors. The rule is delightfully simple: you add them slot by slot. Take a equals three, one, and b equals one, two. Slot one — the first numbers — three plus one is four, and watch arrow a draw on the grid. Slot two — the second numbers — one plus two is three, and we lay arrow b on tip-to-tail. Stack those results and you get a plus b equals four, three — the dashed arrow straight to the answer. So walk along a, then from its tip keep walking along b, and you land exactly at a plus b. That's the famous tip-to-tail rule.
-->

---
class: slate-deck
---

# Same rule, longer list

<div class="text-center sl-dim mt-1" style="font-size:1.15rem">it works for 3 numbers, or 300 — just line them up and add each column</div>

<div class="flex justify-center mt-6">
<div style="display:grid;grid-template-columns:repeat(3,84px);gap:14px;text-align:center">
<div class="sl-box" style="padding:.5rem 0">1</div><div class="sl-box" style="padding:.5rem 0">2</div><div class="sl-box" style="padding:.5rem 0">3</div>
<div class="sl-yellow" style="font-size:1.4rem">+</div><div class="sl-yellow" style="font-size:1.4rem">+</div><div class="sl-yellow" style="font-size:1.4rem">+</div>
<div class="sl-box rose" style="padding:.5rem 0">4</div><div class="sl-box rose" style="padding:.5rem 0">5</div><div class="sl-box rose" style="padding:.5rem 0">6</div>
<div v-click="1" class="sl-yellow" style="font-size:1.3rem">=</div><div v-click="2" class="sl-yellow" style="font-size:1.3rem">=</div><div v-click="3" class="sl-yellow" style="font-size:1.3rem">=</div>
<div v-click="1" class="sl-box" style="padding:.5rem 0;border-width:3px">5</div><div v-click="2" class="sl-box" style="padding:.5rem 0;border-width:3px">7</div><div v-click="3" class="sl-box" style="padding:.5rem 0;border-width:3px">9</div>
</div>
</div>

<div v-click="4" class="mt-7 flex justify-center">
<div class="sl-box"><span class="sl-yellow">[1,2,3] + [4,5,6]</span> = <b>[5, 7, 9]</b> &nbsp;<span class="sl-dim" style="font-size:.95rem">→ 1+4=5, 2+5=7, 3+6=9</span></div>
</div>

<!--
You might be thinking — but the real example had three numbers, not two. No problem: the exact same rule works for three numbers, or three hundred. You just line the lists up in columns and add each column on its own — and each column fills in as we go. First column, one plus four is five. Second column, two plus five is seven. Third column, three plus six is nine. So one-two-three plus four-five-six equals five-seven-nine. Each slot minds its own business — that's the whole trick, no matter how long the list.
-->

---
class: slate-deck
---

# Subtracting: same idea, take away

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [4, 3]</span> &nbsp; <span class="sl-rose">b = [1, 2]</span></div>
<div v-click="1" class="sl-item"><b>Slot 1:</b> 4 − 1 = <span class="sl-yellow">3</span> &nbsp;<span class="sl-dim" style="font-size:.85rem">(draw a)</span></div>
<div v-click="2" class="sl-item"><b>Slot 2:</b> 3 − 2 = <span class="sl-yellow">1</span> &nbsp;<span class="sl-dim" style="font-size:.85rem">(draw b)</span></div>
<div v-click="3"><div class="sl-box rose"><b>a − b = [3, 1]</b></div></div>
<div v-click="4" class="sl-dim" style="font-size:1.05rem"><b>a − b</b> is the arrow that points <b>from b's tip to a's tip</b> — "how do I get from b to a?"</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g3" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="ahW3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g3)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7">
<text x="34" y="274" text-anchor="end">0</text>
<text x="80" y="274" text-anchor="middle">1</text>
<text x="120" y="274" text-anchor="middle">2</text>
<text x="160" y="274" text-anchor="middle">3</text>
<text x="200" y="274" text-anchor="middle">4</text>
<text x="240" y="274" text-anchor="middle">5</text>
<text x="32" y="223" text-anchor="end">1</text>
<text x="32" y="183" text-anchor="end">2</text>
<text x="32" y="143" text-anchor="end">3</text>
<text x="32" y="103" text-anchor="end">4</text>
<text x="32" y="63" text-anchor="end">5</text>
<text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text>
<text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text>
</g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<g v-click="1"><line x1="40" y1="260" x2="200" y2="140" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY3)"/><text x="150" y="194" fill="#F5D27A" font-size="8">a</text></g>
<g v-click="2"><line x1="40" y1="260" x2="80" y2="180" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR3)"/><text x="50" y="212" fill="#E8A98F" font-size="8">b</text></g>
<g v-click="3"><line x1="80" y1="180" x2="200" y2="140" stroke="#F2EFE4" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#ahW3)"/><text x="124" y="150" fill="#F2EFE4" font-size="8">a − b</text></g>
</svg>
</div>
</div>

<!--
Subtracting is the same idea, you just take away instead of add. With a equals four, three and b equals one, two: slot one, four minus one is three, and arrow a draws. Slot two, three minus two is one, and arrow b draws. So a minus b equals three, one — and the dashed arrow appears between them. Here's its meaning: a minus b is the arrow that points from the tip of b to the tip of a, answering "how do I get from b over to a?" Add joins arrows tip-to-tail; subtract draws the arrow between their tips.
-->

---
class: slate-deck
---

# Where you'll actually see this

<div class="grid grid-cols-2 gap-7 mt-4">
<div v-click><div class="note-card note-stick"><div class="hd">TRAINING AI MODELS</div>Every learning step is a subtraction:<br><span class="pen">new weights = old weights − (a little) × gradient</span><br>nudging the model a step closer to right.</div></div>
<div v-click><div class="note-card"><div class="hd">WORD MEANING (EMBEDDINGS)</div>Words are vectors, so you can do math on meaning:<br><span class="pen">king − man + woman ≈ queen</span></div></div>
</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="max-width:760px;text-align:center"><b>The takeaway:</b> add &amp; subtract = <span class="sl-yellow">line up the lists, do each slot</span>. Simple — but it's the engine behind training and word-meaning math.</div>
</div>

<!--
So where does adding and subtracting vectors actually show up? Two big places. First, training AI models: every single learning step is a subtraction. The new weights equal the old weights minus a little bit times the gradient — you're nudging the model one small step closer to correct, over and over. Second, word meaning. In modern AI, words are turned into vectors, so you can literally do arithmetic on meaning: king minus man plus woman lands you right next to queen. The takeaway is that this "simple" operation — line up the lists and do each slot — is the quiet engine behind both training and the math of meaning. That's operation one.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 2 coming up</div>

# Before we scale — take a guess

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Here's the arrow <span class="pen">a = [2, 1]</span>. I multiply the whole thing by <span class="pen">3</span> — no formula, just picture it.<span class="vec-q">Where does it point now, and how long is it?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>[6, 3]</b> — <span class="sl-yellow">same direction</span>, three times as long.</div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">That stretch is <b>Operation 2: scalar multiplication</b>. Let's do it slot by slot →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung next"><span class="sym">×c</span>scale</span>
<span class="rung"><span class="sym">a·b</span>dot</span>
<span class="rung"><span class="sym">‖a‖</span>norm</span>
<span class="rung"><span class="sym">cos</span>cosine</span>
<span class="rung"><span class="sym">↔</span>distance</span>
<span class="rung"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Quick challenge before we go on. Here's the arrow a equals two, one. I multiply the whole thing by three — don't reach for a formula, just picture it. Where does it point now, and how long is it?
Same direction — just three times as long. The numbers become six and three.
That stretching is Operation two: scalar multiplication. Let's see it, slot by slot.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 2</div>

# Scalar multiplication: stretch or shrink

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box">scale by a number: <span class="sl-yellow">c = 2</span>, <span class="sl-rose">a = [2, 1]</span></div>
<div v-click="1" class="sl-item"><b>Slot 1:</b> 2 × 2 = <span class="sl-yellow">4</span></div>
<div v-click="2" class="sl-item"><b>Slot 2:</b> 2 × 1 = <span class="sl-yellow">2</span></div>
<div v-click="3"><div class="sl-box rose"><b>2 · a = [4, 2]</b></div></div>
<div v-click="4" class="sl-dim" style="font-size:1.05rem">Same <b>direction</b>, twice as <b>long</b>. A negative number would <b>flip</b> it around.</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g4" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY4" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR4" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g4)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7"><text x="34" y="274" text-anchor="end">0</text><text x="80" y="274" text-anchor="middle">1</text><text x="120" y="274" text-anchor="middle">2</text><text x="160" y="274" text-anchor="middle">3</text><text x="200" y="274" text-anchor="middle">4</text><text x="240" y="274" text-anchor="middle">5</text><text x="32" y="223" text-anchor="end">1</text><text x="32" y="183" text-anchor="end">2</text><text x="32" y="143" text-anchor="end">3</text><text x="32" y="103" text-anchor="end">4</text><text x="32" y="63" text-anchor="end">5</text><text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text><text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text></g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<line x1="40" y1="260" x2="120" y2="220" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY4)"/><text x="76" y="252" fill="#F5D27A" font-size="8">a</text>
<g v-click="3"><line x1="40" y1="260" x2="200" y2="180" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR4)"/><text x="150" y="206" fill="#E8A98F" font-size="8">2·a</text></g>
</svg>
</div>
</div>

<!--
Operation two: scalar multiplication — just stretching or shrinking a vector by a plain number. Scale a equals two, one by c equals two. Slot one: two times two is four. Slot two: two times one is two. So two times a equals four, two — and on the grid, the rose arrow points the exact same way as a, but it's twice as long. That's all scaling does: same direction, different length. And a negative number would flip it to point the opposite way.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 2 · where it shows up</div>

# Scaling in AI &amp; data science

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">LEARNING RATE</div>training takes a step <span class="pen">scaled</span> by the learning rate — a small number that controls how big each update is.</div></div>
<div v-click><div class="note-card"><div class="hd">NORMALIZING FEATURES</div>scale a feature down so big-number columns don't <span class="pen">drown out</span> small ones.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:720px;text-align:center"><b>One number changes a vector's size, never its direction.</b></div></div>

<!--
Where does scaling show up? Two everyday places in machine learning. First, the learning rate: every training step is scaled by a tiny number that controls how big each update is — too big and it overshoots, too small and it crawls. Second, normalizing features: you scale columns so a feature measured in the thousands doesn't drown out one measured in decimals. The key idea — multiplying by one number changes a vector's size, never its direction.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 3 coming up</div>

# Quick — what's the one number?

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Take <span class="pen">[1, 2, 3]</span> and <span class="pen">[4, 5, 6]</span>. Multiply the matching slots, then add everything into <span class="pen">one</span> number.<span class="vec-q">What single number do you get?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>4 + 10 + 18 = 32</b> — <span class="sl-yellow">one number</span>, not a vector.</div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">"Multiply, then add it all up" is <b>Operation 3: the dot product</b> — maybe the most important one here →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung next"><span class="sym">a·b</span>dot</span>
<span class="rung"><span class="sym">‖a‖</span>norm</span>
<span class="rung"><span class="sym">cos</span>cosine</span>
<span class="rung"><span class="sym">↔</span>distance</span>
<span class="rung"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Here's the next puzzle. Take the lists one-two-three and four-five-six. Multiply the matching slots, then add everything into a single number. What comes out?
Four plus ten plus eighteen — thirty-two. One number, not a vector.
That move — multiply, then add it all up — is the dot product, Operation three, and maybe the most important one in this whole list.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 3</div>

# Dot product: multiply, then add it all up

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">multiply matching slots, then sum — the answer is a <b>single number</b></div>

<div class="flex justify-center mt-6">
<div style="display:grid;grid-template-columns:repeat(3,80px);gap:12px;text-align:center;align-items:center">
<div class="sl-box" style="padding:.4rem 0">1</div><div class="sl-box" style="padding:.4rem 0">2</div><div class="sl-box" style="padding:.4rem 0">3</div>
<div class="sl-rose" style="font-size:1.2rem">×</div><div class="sl-rose" style="font-size:1.2rem">×</div><div class="sl-rose" style="font-size:1.2rem">×</div>
<div class="sl-box rose" style="padding:.4rem 0">4</div><div class="sl-box rose" style="padding:.4rem 0">5</div><div class="sl-box rose" style="padding:.4rem 0">6</div>
<div v-click="1" class="sl-yellow">↓</div><div v-click="2" class="sl-yellow">↓</div><div v-click="3" class="sl-yellow">↓</div>
<div v-click="1" class="sl-box" style="padding:.4rem 0">4</div><div v-click="2" class="sl-box" style="padding:.4rem 0">10</div><div v-click="3" class="sl-box" style="padding:.4rem 0">18</div>
</div>
</div>

<div v-click="4" class="mt-6 flex justify-center"><div class="sl-box"><span class="sl-yellow">4 + 10 + 18</span> = <b>32</b> &nbsp;<span class="sl-dim" style="font-size:.9rem">→ one number out</span></div></div>
<div v-click="5" class="mt-3 flex justify-center"><div class="sl-dim" style="font-size:1.02rem">big result = vectors point the <b>same way</b> · zero = they're at a <b>right angle</b></div></div>

<!--
Operation three: the dot product. Multiply the matching slots, then add all those products into one single number. One times four is four, two times five is ten, three times six is eighteen. Add them: four plus ten plus eighteen equals thirty-two. Notice what came out — not a vector, just one number, a scalar. And that number has meaning: a big dot product means the two vectors point in a similar direction; a dot product of zero means they're at a right angle, completely unrelated.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 3 · where it shows up</div>

# The dot product is everywhere

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">EVERY NEURON</div>a neuron's output is a dot product: <span class="pen">inputs · weights</span>, then a squash. Whole neural nets are dot products stacked up.</div></div>
<div v-click><div class="note-card"><div class="hd">SIMILARITY</div>it measures how <span class="pen">aligned</span> two vectors are — the engine inside cosine similarity &amp; search.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:720px;text-align:center"><b>"How much do these two point the same way?"</b> — in one number.</div></div>

<!--
The dot product might be the single most important operation here. Every neuron in a neural network computes one: it takes the inputs, dot-products them with its weights, and squashes the result — so an entire neural network is really just dot products stacked in layers. It's also how we measure similarity: it tells you how aligned two vectors are, which is the engine inside cosine similarity and search. In one number, it answers: how much do these two things point the same way?
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 4 coming up</div>

# How long is that arrow?

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>An arrow goes <span class="pen">3</span> across and <span class="pen">4</span> up. No ruler allowed.<span class="vec-q">How long is the arrow itself?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>5</b> &nbsp;<span class="sl-dim" style="font-size:.95rem">→ 3² + 4² = 25, &nbsp;√25 = 5.</span> &nbsp;<span class="sl-yellow">It's Pythagoras!</span></div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Measuring how long an arrow is is <b>Operation 4: the magnitude (norm)</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung next"><span class="sym">‖a‖</span>norm</span>
<span class="rung"><span class="sym">cos</span>cosine</span>
<span class="rung"><span class="sym">↔</span>distance</span>
<span class="rung"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Try this one. An arrow goes three steps across and four steps up. No ruler allowed — how long is the arrow itself?
Five. Three squared plus four squared is twenty-five, and the square root of twenty-five is five — it's just Pythagoras.
Measuring how long an arrow is is Operation four: the magnitude, also called the norm.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 4</div>

# Magnitude (norm): how long is the arrow?

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [3, 4]</span> — how long is it?</div>
<div v-click="1" class="sl-item"><b>Square each:</b> 3² = 9, &nbsp; 4² = 16</div>
<div v-click="2" class="sl-item"><b>Add:</b> 9 + 16 = 25</div>
<div v-click="3"><div class="sl-box rose"><b>√25 = 5</b> &nbsp; → &nbsp; ||a|| = 5</div></div>
<div v-click="4" class="sl-dim" style="font-size:1rem">It's just <b>Pythagoras</b>! (Also: <span class="sl-yellow">L1</span> = |3|+|4| = 7, the "city-block" length.)</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g5" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY5" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g5)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7"><text x="34" y="274" text-anchor="end">0</text><text x="80" y="274" text-anchor="middle">1</text><text x="120" y="274" text-anchor="middle">2</text><text x="160" y="274" text-anchor="middle">3</text><text x="200" y="274" text-anchor="middle">4</text><text x="240" y="274" text-anchor="middle">5</text><text x="32" y="223" text-anchor="end">1</text><text x="32" y="183" text-anchor="end">2</text><text x="32" y="143" text-anchor="end">3</text><text x="32" y="103" text-anchor="end">4</text><text x="32" y="63" text-anchor="end">5</text><text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text><text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text></g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<line x1="40" y1="260" x2="160" y2="260" stroke="#9DABA2" stroke-width="2" stroke-dasharray="3 3"/><text x="96" y="252" fill="#9DABA2" font-size="7">3</text>
<line x1="160" y1="260" x2="160" y2="100" stroke="#9DABA2" stroke-width="2" stroke-dasharray="3 3"/><text x="166" y="184" fill="#9DABA2" font-size="7">4</text>
<line x1="40" y1="260" x2="160" y2="100" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY5)"/>
<g v-click="3"><text x="88" y="176" fill="#F2EFE4" font-size="9">5</text></g>
</svg>
</div>
</div>

<!--
Operation four: magnitude, also called the norm — simply, how long is the arrow? Take a equals three, four. Square each part: three squared is nine, four squared is sixteen. Add them: nine plus sixteen is twenty-five. Take the square root: the square root of twenty-five is five. So the length of a is five. And look at the picture — that's literally Pythagoras: three across, four up, and the arrow is the hypotenuse, length five. By the way, there's a second kind of length, the L1 norm, where you just add the absolute values — three plus four is seven, the city-block distance.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 4 · where it shows up</div>

# Length keeps models honest

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">REGULARIZATION</div><span class="pen">L1 (Lasso)</span> = Σ|aᵢ| pushes weights to exactly 0 (feature selection). <span class="pen">L2 (Ridge)</span> = √Σaᵢ² keeps weights small.</div></div>
<div v-click><div class="note-card"><div class="hd">UNIT VECTORS</div>divide a vector by its length to make it length 1 — so only its <span class="pen">direction</span> matters.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>Penalize big weights, or strip size away to compare pure direction.</b></div></div>

<!--
Where does length matter? Two big places. Regularization: to stop a model from overfitting, you penalize the size of its weights. The L1 norm — the sum of absolute values — even pushes weights to exactly zero, which selects features. The L2 norm — our Pythagoras length — keeps weights small and smooth. Second, unit vectors: divide a vector by its own length and it becomes length one, so only its direction is left — which is exactly what we need for the next operation.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 5 coming up</div>

# Which one is "more similar"?

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Two arrows: one <span class="pen">long</span>, one <span class="pen">short</span> — but they point almost the same way.<span class="vec-q">To call them "similar," compare their size, or their angle?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px">The <b>angle</b>. Throw away the length, compare <span class="sl-yellow">pure direction</span>.</div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Comparing direction and ignoring size is <b>Operation 5: cosine similarity</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung next"><span class="sym">cos</span>cosine</span>
<span class="rung"><span class="sym">↔</span>distance</span>
<span class="rung"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
A thinking one. Two arrows: one long, one short — but they point almost the same way. To decide if they're "similar," what should we compare — their size, or their angle?
The angle. Throw away the length and compare pure direction.
That's Operation five: cosine similarity — the angle between two vectors.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 5</div>

# Cosine similarity: just the angle

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [3, 1]</span>, <span class="sl-rose">b = [1, 3]</span></div>
<div v-click="1" class="sl-item"><b>Dot:</b> a · b = 3 + 3 = 6</div>
<div v-click="2" class="sl-item"><b>Lengths:</b> ||a|| = ||b|| = √10 ≈ 3.16</div>
<div v-click="3"><div class="sl-box rose"><b>cos θ = 6 / (√10 · √10) = 6/10 = 0.6</b></div></div>
<div v-click="4" class="sl-dim" style="font-size:1rem">θ ≈ 53°. Range is <b>−1 → 1</b>: 1 = same direction, 0 = right angle, −1 = opposite.</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g6" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY6" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR6" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g6)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7"><text x="34" y="274" text-anchor="end">0</text><text x="80" y="274" text-anchor="middle">1</text><text x="120" y="274" text-anchor="middle">2</text><text x="160" y="274" text-anchor="middle">3</text><text x="200" y="274" text-anchor="middle">4</text><text x="240" y="274" text-anchor="middle">5</text><text x="32" y="223" text-anchor="end">1</text><text x="32" y="183" text-anchor="end">2</text><text x="32" y="143" text-anchor="end">3</text><text x="32" y="103" text-anchor="end">4</text><text x="32" y="63" text-anchor="end">5</text><text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text><text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text></g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<line x1="40" y1="260" x2="160" y2="220" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY6)"/><text x="150" y="234" fill="#F5D27A" font-size="8">a</text>
<line x1="40" y1="260" x2="80" y2="140" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR6)"/><text x="58" y="150" fill="#E8A98F" font-size="8">b</text>
<g v-click="3"><path d="M78 244 A 44 44 0 0 1 64 222" fill="none" stroke="#F2EFE4" stroke-width="1.5"/><text x="84" y="226" fill="#F2EFE4" font-size="9">θ</text></g>
</svg>
</div>
</div>

<!--
Operation five: cosine similarity — it measures the angle between two vectors and ignores their size. Take a equals three, one and b equals one, three. First the dot product: three plus three is six. Then their lengths — both are the square root of ten, about three point one six. Cosine of the angle is the dot product over the two lengths multiplied: six over ten, which is zero point six. That works out to an angle of about fifty-three degrees. The score always lands between minus one and one: one means same direction, zero means a right angle, minus one means opposite. Because it throws away length, it compares pure direction.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 5 · where it shows up</div>

# This is how search understands meaning

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">SEMANTIC SEARCH</div>turn text into vectors (embeddings), then rank by cosine similarity — <span class="pen">closest angle = closest meaning</span>.</div></div>
<div v-click><div class="note-card"><div class="hd">RECOMMENDATIONS</div>"users like you" &amp; "items like this" = nearest vectors by angle.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>The core operation behind semantic search &amp; recommendation engines.</b></div></div>

<!--
This one is huge right now. Cosine similarity is how modern search understands meaning. You turn every document or query into a vector — an embedding — and then rank results by cosine similarity: the closest angle is the closest meaning, regardless of length. It's also the heart of recommendations — "users like you," "items like this" are just nearest vectors by angle. If you've used semantic search or a recommendation feed, you've used cosine similarity.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 6 coming up</div>

# As the crow flies…

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Two points on the grid: <span class="pen">(1, 1)</span> and <span class="pen">(4, 5)</span>.<span class="vec-q">As the crow flies, how far apart are they?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>5</b> &nbsp;<span class="sl-dim" style="font-size:.95rem">→ gaps of 3 and 4, then 3² + 4² = 25, √25 = 5.</span> &nbsp;<span class="sl-yellow">Pythagoras again!</span></div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Straight-line distance between two points is <b>Operation 6: Euclidean distance</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung done"><span class="sym">cos</span>cosine</span>
<span class="rung next"><span class="sym">↔</span>distance</span>
<span class="rung"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Another quick one. Two points on the grid: one at one-one, the other at four-five. As the crow flies, how far apart are they?
Five again. The gaps are three and four — square, add, root: twenty-five, then five. Pythagoras, one more time.
Straight-line distance between two points is Operation six: Euclidean distance.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 6</div>

# Euclidean distance: how far apart?

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box">two points: <span class="sl-yellow">a = [1, 1]</span>, <span class="sl-rose">b = [4, 5]</span></div>
<div v-click="1" class="sl-item"><b>Gap in each:</b> 4−1 = 3, &nbsp; 5−1 = 4</div>
<div v-click="2" class="sl-item"><b>Square &amp; add:</b> 3² + 4² = 9 + 16 = 25</div>
<div v-click="3"><div class="sl-box rose"><b>√25 = 5</b> &nbsp; → &nbsp; distance = 5</div></div>
<div v-click="4" class="sl-dim" style="font-size:1rem">It's the <b>straight-line</b> distance — and it's the norm of <b>(a − b)</b>. Pythagoras again!</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g7" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahW7" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g7)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7"><text x="34" y="274" text-anchor="end">0</text><text x="80" y="274" text-anchor="middle">1</text><text x="120" y="274" text-anchor="middle">2</text><text x="160" y="274" text-anchor="middle">3</text><text x="200" y="274" text-anchor="middle">4</text><text x="240" y="274" text-anchor="middle">5</text><text x="32" y="223" text-anchor="end">1</text><text x="32" y="183" text-anchor="end">2</text><text x="32" y="143" text-anchor="end">3</text><text x="32" y="103" text-anchor="end">4</text><text x="32" y="63" text-anchor="end">5</text><text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text><text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text></g>
<circle cx="80" cy="220" r="4" fill="#F5D27A"/><text x="64" y="236" fill="#F5D27A" font-size="8">a</text>
<circle cx="200" cy="60" r="4" fill="#E8A98F"/><text x="206" y="58" fill="#E8A98F" font-size="8">b</text>
<g v-click="1"><line x1="80" y1="220" x2="200" y2="220" stroke="#9DABA2" stroke-width="2" stroke-dasharray="3 3"/><text x="134" y="234" fill="#9DABA2" font-size="7">3</text><line x1="200" y1="220" x2="200" y2="60" stroke="#9DABA2" stroke-width="2" stroke-dasharray="3 3"/><text x="206" y="144" fill="#9DABA2" font-size="7">4</text></g>
<g v-click="3"><line x1="80" y1="220" x2="200" y2="60" stroke="#F2EFE4" stroke-width="3" marker-end="url(#ahW7)"/><text x="118" y="132" fill="#F2EFE4" font-size="9">5</text></g>
</svg>
</div>
</div>

<!--
Operation six: Euclidean distance — how far apart are two points? Take a at one, one and b at four, five. Find the gap in each direction: four minus one is three, five minus one is four. Square and add: three squared plus four squared is nine plus sixteen, twenty-five. Square root: five. So the straight-line distance is five. And notice — it's the same recipe as the norm, just applied to a minus b. It's Pythagoras one more time: the gap across, the gap up, and the straight line between the points is the distance.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 6 · where it shows up</div>

# Distance powers "find the nearest"

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">k-NN &amp; k-MEANS</div>classify or cluster by <span class="pen">closeness</span> — nearest points are most alike; clusters form around centers.</div></div>
<div v-click><div class="note-card"><div class="hd">ANOMALY DETECTION</div>a point that's <span class="pen">far</span> from everything else is the outlier worth flagging.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>cosine = same direction? · distance = how close together?</b> Two ways to compare.</div></div>

<!--
Distance powers anything about finding the nearest thing. K-nearest-neighbors classifies a new point by looking at the closest known points; k-means clustering groups points around centers by distance; and anomaly detection flags the point that sits far away from everything else. A nice contrast to keep straight: cosine similarity asks "do these point the same way?", while distance asks "how close together are they?" Two different, complementary ways to compare vectors.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 7 coming up</div>

# Find the perpendicular

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>One arrow points <span class="pen">east</span>, another points <span class="pen">north</span> — both flat on the table.<span class="vec-q">Is there a direction at a right angle to BOTH? Point to it.</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>Straight up</b>, off the table. <span class="sl-yellow">A brand-new perpendicular arrow.</span></div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Building an arrow ⟂ to two others is <b>Operation 7: the cross product</b> (lives in 3D) →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung done"><span class="sym">cos</span>cosine</span>
<span class="rung done"><span class="sym">↔</span>distance</span>
<span class="rung next"><span class="sym">a×b</span>cross</span>
<span class="rung"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Here's a spatial one. One arrow points east, another points north — both lying flat on the table. Is there a direction at a right angle to both at once? Point to it.
Straight up, off the table. That brand-new perpendicular arrow is the answer.
Building a vector at a right angle to two others is Operation seven: the cross product — and it lives in three dimensions.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 7</div>

# Cross product: a vector at a right angle (3D)

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box">3D only: <span class="sl-yellow">a × b</span> = a new vector <b>⟂ to both</b></div>
<div v-click="1" class="sl-item">point along <b>x</b>: a = [1,0,0]</div>
<div v-click="2" class="sl-item">point along <b>y</b>: b = [0,1,0]</div>
<div v-click="3"><div class="sl-box rose"><b>a × b = [0, 0, 1]</b> — straight <b>up (z)</b>!</div></div>
<div v-click="4" class="sl-dim" style="font-size:1rem"><b>Right-hand rule:</b> fingers from a to b, thumb points to a × b.</div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<marker id="ahY8" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR8" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="ahW8" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>
<line x1="150" y1="200" x2="70" y2="240" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="150" y1="200" x2="250" y2="232" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="150" y1="200" x2="150" y2="60" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="150" cy="200" r="3.5" fill="#F2EFE4"/>
<g v-click="1"><line x1="150" y1="200" x2="78" y2="236" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY8)"/><text x="70" y="252" fill="#F5D27A" font-size="9">a (x)</text></g>
<g v-click="2"><line x1="150" y1="200" x2="240" y2="229" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR8)"/><text x="226" y="246" fill="#E8A98F" font-size="9">b (y)</text></g>
<g v-click="3"><line x1="150" y1="200" x2="150" y2="72" stroke="#F2EFE4" stroke-width="3" marker-end="url(#ahW8)"/><text x="156" y="80" fill="#F2EFE4" font-size="9">a × b (z)</text></g>
</svg>
</div>
</div>

<!--
Operation seven: the cross product, which only exists in three dimensions. Instead of a number, it returns a whole new vector that points at a right angle to both of the originals. Classic example: a points along the x-axis, b points along the y-axis, and their cross product points straight up along the z-axis — out of the floor. The direction follows the right-hand rule: curl your fingers from a toward b, and your thumb points along a cross b. It's less common in classic data science, but it's everywhere in graphics.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 7 · where it shows up</div>

# Mostly a graphics &amp; vision tool

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">SURFACE NORMALS</div>cross two edges of a 3D triangle → the arrow <span class="pen">facing out</span>. That's how lighting &amp; shading know which way a surface points.</div></div>
<div v-click><div class="note-card"><div class="hd">GEOMETRY &amp; ROBOTICS</div>rotations, torque, "which side of a line" — anywhere a perpendicular direction matters.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>Rare in tabular data science — essential in 3D graphics &amp; computer vision.</b></div></div>

<!--
The cross product is the odd one out — you won't see it much in classic, tabular data science. Where it shines is 3D graphics and computer vision. Cross two edges of a triangle and you get its surface normal — the arrow facing out of the surface — which is how lighting and shading figure out which way a face is pointing. It also shows up in geometry and robotics: rotations, torque, and questions like "which side of this line am I on." Anywhere a perpendicular direction matters, the cross product is the tool.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 8 coming up</div>

# Two lists → how big a grid?

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Put <span class="pen">[1, 2]</span> down the side, <span class="pen">[3, 4]</span> across the top, fill each cell with row × column.<span class="vec-q">How many numbers — and what shape?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>4 numbers, a 2×2 grid</b> — <span class="sl-yellow">two vectors became a whole matrix.</span></div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Growing two vectors into a grid is <b>Operation 8: the outer product</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung done"><span class="sym">cos</span>cosine</span>
<span class="rung done"><span class="sym">↔</span>distance</span>
<span class="rung done"><span class="sym">a×b</span>cross</span>
<span class="rung next"><span class="sym">⊗</span>outer</span>
<span class="rung"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
Picture a little times-table. Put one-two down the side, three-four across the top, and fill each cell with row times column. How many numbers do you get, and what shape are they in?
Four numbers — a two-by-two grid. Two vectors just became a whole matrix.
Growing two vectors into a grid is Operation eight: the outer product.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 8</div>

# Outer product: two vectors → a whole grid

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [1, 2]</span> down, &nbsp; <span class="sl-rose">b = [3, 4]</span> across</div>
<div v-click="1" class="sl-item">fill each cell = (row) × (col)</div>
<div v-click="4"><div class="sl-box rose"><b>a ⊗ b = [[3, 4], [6, 8]]</b></div></div>
<div v-click="5" class="sl-dim" style="font-size:1rem">Inputs are <b>vectors</b>, output is a <b>matrix</b> (a table) — it grew a dimension.</div>
</div>
<div class="flex justify-center">
<div style="display:grid;grid-template-columns:40px 70px 70px;gap:8px;text-align:center;align-items:center">
<div></div><div class="sl-rose">3</div><div class="sl-rose">4</div>
<div class="sl-yellow">1</div><div v-click="1" class="sl-box" style="padding:.5rem 0">3</div><div v-click="2" class="sl-box" style="padding:.5rem 0">4</div>
<div class="sl-yellow">2</div><div v-click="3" class="sl-box" style="padding:.5rem 0">6</div><div v-click="4" class="sl-box" style="padding:.5rem 0">8</div>
</div>
</div>
</div>

<!--
Operation eight: the outer product. This one grows a dimension. Put vector a — one, two — down the side, and vector b — three, four — across the top. Then fill every cell with row times column. Top-left: one times three is three. Top-right: one times four is four. Bottom-left: two times three is six. Bottom-right: two times eight... two times four is eight. So a outer-product b is the two-by-two grid three, four, six, eight. The inputs were vectors, but the output is a matrix — a whole table of numbers.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 8 · where it shows up</div>

# Building blocks &amp; attention

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">COVARIANCE MATRICES</div>outer products of data vectors, summed up, describe how features <span class="pen">vary together</span> (the basis of PCA).</div></div>
<div v-click><div class="note-card"><div class="hd">TRANSFORMER ATTENTION</div>every query-vs-key score is an outer-product-style grid — <span class="pen">every token compared to every token</span>.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>When you need a grid of "every-pair" interactions, you reach for the outer product.</b></div></div>

<!--
Where do outer products show up? Two important places. Covariance matrices: sum up outer products of your data vectors and you get a table describing how every feature varies with every other feature — which is the foundation of PCA. And transformer attention, the engine inside modern language models: the scores comparing every query to every key form exactly this kind of every-pair grid. So whenever you need a grid of all-pairs interactions, the outer product is the tool.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 9 coming up</div>

# Same multiply — but don't add

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE</div>Multiply <span class="pen">[1, 2, 3]</span> by <span class="pen">[4, 5, 6]</span> slot by slot — like the dot product — but this time <span class="pen">don't add them up</span>.<span class="vec-q">What's left on the board?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px"><b>[4, 10, 18]</b> — <span class="sl-yellow">still a list, still a vector.</span></div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">Multiply slot by slot and keep the list — <b>Operation 9: the Hadamard product</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung done"><span class="sym">cos</span>cosine</span>
<span class="rung done"><span class="sym">↔</span>distance</span>
<span class="rung done"><span class="sym">a×b</span>cross</span>
<span class="rung done"><span class="sym">⊗</span>outer</span>
<span class="rung next"><span class="sym">⊙</span>Hadamard</span>
<span class="rung"><span class="sym">⇩</span>project</span>
</div>

<!--
A sneaky one. Do the start of the dot product — multiply one-two-three by four-five-six, slot by slot — but this time, don't add them up. What's left on the board?
Four, ten, eighteen — still a list, still a vector. We just skipped the adding.
Multiply slot by slot and keep the whole list — that's the Hadamard product, Operation nine.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 9</div>

# Hadamard product: multiply, stay a vector

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">multiply matching slots — but <b>don't</b> add them up (so the answer stays a vector)</div>

<div class="flex justify-center mt-6">
<div style="display:grid;grid-template-columns:repeat(3,80px);gap:12px;text-align:center;align-items:center">
<div class="sl-box" style="padding:.4rem 0">1</div><div class="sl-box" style="padding:.4rem 0">2</div><div class="sl-box" style="padding:.4rem 0">3</div>
<div class="sl-rose" style="font-size:1.2rem">⊙</div><div class="sl-rose" style="font-size:1.2rem">⊙</div><div class="sl-rose" style="font-size:1.2rem">⊙</div>
<div class="sl-box rose" style="padding:.4rem 0">4</div><div class="sl-box rose" style="padding:.4rem 0">5</div><div class="sl-box rose" style="padding:.4rem 0">6</div>
<div v-click="1" class="sl-yellow">=</div><div v-click="2" class="sl-yellow">=</div><div v-click="3" class="sl-yellow">=</div>
<div v-click="1" class="sl-box" style="padding:.4rem 0;border-width:3px">4</div><div v-click="2" class="sl-box" style="padding:.4rem 0;border-width:3px">10</div><div v-click="3" class="sl-box" style="padding:.4rem 0;border-width:3px">18</div>
</div>
</div>

<div v-click="4" class="mt-6 flex justify-center"><div class="sl-box"><span class="sl-yellow">[1,2,3] ⊙ [4,5,6]</span> = <b>[4, 10, 18]</b></div></div>
<div v-click="5" class="mt-3 flex justify-center"><div class="sl-dim" style="font-size:1.02rem"><b>vs dot product:</b> same multiply — but dot <b>sums to one number</b>, Hadamard <b>keeps the list</b>.</div></div>

<!--
Operation nine: the Hadamard product, also called the element-wise product. It starts the same as the dot product — multiply the matching slots: one times four is four, two times five is ten, three times six is eighteen. But here's the difference: you do not add them up. You keep them as a list. So one-two-three element-wise-times four-five-six is four, ten, eighteen — still a vector. That's the key contrast to remember: same multiplication, but the dot product sums to a single number, while the Hadamard product keeps the whole list.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 9 · where it shows up</div>

# Gates and masks

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">GATES IN LSTMs / GRUs</div>multiply by a vector of 0s and 1s (or in-between) to <span class="pen">let info through or hold it back</span> — that's "memory" in a network.</div></div>
<div v-click><div class="note-card"><div class="hd">MASKING</div>multiply by a 0/1 mask to <span class="pen">switch parts off</span> — dropout, padding, attention masks.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>Multiply by a mask of 0s and 1s = turn pieces on and off, slot by slot.</b></div></div>

<!--
The Hadamard product is the operation of gates and masks. In LSTMs and GRUs — the memory cells in many networks — you multiply by a vector of numbers between zero and one to control how much information flows through versus gets held back; that element-wise multiply is literally the "gate." And masking works the same way: multiply by a mask of zeros and ones to switch parts of a vector off — that's how dropout, padding, and attention masks all work. Multiply by a mask, and you turn pieces on and off, slot by slot.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Pop quiz · operation 10 coming up</div>

# What's the shadow?

<div style="display:grid;grid-template-columns:225px 1fr;gap:1.75rem;align-items:center" class="mt-2">
<div class="flex justify-center">
<svg viewBox="0 0 250 300" class="vec-prof" style="width:212px;height:255px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>
<div class="flex flex-col gap-4">
<div class="note-card note-stick" style="max-width:580px"><div class="hd">PROFESSOR'S CHALLENGE — last one!</div>Shine a light straight <span class="pen">down</span> onto a leaning arrow. It casts a shadow on the floor.<span class="vec-q">How long is that shadow?</span></div>
<div v-click="1"><div class="sl-box rose" style="max-width:520px">However much of the arrow <span class="sl-yellow">lies along the floor</span> — that shadow is the answer.</div></div>
<div v-click="2" class="sl-dim" style="font-size:1.05rem">The shadow one vector casts on another is our final move — <b>Operation 10: projection</b> →</div>
</div>
</div>

<div class="vec-ladder mt-7">
<span class="rung done"><span class="sym">+−</span>add</span>
<span class="rung done"><span class="sym">×c</span>scale</span>
<span class="rung done"><span class="sym">a·b</span>dot</span>
<span class="rung done"><span class="sym">‖a‖</span>norm</span>
<span class="rung done"><span class="sym">cos</span>cosine</span>
<span class="rung done"><span class="sym">↔</span>distance</span>
<span class="rung done"><span class="sym">a×b</span>cross</span>
<span class="rung done"><span class="sym">⊗</span>outer</span>
<span class="rung done"><span class="sym">⊙</span>Hadamard</span>
<span class="rung next"><span class="sym">⇩</span>project</span>
</div>

<!--
Last challenge. Shine a light straight down from above onto a leaning arrow. It casts a shadow on the floor. How long is that shadow?
However much of the arrow lies along the floor — and that shadow is exactly what we want to measure.
The shadow one vector casts on another is our final move, Operation ten: projection.
-->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Operation 10</div>

# Projection: the shadow of one vector on another

<div class="grid grid-cols-2 gap-8 items-center mt-2">
<div class="flex flex-col gap-3">
<div class="sl-box"><span class="sl-yellow">a = [2, 3]</span> onto <span class="sl-rose">b = [4, 0]</span></div>
<div v-click="1" class="sl-item"><b>a · b</b> = 2·4 + 3·0 = 8</div>
<div v-click="2" class="sl-item"><b>||b||²</b> = 16</div>
<div v-click="3" class="sl-item"><b>8 / 16</b> = 0.5 &nbsp;<span class="sl-dim" style="font-size:.85rem">(how much of a lies along b)</span></div>
<div v-click="4"><div class="sl-box rose"><b>0.5 · b = [2, 0]</b> — a's shadow on b</div></div>
</div>
<div class="flex justify-center">
<svg viewBox="0 0 300 300" style="width:290px;height:290px">
<defs>
<pattern id="g9" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="rgba(242,239,228,.10)" stroke-width="1"/></pattern>
<marker id="ahY9" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ahR9" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="ahW9" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>
<rect x="40" y="20" width="240" height="240" fill="url(#g9)"/>
<line x1="40" y1="20" x2="40" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<line x1="40" y1="260" x2="290" y2="260" stroke="rgba(242,239,228,.35)" stroke-width="1.5"/>
<g fill="#9DABA2" font-size="7"><text x="34" y="274" text-anchor="end">0</text><text x="80" y="274" text-anchor="middle">1</text><text x="120" y="274" text-anchor="middle">2</text><text x="160" y="274" text-anchor="middle">3</text><text x="200" y="274" text-anchor="middle">4</text><text x="240" y="274" text-anchor="middle">5</text><text x="32" y="223" text-anchor="end">1</text><text x="32" y="183" text-anchor="end">2</text><text x="32" y="143" text-anchor="end">3</text><text x="32" y="103" text-anchor="end">4</text><text x="32" y="63" text-anchor="end">5</text><text x="280" y="276" text-anchor="middle" fill="#F5D27A">x</text><text x="29" y="26" text-anchor="end" fill="#F5D27A">y</text></g>
<circle cx="40" cy="260" r="3.5" fill="#F2EFE4"/>
<line x1="40" y1="260" x2="200" y2="260" stroke="#E8A98F" stroke-width="3" marker-end="url(#ahR9)"/><text x="208" y="256" fill="#E8A98F" font-size="8">b</text>
<line x1="40" y1="260" x2="120" y2="140" stroke="#F5D27A" stroke-width="3" marker-end="url(#ahY9)"/><text x="124" y="138" fill="#F5D27A" font-size="8">a</text>
<g v-click="4"><line x1="120" y1="140" x2="120" y2="260" stroke="#9DABA2" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="40" y1="260" x2="120" y2="260" stroke="#F2EFE4" stroke-width="4" marker-end="url(#ahW9)"/><text x="78" y="276" fill="#F2EFE4" font-size="8">proj</text></g>
</svg>
</div>
</div>

<!--
Operation ten, our last: projection — the shadow one vector casts onto another. We'll project a, two-three, onto b, which points along the x-axis. Step one, the dot product a-dot-b: two times four plus three times zero is eight. Step two, b's length squared is sixteen. Step three, eight over sixteen is zero point five — that's how much of a lies along b. Step four, multiply that by b: zero point five times b is two, zero. And the picture makes it obvious — drop a straight line down from the tip of a onto b, and the shadow on the floor is the projection. Here, projecting onto the x-axis just keeps a's x-part.
-->

---
class: slate-deck center
---

<div class="el-kicker"><span class="dot"></span>Operation 10 · where it shows up</div>

# Projection runs PCA

<div class="grid grid-cols-2 gap-7 mt-5">
<div v-click><div class="note-card note-stick"><div class="hd">PCA</div>find the few directions the data varies most, then <span class="pen">project</span> every point onto them — keep the signal, drop the rest.</div></div>
<div v-click><div class="note-card"><div class="hd">DIMENSIONALITY REDUCTION</div>squash 1000 numbers down to 2 for a plot — by projecting onto the directions that matter.</div></div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box rose" style="max-width:740px;text-align:center"><b>Projection = keep the part that matters, throw away the rest.</b></div></div>

<!--
Projection is the engine of dimensionality reduction. In PCA — principal component analysis — you find the few directions in which your data varies the most, then project every data point onto those directions, keeping the important signal and dropping the rest. That's how you can squash a thousand-number vector down to two numbers for a scatter plot, or compress data without losing much. The whole idea of projection is: keep the part that matters, and throw the rest away.
-->

---
class: slate-deck center
---

<div class="text-center">
<h1 style="font-size:2.6rem">10 operations, <span class="sl-rose">one toolkit</span></h1>
<div class="sl-dim mt-2" style="font-size:1.1rem">add &amp; subtract · scale · dot · norm · cosine · distance · cross · outer · Hadamard · projection</div>
</div>

<div v-click class="mt-7 flex justify-center"><div class="sl-box" style="max-width:840px;text-align:center">Almost all of machine learning is these simple moves, <span class="sl-yellow">done billions of times</span> — on vectors with thousands of slots instead of two.</div></div>

<div v-click class="mt-7 flex justify-center"><div class="note-card note-stick" style="max-width:560px"><div class="hd">YOUR TURN 👇</div>Which operation surprised you most that it's "just that simple"? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more math-made-visual.</div></div>

<!--
And that's all ten. Add and subtract, scale, dot product, norm, cosine similarity, distance, cross product, outer product, Hadamard product, and projection. Here's the punchline: almost all of machine learning is just these simple moves, done billions of times, on vectors with thousands of slots instead of two. None of it is harder than what we did on this chalkboard — there's just a lot more of it. Quick question for you: which operation surprised you most that it's really "just that simple"? Drop it in the comments, and if this made vectors finally click, like and subscribe for more math made visual.
-->
