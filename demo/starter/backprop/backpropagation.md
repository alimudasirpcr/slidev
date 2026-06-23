---
theme: default
title: "Backpropagation — How a Neural Network Learns"
info: |
  ## Backpropagation — How a Neural Network Learns
  An intuitive, notation-free walkthrough of backpropagation — the algorithm that
  computes the negative gradient of the cost — taught the 3blue1brown way. Flow
  follows the source video: an up-front framing (intuition first this video,
  calculus next video) → recap of the digit network, the cost, and gradient
  descent → the negative gradient reframed as a list of sensitivities (the 3.2
  vs 0.1 example) → why the notation is the hard part, not the idea → follow a
  single image of a 2 and the nudges it wants → the three avenues that raise one
  neuron's activation (bias / weights ∝ activation / previous activations ∝
  weight) → the Hebbian "fire together, wire together" aside with its caveats →
  propagate the competing desires backward and recurse → average over every
  example (loosely the negative gradient) → stochastic gradient descent
  (mini-batches, the drunk-man analogy) → a summary card → the bridge to the
  calculus video → and the closing note that all of this needs labeled training
  data (MNIST). Slate (chalkboard) theme — same as react-detective. Einstein
  professor = guide; the network = the subject. One frame per reveal.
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
<h1 style="font-size:2.9rem">Backpropagation — how a neural network <span class="sl-rose">learns</span></h1>
<div class="sl-dim mt-1" style="font-size:1.15rem">the core algorithm behind learning — built intuitively, <i>no formulas</i></div>
</div>

<div class="mt-6 flex justify-center items-end gap-10">
<svg viewBox="0 0 250 300" class="bp-prof" style="width:160px;height:192px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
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
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.4" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>

<svg viewBox="0 0 240 200" class="bp-net" style="width:160px;height:134px">
<g stroke="#9DABA2" stroke-width="1" fill="none" opacity=".5">
<line x1="34" y1="40" x2="104" y2="56"/><line x1="34" y1="40" x2="104" y2="104"/><line x1="34" y1="40" x2="104" y2="152"/>
<line x1="34" y1="100" x2="104" y2="56"/><line x1="34" y1="100" x2="104" y2="104"/><line x1="34" y1="100" x2="104" y2="152"/>
<line x1="34" y1="160" x2="104" y2="56"/><line x1="34" y1="160" x2="104" y2="104"/><line x1="34" y1="160" x2="104" y2="152"/>
<line x1="104" y1="56" x2="168" y2="80"/><line x1="104" y1="56" x2="168" y2="128"/>
<line x1="104" y1="104" x2="168" y2="80"/><line x1="104" y1="104" x2="168" y2="128"/>
<line x1="104" y1="152" x2="168" y2="80"/><line x1="104" y1="152" x2="168" y2="128"/>
<line x1="168" y1="80" x2="220" y2="60"/><line x1="168" y1="80" x2="220" y2="140"/>
<line x1="168" y1="128" x2="220" y2="60"/><line x1="168" y1="128" x2="220" y2="140"/>
</g>
<g fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2">
<circle cx="34" cy="40" r="10"/><circle cx="34" cy="100" r="10"/><circle cx="34" cy="160" r="10"/>
<circle cx="104" cy="56" r="9"/><circle cx="104" cy="104" r="9"/><circle cx="104" cy="152" r="9"/>
<circle cx="168" cy="80" r="9"/><circle cx="168" cy="128" r="9"/>
<circle cx="220" cy="60" r="11" stroke="#E8A98F"/><circle cx="220" cy="140" r="11" stroke="#E8A98F"/>
</g>
<text x="34" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">784</text>
<text x="104" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">16</text>
<text x="168" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">16</text>
<text x="220" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">10</text>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px"><div class="hd">THE PLAN</div><span class="pen">This video</span>: an intuitive walkthrough of what backprop is actually doing — no formulas, no index chasing. Then, <span class="pen">next video</span>: the calculus that sits underneath all of it, for when you meet it in a textbook.</div>
</div>

<!--
Backpropagation is the core algorithm behind how a neural network actually learns — and the reassuring news is that the idea is far more intuitive than the notation makes it look. So here's the plan for this video. First a quick recap of where we are. Then an intuitive walkthrough of what the algorithm is really doing, with no reference to the formulas. And for those of you who do want to dive into the math, the next video goes into the calculus underlying all of this.
-->

---
class: slate-deck
---

# Where we are: the network &amp; the cost

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 470" style="width:720px;height:auto;max-height:480px">
<defs>
<marker id="bp-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="bp-a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<g stroke="#9DABA2" stroke-width="1" fill="none" opacity=".35">
<line x1="78" y1="80" x2="232" y2="100"/><line x1="78" y1="80" x2="232" y2="240"/><line x1="78" y1="80" x2="232" y2="380"/>
<line x1="78" y1="220" x2="232" y2="100"/><line x1="78" y1="220" x2="232" y2="240"/><line x1="78" y1="220" x2="232" y2="380"/>
<line x1="78" y1="360" x2="232" y2="100"/><line x1="78" y1="360" x2="232" y2="240"/><line x1="78" y1="360" x2="232" y2="380"/>
<line x1="248" y1="100" x2="392" y2="120"/><line x1="248" y1="100" x2="392" y2="360"/>
<line x1="248" y1="240" x2="392" y2="120"/><line x1="248" y1="240" x2="392" y2="360"/>
<line x1="248" y1="380" x2="392" y2="120"/><line x1="248" y1="380" x2="392" y2="360"/>
<line x1="408" y1="120" x2="552" y2="60"/><line x1="408" y1="120" x2="552" y2="200"/><line x1="408" y1="120" x2="552" y2="340"/>
<line x1="408" y1="360" x2="552" y2="120"/><line x1="408" y1="360" x2="552" y2="260"/><line x1="408" y1="360" x2="552" y2="400"/>
</g>

