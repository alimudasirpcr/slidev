---
theme: default
title: "Embeddings & Positional Encoding: Making Position Matter"
info: |
  ## Embeddings & Positional Encoding: Making Position Matter
  V5 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook: "dog chased cat" vs "cat chased dog" — same words,
  opposite meaning. The crux: attention is a weighted SUM, so it's order-blind
  (V4 callback) — shuffle the words, same output. Fix: add a positional
  encoding to each embedding. Sinusoidal PE with REAL sin/cos arithmetic:
  PE(1)=[.84,.54,.01,1.0], dog+PE(1) vs dog+PE(3). Why different frequencies
  (the odometer analogy). Myth-bust, cheat sheet, comment, bonus (learned PE +
  RoPE), trace-along. Outro trailers V6 (the full forward pass).
  100 frames = 22 slides + 78 v-clicks. Color: embedding=cyan PE=violet combined=gold.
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
  <div class="glass-card" style="max-width:520px;margin:0 auto">
    <div class="text-left text-lg">"A <span class="neon-cyan font-bold">dog</span> chased a <span class="neon-pink font-bold">cat</span>."</div>
    <div v-click class="text-left text-lg mt-3">"A <span class="neon-pink font-bold">cat</span> chased a <span class="neon-cyan font-bold">dog</span>."</div>
  </div>
  <div v-click class="mt-5 text-lg"><b>identical words</b> — opposite meaning. the only difference is <b>order</b>.</div>
  <div v-click class="mt-3 glass-dim">but a Transformer reads every word <b>at the same time</b>… so how does it know?</div>
  <div v-click class="mt-3 neon-cyan text-lg">the answer: <b class="glass-kinetic">Positional Encoding</b>.</div>
</div>

<!--
FRAME 0 (base): "'A dog chased a cat.' Picture it."
FRAME 1 (v1): "'A cat chased a dog.' Completely different scene — but look at the words: exactly the same five, just rearranged."
FRAME 2 (v2): "The only thing that changed is the order. To a human that's obvious; to a Transformer it's a genuine problem."
FRAME 3 (v3): "Because a Transformer doesn't read left to right — it takes in every word at the same time, in parallel. So how can it possibly tell these two sentences apart?"
FRAME 4 (v4): "The answer is a clever trick called positional encoding — and by the end of this video you'll know exactly how it stamps order onto words that are otherwise processed all at once."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-8">
  <div class="text-lg">A Transformer processes all words <b>in parallel</b> — no built-in sense of first, second, third.</div>
  <div v-click class="mt-6 text-lg">So we <b>add a position signal</b> directly into each word's vector.</div>
  <div v-click class="mt-5"><span class="glass-chip cyan">embedding</span> <span class="neon-violet">+</span> <span class="glass-chip violet">position</span> <span class="neon-cyan">=</span> <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">what the model actually reads</span></div>
</div>

<!--
FRAME 5 (base): "Here's the root of it. A Transformer processes all the words in parallel — there's no conveyor belt, no built-in sense of first, second, third."
FRAME 6 (v1): "So instead of feeding position in through the order, we bake it directly into each word's vector — we add a position signal on top of the meaning."
FRAME 7 (v2): "Embedding, which carries meaning, plus a positional encoding, which carries place, equals the vector the model actually reads. That one addition is the whole idea."
-->

---
class: glass-deck
layout: center
---

# Same word, two positions, two vectors

<div class="mt-3 flex justify-center">
  <svg width="380" height="180" style="filter: drop-shadow(0 0 14px rgba(34,211,238,.15))">
    <line x1="40" y1="150" x2="350" y2="150" stroke="#7C8CA6" stroke-width="1" opacity=".4"/>
    <line x1="40" y1="150" x2="40" y2="20" stroke="#7C8CA6" stroke-width="1" opacity=".4"/>
    <circle cx="120" cy="95" r="6" fill="#22D3EE"/>
    <text x="132" y="92" fill="#22D3EE" font-size="12" font-family="Inter">dog (pos 1)</text>
    <circle v-click="1" cx="250" cy="60" r="6" fill="#A78BFA"/>
    <text v-click="1" x="200" y="48" fill="#A78BFA" font-size="12" font-family="Inter">dog (pos 3)</text>
    <line v-click="1" x1="120" y1="95" x2="250" y2="60" stroke="#7C8CA6" stroke-width="1.5" stroke-dasharray="4,4"/>
  </svg>
</div>

<div v-click="2" class="text-center text-sm">the <b>same</b> word "dog" lands at a <b>different point</b> depending on where it sits</div>
<div v-click="3" class="mt-2 text-center text-sm">close enough to still mean "dog" · shifted enough that attention sees them as <b>distinct</b></div>
<div v-click="4" class="mt-3 text-center glass-dim text-sm">position becomes part of the geometry — let's build exactly how</div>

