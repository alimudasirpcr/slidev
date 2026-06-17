---
theme: default
title: "Attention (Q·K·V): How Words Look at Each Other"
info: |
  ## Attention (Q·K·V): How Words Look at Each Other
  V4 of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook: "bank" means two things — how does the model know?
  Query/Key/Value intuition (the library search), where Q/K/V come from
  (W_Q/W_K/W_V — V2 callback), and the 4-step attention math with REAL
  numbers: Q·K dot products → ÷√d_k → softmax weights (V3 callback) →
  weighted sum of Values → a context-aware vector. Multi-head, myth-bust,
  cheat sheet, comment prompt, bonus (causal masking + attention heatmap),
  trace-along. Outro trailers V5 (Embeddings & Positional Encoding).
  102 frames = 21 slides + 81 v-clicks. Color: Q=cyan K=lime V=pink weights=violet out=gold.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 19min
---

<div class="text-center">
  <div class="glass-card" style="max-width:560px;margin:0 auto">
    <div class="text-left text-lg">"I deposited money in the <span class="neon-cyan font-bold">bank</span>."</div>
    <div v-click class="text-left text-lg mt-3">"I sat on the river <span class="neon-pink font-bold">bank</span>."</div>
  </div>
  <div v-click class="mt-5 text-lg">same five letters — <b>opposite meanings</b>. no dictionary tells the model which.</div>
  <div v-click class="mt-3 glass-dim">so how does it know? it lets <b>"bank" look at its neighbors</b>.</div>
  <div v-click class="mt-3 neon-cyan text-lg">that mechanism is <b class="glass-kinetic">Attention</b>.</div>
</div>

<!--
NARRATION FRAME 0 (base): "'I deposited money in the bank.' A financial institution."
FRAME 1 (v1): "'I sat on the river bank.' The edge of a river. Same five letters, opposite meanings."
FRAME 2 (v2): "No dictionary entry tells the model which one you mean — the word 'bank' is identical in both."
FRAME 3 (v3): "So how does it know? It lets the word 'bank' look at its neighbors — 'money' in one sentence, 'river' in the other — and absorb their meaning."
FRAME 4 (v4): "That looking-at-neighbors mechanism has a name: attention. It's the engine of every modern language model, and today we take it completely apart."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-8">
  <div class="text-lg">Attention lets every word <b>look at every other word</b> and <span class="neon-cyan">absorb context</span>.</div>
  <div v-click class="mt-7 text-lg">The same word "bank" comes out as a <b>different vector</b> depending on its neighbors.</div>
  <div v-click class="mt-5"><span class="glass-chip violet">Query</span> <span class="glass-chip lime">Key</span> <span class="glass-chip pink">Value</span> <span class="glass-dim">— three roles every word plays at once</span></div>
</div>

<!--
FRAME 5 (base): "Here's the one-sentence version. Attention lets every word look at every other word in the sentence and absorb context from them."
FRAME 6 (v1): "So the same word 'bank' comes out as a different vector depending on the words around it — its meaning is computed on the fly, not looked up."
FRAME 7 (v2): "And it does this through three roles every word plays at the same time: Query, Key, and Value. By the end you'll know exactly what each one does."
-->

---
class: glass-deck
layout: center
---

# Watch "bank" change meaning

<div class="mt-2 text-center glass-dim text-sm">sentence 1 · <span class="neon-cyan">bank</span> is doing the looking</div>
<div class="mt-3 flex justify-center items-end gap-4" style="height:96px">
  <div class="flex flex-col items-center justify-end" style="height:84px"><div v-click="1" style="width:26px;height:7px;background:#7C8CA6;opacity:.35;border-radius:3px"></div><span class="glass-chip mt-2">I</span></div>
  <div class="flex flex-col items-center justify-end" style="height:84px"><div v-click="1" style="width:26px;height:30px;background:#A3E635;border-radius:3px;box-shadow:0 0 12px rgba(163,230,53,.6)"></div><span class="glass-chip lime mt-2">deposited</span></div>
  <div class="flex flex-col items-center justify-end" style="height:84px"><div v-click="1" style="width:26px;height:44px;background:#A3E635;border-radius:3px;box-shadow:0 0 16px rgba(163,230,53,.75)"></div><span class="glass-chip lime mt-2">money</span></div>
  <div class="flex flex-col items-center justify-end" style="height:84px"><div v-click="1" style="width:26px;height:7px;background:#7C8CA6;opacity:.35;border-radius:3px"></div><span class="glass-chip mt-2">in</span></div>
  <div class="flex flex-col items-center justify-end" style="height:84px"><div v-click="1" style="width:26px;height:7px;background:#7C8CA6;opacity:.35;border-radius:3px"></div><span class="glass-chip mt-2">the</span></div>
  <div class="flex flex-col items-center justify-end" style="height:84px"><span class="glass-chip cyan" style="border-width:2px">bank</span></div>
</div>
<div v-click="1" class="text-center glass-dim text-xs mt-1">bar height = attention weight</div>