<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="70" cy="80" r="11"/><circle cx="70" cy="150" r="11"/><circle cx="70" cy="220" r="11"/><circle cx="70" cy="290" r="11"/><circle cx="70" cy="360" r="11"/>
</g>
<text x="70" y="402" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#9DABA2">INPUT</text>
<text x="70" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">784 pixels</text>

<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="240" cy="100" r="12"/><circle cx="240" cy="240" r="12"/><circle cx="240" cy="380" r="12"/>
<circle cx="400" cy="120" r="12"/><circle cx="400" cy="240" r="12"/><circle cx="400" cy="360" r="12"/>
</g>
<text x="240" y="402" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#9DABA2">HIDDEN</text>
<text x="240" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">16 · 16</text>
<text x="400" y="402" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#9DABA2">HIDDEN</text>

<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="560" cy="50" r="11"/><circle cx="560" cy="96" r="11"/><circle cx="560" cy="142" r="11"/><circle cx="560" cy="188" r="11"/><circle cx="560" cy="234" r="11"/><circle cx="560" cy="280" r="11"/><circle cx="560" cy="326" r="11"/><circle cx="560" cy="372" r="11"/>
</g>
<text x="560" y="402" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#9DABA2">OUTPUT</text>
<text x="560" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">10 neurons</text>

<g v-click="1">
<g fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="2.6">
<circle cx="70" cy="80" r="11"/><circle cx="70" cy="150" r="11"/><circle cx="70" cy="220" r="11"/><circle cx="70" cy="290" r="11"/><circle cx="70" cy="360" r="11"/>
</g>
<text x="120" y="86" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">a handwritten digit</text>
</g>

<g v-click="2">
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.4">
<circle cx="240" cy="100" r="12"/><circle cx="240" cy="240" r="12"/><circle cx="240" cy="380" r="12"/>
<circle cx="400" cy="120" r="12"/><circle cx="400" cy="240" r="12"/><circle cx="400" cy="360" r="12"/>
</g>
</g>

<g v-click="3">
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.4">
<circle cx="560" cy="50" r="11"/><circle cx="560" cy="96" r="11"/><circle cx="560" cy="142" r="11"/><circle cx="560" cy="188" r="11"/><circle cx="560" cy="234" r="11"/><circle cx="560" cy="280" r="11"/><circle cx="560" cy="326" r="11"/><circle cx="560" cy="372" r="11"/>
</g>
<g font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#F2EFE4" text-anchor="middle">
<text x="560" y="54">0</text><text x="560" y="100">1</text><text x="560" y="146">2</text><text x="560" y="192">3</text><text x="560" y="238">4</text><text x="560" y="284">5</text><text x="560" y="330">6</text><text x="560" y="376">7</text>
</g>
<text x="560" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">one neuron per digit</text>
</g>

<g v-click="4">
<rect x="640" y="120" width="116" height="200" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5"/>
<text x="698" y="146" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F">COST</text>
<line x1="654" y1="156" x2="742" y2="156" stroke="#E8A98F" stroke-width="1.2" opacity=".5"/>
<text x="698" y="184" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:15px" fill="#F2EFE4">Σ (target</text>
<text x="698" y="206" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:15px" fill="#F2EFE4">− output)²</text>
<text x="698" y="252" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">averaged over</text>
<text x="698" y="270" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">all examples</text>
<line x1="640" y1="220" x2="582" y2="180" stroke="#E8A98F" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#bp-a2)" opacity=".7"/>
<line x1="640" y1="220" x2="582" y2="300" stroke="#E8A98F" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#bp-a2)" opacity=".7"/>
</g>

<g v-click="5">
<path d="M120 460 Q210 414 300 446 Q390 478 480 432 Q570 396 660 440" fill="none" stroke="#9DABA2" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
<circle cx="180" cy="438" r="7" fill="#F5D27A"/>
<text x="200" y="434" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">walk downhill</text>
<text x="430" y="470" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">gradient descent → minimize the cost</text>
</g>
</svg>
</div>

<!--
A quick recap of where we are. The classic example: recognizing handwritten digits. The pixel values feed into the first layer of 784 neurons, one per pixel, then two hidden layers of 16 neurons each, then an output layer of 10 neurons, one per digit, indicating which digit the network is choosing as its answer. You already understand gradient descent: learning means finding the weights and biases that minimize a certain cost function. The cost of a single example is the sum of the squares of the differences between the output the network gives and the output you wanted, averaged over all your tens of thousands of training examples. And the thing we're hunting for is the negative gradient of that cost, which tells you how to nudge every weight and bias so as to most efficiently decrease the cost. Backpropagation, the topic here, is the algorithm for computing that crazy complicated gradient.
-->

---
class: slate-deck
---

# Backprop computes the negative gradient

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">13,002 parameters — one nudge each — that's the gradient</div>

