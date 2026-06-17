---
theme: default
title: "Softmax & Temperature: How LLMs Pick the Next Word"
info: |
  ## Softmax & Temperature: How LLMs Pick the Next Word
  V3 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook (temperature slider). Logits (from V2 unembedding) →
  softmax (exponentiate, sum, divide) → distribution, with REAL arithmetic.
  Temperature = dividing logits by T (worked at T=0.5 and T=2). Myth-bust,
  cheat sheet, mid-video comment prompt, and a top-p / nucleus-sampling BONUS
  segment (worked on the same [2,1,0] logits). Trace-along shows the T=0.8
  arithmetic. Outro trailers V4 (Attention). 109 frames = 22 slides + 87 v-clicks.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 18min
---

<div class="text-center">
  <div class="glass-win" style="max-width:560px; margin:0 auto">
    <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">playground — same prompt, same model</span></div>
    <div class="body">
      <div><span class="glass-chip pink">temperature = 0.0</span></div>
      <div class="mt-2 t-s">"The best way to learn is to practice consistently."</div>
      <div v-click class="mt-4"><span class="glass-chip pink">temperature = 1.5</span><div class="mt-2 t-n">"The best way to learn is to befriend a sentient cheese wheel."</div></div>
    </div>
  </div>
  <div v-click class="mt-5 text-lg">same model · same prompt · same weights — you only moved <b>one slider</b></div>
  <div v-click class="mt-3 glass-dim">the model didn't get smarter, or crazier.</div>
  <div v-click class="mt-3 neon-cyan text-lg">one math function is doing this: <b class="glass-kinetic">Softmax &amp; Temperature</b>.</div>
</div>

<!--
FRAME 0 (base): "Here's a language model with the temperature slider at zero. Ask it anything and you get this — safe, sensible, a little boring: 'the best way to learn is to practice consistently.'"
FRAME 1 (v1): "Now slide temperature up to one-point-five, same prompt: 'the best way to learn is to befriend a sentient cheese wheel.' Wild."
FRAME 2 (v2): "Same model, same prompt, the same frozen weights — you only moved one slider."
FRAME 3 (v3): "The model didn't get smarter, and it didn't get crazier."
FRAME 4 (v4): "One math function is doing all of this — softmax, and its temperature knob. That's today."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-8">
  <div class="text-lg">The network's <b>last step</b> produces a <span class="neon-violet">raw score</span> for every possible next word.</div>
  <div v-click class="mt-7 text-lg"><b class="neon-cyan">Softmax</b> turns those raw scores into clean <b>probabilities</b> that sum to 1.</div>
  <div v-click class="mt-5"><span class="glass-chip pink">Temperature</span> <span class="glass-dim">is the knob that warps those probabilities — before we pick.</span></div>
</div>

<!--
FRAME 5 (base): "Every time a model generates a word, its very last step produces a raw score for every possible next word — tens of thousands of them."
FRAME 6 (v1): "Softmax is the function that turns those raw scores into clean probabilities that add up to one."
FRAME 7 (v2): "And temperature is a single knob that warps those probabilities — making the model bold or cautious — right before it picks. Let's see it."
-->

---
class: glass-deck
layout: center
---

# From raw scores to a choice

<div class="mt-3 text-center glass-dim text-sm">5 candidate next-words · raw scores (can be negative, large, anything)</div>
<div class="mt-2 text-center">
  <span class="glass-chip violet">2.1</span> <span class="glass-chip violet">0.8</span> <span class="glass-chip violet">-1.3</span> <span class="glass-chip violet">4.2</span> <span class="glass-chip violet">1.1</span>
</div>

<div v-click class="mt-4 text-center glass-dim text-sm">softmax →  a probability distribution</div>

<div v-click class="mt-2 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.5rem">tok1</span><div style="width:170px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:10%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.10</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.5rem">tok2</span><div style="width:170px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:3%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.03</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.5rem">tok3</span><div style="width:170px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:1%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.00</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.5rem">tok4</span><div style="width:170px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:83%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.83</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.5rem">tok5</span><div style="width:170px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:4%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.04</span></div>
</div>

<div v-click class="mt-3 text-center text-sm">they now <b>sum to 1.0</b> · token 4 is the favorite at <b style="color:#FBBF24">83%</b></div>
<div v-click class="mt-2 text-center glass-dim text-sm">temperature can make that 83% almost certain — or barely a lead. that's the whole video.</div>

