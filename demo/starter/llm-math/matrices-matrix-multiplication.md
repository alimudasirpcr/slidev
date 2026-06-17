---
theme: default
title: "Matrices & Matrix Multiplication: The Bottleneck of Inference"
info: |
  ## Matrices & Matrix Multiplication: The Bottleneck of Inference
  V2 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook: "Why does a 70B model take 10× longer than a 7B?"
  Shows a matrix as a transformation, matrix×vector and matrix×matrix as
  stacks of dot products WITH REAL ARITHMETIC, the weight matrices inside a
  Transformer (with real dimensions), why params = matrix entries = FLOPs,
  and why inference is memory-bound (myth-bust). Computational trace-along:
  "Hello" through a real weight matrix. Outro trailers V3. 101 frames, ~17 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 17min
---

<div class="text-center">
  <div class="glass-flow gap-12">
    <div>
      <div class="glass-chip cyan">7B model</div>
      <div class="mt-3 glass-stat" style="font-size:2.6rem">1.2s</div>
      <div class="glass-dim text-xs mt-1">answer streams instantly</div>
    </div>
    <div>
      <div class="glass-chip pink">70B model</div>
      <div class="mt-3 glass-stat" style="font-size:2.6rem">12s</div>
      <div class="glass-dim text-xs mt-1">same prompt… you wait</div>
    </div>
  </div>
  <div v-click class="mt-7 text-lg">10× the parameters → about <b>10× the wait</b></div>
  <div v-click class="mt-3 glass-dim">And it's <b>not</b> because the bigger model's logic is harder.</div>
  <div v-click class="mt-3 text-lg">Every token it writes = <span class="neon-lime">thousands</span> of massive <b>matrix multiplications</b>.</div>
  <div v-click class="mt-5 neon-cyan text-lg">Today: the one operation behind <b>size = slowness</b>.</div>
</div>

<!--
NARRATION FRAME 0 (base): "Ask a 7-billion-parameter model a question, and the answer streams back almost instantly. Ask a 70-billion model the same thing — and you wait."
FRAME 1 (v1): "Ten times the parameters, and roughly ten times the wait."
FRAME 2 (v2): "And here's the thing — it's not because the bigger model's logic is somehow harder."
FRAME 3 (v3): "Every single token it writes costs thousands of massive matrix multiplications."
FRAME 4 (v4): "Today we look at that one operation — the math behind why size equals slowness."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-6">
  <div class="text-lg">Peek inside a running LLM and you'll find something strange:</div>
  <div class="mt-6 glass-flow gap-3">
    <span class="glass-chip">no loops</span>
    <span class="glass-chip">no if-statements</span>
    <span class="glass-chip">no branching logic</span>
  </div>
  <div v-click class="mt-8 text-lg">Just <span class="neon-lime">matrices</span> hitting <span class="neon-cyan">matrices</span> — billions of times.</div>
  <div v-click class="mt-7">
    <div class="text-2xl neon-violet font-bold">Matrix Multiplication</div>
    <div class="glass-dim text-sm mt-2">one operation shapes the entire output</div>
  </div>
</div>

<!--
FRAME 5 (base): "Peek inside a running language model and you find something strange. There are no loops. No if-statements. No branching logic of the kind you'd write in code."
FRAME 6 (v1): "It's just matrices hitting matrices, billions of times over."
FRAME 7 (v2): "The entire output — every word it picks — is shaped by one operation: matrix multiplication."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <div class="glass-flow gap-4 mt-2">
    <div><div class="mtx-label mb-1">A · 3×3</div>
      <div class="matrix-grid" style="--cols:3">
        <div class="mtx-cell cyan">·</div><div class="mtx-cell cyan">·</div><div class="mtx-cell cyan">·</div>
        <div class="mtx-cell">·</div><div class="mtx-cell">·</div><div class="mtx-cell">·</div>
        <div class="mtx-cell">·</div><div class="mtx-cell">·</div><div class="mtx-cell">·</div>
      </div>
    </div>
    <span class="neon-violet text-2xl">×</span>
    <div><div class="mtx-label mb-1">B · 3×2</div>
      <div class="matrix-grid" style="--cols:2">
        <div class="mtx-cell lime">·</div><div class="mtx-cell">·</div>
        <div class="mtx-cell lime">·</div><div class="mtx-cell">·</div>
        <div class="mtx-cell lime">·</div><div class="mtx-cell">·</div>
      </div>
    </div>
    <span class="neon-violet text-2xl">=</span>
    <div><div class="mtx-label mb-1">C · 3×2</div>
      <div class="matrix-grid" style="--cols:2">
        <div v-click class="mtx-cell gold cell-pop">?</div><div class="mtx-cell dim">·</div>
        <div class="mtx-cell dim">·</div><div class="mtx-cell dim">·</div>
        <div class="mtx-cell dim">·</div><div class="mtx-cell dim">·</div>
      </div>
    </div>
  </div>
  <div v-click class="mt-5 glass-dim text-sm">one <span class="neon-cyan">row</span> · one <span class="neon-lime">column</span> → one result cell. A single multiply-and-add.</div>
  <div v-click class="mt-5 text-lg">Now scale up: <span class="neon-pink">10,000 × 10,000</span> matrices…</div>
  <div v-click class="mt-3"><span class="glass-stat" style="font-size:2.2rem">×1000s</span> <span class="glass-dim text-sm">of these — <b>per token</b></span></div>