<div class="grid grid-cols-2 gap-7 mt-6" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:230px;text-align:center">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.76rem;letter-spacing:.1em">THE GRADIENT VECTOR</div>
<div class="mt-2" style="font-size:2.4rem;font-family:'Caveat',cursive;color:#E8A98F">13,002</div>
<div class="sl-dim mt-1" style="font-size:.92rem">one component for <i>every</i> weight and bias</div>
<div class="mt-3" style="font-size:.95rem">Thinking of it as a direction in <span class="sl-rose">13,000 dimensions</span> is beyond imagination. So don't picture the vector — read each component as a <b>sensitivity</b>.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:230px;text-align:center">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.76rem;letter-spacing:.1em">EACH COMPONENT = A SENSITIVITY</div>
<div class="mt-3" style="font-size:1.05rem">if one weight's component is <b>3.2</b><br>and another's is <b>0.1</b>…</div>
<div class="mt-3" style="font-size:1.2rem"><span class="sl-yellow">the cost is 32× more sensitive</span><br>to that first weight.</div>
<div class="sl-dim mt-3" style="font-size:.92rem">Wiggle that first weight a hair and the cost moves 32× more than the same wiggle to the second. Bigger sensitivity → bigger nudge.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px"><div class="hd">REFRAME</div>The gradient isn't a direction in some unimaginable space — it's a list of <span class="pen">"how much does the cost care about <i>this</i> weight?"</span> Backprop is the algorithm that computes that list. The rest of this video is the intuition for how.</div>
</div>

<!--
So what does backpropagation actually compute? That negative gradient — a thirteen-thousand-and-two-component vector, one entry for every weight and bias in the network. Now, thinking of the gradient as a direction in thirteen thousand dimensions is, to put it lightly, beyond the scope of our imaginations. So here's a better way to think about it. The magnitude of each component tells you how sensitive the cost is to the corresponding weight or bias. For instance, suppose you run the process I'm about to describe and the component for the weight on this edge comes out to be three-point-two, while the one on that edge comes out as zero-point-one. The way to read that is: the cost is thirty-two times more sensitive to the first weight. Wiggle that first weight just a little and the cost changes thirty-two times more than the same wiggle to the second weight would give. Bigger sensitivity, bigger nudge — that's all the gradient is telling you. Backprop is the algorithm that computes that list of sensitivities, and the rest of this video is the intuition for how.
-->

---
class: slate-deck
---

# The hard part is the notation, not the idea

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">so let's disregard the symbols and just follow the effects</div>

<div class="mt-6 flex flex-col items-center gap-4" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box rose" style="text-align:center;max-width:760px">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">WHAT MAKES BACKPROP CONFUSING</div>
<div class="mt-2" style="font-size:1.05rem">When I first learned this, the confusing part was the <span class="sl-rose">notation and index chasing</span> — superscripts, subscripts, sums over layers. Not the idea.</div>
<div class="sl-dim mt-2" style="font-size:.92rem">Each individual effect backprop has is actually pretty intuitive — there are just <i>a lot</i> of little adjustments layered on top of each other.</div>
</div>

<div v-click class="sl-box" style="text-align:center;max-width:760px">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">THE APPROACH</div>
<div class="mt-2" style="font-size:1.05rem">So I'm going to start with a <b>complete disregard for the notation</b>, and just step through the effect each training example has on the weights and biases.</div>
</div>

<div v-click class="note-card note-stick" style="max-width:660px"><div class="hd">WHY ONE EXAMPLE FIRST</div>The cost averages over <i>all</i> examples, so in principle a single step depends on every one of them. We'll deal with that later. For now, we focus on just <span class="pen">one example</span> — and ask: what does <i>it</i> want?</div>

</div>

<!--
Honestly, when I first learned backpropagation, the most confusing part was just the notation and the index chasing of it all. But once you unwrap what each piece is actually doing, every individual effect is pretty intuitive — it's just that there are a lot of little adjustments getting layered on top of each other. So I'm going to start with a complete disregard for the notation and just step through the effects each training example has on the weights and biases. Because the cost averages over all your tens of thousands of examples, the way we adjust weights and biases for a single gradient-descent step depends, in principle, on every single example. We'll pull a computational trick for that later. For now, we focus on just one example, and ask what effect this one training example should have on how the weights and biases get adjusted.
-->

---
class: slate-deck
---

# Follow one example — an image of a 2

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:420px"><div class="hd">ONE TRAINING EXAMPLE</div>An image of a <span class="pen">2</span>.</div>
</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 280" style="width:560px;height:auto;max-height:300px">
<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="120" cy="30" r="13"/><circle cx="120" cy="60" r="13"/><circle cx="120" cy="90" r="13"/><circle cx="120" cy="120" r="13"/><circle cx="120" cy="150" r="13"/><circle cx="120" cy="180" r="13"/><circle cx="120" cy="210" r="13"/><circle cx="120" cy="240" r="13"/>
</g>
<g font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#9DABA2" text-anchor="middle">
<text x="120" y="34">0</text><text x="120" y="64">1</text><text x="120" y="94">2</text><text x="120" y="124">3</text><text x="120" y="154">4</text><text x="120" y="184">5</text><text x="120" y="214">6</text><text x="120" y="244">7</text>
</g>
<text x="120" y="270" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">output layer (untrained)</text>

<g v-click="1">
<g font-family="JetBrains Mono,monospace" font-size="10" fill="#9DABA2">
<text x="86" y="34" text-anchor="end">.21</text><text x="86" y="64" text-anchor="end">.13</text><text x="86" y="94" text-anchor="end">.08</text><text x="86" y="124" text-anchor="end">.47</text><text x="86" y="154" text-anchor="end">.19</text><text x="86" y="184" text-anchor="end">.31</text><text x="86" y="214" text-anchor="end">.05</text><text x="86" y="244" text-anchor="end">.26</text>
</g>
<text x="40" y="160" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2" transform="rotate(-90 40 160)">random activations</text>
</g>