<!--
FRAME 8 (base): "Concretely: imagine five candidate next-words, and the network hands you a raw score for each — two-point-one, zero-point-eight, minus one-point-three, four-point-two, one-point-one. They can be negative, or large. They're not probabilities."
FRAME 9 (v1): "Run softmax, and they become a clean probability distribution."
FRAME 10 (v2): "Token four scored highest, so it gets the biggest slice."
FRAME 11 (v3): "Now they all sum to one — a real distribution — and token four is the favorite at eighty-three percent."
FRAME 12 (v4): "And temperature can push that eighty-three percent up toward near-certainty, or down to barely a lead. That's the whole video in one picture."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.3rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
    <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>What softmax does</b> — <span class="glass-dim">turn raw scores into a probability distribution (real numbers)</span></div></div>
    <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>The temperature knob</b> — <span class="glass-dim">why one number flips the model from cautious to chaotic</span></div></div>
    <div v-click class="glass-card pink flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Trace-along</b> — <span class="glass-dim">watch a single next-word get chosen (unlocked later)</span></div></div>
    <div v-click class="glass-card flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Bonus: the OTHER slider</b> — <span class="glass-dim">top-p / nucleus sampling, unlocked after the cheat sheet</span></div></div>
  </div>
  <div v-click class="mt-5 glass-dim text-sm">by the end: exactly what <b>temperature</b> AND <b>top-p</b> in any API really do</div>
</div>

<!--
FRAME 13 (base): "In the next fifteen minutes, here's the plan. First: what softmax actually does — turning raw scores into a probability distribution, with real numbers, not hand-waving."
FRAME 14 (v1): "Second: the temperature knob — why one number flips the model from cautious to chaotic."
FRAME 15 (v2): "Third: a trace-along — we'll watch a single next-word actually get chosen."
FRAME 16 (v3): "And stick around, because there's a bonus — the OTHER sampling slider almost nobody explains: top-p. I'll unlock it right after the cheat sheet."
FRAME 17 (v4): "By the end, you'll know exactly what BOTH temperature and top-p in any API really do."
-->

---
class: glass-deck
layout: center
---

# The problem: logits aren't probabilities

<div class="mt-5 max-w-2xl mx-auto"><div class="glass-card cyan text-sm text-left">Remember the <b>unembedding matrix</b> from the matrices video? Its output is a vector of raw scores — <b>one per token</b>. These raw scores are called <b class="neon-violet">logits</b>.</div></div>

<div v-click class="mt-4 text-center">a logit can be <b>anything</b>: <span class="glass-chip violet">-1.3</span> <span class="glass-chip violet">0.0</span> <span class="glass-chip violet">4.2</span> <span class="glass-chip violet">12.7</span></div>

<div v-click class="mt-4 max-w-xl mx-auto flex flex-col gap-2">
  <div class="glass-card text-sm text-left">but a probability must sit between <b>0 and 1</b>…</div>
  <div class="glass-card text-sm text-left">…and the whole set must <b>sum to 1.0</b> · <span class="glass-dim">logits do neither</span></div>
</div>

<div v-click class="mt-4 text-center text-sm">so we need a <b>converter</b>: raw logits → a valid distribution we can sample from</div>

<div v-click class="mt-2 text-center glass-dim text-sm">that converter is <b class="neon-cyan">softmax</b> — then we just roll a weighted die</div>

<!--
FRAME 18 (base): "Where do those raw scores come from? Straight out of the matrices video — the unembedding matrix, the last matrix multiplication. Its output is a vector of raw scores, one per token. They have a name: logits."
FRAME 19 (v1): "A logit can be anything — minus one-point-three, zero, four-point-two, twelve-point-seven. Unbounded, positive or negative."
FRAME 20 (v2): "But a probability has to sit between zero and one — and a whole set of them has to sum to exactly one. Logits do neither."
FRAME 21 (v3): "So we need a converter: take raw logits and turn them into a valid distribution we can actually sample a word from."
FRAME 22 (v4): "That converter is softmax. Once we have probabilities, picking a word is just rolling a weighted die."
-->

---
class: glass-deck
layout: center
---

# Softmax in three moves

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>Exponentiate</b> each score — <span class="glass-mono">e^x</span> <span class="glass-dim">→ makes everything positive, exaggerates the big ones</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>Sum</b> all the exponentials <span class="glass-dim">→ one grand total</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">3</span><div class="text-sm text-left"><b>Divide</b> each by that total <span class="glass-dim">→ now they sum to 1</span></div></div>
</div>

<div v-click class="mt-5 text-center text-sm">positive (step 1) <b>and</b> normalized (step 3) — a valid distribution, guaranteed</div>

<!--
FRAME 23 (base): "Softmax is just three moves. Move one: exponentiate each score — raise e to the power of it. That makes every value positive, and exaggerates the larger scores."
FRAME 24 (v1): "Move two: add up all those exponentials into one grand total."
FRAME 25 (v2): "Move three: divide each exponential by that total."
FRAME 26 (v3): "After step one everything's positive; after step three everything sums to one. A valid distribution, guaranteed — for any input."
-->