<div v-click="2" class="text-center text-sm">in sentence 1, "bank" looks most at <span class="neon-lime">deposited</span> &amp; <span class="neon-lime">money</span> → it means <b>finance</b></div>

<div v-click="3" class="mt-4 text-center"><span class="glass-chip">"I sat on the river <b class="neon-pink">bank</b>"</span></div>
<div v-click="4" class="mt-2 text-center text-sm">now "bank" looks most at <span class="neon-pink">river</span> &amp; <span class="neon-pink">sat</span> → it means <b>land</b></div>
<div v-click="5" class="mt-3 text-center neon-cyan">same word · different neighbors · different meaning — <b>that's attention</b></div>

<!--
FRAME 8 (base): "Let's see it. Here's sentence one, with 'bank' as the word doing the looking."
FRAME 9 (v1): "Attention draws a connection from 'bank' to every other word, and gives each connection a weight — drawn here as line thickness."
FRAME 10 (v2): "In this sentence, the thick lines go to 'deposited' and 'money'. 'Bank' attends most to those — so its meaning shifts toward finance."
FRAME 11 (v3): "Now sentence two: 'I sat on the river bank.'"
FRAME 12 (v4): "Same word, but now the heavy attention lands on 'river' and 'sat' — so 'bank' shifts toward land and water."
FRAME 13 (v5): "Same word, different neighbors, different meaning. That dynamic re-weighting is the whole idea of attention. Now let's open it up."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.3rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
    <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>Query, Key, Value</b> — <span class="glass-dim">the three roles, with a plain-language analogy</span></div></div>
    <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">2</span><div class="text-sm text-left"><b>The 4-step math</b> — <span class="glass-dim">score → scale → softmax → weighted sum, with real numbers</span></div></div>
    <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">3</span><div class="text-sm text-left"><b>Trace-along</b> — <span class="glass-dim">watch "bank" become a finance vector, step by step</span></div></div>
    <div v-click class="glass-card flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Bonus</b> — <span class="glass-dim">masking the future + the attention heatmap, after the cheat sheet</span></div></div>
  </div>
  <div v-click class="mt-4 glass-dim text-sm">this ties the last three videos together — <b>dot products, matrices, and softmax all show up</b></div>
</div>

<!--
FRAME 14 (base): "Here's the plan. First: Query, Key, and Value — the three roles — with an analogy that makes them obvious."
FRAME 15 (v1): "Second: the four-step attention math — score, scale, softmax, weighted sum — and we'll do it with real numbers, as always."
FRAME 16 (v2): "Third: a trace-along — we'll watch 'bank' literally become a finance-flavored vector, step by step."
FRAME 17 (v3): "And a bonus after the cheat sheet: how models mask the future during generation, plus the attention heatmap that visualizes the whole thing."
FRAME 18 (v4): "Heads up — this video ties the whole series together. Dot products from the vectors video, the weight matrices from the matrices video, and softmax from the softmax video all show up here."
-->

---
class: glass-deck
layout: center
---

# The core idea

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan text-sm text-left">every word builds a <b>new version of itself</b> by mixing in the words it finds relevant</div>
  <div v-click class="glass-card text-sm text-left">"relevant" isn't fixed — it's <b>computed fresh</b> for every word, in every sentence</div>
  <div v-click class="glass-card violet text-sm text-left">some neighbors get a <b>high</b> weight, most get a <b>low</b> one — the weights always sum to 1</div>
</div>

<div v-click class="mt-4 text-center text-sm">so "bank" near "money" ≠ "bank" near "river" — <b>context is baked into the vector</b></div>

<!--
FRAME 19 (base): "The core idea, stated plainly: every word builds a new version of itself by mixing in the words it finds relevant."
FRAME 20 (v1): "And 'relevant' is not hard-coded. It's computed fresh for every word, in every sentence — which is why the same word behaves differently in different contexts."
FRAME 21 (v2): "Each neighbor gets a weight — some high, most low — and, because we'll use softmax, those weights always sum to one. It's a weighted blend."
FRAME 22 (v3): "So 'bank' surrounded by 'money' literally ends up as a different vector than 'bank' surrounded by 'river'. Context gets baked right into the numbers."
-->

---
class: glass-deck
layout: center
---

# Query, Key, Value — a library search

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card violet flex items-center gap-3"><span class="glass-badge">Q</span><div class="text-sm text-left"><b>Query</b> — <span class="glass-dim">a sticky note of what I'm looking for ("I need money-related context")</span></div></div>
  <div v-click class="glass-card lime flex items-center gap-3"><span class="glass-badge">K</span><div class="text-sm text-left"><b>Key</b> — <span class="glass-dim">the label on each book's spine ("this is what I'm about")</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">V</span><div class="text-sm text-left"><b>Value</b> — <span class="glass-dim">the actual contents inside that book</span></div></div>
</div>

<div v-click class="mt-3 text-center text-sm">match your <span class="neon-violet">Query</span> against every <span class="neon-lime">Key</span> → relevance scores</div>
<div v-click class="mt-2 text-center text-sm">then take a <b>weighted blend of the <span class="neon-pink">Values</span></b> — mostly the books that matched</div>

