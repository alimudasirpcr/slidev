---
theme: default
title: "Vectors & Dot Products: The Language LLMs Speak"
info: |
  ## Vectors & Dot Products: The Language LLMs Speak
  V1 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook: "How do 'cat' and 'feline' mean the same to an AI?"
  Shows vectors as high-D points, dot product as similarity measure,
  embeddings as learned vector spaces. Trace-along: "cat" through
  embedding lookup, dot product with other words. Real-world semantic
  search demo, plus analogies, tokenization & contextual embeddings. ~63 frames, ~14 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 14min
---

<div class="text-center mt-8">
  <div style="font-size: 2.2rem; font-weight: 700; font-family: 'JetBrains Mono'">
    <span class="neon-cyan">cat</span>
    <span class="glass-dim mx-3">|</span>
    <span class="neon-violet">feline</span>
  </div>
  <div v-click class="mt-5 text-lg">Yet an AI instantly knows they mean <b>almost the same thing</b>. How?</div>
  <div v-click class="mt-6 neon-cyan text-lg">No dictionary. No thesaurus. No rules.</div>
  <div v-click class="mt-6 glass-dim text-lg">
    To an AI, these words are just <b>points floating in a 1,536-dimensional space.</b>
  </div>
</div>

<!--
NARRATION FRAME 0 (base — paradox first):
"'Cat' and 'feline' share zero letters. Zero — not a single one."
FRAME 1 (v1): "Yet an AI instantly knows they mean almost the same thing. How?"
FRAME 2 (v2): "No dictionary. No thesaurus. No hand-written rules."
FRAME 3 (v3): "To an AI, these words are just points, floating in a massive 1,536-dimensional space."
(~15s — the hook. Lead with the sensory shock, name the tech second.)
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-10">
  <div class="text-lg">
    That magical "understanding" is just
    <span class="neon-cyan font-bold">ONE mathematical operation.</span>
  </div>
  <div v-click class="mt-8">
    <div class="text-2xl neon-cyan font-bold">The Dot Product</div>
    <div class="mt-4 glass-dim text-sm">
      It measures how similar two vectors are —
      <br>
      and it's the single reason embeddings work at all.
    </div>
  </div>
</div>

<!--
NARRATION FRAME 4 (base): "That magical 'understanding'? It comes down to one single mathematical operation."
FRAME 5 (v1): "The dot product. It measures how similar two vectors are — and it's the reason embeddings work at all."
(Collapsed from 4 frames to 2 — the reveal lands without the rhythm stall.)
-->

---
class: glass-deck
layout: center
---

<div class="mt-4 text-center">
  <div style="display: flex; justify-content: center;">
    <svg width="380" height="280" style="filter: drop-shadow(0 0 20px rgba(34, 211, 238, 0.2));">
      <!-- axes -->
      <line x1="30" y1="250" x2="350" y2="250" stroke="#7C8CA6" stroke-width="2" />
      <line x1="30" y1="250" x2="30" y2="20" stroke="#7C8CA6" stroke-width="2" />
      <!-- cat vector -->
      <line x1="30" y1="250" x2="210" y2="110" stroke="#22D3EE" stroke-width="3" />
      <circle cx="210" cy="110" r="5" fill="#22D3EE" />
      <text x="220" y="106" style="font-size:13px; font-weight:700; font-family:Inter" fill="#22D3EE">cat</text>
      <!-- feline vector -->
      <line x1="30" y1="250" x2="232" y2="92" stroke="#A3E635" stroke-width="3" />
      <circle cx="232" cy="92" r="5" fill="#A3E635" />
      <text x="242" y="88" style="font-size:13px; font-weight:700; font-family:Inter" fill="#A3E635">feline</text>
      <!-- small-angle connector between tips -->
      <line x1="210" y1="110" x2="232" y2="92" stroke="#F472B6" stroke-width="1.5" stroke-dasharray="3,3" />
      <text x="95" y="225" style="font-size:11px; font-family:Inter" fill="#F472B6">small angle</text>
    </svg>
  </div>

  <div class="mt-3 max-w-xl mx-auto flex flex-col gap-2">
    <div v-click class="glass-dim text-sm"><span class="neon-cyan">cat</span> becomes a vector — the cyan arrow</div>
    <div v-click class="glass-dim text-sm"><span class="neon-lime">feline</span> becomes a vector — the lime arrow, pointing almost the same way</div>
    <div v-click class="glass-dim text-sm">the <span style="color:#F472B6">angle</span> between them is tiny</div>
    <div v-click class="text-lg"><b>dot product = <span class="neon-cyan">0.89</span></b> <span class="glass-dim">— almost identical</span></div>
    <div v-click class="glass-dim text-sm">closer angle = <span class="neon-cyan">more similar meaning</span> · <span class="glass-dim">gut check: cat · carburetor — 0.9 or 0?</span></div>
  </div>