---
class: glass-deck
layout: center
---

# Worked example — real numbers

<div class="mt-2 text-center glass-dim text-sm">"The cat sat on the ___" · 3 candidates, logits <span class="neon-violet">[2, 1, 0]</span></div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>e<sup>2</sup> ≈ <b class="neon-cyan">7.39</b> &nbsp;<span class="glass-dim">(mat)</span></div>
  <div v-click>e<sup>1</sup> ≈ <b class="neon-cyan">2.72</b> &nbsp;<span class="glass-dim">(rug)</span></div>
  <div v-click>e<sup>0</sup> = <b class="neon-cyan">1.00</b> &nbsp;<span class="glass-dim">(roof)</span></div>
  <div v-click>sum = 7.39 + 2.72 + 1.00 = <b class="neon-pink">11.11</b></div>
</div>

<div v-click class="mt-3 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">mat</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:67%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.665</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">rug</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:25%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.245</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">roof</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:9%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.090</span></div>
</div>

<div v-click class="mt-2 text-center text-sm">.665 + .245 + .090 = <b>1.0</b> ✓ · a logit gap of just 1 → "mat" wins at <b style="color:#FBBF24">67%</b></div>

<!--
FRAME 27 (base): "Let's do it with real numbers. 'The cat sat on the…' — three candidates, with logits two, one, and zero. Watch every step."
FRAME 28 (v1): "Step one, exponentiate. e to the two is about seven-point-three-nine — that's 'mat'."
FRAME 29 (v2): "e to the one is about two-point-seven-two — 'rug'."
FRAME 30 (v3): "e to the zero is exactly one — 'roof'."
FRAME 31 (v4): "Step two, sum them: seven-point-three-nine plus two-point-seven-two plus one is eleven-point-one-one."
FRAME 32 (v5): "Step three, divide each by eleven-point-one-one. 'Mat' becomes point-six-six-five, 'rug' point-two-four-five, 'roof' point-oh-nine."
FRAME 33 (v6): "They add back to exactly one. And notice what exponentiating did — a logit gap of just one between 'mat' and 'rug' became sixty-seven versus twenty-five percent. Softmax amplifies the leader."
-->

---
class: glass-deck
layout: center
---

# The formula — now you've earned it

<div class="mt-6 text-center">
  <div class="glass-dim text-sm">you just did this by hand: exponentiate, sum, divide</div>

  <div v-click class="mt-5" style="font-size:1.4rem; font-family:'JetBrains Mono'">
    softmax(<span class="neon-violet">x<sub>i</sub></span>) = <span class="neon-cyan">e<sup>x<sub>i</sub></sup></span> / <span class="neon-pink">Σ<sub>j</sub> e<sup>x<sub>j</sub></sup></span>
  </div>

  <div v-click class="mt-4 max-w-xl mx-auto glass-card text-sm text-left" style="display:inline-block">
    <span class="neon-cyan">e<sup>x<sub>i</sub></sup></span> = this token's score, exponentiated (step 1) &nbsp;·&nbsp; <span class="neon-pink">Σ<sub>j</sub> e<sup>x<sub>j</sub></sup></span> = sum over all tokens (step 2) &nbsp;·&nbsp; the bar = divide (step 3)
  </div>

  <div v-click class="mt-5 glass-dim">forget the symbols — remember two words: <b>exponentiate, then normalize</b>.</div>
</div>

<!--
FRAME 34 (base): "Here's the formula — and you've earned it, because you just did every step by hand."
FRAME 35 (v1): "Softmax of x-i equals e-to-the-x-i, divided by the sum over all j of e-to-the-x-j."
FRAME 36 (v2): "Map it to what you did: the top is this one token's score exponentiated — step one. The bottom is all of them added up — step two. The division bar is step three."
FRAME 37 (v3): "That's the whole thing. Forget the symbols; just remember two words — exponentiate, then normalize."
-->

---
class: glass-deck
layout: center
---

# Why it's called "soft-max"

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card pink text-sm text-left"><b>"max"</b> — it spotlights the <b>largest</b> score; the winner takes the biggest share</div>
  <div v-click class="glass-card cyan text-sm text-left"><b>"soft"</b> — but it's <b>not</b> all-or-nothing; every token keeps <i>some</i> probability</div>
  <div v-click class="glass-card text-sm text-left">a <b>hard</b> max → <span class="glass-mono">[0, 0, 1]</span> · softmax is the <b>smooth</b> version → <span class="glass-mono">[.09, .24, .67]</span></div>
</div>

<div v-click class="mt-4 text-center text-sm">that smoothness = <b>differentiable</b> = trainable · and it's always a <b>valid distribution</b> (positive, sums to 1) for any input</div>