</div>

<!--
FRAME 8 (base): "Here's the whole idea in miniature. A three-by-three matrix, A, times a three-by-two matrix, B."
FRAME 9 (v1): "To get the first cell of the answer, you take one row from the left, one column from the right, multiply the pairs, and sum them — that gold cell."
FRAME 10 (v2): "That's it — one row, one column, one result cell. A single multiply-and-add."
FRAME 11 (v3): "Now scale that up. In a real model these grids are ten thousand by ten thousand."
FRAME 12 (v4): "And you do thousands of these multiplications for every single token. That's where the time goes."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.3rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-6 max-w-2xl mx-auto flex flex-col gap-4">
    <div class="glass-card cyan flex items-center gap-3">
      <span class="glass-badge">1</span>
      <div class="text-sm text-left"><b>What a matrix is</b> — <span class="glass-dim">a grid of numbers, and why in a neural net it's really a <i>transformation</i></span></div>
    </div>
    <div v-click class="glass-card violet flex items-center gap-3">
      <span class="glass-badge">2</span>
      <div class="text-sm text-left"><b>Why size = slowness</b> — <span class="glass-dim">more parameters literally means more multiplications per token</span></div>
    </div>
    <div v-click class="glass-card pink flex items-center gap-3">
      <span class="glass-badge">3</span>
      <div class="text-sm text-left"><b>Trace-along</b> — <span class="glass-dim">a single token, "Hello", pushed through a real weight matrix</span></div>
    </div>
  </div>
  <div v-click class="mt-6 glass-dim text-sm">by the end: exactly why your <b>GPU is screaming</b> during inference</div>
</div>

<!--
FRAME 13 (base): "In the next fifteen minutes, three things. First: what a matrix actually is — and why, inside a neural net, it's really a transformation."
FRAME 14 (v1): "Second: why size equals slowness — why more parameters literally means more multiplications."
FRAME 15 (v2): "Third: we trace a single token, 'Hello', through a real weight matrix, step by step."
FRAME 16 (v3): "By the end, you'll know exactly why your GPU is screaming when you run inference."
-->

---
class: glass-deck
layout: center
---

# What is a matrix?

<div class="mt-5 flex justify-center items-center gap-6">
  <div class="glass-card" style="max-width:380px">
    <div class="text-sm text-left">A <b>grid of numbers</b> — rows and columns. That's the entire definition. Nothing scary.</div>
  </div>
  <div class="matrix-grid" style="--cols:3">
    <div class="mtx-cell">2</div><div class="mtx-cell">0</div><div class="mtx-cell">1</div>
    <div class="mtx-cell">3</div><div class="mtx-cell">1</div><div class="mtx-cell">4</div>
  </div>
</div>

<div v-click class="mt-5 text-center"><span class="glass-chip cyan">2 rows</span> <span class="glass-chip lime">3 columns</span> <span class="glass-dim text-sm">— a "2×3" matrix</span></div>

<div v-click class="mt-5 max-w-2xl mx-auto"><div class="glass-card violet text-sm text-left">But inside a neural network, a matrix isn't just <i>storage</i>. It's a <b>transformation</b>.</div></div>

<div v-click class="mt-4 text-center glass-dim text-sm">feed a <span class="neon-cyan">vector</span> in → get a new, reshaped <span class="neon-violet">vector</span> out</div>

<div v-click class="mt-4 text-center text-sm">the numbers in the grid = the <b>weights</b> = exactly what training learned · <span class="glass-dim">the matrix IS the knowledge</span></div>

<!--
FRAME 17 (base): "So, what is a matrix? At its simplest, just a grid of numbers in rows and columns. That's the whole definition — nothing scary."
FRAME 18 (v1): "We describe its shape as rows by columns — this one is two rows, three columns: a two-by-three."
FRAME 19 (v2): "But inside a neural network, a matrix isn't just storage. It's a transformation."
FRAME 20 (v3): "You feed a vector in, and it hands you back a new, reshaped vector — rotated, stretched, projected into a new space."
FRAME 21 (v4): "And those numbers filling the grid are the weights — the exact values the model learned during training. The matrix IS the knowledge."
-->

---
class: glass-deck
layout: center
---

# A matrix transforms a vector

<div class="mt-8 glass-flow gap-4">
  <div><div class="mtx-label mb-1">input x</div>
    <div class="matrix-grid" style="--cols:1">
      <div class="mtx-cell cyan">.7</div><div class="mtx-cell cyan">.1</div><div class="mtx-cell cyan">.9</div>
    </div>
  </div>
  <div class="text-center"><div class="glass-chip lime">W</div><div class="neon-line violet"><span class="pulse"></span></div></div>
  <div v-click><div class="mtx-label mb-1">output</div>
    <div class="matrix-grid" style="--cols:1">
      <div class="mtx-cell violet cell-pop">.4</div><div class="mtx-cell violet cell-pop">.8</div><div class="mtx-cell violet cell-pop">.2</div>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center glass-dim text-sm">geometrically: <b>rotate · stretch · project</b> into a space that's better for the next step</div>

