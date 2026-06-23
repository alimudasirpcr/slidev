---
theme: default
title: "Backpropagation, Built Up Layer by Layer"
info: |
  ## Backpropagation, Built Up Layer by Layer
  A granular, high-school-friendly mathematical build of backpropagation on a tiny
  1 → 2 → 1 network (one input x, two hidden neurons a₁ a₂, one output ŷ). Every weight
  and bias is named, every derivative is worked by hand, and the chain rule is taught
  gently before it is used. Order: the cast of symbols → what a neuron is → the sigmoid
  → what a derivative is → derivative facts → the chain rule → the sigmoid derivative
  derived → forward pass layer by layer → the cost → the backward pass weight by weight
  (color-coded chain-rule factors: rose = error, yellow = σ', white = input) → the output
  error signal δ₃ → the hidden error signals δ₁ δ₂ → gradient-descent update → one full
  step → all examples (SGD) → the general four equations. Slate (chalkboard) theme —
  same as react-detective. Einstein professor = guide at the board. Math is handwritten
  chalk (Caveat + unicode), not KaTeX. One frame per reveal.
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
<h1 style="font-size:2.9rem">Backpropagation, built up <span class="sl-rose">layer by layer</span></h1>
<div class="sl-dim mt-1" style="font-size:1.15rem">every weight, every derivative, worked by hand — no notation left mysterious</div>
</div>

<div class="mt-5 flex justify-center items-end gap-10">
<svg viewBox="0 0 250 300" class="bc-prof" style="width:150px;height:180px">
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

<svg viewBox="0 0 500 330" class="bc-net" style="width:200px;height:132px">
<g stroke="#9DABA2" stroke-width="2" fill="none" opacity=".5">
<line x1="106" y1="165" x2="226" y2="100"/><line x1="106" y1="165" x2="226" y2="230"/>
<line x1="274" y1="100" x2="394" y2="165"/><line x1="274" y1="230" x2="394" y2="165"/>
</g>
<g fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.4">
<circle cx="80" cy="165" r="24"/><circle cx="250" cy="95" r="22"/><circle cx="250" cy="235" r="22"/><circle cx="420" cy="165" r="24"/>
</g>
<text x="80" y="171" text-anchor="middle" font-family="Caveat,cursive" style="font-size:20px" fill="#F2EFE4">x</text>
<text x="250" y="101" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₁</text>
<text x="250" y="241" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₂</text>
<text x="420" y="171" text-anchor="middle" font-family="Caveat,cursive" style="font-size:20px" fill="#E8A98F">ŷ</text>
</svg>
</div>

<div v-click class="mt-5 flex justify-center">
<div class="note-card note-stick" style="max-width:680px"><div class="hd">THE ONE IDEA</div>Backpropagation is just the <span class="pen">chain rule</span>, applied once per weight, walking <i>backward</i> from the cost. We will name every symbol, derive every step, and by the end you'll see the whole thing is one repeated pattern.</div>
</div>

<!--
Here's backpropagation, built up layer by layer — the math, worked by hand, with nothing left as "trust me." The single idea: backpropagation is just the chain rule, applied once per weight, walking backward from the cost. We'll name every symbol, derive every step, and by the end you'll see the whole thing is one repeated pattern. Let's go.
-->

---
class: slate-deck
---

# The roadmap

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">six stages — we are going in order, and nothing is skipped</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:46px">① PIECES</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></svg>
<span>the neuron, the sigmoid, the derivative, the chain rule — every tool we need, built first.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:46px">② FORWARD</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7l-7 7"/></svg>
<span>push the input <span class="m">x</span> left-to-right through the net to get a prediction <span class="m">ŷ</span>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:46px">③ COST</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4h16v16H4zM4 9h16M9 9v11"/></svg>
<span>measure how wrong <span class="m">ŷ</span> is against the target <span class="m">t</span> with a single number <span class="m">C</span>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:46px">④ BACKWARD</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5M12 19l-7-7l7-7"/></svg>
<span>walk right-to-left and compute <span class="m">dC/dw</span> and <span class="m">dC/db</span> for every knob, via the chain rule.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab" style="min-width:46px">⑤ UPDATE</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"/></svg>
<span>nudge each knob <i>opposite</i> its gradient: <span class="m">w ← w − η·dC/dw</span>.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="bclab rose" style="min-width:46px">⑥ REPEAT</span>
<svg width="34" height="34" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 1 1-3-6.7M21 4v4h-4"/></svg>
<span>do it for every example, average, and loop. That is <i>training</i>.</span>
</div>

</div>

<!--
Here's the roadmap, six stages, and we go in order. First, the pieces: the neuron, the sigmoid, the derivative, and the chain rule — every tool we need, built before it is used. Second, the forward pass: push the input x left to right through the network to get a prediction y-hat. Third, the cost: measure how wrong y-hat is against the target t with a single number C. Fourth, the backward pass: walk right to left and compute the derivative of the cost with respect to every weight and every bias, using the chain rule. Fifth, the update: nudge each knob opposite its gradient — w becomes w minus eta times dC/dw. And sixth, repeat: do it for every example, average, and loop. That is training. Let's start with the pieces.
-->

---
class: slate-deck
---

# The tiny network we'll work on

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one input, two hidden neurons, one output — small enough to name every knob</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 500 340" style="width:480px;height:auto;max-height:360px">
<g stroke="#9DABA2" stroke-width="2" fill="none" opacity=".45">
<line x1="106" y1="170" x2="226" y2="100"/><line x1="106" y1="170" x2="226" y2="240"/>
<line x1="274" y1="100" x2="394" y2="170"/><line x1="274" y1="240" x2="394" y2="170"/>
</g>
<g fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="2.4">
<circle cx="80" cy="170" r="26"/><circle cx="250" cy="100" r="24"/><circle cx="250" cy="240" r="24"/><circle cx="420" cy="170" r="26"/>
</g>
<text x="80" y="177" text-anchor="middle" font-family="Caveat,cursive" style="font-size:22px" fill="#F2EFE4">x</text>
<text x="250" y="107" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#9DABA2">a₁</text>
<text x="250" y="247" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#9DABA2">a₂</text>
<text x="420" y="177" text-anchor="middle" font-family="Caveat,cursive" style="font-size:22px" fill="#9DABA2">ŷ</text>
<text x="155" y="125" font-family="Caveat,cursive" style="font-size:16px" fill="#9DABA2">w₁</text>
<text x="155" y="225" font-family="Caveat,cursive" style="font-size:16px" fill="#9DABA2">w₂</text>
<text x="345" y="125" font-family="Caveat,cursive" style="font-size:16px" fill="#9DABA2">w₃</text>
<text x="345" y="225" font-family="Caveat,cursive" style="font-size:16px" fill="#9DABA2">w₄</text>

<g v-click="1">
<text x="80" y="215" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">the input</text>
<text x="80" y="232" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">(a pixel, say)</text>
</g>
<g v-click="2">
<text x="250" y="74" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">hidden neurons</text>
<text x="250" y="266" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">each: w·x + b → σ</text>
</g>
<g v-click="3">
<text x="420" y="215" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">the output</text>
<text x="420" y="232" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">a prediction ŷ</text>
</g>
<g v-click="4">
<text x="40" y="40" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">weights wᵢ</text>
<text x="40" y="58" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">on every edge</text>
<text x="250" y="318" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">biases b₁ b₂ b₃</text>
<text x="250" y="334" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">one per neuron (not drawn)</text>
</g>
</svg>
</div>

<div v-click class="mt-4 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE TARGET</div>For each input <span class="m">x</span> we also have a <span class="pen">target</span> <span class="m">t</span> — what the output <i>should</i> be. The job: make <span class="m">ŷ</span> match <span class="m">t</span>.</div>
</div>

<!--
This is the whole network we'll use: one input x, two hidden neurons whose activations are a-one and a-two, and one output y-hat. Every edge has a weight — w-one, w-two from the input, w-three and w-four into the output — and every neuron has its own bias, b-one, b-two, b-three, which we'll write into the equations even though they aren't drawn on the picture. And for each input x we also have a target t — what the output should be. The entire job of learning is to make y-hat match t. Four weights, three biases, seven knobs total. We will find the gradient of the cost with respect to every one of them.
-->

---
class: slate-deck
---

# What a neuron actually computes

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">two steps: a weighted <i>score</i>, then a <i>squish</i></div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 420 150" style="width:420px;height:auto;max-height:170px">
<g stroke="#9DABA2" stroke-width="2" fill="none" opacity=".5"><line x1="60" y1="75" x2="190" y2="75"/></g>
<circle cx="50" cy="75" r="20" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.4"/>
<text x="50" y="81" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">x</text>
<text x="125" y="60" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#9DABA2">w</text>
<rect x="190" y="48" width="120" height="54" rx="10" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="250" y="80" text-anchor="middle" font-family="Caveat,cursive" style="font-size:20px" fill="#F2EFE4">σ</text>
<text x="250" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">squish</text>
<circle cx="370" cy="75" r="20" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.4"/>
<text x="370" y="81" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a</text>
<line x1="310" y1="75" x2="350" y2="75" stroke="#9DABA2" stroke-width="2" opacity=".5"/>
</svg>
</div>

<div class="mt-5 flex flex-col items-center gap-4">
<div class="eqcard"><div class="eq">z = w·x + b</div><div class="because">step 1 — the weighted <b>score</b>: take the input, multiply by the weight, add the bias</div></div>

<div v-click class="eqcard"><div class="eq">a = σ(z)</div><div class="because">step 2 — the <b>squish</b>: feed that score through σ to get the neuron's <b>activation</b> a</div></div>

<div v-click class="eqcard rose"><div class="eq">that's it — a neuron is <span class="m">z = w·x + b</span> &nbsp;then&nbsp; <span class="m">a = σ(z)</span></div></div>
</div>

<!--
So what does one neuron actually do? Two steps. Step one is a weighted score: take the input x, multiply it by the weight w, and add the bias b. We call that score z. Step two is a squish: feed that score through a function called sigma to get the neuron's activation, a. That is it. A neuron is z equals w times x plus b, and then a equals sigma of z. The score z can be any number; the squish turns it into a nice bounded activation. Next we'll define sigma.
-->

---
class: slate-deck
---

# The squish: the sigmoid σ

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a smooth S-shape that crushes any score into the range 0 to 1</div>

<div class="grid grid-cols-2 gap-8 mt-5" style="max-width:920px;margin-left:auto;margin-right:auto">

<div class="flex justify-center">
<svg viewBox="0 0 260 220" style="width:300px;height:auto;max-height:240px">
<line x1="30" y1="190" x2="240" y2="190" stroke="#9DABA2" stroke-width="1.6"/>
<line x1="135" y1="20" x2="135" y2="200" stroke="#9DABA2" stroke-width="1.6"/>
<text x="240" y="206" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2">z</text>
<text x="120" y="26" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2">σ(z)</text>
<text x="128" y="204" font-family="Caveat,cursive" style="font-size:12px" fill="#9DABA2">0</text>
<text x="60" y="100" font-family="Caveat,cursive" style="font-size:12px" fill="#9DABA2">1</text>
<line x1="30" y1="95" x2="135" y2="95" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3" opacity=".5"/>
<path d="M30 175 Q90 175 135 120 Q180 30 240 30" fill="none" stroke="#F5D27A" stroke-width="3"/>
<text x="150" y="60" font-family="Caveat,cursive" style="font-size:13px" fill="#F5D27A">→ 1 as z grows</text>
<text x="34" y="166" font-family="Caveat,cursive" style="font-size:13px" fill="#E8A98F">→ 0 as z shrinks</text>
</svg>
</div>

<div>
<div class="eqcard"><div class="eq big">σ(z) = <span class="frac"><span class="num">1</span><span class="den">1 + e<sup>−z</sup></span></span></div></div>
<div v-click class="because">big positive score z → σ ≈ 1 (neuron "on")</div>
<div v-click class="because">big negative score z → σ ≈ 0 (neuron "off")</div>
<div v-click class="eqcard rose" style="margin-top:.7rem"><div class="eq small">σ(0) = ½ — the midpoint</div></div>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
<div class="note-card note-stick" style="max-width:720px"><div class="hd">WHY THIS SHAPE?</div>It's <b>smooth</b> (so it has a slope everywhere — we'll need that) and <b>bounded</b> (output always between 0 and 1). The exact formula matters less than those two facts.</div>
</div>