<!--
FRAME 8 (base): "Here's the picture we're heading toward. This cyan dot is the word 'dog' sitting in position one."
FRAME 9 (v1): "Now here's the same word 'dog' in position three — a different point in the space."
FRAME 10 (v2): "Same word, but a different location depending on where it sits in the sentence."
FRAME 11 (v3): "And the shift is gentle — close enough that it's still clearly 'dog', but different enough that attention treats the two as distinct tokens."
FRAME 12 (v4): "Position becomes part of the geometry itself. Let's build exactly how that shift is computed."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.3rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
    <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>Why attention is order-blind</b> — <span class="glass-dim">it's a weighted sum, and sums don't care about order</span></div></div>
    <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>Sinusoidal encoding</b> — <span class="glass-dim">sine &amp; cosine waves, with real numbers</span></div></div>
    <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">3</span><div class="text-sm text-left"><b>Trace-along</b> — <span class="glass-dim">"dog" gets its position stamped on, step by step</span></div></div>
    <div v-click class="glass-card flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Bonus</b> — <span class="glass-dim">learned vs fixed encodings, and RoPE, after the cheat sheet</span></div></div>
  </div>
  <div v-click class="mt-4 glass-dim text-sm">builds straight on the vectors and attention videos</div>
</div>

<!--
FRAME 13 (base): "Here's the plan. First: why attention is order-blind in the first place — it turns out to be a direct consequence of the weighted sum from the attention video."
FRAME 14 (v1): "Second: the sinusoidal encoding itself — sine and cosine waves — and we'll compute real values, as always."
FRAME 15 (v2): "Third: a trace-along — we'll stamp a position onto the word 'dog', step by step."
FRAME 16 (v3): "And a bonus after the cheat sheet: learned versus fixed encodings, and the modern approach called RoPE that today's models actually use."
FRAME 17 (v4): "This one builds straight on the vectors video and the attention video — so keep those fresh."
-->

---
class: glass-deck
layout: center
---

# First: what an embedding is (a quick recap)

<div class="mt-4 flex justify-center items-center gap-6">
  <div style="position:relative; width:300px; height:170px; border:1px solid rgba(226,232,240,.12); border-radius:12px; background:rgba(148,163,184,.05); flex-shrink:0">
    <div style="position:absolute; left:58px; top:64px; display:flex; align-items:center; gap:4px"><span style="width:9px;height:9px;border-radius:50%;background:#22D3EE;box-shadow:0 0 8px #22D3EE"></span><span style="font-size:.6rem;font-weight:700;color:#22D3EE">dog</span></div>
    <div style="position:absolute; left:96px; top:42px; display:flex; align-items:center; gap:4px"><span style="width:7px;height:7px;border-radius:50%;background:#A3E635"></span><span style="font-size:.55rem;color:#A3E635">puppy</span></div>
    <div style="position:absolute; left:40px; top:98px; display:flex; align-items:center; gap:4px"><span style="width:7px;height:7px;border-radius:50%;background:#A3E635"></span><span style="font-size:.55rem;color:#A3E635">canine</span></div>
    <div style="position:absolute; left:150px; top:38px; display:flex; align-items:center; gap:4px"><span style="width:7px;height:7px;border-radius:50%;background:#A78BFA"></span><span style="font-size:.55rem;color:#A78BFA">cat</span></div>
    <div style="position:absolute; left:206px; top:126px; display:flex; align-items:center; gap:4px"><span style="width:7px;height:7px;border-radius:50%;background:#F472B6"></span><span style="font-size:.55rem;color:#F472B6">carburetor</span></div>
    <span style="position:absolute; left:8px; bottom:5px; font-size:.5rem; color:#7C8CA6">close = similar meaning</span>
  </div>
  <div class="flex flex-col gap-2 text-sm text-left" style="max-width:300px">
    <div class="glass-card cyan">a word → a <b>learned vector</b><br/><span class="glass-mono glass-dim">"dog" = [.2, .9, .5, .1, …]</span></div>
    <div v-click class="glass-card"><b>distance = meaning</b> — similar words land close</div>
    <div v-click class="glass-card">the <b>same</b> vector for "dog", <b>everywhere</b> it appears</div>
  </div>
</div>

<div v-click class="mt-3 text-center text-sm">…and that's the problem — a plain embedding has <b>meaning but no position</b></div>

<!--
FRAME 18 (base): "Quick refresher from the vectors video. An embedding turns a word into a learned vector — just a list of numbers. 'Dog' might be point-two, point-nine, point-five, point-one, and so on."
FRAME 19 (v1): "And the key property: distance equals meaning. 'Dog', 'puppy', and 'canine' sit close together; 'cat' is nearby; 'carburetor' is far away."
FRAME 20 (v2): "It's learned during training, not looked up — and crucially, it's the exact same vector for 'dog' no matter where 'dog' shows up in a sentence."
FRAME 21 (v3): "And that last part is exactly the problem. A plain embedding carries meaning, but it carries no position at all. Every 'dog' looks identical to the model."
-->

---
class: glass-deck
layout: center
---

# The crux: attention is a weighted sum (from the attention video)

<div class="mt-2 text-center text-sm">a word's new vector = <span class="neon-violet">Σ (weight × Value)</span> — a <b>weighted sum</b></div>

<div v-click class="mt-4 text-center">
  <span class="glass-mono" style="font-size:1.1rem"><span class="glass-chip cyan">3</span> + <span class="glass-chip violet">5</span> + <span class="glass-chip pink">2</span></span>
  <span class="glass-dim mx-3">vs</span>
  <span class="glass-mono" style="font-size:1.1rem"><span class="glass-chip pink">2</span> + <span class="glass-chip violet">5</span> + <span class="glass-chip cyan">3</span></span>
  <span class="neon-cyan mx-3" style="font-size:1.1rem">= 10</span>
  <div class="glass-dim text-sm mt-2">a sum doesn't care about order — shuffle the terms, same total</div>