<div v-click class="mt-3 text-center text-sm">no hand-written rules anywhere — just <b>numbers multiplied by numbers</b></div>

<!--
FRAME 22 (base): "Let's make 'transformation' concrete. Here's an input vector — say, the embedding for a word — about to go into a weight matrix W."
FRAME 23 (v1): "Out comes a new vector. Same idea as a function — input in, output out — but it acts on a whole list of numbers at once."
FRAME 24 (v2): "Geometrically, W can rotate it, stretch it, and project it into a space that's more useful for whatever comes next."
FRAME 25 (v3): "And notice — there are no hand-written rules anywhere. It's purely numbers multiplied by numbers. That's all a layer does."
-->

---
class: glass-deck
layout: center
---

# The core move: matrix × vector

<div class="mt-4 glass-flow gap-4">
  <div><div class="mtx-label mb-1">W · 3×3</div>
    <div class="matrix-grid" style="--cols:3">
      <div class="mtx-cell lime">1</div><div class="mtx-cell lime">0</div><div class="mtx-cell lime">2</div>
      <div class="mtx-cell">0</div><div class="mtx-cell">1</div><div class="mtx-cell">1</div>
      <div class="mtx-cell">3</div><div class="mtx-cell">0</div><div class="mtx-cell">1</div>
    </div>
  </div>
  <span class="neon-violet text-xl">×</span>
  <div><div class="mtx-label mb-1">x</div>
    <div class="matrix-grid" style="--cols:1">
      <div class="mtx-cell cyan">2</div><div class="mtx-cell cyan">1</div><div class="mtx-cell cyan">3</div>
    </div>
  </div>
  <span class="neon-violet text-xl">=</span>
  <div><div class="mtx-label mb-1">y</div>
    <div class="matrix-grid" style="--cols:1">
      <div v-click="2" class="mtx-cell gold cell-pop">8</div>
      <div v-click="3" class="mtx-cell gold cell-pop">4</div>
      <div v-click="4" class="mtx-cell gold cell-pop">9</div>
    </div>
  </div>
</div>

<div v-click="1" class="mt-5 text-center glass-dim text-sm">go <b>one row of W at a time</b> →</div>
<div v-click="5" class="mt-3 text-center text-sm">each output number is <b>one dot product</b> · matrix × vector = a <span class="neon-cyan">stack of dot products</span></div>

<!--
FRAME 26 (base): "Now the operation an LLM runs constantly: a matrix times a vector. Weight matrix W, times an input vector x."
FRAME 27 (v1): "We go one row of W at a time."
FRAME 28 (v2): "Row one — 1, 0, 2 — paired with x — 2, 1, 3 — multiply matching entries and add: that's a dot product, straight from the vectors video. It gives the first output number, 8."
FRAME 29 (v3): "Row two with x — another dot product — gives 4."
FRAME 30 (v4): "Row three with x gives 9. The output vector fills in, one entry per row."
FRAME 31 (v5): "So matrix-times-vector is just a stack of dot products — one per row. Hold that thought; it's why this gets expensive."
-->

---
class: glass-deck
layout: center
---

# Matrix × matrix: every cell is a dot product

<div v-click="1" class="text-center glass-dim text-sm mb-3">why multiply two matrices? each <b>column of B</b> is its own vector — you transform a whole batch at once</div>

<div class="glass-flow gap-4">
  <div><div class="mtx-label mb-1">A · 2×3</div>
    <div class="matrix-grid" style="--cols:3">
      <div class="mtx-cell cyan">1</div><div class="mtx-cell cyan">2</div><div class="mtx-cell cyan">0</div>
      <div class="mtx-cell">0</div><div class="mtx-cell">1</div><div class="mtx-cell">3</div>
    </div>
  </div>
  <span class="neon-violet text-xl">×</span>
  <div><div class="mtx-label mb-1">B · 3×2</div>
    <div class="matrix-grid" style="--cols:2">
      <div class="mtx-cell lime">2</div><div class="mtx-cell">1</div>
      <div class="mtx-cell lime">0</div><div class="mtx-cell">1</div>
      <div class="mtx-cell lime">1</div><div class="mtx-cell">0</div>
    </div>
  </div>
  <span class="neon-violet text-xl">=</span>
  <div><div class="mtx-label mb-1">C · 2×2</div>
    <div class="matrix-grid" style="--cols:2">
      <div v-click="2" class="mtx-cell gold cell-pop">2</div><div v-click="3" class="mtx-cell gold cell-pop">3</div>
      <div v-click="4" class="mtx-cell gold cell-pop">3</div><div v-click="5" class="mtx-cell gold cell-pop">1</div>
    </div>
  </div>
</div>

<div v-click="6" class="mt-6 text-center text-sm">every cell of C = <b>one row of A</b> · <b>one column of B</b> — a dot product</div>

<!--
FRAME 32 (base): "Scale once more: matrix times matrix. Matrix A, two by three, times matrix B, three by two."
FRAME 33 (v1): "Why multiply two matrices? Because you rarely transform just one vector — you transform a whole batch at once. Each column of B is its own vector."
FRAME 34 (v2): "Top-left cell: row one of A — 1, 2, 0 — dotted with column one of B — 2, 0, 1 — equals 2."
FRAME 35 (v3): "Row one with column two of B gives the top-right cell: 3."
FRAME 36 (v4): "Row two with column one gives the bottom-left: 3."
FRAME 37 (v5): "Row two with column two, the bottom-right: 1."
FRAME 38 (v6): "Every cell of the answer is one dot product — a row from the left, a column from the right. Same move, repeated across the grid."
-->