</div>

<!--
NARRATION FRAME 6 (base): "Let's see it. Here are two axes — a tiny 2D stand-in for that huge space."
FRAME 7 (v1): "The word 'cat' becomes a vector — this cyan arrow pointing out into the space."
FRAME 8 (v2): "The word 'feline' becomes another vector — the lime arrow. Watch how closely they point the same way."
FRAME 9 (v3): "The angle between them is tiny."
FRAME 10 (v4): "And the dot product? 0.89. Almost 1 — almost identical."
FRAME 11 (v5): "The closer the angle, the higher the dot product — closer means more similar in meaning. Quick gut check: what about 'cat' and 'carburetor' — closer to 0.9, or closer to 0?" [PAUSE POINT 1]
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-10">
  <h1 style="font-size: 2.6rem">In the next <span class="gradient-text">14 minutes</span></h1>
  <div class="mt-6 max-w-2xl mx-auto flex flex-col gap-4">
    <div class="glass-card cyan flex items-center gap-3">
      <span class="glass-badge">1</span>
      <div class="text-sm text-left"><b>What is a vector?</b> — <span class="glass-dim">Not an arrow (wrong!), but a list of numbers — a word as coordinates in high-dimensional space</span></div>
    </div>
    <div v-click class="glass-card violet flex items-center gap-3">
      <span class="glass-badge">2</span>
      <div class="text-sm text-left"><b>The dot product formula</b> — <span class="glass-dim">Show it once, then never again. Focus on intuition: how much two vectors point the same direction</span></div>
    </div>
    <div v-click class="glass-card pink flex items-center gap-3">
      <span class="glass-badge">3</span>
      <div class="text-sm text-left"><b>Why embeddings work</b> — <span class="glass-dim">Words with similar meanings land near each other in learned vector space</span></div>
    </div>
  </div>
</div>

<!--
NARRATION FRAME 12 (base): "In the next 14 minutes, here's what you'll understand. First, what a vector really is — not an arrow, but a list of numbers."
FRAME 13 (v1): "Second, the dot product formula — I'll show it once, then we focus on the intuition."
FRAME 14 (v2): "And third, why embeddings work — why words with similar meanings land near each other in space."
(Completes the ~60s hook.)
-->

---
class: glass-deck
layout: center
---

# What is a vector — and where does it come from?

