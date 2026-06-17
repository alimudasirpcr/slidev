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
  search demo. ~44 frames, ~12 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 12min
---

<div class="text-center mt-8">
  <div style="font-size: 2.2rem; font-weight: 700; font-family: 'JetBrains Mono'">
    <span class="neon-cyan">cat</span>
    <span class="glass-dim mx-3">|</span>
    <span class="neon-violet">feline</span>
  </div>
  <div v-click class="mt-4 glass-dim text-lg">How does an LLM know these two words mean almost the same thing?</div>
  <div v-click class="mt-6 glass-dim text-sm">They share zero letters in common.</div>
  <div v-click class="mt-6 text-lg">
    <span class="neon-cyan">No dictionary. No rules.</span>
    <br>
    <span class="glass-dim mt-2">To an AI, these words are just <b>points floating in a 1,536-dimensional space.</b></span>
  </div>
</div>

<!--
NARRATION FRAME 0 (0:00–0:15 — THE HOOK):
Open with text editor showing "cat" and "feline" side by side.
Script: "How does an LLM instantly know these two words mean almost the same thing, even though they share zero letters in common? It doesn't use a dictionary. To an AI, these words are just points floating in a massive 1,536-dimensional space."
(15 seconds of spoken narration)
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-10">
  <div class="text-lg">
    That magical "understanding" is actually just
    <span v-click class="neon-cyan font-bold">ONE mathematical operation</span>
  </div>
  <div v-click class="mt-8 text-2xl neon-cyan font-bold">The Dot Product</div>
  <div v-click class="mt-4 glass-dim text-sm">
    It measures how similar two vectors are.
    <br>
    And this single operation is why embeddings work.
  </div>
</div>

<!--
NARRATION FRAME 1 (0:15–0:30 — THE REVEAL):
Script: "That magical 'understanding' is actually just ONE mathematical operation: the dot product. It measures how similar two vectors are. And this single operation is why embeddings work."
(15 seconds)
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
      <circle cx="210" cy="110" r="6" fill="#22D3EE" />
      <text x="222" y="104" font-size="16" font-weight="700" fill="#22D3EE">cat</text>
      <!-- feline vector -->
      <line x1="30" y1="250" x2="232" y2="92" stroke="#A3E635" stroke-width="3" />
      <circle cx="232" cy="92" r="6" fill="#A3E635" />
      <text x="244" y="86" font-size="16" font-weight="700" fill="#A3E635">feline</text>
      <!-- small-angle connector between tips -->
      <line x1="210" y1="110" x2="232" y2="92" stroke="#F472B6" stroke-width="1.5" stroke-dasharray="3,3" />
      <text x="95" y="225" font-size="13" fill="#F472B6">small angle</text>
    </svg>
  </div>

  <div class="mt-3 max-w-xl mx-auto flex flex-col gap-2">
    <div v-click class="glass-dim text-sm"><span class="neon-cyan">cat</span> becomes a vector — the cyan arrow</div>
    <div v-click class="glass-dim text-sm"><span class="neon-lime">feline</span> becomes a vector — the lime arrow, pointing almost the same way</div>
    <div v-click class="glass-dim text-sm">the <span style="color:#F472B6">angle</span> between them is tiny</div>
    <div v-click class="text-lg"><b>dot product = <span class="neon-cyan">0.89</span></b> <span class="glass-dim">— almost identical</span></div>
    <div v-click class="glass-dim text-sm">closer angle = <span class="neon-cyan">more similar meaning</span></div>
  </div>
</div>