---
class: glass-deck
layout: center
---

# Feel the cost — with real numbers

<div class="text-center glass-dim text-sm mb-2">each cell of the answer = one <span class="neon-cyan">row</span> · <span class="neon-lime">column</span>. here's a real one:</div>

<div class="glass-flow gap-3">
  <div class="matrix-grid" style="--cols:4"><div class="mtx-cell cyan sm">2</div><div class="mtx-cell cyan sm">1</div><div class="mtx-cell cyan sm">0</div><div class="mtx-cell cyan sm">3</div></div>
  <span class="neon-violet">·</span>
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell lime sm">1</div><div class="mtx-cell lime sm">0</div><div class="mtx-cell lime sm">2</div><div class="mtx-cell lime sm">1</div></div>
</div>

<div v-click="1" class="mt-3 text-center glass-mono text-sm">(2×1) + (1×0) + (0×2) + (3×1) = 2+0+0+3 = <span class="neon-pink font-bold">5</span> <span class="glass-dim">← one cell</span></div>

<div v-click="2" class="mt-2 text-center glass-mono text-sm">another: (1×1)+(2×0)+(1×2)+(0×1) = 1+0+2+0 = <span class="neon-pink font-bold">3</span> <span class="glass-dim">← two cells…</span></div>

<div v-click="3" class="mt-3 flex justify-center">
  <div class="matrix-grid" style="--cols:4">
    <div class="mtx-cell violet cell-pop sm">5</div><div class="mtx-cell violet cell-pop sm">3</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div>
    <div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div>
    <div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div>
    <div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div><div class="mtx-cell violet cell-pop sm">·</div>
  </div>
</div>

<div v-click="4" class="mt-3 text-center text-sm">16 cells = <b>16 dot products</b> · each its own multiply-and-add chain</div>

<div v-click="5" class="mt-2 text-center text-lg">now scale: <span class="neon-pink">10,000 × 10,000</span> = <b>100 million</b> of these — <b>every token</b></div>

<!--
FRAME 39 (base): "Let's actually feel the cost. Each cell of the answer is one row dotted with one column — here's a real one."
FRAME 40 (v1): "Row 2, 1, 0, 3 dotted with column 1, 0, 2, 1: two times one is two; one times zero is zero; zero times two is zero; three times one is three. Add them — five. That's one cell."
FRAME 41 (v2): "Do another: one, two, one, zero against the same column — one plus zero plus two plus zero — that's three. Two cells down."
FRAME 42 (v3): "Keep going and the whole four-by-four lights up — sixteen cells."
FRAME 43 (v4): "Sixteen cells means sixteen separate dot products, each its own chain of multiply-and-adds."
FRAME 44 (v5): "Now scale it: a real ten-thousand by ten-thousand matrix is a hundred million of these dot products — for every single token."
-->

---
class: glass-deck
layout: center
---

# The formula — now you've earned it

<div class="mt-6 text-center">
  <div class="glass-dim text-sm">you just did this by hand: <span class="neon-cyan">row</span> · <span class="neon-lime">column</span></div>
  <div class="mt-3 glass-mono text-lg">row <span class="neon-cyan">[1, 2]</span> · col <span class="neon-lime">[3, 4]</span> = (1×3)+(2×4) = <span class="neon-pink font-bold">11</span></div>

  <div v-click class="mt-7 glass-dim text-sm">textbooks write that <b>exact</b> operation as shorthand →</div>
  <div v-click class="mt-3" style="font-size:1.5rem; font-family:'JetBrains Mono'">
    <span class="neon-violet">C<sub>ij</sub></span> = <span class="neon-pink">Σ<sub>k</sub></span> <span class="neon-cyan">A<sub>ik</sub></span> <span class="neon-lime">B<sub>kj</sub></span>
  </div>
  <div class="mt-4 max-w-xl mx-auto glass-card text-sm text-left" style="display:inline-block">
    <span class="neon-violet">C<sub>ij</sub></span> = the cell &nbsp;·&nbsp; <span class="neon-pink">Σ<sub>k</sub></span> = "add up the pairs" (the dot product) &nbsp;·&nbsp; <span class="neon-cyan">A<sub>ik</sub></span> = row i &nbsp;·&nbsp; <span class="neon-lime">B<sub>kj</sub></span> = column j
  </div>

  <div v-click class="mt-5 glass-dim">same move you already know. forget the subscripts — keep the picture: <b>a row, dotted with a column</b>.</div>
</div>

<!--
FRAME 45 (base): "Now the formula — and you've earned it, because you've already been doing it by hand. Row one, two dotted with column three, four: one times three plus two times four — eleven."
FRAME 46 (v1): "Textbooks write that exact operation as a piece of shorthand: C-i-j equals the sum over k of A-i-k times B-k-j. And here's the secret to never fearing it — every symbol maps to the picture you just drew."
FRAME 47 (v2): "C-i-j is the cell you're filling. The big sigma just means 'add up the pairs' — that IS the dot product. A-i-k is row i. B-k-j is column j. That's the whole thing."
FRAME 48 (v3): "Same move you already know. So forget the subscripts; keep the picture — a row, dotted with a column."
-->

