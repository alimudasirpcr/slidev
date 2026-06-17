---
theme: default
title: "A Full Forward Pass: One Token Through the Whole Model"
info: |
  ## A Full Forward Pass: One Token Through the Whole Model
  V6 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  The capstone: trace a single token end-to-end through the entire network,
  watching every piece from videos 1-5 work together — embedding (vectors),
  + positional encoding, attention, feed-forward (matrices), output layer,
  softmax, sample → next token, then loop. Each stage calls back the video
  that taught it. Myth-bust (one token at a time), cheat sheet, comment,
  bonus (the KV-cache), trace-along. Outro trailers Scaling Laws.
  HTML/CSS visuals only. 92 frames = 21 slides + 71 v-clicks.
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
  <div class="glass-win" style="max-width:540px; margin:0 auto">
    <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">prompt</span></div>
    <div class="body"><span class="t-c"># you type:</span><br/><span class="neon-cyan">Explain quantum entanglement</span></div>
  </div>
  <div v-click class="mt-5 text-lg">we'll follow <b>one single word</b> — <span class="glass-chip cyan">Explain</span> — on its journey…</div>
  <div v-click class="mt-3 glass-dim">…all the way through the network, watching <b>every</b> piece of math we've learned fire.</div>
  <div v-click class="mt-3 text-lg">that journey is <b>one</b> <b class="glass-kinetic">forward pass</b>.</div>
  <div v-click class="mt-3 glass-dim text-sm">everything from the last five videos — finally in one place.</div>
</div>

<!--
FRAME 0 (base): "You type a prompt into a chatbot: 'Explain quantum entanglement.' Hit enter, and words start streaming back. But what actually happens in that instant?"
FRAME 1 (v1): "We're going to follow one single word — 'Explain' — on its complete journey."
FRAME 2 (v2): "All the way through the network, watching every piece of math from the last five videos fire in sequence."
FRAME 3 (v3): "That whole journey, from a word going in to the next word coming out, is called one forward pass."
FRAME 4 (v4): "This is the capstone. Everything — vectors, matrices, softmax, attention, positional encoding — finally working together in one place."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-6">
  <div class="text-lg">One <b>forward pass</b> = a word in → the next word out, through <b>7 fixed stages</b>:</div>
  <div v-click class="mt-5 glass-flow gap-1" style="flex-wrap:wrap;font-size:.78rem">
    <span class="glass-chip cyan">1 embed</span><span class="neon-violet">→</span>
    <span class="glass-chip violet">2 +position</span><span class="neon-violet">→</span>
    <span class="glass-chip pink">3 attention</span><span class="neon-violet">→</span>
    <span class="glass-chip lime">4 feed-forward</span><span class="neon-violet">→</span>
    <span class="glass-chip">5 output</span><span class="neon-violet">→</span>
    <span class="glass-chip">6 softmax</span><span class="neon-violet">→</span>
    <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">7 sample</span>
  </div>
  <div v-click class="mt-6 glass-dim">…then the model runs <b>all 7 again</b> for the word after that.</div>
</div>

<!--
FRAME 5 (base): "Here's the shape of it. One forward pass takes a word in and produces the next word out — and it always runs through the same seven fixed stages, in order."
FRAME 6 (v1): "Embed, add position, attention, feed-forward, output, softmax, sample. Seven steps — and every one is a video you've already watched."
FRAME 7 (v2): "Then the model runs all seven again, from the top, for the word after that. One pass per word."
-->

---
class: glass-deck
layout: center
---

# In goes a word, out comes a guess

<div class="mt-6 glass-flow gap-4">
  <span class="glass-chip cyan" style="font-size:1rem">Explain</span>
  <div class="neon-line violet" style="width:120px"><span class="pulse"></span></div>
  <div class="glass-card" style="padding:.7rem 1rem">the entire network</div>
  <div class="neon-line pink" style="width:120px"><span class="pulse"></span></div>
  <span v-click class="glass-chip" style="font-size:1rem;color:#FBBF24;border-color:#FBBF24">a probability for every word</span>
</div>

<div v-click class="mt-6 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5rem">quantum</span><div style="width:150px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:41%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.41</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5rem">the</span><div style="width:150px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:12%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.12</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5rem">how</span><div style="width:150px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:7%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.07</span></div>
</div>