<!--
NARRATION FRAME 2 (0:30–0:45 — VISUAL AHA MOMENT):
Show two arrows in 2D space, animated to rotate toward each other. Color them: "cat" = cyan vector, "feline" = lime vector. The angle between them shrinks, and the dot product value grows (overlay a number: 0.89).
Script: "See how the angle shrinks? The closer these vectors point in the same direction, the higher their dot product. When vectors are nearly parallel, the dot product is close to 1. When they are orthogonal, it's 0. And when they point in opposite directions, it's negative."
(15 seconds, mostly visual + narration describing what's animating)
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-10">
  <h1 style="font-size: 2.6rem">In the next <span class="gradient-text">12 minutes</span></h1>
  <div class="mt-6 max-w-2xl mx-auto flex flex-col gap-4">
    <div class="glass-card cyan flex items-center gap-3">
      <span class="glass-badge">1</span>
      <div class="text-sm text-left"><b>What is a vector?</b> — <span class="glass-dim">Not an arrow (wrong!), but a list of numbers — a word as coordinates in high-dimensional space</span></div>
    </div>
    <div v-click class="glass-card violet flex items-center gap-3">
      <span class="glass-badge">2</span>
      <div class="text-sm text-left"><b>The dot product formula</b> — <span class="glass-dim">Show it once, animate it, then never again. Focus on intuition: how much two vectors point the same direction</span></div>
    </div>
    <div v-click class="glass-card pink flex items-center gap-3">
      <span class="glass-badge">3</span>
      <div class="text-sm text-left"><b>Why embeddings work</b> — <span class="glass-dim">Words with similar meanings land near each other in learned vector space</span></div>
    </div>
  </div>
</div>

<!--
NARRATION FRAME 3 (0:45–1:00 — THE PROMISE):
Script: "In the next 10 minutes, you'll see why dot products are the heartbeat of every embedding-based search, why distance in vector space equals semantic meaning, and why a model can compare 'cat' to a million other words in milliseconds."
(15 seconds)
This completes the 60-second hook. Frames 0-3 are the hook structure.
-->

---
class: glass-deck
layout: center
---

# What is a vector, really?

<div class="mt-8 flex justify-center">
  <div class="glass-card" style="max-width: 600px">
    <div class="text-sm text-left">
      <b>Not</b> an arrow. <span class="glass-dim">(That's the visualization, not the reality.)</span>
      <br class="mt-3">
      <b>Yes</b> a list of numbers. <span class="glass-dim">Coordinates in space. For "cat", maybe: [0.2, 0.8, -0.3, 0.1, ...1536 numbers total]</span>
    </div>
  </div>
</div>

<div v-click class="mt-8 text-center glass-dim">
  To an LLM, text is numbers. <b>Words become vectors.</b>
  <br>
  <b>Vectors live in space.</b> Like planets in the cosmos.
</div>

<div v-click class="mt-8 max-w-2xl mx-auto">
  <div class="glass-card cyan">
    <div class="text-sm"><b>The space is 1,536 dimensions.</b> <span class="glass-dim">We can't visualize that, so we squash it to 2D for our brains. The math is identical.</span></div>
  </div>
</div>

<!--
NARRATION FRAME 4 (1:00–1:20 — WHAT IS A VECTOR):
Script: "A vector is not an arrow. That's just a visualization. A vector is a list of numbers — coordinates in space. The word 'cat' becomes something like [0.2, 0.8, -0.3, 0.1, ... and 1,532 more numbers]. Each number is one coordinate in a 1,536-dimensional space. We can't visualize 1,536 dimensions (our brains aren't wired for it), so in these animations we're using 2D as a stand-in. The math is identical."
(20 seconds)
Frame 5 would have a v-click reveal.
Frame 6 would have another v-click.
Estimate: ~5-6 frames for this slide.
-->

---
class: glass-deck
layout: center
---

# How do you GET a vector for a word?

<div class="mt-8 text-center">
  <span class="glass-chip cyan">you don't write it by hand</span>
  <span class="glass-chip violet">you don't look it up in a dictionary</span>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="glass-card" style="max-width: 620px">
    <div class="text-sm text-left">
      <b>The model learns vectors during training.</b>
      <br class="mt-2">
      <span class="glass-dim">When a model sees the word "cat" millions of times in context, it adjusts the vector [0.2, 0.8, -0.3, ...] so that words with similar meanings (like "feline", "kitten", "animal") land CLOSE to it in space.</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <b>This is called</b>
  <span class="glass-chip cyan">an embedding</span>
</div>

<div v-click class="mt-6 glass-dim text-sm">
  An embedding = a learned vector representation of a word where <b>distance encodes meaning</b>
</div>

<!--
NARRATION FRAMES 5-7 (~1:20–1:50):
Script: "How does the model GET this vector for the word 'cat'? It doesn't write it by hand. It doesn't look it up in a dictionary. During training, the model learns it. When the model encounters the word 'cat' millions of times in context — in sentences like 'The cat is sleeping' and 'A black cat climbed the tree' — it adjusts the vector [0.2, 0.8, -0.3, ...] so that semantically related words like 'feline', 'kitten', and 'animal' all land CLOSE to it in space. This learned vector is called an EMBEDDING. And the crucial property: distance in this space encodes meaning. Close vectors = similar meanings. Far vectors = different meanings."
(30 seconds, 3 v-clicks)
-->

---
class: glass-deck
layout: center
---

# The Dot Product: The Formula (shown once)

<div class="mt-10 text-center">
  <div style="font-size: 1.6rem; font-family: 'JetBrains Mono'; line-height: 1.8">
    <div v-click>
      <span class="equation-build term1">dot_product(</span><span class="equation-build term2 neon-cyan"><b>a</b></span><span class="equation-build term3">,</span>
    </div>
    <div v-click style="opacity: 0; animation: fade-in 0.4s ease-out 1.6s forwards; display: inline">
      <span class="equation-build term4 neon-lime"><b>b</b></span><span class="equation-build term5">) = sum(a[i] × b[i])</span>
    </div>
  </div>

  <div v-click class="mt-8 glass-dim text-sm">
    In plain English: <b>multiply each pair of coordinates, then add them all up</b>
  </div>

  <div v-click class="mt-6 max-w-2xl mx-auto">
    <div class="glass-card pink">
      <div class="text-sm"><b>Example with 3D vectors:</b><br>
      a = [1, 2, 3]<br>
      b = [2, 0, 1]<br>
      dot = (1×2) + (2×0) + (3×1) = 2 + 0 + 3 = <span class="neon-pink font-bold">5</span></div>
    </div>
  </div>

  <div v-click class="mt-6 glass-dim">
    That's it. That's the formula. Now let's <b>forget the math</b> and focus on what it <b>means</b>.
  </div>
</div>

<!--
NARRATION FRAMES 8-11 (~1:50–2:20):
Script: "Here is the dot product formula, shown once. Multiply each pair of coordinates, then add them all up. In 3D: a = [1, 2, 3], b = [2, 0, 1], so (1×2) + (2×0) + (3×1) = 5. That's the entire formula. Yes, really. Now forget the math and focus on what it means."
(30 seconds, lots of v-clicks for the formula build)
Estimate: ~8-10 frames for this slide (one per term build, plus reveals).
-->

---
class: glass-deck
layout: center
---

# What does the dot product ACTUALLY mean?

<div class="mt-10 text-center">
  <div class="text-lg">
    <b>The dot product measures</b>
    <br class="mt-2">
    <span class="neon-cyan">how much two vectors point in the same direction</span>
  </div>

  <div v-click class="mt-8">
    <table style="margin: 0 auto; border-collapse: collapse; font-size: 1rem;">
      <tbody>
      <tr>
        <td style="padding: 0.5rem 1.5rem; border-bottom: 1px solid rgba(226, 232, 240, .2); text-align: left;">
          <b>Parallel vectors</b> <span class="glass-dim">(pointing the same way)</span>
        </td>
        <td style="padding: 0.5rem 1.5rem; border-bottom: 1px solid rgba(226, 232, 240, .2); text-align: right;">
          <span class="neon-cyan font-bold">Dot product ≈ high (close to 1)</span>
        </td>
      </tr>
      <tr v-click>
        <td style="padding: 0.5rem 1.5rem; border-bottom: 1px solid rgba(226, 232, 240, .2); text-align: left;">
          <b>Orthogonal vectors</b> <span class="glass-dim">(perpendicular, unrelated)</span>
        </td>
        <td style="padding: 0.5rem 1.5rem; border-bottom: 1px solid rgba(226, 232, 240, .2); text-align: right;">
          <span class="neon-lime font-bold">Dot product ≈ 0</span>
        </td>
      </tr>
      <tr v-click>
        <td style="padding: 0.5rem 1.5rem; text-align: left;">
          <b>Opposite vectors</b> <span class="glass-dim">(pointing away)</span>
        </td>
        <td style="padding: 0.5rem 1.5rem; text-align: right;">
          <span class="neon-pink font-bold">Dot product ≈ negative</span>
        </td>
      </tr>
      </tbody>
    </table>
  </div>

  <div v-click class="mt-8 glass-dim text-sm">
    So for embeddings: when you compute dot_product("cat", "feline"), you get <b>0.89</b>.
    <br>
    That 0.89 means: <span class="neon-cyan">"these words are very similar"</span>
  </div>
</div>

<!--
NARRATION FRAMES 12-16 (~2:20–2:50):
Script: "The dot product measures how much two vectors point in the same direction. Parallel vectors (pointing the same way) have a high dot product, close to 1. Orthogonal vectors (perpendicular, completely unrelated) have a dot product of 0. Opposite vectors have a negative dot product. So when you compute the dot product of the embeddings for 'cat' and 'feline', you get 0.89. That number means: 'these two words are very similar'. If you computed dot_product('cat', 'carburetor'), you might get 0.12 — completely unrelated. That's the power of embeddings."
(30 seconds, table rows reveal with v-clicks)
Estimate: ~5 frames.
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
      <text x="130" y="182" font-size="13" fill="#22D3EE" text-anchor="middle">cat</text>
      <circle cx="160" cy="130" r="4" fill="#A3E635" />
      <text x="160" y="118" font-size="13" fill="#A3E635" text-anchor="middle">feline</text>
      <circle cx="150" cy="170" r="3.5" fill="#F472B6" opacity="0.8" />
      <text x="150" y="192" font-size="12" fill="#F472B6" text-anchor="middle">kitten</text>
      <text x="145" y="225" font-size="11" fill="#7C8CA6" text-anchor="middle">animal cluster</text>
      <!-- far-away unrelated word -->
      <circle cx="330" cy="80" r="4" fill="#F87171" />
      <text x="330" y="62" font-size="13" fill="#F87171" text-anchor="middle">carburetor</text>
      <text x="330" y="100" font-size="11" fill="#7C8CA6" text-anchor="middle">unrelated</text>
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
NARRATION FRAMES 17-21 (~2:50–3:20):
Script: "The model learns to arrange words in space so that semantically similar words land close to each other. 'Cat', 'feline', and 'kitten' all cluster together. 'Carburetor' lands far away. When you compute dot products within a cluster, you get high values (0.8+). When you compute dot product between clusters, you get low values (0.1 or below). This is called a 'semantic space'."
(30 seconds, visual diagram with annotations appearing via v-clicks)
Estimate: ~5-6 frames.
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
      <b>Step 1: Input word</b> — <span class="glass-dim">You type or speak "cat"</span>
    </div>
  </div>
  
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge"><ph-arrow-right class="pi" /></span>
    <div class="text-sm text-left">
      <b>Step 2: Lookup in embedding table</b> — <span class="glass-dim">The model has a massive dictionary. It grabs the vector for "cat": [0.2, 0.8, -0.3, ...1536 numbers]</span>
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
    <div class="text-sm"><b>The embedding is learned.</b> <span class="glass-dim">The model discovers during training that placing "cat" and "feline" close together in this vector space helps it predict text better. Every word in the vocabulary gets its own vector, all arranged for maximum usefulness.</span></div>
  </div>
</div>

<!--
NARRATION FRAMES 22-27 (~3:20–3:50):
Script: "Let's trace a single word through the embedding lookup. You type 'cat'. The model has a massive embedding table — think of it as a dictionary. It looks up 'cat' and retrieves the vector [0.2, 0.8, -0.3, ... and 1533 more numbers]. Now 'cat' is a vector. The neural network processes this vector alongside other word vectors, and through attention and matrix multiplications (which we'll cover in later videos), it predicts the next word. The embedding for 'cat' was learned during training so that it lands close to 'feline', 'kitten', and other animal words. This is what makes embeddings so powerful."
(30 seconds, 4-5 v-clicks)
Estimate: ~6 frames.
-->

---
class: glass-deck
layout: center
---

# Real-world demo: Semantic search with dot products

<div class="mt-6 text-center">
  <div class="glass-chip cyan">Query: "feline" · embedding: [0.21, 0.81, -0.28, ...]</div>
</div>

<div class="mt-8 max-w-3xl mx-auto">
  <div class="glass-card text-sm text-left">
    <div class="mb-3"><b>Document</b></div>
    <div>1. "The tabby cat jumped over the fence" <span class="glass-dim text-right float-right">dot_product = <span class="neon-cyan font-bold">0.91</span></span></div>
    <div v-click class="mt-2">2. "Dogs are loyal companions" <span class="glass-dim text-right float-right">dot_product = <span class="neon-lime font-bold">0.24</span></span></div>
    <div v-click class="mt-2">3. "The lion is a feline predator" <span class="glass-dim text-right float-right">dot_product = <span class="neon-cyan font-bold">0.89</span></span></div>
    <div v-click class="mt-2">4. "Cars need motor oil" <span class="glass-dim text-right float-right">dot_product = <span class="neon-pink font-bold">0.11</span></span></div>
    <div v-click class="mt-2">5. "The kitten played with yarn" <span class="glass-dim text-right float-right">dot_product = <span class="neon-cyan font-bold">0.87</span></span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <div class="glass-chip">Top result: doc #3 (0.89) · This is semantic search</div>
</div>

<div v-click class="mt-4 glass-dim text-sm">
  You didn't search for the exact word "feline". The search engine found documents about felines (lion, kitten, tabby) based on <b>mathematical similarity in vector space</b>.
</div>

<!--
NARRATION FRAMES 28-34 (~3:50–4:20):
Script: "Here's a real-world example. You query 'feline'. The search engine converts this to an embedding. Then it computes the dot product between your query embedding and the embedding of every document in a database. Documents with high dot products rise to the top. Document 3, 'The lion is a feline predator', has a dot product of 0.89 — nearly identical to your query. Document 5, 'The kitten played with yarn', scores 0.87. Document 1, 'The tabby cat jumped over the fence', scores 0.91. These are all about felines and cluster together. Document 2 about dogs scores 0.24 — lower, but still somewhat related (both animals). Document 4 about motor oil scores 0.11 — completely unrelated. This is semantic search. You didn't search for the exact word. The engine found documents about the CONCEPT of 'feline' using dot products."
(30 seconds, reveals for each document score)
Estimate: ~7-8 frames.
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
  <div class="neon-cyan font-bold text-lg">You now understand the math behind embeddings.</div>
  <div class="glass-dim mt-2 text-sm">Next: we scale this up. Matrices and matrix multiplication.</div>
</div>

<!--
NARRATION FRAMES 35-40 (~4:20–4:50):
Script: "This matters because embeddings power search everywhere. Google, Bing, every recommendation system, every LLM. Vectors are the language of neural networks. Everything inside a transformer model is a vector. Embeddings are just the entry point. And the dot product is the fundamental operation: measuring similarities, computing attention weights, every matrix multiplication ever. You now understand the mathematics behind embeddings. In the next video, we scale this up to matrices. A single dot product compares two vectors. A matrix multiplication compares vectors at scale. That's where the real power — and the real computation — happens."
(30 seconds)
Estimate: ~6-7 frames.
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
    <span class="glass-chip">Watch the series:</span>
    <span class="glass-chip cyan">V2: Matrices</span>
    <span class="glass-chip violet">V3: Softmax & Temperature</span>
    <span class="glass-chip pink">V4: Attention</span>
  </div>
</div>

<!--
NARRATION FRAME 41 (4:50–5:00 — OUTRO TRAILER):
Script: "You've learned vectors and dot products. This is the foundation of everything that follows. In the next video, we'll scale this up to matrices. You'll see why a 70-billion-parameter model takes ten times longer to run inference than a 7-billion-parameter model. It all comes down to matrix multiplication — the scaled-up version of the dot product. See you in the next one."
(10 seconds)
Frame 41 with final v-click.
-->