<!--
FRAME 23 (base): "Query, Key, and Value sound abstract, so picture a library search. The Query is a sticky note of what you're looking for — for 'bank', something like 'I need money-related context.'"
FRAME 24 (v1): "The Key is the label on each book's spine — what that book is about. Every other word in the sentence has one."
FRAME 25 (v2): "And the Value is the actual contents inside the book — the information you'd take away if you opened it."
FRAME 26 (v3): "The search works in two moves. First, match your Query against every Key — that gives a relevance score for each word."
FRAME 27 (v4): "Then take a weighted blend of the Values — mostly from the books whose Keys matched your Query best. That blend is the word's new, context-aware vector."
-->

---
class: glass-deck
layout: center
---

# Where do Q, K, V come from? (recall: the matrices video)

<div class="mt-5 text-center text-sm">each word's embedding × three learned weight matrices — the <b>W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub></b> from video 2</div>

<div class="mt-5 glass-flow gap-3">
  <div><div class="mtx-label mb-1">embedding</div><div class="matrix-grid" style="--cols:1"><div class="mtx-cell">.7</div><div class="mtx-cell">.1</div></div></div>
  <div v-click class="text-center"><span class="glass-chip violet">× W<sub>Q</sub></span><div class="mt-1 mtx-label">→ Query</div></div>
  <div v-click class="text-center"><span class="glass-chip lime">× W<sub>K</sub></span><div class="mt-1 mtx-label">→ Key</div></div>
  <div v-click class="text-center"><span class="glass-chip pink">× W<sub>V</sub></span><div class="mt-1 mtx-label">→ Value</div></div>
</div>

<div v-click class="mt-5 text-center text-sm">three matrix multiplications turn <b>one</b> word into its <span class="neon-violet">Q</span>, <span class="neon-lime">K</span>, and <span class="neon-pink">V</span> · those matrices are <b>learned</b></div>

<!--
FRAME 28 (base): "So where do a word's Query, Key, and Value actually come from? This is the payoff to the matrices video. You take the word's embedding vector and multiply it by three separate learned weight matrices — and a weight matrix, remember, is just a learned grid of numbers."
FRAME 29 (v1): "Multiply the embedding by W-Q, and you get its Query vector."
FRAME 30 (v2): "Multiply the same embedding by W-K, and you get its Key."
FRAME 31 (v3): "Multiply by W-V, and you get its Value."
FRAME 32 (v4): "Three matrix multiplications turn one word into its Query, Key, and Value. And remember — those three matrices were learned during training. That's what the model actually learns: how to ask, how to advertise, and what to share."
-->

---
class: glass-deck
layout: center
---

# Step 1: score = Query · Key (recall: dot products)

<div class="mt-3 text-center glass-dim text-sm">"bank" 's Query <span class="neon-violet glass-mono">[2, 0]</span> · every word's Key — a dot product each</div>

<div class="mt-4 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>vs <span class="neon-lime">money</span> [2, 0]: (2×2)+(0×0) = <b class="neon-violet">4</b> &nbsp;<span class="glass-dim">high — aligned</span></div>
  <div v-click>vs <span class="neon-lime">deposited</span> [1, 1]: (2×1)+(0×1) = <b class="neon-violet">2</b></div>
  <div v-click>vs <span class="neon-lime">the</span> [0, 1]: (2×0)+(0×1) = <b class="neon-violet">0</b> &nbsp;<span class="glass-dim">orthogonal — irrelevant</span></div>
</div>

<div v-click class="mt-4 text-center text-sm">raw scores <span class="neon-violet glass-mono">[4, 2, 0]</span> — a high dot product means <b>"this Key answers my Query"</b></div>

<!--
FRAME 33 (base): "Step one: scoring. We take 'bank' 's Query vector — let's say two, zero — and dot it with every word's Key. Straight out of the vectors video: the dot product measures how aligned two vectors are."
FRAME 34 (v1): "Query dot 'money' 's Key, two-zero: two times two plus zero is four. High — they point the same way."
FRAME 35 (v2): "Query dot 'deposited' 's Key, one-one: that's two. Moderate."
FRAME 36 (v3): "Query dot 'the' 's Key, zero-one: zero. Orthogonal — 'the' is irrelevant to this query."
FRAME 37 (v4): "So the raw attention scores are four, two, zero. A high dot product just means 'this word's Key answers my Query.' This is literally the vectors video doing attention's job."
-->

---
class: glass-deck
layout: center
---

# Step 2: scale by √d<sub>k</sub>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card text-sm text-left">divide every score by <b>√d<sub>k</sub></b> — the square root of the Key dimension</div>
  <div v-click class="glass-card cyan text-sm text-left">here d<sub>k</sub> = 2, so √d<sub>k</sub> ≈ <b>1.41</b> → scores <span class="glass-mono">[4, 2, 0]</span> become <span class="glass-mono neon-violet">[2.8, 1.4, 0]</span></div>
  <div v-click class="glass-card text-sm text-left"><b>why?</b> in real models d<sub>k</sub> is 64+. dot products get huge → softmax saturates → one word hogs <i>all</i> the attention</div>