<g v-click="2">
<g fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="3"><circle cx="120" cy="90" r="13"/></g>
<text x="120" y="94" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#F2EFE4">2</text>
<line x1="120" y1="74" x2="120" y2="50" stroke="#F5D27A" stroke-width="3" marker-end="url(#bp-up)"/>
<defs><marker id="bp-up" markerWidth="10" markerHeight="10" refX="5" refY="0" orient="auto"><path d="M0,6 L5,0 L10,6 Z" fill="#F5D27A"/></marker></defs>
<text x="266" y="86" font-family="Patrick Hand,cursive" style="font-size:16px" fill="#F5D27A">nudge the 2 ↑</text>
<text x="266" y="106" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">we can't change activations directly —</text>
<text x="266" y="122" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">only weights &amp; biases. So we track the</text>
<text x="266" y="138" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2"><i>desired</i> change instead.</text>
</g>

<g v-click="3">
<g stroke="#E8A98F" stroke-width="2.6" fill="none">
<line x1="120" y1="46" x2="120" y2="64" marker-end="url(#bp-dn)"/><line x1="120" y1="76" x2="120" y2="94" marker-end="url(#bp-dn)"/><line x1="120" y1="136" x2="120" y2="154" marker-end="url(#bp-dn)"/><line x1="120" y1="166" x2="120" y2="184" marker-end="url(#bp-dn)"/><line x1="120" y1="196" x2="120" y2="214" marker-end="url(#bp-dn)"/><line x1="120" y1="226" x2="120" y2="244" marker-end="url(#bp-dn)"/>
</g>
<defs><marker id="bp-dn" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto"><path d="M0,4 L5,10 L10,4 Z" fill="#E8A98F"/></marker></defs>
<text x="266" y="186" font-family="Patrick Hand,cursive" style="font-size:16px" fill="#E8A98F">nudge the rest ↓</text>
<text x="266" y="206" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">each ∝ how far it is from its target —</text>
<text x="266" y="222" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">bigger error, bigger nudge</text>
</g>
</svg>
</div>

<div v-click class="mt-3 flex justify-center">
<div class="note-card note-stick" style="max-width:660px"><div class="hd">PROPORTIONAL</div>The increase to the 2-neuron matters <i>more</i> than the decrease to the 8-neuron, which is already close to where it should be. Bigger gap from target → bigger nudge. So: how do we actually push one neuron's activation?</div>
</div>

<!--
Focus on one example: this image of a 2. The network isn't well trained yet, so the output activations look pretty random — maybe point-five, point-eight, point-two, and so on. We can't directly change those activations; we only have influence on the weights and biases. But it's helpful to keep track of which adjustments we wish would happen to that output layer. Since we want it to classify the image as a 2, we want that third value nudged up while all the others get nudged down. And the sizes of those nudges should be proportional to how far each current value is from its target. The increase to the 2-neuron is, in a sense, more important than the decrease to the 8-neuron, which is already pretty close to where it should be. Bigger gap from the target, bigger nudge. So how do we actually push one neuron's activation up?
-->

---
class: slate-deck
---

# Three avenues to raise one neuron

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">that activation is a weighted sum of the previous layer, plus a bias, then squished</div>

<div class="flex justify-center mt-3">
<svg viewBox="0 0 480 150" style="width:460px;height:auto;max-height:160px">
<g stroke="#9DABA2" stroke-width="1.6" fill="none" opacity=".5">
<line x1="60" y1="40" x2="190" y2="75"/><line x1="60" y1="75" x2="190" y2="75"/><line x1="60" y1="110" x2="190" y2="75"/>
</g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2"><circle cx="56" cy="40" r="10"/><circle cx="56" cy="75" r="10"/><circle cx="56" cy="110" r="10"/></g>
<text x="56" y="138" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">previous layer</text>
<rect x="190" y="50" width="120" height="50" rx="10" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="250" y="80" text-anchor="middle" font-family="Caveat,cursive" style="font-size:19px" fill="#F2EFE4">Σ + b → σ</text>
<text x="250" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">weighted sum + bias, squished</text>
<circle cx="380" cy="75" r="14" fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="380" y="80" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">a</text>
<line x1="310" y1="75" x2="366" y2="75" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/>
<text x="430" y="80" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">↑ we want this up</text>
</svg>
</div>

<div class="grid grid-cols-3 gap-5 mt-4" style="max-width:1020px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:160px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="42" height="42" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7l-7 7"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">① THE BIAS</div>
<div class="sl-dim mt-2" style="font-size:.9rem">Add directly to the weighted sum — constant, predictable. Raise it to push the activation up.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:160px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="42" height="42" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17z"/><path d="M14.5 5.5l4 4"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">② THE WEIGHTS</div>
<div class="sl-dim mt-2" style="font-size:.9rem">Each weight multiplies a preceding activation — so a weight on a <b>brighter</b> neuron has more leverage.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:160px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="42" height="42" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">③ THE PREV ACTIVATIONS</div>
<div class="sl-dim mt-2" style="font-size:.9rem">Make positively-weighted predecessors brighter and negatively-weighted ones dimmer. We can't set them directly — but we note the <i>desired</i> change.</div>
</div>
</div>

</div>