<!--
The squish function we'll use is the sigmoid, written sigma. Its formula is one over one plus e to the minus z — but don't stare at the formula. Stare at the shape. It's a smooth S-curve. When the score z is a big positive number, sigma is nearly one — the neuron is "on." When z is a big negative number, sigma is nearly zero — the neuron is "off." And when z is zero, sigma is one half, the midpoint. Why this shape? Two facts that matter more than the formula: it's smooth, so it has a slope everywhere — and we are going to need that slope — and it's bounded, so the output always stays between zero and one. Hold onto "it has a slope everywhere." That's where the calculus comes in.
-->

---
class: slate-deck
---

# What a derivative <i>is</i>

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the slope of a curve at one point — "how fast is it changing right here?"</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 460 230" style="width:460px;height:auto;max-height:250px">
<line x1="30" y1="200" x2="440" y2="200" stroke="#9DABA2" stroke-width="1.6"/>
<line x1="40" y1="20" x2="40" y2="205" stroke="#9DABA2" stroke-width="1.6"/>
<text x="440" y="216" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2">x</text>
<text x="24" y="24" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2">f(x)</text>
<path d="M40 170 Q160 40 250 130 Q340 200 430 70" fill="none" stroke="#9DABA2" stroke-width="2.4"/>
<circle cx="250" cy="130" r="5" fill="#F5D27A"/>
<line x1="180" y1="190" x2="330" y2="60" stroke="#E8A98F" stroke-width="3"/>
<text x="338" y="58" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">slope here</text>
<line x1="250" y1="130" x2="250" y2="200" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3" opacity=".5"/>
<line x1="40" y1="130" x2="250" y2="130" stroke="#9DABA2" stroke-width="1" stroke-dasharray="3 3" opacity=".5"/>
</svg>
</div>

<div class="mt-5 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq">derivative = <span class="frac"><span class="num">Δf</span><span class="den">Δx</span></span> &nbsp;as the step shrinks to 0 — the <b>instant slope</b></div></div>

<div v-click class="because">zoom in enough and any smooth curve looks like a straight line — that line's steepness <b>is</b> the derivative</div>

<div v-click class="eqcard rose" style="max-width:620px"><div class="eq small">steep up → derivative positive &nbsp;·&nbsp; steep down → negative &nbsp;·&nbsp; flat → zero</div></div>
</div>

<!--
Before the chain rule, one calm slide on what a derivative actually is. A derivative is the slope of a curve at a single point — how fast the function is changing right here. You find it by taking a small step, computing rise-over-run, delta-f over delta-x, and then letting that step shrink to zero. Zoom in enough on any smooth curve and it looks like a straight line — that line's steepness is the derivative. Steep up means the derivative is positive, steep down means negative, and flat means zero. That's it. No mystery. We only ever need "the slope at a point."
-->

---
class: slate-deck
---

# Three derivative facts we'll need

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">only three — and they make everything below mechanical</div>

<div class="mt-6 flex flex-col items-center gap-4" style="max-width:820px;margin-left:auto;margin-right:auto">

<div v-click class="eqcard" style="width:100%"><div class="eq">① &nbsp; <span class="m y">power rule:</span> &nbsp; <span class="frac"><span class="num">d</span><span class="den">du</span></span> u<sup>2</sup> = 2u &nbsp;·&nbsp; <span class="frac"><span class="num">d</span><span class="den">du</span></span> u<sup>n</sup> = n·u<sup>n−1</sup></div><div class="because">the exponent comes down as a multiplier, then drops by one</div></div>

<div v-click class="eqcard" style="width:100%"><div class="eq">② &nbsp; <span class="m y">exponential:</span> &nbsp; <span class="frac"><span class="num">d</span><span class="den">dz</span></span> e<sup>z</sup> = e<sup>z</sup> &nbsp;·&nbsp; <span class="frac"><span class="num">d</span><span class="den">dz</span></span> e<sup>−z</sup> = −e<sup>−z</sup></div><div class="because">e-to-the-z is its own derivative; the chain on the −z brings a minus sign</div></div>

<div v-click class="eqcard" style="width:100%"><div class="eq">③ &nbsp; <span class="m y">constants &amp; linearity:</span> &nbsp; <span class="frac"><span class="num">d</span><span class="den">dz</span></span>(k) = 0 &nbsp;·&nbsp; <span class="frac"><span class="num">d</span><span class="den">dz</span></span>(u + v) = <span class="frac"><span class="num">du</span><span class="den">dz</span></span> + <span class="frac"><span class="num">dv</span><span class="den">dz</span></span></div><div class="because">a constant has zero slope; a sum's slope is the sum of the slopes</div></div>

</div>

<div v-click class="mt-5 flex justify-center">
<div class="note-card note-stick" style="max-width:660px"><div class="hd">THAT'S THE KIT</div>power rule, the exponential, and linearity. With just these, plus the <span class="pen">chain rule</span> on the next slide, we can derive every gradient in the network.</div>
</div>