<!--
FRAME 38 (base): "Why the name 'soft-max'? Two halves. The 'max' part: it spotlights the largest score — the winner takes the biggest share."
FRAME 39 (v1): "But the 'soft' part: it is not all-or-nothing. Every token keeps some probability, even the losers."
FRAME 40 (v2): "Compare a hard max — zero, zero, one — to softmax's smooth version — point-oh-nine, point-two-four, point-six-seven."
FRAME 41 (v3): "That softness matters twice over: it's differentiable, which is what lets the model learn these scores in the first place; and the output is always a valid distribution — positive and summing to one — no matter how huge or negative the logits were."
-->

---
class: glass-deck
layout: center
---

# Temperature: one knob, before softmax

<div class="mt-6 text-center text-lg">Temperature changes <b>one</b> thing: <span class="glass-mono">divide every logit by T</span> before softmax.</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2">
  <div v-click class="glass-card text-sm text-left"><span class="glass-chip">T = 1</span> divide by 1 → <b>unchanged</b> · the default softmax</div>
  <div v-click class="glass-card cyan text-sm text-left"><span class="glass-chip cyan">T &lt; 1</span> divide by a small number → scores spread <b>apart</b> → <b>sharper</b></div>
  <div v-click class="glass-card pink text-sm text-left"><span class="glass-chip pink">T &gt; 1</span> divide by a big number → scores squish <b>together</b> → <b>flatter</b></div>
</div>

<!--
FRAME 42 (base): "Temperature is almost embarrassingly simple. It changes exactly one thing: before softmax runs, you divide every logit by the temperature, T."
FRAME 43 (v1): "At T equals one, you divide by one — nothing changes. That's the default softmax we just did."
FRAME 44 (v2): "At T below one, you divide by a small number, pushing the scores further apart — softmax then makes the distribution sharper."
FRAME 45 (v3): "At T above one, you divide by a big number, squishing the scores together — and the distribution comes out flatter. Let's prove both with numbers."
-->

---
class: glass-deck
layout: center
---

# Low temperature → sharp & confident

<div class="mt-2 text-center glass-dim text-sm">same logits <span class="neon-violet">[2, 1, 0]</span>, now at <span class="glass-chip cyan">T = 0.5</span></div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>divide by 0.5 → logits become <b class="neon-cyan">[4, 2, 0]</b> <span class="glass-dim">(spread apart)</span></div>
  <div v-click>e<sup>4</sup>, e<sup>2</sup>, e<sup>0</sup> ≈ <b>54.6, 7.39, 1.0</b> · sum ≈ 63.0</div>
</div>

<div v-click class="mt-3 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">mat</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:87%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.867</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">rug</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:12%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.117</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">roof</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:2%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.016</span></div>
</div>

<div v-click class="mt-2 text-center text-sm">"mat" jumped 67% → <b style="color:#FBBF24">87%</b> · low T = <b>focused, repetitive, "greedy"</b></div>

<!--
FRAME 46 (base): "Low temperature first. Same logits — two, one, zero — but now at T equals zero-point-five."
FRAME 47 (v1): "Divide each by zero-point-five and the logits become four, two, zero — pushed further apart."
FRAME 48 (v2): "Exponentiate: e-to-the-four is about fifty-four-point-six, e-to-the-two about seven-point-four, e-to-the-zero is one. Sum is about sixty-three."
FRAME 49 (v3): "Divide through, and the distribution has gone spiky."
FRAME 50 (v4): "'Mat' jumped from sixty-seven percent all the way to eighty-seven. Low temperature makes the model focused, confident, and repetitive — at T near zero it's called greedy decoding."
-->

---
class: glass-deck
layout: center
---

# High temperature → flat & creative

<div class="mt-2 text-center glass-dim text-sm">same logits <span class="neon-violet">[2, 1, 0]</span>, now at <span class="glass-chip pink">T = 2.0</span></div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>divide by 2 → logits become <b class="neon-pink">[1, 0.5, 0]</b> <span class="glass-dim">(squished together)</span></div>
  <div v-click>e<sup>1</sup>, e<sup>0.5</sup>, e<sup>0</sup> ≈ <b>2.72, 1.65, 1.0</b> · sum ≈ 5.37</div>
</div>

<div v-click class="mt-3 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">mat</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:51%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.506</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">rug</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:31%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.307</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:2.6rem">roof</span><div style="width:180px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:19%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.187</span></div>
</div>

<div v-click class="mt-2 text-center text-sm">"mat" fell 67% → <b style="color:#FBBF24">51%</b> · "rug" &amp; "roof" get real chances · high T = <b>diverse, creative, risky</b></div>