</div>

<div v-click class="mt-3 max-w-2xl mx-auto"><div class="glass-card violet text-sm text-left">so identical words carry the <b>same</b> Q/K/V wherever they sit → attention blends the <b>same</b> ingredients</div></div>

<div v-click class="mt-3 text-center text-sm">
  <span class="glass-chip">dog</span> <span class="glass-chip">chased</span> <span class="glass-chip">cat</span>
  <span class="glass-dim mx-1">&amp;</span>
  <span class="glass-chip">cat</span> <span class="glass-chip">chased</span> <span class="glass-chip">dog</span>
  <span class="neon-pink ml-2">→ same bag → identical output</span>
</div>

<div v-click class="mt-2 text-center neon-pink">attention can't tell them apart — unless we <b>break the symmetry</b></div>

<!--
FRAME 22 (base): "Now the crux — and it comes directly from the attention video. There, a word's new vector was a weighted sum: sigma of weight times Value, added up over all the words."
FRAME 23 (v1): "And here's the mathematical catch: a sum doesn't care about order. Three plus five plus two equals two plus five plus three. Shuffle the terms however you like — same total."
FRAME 24 (v2): "So if 'dog' and 'cat' carry the same Query, Key, and Value no matter where they sit, attention just blends the same ingredients in the same proportions, regardless of arrangement."
FRAME 25 (v3): "Which means 'dog chased cat' and 'cat chased dog' look like the same bag of words, and attention produces an identical output for both."
FRAME 26 (v4): "Attention, on its own, literally cannot tell those two sentences apart. We have to break that symmetry — by making each position different."
-->

---
class: glass-deck
layout: center
---

# Watch the symmetry break

<div class="mt-4 glass-flow gap-6 items-start">
  <div class="glass-card" style="max-width:240px"><div class="text-left text-sm glass-dim">WITHOUT position</div>
    <div class="mt-2 text-sm">"dog chased cat"<br/>"cat chased dog"</div>
    <div v-click="1" class="mt-2 text-center" style="color:#F87171">→ same output ✗</div>
  </div>
  <div class="glass-card cyan" style="max-width:240px"><div class="text-left text-sm glass-dim">WITH position</div>
    <div class="mt-2 text-sm">dog@1 ≠ dog@4<br/>cat@4 ≠ cat@1</div>
    <div v-click="2" class="mt-2 text-center" style="color:#FBBF24">→ different output ✓</div>
  </div>
</div>

<div v-click="3" class="mt-4 text-center text-sm">stamp a <b>position signal</b> on each word and the two sentences become genuinely different inputs</div>
<div v-click="4" class="mt-2 text-center glass-dim text-sm">so the whole job is: design a good "position stamp." what should it look like?</div>

<!--
FRAME 27 (base): "Let's see the fix in miniature. Without position, 'dog chased cat' and 'cat chased dog' are the same set of vectors."
FRAME 28 (v1): "So attention gives them the same output — a failure. The model is blind to which animal did the chasing."
FRAME 29 (v2): "But if we stamp a position onto each word — so 'dog' in slot one is a different vector from 'dog' in slot four — the symmetry breaks, and the two sentences finally look different."
FRAME 30 (v3): "That single stamp turns two identical bags of words into two genuinely different inputs."
FRAME 31 (v4): "So the entire job boils down to one design question: what should that position stamp actually look like? Let's reason it out."
-->

---
class: glass-deck
layout: center
---

# Two tempting shortcuts (that flop)

<div class="mt-6 flex justify-center items-start gap-10">
  <div class="text-center">
    <div class="glass-stat" style="font-size:2.8rem">5000</div>
    <div class="mt-1"><span class="glass-chip" style="transform:scale(.7);opacity:.45">dog</span></div>
    <div class="glass-dim text-xs mt-2">❌ raw position number<br/>drowns out the meaning</div>
  </div>
  <div v-click class="text-center">
    <div class="glass-mono text-xs">tweet&nbsp; |—•———| <span class="neon-pink">.5</span></div>
    <div class="glass-mono text-xs mt-1">essay&nbsp; |———•—| <span class="neon-pink">.5</span></div>
    <div class="glass-dim text-xs mt-2">❌ scale to 0–1<br/>"halfway" moves with length</div>
  </div>
</div>

<div v-click class="mt-6 text-center text-sm">both flop — so what do we actually <b>want</b>?</div>

<!--
FRAME 32 (base): "Before waves, two tempting shortcuts — and exactly why they flop. Shortcut one: just tag each word with its position number — one, two, three. But by word five thousand, that number is so huge it completely drowns out the word's actual meaning."
FRAME 33 (v1): "Shortcut two: fine, squeeze it between zero and one. But then 'halfway through' is a totally different spot in a five-word tweet versus a five-hundred-word essay. The model can't trust it."
FRAME 34 (v2): "Both shortcuts flop. So what do we actually want from a position stamp?"
-->

---
class: glass-deck
layout: center
---

# What we want → a wave