</div>

<div v-click class="mt-4 text-center text-sm">dividing keeps the scores in a sane range so the gradients stay healthy · <span class="glass-dim">a stabilizer, nothing more</span></div>

<!--
FRAME 38 (base): "This next step is quick, but it quietly keeps the whole thing stable. Step two: scale. Before we do anything else, divide every score by the square root of d-k — the dimension of the Key vectors."
FRAME 39 (v1): "Here our Keys are two-dimensional, so d-k is two and the square root is about one-point-four-one. Our scores four, two, zero become two-point-eight, one-point-four, zero."
FRAME 40 (v2): "Why bother? In a real model d-k is sixty-four or more, and the dot products can get enormous. Feed enormous numbers into softmax and it saturates — one word grabs essentially all the attention, and learning stalls."
FRAME 41 (v3): "Dividing by root-d-k keeps the scores in a sane range so the softmax stays smooth and the gradients stay healthy. It's a stabilizer — nothing more, but it matters."
-->

---
class: glass-deck
layout: center
---

# Step 3: softmax → attention weights (recall: softmax)

<div class="mt-3 text-center glass-dim text-sm">scaled scores <span class="neon-violet glass-mono">[2.8, 1.4, 0]</span> → softmax → weights that sum to 1</div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>e<sup>2.8</sup>, e<sup>1.4</sup>, e<sup>0</sup> ≈ <b>16.4, 4.1, 1.0</b> · sum ≈ 21.5</div>
</div>

<div v-click class="mt-3 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4.2rem">money</span><div style="width:160px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:76%;height:100%;background:#A78BFA;border-radius:5px"></div></div><span class="neon-violet">.76</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4.2rem">deposited</span><div style="width:160px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:19%;height:100%;background:#A78BFA;border-radius:5px"></div></div><span class="neon-violet">.19</span></div>
  <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4.2rem">the</span><div style="width:160px;height:10px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:5%;height:100%;background:#A78BFA;border-radius:5px"></div></div><span class="neon-violet">.05</span></div>
</div>

<div v-click class="mt-3 text-center text-sm">these are the <b>attention weights</b> — "bank" will be 76% money, 19% deposited, 5% the</div>

<!--
FRAME 42 (base): "Step three: softmax — and yes, this is exactly the softmax video. We turn those scaled scores into a clean set of weights that sum to one."
FRAME 43 (v1): "Exponentiate: e-to-the-two-point-eight is about sixteen-point-four, e-to-the-one-point-four about four-point-one, e-to-the-zero is one. The sum is about twenty-one-point-five."
FRAME 44 (v2): "Divide through and you get the weights: 'money' point-seven-six, 'deposited' point-one-nine, 'the' point-oh-five."
FRAME 45 (v3): "These are the attention weights. They tell us 'bank' is going to be built from seventy-six percent 'money', nineteen percent 'deposited', and a sliver of 'the'. Softmax turned raw similarity into a recipe."
-->

---
class: glass-deck
layout: center
---

# Step 4: weighted sum of the Values

<div class="mt-3 text-center glass-dim text-sm">blend each word's <span class="neon-pink">Value</span> by its weight → "bank" 's new vector</div>

<div class="mt-3 max-w-xl mx-auto glass-mono text-sm flex flex-col gap-1">
  <div v-click>.76 × <span class="neon-pink">money[1,4]</span> = [.76, 3.04]</div>
  <div v-click>.19 × <span class="neon-pink">deposited[2,3]</span> = [.38, .57]</div>
  <div v-click>.05 × <span class="neon-pink">the[0,0]</span> = [0, 0]</div>
  <div v-click>sum = <b style="color:#FBBF24">[1.14, 3.61]</b> &nbsp;<span class="glass-dim">← "bank", in context</span></div>
</div>

<div v-click class="mt-4 text-center text-sm">"bank" started generic — now it's pulled hard toward <span class="neon-pink">money</span>'s direction (big 2nd number) → <b>finance</b></div>

<!--
FRAME 46 (base): "Step four: the payoff. We take each word's Value vector and blend them, weighted by the attention weights we just computed."
FRAME 47 (v1): "Seventy-six percent of 'money' 's Value, one-four, gives point-seven-six, three-point-oh-four."
FRAME 48 (v2): "Nineteen percent of 'deposited' 's Value, two-three, gives point-three-eight, point-five-seven."
FRAME 49 (v3): "Five percent of 'the' 's Value — which is basically zero — contributes nothing."
FRAME 50 (v4): "Add them up: one-point-one-four, three-point-six-one. That is 'bank' 's brand-new, context-aware vector."
FRAME 51 (v5): "'Bank' walked in as a generic embedding and walked out pulled hard toward 'money' 's direction — that big second number. The model now represents this 'bank' as a finance bank. That's attention, end to end."
-->

---
class: glass-deck
layout: center
---

# The formula — now you've earned it