<!--
FRAME 51 (base): "Now high temperature. Same logits — two, one, zero — at T equals two."
FRAME 52 (v1): "Divide by two and the logits become one, zero-point-five, zero — squished close together."
FRAME 53 (v2): "Exponentiate: about two-point-seven, one-point-six-five, and one. Sum is about five-point-four."
FRAME 54 (v3): "Divide through, and the distribution has flattened out."
FRAME 55 (v4): "'Mat' dropped from sixty-seven to fifty-one percent, while 'rug' and 'roof' now have real chances. High temperature makes the model diverse, surprising — and riskier."
-->

---
class: glass-deck
layout: center
---

# The two extremes — shown

<div class="mt-4 glass-flow gap-6 items-start">
  <div v-click="1" class="text-center"><div class="glass-chip cyan mb-2">T → 0</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.99</b></div><div>rug .01</div><div>roof .00</div></div>
    <div class="glass-dim text-xs mt-2">argmax · greedy<br/>same answer every time</div>
  </div>
  <div v-click="2" class="text-center"><div class="glass-chip mb-2">T = 1</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.67</b></div><div>rug .24</div><div>roof .09</div></div>
    <div class="glass-dim text-xs mt-2">the default</div>
  </div>
  <div v-click="3" class="text-center"><div class="glass-chip pink mb-2">T → ∞</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.36</b></div><div>rug .34</div><div>roof .30</div></div>
    <div class="glass-dim text-xs mt-2">→ ⅓ each · uniform · gibberish</div>
  </div>
</div>

<div v-click="4" class="mt-5 text-center text-sm">from near-certainty to a coin-flip among all words · real use lives at <b class="neon-cyan">0.7 – 1.0</b></div>

<!--
FRAME 56 (base): "Push the knob to its limits — and let's actually see the numbers, not just words."
FRAME 57 (v1): "As T approaches zero, the same logits sharpen to about ninety-nine percent on 'mat' — effectively argmax, greedy decoding. Ask twice, get the identical answer."
FRAME 58 (v2): "At T equals one, the default we computed — sixty-seven, twenty-four, nine."
FRAME 59 (v3): "As T grows huge, they flatten toward thirty-six, thirty-four, thirty — nearly uniform, a coin-flip among all words. That's noise, gibberish."
FRAME 60 (v4): "From near-certainty to an even coin-flip — same logits the whole time. Real use lives in the middle, around zero-point-seven to one."
-->

---
class: glass-deck
layout: center
---

# One knob, three personalities

<div class="mt-3 text-center glass-dim text-sm">same logits <span class="neon-violet">[2, 1, 0]</span> · the model never changed</div>

<div class="mt-4 glass-flow gap-5 items-start">
  <div v-click="1" class="text-center"><div class="glass-chip cyan mb-2">T = 0.5</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.87</b></div><div>rug .12</div><div>roof .02</div></div>
    <div class="glass-dim text-xs mt-2">sharp · safe</div>
  </div>
  <div v-click="2" class="text-center"><div class="glass-chip mb-2">T = 1.0</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.67</b></div><div>rug .24</div><div>roof .09</div></div>
    <div class="glass-dim text-xs mt-2">default</div>
  </div>
  <div v-click="3" class="text-center"><div class="glass-chip pink mb-2">T = 2.0</div>
    <div class="glass-mono text-xs flex flex-col gap-1"><div>mat <b style="color:#FBBF24">.51</b></div><div>rug .31</div><div>roof .19</div></div>
    <div class="glass-dim text-xs mt-2">flat · creative</div>
  </div>
</div>

<div v-click="4" class="mt-5 text-center text-sm">one knob → three personalities · the <b>weights never moved</b> — only the sampling did</div>

<!--
FRAME 61 (base): "Let's line all three up — same logits, two, one, zero, the whole time."
FRAME 62 (v1): "At T equals zero-point-five: sharp. 'Mat' at eighty-seven percent — safe and focused."
FRAME 63 (v2): "At T equals one: the default. 'Mat' at sixty-seven."
FRAME 64 (v3): "At T equals two: flat. 'Mat' down to fifty-one, the others climbing — creative and loose."
FRAME 65 (v4): "One knob, three completely different personalities. And the model's weights never moved a millimeter. Only the sampling changed."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-12">
  <div class="glass-chip violet" style="font-size:1rem">a quick one for the comments 👇</div>
  <div v-click class="mt-6 text-lg max-w-xl mx-auto">What temperature do you actually use when you chat with an LLM?</div>
  <div v-click class="mt-4 glass-dim text-sm">I'm curious whether most people just leave it at the default — <b>drop your number below.</b></div>
</div>

<!--
FRAME 66 (base): "Quick one for the comments while we're here."
FRAME 67 (v1): "What temperature do you actually use when you chat with an LLM? Take a second — what's your number?"
FRAME 68 (v2): "I'm genuinely curious whether most people just leave it at the default. Drop it in the comments — I read them."
-->