<div class="mt-6 flex justify-center gap-3">
  <span class="glass-chip cyan">bounded · never explodes</span>
  <span class="glass-chip violet">unique per position</span>
  <span class="glass-chip pink">consistent spacing</span>
</div>

<div v-click class="mt-7 text-center text-lg">what wiggles in a <b>bounded, repeating</b> way and never blows up?</div>

<div v-click class="mt-4 text-center">
  <svg width="300" height="56"><path d="M10,28 C 55,2 100,54 145,28 S 235,2 290,28" fill="none" stroke="#A78BFA" stroke-width="2.5"/></svg>
  <div class="neon-violet text-lg mt-1">a wave — <b>sine &amp; cosine</b></div>
</div>

<!--
FRAME 35 (base): "Three things. The stamp must stay bounded, so it never explodes. It must be unique for every position. And the spacing between positions must stay consistent, no matter the length."
FRAME 36 (v1): "So — what kind of thing wiggles in a bounded, repeating way and never blows up?"
FRAME 37 (v2): "A wave. Sine and cosine, specifically — the trick the original Transformer used, and it's beautifully simple once you see it."
-->

---
class: glass-deck
layout: center
---

# Sinusoidal encoding: waves at different speeds

<div class="mt-3 flex justify-center">
  <svg width="380" height="120">
    <line x1="10" y1="60" x2="370" y2="60" stroke="#7C8CA6" stroke-width="1" opacity=".3"/>
    <path d="M10,60 C 70,15 130,105 190,60 S 310,15 370,60" fill="none" stroke="#22D3EE" stroke-width="2.5"/>
    <path v-click="1" d="M10,60 q 12,-34 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0 t 24,0" fill="none" stroke="#A78BFA" stroke-width="2.5"/>
  </svg>
</div>

<div class="text-center text-sm"><span class="neon-cyan">low-frequency</span> wave — changes slowly across positions</div>
<div v-click="1" class="mt-1 text-center text-sm"><span class="neon-violet">high-frequency</span> wave — flips quickly position to position</div>

<div v-click="2" class="mt-3 text-sm text-center">each dimension of the encoding is <b>its own wave</b>, at its own frequency</div>
<div v-click="3" class="mt-2 text-sm text-center">read all the waves <b>at one position</b> → a unique pattern · that pattern is the <b>position stamp</b></div>
<div v-click="4" class="mt-2 text-center glass-dim text-sm">low frequencies pin down <i>roughly where</i>; high frequencies pin down <i>exactly where</i></div>

<!--
FRAME 38 (base): "Here's the design. We use a whole set of waves at different frequencies. This cyan one is low-frequency — it changes slowly as you move across positions."
FRAME 39 (v1): "This violet one is high-frequency — it flips back and forth quickly from one position to the next."
FRAME 40 (v2): "Each dimension of the positional encoding is its own wave, running at its own frequency — from very slow to very fast."
FRAME 41 (v3): "Now read all those waves at a single position — take one vertical slice — and you get a unique pattern of values. That pattern is the position stamp for that spot."
FRAME 42 (v4): "And there's a lovely division of labor: the low-frequency waves tell you roughly where you are, while the high-frequency ones pin down exactly where. Together they locate any position precisely."
-->

---
class: glass-deck
layout: center
---

# The formula — shown once

<div class="mt-6 text-center">
  <div style="font-size:1.15rem; font-family:'JetBrains Mono'">
    PE(<span class="neon-pink">pos</span>, <span class="neon-cyan">2i</span>) = sin(<span class="neon-pink">pos</span> / 10000<sup>2i/d</sup>) &nbsp;·&nbsp; PE(<span class="neon-pink">pos</span>, <span class="neon-cyan">2i+1</span>) = cos(…)
  </div>

  <div v-click class="mt-5 max-w-2xl mx-auto glass-card text-sm text-left" style="display:inline-block">
    <span class="neon-pink">pos</span> = which word (0,1,2,…) &nbsp;·&nbsp; <span class="neon-cyan">i</span> = which dimension &nbsp;·&nbsp; even dims use <b>sin</b>, odd dims use <b>cos</b>
  </div>

  <div v-click class="mt-4 text-sm">the <span class="glass-mono">10000<sup>2i/d</sup></span> term just makes each dimension's wave <b>slower</b> than the last</div>
  <div v-click class="mt-2 glass-dim">don't memorize it — remember: <b>a stack of sine/cosine waves, each slower than the one before</b></div>
</div>

<!--
FRAME 43 (base): "Now the shorthand for the stamp you just designed. Here's the formula — shown once. The positional encoding at position 'pos', for an even dimension, is the sine of pos divided by ten-thousand to a power; for the odd dimension right next to it, it's the cosine of the same thing."
FRAME 44 (v1): "Decode the symbols: 'pos' is which word — zero, one, two; 'i' indexes the dimension; even dimensions use sine, the odd ones use cosine. Sines and cosines, paired up."
FRAME 45 (v2): "That ten-thousand-to-the-power term looks scary, but all it does is make each successive dimension's wave a little slower than the one before — that's how we get the spread of frequencies."
FRAME 46 (v3): "Don't memorize it. Just hold the picture: a stack of sine and cosine waves, each one slower than the last. Now let's compute a real one."
-->

---
class: glass-deck
layout: center
---