---
class: glass-deck
layout: center
---

# Two rules: shape & cost

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan text-sm text-left"><b>Shape rule:</b> you can multiply A × B only if A's <span class="neon-cyan">columns</span> match B's <span class="neon-lime">rows</span> — the <b>inner</b> numbers must be equal. <span class="glass-mono">(2×<b style="color:#A3E635">3</b>)(<b style="color:#A3E635">3</b>×2)</span> ✓</div>

  <div v-click class="glass-card text-sm text-left">the answer's shape is the <b>outer</b> numbers → <span class="glass-mono">(2×3)(3×2) = 2×2</span></div>

  <div v-click class="glass-card text-sm text-left" style="border-color:rgba(248,113,113,.5)">mismatch? <span class="glass-mono">(2×3)(2×2)</span> — inner 3 ≠ 2 → <b style="color:#F87171">undefined</b>. shapes are everything.</div>

  <div v-click class="glass-card violet text-sm text-left"><b>Cost:</b> multiply-adds ≈ <span class="neon-cyan">rows</span> × <span class="neon-lime">cols</span> × <span class="neon-violet">inner</span> — three numbers multiplied together</div>
</div>

<div v-click class="mt-5 text-center text-lg">double <b>every</b> dimension → not 2×, but roughly <span class="neon-pink">8× the work</span></div>

<!--
FRAME 49 (base): "Two practical rules before we step inside a model. First, the shape rule: you can only multiply A by B if A's columns match B's rows — the inner numbers must be equal."
FRAME 50 (v1): "When they match, the answer's shape is the outer numbers: a two-by-three times a three-by-two gives a two-by-two."
FRAME 51 (v2): "If the inner numbers don't match — two-by-three times two-by-two — the multiplication is simply undefined. Shapes are everything."
FRAME 52 (v3): "Second, the cost. The number of multiply-adds is roughly rows times columns times that shared inner dimension — three numbers multiplied together."
FRAME 53 (v4): "Which means doubling every dimension doesn't double the work — it roughly eight-folds it. Size punishes you fast."
-->

---
class: glass-deck
layout: center
---

# The matrices inside an LLM — with real sizes

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">E</span><div class="text-sm text-left"><b>Embedding</b> <span class="glass-mono neon-cyan">32k × 4096</span> <span class="glass-dim">— token → vector (video 1)</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">QKV</span><div class="text-sm text-left"><b>W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub></b> <span class="glass-mono neon-violet">4096 × 4096</span> each <span class="glass-dim">— ~16M numbers apiece</span></div></div>
  <div v-click class="glass-card flex items-center gap-3"><span class="glass-badge">O</span><div class="text-sm text-left"><b>W<sub>O</sub></b> <span class="glass-mono">4096 × 4096</span> <span class="glass-dim">— attention output projection</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">FF</span><div class="text-sm text-left"><b>W<sub>1</sub></b> <span class="glass-mono neon-pink">4096 × 11008</span> · <b>W<sub>2</sub></b> <span class="glass-mono neon-pink">11008 × 4096</span> <span class="glass-dim">— biggest; dominates compute</span></div></div>
  <div v-click class="glass-card flex items-center gap-3"><span class="glass-badge">U</span><div class="text-sm text-left"><b>Unembedding</b> <span class="glass-mono">4096 × 32k</span> <span class="glass-dim">— vector → vocab scores</span></div></div>
</div>

<div v-click class="mt-4 text-center text-sm">stack this block <span class="neon-pink">~32×</span> (7B) → <span class="neon-pink">~80×</span> (70B) · those dimensions, multiplied out, <b>are</b> the parameter count</div>

<!--
FRAME 54 (base): "So where do these live, and how big are they? It starts with the embedding matrix — for a 7-billion model, roughly thirty-two thousand by four thousand ninety-six. Vocabulary size, by model width."
FRAME 55 (v1): "Attention needs three weight matrices per layer — W-Q, W-K, W-V — each four thousand ninety-six squared. That's about sixteen million numbers apiece, per layer."
FRAME 56 (v2): "Then the output projection, W-O — same four-thousand-square."
FRAME 57 (v3): "The feed-forward network is the heavyweight: W-one is four thousand ninety-six by eleven thousand, and W-two is its mirror. These are the biggest matrices in the model, and they dominate the compute."
FRAME 58 (v4): "And an unembedding matrix at the end — width by vocabulary — turns the final vector into a score for every possible token."
FRAME 59 (v5): "Stack that whole block around thirty-two times for a 7B model, eighty-plus for a 70B. Those dimensions, multiplied out across every layer, ARE the parameter count."
-->

---
class: glass-deck
layout: center
---

# Every layer is a stack of matmuls