---
class: glass-deck
layout: center
---

# Myth-bust

<div class="mt-6 text-center">
  <div class="glass-card pink" style="max-width:620px; margin:0 auto"><div class="text-left"><span class="neon-pink font-bold">MYTH:</span> "Higher temperature = a smarter, more creative model."</div></div>

  <div v-click class="mt-6 max-w-2xl mx-auto"><div class="glass-card cyan text-left"><span class="neon-cyan font-bold">REALITY:</span> same weights, same scores. You only <b>widened the sampling net</b>.</div></div>

  <div v-click class="mt-5 text-sm">the model didn't think harder — you just gave <b>weaker candidates a better shot</b> at being picked</div>
</div>

<!--
FRAME 69 (base): "Time to bust the single most common misconception about temperature. The myth: 'higher temperature makes the model smarter, or more creative.'"
FRAME 70 (v1): "The reality: same weights, same scores. All you did was widen the sampling net."
FRAME 71 (v2): "The model didn't think any harder. You simply gave weaker candidates a better shot at getting picked. 'Creativity' here is just controlled randomness — not extra intelligence."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: picking one word

<div class="text-center"><span class="glass-chip cyan">"The cat sat on the ___"</span></div>

<div class="mt-3 max-w-2xl mx-auto flex flex-col gap-2">
  <div v-click="1" class="glass-card violet flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>Network → logits</b> <span class="glass-mono glass-dim">mat 4.2 · rug 2.1 · roof 0.8 · sky -1.3</span></div></div>
  <div v-click="2" class="glass-card pink flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>Temperature T = 0.8</b> — divide each: <span class="glass-mono glass-dim">[5.25, 2.63, 1.0, -1.63]</span></div></div>
  <div v-click="3" class="glass-card cyan flex items-center gap-3"><span class="glass-badge">3</span><div class="text-sm text-left"><b>Softmax →</b> <span class="glass-mono glass-dim">mat .92 · rug .07 · roof .01 · sky .00</span> <span class="glass-dim">(sharper than T=1)</span></div></div>
  <div v-click="4" class="glass-card flex items-center gap-3"><span class="glass-badge">4</span><div class="text-sm text-left"><b>Sample</b> — roll a weighted die → usually <b style="color:#FBBF24">"mat"</b>, but not guaranteed</div></div>
  <div v-click="5" class="glass-card flex items-center gap-3"><span class="glass-badge">5</span><div class="text-sm text-left"><b>Append</b> "mat" → feed the whole thing back in for the next word</div></div>
</div>

<div v-click="6" class="mt-2 text-center glass-dim text-sm">divide by T <b>then</b> softmax <b>then</b> sample — exactly the pipeline you worked by hand</div>
<div v-click="7" class="text-center glass-dim text-sm">softmax runs <b>once per token</b> — every word you read survived this lottery</div>

<!--
FRAME 72 (base): "Let's trace one real next-word, end to end. The prompt: 'the cat sat on the…'."
FRAME 73 (v1): "Step one: the network produces logits — 'mat' four-point-two, 'rug' two-point-one, 'roof' zero-point-eight, 'sky' minus one-point-three."
FRAME 74 (v2): "Step two — and this is the part we won't skip: apply temperature. At T equals zero-point-eight, divide every logit by zero-point-eight. 'Mat' becomes five-point-two-five, 'rug' two-point-six-three, 'roof' one, 'sky' minus one-point-six-three. Below one, so the scores spread apart."
FRAME 75 (v3): "Step three: softmax those scaled logits — 'mat' ninety-two percent, 'rug' seven, 'roof' one, 'sky' basically zero. Sharper than the default — at T equals one 'mat' would be about eighty-six percent — exactly as we'd expect from T below one."
FRAME 76 (v4): "Step four: sample — roll a weighted die. 'Mat' usually wins, but not always; that small chance on 'rug' is real, and that's the point."
FRAME 77 (v5): "Step five: append the chosen word and feed the whole sentence back in to pick the next one."
FRAME 78 (v6): "Notice the order — divide by T, then softmax, then sample — the same pipeline you worked by hand two slides ago."
FRAME 79 (v7): "And softmax runs once per token, every token. Every single word you've ever read from an LLM survived exactly this lottery."
-->

---
class: glass-deck
layout: center
---

# See it move: same prompt, three temperatures

<div class="mt-2 text-center glass-dim text-sm">prompt: <span class="glass-chip">"Write the start of a story:"</span></div>