<!--
We will need exactly three derivative facts, and then everything below becomes mechanical. One, the power rule: d-u-squared is two-u, and more generally d-u-to-the-n is n times u-to-the-n-minus-one — the exponent comes down as a multiplier, then drops by one. Two, the exponential: d-e-to-the-z is e-to-the-z — e-to-the-z is its own derivative — and d-e-to-the-minus-z is minus e-to-the-minus-z, because the chain on the minus z brings out a minus sign. Three, constants and linearity: the derivative of a constant is zero, and the derivative of a sum is the sum of the derivatives. That is the whole kit: power rule, exponential, linearity. Add the chain rule on the next slide, and we can derive every gradient in the network.
-->

---
class: slate-deck
---

# The chain rule, gently

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">"functions inside functions" — multiply the local slopes</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 460 90" style="width:460px;height:auto;max-height:100px">
<rect x="20" y="28" width="96" height="40" rx="10" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="68" y="54" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">x</text>
<line x1="116" y1="48" x2="156" y2="48" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-cr1)"/>
<defs><marker id="bc-cr1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker></defs>
<rect x="160" y="28" width="96" height="40" rx="10" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="208" y="54" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">u = g(x)</text>
<line x1="256" y1="48" x2="296" y2="48" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-cr1)"/>
<rect x="300" y="28" width="96" height="40" rx="10" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="348" y="54" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">y = f(u)</text>
<line x1="396" y1="48" x2="436" y2="48" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-cr1)"/>
<text x="452" y="54" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">y</text>
</svg>
</div>

<div class="mt-5 flex flex-col items-center gap-4">
<div class="eqcard"><div class="eq big">if &nbsp;y = f(g(x)), &nbsp; then &nbsp; <span class="frac"><span class="num">dy</span><span class="den">dx</span></span> = <span class="m y">f′(u)</span> · <span class="m r">g′(x)</span> &nbsp;&nbsp;(u = g(x))</div></div>

<div v-click class="because">the slope of the outside (evaluated at the inside) × the slope of the inside</div>

<div v-click class="eqcard rose" style="max-width:680px"><div class="eq small">example: &nbsp; y = (3x + 1)² &nbsp;→&nbsp; u = 3x + 1 &nbsp;→&nbsp; <span class="frac"><span class="num">dy</span><span class="den">dx</span></span> = <span class="m y">2u</span> · <span class="m r">3</span> = 2(3x + 1)·3 = 6(3x + 1)</div><div class="because">outside f = (·)² has slope 2u; inside g = 3x + 1 has slope 3 — multiply them</div></div>
</div>

<!--
The chain rule is the whole engine of backprop, so let's go gently. When one function sits inside another — y equals f of g of x — the derivative is the slope of the outside, evaluated at the inside, times the slope of the inside. In symbols, dy-dx equals f-prime of u times g-prime of x, where u is g of x. That's it: multiply the local slopes. Quick example to make it concrete. Take y equals three-x-plus-one, all squared. Set u to be the inside, three x plus one. The outside is "something squared," whose slope is two times that something, so two-u. The inside is three x plus one, whose slope is three. Multiply: two-u times three, which is six times three x plus one. Outside slope times inside slope. That multiply-the-local-slopes move is literally all backprop does, over and over.
-->

---
class: slate-deck
---

# The derivative of the sigmoid

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one derivation, reused for every neuron — the key fact of the whole deck</div>

<div class="mt-5 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">σ(z) = <span class="frac"><span class="num">1</span><span class="den">1 + e<sup>−z</sup></span></span> = <span class="frac"><span class="num">u</span><span class="den">v</span></span> &nbsp; where &nbsp; u = 1, &nbsp; v = 1 + e<sup>−z</sup></div><div class="because">write it as a quotient u-over-v so we can use the quotient rule</div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dσ</span><span class="den">dz</span></span> = <span class="frac"><span class="num">v·du − u·dv</span><span class="den">v²</span></span> &nbsp; → &nbsp; du = 0, &nbsp; dv = <span class="m r">−e<sup>−z</sup></span></div><div class="because">quotient rule: (v·du − u·dv) over v². du is 0 (u is constant); dv is −e<sup>−z</sup> (fact ②)</div></div>

<div v-click class="eqcard"><div class="eq">= <span class="frac"><span class="num">−(−e<sup>−z</sup>)</span><span class="den">v²</span></span> = <span class="frac"><span class="num">e<sup>−z</sup></span><span class="den">(1 + e<sup>−z</sup>)²</span></span></div><div class="because">the two minuses cancel; write v out fully</div></div>

<div v-click class="eqcard"><div class="eq">= <span class="frac"><span class="num">1</span><span class="den">1 + e<sup>−z</sup></span></span> · <span class="frac"><span class="num">e<sup>−z</sup></span><span class="den">1 + e<sup>−z</sup></span></span> = σ(z) · (1 − σ(z))</div><div class="because">split into two fractions: the first is σ(z) itself; the second is 1 − σ(z)</div></div>

<div v-click class="eqcard rose"><div class="eq big"><span class="m y">σ′(z) = σ(z)·(1 − σ(z))</span></div><div class="because">the beautiful result: the sigmoid's slope is itself times one-minus-itself</div></div>

</div>

<!--
This is the single most reused fact in the deck, so let's derive it once, slowly. Start with sigma of z equals one over one-plus-e-to-the-minus-z, and write it as a quotient u over v, where u is one and v is one plus e-to-the-minus-z. Now apply the quotient rule: d-sigma-dz is v times du minus u times dv, all over v squared. du is zero, because u is the constant one. dv is minus e-to-the-minus-z, from fact two. So we get minus, minus e-to-the-minus-z, over v squared — the two minuses cancel — which is e-to-the-minus-z over one-plus-e-to-the-minus-z, all squared. Now split that into two fractions: one over one-plus-e-to-the-minus-z, times e-to-the-minus-z over one-plus-e-to-the-minus-z. The first fraction is sigma of z itself. The second is one minus sigma of z. And there's the beautiful result: sigma-prime of z equals sigma of z times one minus sigma of z. The sigmoid's slope is itself times one minus itself. We'll use this exact line for every neuron, output and hidden alike.
-->

---
class: slate-deck
---

# Forward — the hidden layer

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">push x through the two hidden neurons</div>

<div class="flex justify-center mt-3">
<svg viewBox="0 0 500 300" style="width:460px;height:auto;max-height:280px">
<g stroke="#9DABA2" stroke-width="2" fill="none" opacity=".45"><line x1="106" y1="150" x2="226" y2="90"/><line x1="106" y1="150" x2="226" y2="210"/></g>
<g stroke="#F5D27A" stroke-width="3" fill="none" opacity=".9"><line x1="106" y1="150" x2="226" y2="90"/><line x1="106" y1="150" x2="226" y2="210"/></g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6"><circle cx="80" cy="150" r="24"/><circle cx="250" cy="90" r="22"/><circle cx="250" cy="210" r="22"/></g>
<text x="80" y="156" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">x</text>
<text x="250" y="96" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₁</text>
<text x="250" y="216" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₂</text>
<text x="150" y="110" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">w₁</text>
<text x="150" y="200" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">w₂</text>
<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2" opacity=".5"><circle cx="420" cy="150" r="22"/></g>
<text x="250" y="288" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">compute a₁ and a₂ from x</text>
</svg>
</div>

<div class="mt-4 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq">z₁ = w₁·x + b₁ &nbsp;&nbsp; a₁ = σ(z₁)</div></div>
<div v-click class="eqcard"><div class="eq">z₂ = w₂·x + b₂ &nbsp;&nbsp; a₂ = σ(z₂)</div></div>
<div v-click class="because">identical pattern, different weights &amp; biases — each hidden neuron is its own (score → squish)</div>
</div>

<!--
Now the forward pass, layer by layer. First the hidden layer. We push x into both hidden neurons. Neuron one: its score z-one is w-one times x plus b-one, and its activation a-one is sigma of z-one. Neuron two: z-two is w-two times x plus b-two, and a-two is sigma of z-two. Same pattern, different weights and biases — each hidden neuron is just its own score-then-squish. After this step we have two numbers, a-one and a-two, sitting in the hidden layer, ready to feed forward.
-->

---
class: slate-deck
---

# Forward — both hidden neurons together

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the whole hidden layer in two lines</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:820px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">z₁ = w₁·x + b₁ &nbsp;,&nbsp; a₁ = σ(z₁)</div></div>

<div class="eqcard"><div class="eq big">z₂ = w₂·x + b₂ &nbsp;,&nbsp; a₂ = σ(z₂)</div></div>

<div v-click class="note-card note-stick" style="max-width:640px"><div class="hd">REMEMBER</div>each <span class="m">z</span> is a plain weighted sum; each <span class="m">a</span> is that sum squished. Nothing here is new — it's the neuron from slide 4, twice.</div>

</div>

<!--
Here are both hidden neurons together, in two lines. Z-one is w-one times x plus b-one, a-one is sigma of z-one. Z-two is w-two times x plus b-two, a-two is sigma of z-two. Remember: each z is a plain weighted sum, and each a is that sum squished. Nothing here is new — it's exactly the neuron from slide four, just written twice. The hidden layer is done.
-->