<div class="mt-6 flex justify-center items-start gap-10">
  <div class="flex flex-col gap-2 items-center">
    <span class="glass-chip cyan">token in ↓</span>
    <span class="glass-chip">layer 1 · matmuls</span>
    <span v-click="2" class="glass-chip">layer 2 · matmuls</span>
    <span v-click="2" class="glass-dim">⋮ ×80</span>
    <span v-click="2" class="glass-chip">layer 80 · matmuls</span>
    <span class="glass-chip violet">next-token scores ↓</span>
  </div>
  <div class="flex flex-col gap-3 text-sm text-left max-w-xs">
    <div v-click="1"><b class="neon-lime">width</b> <span class="glass-dim">= how big each matrix is (vector size)</span></div>
    <div v-click="2"><b class="neon-pink">depth</b> <span class="glass-dim">= how many layers stacked (80+)</span></div>
    <div v-click="3"><b>total work</b> <span class="glass-dim">= depth × matmuls-per-layer</span></div>
  </div>
</div>

<div v-click="4" class="mt-5 text-center text-sm">no early exit, no shortcut — <b>every token runs the entire stack, every time</b></div>

<!--
FRAME 60 (base): "Picture the model as a tall stack of these blocks, and a token flowing straight down through all of them."
FRAME 61 (v1): "The width of the model is how big each matrix is — the dimension of the vectors."
FRAME 62 (v2): "The depth is how many layers you stack — often eighty or more."
FRAME 63 (v3): "Total work per token is depth times the matmuls in each layer. Both knobs multiply the cost."
FRAME 64 (v4): "And none of it is skippable. No early exit, no shortcut — every token runs the entire stack, every single time."
-->

---
class: glass-deck
layout: center
---

# Why size = slowness

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan text-sm text-left"><b>"7B"</b> = 7 billion numbers filling all those weight matrices</div>
  <div v-click class="glass-card pink text-sm text-left"><b>"70B"</b> = 70 billion. <span class="neon-pink">10× the entries</span> in the grids.</div>
  <div v-click class="glass-card text-sm text-left">every entry is touched by multiply-adds <b>on every token</b> — no way around it</div>
</div>

<div v-click class="mt-5 glass-flow gap-10">
  <div class="text-center"><div class="glass-stat" style="font-size:2rem">~14 GFLOP</div><div class="glass-dim text-xs">7B · per token</div></div>
  <div class="text-center"><div class="glass-stat" style="font-size:2rem">~140 GFLOP</div><div class="glass-dim text-xs">70B · per token</div></div>
</div>

<div v-click class="mt-5 text-center text-lg">10× operations → <b>~10× latency</b>. mystery solved.</div>
<div v-click class="mt-2 text-center glass-dim text-sm">1.2 seconds vs 12 — the size, made of matrices, <b>is</b> the wait</div>

<!--
FRAME 65 (base): "Now we can answer the opening mystery. That '7B' label means seven billion numbers, filling all those weight matrices."
FRAME 66 (v1): "'70B' means seventy billion. Ten times as many entries in the grids."
FRAME 67 (v2): "And every entry is touched by the multiply-adds on every token. More entries, more arithmetic — there's no way around it."
FRAME 68 (v3): "Roughly, each token costs about two floating-point operations per parameter — so 7 billion params is around fourteen gigaflops a token, and 70 billion is about a hundred forty."
FRAME 69 (v4): "Ten times the operations, ten times the latency. That's the whole reason the bigger model is slower — not smarter struggling, just more multiplication."
FRAME 70 (v5): "One-point-two seconds versus twelve. The size, made of matrices, is the wait."
-->

---
class: glass-deck
layout: center
---

# Why your GPU is screaming

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card text-sm text-left">a <b>CPU</b> does a handful of multiplications at a time · an LLM needs <b>billions per token</b> — so we use <b class="neon-cyan">GPUs</b></div>
  <div v-click class="glass-card cyan text-sm text-left">a GPU is built for exactly this: <b>thousands of multiply-adds in parallel</b>, across huge grids</div>
</div>

<div v-click class="mt-7 text-center text-lg">so the math is <b>fast</b>. you'd think a 70B model would fly… <span class="neon-pink">right?</span></div>

<!--
FRAME 71 (base): "This is why language models run on GPUs, not regular CPUs. A CPU does a handful of multiplications at a time; a model needs billions per token."
FRAME 72 (v1): "A GPU is built for precisely this — thousands of multiply-and-adds in parallel, across enormous grids."
FRAME 73 (v2): "So the raw math is fast. Which means a 70-billion model should still feel quick… right?"
-->

---
class: glass-deck
layout: center
---

# Myth-bust: the bottleneck is memory, not math

<div class="mt-4 text-center">
  <span class="glass-chip pink">MYTH: "GPUs are fast, so a big model is still quick"</span>
</div>

<div v-click class="mt-5 text-center text-lg">Wrong. The bottleneck usually isn't the <b>math</b> — it's the <span class="neon-violet">memory highway</span>.</div>

<div v-click class="mt-5 max-w-2xl mx-auto"><div class="glass-card violet text-sm text-left">The GPU is a <b>Ferrari</b> — but the weights live at a <b>gas station across town</b>. Every token, it drives there and hauls all of them back to compute.</div></div>

<div v-click class="mt-5 glass-flow gap-10">
  <div class="text-center"><div class="glass-stat" style="font-size:2rem">140 GB</div><div class="glass-dim text-xs">70B weights, FP16</div></div>
  <div class="text-center"><div class="glass-stat" style="font-size:2rem">80 GB</div><div class="glass-dim text-xs">one A100 holds</div></div>
</div>