<!--
Zoom in on the one neuron whose activation we wish to increase. Remember what that activation is: a weighted sum of all the activations in the previous layer, plus a bias, all plugged into a squishification function like the sigmoid or a ReLU. So there are three avenues that can team up to raise that activation. First, you can increase the bias — it adds directly to the weighted sum, constant and predictable. Second, you can increase the weights — but they have differing levels of influence, which we'll look at closely next. And third, you can change the activations coming from the previous layer. You can't set those directly, only the weights and biases, but it's still helpful to keep track of the desired change.
-->

---
class: slate-deck
---

# Avenue ② — the weights have differing influence

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a weight on a brighter neuron has more leverage — so nudge each weight ∝ its activation</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 540 240" style="width:520px;height:auto;max-height:260px">
<g font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">
<text x="120" y="22" text-anchor="middle">bright (big activation)</text>
<text x="120" y="226" text-anchor="middle">dim (small activation)</text>
</g>

<circle cx="120" cy="70" r="16" fill="rgba(245,210,122,.22)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="120" y="75" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">.9</text>
<circle cx="120" cy="180" r="10" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="2"/>
<text x="120" y="184" text-anchor="middle" font-family="Caveat,cursive" style="font-size:12px" fill="#9DABA2">.1</text>
<circle cx="430" cy="125" r="20" fill="rgba(232,169,143,.08)" stroke="#E8A98F" stroke-width="2.6"/>
<text x="430" y="131" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">2</text>
<line x1="136" y1="70" x2="412" y2="120" stroke="#F5D27A" stroke-width="3.4"/>
<text x="250" y="86" font-family="Caveat,cursive" style="font-size:15px" fill="#F5D27A">w_bright</text>
<line x1="130" y1="180" x2="412" y2="132" stroke="#9DABA2" stroke-width="1.6" opacity=".6"/>
<text x="250" y="172" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2">w_dim</text>
<g v-click="1">
<text x="430" y="170" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">nudge w_bright a hair →</text>
<text x="430" y="188" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">big push on the sum</text>
</g>
<g v-click="2">
<text x="430" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">same nudge to w_dim → tiny push</text>
</g>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:840px;margin-left:auto;margin-right:auto">
<div v-click class="eqcard" style="border:2.5px solid #F5D27A;border-radius:18px;padding:.6rem 1.1rem;background:rgba(245,210,122,.04);text-align:center;font-family:'Caveat',cursive;color:#F2EFE4;font-size:1.35rem">biggest weight increases land on the <b>brightest</b> preceding neurons — most bang per unit of change</div>
<div v-click class="because">gradient descent doesn't just ask <i>up or down?</i> — it asks <b>which knobs give the most bang for the buck?</b></div>
</div>

<!--
Focusing on how the weights should be adjusted, notice the weights actually have differing levels of influence. The connections with the brightest neurons from the preceding layer have the biggest effect, because those weights are multiplied by larger activation values. So if you increase a weight on a bright neuron, it has a stronger influence on the cost than increasing a weight on a dim neuron — at least as far as this one example is concerned. So you put the biggest weight increases on the brightest preceding neurons, to get the most bang for your buck. And remember, gradient descent doesn't just care whether each component should go up or down — it cares which ones give you the most bang for the buck.
-->

---
class: slate-deck
---

# A loose neuroscience aside — Hebbian theory

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">"neurons that fire together, wire together" — a real idea, with real asterisks</div>

<div class="grid grid-cols-2 gap-7 mt-5" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:190px;text-align:center">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">THE ECHO</div>
<div class="mt-3" style="font-size:1.1rem;font-family:'Caveat',cursive;color:#F5D27A">"neurons that fire together<br>wire together"</div>
<div class="sl-dim mt-3" style="font-size:.92rem">The biggest strengthening of connections happens between the neurons that were <b>most active</b> and the one we want to become <b>more active</b>. The neurons firing while <i>seeing</i> a 2 get more strongly linked to those firing when <i>thinking about</i> a 2.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:190px;text-align:center">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">THE ASTERISKS</div>
<div class="sl-dim mt-3" style="font-size:.92rem">I'm not claiming artificial networks behave like biological brains. The "fire together, wire together" idea comes with <b>meaningful caveats</b>.</div>
<div class="mt-2" style="font-size:.92rem">Taken as a <i>very loose</i> analogy, it's just interesting to note: buried under the calculus, the actual weight changes are pure Hebb.</div>
</div>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
<div class="note-card note-stick" style="max-width:680px"><div class="hd">DON'T OVERREAD IT</div>The untrained net isn't really "thinking" about a 2. But it is satisfying that the math, left to itself, strengthens exactly the connections a neuroscientist would predict.</div>
</div>

<!--
This second avenue is, by the way, at least somewhat reminiscent of a real theory in neuroscience for how biological networks learn — Hebbian theory, often summed up as "neurons that fire together, wire together." Here, the biggest increases to weights — the biggest strengthening of connections — happen between the neurons that are most active and the ones we wish to become more active. The neurons firing while seeing a 2 get more strongly linked to those firing when thinking about a 2. To be clear, I'm not in a position to claim artificial networks behave anything like biological brains, and this "fire together, wire together" idea comes with a couple of meaningful asterisks. But taken as a very loose analogy, I find it interesting to note. The untrained network isn't really thinking about a 2 — but buried under all the calculus, the actual weight changes are pure Hebbian.
-->

---
class: slate-deck
---