---
class: slate-deck
---

# Forward — the output neuron ŷ

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the two hidden activations come together into one prediction</div>

<div class="flex justify-center mt-3">
<svg viewBox="0 0 500 300" style="width:460px;height:auto;max-height:280px">
<g stroke="#F5D27A" stroke-width="3" fill="none" opacity=".9"><line x1="274" y1="90" x2="394" y2="150"/><line x1="274" y1="210" x2="394" y2="150"/></g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6"><circle cx="250" cy="90" r="22"/><circle cx="250" cy="210" r="22"/><circle cx="420" cy="150" r="24"/></g>
<text x="250" y="96" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₁</text>
<text x="250" y="216" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₂</text>
<text x="420" y="156" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">ŷ</text>
<text x="345" y="110" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">w₃</text>
<text x="345" y="200" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">w₄</text>
<g fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2" opacity=".5"><circle cx="80" cy="150" r="22"/></g>
<text x="80" y="156" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#9DABA2" opacity=".5">x</text>
<text x="250" y="288" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">combine a₁ and a₂ → ŷ</text>
</svg>
</div>

<div class="mt-4 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq">z₃ = <span class="m y">w₃</span>·a₁ + <span class="m y">w₄</span>·a₂ + b₃</div><div class="because">the output score is a weighted sum of the <b>two</b> hidden activations, plus its bias</div></div>

<div v-click class="eqcard"><div class="eq">ŷ = σ(z₃)</div><div class="because">squish the score → the network's prediction ŷ</div></div>

<div v-click class="eqcard rose"><div class="eq small">forward pass complete: &nbsp; x &nbsp;→&nbsp; (a₁, a₂) &nbsp;→&nbsp; ŷ</div></div>
</div>

<!--
Now the output neuron. Its score z-three is w-three times a-one plus w-four times a-two plus b-three — a weighted sum of the two hidden activations, plus the output bias. Then y-hat, the prediction, is sigma of z-three. That's the forward pass complete: x flows into a-one and a-two, which flow into y-hat. We now have a single number coming out of the network. The next question is whether that number is any good.
-->

---
class: slate-deck
---

# The full forward map

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one picture, every equation — read it left to right</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 500 330" style="width:480px;height:auto;max-height:350px">
<g stroke="#F5D27A" stroke-width="2.6" fill="none" opacity=".8">
<line x1="106" y1="170" x2="226" y2="100"/><line x1="106" y1="170" x2="226" y2="240"/>
<line x1="274" y1="100" x2="394" y2="170"/><line x1="274" y1="240" x2="394" y2="170"/>
</g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6">
<circle cx="80" cy="170" r="24"/><circle cx="250" cy="100" r="22"/><circle cx="250" cy="240" r="22"/><circle cx="420" cy="170" r="24"/>
</g>
<text x="80" y="176" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">x</text>
<text x="250" y="106" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₁</text>
<text x="250" y="246" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₂</text>
<text x="420" y="176" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">ŷ</text>
<text x="80" y="216" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">input</text>
<text x="250" y="74" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">hidden</text>
<text x="420" y="216" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">output</text>
<text x="150" y="126" font-family="Caveat,cursive" style="font-size:15px" fill="#F5D27A">w₁</text>
<text x="150" y="226" font-family="Caveat,cursive" style="font-size:15px" fill="#F5D27A">w₂</text>
<text x="345" y="126" font-family="Caveat,cursive" style="font-size:15px" fill="#F5D27A">w₃</text>
<text x="345" y="226" font-family="Caveat,cursive" style="font-size:15px" fill="#F5D27A">w₄</text>
</svg>
</div>

<div class="mt-4 grid grid-cols-3 gap-3" style="max-width:960px;margin-left:auto;margin-right:auto">
<div class="eqcard"><div class="eq small">z₁=w₁x+b₁<br>a₁=σ(z₁)</div><div class="because">hidden ①</div></div>
<div class="eqcard"><div class="eq small">z₂=w₂x+b₂<br>a₂=σ(z₂)</div><div class="because">hidden ②</div></div>
<div class="eqcard rose"><div class="eq small">z₃=w₃a₁+w₄a₂+b₃<br>ŷ=σ(z₃)</div><div class="because">output</div></div>
</div>

<!--
Here's the whole forward pass in one picture and three boxes. Hidden neuron one: z-one is w-one x plus b-one, a-one is sigma of z-one. Hidden neuron two: z-two is w-two x plus b-two, a-two is sigma of z-two. Output: z-three is w-three a-one plus w-four a-two plus b-three, and y-hat is sigma of z-three. Read it left to right: x becomes a-one and a-two, which become y-hat. That's all the forward pass is. Now: how wrong is y-hat?
-->

---
class: slate-deck
---

# The cost: how wrong is ŷ?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one number, C, that is small when ŷ is close to the target t</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">C = ½·(ŷ − t)²</div></div>

<div v-click class="because"><b>why the square?</b> &nbsp; squaring makes the error always positive — being too big (ŷ > t) and too small (ŷ < t) both cost you, and big errors hurt <i>more</i> than small ones (the square grows faster).</div>

<div v-click class="because"><b>why the ½?</b> &nbsp; purely cosmetic — when we differentiate on the next slide, the power rule brings down a 2, and the ½ cancels it. We get a clean <span class="m">(ŷ − t)</span> instead of <span class="m">2(ŷ − t)</span>. No magic, just tidiness.</div>

<div v-click class="eqcard rose"><div class="eq small">goal of training: nudge the seven knobs until C is as small as possible</div></div>

</div>

<!--
We measure how wrong y-hat is with a single number, the cost C, equal to one-half times y-hat minus t, all squared. Two reasonable questions. Why the square? Because squaring makes the error always positive — being too big, y-hat above t, and too small, y-hat below t, both cost you — and big errors hurt more than small ones, since the square grows faster than the line. Why the one-half? Purely cosmetic. When we differentiate on the next slide, the power rule brings down a 2, and the one-half cancels it, leaving a clean y-hat minus t instead of two times y-hat minus t. No magic, just tidiness. The goal of training is to nudge the seven knobs until C is as small as possible. To do that wisely, we need to know how C changes when each knob moves.
-->

---
class: slate-deck
---

# The slope of the cost at the output

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the very first backward quantity: dC/dŷ</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">C = ½·(ŷ − t)² &nbsp; — treat ŷ as the variable, t as a constant</div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dC</span><span class="den">dŷ</span></span> = ½ · 2 · (ŷ − t) &nbsp; — power rule (fact ①), the ½ and 2 cancel</div></div>

<div v-click class="eqcard rose"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dŷ</span></span> = <span class="m r">ŷ − t</span></div><div class="because">the cost's slope w.r.t. the prediction is just the <b>error</b> — positive if ŷ is too big, negative if too small</div></div>

<div v-click class="because">this is the <b>seed</b> of the whole backward pass: "how much does the cost care about the output?" — answer: exactly how far off the output is.</div>

</div>

<!--
We start the backward pass not at a weight, but at the output itself: how much does the cost change when y-hat changes? That's dC-dy-hat. Treat y-hat as the variable and t as a constant. C is one-half times y-hat-minus-t squared. Differentiate: the power rule brings down a two, giving one-half times two times y-hat minus t — and the one-half and the two cancel. So dC-dy-hat is simply y-hat minus t. The cost's slope with respect to the prediction is just the error itself — positive if y-hat is too big, negative if it's too small. This is the seed of the entire backward pass: how much does the cost care about the output? Exactly how far off the output is.
-->

---
class: slate-deck
---

# The goal of the backward pass

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">for every knob, find "how much does C move when this knob moves?"</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 300" style="width:500px;height:auto;max-height:320px">
<g stroke="#E8A98F" stroke-width="3" fill="none" opacity=".85" stroke-dasharray="7 5">
<line x1="446" y1="170" x2="274" y2="100"/><line x1="446" y1="170" x2="274" y2="240"/>
<line x1="226" y1="100" x2="54" y2="170"/><line x1="226" y1="240" x2="54" y2="170"/>
</g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6">
<circle cx="80" cy="170" r="24"/><circle cx="250" cy="100" r="22"/><circle cx="250" cy="240" r="22"/><circle cx="420" cy="170" r="24"/>
</g>
<text x="80" y="176" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">x</text>
<text x="250" y="106" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₁</text>
<text x="250" y="246" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">a₂</text>
<text x="420" y="176" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">ŷ</text>
<rect x="470" y="150" width="44" height="40" rx="8" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="492" y="176" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#E8A98F">C</text>
<text x="300" y="36" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">backward ←</text>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq small">we want, for every knob: &nbsp; <span class="frac"><span class="num">dC</span><span class="den">dwᵢ</span></span> and <span class="frac"><span class="num">dC</span><span class="den">dbᵢ</span></span></div></div>
<div v-click class="because">C does not depend on the weights <i>directly</i> — only through the chain: weights → z's → activations → ŷ → C. So we use the <span class="pen">chain rule</span> to unwrap that chain, one link at a time, walking left.</div>
</div>