<div v-click class="mt-3 text-center text-sm">140 &gt; 80 — it <b>doesn't even fit on one chip</b> · every token streams all those weights through → <b class="neon-violet">memory-bound</b>: the Ferrari idles at the pump</div>

<!--
FRAME 74 (base): "Here's a myth worth busting: 'GPUs are fast, so a big model should still be quick.'"
FRAME 75 (v1): "Wrong. The bottleneck usually isn't the math at all — it's the memory highway."
FRAME 76 (v2): "Think of the GPU as a Ferrari, and the weights as fuel at a gas station across town. Every single token, the car has to drive over and haul all the weights back before it can compute."
FRAME 77 (v3): "Real numbers: a 70-billion model in half-precision is about a hundred forty gigabytes of weights. A top-end A100 holds eighty."
FRAME 78 (v4): "A hundred forty is bigger than eighty — the model doesn't even fit on one chip. And every token has to stream all of it through. That's why inference is 'memory-bound': the Ferrari sits idling at the pump, waiting for fuel. The math was never the problem."
-->

---
class: glass-deck
layout: center
---

# Aside: why we build the slow giants

<div class="mt-4 flex justify-center">
  <svg width="360" height="190" style="filter: drop-shadow(0 0 16px rgba(167,139,250,.2))">
    <line x1="40" y1="160" x2="340" y2="160" stroke="#7C8CA6" stroke-width="1" opacity=".4" />
    <line x1="40" y1="160" x2="40" y2="20" stroke="#7C8CA6" stroke-width="1" opacity=".4" />
    <text x="190" y="183" fill="#7C8CA6" font-size="11" text-anchor="middle" font-family="Inter">model size (log) →</text>
    <line x1="55" y1="50" x2="325" y2="142" stroke="#22D3EE" stroke-width="3" />
    <circle cx="78" cy="133" r="4" fill="#F472B6" /><text x="78" y="125" fill="#F472B6" font-size="10" text-anchor="middle" font-family="Inter">1B</text>
    <circle cx="150" cy="108" r="4" fill="#A78BFA" /><text x="150" y="100" fill="#A78BFA" font-size="10" text-anchor="middle" font-family="Inter">7B</text>
    <circle cx="235" cy="82" r="4" fill="#A3E635" /><text x="235" y="74" fill="#A3E635" font-size="10" text-anchor="middle" font-family="Inter">70B</text>
    <circle cx="312" cy="58" r="4" fill="#22D3EE" /><text x="312" y="50" fill="#22D3EE" font-size="10" text-anchor="middle" font-family="Inter">400B</text>
  </svg>
</div>

<div v-click class="text-center text-sm">it's a <b>power law</b> — more parameters, predictably lower loss</div>
<div v-click class="mt-2 text-center glass-dim text-sm">those extra billions of matrix entries buy <b>genuinely better answers</b></div>
<div v-click class="mt-2 text-center"><span class="glass-chip pink">MYTH: bigger is always worth it</span> <span class="glass-dim text-sm">— the curve <b>bends</b>: each doubling buys less per dollar</span></div>
<div v-click class="mt-2 text-center"><span class="glass-chip cyan">quality ↑</span> <span class="glass-chip pink">speed ↓</span> <span class="glass-chip violet">cost ↑</span></div>
<div v-click class="mt-2 text-center glass-dim text-sm">every model you use is a point chosen on this curve</div>

<!--
FRAME 79 (base): "A quick aside on why we even build the slow giants. Plot model size against error on a log-log scale, and the points fall on a remarkably straight line."
FRAME 80 (v1): "It's a power law — as parameters go up, loss predictably comes down."
FRAME 81 (v2): "Those extra billions of matrix entries genuinely buy better answers."
FRAME 82 (v3): "But here's a second myth to retire: 'bigger is always worth it.' The curve bends — each doubling of size buys less and less improvement per dollar. Returns diminish."
FRAME 83 (v4): "So it's a three-way tradeoff: bigger means higher quality, but slower and more expensive. You can't max all three."
FRAME 84 (v5): "Every model you use — and every serving decision behind it — is a point chosen on that curve."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: "Hello" through a weight matrix

<div class="text-center"><span class="glass-chip cyan">"Hello"</span> <span class="glass-dim text-sm">— one token, watch the <b>real</b> math</span></div>

<div class="mt-3 glass-flow gap-3 items-start">
  <div v-click="1"><div class="mtx-label mb-1">embedding x</div>
    <div class="matrix-grid" style="--cols:1"><div class="mtx-cell cyan sm">.7</div><div class="mtx-cell cyan sm">.1</div><div class="mtx-cell cyan sm">.9</div></div>
  </div>
  <span v-click="2" class="neon-violet text-lg" style="margin-top:1.4rem">W ×</span>
  <div v-click="2"><div class="mtx-label mb-1">W · 3×3</div>
    <div class="matrix-grid" style="--cols:3">
      <div class="mtx-cell lime sm">.5</div><div class="mtx-cell lime sm">-.2</div><div class="mtx-cell lime sm">.1</div>
      <div class="mtx-cell sm">.3</div><div class="mtx-cell sm">.8</div><div class="mtx-cell sm">-.4</div>
      <div class="mtx-cell sm">-.1</div><div class="mtx-cell sm">.6</div><div class="mtx-cell sm">.2</div>
    </div>
  </div>
  <span class="neon-violet text-lg" style="margin-top:1.4rem">=</span>
  <div><div class="mtx-label mb-1">y</div>
    <div class="matrix-grid" style="--cols:1">
      <div v-click="3" class="mtx-cell gold cell-pop sm">.42</div>
      <div v-click="4" class="mtx-cell gold cell-pop sm">-.07</div>
      <div v-click="5" class="mtx-cell gold cell-pop sm">.17</div>
    </div>
  </div>