# Avenue ③ — change the previous activations

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">brighten the positive-weight predecessors, dim the negative-weight ones — ∝ each weight</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 240" style="width:500px;height:auto;max-height:260px">
<circle cx="430" cy="120" r="20" fill="rgba(232,169,143,.08)" stroke="#E8A98F" stroke-width="2.6"/>
<text x="430" y="126" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">2</text>
<circle cx="120" cy="60" r="14" fill="rgba(245,210,122,.18)" stroke="#F5D27A" stroke-width="2.4"/>
<text x="120" y="65" text-anchor="middle" font-family="Caveat,cursive" style="font-size:13px" fill="#F2EFE4">+</text>
<line x1="134" y1="64" x2="412" y2="114" stroke="#F5D27A" stroke-width="2.6"/>
<text x="250" y="74" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">w &gt; 0 → brighten</text>
<circle cx="120" cy="105" r="12" fill="rgba(245,210,122,.12)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="120" y="110" text-anchor="middle" font-family="Caveat,cursive" style="font-size:12px" fill="#F2EFE4">+</text>
<line x1="132" y1="108" x2="412" y2="118" stroke="#F5D27A" stroke-width="2" opacity=".7"/>
<circle cx="120" cy="160" r="10" fill="rgba(232,169,143,.05)" stroke="#9DABA2" stroke-width="2"/>
<text x="120" y="164" text-anchor="middle" font-family="Caveat,cursive" style="font-size:12px" fill="#9DABA2">−</text>
<line x1="130" y1="158" x2="412" y2="128" stroke="#E8A98F" stroke-width="2" opacity=".7"/>
<text x="250" y="158" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#E8A98F">w &lt; 0 → dim</text>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box" style="text-align:center;max-width:780px">If everything connected with a <b>positive</b> weight got brighter and everything with a <b>negative</b> weight got dimmer, the 2-neuron would become more active. And as with the weights, you get the most bang for your buck by seeking changes <b>proportional to the size of the corresponding weights</b>.</div>
<div v-click class="note-card note-stick" style="max-width:700px"><div class="hd">WE CAN'T SET THEM</div>We only control weights and biases — not these activations. But just like the last layer, it's helpful to <span class="pen">keep a note</span> of the desired change. That note is what we propagate backward.</div>
</div>

<!--
The third way we can help increase this neuron's activation is by changing the activations in the previous layer. If everything connected to the 2-neuron with a positive weight got brighter, and everything connected with a negative weight got dimmer, then the 2-neuron would become more active. And just like with the weight changes, you get the most bang for your buck by seeking changes proportional to the size of the corresponding weights. Now of course we can't directly influence those activations — we only have control over the weights and biases. But just as with the last layer, it's helpful to keep a note of what those desired changes are. That note is exactly what we propagate backward.
-->

---
class: slate-deck
---

# Propagate the desires backward

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the 2-neuron isn't the only one with opinions — all ten are</div>

<div class="flex justify-center mt-3">
<svg viewBox="0 0 760 420" style="width:720px;height:auto;max-height:440px">
<defs>
<marker id="bp-ba" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="bp-bb" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="bp-bc" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="640" cy="50" r="12"/><circle cx="640" cy="100" r="12"/><circle cx="640" cy="150" r="12"/><circle cx="640" cy="200" r="12"/><circle cx="640" cy="250" r="12"/><circle cx="640" cy="300" r="12"/><circle cx="640" cy="350" r="12"/><circle cx="640" cy="400" r="12"/>
</g>
<g font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#9DABA2" text-anchor="start">
<text x="660" y="54">out</text><text x="660" y="104">out</text><text x="660" y="154">out</text><text x="660" y="204">out</text><text x="660" y="254">out</text><text x="660" y="304">out</text><text x="660" y="354">out</text><text x="660" y="404">out</text>
</g>
<text x="640" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">10 output neurons</text>

<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.8">
<circle cx="240" cy="80" r="14"/><circle cx="240" cy="160" r="14"/><circle cx="240" cy="240" r="14"/><circle cx="240" cy="320" r="14"/><circle cx="240" cy="400" r="14"/>
</g>
<text x="240" y="418" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">2nd-to-last layer</text>

<g stroke="#9DABA2" stroke-width="1" fill="none" opacity=".3">
<line x1="254" y1="80" x2="626" y2="50"/><line x1="254" y1="80" x2="626" y2="150"/><line x1="254" y1="80" x2="626" y2="250"/>
<line x1="254" y1="160" x2="626" y2="100"/><line x1="254" y1="160" x2="626" y2="200"/><line x1="254" y1="160" x2="626" y2="300"/>
<line x1="254" y1="240" x2="626" y2="150"/><line x1="254" y1="240" x2="626" y2="250"/><line x1="254" y1="240" x2="626" y2="350"/>
<line x1="254" y1="320" x2="626" y2="200"/><line x1="254" y1="320" x2="626" y2="300"/><line x1="254" y1="320" x2="626" y2="400"/>
<line x1="254" y1="400" x2="626" y2="250"/><line x1="254" y1="400" x2="626" y2="350"/>
</g>

<g v-click="1">
<g stroke="#E8A98F" stroke-width="2" fill="none" stroke-dasharray="5 4" opacity=".8">
<line x1="626" y1="50" x2="254" y2="80" marker-end="url(#bp-bc)"/>
<line x1="626" y1="150" x2="254" y2="160" marker-end="url(#bp-bc)"/>
<line x1="626" y1="250" x2="254" y2="240" marker-end="url(#bp-bc)"/>
<line x1="626" y1="350" x2="254" y2="320" marker-end="url(#bp-bc)"/>
</g>
<text x="430" y="36" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#E8A98F">each output neuron wants a different nudge here</text>
<text x="430" y="54" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">∝ its weight  ·  ∝ how much it needs to change</text>
</g>