<!--
The goal of the backward pass is this: for every one of the seven knobs, find how much the cost moves when that knob moves — dC-d-w-i and dC-d-b-i for each. The catch is that C does not depend on the weights directly. A weight only affects C through a long chain: the weight changes a score z, which changes an activation, which changes the next thing, and so on, until eventually y-hat changes, which changes C. So we use the chain rule to unwrap that chain one link at a time, walking leftward from the cost. We start nearest the cost, at w-three.
-->

---
class: slate-deck
---

# The chain for w₃

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">w₃ lives inside z₃, which lives inside ŷ, which lives inside C</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 110" style="width:520px;height:auto;max-height:120px">
<rect x="460" y="36" width="52" height="40" rx="9" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="486" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">C</text>
<line x1="458" y1="56" x2="420" y2="56" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch1)"/>
<defs><marker id="bc-ch1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker></defs>
<rect x="360" y="36" width="58" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="389" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">ŷ</text>
<line x1="358" y1="56" x2="320" y2="56" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch1)"/>
<rect x="260" y="36" width="58" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="289" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">z₃</text>
<line x1="258" y1="56" x2="220" y2="56" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch1)"/>
<rect x="160" y="36" width="58" height="40" rx="9" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="189" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">w₃</text>
<text x="189" y="96" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">the knob</text>
<text x="240" y="24" font-family="Caveat,cursive" style="font-size:14px" fill="#E8A98F">read right → left</text>
</svg>
</div>

<div class="mt-4 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dw₃</span></span> = <span class="frac"><span class="num">dC</span><span class="den">dŷ</span></span> · <span class="frac"><span class="num">dŷ</span><span class="den">dz₃</span></span> · <span class="frac"><span class="num">dz₃</span><span class="den">dw₃</span></span></div></div>
<div v-click class="because">three local slopes, multiplied — exactly the chain rule from slide 8. We compute each factor in turn over the next three slides.</div>
</div>

<!--
Zoom in on w-three. It sits deep inside the cost. Changing w-three changes z-three, because z-three is w-three times a-one plus the rest. Changing z-three changes y-hat, because y-hat is sigma of z-three. Changing y-hat changes C. So, reading right to left, dC-d-w-three equals dC-d-y-hat times d-y-hat-d-z-three times d-z-three-d-w-three — three local slopes, multiplied. That is exactly the chain rule from slide eight. We'll compute each of the three factors in turn over the next three slides, then multiply them.
-->

---
class: slate-deck
---

# Factor 1 — dC/dŷ

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the first link of the chain: how C reacts to the output</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:820px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq small">from two slides ago — differentiate C = ½(ŷ − t)² w.r.t. ŷ</div></div>

<div class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dŷ</span></span> = <span class="m r">ŷ − t</span></div><div class="because">power rule; the ½ and 2 cancel — this is just the <b>error</b></div></div>

<div v-click class="eqcard rose"><div class="eq small"><span class="ldot" style="background:#E8A98F"></span>factor 1 (rose) = the error ŷ − t</div></div>

</div>

<!--
Factor one is dC-d-y-hat, which we already computed two slides ago. Differentiate C equals one-half y-hat-minus-t squared with respect to y-hat: the power rule brings down a two, the one-half cancels it, and we get y-hat minus t — just the error. This is our first chain-rule factor, colored rose.
-->

---
class: slate-deck
---

# Factor 2 — dŷ/dz₃

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">how the prediction reacts to its own pre-activation — the sigmoid derivative</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">ŷ = σ(z₃) &nbsp; → &nbsp; <span class="frac"><span class="num">dŷ</span><span class="den">dz₃</span></span> = σ′(z₃)</div></div>

<div v-click class="eqcard"><div class="eq">σ′(z₃) = σ(z₃)·(1 − σ(z₃)) = <span class="m y">ŷ·(1 − ŷ)</span></div><div class="because">the sigmoid-derivative result from slide 9 — and since ŷ = σ(z₃), we write it directly in terms of ŷ</div></div>

<div v-click class="eqcard rose"><div class="eq small"><span class="ldot" style="background:#F5D27A"></span>factor 2 (yellow) = ŷ·(1 − ŷ)</div></div>

</div>

<!--
Factor two is d-y-hat-d-z-three — how the prediction reacts to its own pre-activation. Since y-hat is sigma of z-three, this derivative is sigma-prime of z-three. From slide nine, sigma-prime of z-three is sigma of z-three times one minus sigma of z-three. But sigma of z-three is just y-hat. So we can write it directly in terms of y-hat: y-hat times one minus y-hat. This is our second chain-rule factor, colored yellow.
-->

---
class: slate-deck
---

# Factor 3 — dz₃/dw₃

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">how the output score reacts to its own weight — the easy one</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">z₃ = <span class="m y">w₃</span>·a₁ + w₄·a₂ + b₃</div><div class="because">differentiate with respect to w₃ — every other term is a constant and vanishes</div></div>

<div v-click class="eqcard"><div class="eq big"><span class="frac"><span class="num">dz₃</span><span class="den">dw₃</span></span> = <span class="m w">a₁</span></div><div class="because">the slope of z₃ w.r.t. w₃ is just the input that w₃ multiplies — the hidden activation a₁</div></div>

<div v-click class="eqcard rose"><div class="eq small"><span class="ldot" style="background:#F2EFE4"></span>factor 3 (white) = a₁</div></div>

</div>

<!--
Factor three is d-z-three-d-w-three, and it's the easy one. Z-three is w-three times a-one plus w-four times a-two plus b-three. Differentiate with respect to w-three: w-four, a-two, and b-three are all constants here, so they vanish, and the derivative of w-three times a-one with respect to w-three is just a-one. The slope of z-three with respect to w-three is simply the input that w-three multiplies — the hidden activation a-one. This is our third chain-rule factor, colored white.
-->

---
class: slate-deck
---

# Multiply them: dC/dw₃

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">three local slopes, multiplied — the first complete weight gradient</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:900px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dw₃</span></span> = <span class="m r">(ŷ − t)</span> · <span class="m y">ŷ(1 − ŷ)</span> · <span class="m w">a₁</span></div></div>

<div v-click class="because"><span class="ldot" style="background:#E8A98F"></span>error &nbsp; × &nbsp; <span class="ldot" style="background:#F5D27A"></span>sigmoid slope &nbsp; × &nbsp; <span class="ldot" style="background:#F2EFE4"></span>input from the previous layer</div>

<div v-click class="eqcard rose"><div class="eq">read it as a sentence: <b>"nudge w₃ in proportion to its input a₁, scaled by how wrong the output is and by how squishable it is."</b></div></div>

<div v-click class="note-card note-stick" style="max-width:700px"><div class="hd">THAT'S ONE GRADIENT</div>Of seven. Same recipe for every weight — only the "input from the previous layer" changes. This is the whole pattern already.</div>

</div>

<!--
Now multiply the three factors. Dc-d-w-three equals y-hat-minus-t — the error, rose — times y-hat times one-minus-y-hat — the sigmoid slope, yellow — times a-one — the input from the previous layer, white. Read it as a sentence: nudge w-three in proportion to its input a-one, scaled by how wrong the output is and by how squishable the output is. That is one complete weight gradient — the first of seven. The same recipe works for every weight; only the "input from the previous layer" changes. The whole pattern is already here.
-->

---
class: slate-deck
---

# The output error signal δ₃

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the first two factors always travel together — give them a name</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big"><span class="m r">(ŷ − t)</span> · <span class="m y">ŷ(1 − ŷ)</span></div><div class="because">the error × the sigmoid slope at the output — the part that does <b>not</b> depend on which weight we came in through</div></div>

<div v-click class="eqcard"><div class="eq">name it <b>δ₃</b> &nbsp; — &nbsp; "the error signal at the output neuron"</div></div>

<div v-click class="eqcard rose"><div class="eq big">δ₃ = (ŷ − t)·ŷ(1 − ŷ) = <span class="frac"><span class="num">dC</span><span class="den">dz₃</span></span></div><div class="because">δ₃ is exactly "how much the cost cares about z₃" — the backward message arriving at the output neuron</div></div>

<div v-click class="because">now every output-layer weight gradient is just <b>δ₃ × (its input)</b>. Two more weights and one bias, on the next slide.</div>

</div>

<!--
Look at the first two factors — y-hat-minus-t times y-hat times one-minus-y-hat. Notice they do not depend on which weight we came in through; they only depend on the output. So we give that product a name: delta-three, the error signal at the output neuron. Delta-three equals y-hat-minus-t times y-hat times one-minus-y-hat, and it's exactly dC-d-z-three — how much the cost cares about z-three, the backward message arriving at the output neuron. Now every output-layer weight gradient is just delta-three times that weight's input. Let's knock out the remaining output weights and the bias.
-->