</div>

<div v-click="3" class="mt-3 text-center glass-mono" style="font-size:.76rem">row1 · x: (.5×.7)+(−.2×.1)+(.1×.9) = .35 − .02 + .09 = <span class="neon-pink">.42</span></div>
<div v-click="4" class="text-center glass-mono" style="font-size:.76rem">row2 · x: (.3×.7)+(.8×.1)+(−.4×.9) = .21 + .08 − .36 = <span class="neon-pink">−.07</span></div>
<div v-click="5" class="text-center glass-mono" style="font-size:.76rem">row3 · x: (−.1×.7)+(.6×.1)+(.2×.9) = −.07 + .06 + .18 = <span class="neon-pink">.17</span></div>

<div v-click="6" class="mt-2 text-center text-sm"><span class="neon-violet">y = [.42, −.07, .17]</span> — "Hello", transformed into a new vector</div>
<div v-click="7" class="mt-1 text-center glass-dim text-sm">that was <b>one</b> matrix · a block uses ~6 · the model stacks <span class="neon-pink">~80 layers</span></div>
<div v-click="8" class="text-center text-sm">≈ <b>480 matrix multiplications</b> for this <b>one</b> token — the "thousands per token" from the start, now fully visible</div>

<!--
FRAME 85 (base): "Now the real thing — let's trace 'Hello' through a weight matrix with actual numbers. One token."
FRAME 86 (v1): "Step one, the embedding lookup from the vectors video: 'Hello' becomes a vector — point-seven, point-one, point-nine."
FRAME 87 (v2): "Step two: it meets a weight matrix W — a real three-by-three, with learned values like point-five, minus point-two, and so on."
FRAME 88 (v3): "Row one dotted with the vector: point-five times point-seven is point-three-five; minus point-two times point-one is minus point-oh-two; point-one times point-nine is point-oh-nine. Add them — point-four-two. That's the first output number."
FRAME 89 (v4): "Row two: point-two-one plus point-oh-eight minus point-three-six — that comes to minus point-oh-seven."
FRAME 90 (v5): "Row three: minus point-oh-seven plus point-oh-six plus point-one-eight — point-one-seven."
FRAME 91 (v6): "Stack those three results and 'Hello' is now a brand-new vector: point-four-two, minus point-oh-seven, point-one-seven. Transformed."
FRAME 92 (v7): "And that was just one matrix. A single transformer block uses around six of them, and the model stacks roughly eighty layers."
FRAME 93 (v8): "So that's on the order of four hundred eighty matrix multiplications — for this one token. The 'thousands per token' from the opening, now fully visible, every multiply accounted for."
-->

---
class: glass-deck
layout: center
---

# Why this matters

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Matmul is THE operation.</b> <span class="glass-dim">Not loops, not logic — just rows dotted with columns, everywhere inside the model.</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Size = matrix entries = compute = latency.</b> <span class="glass-dim">A model's parameter count directly sets its speed per token.</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Memory bandwidth is the real bottleneck.</b> <span class="glass-dim">At inference, the GPU spends much of its time waiting on weights.</span></div></div>
</div>

<div v-click class="mt-5 text-center"><span class="neon-cyan">Dot products:</span> distance in space = meaning · <span class="neon-violet">Matrices:</span> transformation = a matrix</div>

<div v-click class="mt-6 text-center">
  <h1 style="font-size:2rem">You just learned <span class="gradient-text">matrices & matrix multiplication</span></h1>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip violet">Next: Softmax & Temperature</span>
  <div class="glass-dim text-sm mt-2">how the model turns that final pile of numbers into a <b>word choice</b></div>
</div>

<div v-click class="mt-4 text-center glass-dim text-sm">Video <b>2 of 7</b> — each builds on the last. Next up: Softmax & Temperature.</div>

<!--
FRAME 94 (base): "Let's lock it in. One: matrix multiplication is the operation inside an LLM — not loops, not logic, just rows dotted with columns."
FRAME 95 (v1): "Two: a model's size is the number of entries in its matrices, and that directly sets the compute and the latency per token."
FRAME 96 (v2): "Three: at inference, moving those weights through memory is often the real bottleneck — the GPU waits on data."
FRAME 97 (v3): "In the vectors video, distance in space was meaning. In this one, transformation is a matrix — and those vectors are exactly what these matrices act on."
FRAME 98 (v4): "You just learned matrices and matrix multiplication — the engine, and the bottleneck, of inference."
FRAME 99 (v5): "Next up: Softmax and Temperature — how the model turns that final pile of numbers into an actual word, and what the temperature slider really does."
FRAME 100 (v6): "This is the second video in the series, and each one builds on the last. Follow along, and I'll see you in the next one — softmax and temperature."
-->