<div class="mt-7 text-center">
  <div style="font-size:1.3rem; font-family:'JetBrains Mono'">
    Attention(<span class="neon-violet">Q</span>,<span class="neon-lime">K</span>,<span class="neon-pink">V</span>) = <span class="neon-cyan">softmax</span>(<span class="neon-violet">Q</span><span class="neon-lime">Kᵀ</span> / <span class="glass-dim">√d<sub>k</sub></span>) <span class="neon-pink">V</span>
  </div>

  <div v-click class="mt-5 max-w-2xl mx-auto glass-card text-sm text-left" style="display:inline-block">
    <span class="neon-violet">Q</span><span class="neon-lime">Kᵀ</span> = step 1, every Query · every Key &nbsp;·&nbsp; <span class="glass-dim">√d<sub>k</sub></span> = step 2, scale &nbsp;·&nbsp; <span class="neon-cyan">softmax</span> = step 3, weights &nbsp;·&nbsp; <b>× <span class="neon-pink">V</span></b> = step 4, weighted sum
  </div>

  <div v-click class="mt-5 text-sm">one line of math you've now done <b>entirely by hand</b></div>
  <div v-click class="mt-2 glass-dim text-sm">the scary part was always just: <b>score · scale · softmax · blend</b></div>
</div>

<!--
FRAME 52 (base): "Here it is — the famous attention formula, the one at the heart of the Transformer paper. Attention of Q, K, V equals softmax of Q K-transpose over root d-k, times V."
FRAME 53 (v1): "And you've earned every symbol. Q K-transpose is step one — every Query dotted with every Key. Dividing by root d-k is step two, the scale. Softmax is step three, the weights. And multiplying by V is step four, the weighted sum of Values."
FRAME 54 (v2): "That's one line of math you have now done, in full, entirely by hand."
FRAME 55 (v3): "The intimidating formula was always just four friendly steps: score, scale, softmax, blend."
-->

---
class: glass-deck
layout: center
---

# Why it's powerful: meaning is dynamic

<div class="mt-5 glass-flow gap-6 items-start">
  <div class="glass-card cyan" style="max-width:240px"><div class="text-left text-sm"><b>"...money in the bank"</b><div class="mt-2 glass-mono" style="color:#FBBF24">bank → [1.14, 3.61]</div><div class="glass-dim text-xs mt-1">finance direction</div></div></div>
  <div v-click class="glass-card pink" style="max-width:240px"><div class="text-left text-sm"><b>"...river bank"</b><div class="mt-2 glass-mono" style="color:#FBBF24">bank → [3.20, 0.90]</div><div class="glass-dim text-xs mt-1">land/water direction · <i>illustrative</i></div></div></div>
</div>

<div v-click class="mt-5 text-center text-sm">same starting embedding · <b>different neighbors won the attention</b> · different output vector</div>
<div v-click class="mt-2 text-center glass-dim text-sm">no word has a fixed meaning anymore — it's <b>negotiated with its sentence, every time</b></div>

<!--
FRAME 56 (base): "Here's why this is such a big deal. In our sentence, 'bank' came out as one-point-one-four, three-point-six-one — the finance direction."
FRAME 57 (v1): "Run the very same word through 'I sat on the river bank,' and now 'river' wins the attention. The Values blend differently, and 'bank' comes out as something like three-point-two, zero-point-nine — the land-and-water direction."
FRAME 58 (v2): "Same starting embedding, same word — but different neighbors won the attention, so the output vector is different."
FRAME 59 (v3): "Which means no word has a fixed meaning anymore. Its meaning is negotiated with its sentence, every single time. That's what makes Transformers understand language instead of just matching keywords."
-->

---
class: glass-deck
layout: center
---

# Myth-bust

<div class="mt-6 text-center">
  <div class="glass-card pink" style="max-width:640px;margin:0 auto"><div class="text-left"><span class="neon-pink font-bold">MYTH:</span> "Attention means the model <i>focuses</i> and <i>understands</i> like a human."</div></div>

  <div v-click class="mt-6 max-w-2xl mx-auto"><div class="glass-card cyan text-left"><span class="neon-cyan font-bold">REALITY:</span> it's a <b>weighted average</b>. Each word's new vector is a blend of other words' Values, weighted by dot-product similarity.</div></div>

  <div v-click class="mt-5 text-sm">no spotlight, no comprehension — just <b>"which vectors point my way, and how much of each do I mix in?"</b></div>
</div>

<!--
FRAME 60 (base): "Let's bust the big myth. Because it's called 'attention,' people imagine the model consciously focusing, even understanding, the way a person reads."
FRAME 61 (v1): "The reality is humbler and far more elegant. Attention is a weighted average. Each word's new vector is just a blend of the other words' Value vectors, weighted by how well their Keys matched the Query."
FRAME 62 (v2): "There's no spotlight and no comprehension in there — only a very fast question, asked in parallel for every word: 'which vectors point my way, and how much of each should I mix in?' That's it."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-12">
  <div class="glass-chip violet" style="font-size:1rem">a quick one for the comments 👇</div>
  <div v-click class="mt-6">
    <div class="text-lg max-w-xl mx-auto">What's a sentence where one word's meaning <b>completely flips</b> based on context?</div>
    <div class="mt-3 glass-dim text-sm">"bank", "bat", "lead", "left"… drop your favorite ambiguous word below — I'll pin the best ones.</div>
  </div>