<div v-click class="mt-3 text-center text-sm">the output isn't a word — it's a <b>guess across all 50,000 words</b> <span class="glass-dim">(bars: top 3)</span></div>

<!--
FRAME 8 (base): "Zoom all the way out first. A forward pass takes one word in, and produces… not a word, but a number for every possible next word."
FRAME 9 (v1): "The whole network, however deep, is a function: word in, a probability for every word out."
FRAME 10 (v2): "Here, after seeing 'Explain', the top guesses are 'quantum' at forty-one percent, 'the' at twelve, 'how' at seven."
FRAME 11 (v3): "So the output isn't a single word — it's a guess spread across the entire fifty-thousand-word vocabulary. The model picks from that. Now let's open the box."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.2rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
    <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>The 7 stages</b> — <span class="glass-dim">each one a video you've already watched, now in sequence</span></div></div>
    <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>The loop</b> — <span class="glass-dim">why the whole pass repeats once per word</span></div></div>
    <div v-click class="glass-card pink flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Trace-along</b> — <span class="glass-dim">the full "Explain" → "quantum" chain (unlocked later)</span></div></div>
    <div v-click class="glass-card flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Bonus</b> — <span class="glass-dim">the KV-cache: why each new word is cheaper than the last</span></div></div>
  </div>
  <div v-click class="mt-4 glass-dim text-sm">this is where vectors, matrices, softmax, attention &amp; position all meet</div>
</div>

<!--
FRAME 12 (base): "Here's the plan. First: the seven stages of a forward pass — and each one is a video you've already watched, just slotted into order."
FRAME 13 (v1): "Second: the loop — why this whole pass runs again for every single word the model writes."
FRAME 14 (v2): "Third: the trace-along — we'll push 'Explain' all the way to 'quantum', end to end."
FRAME 15 (v3): "And a bonus after the cheat sheet: the KV-cache, the trick that makes each new word cheaper to generate than the one before."
FRAME 16 (v4): "This is the episode where vectors, matrices, softmax, attention, and positional encoding all finally meet."
-->

---
class: glass-deck
layout: center
---

# The 7 stages — and where the forward pass fits

<div class="mt-3 flex justify-center">
  <div class="flex flex-col gap-1 text-sm" style="min-width:340px">
    <div class="glass-card cyan flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">1</span> token → <b>embedding</b> <span class="glass-dim text-xs">· vectors</span></div>
    <div class="glass-card violet flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">2</span> + <b>positional encoding</b> <span class="glass-dim text-xs">· position</span></div>
    <div class="glass-card pink flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">3</span> <b>attention</b> <span class="glass-dim text-xs">· attention</span></div>
    <div class="glass-card lime flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">4</span> <b>feed-forward</b> <span class="glass-dim text-xs">· matrices</span></div>
    <div class="glass-card flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">5</span> <b>output layer</b> → logits <span class="glass-dim text-xs">· matrices</span></div>
    <div class="glass-card flex items-center gap-2" style="padding:.32rem .8rem"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">6</span> <b>softmax</b> → probabilities <span class="glass-dim text-xs">· softmax</span></div>
    <div class="glass-card flex items-center gap-2" style="padding:.32rem .8rem;border-color:rgba(251,191,36,.5)"><span class="glass-badge" style="width:1.6rem;height:1.6rem;font-size:.72rem">7</span> <b>sample</b> → next word <span class="glass-dim text-xs">· softmax</span></div>
  </div>
</div>

<div v-click class="mt-3 text-center text-sm">stages <span class="neon-pink">3 + 4</span> are one <b>block</b>, repeated <b>~80×</b></div>
<div v-click class="mt-2 text-center"><span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">the forward pass = all 7 stages, run once → one word out</span></div>
<div v-click class="mt-2 text-center glass-dim text-sm">then it loops — all 7 again — for the next word · now let's walk each stage</div>