---
class: slate-deck
---

# The rest of the output layer

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">same δ₃, different inputs — w₄, w₂'s... and the bias b₃</div>

<div class="mt-5 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">z₃ = w₃·a₁ + w₄·a₂ + b₃ &nbsp; — the only thing that changes between weights is <i>which input</i></div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dC</span><span class="den">dw₄</span></span> = δ₃ · <span class="m w">a₂</span> &nbsp;&nbsp; (dz₃/dw₄ = a₂)</div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dC</span><span class="den">db₃</span></span> = δ₃ · <span class="m w">1</span> = δ₃ &nbsp;&nbsp; (dz₃/db₃ = 1 — the bias's "input" is always 1)</div></div>

<div v-click class="eqcard rose"><div class="eq small">dC/dw₃ = δ₃·a₁ &nbsp;·&nbsp; dC/dw₄ = δ₃·a₂ &nbsp;·&nbsp; dC/db₃ = δ₃</div><div class="because">the whole output layer, done — one error signal δ₃, three results</div></div>

</div>

<!--
The output score is z-three equals w-three a-one plus w-four a-two plus b-three. The only thing that changes between the three knobs is which input each one multiplies. So dC-d-w-four is delta-three times a-two, since d-z-three-d-w-four is a-two. And dC-d-b-three is delta-three times one — because the bias's "input" is always the constant one — so dC-d-b-three is just delta-three itself. There's the whole output layer in one line: dC-d-w-three is delta-three a-one, dC-d-w-four is delta-three a-two, dC-d-b-three is delta-three. One error signal, three results. Now we go deeper, into the hidden layer.
-->

---
class: slate-deck
---

# Into the hidden layer — the chain is longer

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">w₁ is one more link away from C</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 540 120" style="width:520px;height:auto;max-height:130px">
<rect x="478" y="40" width="50" height="40" rx="9" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="503" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:17px" fill="#E8A98F">C</text>
<line x1="476" y1="60" x2="440" y2="60" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch2)"/>
<defs><marker id="bc-ch2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker></defs>
<rect x="382" y="40" width="54" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="409" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">ŷ</text>
<line x1="380" y1="60" x2="344" y2="60" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch2)"/>
<rect x="286" y="40" width="54" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="313" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">z₃</text>
<line x1="284" y1="60" x2="248" y2="60" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch2)"/>
<rect x="190" y="40" width="54" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="217" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">a₁</text>
<line x1="188" y1="60" x2="152" y2="60" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch2)"/>
<rect x="94" y="40" width="54" height="40" rx="9" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="121" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">z₁</text>
<line x1="92" y1="60" x2="56" y2="60" stroke="#9DABA2" stroke-width="2" marker-end="url(#bc-ch2)"/>
<rect x="6" y="40" width="48" height="40" rx="9" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="30" y="66" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">w₁</text>
<text x="30" y="100" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">the knob</text>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3">
<div class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dw₁</span></span> = <span class="frac"><span class="num">dC</span><span class="den">da₁</span></span> · <span class="frac"><span class="num">da₁</span><span class="den">dz₁</span></span> · <span class="frac"><span class="num">dz₁</span><span class="den">dw₁</span></span></div></div>
<div v-click class="because">the first two links — dC/dŷ and dŷ/dz₃ — we already folded into <b>δ₃ = dC/dz₃</b>. So the chain really starts at <b>dC/da₁ = δ₃ · (dz₃/da₁)</b>.</div>
</div>

<!--
Now the hidden weights, which are one link further from C. Take w-one. Its chain is longer: w-one is inside z-one, inside a-one, inside z-three, inside y-hat, inside C. So dC-d-w-one equals dC-d-a-one times d-a-one-d-z-one times d-z-one-d-w-one. But here's the trick that makes backprop cheap: the first two links of that chain — dC-d-y-hat and d-y-hat-d-z-three — we already folded into delta-three, which is dC-d-z-three. So instead of starting all the way back at C, the hidden chain really starts at dC-d-a-one, which is delta-three times d-z-three-d-a-one. We reuse the work we already did. That reuse is the entire reason backprop is fast.
-->

---
class: slate-deck
---

# Push the error back through w₃ — dC/da₁

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">how much does the cost care about the hidden activation a₁?</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">z₃ = w₃·a₁ + w₄·a₂ + b₃ &nbsp; → &nbsp; <span class="frac"><span class="num">dz₃</span><span class="den">da₁</span></span> = <span class="m y">w₃</span></div><div class="because">a₁ enters the output only through the w₃ edge, so the slope is just w₃</div></div>

<div v-click class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">da₁</span></span> = <span class="frac"><span class="num">dC</span><span class="den">dz₃</span></span> · <span class="frac"><span class="num">dz₃</span><span class="den">da₁</span></span> = <span class="m r">δ₃</span> · <span class="m y">w₃</span></div></div>

<div v-click class="because">the output's error signal δ₃ is <i>pushed back</i> through the weight w₃ to become the hidden neuron's share of the blame. This is "backpropagation" in one move.</div>

</div>

<!--
To find dC-d-a-one — how much the cost cares about the hidden activation a-one — ask how a-one enters the output. Z-three is w-three a-one plus w-four a-two plus b-three, so a-one enters only through the w-three edge, and d-z-three-d-a-one is just w-three. Then dC-d-a-one is dC-d-z-three times d-z-three-d-a-one, which is delta-three times w-three. Read that carefully: the output's error signal delta-three is pushed back through the weight w-three to become the hidden neuron's share of the blame. That single move — push the error back through the weights — is literally where the word "backpropagation" comes from.
-->

---
class: slate-deck
---

# The hidden error signal δ₁

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">finish the hidden neuron's chain — its own σ' — and name the result</div>

<div class="mt-5 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq"><span class="frac"><span class="num">da₁</span><span class="den">dz₁</span></span> = σ′(z₁) = <span class="m y">a₁(1 − a₁)</span></div><div class="because">a₁ = σ(z₁), so this is the sigmoid derivative again (slide 9), written in terms of a₁</div></div>

<div v-click class="eqcard"><div class="eq big">δ₁ = <span class="frac"><span class="num">dC</span><span class="den">dz₁</span></span> = <span class="frac"><span class="num">dC</span><span class="den">da₁</span></span> · <span class="frac"><span class="num">da₁</span><span class="den">dz₁</span></span> = <span class="m r">δ₃·w₃</span> · <span class="m y">a₁(1 − a₁)</span></div></div>

<div v-click class="eqcard rose"><div class="eq">δ₁ = δ₃ · w₃ · a₁(1 − a₁)</div><div class="because">the hidden neuron's error signal = (error pushed back from the output) × (this neuron's own sigmoid slope)</div></div>

<div v-click class="because">compare with δ₃ = (ŷ − t)·ŷ(1 − ŷ): <b>same shape</b> — "blame from ahead" × "own σ'". The pattern is repeating.</div>

</div>

<!--
We finish the hidden neuron's chain. D-a-one-d-z-one is sigma-prime of z-one, which by the slide-nine result is a-one times one-minus-a-one — the sigmoid derivative again, written in terms of a-one. Now multiply: delta-one, which is dC-d-z-one, equals dC-d-a-one times d-a-one-d-z-one, which is delta-three times w-three times a-one times one-minus-a-one. So delta-one equals delta-three times w-three times a-one times one-minus-a-one. The hidden neuron's error signal is the error pushed back from the output, times this neuron's own sigmoid slope. Compare that to delta-three, which was y-hat-minus-t times y-hat times one-minus-y-hat: same shape — blame from ahead, times own sigma-prime. The pattern is already repeating.
-->

---
class: slate-deck
---

# The hidden weight gradient — dC/dw₁

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one last link: how z₁ reacts to w₁</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">z₁ = w₁·x + b₁ &nbsp; → &nbsp; <span class="frac"><span class="num">dz₁</span><span class="den">dw₁</span></span> = <span class="m w">x</span></div><div class="because">same as the output layer: the slope w.r.t. a weight is the input that weight multiplies — here, x</div></div>

<div v-click class="eqcard"><div class="eq big"><span class="frac"><span class="num">dC</span><span class="den">dw₁</span></span> = δ₁ · <span class="m w">x</span> = <span class="m r">δ₃·w₃·a₁(1 − a₁)</span> · x</div></div>

<div v-click class="eqcard rose"><div class="eq small">same recipe as the output layer: <b>error signal × the weight's input</b></div><div class="because">the only difference: the "error signal" here is δ₁, which itself had to be assembled by pushing δ₃ back through w₃</div></div>

</div>