</div>

<!--
FRAME 63 (base): "Quick one for the comments before we go further."
FRAME 64 (v1): "What's a sentence where one word's meaning completely flips depending on the words around it? 'Bank', 'bat', 'lead', 'left' — drop your favorite ambiguous word below. I'll pin the best ones, and they're exactly the cases attention was built to handle."
-->

---
class: glass-deck
layout: center
---

# Multi-head attention

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card text-sm text-left">one set of Q/K/V captures <b>one kind</b> of relationship · real models run <b>many in parallel</b> — "heads"</div>
  <div v-click class="glass-card cyan text-sm text-left">each head has its <b>own</b> W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub> → learns a different pattern</div>
</div>

<div v-click class="mt-3 glass-flow gap-3" style="flex-wrap:wrap">
  <span class="glass-chip cyan">head 1: nearby words</span>
  <span class="glass-chip lime">head 2: subject ↔ verb</span>
  <span class="glass-chip pink">head 3: pronoun → who it refers to</span>
</div>

<div v-click class="mt-4 text-center text-sm">run them all at once, <b>concatenate</b> the results, mix with one more matrix (W<sub>O</sub>)</div>
<div v-click class="mt-2 text-center glass-dim text-sm">GPT-style models use <b>dozens</b> of heads per layer · many viewpoints on the same sentence</div>

<!--
FRAME 65 (base): "You now know the full mechanism — here's the one upgrade real models bolt on top. Multi-head attention. A single set of Q, K, V can only capture one kind of relationship at a time. So real models don't run one attention — they run many in parallel, called heads."
FRAME 66 (v1): "Each head gets its own W-Q, W-K, and W-V, so each one learns to look for a different pattern."
FRAME 67 (v2): "One head might track which words sit nearby; another might link subjects to their verbs; another might connect a pronoun like 'it' back to the noun it refers to. Different heads, different jobs."
FRAME 68 (v3): "They all run at the same time, their outputs get concatenated, and one final matrix — W-O, from the matrices video — mixes them back together."
FRAME 69 (v4): "A GPT-style model uses dozens of heads in every layer — dozens of simultaneous viewpoints on the same sentence. That's where a lot of the richness comes from."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: "bank" becomes finance

<div class="text-center text-sm"><span class="glass-chip cyan">"...money in the bank"</span> · query = <span class="neon-cyan">bank</span></div>

<div class="mt-2 max-w-2xl mx-auto flex flex-col gap-1.5 text-sm">
  <div v-click="1" class="glass-card violet flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">1</span><div class="text-left">embedding × W<sub>Q/K/V</sub> → bank's <b>Q</b> <span class="glass-mono">[2,0]</span> + every word's K, V</div></div>
  <div v-click="2" class="glass-card flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">2</span><div class="text-left"><b>score</b> Q·K → <span class="glass-mono neon-violet">money 4 · deposited 2 · the 0</span></div></div>
  <div v-click="3" class="glass-card flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">3</span><div class="text-left"><b>scale</b> ÷√2 → <span class="glass-mono neon-violet">[2.8, 1.4, 0]</span></div></div>
  <div v-click="4" class="glass-card cyan flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">4</span><div class="text-left"><b>softmax</b> → <span class="glass-mono neon-violet">money .76 · deposited .19 · the .05</span></div></div>
  <div v-click="5" class="glass-card pink flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">5</span><div class="text-left"><b>blend Values</b> → <span class="glass-mono" style="color:#FBBF24">bank = [1.14, 3.61]</span></div></div>
  <div v-click="6" class="glass-card flex items-center gap-2" style="padding:.4rem .85rem"><span class="glass-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">✓</span><div class="text-left">"bank" is now a <b>finance</b> vector — runs for <b>every word, every layer</b></div></div>
</div>

<div v-click="7" class="mt-2 text-center glass-dim text-xs">score · scale · softmax · blend — the same four steps, every token</div>

<!--
FRAME 70 (base): "Let's put all four steps together in one trace, for 'bank' in 'money in the bank'."
FRAME 71 (v1): "First, multiply 'bank' 's embedding by W-Q, W-K, W-V to get its Query — two, zero — and do the same for every word to get all the Keys and Values."
FRAME 72 (v2): "Step one, score: Query dotted with each Key gives money four, deposited two, the zero."
FRAME 73 (v3): "Step two, scale: divide by root-two to get two-point-eight, one-point-four, zero."
FRAME 74 (v4): "Step three, softmax: that becomes weights — money point-seven-six, deposited point-one-nine, the point-oh-five."
FRAME 75 (v5): "Step four, blend the Values by those weights, and 'bank' comes out as one-point-one-four, three-point-six-one."
FRAME 76 (v6): "'Bank' is now a finance vector — and crucially, this exact computation runs for every word in the sentence, in every layer, all at once."
FRAME 77 (v7): "Score, scale, softmax, blend — burn those four words in. That's attention, for every token."
-->