<div class="mt-3 max-w-2xl mx-auto flex flex-col gap-2">
  <div v-click class="glass-card cyan text-sm text-left"><span class="glass-chip cyan">T = 0</span> <span class="t-s">"The sun rose over the quiet town."</span> <span class="glass-dim">— safe, predictable</span></div>
  <div v-click class="glass-card violet text-sm text-left"><span class="glass-chip violet">T = 0.7</span> <span class="t-s">"The sun clawed over a town that hadn't slept in years."</span> <span class="glass-dim">— vivid, balanced</span></div>
  <div v-click class="glass-card pink text-sm text-left"><span class="glass-chip pink">T = 1.5</span> <span class="t-n">"The sun, a drunk lighthouse, hiccuped neon across the cheese-wheel town."</span></div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">that first word "The" came from a distribution like → <span class="glass-mono">The .58 · A .21 · It .09 · Dawn .04 …</span></div>

<div v-click class="mt-2 text-center text-sm">same model, same prompt — <b>temperature alone</b> moved it from boring to unhinged</div>

<!--
FRAME 80 (base): "Watch it move on a real prompt: 'write the start of a story.'"
FRAME 81 (v1): "At temperature zero — greedy — the safest opening: 'the sun rose over the quiet town.'"
FRAME 82 (v2): "At zero-point-seven, the sweet spot: 'the sun clawed over a town that hadn't slept in years.' Vivid, still coherent."
FRAME 83 (v3): "At one-point-five: 'the sun, a drunk lighthouse, hiccuped neon across the cheese-wheel town.' Chaotic — and there's the cheese wheel from our hook."
FRAME 84 (v4): "And every one of those words came from a softmax distribution. Even that very first 'The' was a pick from something like — 'The' fifty-eight percent, 'A' twenty-one, 'It' nine, 'Dawn' four — temperature decided how boldly it chose."
FRAME 85 (v5): "Same model, same prompt, same weights. Temperature alone walked it from boring to unhinged."
-->

---
class: glass-deck
layout: center
---

# Cheat sheet <span class="glass-dim" style="font-size:1rem">— pause &amp; screenshot</span>

<div class="mt-4 glass-flow gap-2" style="flex-wrap:wrap">
  <span class="glass-chip violet">logits</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip">e<sup>x</sup></span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip">÷ Σ</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip cyan">probabilities</span><div class="neon-line pink"><span class="pulse"></span></div>
  <span class="glass-chip pink">sample</span>
</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left"><b>softmax</b> = exponentiate → normalize · always positive, always sums to 1</div>
  <div v-click class="glass-card cyan text-left"><b>temperature</b>: T&lt;1 sharper · T=1 default · T&gt;1 flatter · T→0 greedy · T→∞ noise</div>
  <div v-click class="glass-card violet text-left"><b>top-p</b>: keep the smallest set of tokens whose probabilities sum to p, then sample</div>
  <div v-click class="glass-card pink text-left"><b>the big idea:</b> "creative" = sampling choices, <b>not</b> smarter weights</div>
</div>

<!--
FRAME 86 (base): "Here's the whole video on one screen — pause and screenshot this. The pipeline: logits, exponentiate, divide by the sum, probabilities, then sample."
FRAME 87 (v1): "Softmax is exponentiate then normalize — always positive, always summing to one."
FRAME 88 (v2): "Temperature: below one is sharper, one is default, above one is flatter; at the limits, zero is greedy and infinity is noise."
FRAME 89 (v3): "Top-p — which we're about to unlock — keeps the smallest set of tokens whose probabilities sum to p, then samples from just those."
FRAME 90 (v4): "And the big idea to tattoo on your brain: a model's 'creativity' is sampling choices, not smarter weights."
-->

---
class: glass-deck
layout: center
---

# Bonus: the other slider — top-p

<div class="mt-4 text-center glass-dim text-sm">unlocked 🔓 · temperature isn't the only knob in the API</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2">
  <div v-click class="glass-card violet text-sm text-left"><b>Temperature</b> reshapes the <b>whole</b> distribution. <b>Top-p</b> takes a different tack: it <b>cuts the tail</b>.</div>
  <div v-click class="glass-card cyan text-sm text-left">sort tokens high → low, then <b>keep only enough that their probabilities sum to p</b></div>
  <div v-click class="glass-card pink text-sm text-left">throw away the rest, <b>renormalize</b> the survivors, and sample only from them</div>
  <div v-click class="glass-card text-sm text-left">temperature changes the <b>shape</b> · top-p changes <b>who's even allowed in</b></div>
</div>