# Worked example: PE for position 1

<div class="mt-2 text-center glass-dim text-sm">tiny model, d = 4 → two wave frequencies (fast = 1, slow = 0.01)</div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>dim 0: sin(1 × 1) = sin(1) ≈ <b class="neon-violet">0.84</b></div>
  <div v-click>dim 1: cos(1 × 1) = cos(1) ≈ <b class="neon-violet">0.54</b></div>
  <div v-click>dim 2: sin(1 × 0.01) = sin(0.01) ≈ <b class="neon-violet">0.01</b></div>
  <div v-click>dim 3: cos(1 × 0.01) = cos(0.01) ≈ <b class="neon-violet">1.00</b></div>
</div>

<div v-click class="mt-3 text-center">
  <span class="glass-chip violet" style="font-size:.95rem">PE(pos 1) = [0.84, 0.54, 0.01, 1.00]</span>
  <div class="mt-2 glass-dim text-sm">four numbers — a unique fingerprint for "the second slot," and every position gets its own</div>
</div>

<!--
FRAME 47 (base): "Let's compute a real positional encoding. Take a tiny model with four dimensions — so two frequencies: a fast wave at rate one, and a slow wave at rate one-hundredth. We'll find the stamp for position one."
FRAME 48 (v1): "Dimension zero, the fast sine: sine of one times one — sine of one — is about zero-point-eight-four."
FRAME 49 (v2): "Dimension one, the fast cosine: cosine of one is about zero-point-five-four."
FRAME 50 (v3): "Dimension two, the slow sine: sine of one times one-hundredth — sine of zero-point-zero-one — is about zero-point-zero-one. Barely moved, because this wave is slow."
FRAME 51 (v4): "Dimension three, the slow cosine: cosine of zero-point-zero-one is essentially one."
FRAME 52 (v5): "So the position-one stamp is zero-point-eight-four, zero-point-five-four, zero-point-zero-one, one. Four numbers — a unique fingerprint for the second slot, and every position gets its own."
-->

---
class: glass-deck
layout: center
---

# Add it to the embedding

<div class="mt-4 glass-flow gap-3 items-start">
  <div><div class="mtx-label mb-1">dog embedding</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell cyan sm">.2</div><div class="mtx-cell cyan sm">.9</div><div class="mtx-cell cyan sm">.5</div><div class="mtx-cell cyan sm">.1</div></div></div>
  <span class="neon-cyan text-xl" style="margin-top:1.4rem">+</span>
  <div><div class="mtx-label mb-1">PE(1)</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell violet sm">.84</div><div class="mtx-cell violet sm">.54</div><div class="mtx-cell violet sm">.01</div><div class="mtx-cell violet sm">1.0</div></div></div>
  <span class="neon-violet text-xl" style="margin-top:1.4rem">=</span>
  <div><div class="mtx-label mb-1">dog @ pos 1</div><div class="matrix-grid" style="--cols:1">
    <div v-click="1" class="mtx-cell gold cell-pop sm">1.04</div>
    <div v-click="2" class="mtx-cell gold cell-pop sm">1.44</div>
    <div v-click="3" class="mtx-cell gold cell-pop sm">.51</div>
    <div v-click="4" class="mtx-cell gold cell-pop sm">1.10</div>
  </div></div>
</div>

<div v-click="5" class="mt-4 text-center text-sm">just <b>add the two vectors</b>, position by position — that's the entire operation</div>

<!--
FRAME 53 (base): "Now the magic step, which is almost laughably simple. Take 'dog' 's embedding — point-two, point-nine, point-five, point-one — and the position-one stamp we just computed."
FRAME 54 (v1): "Add them dimension by dimension. Point-two plus point-eight-four is one-point-oh-four."
FRAME 55 (v2): "Point-nine plus point-five-four is one-point-four-four."
FRAME 56 (v3): "Point-five plus point-oh-one is point-five-one."
FRAME 57 (v4): "And point-one plus one is one-point-one-zero."
FRAME 58 (v5): "That's it — you just add the two vectors, position by position. No multiplication, no extra matrix. 'Dog' now carries both its meaning and its place in a single vector."
-->

---
class: glass-deck
layout: center
---

# Same word, different slot → different vector

<div class="mt-4 glass-flow gap-6 items-start">
  <div class="glass-card cyan" style="max-width:250px"><div class="text-left text-sm"><b>dog @ position 1</b><div class="mt-2 glass-mono" style="color:#FBBF24">[1.04, 1.44, .51, 1.10]</div><div class="glass-dim text-xs mt-1">embedding + PE(1)</div></div></div>
  <div v-click="1" class="glass-card violet" style="max-width:250px"><div class="text-left text-sm"><b>dog @ position 3</b><div class="mt-2 glass-mono" style="color:#FBBF24">[0.34, -0.09, .53, 1.10]</div><div class="glass-dim text-xs mt-1">embedding + PE(3), PE(3)=[.14,−.99,.03,1.0]</div></div></div>
</div>

<div v-click="2" class="mt-4 text-center text-sm">same "dog" embedding · <b>different PE added</b> · two distinct vectors</div>
<div v-click="3" class="mt-2 text-center text-sm">now attention's Q/K/V differ by position → "dog chased cat" ≠ "cat chased dog" ✓</div>
<div v-click="4" class="mt-2 text-center glass-dim text-sm">the order problem from the hook — <b>solved</b>, with one addition</div>