<g v-click="2">
<rect x="206" y="44" width="68" height="392" rx="16" fill="none" stroke="#F5D27A" stroke-width="2.5" stroke-dasharray="6 5"/>
<text x="300" y="240" font-family="Patrick Hand,cursive" style="font-size:15px" fill="#F5D27A">Σ</text>
<text x="318" y="240" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">sum the desires</text>
<text x="318" y="258" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">→ one desired change</text>
<text x="318" y="276" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">for this whole layer</text>
</g>

<g v-click="3">
<text x="430" y="392" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">now ask the same question here:</text>
<text x="430" y="410" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">change its <b>bias</b>, its <b>weights</b>, and the <b>layer before it</b></text>
</g>

<g v-click="4">
<line x1="190" y1="240" x2="60" y2="240" stroke="#F5D27A" stroke-width="3" marker-end="url(#bp-bb)"/>
<text x="125" y="226" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">repeat</text>
<text x="125" y="262" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">backward through the net</text>
<g stroke="#9DABA2" stroke-width="1.6" fill="none" opacity=".5">
<path d="M40 120 q-10 60 0 120"/>
</g>
<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="1.6" opacity=".7"><circle cx="36" cy="180" r="10"/><circle cx="36" cy="240" r="10"/><circle cx="36" cy="300" r="10"/></g>
</g>
</svg>
</div>

<!--
But keep in mind — this is only what the 2-neuron wants. We also want all the other neurons in the last layer to become less active, and each of those has its own thoughts about what should happen to the second-to-last layer. So the desire of the 2-neuron is added together with the desires of all the other output neurons, in proportion to the corresponding weights and in proportion to how much each of those neurons needs to change. This right here is where the idea of propagating backwards comes in. By adding together all those desired effects you get a list of nudges you want to happen to the second-to-last layer. And once you have those, you recursively apply the same process to the weights and biases that determine those values, repeating the same logic and moving backward through the network.
-->

---
class: slate-deck
---

# Do this for every example, then average

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one example is a single opinion — the network needs all of them</div>

<div class="grid grid-cols-2 gap-7 mt-6" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:210px;text-align:center">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.76rem;letter-spacing:.1em">IF YOU ONLY LISTENED TO THE 2…</div>
<div class="mt-3" style="font-size:1rem">the network would be incentivized to classify <i>every</i> image as a <span class="sl-rose">2</span>.</div>
<div class="sl-dim mt-3" style="font-size:.92rem">One example's nudges optimize for that one image alone.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:210px;text-align:center">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.76rem;letter-spacing:.1em">LISTEN TO ALL OF THEM</div>
<div class="mt-3" style="font-size:1rem">run backprop for <b>every</b> example, record each one's desired nudges, then <span class="sl-yellow">average</span> them all.</div>
<div class="sl-dim mt-3" style="font-size:.92rem">The averaged nudge to each weight &amp; bias <i>is</i> — loosely speaking — the negative gradient.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:720px"><div class="hd">"LOOSELY SPEAKING"</div>We haven't been quantitatively precise. But the <span class="pen">mechanics</span> — why some nudges are proportionally bigger, how they combine across examples and layers — are exactly what backprop actually does. The next video makes the math precise.</div>
</div>

<!--
Zoom out a bit further. Everything so far is just how a single example wishes to nudge the weights and biases. If we only listened to what the 2 wanted, the network would ultimately be incentivized to classify every image as a 2. So you run this same backprop routine for every other training example, recording how each would like to change the weights and biases, and average those desired changes together. This collection of averaged nudges to each weight and bias is — loosely speaking — the negative gradient of the cost function, or at least something proportional to it. Loosely speaking, because I've yet to get quantitatively precise about those nudges. But if you understood every change I just referenced — why some are proportionally bigger than others, and how they all need to be added together — you understand the mechanics of what backpropagation is actually doing.
-->

---
class: slate-deck
---

# Stochastic gradient descent

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">computing the true gradient over every example, every step, is too slow</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 760 230" style="width:720px;height:auto;max-height:240px">
<text x="160" y="24" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#F5D27A">FULL BATCH</text>
<path d="M40 190 Q120 150 200 190 Q260 210 320 150" fill="none" stroke="#9DABA2" stroke-width="2" opacity=".6"/>
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<circle cx="70" cy="172" r="2.4" fill="#F5D27A"/><line x1="70" y1="174" x2="70" y2="186"/><line x1="70" y1="186" x2="64" y2="196"/><line x1="70" y1="186" x2="76" y2="196"/><line x1="70" y1="180" x2="62" y2="184"/><line x1="70" y1="180" x2="78" y2="184"/>
</g>
<path d="M70 176 L110 168 L150 162 L190 156 L240 150" fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-dasharray="2 4" marker-end="url(#bp-sgda)"/>
<defs><marker id="bp-sgda" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
<text x="180" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">a careful man — slow,</text>
<text x="180" y="224" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">deliberate steps downhill</text>