<!--
FRAME 17 (base): "Here's your whole map — the seven stages of a forward pass, each tagged with the video that taught it. Embedding, position, attention, feed-forward, output, softmax, sample."
FRAME 18 (v1): "Two of them — stages three and four, attention and feed-forward — form one block that's repeated about eighty times over."
FRAME 19 (v2): "And the forward pass itself? Here's the key idea: it's all seven stages, run once, turning one word into the next."
FRAME 20 (v3): "Then it loops — all seven again — for the word after that. Now let's walk each stage and meet the old friends."
-->

---
class: glass-deck
layout: center
---

# Stage 1 — token → embedding

<div class="mt-5 glass-flow gap-4">
  <span class="glass-chip cyan" style="font-size:1rem">Explain</span>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell cyan sm">.3</div><div class="mtx-cell cyan sm">.8</div><div class="mtx-cell cyan sm">.1</div><div class="mtx-cell cyan sm">…</div></div>
</div>

<div v-click class="mt-5 text-center text-sm">look the token up in the embedding table → a <b>learned vector</b> (1,536 numbers in a real model)</div>
<div v-click class="mt-2 text-center glass-dim text-sm">this is the <b>vectors</b> video: a word becomes a point in meaning-space</div>

<!--
FRAME 21 (base): "Stage one. The word 'Explain' is first turned into a vector by a simple table lookup — its embedding."
FRAME 22 (v1): "Out comes a learned vector — here just four numbers, but about fifteen hundred in a real model."
FRAME 23 (v2): "Straight from the vectors video: a word becomes a point in meaning-space. That's the entry door to the whole network."
-->

---
class: glass-deck
layout: center
---

# Stage 2 — add its position

<div class="mt-5 glass-flow gap-3">
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell cyan sm">.3</div><div class="mtx-cell cyan sm">.8</div><div class="mtx-cell cyan sm">.1</div></div>
  <span class="neon-violet text-xl">+</span>
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell violet sm">.0</div><div class="mtx-cell violet sm">.84</div><div class="mtx-cell violet sm">.5</div></div>
  <span class="neon-violet text-xl">=</span>
  <div class="matrix-grid" style="--cols:1"><div v-click="1" class="mtx-cell gold cell-pop sm">.3</div><div v-click="1" class="mtx-cell gold cell-pop sm">1.64</div><div v-click="1" class="mtx-cell gold cell-pop sm">.6</div></div>
</div>

<div v-click="2" class="mt-5 text-center text-sm">add the positional encoding so the model knows <b>"Explain" is word #1</b></div>
<div v-click="3" class="mt-2 text-center glass-dim text-sm">the <b>positional-encoding</b> video — meaning + place, fused into one vector</div>

<!--
FRAME 24 (base): "Stage two: we add the positional encoding — the sine-and-cosine stamp — so the network knows 'Explain' is the first word, not the fifth."
FRAME 25 (v1): "Embedding plus position, added dimension by dimension…"
FRAME 26 (v2): "…gives one combined vector that carries both meaning and place."
FRAME 27 (v3): "That's the positional-encoding video, doing its one job right here at the front of the line."
-->

---
class: glass-deck
layout: center
---

# Stage 3 — attention: look at the neighbors

<div class="mt-4 text-center text-sm">"Explain" asks every word: <b>how relevant are you?</b> <span class="glass-dim">(predict — which 2 will it focus on?)</span></div>

<div v-click="1" class="mt-3 text-center glass-mono text-sm"><b>Q·K scores</b> → <span class="glass-chip lime">quantum 1.8</span> <span class="glass-chip">entanglement 1.1</span> <span class="glass-chip" style="opacity:.6">other 0.0</span></div>

<div v-click="2" class="mt-2 text-center glass-mono text-sm"><b>softmax</b> → <span class="glass-chip lime">.6</span> <span class="glass-chip">.3</span> <span class="glass-chip" style="opacity:.6">.1</span> <span class="glass-dim">weights, sum to 1</span></div>

<div v-click="3" class="mt-3 text-center text-sm">blend the words' <b>values</b> by those weights → a <b>context-aware</b> "Explain"</div>
<div v-click="4" class="mt-2 text-center glass-dim text-sm">the <b>attention</b> video, in one stage — Q·K → softmax → weighted sum of V</div>