---
class: glass-deck
layout: center
---

# Cheat sheet <span class="glass-dim" style="font-size:1rem">— pause &amp; screenshot</span>

<div class="mt-4 glass-flow gap-2" style="flex-wrap:wrap">
  <span class="glass-chip violet">Q·Kᵀ</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip">÷ √d<sub>k</sub></span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip cyan">softmax</span><div class="neon-line"><span class="pulse"></span></div>
  <span class="glass-chip pink">× V</span><div class="neon-line violet"><span class="pulse"></span></div>
  <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">context vector</span>
</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left"><b><span class="neon-violet">Q</span>uery</b> = what I want · <b><span class="neon-lime">K</span>ey</b> = what I offer · <b><span class="neon-pink">V</span>alue</b> = what I give</div>
  <div v-click class="glass-card cyan text-left"><b>score</b> = Q·K dot product · <b>scale</b> = ÷√d<sub>k</sub> · <b>weights</b> = softmax · <b>output</b> = weighted sum of V</div>
  <div v-click class="glass-card violet text-left"><b>multi-head</b> = many attentions in parallel, each its own Q/K/V, concatenated</div>
  <div v-click class="glass-card pink text-left"><b>the big idea:</b> a word's meaning = a weighted blend of its neighbors, computed fresh</div>
</div>

<!--
FRAME 78 (base): "Pause and screenshot — the whole video on one screen. The pipeline: Q dot K-transpose, divide by root d-k, softmax, times V, out comes a context vector."
FRAME 79 (v1): "Query is what I want, Key is what I offer, Value is what I give."
FRAME 80 (v2): "Score is the Q-K dot product; scale is dividing by root d-k; the weights are a softmax; the output is the weighted sum of Values."
FRAME 81 (v3): "Multi-head means many of these running in parallel, each with its own Q, K, and V, then concatenated."
FRAME 82 (v4): "And the one big idea: a word's meaning is a weighted blend of its neighbors, computed fresh every time."
-->

---
class: glass-deck
layout: center
---

# Bonus: masking the future

<div class="mt-3 text-center glass-dim text-sm">🔓 when a model writes, it predicts the next word — so it must <b>not</b> peek ahead</div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div v-click class="glass-card text-sm text-left">at position <b>"the"</b> in "money in the bank", it can attend to <span class="neon-lime">"money", "in", "the"</span> — words already written</div>
  <div v-click class="glass-card text-sm text-left" style="border-color:rgba(248,113,113,.5)">but attending to <span style="color:#F87171">"bank"</span> (the future) would be <b>cheating</b> — that's the very word it's trying to predict</div>
  <div v-click class="glass-card cyan text-sm text-left"><b>causal mask:</b> set future scores to <span class="glass-mono">−∞</span> before softmax → their weights become <b>0</b></div>
  <div v-click class="glass-card text-sm text-left">so each word only ever blends in words to its <b>left</b> · <span class="glass-dim">this is what makes it a left-to-right generator</span></div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">same math as before — just with the upper-right of the score grid blacked out</div>

<!--
FRAME 83 (base): "Bonus round — unlocked. Here's something the basic picture leaves out. When a model is generating text, its whole job is to predict the next word. So it must not be allowed to peek at words it hasn't written yet."
FRAME 84 (v1): "Say it's working at the word 'the' in 'money in the bank.' It's allowed to attend to everything up to and including 'the' — 'money', 'in', 'the' — the words already on the page."
FRAME 85 (v2): "But if it could attend to 'bank' — the word still in the future — it would be cheating, because that's exactly the word it's trying to predict next."
FRAME 86 (v3): "The fix is the causal mask. Before the softmax, you set every future word's score to negative infinity. After softmax, e-to-the-minus-infinity is zero — so those future words get exactly zero attention weight."
FRAME 87 (v4): "The result: every word can only ever blend in words to its left. That single trick is what turns attention into a left-to-right text generator."
FRAME 88 (v5): "And notice — it's the same four-step math we already learned. We just black out the upper-right triangle of the score grid first. Which is a perfect segue to seeing that grid."
-->

---
class: glass-deck
layout: center
---

# Bonus: the attention heatmap

<div class="mt-2 text-center glass-dim text-sm">every word (row) attending to every word (column) · brighter = more attention</div>

<div class="mt-3 flex justify-center">
  <div style="display:inline-grid; grid-template-columns:3.2rem repeat(4,46px); gap:5px; align-items:center">
    <div></div>
    <div class="mtx-label" style="text-align:center">money</div><div class="mtx-label" style="text-align:center">in</div><div class="mtx-label" style="text-align:center">the</div><div class="mtx-label" style="text-align:center">bank</div>
    <div class="mtx-label" style="text-align:right">money</div>
    <div class="mtx-cell sm gold">1.0</div><div class="mtx-cell sm dim">·</div><div class="mtx-cell sm dim">·</div><div class="mtx-cell sm dim">·</div>
    <div class="mtx-label" style="text-align:right">in</div>
    <div class="mtx-cell sm">.4</div><div class="mtx-cell sm gold">.6</div><div class="mtx-cell sm dim">·</div><div class="mtx-cell sm dim">·</div>
    <div class="mtx-label" style="text-align:right">the</div>
    <div class="mtx-cell sm">.3</div><div class="mtx-cell sm">.2</div><div class="mtx-cell sm gold">.5</div><div class="mtx-cell sm dim">·</div>
    <div class="mtx-label" style="text-align:right">bank</div>
    <div class="mtx-cell sm gold">.76</div><div class="mtx-cell sm">.05</div><div class="mtx-cell sm">.04</div><div class="mtx-cell sm">.15</div>
  </div>