<text x="560" y="24" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#E8A98F">MINI-BATCHES</text>
<path d="M440 190 Q520 150 600 190 Q660 210 720 150" fill="none" stroke="#9DABA2" stroke-width="2" opacity=".6"/>
<g fill="none" stroke="#E8A98F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<circle cx="470" cy="172" r="2.4" fill="#E8A98F"/><line x1="470" y1="174" x2="470" y2="186"/><line x1="470" y1="186" x2="464" y2="196"/><line x1="470" y1="186" x2="476" y2="196"/><line x1="470" y1="180" x2="462" y2="183"/><line x1="470" y1="180" x2="478" y2="183"/>
</g>
<path d="M470 178 L500 170 L486 162 L530 158 L506 152 L560 150 L540 146 L600 150 L586 156 L640 156" fill="none" stroke="#E8A98F" stroke-width="2.4" stroke-dasharray="2 4" marker-end="url(#bp-sgdb)"/>
<defs><marker id="bp-sgdb" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="580" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">a drunk man stumbling —</text>
<text x="580" y="224" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">aimless, but quick steps</text>
</svg>
</div>

<div class="mt-5 flex flex-col gap-3" style="max-width:820px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bp-step">SHUFFLE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 3l4 4l-4 4"/><path d="M20 7H4a2 2 0 0 0-2 2"/><path d="M8 21l-4-4l4-4"/><path d="M4 17h16a2 2 0 0 0 2-2"/></g></svg>
<span>Randomly shuffle the training data so each little chunk looks like the whole dataset.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bp-step">BATCH</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r="0.8"/><circle cx="7" cy="17" r="0.8"/></g></svg>
<span>Split it into <b>mini-batches</b> (say, 100 examples each). One gradient step uses one mini-batch — not the full set.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="bp-step">TRADE-OFF</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h4l3-8l4 16l3-8h4"/></svg>
<span>Each step is <i>not</i> the exact gradient — but it's a good approximation, and each step takes <span class="bp-hit">1/100 the time</span>. After 100 steps, every example has had its say.</span>
</div>

</div>

<!--
In practice, it takes computers an extremely long time to add up the influence of every training example at every gradient-descent step. So here's what's commonly done instead. You randomly shuffle your training data and divide it into a whole bunch of mini-batches — say, a hundred examples each. Then you compute a step according to one mini-batch. It's not the actual gradient of the cost function, which depends on all the data, not this tiny subset, so it's not the most efficient step downhill — but each mini-batch gives you a pretty good approximation, and more importantly a significant computational speedup. If you plotted the trajectory under the cost surface, it'd look more like a drunk man stumbling aimlessly down a hill but taking quick steps, rather than a carefully calculating man determining the exact downhill direction before each slow, deliberate step. That technique is stochastic gradient descent.
-->

---
class: slate-deck
---

# Sum it up

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a lot going on — so let's collect it in one place</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:64px">WHAT IT IS</span>
<span>Backprop = how a <b>single</b> example would like to nudge the weights and biases — not just up or down, but in what <b>proportions</b> cause the most rapid decrease to the cost.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:64px">A TRUE STEP</span>
<span>Do that for <b>all</b> your tens of thousands of examples and <b>average</b> the desired changes — that's a real gradient-descent step. But it's computationally slow.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:64px">THE FIX</span>
<span>So randomly subdivide the data into <b>mini-batches</b> and compute each step from one mini-batch. Repeatedly cycling through them, you converge toward a local minimum of the cost.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab rose" style="min-width:64px">THE PAYOFF</span>
<span>Every line of code that implements backprop corresponds to something you've now seen — at least in informal terms. The network ends up doing a really good job on the training examples.</span>
</div>

</div>

<!--
There's a lot going on here, so let's sum it up. Backpropagation is the algorithm for determining how a single training example would like to nudge the weights and biases — not just in terms of whether they should go up or down, but in terms of what relative proportions to those changes cause the most rapid decrease to the cost. A true gradient-descent step would involve doing this for all your tens of thousands of examples and averaging the desired changes. But that's computationally slow, so instead you randomly subdivide the data into mini-batches and compute each step with respect to one. Repeatedly going through all the mini-batches and making these adjustments, you converge toward a local minimum of the cost function — your network ends up doing a really good job on the training examples. So with all of that said, every line of code that goes into implementing backprop actually corresponds to something you've now seen, at least in informal terms.
-->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8">
<svg viewBox="0 0 250 300" class="bp-prof" style="width:150px;height:180px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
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
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.4" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>

<div class="text-left">
<h1 style="font-size:2rem">Knowing the math is half the battle</h1>
<div class="sl-box mt-3" style="max-width:600px">Sometimes knowing what the math <i>does</i> is only half the battle — the other half is just <span class="sl-rose">representing</span> the damn thing, which is where it gets muddled and confusing. So for those who want to go deeper, the <span class="pen">next video</span> walks through these same ideas with the <b>calculus</b> underneath — so the notation feels familiar wherever you meet it.</div>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">BUT FIRST — DATA</div>None of this works without <span class="pen">a lot of labeled training data</span>. Handwritten digits are a nice example precisely because the <b>MNIST</b> database has tens of thousands of human-labeled examples. The real bottleneck, for all of ML, is getting that labeled data.</div>
</div>

<!--
Before that, one thing worth emphasizing: for this algorithm to work — and this goes for all kinds of machine learning, not just neural networks — you need a lot of training data. Handwritten digits are a nice example precisely because the MNIST database exists, with so many examples labeled by humans. So a common challenge you'll meet in machine learning is simply getting the labeled training data you actually need, whether that's having people label tens of thousands of images or whatever other data type you're dealing with. And with that said: sometimes knowing what the math does is only half the battle, and just representing the damn thing is where it gets muddled and confusing. So for those of you who want to go deeper, the next video walks through these same ideas in terms of the underlying calculus, which should make it feel familiar as you see the topic in other resources. If this made backprop click, like and subscribe for more ideas explained with a good analogy.
-->