<!--
FRAME 28 (base): "Stage three, the centerpiece: attention. Our 'Explain' vector looks at every other word and asks how relevant each one is. Quick — predict which two it will focus on."
FRAME 29 (v1): "First it scores them with query-dot-key — straight from the attention video. 'Quantum' scores one-point-eight, 'entanglement' one-point-one, the rest near zero."
FRAME 30 (v2): "Then softmax turns those scores into weights — point-six, point-three, point-one — and they sum to one. There's your number to check by hand: softmax of one-point-eight, one-point-one, and zero really is sixty, thirty, ten percent."
FRAME 31 (v3): "Now blend the words' value vectors by those weights — mostly 'quantum', some 'entanglement' — and 'Explain' comes out context-aware."
FRAME 32 (v4): "That's the entire attention video, compressed into a single stage: query dot key, softmax, weighted sum of values."
-->

---
class: glass-deck
layout: center
---

# Stage 4 — feed-forward: two big matmuls

<div class="mt-5 glass-flow gap-3 text-sm">
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell sm">·</div><div class="mtx-cell sm">·</div><div class="mtx-cell sm">·</div></div>
  <span class="neon-lime">× W₁</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip lime">bigger</span>
  <span class="neon-lime">× W₂</span><div class="neon-line"><span class="pulse"></span></div>
  <div class="matrix-grid" style="--cols:1"><div v-click="1" class="mtx-cell violet cell-pop sm">·</div><div v-click="1" class="mtx-cell violet cell-pop sm">·</div><div v-click="1" class="mtx-cell violet cell-pop sm">·</div></div>
</div>

<div v-click="2" class="mt-5 text-center text-sm">each token is reshaped by <b>two large weight matrices</b> — the model's biggest, heaviest step</div>
<div v-click="3" class="mt-2 text-center glass-dim text-sm">the <b>matrices</b> video — this is where most of the compute (and the parameters) live</div>

<!--
FRAME 33 (base): "Stage four: the feed-forward network. The context-aware vector gets pushed through two large weight matrices — expanded, then projected back down."
FRAME 34 (v1): "Each token, on its own, reshaped by those matrices…"
FRAME 35 (v2): "…and these are the biggest matrices in the model. This is the matrices video — where most of the parameters, and most of the compute, actually live."
FRAME 36 (v3): "Attention mixes words together; the feed-forward then thinks hard about each one individually."
-->

---
class: glass-deck
layout: center
---

# …and that block repeats

<div class="mt-4 flex justify-center">
  <div class="flex flex-col gap-1.5 items-center text-sm">
    <span class="glass-chip cyan">combined "Explain"</span>
    <span class="glass-dim">↓</span>
    <div class="glass-card pink" style="padding:.4rem .9rem">attention → feed-forward <span class="glass-chip" style="transform:scale(.7)">layer 1</span></div>
    <span v-click="1" class="glass-dim">↓</span>
    <div v-click="1" class="glass-card pink" style="padding:.4rem .9rem">attention → feed-forward <span class="glass-chip" style="transform:scale(.7)">layer 2</span></div>
    <span v-click="1" class="glass-dim">⋮ &nbsp; ×80</span>
    <div v-click="1" class="glass-card pink" style="padding:.4rem .9rem">attention → feed-forward <span class="glass-chip" style="transform:scale(.7)">layer 80</span></div>
  </div>
</div>

<div v-click="2" class="mt-3 text-center text-sm">stages 3 &amp; 4 are <b>one block</b> — and a big model stacks it <b>~80 times</b></div>
<div v-click="3" class="mt-2 text-center glass-dim text-sm">same token, refined a little more at every layer — no shortcuts, no early exit</div>

<!--
FRAME 37 (base): "Now the crucial structural fact. Attention and feed-forward together form one block."
FRAME 38 (v1): "And the model doesn't run that block once — it stacks it. Layer one feeds layer two, feeds layer three…"
FRAME 39 (v2): "…about eighty times over in a large model. Our 'Explain' vector gets refined a little more at every single layer."
FRAME 40 (v3): "No shortcuts, no early exit — the token rides the full stack, top to bottom, every time. By the end, it's a deeply contextual representation."
-->

---
class: glass-deck
layout: center
---

# Stage 5 — output layer → a score per word