<!--
FRAME 59 (base): "Here's the payoff side by side. 'Dog' in position one is one-point-oh-four, one-point-four-four, and so on — the vector we just built."
FRAME 60 (v1): "'Dog' in position three: we compute PE-of-three the very same way — sine of three is about point-one-four, cosine of three about minus point-nine-nine — and add that instead, giving a clearly different vector: point-three-four, minus point-oh-nine, and the rest."
FRAME 61 (v2): "Same underlying 'dog' embedding, but a different positional stamp added, so the two come out as distinct vectors."
FRAME 62 (v3): "And now, because each 'dog' is different, the Query, Key, and Value that attention computes are different too — so 'dog chased cat' and 'cat chased dog' finally produce different results."
FRAME 63 (v4): "The order problem from our hook — solved, with nothing more than a single vector addition."
-->

---
class: glass-deck
layout: center
---

# Why waves? The odometer trick

<div class="mt-3 flex justify-center">
  <div style="display:inline-grid; grid-template-columns:repeat(4,32px); gap:5px; align-items:center">
    <div class="glass-dim" style="grid-column:1 / span 4; text-align:center; font-size:.6rem">slow ←  bit-flip speed  → fast</div>
    <div class="ev-bit z">0</div><div class="ev-bit z">0</div><div class="ev-bit z">0</div><div class="ev-bit o">1</div>
    <div class="ev-bit z">0</div><div class="ev-bit z">0</div><div class="ev-bit o">1</div><div class="ev-bit z">0</div>
    <div class="ev-bit z">0</div><div class="ev-bit z">0</div><div class="ev-bit o">1</div><div class="ev-bit o">1</div>
    <div class="ev-bit z">0</div><div class="ev-bit o">1</div><div class="ev-bit z">0</div><div class="ev-bit z">0</div>
  </div>
</div>
<div class="mt-2 text-center glass-dim text-sm">count in binary — each <b>column</b> flips at its own speed</div>

<div v-click class="mt-3 text-center text-sm"><span class="neon-pink">rightmost</span> column flips every step (fast) · <span class="neon-cyan">leftmost</span> flips rarely (slow)</div>
<div v-click class="mt-2 text-center text-sm">a few columns at different speeds → <b>every number gets a unique pattern</b></div>
<div v-click class="mt-2 text-center text-sm">sine waves are the <b>smooth</b> version — fast + slow waves give every position a unique code</div>
<div v-click class="mt-2 text-center glass-dim text-sm">bonus: the model reads <b>relative</b> distance (3 apart) from simple wave relationships</div>

<!--
FRAME 64 (base): "Why waves at different frequencies, specifically? Think of a car odometer, or counting in binary: zero-zero-zero-one, zero-zero-one-zero, zero-zero-one-one."
FRAME 65 (v1): "The rightmost digit flips on every single step — that's high frequency. The leftmost digit flips only rarely — low frequency."
FRAME 66 (v2): "And that combination is powerful: just a handful of digits, each ticking at a different speed, can count up to enormous numbers, with every number getting a unique pattern."
FRAME 67 (v3): "Sinusoidal positional encoding is just the smooth, continuous version of that odometer. Fast waves and slow waves together hand every position its own unique code."
FRAME 68 (v4): "And there's a bonus the designers were after: because of how sines and cosines relate, the model can recover relative distance — that two words are three apart — from simple relationships between their encodings. Relative position comes for free."
-->

---
class: glass-deck
layout: center
---

# Myth-bust

<div class="mt-5 text-center">
  <span class="glass-chip pink" style="font-size:1rem;text-decoration:line-through;opacity:.6">HELLO, I'm word #5</span>
  <div class="glass-card pink mt-3" style="max-width:600px;margin:0 auto"><div class="text-left"><span class="neon-pink font-bold">MYTH:</span> the model gets handed a tidy position number, like a name tag.</div></div>

  <div v-click class="mt-5 max-w-2xl mx-auto"><div class="glass-card cyan text-left"><span class="neon-cyan font-bold">REALITY:</span> no integer, ever. It gets a smooth pattern of <b>wave values added into</b> the meaning vector.</div></div>

  <div v-click class="mt-4 text-sm">no separate "position slot" — meaning and place share the <b>same numbers</b>, and the model learns to pull them apart</div>
</div>

<!--
FRAME 69 (base): "Let's bust the natural misconception. It's tempting to think the model gets handed the position as a number — a little label reading 'word number five.'"
FRAME 70 (v1): "It doesn't. It never sees an integer at all. It receives a smooth pattern of sine and cosine values, added directly into the meaning vector."
FRAME 71 (v2): "And there's no separate 'position slot' tucked away somewhere — meaning and place are mixed into the very same numbers. The model learns, during training, to pull them back apart. Elegant, and a little mind-bending."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-12">
  <div class="glass-chip violet" style="font-size:1rem">a quick one for the comments 👇</div>
  <div v-click class="mt-6">
    <div class="text-lg max-w-xl mx-auto">Can you think of two sentences with the <b>same words</b> but opposite meanings?</div>
    <div class="mt-3 glass-dim text-sm">"dog chased cat" was mine — drop yours below. Word order is doing more work than you'd think.</div>
  </div>