<!--
FRAME 91 (base): "Bonus segment — unlocked. If you only needed the core idea, you've already got it. But there's a second slider sitting right next to temperature in every API, and almost nobody explains it: top-p, also called nucleus sampling."
FRAME 92 (v1): "Here's the difference. Temperature reshapes the whole distribution — it touches every token. Top-p takes a completely different tack: it cuts the tail."
FRAME 93 (v2): "You sort the tokens from highest probability to lowest, then keep only enough of them that their probabilities add up to p."
FRAME 94 (v3): "Everything below that cutoff is thrown away. You renormalize whatever survived, and sample only from that short list."
FRAME 95 (v4): "So the mental model: temperature changes the shape of the distribution; top-p changes who's even allowed in the room."
-->

---
class: glass-deck
layout: center
---

# Top-p, worked on our numbers

<div class="mt-2 text-center glass-dim text-sm">same probabilities from before · <span class="glass-mono">mat .665 · rug .245 · roof .090</span></div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2 text-sm glass-mono">
  <div v-click><span class="glass-chip cyan">p = 0.9</span> cumulative: mat .665 → +rug = <b>.910 ≥ .9</b> ✓ → keep <b style="color:#FBBF24">mat + rug</b>, drop roof</div>
  <div v-click>renormalize → mat <b style="color:#FBBF24">.73</b> · rug <b>.27</b> <span class="glass-dim">(roof has 0 chance now)</span></div>
  <div v-click><span class="glass-chip pink">p = 0.5</span> cumulative: mat .665 already <b>≥ .5</b> → keep <b style="color:#FBBF24">mat only</b></div>
  <div v-click>→ mat <b>1.0</b> · the model can't say anything but "mat" · smaller p = safer</div>
</div>

<div v-click class="mt-4 text-center text-sm">in practice you set <b>both</b>: top-p trims the tail, then temperature shapes what's left</div>

<!--
FRAME 96 (base): "Let's run top-p on the exact numbers we already computed — mat point-six-six-five, rug point-two-four-five, roof point-oh-nine."
FRAME 97 (v1): "Set p to zero-point-nine. Walk down the sorted list adding up probabilities: 'mat' is point-six-six-five, add 'rug' and you reach point-nine-one — that crosses zero-point-nine. So you keep 'mat' and 'rug', and drop 'roof'."
FRAME 98 (v2): "Renormalize the two survivors so they sum to one again: 'mat' becomes point-seven-three, 'rug' point-two-seven. 'Roof' now has exactly zero chance."
FRAME 99 (v3): "Now set p to zero-point-five. 'Mat' alone is already point-six-six-five, which is past zero-point-five — so you keep only 'mat'."
FRAME 100 (v4): "Which means the model can't say anything but 'mat'. Smaller p means a tighter, safer shortlist — fewer words even eligible."
FRAME 101 (v5): "In real APIs you usually set both: top-p trims the unlikely tail, then temperature shapes whatever's left. Two knobs, two jobs."
-->

---
class: glass-deck
layout: center
---

# Why this matters

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Softmax = scores → probabilities.</b> <span class="glass-dim">Exponentiate, then normalize. Always positive, always sums to 1.</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Temperature warps the shape.</b> <span class="glass-dim">Low = sharp/safe · high = flat/creative · the weights never change.</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Top-p trims the tail.</b> <span class="glass-dim">Keep the smallest set summing to p, then sample. The two knobs you set in any API.</span></div></div>
</div>

<div v-click class="mt-3 text-center"><span class="neon-cyan">Matrices</span> make the scores · <span class="neon-violet">softmax</span> turns them into a choice</div>

<div v-click class="mt-4 text-center"><h1 style="font-size:1.8rem">You just learned <span class="gradient-text">softmax &amp; temperature</span></h1></div>

<div v-click class="mt-3 text-center">
  <span class="glass-chip violet">Next: Attention (Q·K·V)</span>
  <div class="glass-dim text-sm mt-2">how words look at each other to <b>decide those scores</b> in the first place</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">Video <b>3 of 7</b> — drop your temperature in the comments. Next up: Attention.</div>

<!--
FRAME 102 (base): "Let's lock it all in. One: softmax turns raw scores into probabilities — exponentiate, then normalize. Always positive, always summing to one."
FRAME 103 (v1): "Two: temperature warps the shape of that distribution. Low is sharp and safe, high is flat and creative — and through all of it, the weights never change."
FRAME 104 (v2): "Three: top-p trims the tail — keep the smallest set of tokens summing to p, then sample. Together, temperature and top-p are the two knobs you set in any API."
FRAME 105 (v3): "So: in the matrices video, matrices produced the scores. Here, softmax turned those scores into an actual choice."
FRAME 106 (v4): "You just learned softmax and temperature."
FRAME 107 (v5): "Next up: Attention — Query, Key, and Value — how words look at each other to decide those scores in the first place."
FRAME 108 (v6): "This is video three of seven, and each one builds on the last. Drop your temperature in the comments — and I'll see you in the next one — attention."
-->