<div class="mt-5 glass-flow gap-3">
  <div class="matrix-grid" style="--cols:1"><div class="mtx-cell violet sm">·</div><div class="mtx-cell violet sm">·</div><div class="mtx-cell violet sm">·</div></div>
  <span class="neon-lime">× W<sub>out</sub></span>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="text-center"><span class="glass-stat" style="font-size:1.7rem">50,000</span><div class="glass-dim text-xs">raw scores — one per word</div></div>
</div>

<div v-click class="mt-5 text-center text-sm">one last matrix turns the final vector into a <b>logit for every word</b> in the vocabulary</div>
<div v-click class="mt-2 text-center glass-dim text-sm">these are the <b>logits</b> from the softmax video — raw, unbounded, not yet probabilities</div>
<div v-click class="mt-2 text-center text-sm">one vector in, <b>50,000 scores</b> out — its gut feeling about every next word</div>

<!--
FRAME 41 (base): "Stage five. After eighty layers, the final 'Explain' vector hits one last matrix — the output, or 'unembedding', layer."
FRAME 42 (v1): "It produces a raw score for every word in the vocabulary — fifty thousand numbers."
FRAME 43 (v2): "These are the logits from the softmax video: raw, unbounded, and not yet probabilities."
FRAME 44 (v3): "One vector in, fifty thousand scores out — the model's gut feeling about every possible next word."
-->

---
class: glass-deck
layout: center
---

# Stage 6 — softmax → probabilities

<div class="mt-4 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5.5rem">quantum</span><div style="width:150px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:41%;height:100%;background:#FBBF24;border-radius:5px"></div></div><span style="color:#FBBF24">.41</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5.5rem">mechanics</span><div style="width:150px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:18%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.18</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:5.5rem">the</span><div style="width:150px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:12%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">.12</span></div>
</div>

<div class="text-center glass-dim text-xs">top 3 of 50,000 — the other ~49,997 words share the remaining probability</div>

<div v-click class="mt-4 text-center text-sm">softmax squashes the 50k logits into clean <b>probabilities that sum to 1</b></div>
<div v-click class="mt-2 text-center glass-dim text-sm">the <b>softmax</b> video — and <b>temperature</b> would warp these before we pick</div>

<!--
FRAME 45 (base): "Stage six: softmax. It takes those fifty thousand raw logits and squashes them into clean probabilities that sum to one."
FRAME 46 (v1): "'Quantum' forty-one percent, 'mechanics' eighteen, 'the' twelve, and so on down the list."
FRAME 47 (v2): "That's the softmax video — and if you nudged the temperature, this is exactly where it would sharpen or flatten the distribution before the pick."
-->

---
class: glass-deck
layout: center
---

# Stage 7 — sample the next word

<div class="mt-6 glass-flow gap-4">
  <div class="text-center"><div class="glass-dim text-xs">roll a weighted die</div><span class="glass-chip">quantum .41 · mechanics .18 · …</span></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <span v-click="1" class="glass-chip" style="font-size:1.1rem;color:#FBBF24;border-color:#FBBF24">quantum</span>
</div>

<div v-click="1" class="mt-6 text-center text-sm">pick one word from the distribution → the model's <b>first output token</b></div>
<div v-click="2" class="mt-2 text-center glass-dim text-sm">usually the top word, but not always — that's where the model's "voice" comes from</div>

<!--
FRAME 48 (base): "Stage seven, the finish line: sample. We roll a weighted die over the distribution."
FRAME 49 (v1): "And 'quantum' comes out — the model's first output token after 'Explain'."
FRAME 50 (v2): "Usually it's the top word, but not always — that little bit of randomness is where the model's voice and variety come from. One word in, one word out — a full pass complete."
-->

---
class: glass-deck
layout: center
---

# The loop: do it all again

<div class="mt-5 flex justify-center">
  <div class="flex flex-col gap-1.5 text-sm items-center">
    <div class="glass-flow gap-2"><span class="glass-chip cyan">Explain</span><span class="neon-violet">→ pass →</span><span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">quantum</span></div>
    <span v-click="1" class="glass-dim">↓ append, feed back in</span>
    <div v-click="1" class="glass-flow gap-2"><span class="glass-chip cyan">Explain quantum</span><span class="neon-violet">→ pass →</span><span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">entanglement</span></div>
    <span v-click="2" class="glass-dim">↓ append, feed back in</span>
    <div v-click="2" class="glass-flow gap-2"><span class="glass-chip cyan">Explain quantum entanglement</span><span class="neon-violet">→ pass →</span><span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">is</span></div>
  </div>