</div>

<!--
FRAME 72 (base): "Quick one for the comments."
FRAME 73 (v1): "Can you think of two sentences built from the exact same words but with opposite meanings? 'Dog chased cat' versus 'cat chased dog' was mine — drop yours below. Word order does far more work than we usually notice, and these are precisely the cases positional encoding exists for."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: stamping position on "dog"

<div class="text-center"><span class="glass-chip cyan">"A dog chased a cat"</span> · word = <span class="neon-cyan">dog</span>, position <span class="neon-violet">1</span></div>

<div class="mt-3 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click="1" class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-left"><b>embedding lookup</b> → dog = <span class="glass-mono">[.2, .9, .5, .1]</span></div></div>
  <div v-click="2" class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-left"><b>compute PE(1)</b> → <span class="glass-mono">[.84, .54, .01, 1.0]</span> from the waves</div></div>
  <div v-click="3" class="glass-card flex items-center gap-3"><span class="glass-badge">3</span><div class="text-left"><b>add them</b> → <span class="glass-mono" style="color:#FBBF24">[1.04, 1.44, .51, 1.10]</span></div></div>
  <div v-click="4" class="glass-card pink flex items-center gap-3"><span class="glass-badge">4</span><div class="text-left"><b>this</b> is what enters attention — meaning <b>and</b> position together</div></div>
  <div v-click="5" class="glass-card flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-left">done once per word, <b>before</b> the very first attention layer</div></div>
</div>

<div v-click="6" class="mt-2 text-center glass-dim text-sm">embed · encode · add — three moves, and order is now baked in</div>

<!--
FRAME 74 (base): "Let's put all three moves together for one word. We'll trace 'dog' in 'a dog chased a cat,' sitting at position one."
FRAME 75 (v1): "Step one, the embedding lookup from the vectors video: 'dog' becomes point-two, point-nine, point-five, point-one — its meaning vector."
FRAME 76 (v2): "Step two: compute the positional encoding for position one from the waves — point-eight-four, point-five-four, point-oh-one, one."
FRAME 77 (v3): "Step three: add them together, dimension by dimension, to get one-point-oh-four, one-point-four-four, point-five-one, one-point-one-zero."
FRAME 78 (v4): "Step four: that combined vector is what actually flows into the attention layer from the attention video — carrying meaning and position at the same time."
FRAME 79 (v5): "And this happens once for every word, right at the start, before the very first attention layer touches anything."
FRAME 80 (v6): "Embed, encode, add. Three moves, and word order is now baked permanently into the numbers."
-->

---
class: glass-deck
layout: center
---

# Cheat sheet <span class="glass-dim" style="font-size:1rem">— pause &amp; screenshot</span>

<div class="mt-4 glass-flow gap-2" style="flex-wrap:wrap">
  <span class="glass-chip cyan">word</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip cyan">embedding (meaning)</span><div class="neon-line violet"><span class="pulse"></span></div>
  <span class="glass-chip violet">+ PE (position)</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">input to attention</span>
</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left"><b>why needed:</b> attention is a weighted sum → order-blind without a position signal</div>
  <div v-click class="glass-card cyan text-left"><b>the signal:</b> sine/cosine waves at many frequencies → a unique stamp per position</div>
  <div v-click class="glass-card violet text-left"><b>how applied:</b> just <b>add</b> PE to the embedding — meaning + place in one vector</div>
  <div v-click class="glass-card pink text-left"><b>big idea:</b> position becomes part of the geometry the model already understands</div>
</div>

<!--
FRAME 81 (base): "Pause and screenshot — the whole video on one screen. A word becomes an embedding for meaning, then we add a positional encoding for place, and that sum is what enters attention."
FRAME 82 (v1): "Why we need it: attention is a weighted sum, so without a position signal it's completely order-blind."
FRAME 83 (v2): "The signal itself: sine and cosine waves at many frequencies, giving every position a unique stamp."
FRAME 84 (v3): "How it's applied: you simply add the encoding to the embedding — meaning and place fused into one vector."
FRAME 85 (v4): "And the big idea: position becomes part of the same geometry the model already uses for meaning."
-->

---
class: glass-deck
layout: center
---

# Bonus: learned encodings 🔓

<div class="mt-3 text-center glass-dim text-sm">our sine waves are the <b>original</b> (2017) — the field tweaked it twice</div>

<div class="mt-4 flex justify-center items-end gap-3">
  <div class="text-center"><div class="glass-dim text-xs mb-1">pos 0</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell sm violet">·</div><div class="mtx-cell sm violet">·</div></div></div>
  <div class="text-center"><div class="glass-dim text-xs mb-1">pos 1</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell sm violet">·</div><div class="mtx-cell sm violet">·</div></div></div>
  <div class="text-center"><div class="glass-dim text-xs mb-1">pos 2</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell sm violet">·</div><div class="mtx-cell sm violet">·</div></div></div>
  <div class="text-center glass-dim" style="font-size:1.4rem">…</div>
</div>
<div class="mt-2 text-center text-sm"><b>Learned PE:</b> skip the waves — let the model <b>learn</b> a vector per slot (GPT-style)</div>