<!--
One last link. Z-one is w-one times x plus b-one, so d-z-one-d-w-one is x — the input that w-one multiplies, exactly like the output layer. Now the full hidden weight gradient: dC-d-w-one is delta-one times x, which is delta-three times w-three times a-one times one-minus-a-one, all times x. Same recipe as the output layer — error signal times the weight's input. The only difference is that the error signal here, delta-one, had to be assembled first by pushing delta-three back through w-three. That assembly step is the whole extra cost of going one layer deeper.
-->

---
class: slate-deck
---

# The rest of the hidden layer

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">mirror everything for the second hidden neuron, and the biases</div>

<div class="mt-5 flex flex-col items-center gap-3" style="max-width:900px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq small">by symmetry (swap 1↔2 and w₃↔w₄):</div></div>

<div v-click class="eqcard"><div class="eq">δ₂ = δ₃ · w₄ · a₂(1 − a₂)</div><div class="because">the second hidden neuron's error signal — blame pushed back through w₄, times a₂'s own σ'</div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dC</span><span class="den">dw₂</span></span> = δ₂ · x &nbsp;&nbsp;,&nbsp;&nbsp; <span class="frac"><span class="num">dC</span><span class="den">db₂</span></span> = δ₂</div></div>

<div v-click class="eqcard"><div class="eq"><span class="frac"><span class="num">dC</span><span class="den">db₁</span></span> = δ₁ &nbsp;&nbsp; (a bias gradient is always just that neuron's δ)</div></div>

<div v-click class="eqcard rose"><div class="eq small">all seven knobs now have a gradient:</div><div class="eq small">w₃:δ₃a₁ &nbsp;·&nbsp; w₄:δ₃a₂ &nbsp;·&nbsp; b₃:δ₃ &nbsp;·&nbsp; w₁:δ₁x &nbsp;·&nbsp; w₂:δ₂x &nbsp;·&nbsp; b₁:δ₁ &nbsp;·&nbsp; b₂:δ₂</div></div>

</div>

<!--
By symmetry, the second hidden neuron mirrors the first: swap subscripts one and two, and swap w-three for w-four. So delta-two is delta-three times w-four times a-two times one-minus-a-two — blame pushed back through w-four, times a-two's own sigmoid slope. Then dC-d-w-two is delta-two times x, and dC-d-b-two is delta-two. And dC-d-b-one is delta-one — a bias gradient is always just that neuron's delta. Now all seven knobs have a gradient. The output layer: w-three is delta-three a-one, w-four is delta-three a-two, b-three is delta-three. The hidden layer: w-one is delta-one x, w-two is delta-two x, b-one is delta-one, b-two is delta-two. The entire backward pass, done by hand.
-->

---
class: slate-deck
---

# The repeating recipe

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">everything above was one pattern, said twice</div>

<div class="mt-6 flex flex-col items-center gap-4" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click class="eqcard"><div class="eq"><b>① error signal at a layer:</b> &nbsp; δ = (blame from the layer ahead) × σ′(z)</div><div class="because">at the output, "blame from ahead" is (ŷ − t); at a hidden layer, it's the next layer's δ's pushed back through the weights</div></div>

<div v-click class="eqcard"><div class="eq"><b>② weight gradient:</b> &nbsp; <span class="frac"><span class="num">dC</span><span class="den">dw</span></span> = δ × (the input that w multiplies)</div><div class="because">output weights: δ₃ × {a₁, a₂}; hidden weights: δ₁, δ₂ × x</div></div>

<div v-click class="eqcard"><div class="eq"><b>③ bias gradient:</b> &nbsp; <span class="frac"><span class="num">dC</span><span class="den">db</span></span> = δ</div><div class="because">because a bias's "input" is always 1</div></div>

<div v-click class="eqcard rose"><div class="eq small">④ push δ back to the previous layer: &nbsp; dC/da = δ × w &nbsp; — and that becomes the next layer's "blame from ahead". Repeat.</div></div>

</div>

<!--
Step back and look at what we just did. It's one pattern, said twice. One: the error signal at a layer is the blame from the layer ahead, times the sigmoid slope at this layer. At the output, the blame from ahead is y-hat-minus-t. At a hidden layer, it's the next layer's deltas pushed back through the weights. Two: a weight gradient is delta times the input that the weight multiplies — the output weights are delta-three times a-one or a-two, the hidden weights are delta-one or delta-two times x. Three: a bias gradient is just delta, because a bias's "input" is always one. And four: push delta back to the previous layer — dC-d-a is delta times w — and that becomes the next layer's "blame from ahead." Repeat. That four-step recipe is the whole algorithm, for any depth.
-->

---
class: slate-deck
---

# The update — gradient descent

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">now we actually move the knobs, opposite to the gradient</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">w ← w − η · <span class="frac"><span class="num">dC</span><span class="den">dw</span></span> &nbsp;&nbsp;,&nbsp;&nbsp; b ← b − η · <span class="frac"><span class="num">dC</span><span class="den">db</span></span></div></div>

<div v-click class="because">η (eta) is the <b>learning rate</b> — a small dial that sets the step size. Too big and we overshoot; too small and we crawl.</div>

<div v-click class="eqcard"><div class="eq">e.g. &nbsp;w₃ ← w₃ − η · (δ₃ · a₁)</div><div class="because">if δ₃·a₁ is positive, the cost rises as w₃ rises — so we <i>subtract</i> to push it down</div></div>

<div v-click class="eqcard rose"><div class="eq small">why the minus? &nbsp; the gradient points <i>uphill</i>; we want to go <i>down</i>, so we step opposite to it.</div></div>

<div v-click class="because">after this nudge, C is (a little) smaller. Do it again. And again.</div>

</div>

<!--
Now we actually move the knobs. The update rule: w becomes w minus eta times dC-d-w, and b becomes b minus eta times dC-d-b. Eta is the learning rate — a small dial that sets the step size. Too big and we overshoot the minimum; too small and we crawl. For example, w-three becomes w-three minus eta times delta-three a-one. If delta-three a-one is positive, the cost rises as w-three rises, so we subtract to push it down. Why the minus sign? Because the gradient points uphill, and we want to go down, so we step opposite to it. After this nudge, the cost is a little smaller. Do it again. And again. That's learning.
-->

---
class: slate-deck
---

# One full training step

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">forward (yellow), backward (rose), update — the whole loop, once</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 560 200" style="width:540px;height:auto;max-height:210px">
<defs>
<marker id="bc-lp1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="bc-lp2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="bc-lp3" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
</defs>
<rect x="30" y="70" width="150" height="60" rx="12" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.4"/>
<text x="105" y="98" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F5D27A">FORWARD</text>
<text x="105" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">x → a₁,a₂ → ŷ</text>
<line x1="182" y1="100" x2="222" y2="100" stroke="#F5D27A" stroke-width="2.6" marker-end="url(#bc-lp1)"/>

<rect x="226" y="70" width="150" height="60" rx="12" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.4"/>
<text x="301" y="98" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">BACKWARD</text>
<text x="301" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">C → δ₃ → δ₁,δ₂ → grads</text>
<line x1="378" y1="100" x2="418" y2="100" stroke="#E8A98F" stroke-width="2.6" marker-end="url(#bc-lp2)"/>

<rect x="422" y="70" width="120" height="60" rx="12" fill="rgba(242,239,228,.04)" stroke="#9DABA2" stroke-width="2.4"/>
<text x="482" y="98" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">UPDATE</text>
<text x="482" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">w ← w − η·dC/dw</text>

<path d="M482 132 C 482 175 105 175 105 132" fill="none" stroke="#9DABA2" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#bc-lp3)"/>
<text x="293" y="172" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#9DABA2">repeat for the next example</text>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-2">
<div v-click class="because"><b>forward</b> computes every z and a (and ŷ, C) — pure arithmetic, left to right.</div>
<div v-click class="because"><b>backward</b> reuses those a's and z's to build δ's, then multiplies — no re-computation of the forward pass.</div>
<div v-click class="because"><b>update</b> moves every knob a hair. Then we feed in the next example and loop.</div>
</div>

<!--
Here is one full training step as a loop. Forward: compute every z and a, and y-hat and C — pure arithmetic, left to right. Backward: reuse those a's and z's we just computed to build the deltas, then multiply to get the gradients — crucially, we do not recompute the forward pass; the activations are saved and reused. Update: move every knob a hair opposite its gradient. Then we feed in the next example and go around again. Forward, backward, update — forward, backward, update — that's the heartbeat of training.
-->

---
class: slate-deck
---

# All the examples — stochastic gradient descent

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one example is one opinion; the network needs all of them</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq">true gradient = average of <span class="frac"><span class="num">dC</span><span class="den">dw</span></span> over <b>all</b> training examples</div></div>

<div v-click class="because">but computing that over the whole dataset, every single step, is far too slow.</div>

<div v-click class="eqcard"><div class="eq">shortcut: shuffle the data, take a <b>mini-batch</b> (say 100 examples), average their gradients, take one step. Repeat.</div></div>

<div v-click class="eqcard rose"><div class="eq small">each step is an approximation — not the exact downhill direction — but 100× faster, and after many steps every example has had its say.</div></div>

<div v-click class="because">a drunk man stumbling, taking quick steps, instead of a careful man taking one slow perfect step. This is <b>stochastic gradient descent</b>.</div>

</div>

<!--
Everything so far used one training example. But the true gradient is the average of dC-d-w over all training examples — and computing that over the whole dataset, every single step, is far too slow. The shortcut: shuffle the data, grab a mini-batch of, say, a hundred examples, average their gradients, and take one step. Repeat. Each step is an approximation, not the exact downhill direction, but it's a hundred times faster, and after many steps every example has had its say. A drunk man stumbling with quick steps, instead of a careful man taking one slow perfect step. That's stochastic gradient descent.
-->

---
class: slate-deck
---

# Generalize — the forward pass, in matrix form

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">same equations, written for a whole layer at once</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:900px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">z<sup>(l)</sup> = W<sup>(l)</sup> a<sup>(l−1)</sup> + b<sup>(l)</sup></div><div class="because">layer l's scores = a matrix of weights times the previous layer's activations, plus a bias vector</div></div>

<div v-click class="eqcard"><div class="eq big">a<sup>(l)</sup> = σ(z<sup>(l)</sup>)</div><div class="because">apply the sigmoid to every entry — that's our "σ(·)" from slide 4, element-wise</div></div>

<div v-click class="eqcard rose"><div class="eq small">on our tiny net: l=1 gives z₁=w₁x+b₁ ; l=2 gives z₃=w₃a₁+w₄a₂+b₃ — the matrix form is exactly what we wrote, just stacked</div></div>

</div>

<!--
Now we generalize, so the same idea reads for a network of any size. The forward pass, in matrix form: z at layer l equals the weight matrix W at layer l, times the activations of the previous layer, plus the bias vector b at layer l. Then a at layer l is sigma applied to z at layer l, element by element. On our tiny network, layer one gives z-one equals w-one x plus b-one, and layer two gives z-three equals w-three a-one plus w-four a-two plus b-three — the matrix form is exactly what we wrote by hand, just stacked into vectors and matrices.
-->

---
class: slate-deck
---

# Generalize — the output error δ<sup>(L)</sup>

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the seed, for a whole output layer at once</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:900px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">δ<sup>(L)</sup> = (a<sup>(L)</sup> − t) ⊙ σ′(z<sup>(L)</sup>)</div></div>

<div v-click class="because"><b>⊙</b> (circle-times) means "multiply element-wise" — each output neuron gets its own error × its own σ'</div>

<div v-click class="because">this is exactly our δ₃ = (ŷ − t)·ŷ(1 − ŷ), now written for every output neuron at once. a<sup>(L)</sup> is the vector of ŷ's; t is the vector of targets.</div>

<div v-click class="eqcard rose"><div class="eq small">first of the four famous backprop equations — the seed of the backward pass</div></div>

</div>

<!--
The output error, for a whole output layer at once: delta at the last layer L equals a at L minus t, circle-times sigma-prime of z at L. The circle-times means multiply element-wise — each output neuron gets its own error times its own sigmoid slope. This is exactly our delta-three, y-hat-minus-t times y-hat times one-minus-y-hat, now written for every output neuron simultaneously. A at L is the vector of y-hats, t is the vector of targets. This is the first of the four famous backprop equations — the seed of the backward pass.
-->

---
class: slate-deck
---

# Generalize — push δ back a layer

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the heart of backprop, in one line</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:920px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big">δ<sup>(l)</sup> = ( (W<sup>(l+1)</sup>)<sup>T</sup> · δ<sup>(l+1)</sup> ) ⊙ σ′(z<sup>(l)</sup>)</div></div>

<div v-click class="because">read it: take the next layer's error δ<sup>(l+1)</sup>, push it back through the <i>transposed</i> weights W<sup>(l+1)T</sup>, then multiply by this layer's own σ'</div>

<div v-click class="eqcard"><div class="eq small">on our net: δ₁ = (w₃ · δ₃) ⊙ a₁(1 − a₁) — that's exactly δ₃·w₃·a₁(1−a₁). The transpose just routes each δ to the neuron(s) it connects to.</div></div>

<div v-click class="eqcard rose"><div class="eq small">second of the four equations — and the one that makes backprop <b>cheap</b>: each layer's δ is built from the layer ahead's δ, reusing saved z's. No recomputation.</div></div>

</div>

<!--
The heart of backprop in one line: delta at layer l equals the transposed weight matrix of the next layer, times delta of the next layer, circle-times sigma-prime of z at this layer. Read it: take the next layer's error, push it back through the transposed weights, then multiply by this layer's own sigmoid slope. On our network, delta-one is w-three times delta-three, circle-times a-one times one-minus-a-one — which is exactly delta-three w-three a-one one-minus-a-one. The transpose just routes each delta to the neurons it connects to. This is the second of the four equations, and the one that makes backprop cheap: each layer's delta is built from the layer ahead's delta, reusing the z's we saved during the forward pass. No recomputation.
-->

---
class: slate-deck
---

# Generalize — the gradients

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">once you have the δ's, the gradients are immediate</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:920px;margin-left:auto;margin-right:auto">

<div class="eqcard"><div class="eq big"><span class="frac"><span class="num">∂C</span><span class="den">∂W<sup>(l)</sup></span></span> = δ<sup>(l)</sup> · (a<sup>(l−1)</sup>)<sup>T</sup></div><div class="because">each weight's gradient = its δ × the activation that fed it — an outer product across the whole layer</div></div>

<div v-click class="eqcard"><div class="eq big"><span class="frac"><span class="num">∂C</span><span class="den">∂b<sup>(l)</sup></span></span> = δ<sup>(l)</sup></div><div class="because">a bias gradient is just that neuron's δ — the bias "input" is 1</div></div>

<div v-click class="eqcard rose"><div class="eq small">on our net: dC/dw₃ = δ₃·a₁ , dC/dw₁ = δ₁·x , dC/db₃ = δ₃ — every gradient we computed by hand is here.</div></div>

<div v-click class="because">these are the third and fourth of the four equations. Together with the update w ← w − η·∂C/∂w, that is <b>all of backpropagation</b>.</div>

</div>

<!--
Once you have the deltas, the gradients are immediate. The weight gradient at layer l is delta at l times the transpose of the activations that fed it — an outer product across the whole layer. Each weight's gradient is its delta times the activation that fed it. The bias gradient at layer l is just delta at l — because the bias "input" is one. On our network, dC-d-w-three is delta-three a-one, dC-d-w-one is delta-one x, dC-d-b-three is delta-three — every gradient we computed by hand appears here. These are the third and fourth of the four equations. Together with the update, w becomes w minus eta times the gradient, that is all of backpropagation.
-->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8">
<svg viewBox="0 0 250 300" class="bc-prof" style="width:150px;height:180px">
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
<h1 style="font-size:2rem">The whole thing, on one card</h1>
<div class="sl-box mt-3" style="max-width:640px"><b>Forward</b>: <span class="m">z=w·a+b</span>, <span class="m">a=σ(z)</span>. &nbsp; <b>Cost</b>: <span class="m">C=½(ŷ−t)²</span>. &nbsp; <b>Seed</b>: <span class="m">δ<sup>L</sup>=(a<sup>L</sup>−t)⊙σ′(z<sup>L</sup>)</span>. &nbsp; <b>Back</b>: <span class="m">δ<sup>l</sup>=(W<sup>l+1T</sup>δ<sup>l+1</sup>)⊙σ′(z<sup>l</sup>)</span>. &nbsp; <b>Grads</b>: <span class="m">∂C/∂W=δ·a<sup>T</sup></span>, <span class="m">∂C/∂b=δ</span>. &nbsp; <b>Update</b>: <span class="m">w←w−η·∂C/∂w</span>. That's backprop.</div>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">YOUR TURN</div>Pick one weight on the tiny net and re-derive <span class="m">dC/dw</span> from scratch. If you can do <span class="m">w₁</span>, you can do any weight in any network — it's the same four moves. <span class="pen">Like &amp; subscribe</span> for more math built up from zero.</div>
</div>

<!--
Here is the whole thing on one card. Forward: z is w times a plus b, a is sigma of z. Cost: C is one-half y-hat-minus-t squared. The seed: delta at the output is a-minus-t, element-wise times sigma-prime. Backprop: delta at layer l is the transposed weights of the next layer times delta of the next layer, element-wise times sigma-prime here. Gradients: the weight gradient is delta times a-transpose, the bias gradient is just delta. Update: w becomes w minus eta times the gradient. That's backpropagation — all of it. Your turn: pick one weight on the tiny network and re-derive dC-d-w from scratch. If you can do w-one, you can do any weight in any network — it's the same four moves. Like and subscribe for more math built up from zero.
-->