</div>

<div v-click="3" class="mt-4 text-center text-sm">every word you read = <b>one entire forward pass</b> · the answer is built one token at a time</div>

<!--
FRAME 51 (base): "Here's the loop that turns one word into a whole answer. We had 'Explain' go in and 'quantum' come out."
FRAME 52 (v1): "Now append 'quantum' to the prompt and run the entire pass again — all eighty layers — and out comes 'entanglement'."
FRAME 53 (v2): "Append that, run it all again, and get 'is'. Again, and again."
FRAME 54 (v3): "Every single word a model writes is one complete forward pass through the whole network. The answer is built one token at a time, left to right."
-->

---
class: glass-deck
layout: center
---

# Myth-bust

<div class="mt-6 text-center">
  <div class="glass-card pink" style="max-width:620px;margin:0 auto"><div class="text-left"><span class="neon-pink font-bold">MYTH:</span> "The model plans out the whole answer, then writes it."</div></div>

  <div v-click class="mt-6 max-w-2xl mx-auto"><div class="glass-card cyan text-left"><span class="neon-cyan font-bold">REALITY:</span> it only ever predicts the <b>next</b> token. It has no idea what it'll say ten words from now.</div></div>

  <div v-click class="mt-5 text-sm">the "plan" is an illusion — coherence emerges from predicting one good next word, <b>over and over</b></div>
</div>

<!--
FRAME 55 (base): "Time to bust the biggest misconception about how this all works. The myth: the model thinks up the whole answer, then types it out."
FRAME 56 (v1): "The reality: it only ever predicts the very next token. When it writes the word 'the', it genuinely does not yet know what comes after it."
FRAME 57 (v2): "The 'plan' you sense in a good answer is an illusion — coherence emerges from predicting one solid next word, over and over, each pass conditioned on everything written so far."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-12">
  <div class="glass-chip violet" style="font-size:1rem">a quick one for the comments 👇</div>
  <div v-click class="mt-6 text-lg max-w-xl mx-auto">A 200-word answer ≈ how many full forward passes? <span class="glass-dim">(take a guess…)</span></div>
  <div v-click class="mt-4 glass-dim text-sm">≈ one per token → a <b>few hundred</b> trips through all the layers, for a single reply. drop your number below.</div>
</div>

<!--
FRAME 58 (base): "Quick one for the comments — and actually guess before the hint."
FRAME 59 (v1): "A two-hundred-word answer takes roughly how many complete forward passes through the network? Take a real guess."
FRAME 60 (v2): "About one per token — so a few hundred trips through all eighty layers, just for one reply. Drop your number, and your jaw, in the comments."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: "Explain" → "quantum"

<div class="mt-3 max-w-2xl mx-auto flex flex-col gap-1.5 text-sm">
  <div v-click="1" class="glass-card cyan flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">1</span><div class="text-left"><b>embed</b> "Explain" → vector <span class="glass-dim">(vectors)</span></div></div>
  <div v-click="2" class="glass-card violet flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">2</span><div class="text-left"><b>+ position</b> → meaning &amp; place in one vector <span class="glass-dim">(positional encoding)</span></div></div>
  <div v-click="3" class="glass-card pink flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">3</span><div class="text-left"><b>attention</b> → blends in the other words <span class="glass-dim">(attention)</span></div></div>
  <div v-click="4" class="glass-card lime flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">4</span><div class="text-left"><b>feed-forward</b> → two big matmuls reshape it <span class="glass-dim">(matrices)</span> <span class="glass-chip" style="transform:scale(.65)">×80</span></div></div>
  <div v-click="5" class="glass-card flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">5</span><div class="text-left"><b>output layer</b> → 50k logits</div></div>
  <div v-click="6" class="glass-card flex items-center gap-2" style="padding:.4rem .85rem;border-color:rgba(251,191,36,.5)"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">6</span><div class="text-left"><b>softmax → sample</b> → <span style="color:#FBBF24">"quantum"</span> <span class="glass-dim">(softmax)</span></div></div>