<div v-click class="mt-4 text-center text-sm">dead simple — but <b>capped at a max length</b>; there's no slot for position 5001</div>
<div v-click class="mt-2 text-center glass-dim text-sm">fixed sine waves share it too: neither <b>generalizes</b> past training lengths</div>

<!--
FRAME 86 (base): "One more thing — what modern models actually use. The sine waves we built are the original, from the 2017 Transformer paper, and the field tweaked it twice. First: learned positional encodings — skip the hand-designed waves and just let the model learn a vector for each slot, the way the original GPT did."
FRAME 87 (v1): "Dead simple — but it locks you to a fixed maximum length. Run past it and there's simply no encoding for position five-thousand-and-one."
FRAME 88 (v2): "And that's a weakness fixed sine waves share too: neither one generalizes gracefully past the lengths it saw in training."
-->

---
class: glass-deck
layout: center
---

# RoPE: rotate, don't add 🔄

<div class="mt-4 flex justify-center">
  <svg width="260" height="128">
    <line x1="70" y1="108" x2="70" y2="20" stroke="#7C8CA6" stroke-width="1" opacity=".25"/>
    <line x1="40" y1="108" x2="210" y2="108" stroke="#7C8CA6" stroke-width="1" opacity=".25"/>
    <line x1="70" y1="108" x2="158" y2="58" stroke="#22D3EE" stroke-width="3"/><text x="160" y="56" fill="#22D3EE" font-size="10" font-family="Inter">pos 1</text>
    <line x1="70" y1="108" x2="128" y2="36" stroke="#A78BFA" stroke-width="3"/><text x="112" y="30" fill="#A78BFA" font-size="10" font-family="Inter">pos 2</text>
    <line x1="70" y1="108" x2="86" y2="30" stroke="#F472B6" stroke-width="3"/><text x="44" y="32" fill="#F472B6" font-size="10" font-family="Inter">pos 3</text>
  </svg>
</div>
<div class="text-center text-sm">don't <i>add</i> a position vector — <b>rotate</b> the word's vector by an angle ∝ its position</div>

<div v-click class="mt-3 text-center text-sm">rotation bakes <b>relative</b> distance right into attention's dot products</div>
<div v-click class="mt-2 text-center text-sm">extends to <b>very long contexts</b> → <b class="neon-cyan">most modern models use it</b> (Llama &amp; friends)</div>
<div v-click class="mt-2 text-center glass-dim text-sm">same goal as our waves — stamp order — just a sharper tool</div>

<!--
FRAME 89 (base): "The second, now-dominant approach: RoPE — rotary positional encoding. The idea is gorgeous: don't ADD a position vector at all. Instead, ROTATE each word's vector by an angle proportional to its position."
FRAME 90 (v1): "Rotating bakes relative distance straight into the dot products attention already computes — two words three apart always sit at the same relative angle, anywhere in the text."
FRAME 91 (v2): "And it extends gracefully to very long contexts, which is why most modern models — Llama and friends — use it."
FRAME 92 (v3): "But notice — the goal never changed from our sine waves: stamp order onto the words. RoPE is just a sharper tool for the same job."
-->

---
class: glass-deck
layout: center
---

# Why this matters

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Attention is order-blind.</b> <span class="glass-dim">A weighted sum can't tell "dog chased cat" from "cat chased dog".</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Positional encoding fixes it.</b> <span class="glass-dim">Sine/cosine waves → a unique stamp per position, added to the embedding.</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Meaning + place, one vector.</b> <span class="glass-dim">Computed once, before layer 1 — then attention does the rest.</span></div></div>
</div>

<div v-click class="mt-3 text-center text-sm">we now have the full <b>input</b>: <span class="neon-cyan">embedding</span> + <span class="neon-violet">position</span> → ready for the stack</div>

<div v-click class="mt-4 text-center"><h1 style="font-size:1.8rem">You just learned <span class="gradient-text">embeddings &amp; positional encoding</span></h1></div>

<div v-click class="mt-3 text-center">
  <span class="glass-chip violet">Next: A Full Forward Pass</span>
  <div class="glass-dim text-sm mt-2">we have every piece — let's push <b>one token through the entire model</b>, end to end</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">Video <b>5 of 7</b> — drop your same-words-opposite-meaning sentence. Next up: A Full Forward Pass.</div>

<!--
FRAME 93 (base): "Let's lock it in. One: attention is order-blind. On its own, a weighted sum can't tell 'dog chased cat' from 'cat chased dog.'"
FRAME 94 (v1): "Two: positional encoding fixes it. Sine and cosine waves at many frequencies give every position a unique stamp, which we add to the embedding."
FRAME 95 (v2): "Three: meaning and place end up in one vector, computed once before the first layer — and from there, attention takes over."
FRAME 96 (v3): "So we now have the complete input to a Transformer: the embedding for meaning plus the encoding for position, ready to enter the stack."
FRAME 97 (v4): "You just learned embeddings and positional encoding."
FRAME 98 (v5): "Which means — and this is exciting — we finally have every single piece. Next up: a full forward pass. We'll take one token and push it through the entire model, end to end, using everything from videos one through five."
FRAME 99 (v6): "This is video five of seven. Drop your own same-words-opposite-meaning sentence in the comments — and I'll see you in the next one — a full forward pass, where it all comes together."
-->