<div class="mt-6 flex justify-center">
  <div class="glass-card" style="max-width: 620px">
    <div class="text-sm text-left">
      <b>Not</b> an arrow. <span class="glass-dim">(That's the picture, not the reality.)</span>
      <br class="mt-3">
      <b>Yes</b> a list of numbers. <span class="glass-dim">For "cat", maybe [0.2, 0.8, -0.3, 0.1, … 1,536 numbers total]</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip cyan">not written by hand</span>
  <span class="glass-chip violet">not looked up in a dictionary</span>
  <div class="mt-3 glass-dim text-sm">the model <b>discovers</b> these numbers during training</div>
  <div class="mt-2 glass-dim text-sm">each number = a score for a hidden concept it invents — <span class="neon-cyan">fluffiness</span> · <span class="neon-lime">machinery</span> · <span class="neon-pink">action</span> …</div>
</div>

<div v-click class="mt-5 max-w-2xl mx-auto">
  <div class="glass-card cyan">
    <div class="text-sm text-left">Seeing "cat" millions of times in context, the model nudges its vector so words like "feline", "kitten", "animal" land <b>close</b> to it. This learned vector is an <b>embedding</b>.</div>
  </div>
</div>

<div v-click class="mt-5 text-center glass-dim text-sm">
  the key property: <b>distance encodes meaning</b> — close = similar, far = different · <span class="glass-dim">(1,536-D, squashed to 2D for our brains — the math is identical)</span>
</div>

<!--
NARRATION FRAME 15 (base): "So what is a vector, really? Not an arrow — that's just the picture. It's a list of numbers. For 'cat', something like 0.2, 0.8, negative 0.3 — running on for 1,536 numbers."
FRAME 16 (v1): "Where do those numbers come from? Nobody programs them by hand, and you can't look them up in a dictionary — the model discovers them during training. And each number is really a score for a hidden concept it invents: one dimension might track something like 'fluffiness', another 'machinery', another 'action'. It carves the meaning of language into 1,536 of these features, all on its own."
FRAME 17 (v2): "Seeing 'cat' millions of times in context, it nudges the vector so similar words land close by. That learned vector has a name: an embedding."
FRAME 18 (v3): "The key property — distance encodes meaning. Close means similar, far means different. The space has 1,536 dimensions; we just squash it to 2D to picture it. The math is identical."
(MERGED: was two slides — "what is a vector" + "how you get one." 7 frames → 4. Kills the "I just told you this" echo.)
-->

---
class: glass-deck
layout: center
---

# The dot product formula (shown once)

<div class="mt-10 text-center">
  <div style="font-size: 1.35rem; font-family: 'JetBrains Mono'; white-space: nowrap;">
    dot(<span class="neon-cyan"><b>a</b></span>, <span class="neon-lime"><b>b</b></span>) = sum(<span class="neon-cyan">a[i]</span> × <span class="neon-lime">b[i]</span>)
  </div>

  <div class="mt-4 glass-dim text-sm">
    In plain English: <b>how much do these two vectors point the same way?</b>
  </div>

  <div v-click class="mt-6 max-w-2xl mx-auto">
    <div class="glass-card pink">
      <div class="text-sm"><b>Quick example (3D):</b><br>
      a = [1, 2, 3] · b = [2, 0, 1]<br>
      dot = (1×2) + (2×0) + (3×1) = 2 + 0 + 3 = <span class="neon-pink font-bold">5</span></div>
      <div class="glass-dim text-xs mt-2">real word vectors use tiny decimals, scaled to length 1 — so a perfect match ≈ <b>1.0</b>, not 5 · integers here just keep the math clean</div>
    </div>
  </div>

  <div v-click class="mt-6 glass-dim">
    That's it. Now <b>forget the math</b> and focus on what it <b>means</b>.
    <div class="mt-3 text-xs glass-dim">▎ pause &amp; predict: same direction → high or low? perpendicular → ?</div>
  </div>
</div>

<!--
NARRATION FRAME 19 (base): "Here's the dot product formula — shown once. Multiply each matching pair of coordinates, then add them all up. In plain English: how much do these two vectors point the same way?"
FRAME 20 (v1): "Quick example in 3D: 1, 2, 3 dotted with 2, 0, 1 is 2 plus 0 plus 3 — that's 5. One thing to notice: real word vectors don't use whole numbers like these. Their coordinates are tiny decimals, and the vectors are scaled to the same length — so a perfect match scores close to 1.0, not 5. My example just uses clean integers to keep the arithmetic simple."
FRAME 21 (v2): "That's the entire formula. Now forget the math — and here's a question to sit with: if two vectors point the exact same way, is the dot product high or low? What if they're perpendicular?" [PAUSE POINT 2]
(Cut from 6 frames to 3 — show it, example it, ditch it.)
-->

---
class: glass-deck
layout: center
---

# What does the dot product ACTUALLY mean?

<div class="mt-6 text-center text-lg">
  It measures <span class="neon-cyan">how much two vectors point in the same direction</span>
</div>

<div class="mt-3 text-center glass-dim text-xs">
  when vectors are normalized to equal length, this is exactly <b>cosine similarity</b> — the angle, nothing else
</div>

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center justify-between">
    <span class="text-sm text-left"><b>Parallel</b> <span class="glass-dim">— pointing the same way</span></span>
    <span class="neon-cyan font-bold text-sm">≈ 1 · max similarity</span>
  </div>
  <div v-click class="glass-card flex items-center justify-between">
    <span class="text-sm text-left"><b>Orthogonal</b> <span class="glass-dim">— perpendicular, unrelated</span></span>
    <span class="neon-lime font-bold text-sm">≈ 0</span>
  </div>
  <div v-click class="glass-card pink flex items-center justify-between">
    <span class="text-sm text-left"><b>Opposite</b> <span class="glass-dim">— pointing away</span></span>
    <span class="neon-pink font-bold text-sm">≈ negative</span>
  </div>
</div>

<div v-click class="mt-6 text-center text-sm">
  <b>dot("cat", "feline") = <span class="neon-cyan">0.89</span></b> <span class="glass-dim">— nearly synonyms</span>
</div>

<div v-click class="mt-2 text-center text-sm">
  <b>dot("cat", "carburetor") = <span class="neon-pink">0.12</span></b> <span class="glass-dim">— basically unrelated</span>
</div>

<!--
NARRATION FRAME 22 (base): "The dot product measures how much two vectors point the same way. Parallel vectors — same direction — score close to 1, maximum similarity. One quick note for the math fans: as long as every word vector is normalized to the same length, the dot product depends only on the angle between them — that's exactly what's called cosine similarity."
FRAME 23 (v1): "Orthogonal vectors — at right angles, completely unrelated — score 0."
FRAME 24 (v2): "And vectors pointing in opposite directions score negative."
FRAME 25 (v3): "So back to our words: 'cat' and 'feline' score 0.89 — nearly synonyms."
FRAME 26 (v4): "But 'cat' versus 'carburetor', a car part? Around 0.12 — basically unrelated."
-->

---
class: glass-deck
layout: center
---

# Why embeddings work: Semantic Space

<div class="mt-6 text-center">
  <div style="display: flex; justify-content: center;">
    <svg width="420" height="300" style="filter: drop-shadow(0 0 20px rgba(167, 139, 250, 0.15));">
      <line x1="40" y1="270" x2="390" y2="270" stroke="#7C8CA6" stroke-width="1" opacity="0.4" />
      <line x1="40" y1="270" x2="40" y2="20" stroke="#7C8CA6" stroke-width="1" opacity="0.4" />
      <!-- animal cluster -->
      <circle cx="140" cy="140" r="5" fill="#22D3EE" opacity="0.3" />
      <circle cx="130" cy="160" r="4" fill="#22D3EE" />
      <text x="130" y="180" style="font-size:12px; font-family:Inter" fill="#22D3EE" text-anchor="middle">cat</text>
      <circle cx="160" cy="130" r="4" fill="#A3E635" />
      <text x="160" y="120" style="font-size:12px; font-family:Inter" fill="#A3E635" text-anchor="middle">feline</text>
      <circle cx="150" cy="170" r="3.5" fill="#F472B6" opacity="0.8" />
      <text x="150" y="190" style="font-size:11px; font-family:Inter" fill="#F472B6" text-anchor="middle">kitten</text>
      <text x="145" y="222" style="font-size:10px; font-family:Inter" fill="#7C8CA6" text-anchor="middle">animal cluster</text>
      <!-- far-away unrelated word -->
      <circle cx="330" cy="80" r="4" fill="#F87171" />
      <text x="330" y="64" style="font-size:12px; font-family:Inter" fill="#F87171" text-anchor="middle">carburetor</text>
      <text x="330" y="100" style="font-size:10px; font-family:Inter" fill="#7C8CA6" text-anchor="middle">unrelated</text>
      <!-- distance lines (static) -->
      <line x1="135" y1="158" x2="158" y2="132" stroke="#A78BFA" stroke-width="2" stroke-dasharray="4,4" />
      <line x1="162" y1="155" x2="326" y2="84" stroke="#F472B6" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6" />
    </svg>
  </div>

  <div class="mt-2 max-w-xl mx-auto flex flex-col gap-2">
    <div v-click class="glass-dim text-sm"><span class="neon-cyan">cat</span>, <span class="neon-lime">feline</span>, <span class="neon-pink">kitten</span> sit in the same neighborhood — they're <b>semantic neighbors</b></div>
    <div v-click class="glass-dim text-sm"><span style="color:#A78BFA">small distance</span> between them = <b>high dot product</b> (0.8+)</div>
    <div v-click class="glass-dim text-sm"><span style="color:#F472B6">large distance</span> to <b>carburetor</b> = <b>low dot product</b> (0.1)</div>
  </div>
</div>

<!--
NARRATION FRAME 27 (base): "This arrangement is called a semantic space. The model places words so similar ones sit close together."
FRAME 28 (v1): "'cat', 'feline', and 'kitten' all land in the same little neighborhood — semantic neighbors."
FRAME 29 (v2): "A small distance between them means a high dot product."
FRAME 30 (v3): "But 'carburetor' sits far away — a large distance, and a low dot product."
-->

---
class: glass-deck
layout: center
---

# Directions carry meaning too

<div class="mt-8 text-center" style="font-size: 1.3rem; font-family: 'JetBrains Mono'">
  <span class="glass-chip cyan">king</span>
  <span class="neon-cyan font-bold mx-1">−</span>
  <span class="glass-chip violet">man</span>
  <span class="neon-cyan font-bold mx-1">+</span>
  <span class="glass-chip violet">woman</span>
  <span v-click><span class="neon-cyan font-bold mx-2">=</span><span class="glass-chip pink">queen</span></span>
</div>

<div v-click class="mt-8 max-w-2xl mx-auto">
  <div class="glass-card cyan text-sm text-left">"− man + woman" isn't a trick — it's a <b>direction</b> in the space, a gender axis the model learned on its own. Walk that direction from any word and you arrive at its counterpart.</div>
</div>

<div v-click class="mt-6 text-center" style="font-family: 'JetBrains Mono'">
  <span class="glass-chip">Paris</span> <span class="neon-cyan">−</span> <span class="glass-chip">France</span> <span class="neon-cyan">+</span> <span class="glass-chip">Japan</span> <span class="neon-cyan">=</span> <span class="glass-chip pink">Tokyo</span>
  <div class="glass-dim text-sm mt-2">a different learned direction — "capital city of"</div>
</div>

<div v-click class="mt-6 text-center glass-dim text-sm">
  meaning isn't only <b>where</b> a word sits — it's also the <b>directions</b> between words
</div>

<!--
NARRATION FRAME 31 (base): "Here's something genuinely wild: you can do arithmetic with meaning itself. Take the vector for 'king', subtract 'man', and add 'woman'."
FRAME 32 (v1): "Where do you land? Almost exactly on 'queen'."
FRAME 33 (v2): "It's not a coincidence. 'Minus man, plus woman' is a direction in the space — a kind of gender axis the model learned on its own. Walk that direction from any word and you move to its counterpart."
FRAME 34 (v3): "And it generalizes. Paris minus France plus Japan lands on Tokyo — a different learned direction, the 'capital city of' direction."
FRAME 35 (v4): "So meaning isn't only where a word sits — it's also the directions between words. And the dot product reads both."
(NEW — vector arithmetic / analogies. Extends 'position = meaning' into 'directions = meaning'.)
-->

---
class: glass-deck
layout: center
---

# First, text becomes tokens

<div class="mt-8 text-center">
  <span class="glass-chip" style="font-size: 1.05rem">"unbelievable cats"</span>
</div>

<div v-click class="mt-8 text-center">
  <div class="glass-dim text-sm mb-2">split into tokens — often <b>sub-word</b> pieces, not whole words</div>
  <span class="glass-chip cyan">un</span>
  <span class="glass-chip cyan">believ</span>
  <span class="glass-chip cyan">able</span>
  <span class="glass-chip violet">cat</span>
  <span class="glass-chip violet">s</span>
</div>

<div v-click class="mt-8 text-center">
  <div class="glass-dim text-sm mb-2">each token maps to an integer <b>ID</b> from a fixed vocabulary</div>
  <span class="glass-chip pink" style="font-family: 'JetBrains Mono'">un → 521</span>
  <span class="glass-chip pink" style="font-family: 'JetBrains Mono'">cat → 2543</span>
  <span class="glass-chip pink" style="font-family: 'JetBrains Mono'">s → 82</span>
</div>

<div v-click class="mt-8 text-center glass-dim text-sm">
  that <b>ID</b> is the row the model looks up in the embedding table — <span class="neon-cyan">ID → vector</span>
</div>

<!--
NARRATION FRAME 36 (base): "Quick but important: a model never sees raw letters, or even whole words. First, your text is broken into tokens."
FRAME 37 (v1): "And tokens are often sub-word pieces. 'Unbelievable' might split into 'un', 'believ', 'able'; 'cats' becomes 'cat' plus 's'. That's how models handle words they've never seen before."
FRAME 38 (v2): "Each token maps to an integer ID — a row number in a fixed vocabulary the model was built with."
FRAME 39 (v3): "And that ID is exactly what gets looked up in the embedding table. ID in, vector out — which is the pipeline we'll trace right now."
(NEW — tokenization. Step 0 of the pipeline, right before the trace-along.)
-->

---
class: glass-deck
layout: center
---

# Trace-Along: "cat" through an embedding lookup

<div class="mt-6 text-center text-lg">
  Follow a single word through the embedding pipeline
</div>

<div class="mt-8 max-w-3xl mx-auto flex flex-col gap-4">
  <div class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge"><ph-arrow-right class="pi" /></span>
    <div class="text-sm text-left">
      <b>Step 1: Input word</b> — <span class="glass-dim">You type "cat" — already a single token</span>
    </div>
  </div>
  
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge"><ph-arrow-right class="pi" /></span>
    <div class="text-sm text-left">
      <b>Step 2: Lookup by token ID</b> — <span class="glass-dim">The model has a massive dictionary. It grabs the row for that token's ID: [0.2, 0.8, -0.3, …1536 numbers]</span>
    </div>
  </div>
  
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge"><ph-arrow-right class="pi" /></span>
    <div class="text-sm text-left">
      <b>Step 3: Now you have a vector</b> — <span class="glass-dim">The word is now a number-list in 1536-D space, ready for the neural network to process</span>
    </div>
  </div>
</div>

<div v-click class="mt-8 max-w-2xl mx-auto">
  <div class="glass-card">
    <div class="text-sm"><b>The embedding is learned.</b> <span class="glass-dim">The model discovers during training that placing "cat" and "feline" close together helps it predict text better. Every word in the vocabulary gets its own vector, all arranged for maximum usefulness.</span> <b class="neon-cyan">Once training ends, the space is frozen</b> <span class="glass-dim">— at run time the model just looks the vector up instantly.</span></div>
  </div>
</div>

<!--
NARRATION FRAME 40 (base): "Let's trace a single word through the pipeline. Step one: you type the word 'cat' — already a single token."
FRAME 41 (v1): "Step two: the model looks that token's ID up in a giant embedding table — think of it as a dictionary — and pulls out its vector, all 1,536 numbers."
FRAME 42 (v2): "Step three: now 'cat' is a vector, ready for the neural network to process."
FRAME 43 (v3): "That embedding was learned during training so 'cat' sits close to 'feline' and 'kitten'. Every word in the vocabulary gets its own vector, all arranged for usefulness. And once training finishes, this whole table is frozen — the dictionary is locked. The model never has to figure out where 'cat' goes again; at run time it just looks up those 1,536 coordinates instantly."
-->

---
class: glass-deck
layout: center
---

# Real-world demo: semantic search with dot products

<div class="mt-4 text-center">
  <div class="glass-chip cyan">Query: "feline"</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">
  turn it into an embedding [0.21, 0.81, -0.28, …] · then take the <b>dot product</b> against every document
</div>

<div class="mt-5 max-w-3xl mx-auto">
  <div class="glass-card text-sm text-left">
    <div class="glass-dim mb-1" style="display:flex; justify-content:space-between;"><span>Document</span><span>dot product</span></div>
    <div v-click style="display:flex; align-items:center; gap:0.75rem; margin-top:0.6rem;"><div style="flex:1;">1. "The tabby cat jumped over the fence"</div><div style="width:110px; height:8px; background:rgba(226,232,240,.12); border-radius:4px;"><div style="width:91%; height:100%; background:#22D3EE; border-radius:4px;"></div></div><div class="neon-cyan font-bold" style="width:2.6rem; text-align:right;">0.91</div></div>
    <div v-click style="display:flex; align-items:center; gap:0.75rem; margin-top:0.6rem;"><div style="flex:1;">2. "Dogs are loyal companions"</div><div style="width:110px; height:8px; background:rgba(226,232,240,.12); border-radius:4px;"><div style="width:24%; height:100%; background:#A3E635; border-radius:4px;"></div></div><div class="neon-lime font-bold" style="width:2.6rem; text-align:right;">0.24</div></div>
    <div v-click style="display:flex; align-items:center; gap:0.75rem; margin-top:0.6rem;"><div style="flex:1;">3. "The lion is a feline predator"</div><div style="width:110px; height:8px; background:rgba(226,232,240,.12); border-radius:4px;"><div style="width:89%; height:100%; background:#22D3EE; border-radius:4px;"></div></div><div class="neon-cyan font-bold" style="width:2.6rem; text-align:right;">0.89</div></div>
    <div v-click style="display:flex; align-items:center; gap:0.75rem; margin-top:0.6rem;"><div style="flex:1;">4. "Cars need motor oil"</div><div style="width:110px; height:8px; background:rgba(226,232,240,.12); border-radius:4px;"><div style="width:11%; height:100%; background:#F472B6; border-radius:4px;"></div></div><div class="neon-pink font-bold" style="width:2.6rem; text-align:right;">0.11</div></div>
    <div v-click><div style="display:flex; align-items:center; gap:0.75rem; margin-top:0.6rem;"><div style="flex:1;">5. "The kitten played with yarn"</div><div style="width:110px; height:8px; background:rgba(226,232,240,.12); border-radius:4px;"><div style="width:87%; height:100%; background:#22D3EE; border-radius:4px;"></div></div><div class="neon-cyan font-bold" style="width:2.6rem; text-align:right;">0.87</div></div><div class="mt-4 text-center glass-dim text-sm">You never typed "lion" or "kitten" — yet the engine found them. <b>That's semantic search.</b><br><span class="glass-dim text-xs">a plain keyword search for "feline" matches none of these — how many would it miss?</span></div></div>
  </div>
</div>

<!--
NARRATION FRAME 44 (base): "Here it is for real: semantic search. You search for the word 'feline'."
FRAME 45 (v1): "We turn your query into an embedding, then take the dot product against every document in the database."
FRAME 46 (v2 — doc 1, bar fills to 91%): "Document one, 'the tabby cat jumped over the fence': 0.91. High."
FRAME 47 (v3 — doc 2): "Document two, 'dogs are loyal companions': 0.24. Both animals, but not that close."
FRAME 48 (v4 — doc 3): "Document three, 'the lion is a feline predator': 0.89. Nearly identical to the query."
FRAME 49 (v5 — doc 4): "Document four, 'cars need motor oil': 0.11. Completely unrelated."
FRAME 50 (v6 — doc 5 + payoff): "Document five, 'the kitten played with yarn': 0.87. You never typed 'lion' or 'kitten' — yet the engine found them. That's semantic search, powered entirely by dot products." [PAUSE POINT 3: which docs would a keyword search miss?]
(Bar charts make the similarity visually obvious — this is the visual climax.)
-->

---
class: glass-deck
layout: center
---

# One word, one vector? Not quite.

<div class="mt-8 text-center">
  <span class="glass-chip cyan" style="font-size: 1.1rem">bank</span>
  <span class="glass-dim mx-2">— same spelling, two very different meanings</span>
</div>

<div class="mt-8 max-w-3xl mx-auto flex flex-col gap-4">
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-waves class="pi" /></span>
    <div class="text-sm text-left">"we fished from the river <b>bank</b>" — <span class="glass-dim">drifts toward water, shore, nature</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-bank class="pi" /></span>
    <div class="text-sm text-left">"I deposited cash at the <b>bank</b>" — <span class="glass-dim">drifts toward money, finance, accounts</span></div>
  </div>
</div>

<div v-click class="mt-8 text-center">
  <span class="glass-chip pink">frozen lookup = a starting point · context adjusts it</span>
  <div class="glass-dim text-sm mt-2">same token · different sentence · different final vector</div>
</div>

<div v-click class="mt-5 text-center glass-dim text-sm">
  how a model folds in the surrounding words is called <span class="neon-cyan">attention</span> — a whole video later in this series
</div>

<!--
NARRATION FRAME 51 (base): "One more refinement — and it's a big one. The word 'bank' has just a single row in that frozen table, but it clearly carries two completely different meanings."
FRAME 52 (v1): "'We fished from the river bank' — here, 'bank' belongs near water, shore, and nature."
FRAME 53 (v2): "'I deposited cash at the bank' — the very same word now belongs near money, finance, and accounts."
FRAME 54 (v3): "So modern models don't stop at the lookup. The frozen table gives a starting vector, and then the model adjusts it based on the surrounding words — same token, different context, a different final vector."
FRAME 55 (v4): "How does a model fold in the context like that? That's called attention — and it's a whole video later in this series."
(NEW — contextual embeddings. Refines 'one frozen vector per word' and tees up the Attention video.)
-->

---
class: glass-deck
layout: center
---

# Why this matters: The foundation

<div class="mt-10 max-w-2xl mx-auto flex flex-col gap-4">
  <div class="glass-card cyan flex items-center gap-3">
    <span class="glass-badge">✓</span>
    <div class="text-sm text-left"><b>Embeddings power search.</b> <span class="glass-dim">Google, Bing, every LLM, every recommendation system uses embeddings under the hood.</span></div>
  </div>
  
  <div v-click class="glass-card violet flex items-center gap-3">
    <span class="glass-badge">✓</span>
    <div class="text-sm text-left"><b>Vectors are the language of neural networks.</b> <span class="glass-dim">Everything inside an LLM is a vector. Embeddings are just the entry point.</span></div>
  </div>
  
  <div v-click class="glass-card pink flex items-center gap-3">
    <span class="glass-badge">✓</span>
    <div class="text-sm text-left"><b>Dot product is the fundamental operation.</b> <span class="glass-dim">Computing similarities. Measuring attention. Every matrix multiplication is built from dot products.</span></div>
  </div>
</div>

<div v-click class="mt-8 text-center">
  <div class="neon-cyan font-bold text-lg">Distance in vector space IS meaning.</div>
  <div class="glass-dim mt-2 text-sm">Closer words = similar meanings. That's the whole idea. Next: matrices.</div>
</div>

<!--
NARRATION FRAME 56 (base): "Why does this matter? Embeddings power search everywhere — Google, Bing, every recommendation system, every LLM."
FRAME 57 (v1): "Vectors are the language of neural networks. Everything inside a Transformer is a vector — embeddings are just the front door."
FRAME 58 (v2): "And the dot product is the fundamental operation — measuring similarity, computing attention, and as you'll see, every matrix multiplication is built from it."
FRAME 59 (v3): "You now get it: distance in vector space IS meaning. Closer words, similar meanings. That's the whole idea."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size: 2.4rem">You just learned <span class="gradient-text">vectors & dot products</span></h1>
  <div class="glass-dim mt-3">The foundation of embeddings, search, and neural networks</div>
  
  <div v-click class="mt-10">
    <div class="glass-chip cyan">Next: Matrices & Matrix Multiplication</div>
    <div class="glass-dim text-sm mt-3">Why a 70B model takes 10× longer than a 7B model</div>
  </div>
  
  <div v-click class="mt-8">
    <div class="glass-dim text-sm mb-3">Video <b>1 of 7</b> — each builds on the last, so watch in order</div>
    <span class="glass-chip cyan">Matrices & Matrix Multiplication</span>
    <span class="glass-chip violet">Softmax & Temperature</span>
    <span class="glass-chip pink">Attention (Q·K·V)</span>
  </div>
</div>

<!--
NARRATION FRAME 60 (base): "You just learned vectors and dot products — the foundation of embeddings, search, and neural networks."
FRAME 61 (v1): "Next up: matrices and matrix multiplication — why a 70-billion-parameter model takes ten times longer than a 7-billion one."
FRAME 62 (v2): "This is video 1 of 7, and each one builds on the last — so watch in order. Video 2 is all matrix multiplication. Follow the series, and I'll see you there."
-->