</div>

<div v-click="7" class="mt-2 text-center glass-dim text-sm">five videos, one unbroken chain — and it runs again for the next word</div>

<!--
FRAME 61 (base): "Let's run the whole thing in one breath — 'Explain' all the way to 'quantum'."
FRAME 62 (v1): "One: embed 'Explain' into a vector — the vectors video."
FRAME 63 (v2): "Two: add its position — meaning and place fused — the positional-encoding video."
FRAME 64 (v3): "Three: attention blends in 'quantum' and 'entanglement' — the attention video."
FRAME 65 (v4): "Four: the feed-forward network reshapes it with two big matrices — the matrices video — and that block runs eighty times."
FRAME 66 (v5): "Five: the output layer fires out fifty thousand logits."
FRAME 67 (v6): "Six: softmax turns them into probabilities, we sample, and 'quantum' comes out — the softmax video."
FRAME 68 (v7): "Five videos, one unbroken chain — and the model immediately runs the whole thing again for the next word. That's a forward pass."
-->

---
class: glass-deck
layout: center
---

# Every matrix it passed through

<div class="mt-4 glass-flow gap-2 text-sm" style="flex-wrap:wrap">
  <span class="glass-chip cyan">W<sub>embed</sub></span>
  <span v-click="1" class="glass-chip pink">W<sub>Q</sub></span><span v-click="1" class="glass-chip pink">W<sub>K</sub></span><span v-click="1" class="glass-chip pink">W<sub>V</sub></span><span v-click="1" class="glass-chip pink">W<sub>O</sub></span>
  <span v-click="2" class="glass-chip lime">W₁</span><span v-click="2" class="glass-chip lime">W₂</span>
  <span v-click="3" class="glass-chip">W<sub>out</sub></span>
</div>

<div v-click="4" class="mt-5 text-center text-sm">that's <b>6 matrices per layer</b> (4 attention + 2 feed-forward) <b>× ~80 layers</b> — plus the embedding &amp; output at the ends · <b>every number learned</b></div>
<div v-click="5" class="mt-2 text-center glass-dim text-sm">the forward pass is just data flowing through a stack of <b>frozen, trained matrices</b></div>

<!--
FRAME 69 (base): "Let's count the matrices our one token actually touched. It starts at the embedding matrix."
FRAME 70 (v1): "Then, in attention, four matrices per layer: W-Q, W-K, W-V, and the output projection W-O."
FRAME 71 (v2): "Then the two feed-forward matrices, W-one and W-two."
FRAME 72 (v3): "And finally the output matrix at the very end."
FRAME 73 (v4): "That's six big matrices in every layer — four for attention, two for the feed-forward — times about eighty layers, plus the embedding and output matrices at the two ends. And every single number in all of them was learned during training."
FRAME 74 (v5): "So a forward pass is really just your data flowing through a giant stack of frozen, trained matrices. No magic — just multiplication, in a very particular order."
-->

---
class: glass-deck
layout: center
---

# Cheat sheet <span class="glass-dim" style="font-size:1rem">— pause &amp; screenshot</span>

<div class="mt-4 glass-flow gap-1" style="flex-wrap:wrap;font-size:.76rem">
  <span class="glass-chip cyan">1 embed</span><div class="neon-line" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip violet">2 +pos</span><div class="neon-line" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip pink">3 attention</span><div class="neon-line" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip lime">4 feed-fwd</span><div class="neon-line violet" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip">5 output</span><div class="neon-line" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip">6 softmax</span><div class="neon-line" style="width:26px"><span class="pulse"></span></div>
  <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">7 sample</span>
</div>
<div class="mt-1 text-center glass-dim text-xs">stages 3 + 4 repeat ~80× · all 7 together = <b>one forward pass</b></div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left">a <b>forward pass</b> = one word in → a probability for every word out</div>
  <div v-click class="glass-card cyan text-left">every stage = a video: vectors · position · attention · matrices · softmax</div>
  <div v-click class="glass-card violet text-left">the model writes <b>one token per pass</b>, then loops</div>
  <div v-click class="glass-card pink text-left"><b>big idea:</b> "thinking" is data flowing through frozen, trained matrices</div>