</div>

<div v-click class="mt-3 text-center text-sm">every <b>row sums to 1</b> — one word's full attention budget, split across the others</div>
<div v-click class="mt-2 text-center text-sm">the empty <b>upper-right triangle</b> = the causal mask · no word sees its future</div>
<div v-click class="mt-2 text-center text-sm">the <b>"bank"</b> row glows brightest on <b>"money"</b> at <span style="color:#FBBF24">.76</span> — the same weight we computed by hand</div>
<div v-click class="mt-2 text-center glass-dim text-sm">this is the picture researchers actually stare at to debug what a head learned</div>

<!--
FRAME 89 (base): "And here's the picture that ties it all together — the attention heatmap. Every word is a row, attending to every word as a column. The brighter the cell, the more attention."
FRAME 90 (v1): "Look along any row and the weights sum to one — that's a single word's entire attention budget, divided up among the others."
FRAME 91 (v2): "See the empty upper-right triangle? That's the causal mask we just built. Every one of those future cells is zero — no word is allowed to look ahead."
FRAME 92 (v3): "And the bottom row, 'bank,' lights up brightest on 'money' — that's the exact seventy-six percent weight we computed by hand. The other cells just fill out the fuller sentence."
FRAME 93 (v4): "This heatmap is the real tool — it's what researchers actually stare at to figure out what each head in a model has learned to do."
-->

---
class: glass-deck
layout: center
---

# Why this matters

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2">
  <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>Attention = weighted blend by similarity.</b> <span class="glass-dim">Score (Q·K), scale, softmax, sum of Values. Four steps.</span></div></div>
  <div v-click class="glass-card violet flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>It makes meaning dynamic.</b> <span class="glass-dim">A word's vector is negotiated with its sentence — no fixed dictionary.</span></div></div>
  <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">✓</span><div class="text-sm text-left"><b>It's the Transformer's engine.</b> <span class="glass-dim">Multi-head, masked, stacked ~80× — this single block built modern AI.</span></div></div>
</div>

<div v-click class="mt-3 text-center"><span class="glass-mono text-xs" style="background:rgba(167,139,250,.12);border-radius:8px;padding:.4rem .7rem">bank <span style="color:#FBBF24">[1.14, 3.61]</span> → feed-forward → next layer → ×80 → unembedding → <span class="neon-cyan">softmax</span> → <b>next word</b></span></div>

<div v-click class="mt-3 text-center text-sm"><b>dot products</b> · <b>matrices</b> · <b>softmax</b> — they all converge here, in attention</div>

<div v-click class="mt-4 text-center"><h1 style="font-size:1.8rem">You just learned <span class="gradient-text">attention</span></h1></div>

<div v-click class="mt-3 text-center">
  <span class="glass-chip violet">Next: Embeddings & Positional Encoding</span>
  <div class="glass-dim text-sm mt-2">attention sees all words at once — so how does it know their <b>order</b>?</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">Video <b>4 of 7</b> — drop your ambiguous word in the comments. Next up: Embeddings & Positional Encoding.</div>

<!--
FRAME 94 (base): "Let's lock it in. One: attention is a weighted blend by similarity — score with Q dot K, scale, softmax, then sum the Values. Four steps, nothing more."
FRAME 95 (v1): "Two: it makes meaning dynamic. A word's vector is negotiated with its sentence, every time — there's no fixed dictionary entry anymore."
FRAME 96 (v2): "Three: this is the Transformer's engine. Run it multi-headed, mask the future, stack it about eighty times, and you have the architecture behind every modern language model."
FRAME 97 (v3): "And then what? 'Bank' 's new vector doesn't stop here. It flows into a feed-forward network — more matrices, from the matrices video — then up to the next layer, about eighty times over, until a final unembedding and a softmax pick the next word, just like the softmax video. Attention is one powerful stage inside that bigger loop."
FRAME 98 (v4): "And notice what just happened across the whole stack — dot products from the vectors video, matrices from the matrices video, and softmax from the softmax video all came together right here, in attention. This was the convergence point."
FRAME 99 (v5): "You just learned attention — genuinely the hardest and most important idea in the series."
FRAME 100 (v6): "Next up: Embeddings and Positional Encoding. Here's the puzzle it solves — attention looks at all the words at once, in parallel, so how does it know their order? How does it tell 'dog bites man' from 'man bites dog'?"
FRAME 101 (v7): "This is video four of seven. Drop your favorite context-flipping word in the comments — and I'll see you in the next one — embeddings and positional encoding."
-->