</div>

<!--
FRAME 75 (base): "Pause and screenshot — the whole model on one screen. The seven stages: embed, add position, attention, feed-forward, output, softmax, sample — with stages three and four repeating about eighty times. All seven together are one forward pass."
FRAME 76 (v1): "A forward pass is one word in, a probability for every word out."
FRAME 77 (v2): "Every stage is a video you've watched: vectors, position, attention, matrices, softmax."
FRAME 78 (v3): "The model writes one token per pass, then loops for the next."
FRAME 79 (v4): "And the big idea to keep: what looks like 'thinking' is data flowing through frozen, trained matrices, in a fixed order."
-->

---
class: glass-deck
layout: center
---

# Bonus: the KV-cache 🔓

<div class="mt-3 text-center glass-dim text-sm">if every word redoes the whole sentence… isn't that wasteful? it would be — so models cheat</div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left">attention needs the <b>Keys</b> and <b>Values</b> of every earlier word — but those <b>don't change</b></div>
  <div v-click class="glass-card cyan text-left"><b>KV-cache:</b> compute each word's K and V <b>once</b>, then store them</div>
  <div v-click class="glass-card pink text-left">each new token only computes <b>its own</b> Q, K, V and reuses the rest → far cheaper</div>
  <div v-click class="glass-card text-left">it's why the <b>first</b> token feels slow, then the rest <b>stream</b> quickly · <span class="glass-dim">same pass, just don't recompute what you know</span></div>
</div>

<!--
FRAME 80 (base): "Bonus round — unlocked. If every new word reruns the entire sentence through eighty layers, that sounds horribly wasteful. It would be — so models cheat, cleverly."
FRAME 81 (v1): "Here's the insight. Attention needs the Keys and Values of every earlier word. But those Keys and Values don't change once a word is written."
FRAME 82 (v2): "So the model computes each word's K and V exactly once, and stores them. That store is called the KV-cache."
FRAME 83 (v3): "Each new token then only computes its own query, key, and value, and reuses everything cached. Far less work per step."
FRAME 84 (v4): "It's exactly why the first token of a reply feels slow — filling the cache — and then the rest stream out fast. Same forward pass; you just never recompute what you already know."
-->

---
class: glass-deck
layout: center
---

# Why this matters

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>One pipeline explains it all.</b> <span class="glass-dim">Embed → position → attention → matrices → softmax → sample.</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>One token at a time.</b> <span class="glass-dim">Every word is a full pass; the answer is built left to right.</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>It's all learned matrices.</b> <span class="glass-dim">No rules, no logic — just trained numbers, multiplied in order.</span></div></div>
</div>

<div v-click class="mt-3 text-center text-sm">vectors · matrices · softmax · attention · position — <b>you've now seen the whole machine</b></div>

<div v-click class="mt-4 text-center"><h1 style="font-size:1.8rem">You can read a <span class="gradient-text">forward pass</span></h1></div>

<div v-click class="mt-3 text-center">
  <span class="glass-chip violet">Next: Scaling Laws</span>
  <div class="glass-dim text-sm mt-2">if this is one brain — why do <b>bigger</b> brains get reliably smarter?</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">Video <b>6 of 7</b> — drop your forward-pass guess in the comments. Next up: Scaling Laws.</div>

<!--
FRAME 85 (base): "Let's lock it in. One: a single pipeline explains the entire model — embed, add position, attention, feed-forward matrices, softmax, sample."
FRAME 86 (v1): "Two: it runs one token at a time. Every word is a full pass, and the answer is built left to right, each step seeing everything before it."
FRAME 87 (v2): "Three: it's all learned matrices. No hand-written rules, no logic branches — just trained numbers, multiplied in a fixed order."
FRAME 88 (v3): "Vectors, matrices, softmax, attention, positional encoding — you have now seen the whole machine, end to end."
FRAME 89 (v4): "You can genuinely read a forward pass."
FRAME 90 (v5): "Which leaves one last question. If this is one brain — why do bigger brains get reliably smarter, and by how much?"
FRAME 91 (v6): "That's the finale: Scaling Laws. This is video six of seven — drop your forward-pass guess in the comments, and I'll see you for the last one."
-->
