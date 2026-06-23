---
theme: default
title: "Backpropagation — Who's to Blame?"
info: |
  ## Backpropagation — Who's to Blame?
  An original intuitive walkthrough. Not 3b1b's "follow one example" and not the
  calculus derivation — this deck frames backpropagation as the CREDIT-ASSIGNMENT
  problem: when the network is wrong, which of its ~13,000 knobs are to blame, and
  how much? The unifying idea — "blame = wiggle = sensitivity" — and the move that
  makes the whole thing click: compute the blame ONCE at the output, then pass it
  BACKWARD along the same wires the data came in on, splitting and scaling it by
  the weights and gating it by each neuron's responsiveness (σ'). One backward
  sweep reusing the saved forward activations gives you every gradient at once —
  the real reason backprop is fast. Then average the blame over all examples to
  get the true gradient, and approximate it with mini-batches (SGD). Ends on "when
  blame gets stuck" (saturation / dead inputs → why learning stalls, and why ReLU
  helps). Slate (chalkboard) theme — same as react-detective. Einstein professor
  = guide; a 2→3→2 network = subject. Visual language: yellow = data forward,
  rose = blame backward. One frame per reveal.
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
<h1 style="font-size:2.9rem">Backpropagation — <span class="sl-rose">who's to blame?</span></h1>
<div class="sl-dim mt-1" style="font-size:1.15rem">how a network learns from its mistakes — told as a <i>credit-assignment</i> problem</div>
</div>

<div class="mt-5 flex justify-center items-end gap-8">
<svg viewBox="0 0 250 300" class="bb-prof" style="width:140px;height:168px">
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

<svg viewBox="0 0 600 320" class="bb-net" style="width:330px;height:176px">
<g stroke="#F5D27A" stroke-width="1.4" fill="none" opacity=".55">
<line x1="102" y1="120" x2="256" y2="80"/><line x1="102" y1="120" x2="256" y2="180"/><line x1="102" y1="120" x2="256" y2="280"/>
<line x1="102" y1="250" x2="256" y2="80"/><line x1="102" y1="250" x2="256" y2="180"/><line x1="102" y1="250" x2="256" y2="280"/>
<line x1="304" y1="80" x2="458" y2="135"/><line x1="304" y1="80" x2="458" y2="225"/>
<line x1="304" y1="180" x2="458" y2="135"/><line x1="304" y1="180" x2="458" y2="225"/>
<line x1="304" y1="280" x2="458" y2="135"/><line x1="304" y1="280" x2="458" y2="225"/>
</g>
<g stroke="#E8A98F" stroke-width="1.4" fill="none" opacity=".5" stroke-dasharray="4 4">
<line x1="458" y1="135" x2="304" y2="80"/><line x1="458" y1="225" x2="304" y2="180"/>
<line x1="256" y1="80" x2="102" y2="120"/>
</g>
<g fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="2.2">
<circle cx="80" cy="120" r="18"/><circle cx="80" cy="250" r="18"/>
<circle cx="280" cy="80" r="20"/><circle cx="280" cy="180" r="20"/><circle cx="280" cy="280" r="20"/>
<circle cx="480" cy="135" r="20" stroke="#E8A98F"/><circle cx="480" cy="225" r="20" stroke="#E8A98F"/>
</g>
</svg>
</div>

<div class="mt-3 flex justify-center gap-6">
<span class="bb-leg fwd"><span class="d"></span> data flows forward</span>
<span class="bb-leg back"><span class="d"></span> blame flows back</span>
</div>

<div v-click class="mt-4 flex justify-center">
<div class="note-card note-stick" style="max-width:700px"><div class="hd">THE ONE QUESTION</div>A wrong answer is a <span class="pen">crime</span>. The network has ~13,000 knobs (weights &amp; biases). Backpropagation is the algorithm that figures out <span class="pen">which knobs are to blame, and how much</span> — so each one knows how to nudge itself.</div>
</div>

<!--
Backpropagation is how a neural network actually learns from its mistakes — and there's a single question hiding underneath all the calculus. When the network gives a wrong answer, that's a crime. It has roughly thirteen thousand knobs — weights and biases — and the question is: which of them are to blame, and by how much? Backpropagation is the algorithm that answers that. This deck builds the intuition with no notation-chasing: blame flows backward along the same wires the data came in on.
-->

---
class: slate-deck
---

# The crime and the 13,000 suspects

<div class="flex justify-center mt-2">
<svg viewBox="0 0 600 340" style="width:560px;height:auto;max-height:330px">
<g stroke="#F5D27A" stroke-width="1.3" fill="none" opacity=".4">
<line x1="102" y1="120" x2="256" y2="80"/><line x1="102" y1="120" x2="256" y2="180"/><line x1="102" y1="120" x2="256" y2="280"/>
<line x1="102" y1="250" x2="256" y2="80"/><line x1="102" y1="250" x2="256" y2="180"/><line x1="102" y1="250" x2="256" y2="280"/>
<line x1="304" y1="80" x2="458" y2="135"/><line x1="304" y1="80" x2="458" y2="225"/>
<line x1="304" y1="180" x2="458" y2="135"/><line x1="304" y1="180" x2="458" y2="225"/>
<line x1="304" y1="280" x2="458" y2="135"/><line x1="304" y1="280" x2="458" y2="225"/>
</g>
<g fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="2.2">
<circle cx="80" cy="120" r="17"/><circle cx="80" cy="250" r="17"/>
<circle cx="280" cy="80" r="19"/><circle cx="280" cy="180" r="19"/><circle cx="280" cy="280" r="19"/>
</g>
<g fill="rgba(232,169,143,.10)" stroke="#E8A98F" stroke-width="2.6">
<circle cx="480" cy="135" r="20"/><circle cx="480" cy="225" r="20"/>
</g>
<g v-click="1">
<text x="480" y="140" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">ŷ</text>
<text x="480" y="230" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">ŷ</text>
<text x="480" y="105" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#E8A98F">wrong!</text>
</g>
<g v-click="2">
<rect x="540" y="120" width="50" height="120" rx="10" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.4"/>
<text x="565" y="148" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#E8A98F">COST</text>
<text x="565" y="186" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">how</text>
<text x="565" y="204" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">wrong</text>
<line x1="500" y1="180" x2="538" y2="180" stroke="#E8A98F" stroke-width="1.4" stroke-dasharray="3 3" opacity=".6"/>
</g>
<g v-click="3">
<text x="280" y="335" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">every line is a weight · every circle a bias — ~13,000 knobs in total</text>
</g>
</svg>
</div>

<div class="mt-4 grid grid-cols-2 gap-5" style="max-width:880px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box rose" style="text-align:center;min-height:130px">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">THE CRIME</div>
<div class="mt-2" style="font-size:1rem">The output <span class="bb-m r">ŷ</span> is wrong — it missed the target <span class="bb-m y">t</span>.</div>
<div class="sl-dim mt-2" style="font-size:.9rem">The <b>cost</b> measures how far off it is. That much is easy to compute.</div>
</div>
<div v-click class="sl-box" style="text-align:center;min-height:130px">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">THE SUSPECTS</div>
<div class="mt-2" style="font-size:2.1rem;font-family:'Caveat',cursive;color:#F5D27A">~13,000</div>
<div class="sl-dim mt-1" style="font-size:.9rem">weights &amp; biases — every knob in the net. <b>Which ones turned this answer wrong, and how much is each one's fault?</b></div>
</div>
</div>

<!--
A wrong answer is the crime. The network produces an output, y-hat, and it missed the target, t. The cost — a single number — measures how far off it was, and that's easy to compute. The hard part is the suspects. There are roughly thirteen thousand weights and biases, one on every line and every circle in the network, and every one of them played some role in producing that wrong answer. The question backpropagation answers is the credit-assignment problem: which of these knobs turned the answer wrong, and how much is each one's fault?
-->

---
class: slate-deck
---

# Blame = wiggle = sensitivity

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one idea, three names — and it's the whole gradient in disguise</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 200" style="width:480px;height:auto;max-height:200px">
<circle cx="90" cy="100" r="26" fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="90" y="106" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">w</text>
<text x="90" y="58" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">a weight</text>
<g v-click="1">
<path d="M118 88 q14 -16 30 -8" fill="none" stroke="#F5D27A" stroke-width="3" marker-end="url(#bb-wig)"/>
<defs><marker id="bb-wig" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
<text x="135" y="70" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">wiggle w</text>
</g>
<rect x="200" y="60" width="120" height="80" rx="12" fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="2"/>
<text x="260" y="96" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">the whole</text>
<text x="260" y="114" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">network</text>
<line x1="320" y1="100" x2="380" y2="100" stroke="#9DABA2" stroke-width="1.6" opacity=".5" marker-end="url(#bb-wig2)"/>
<defs><marker id="bb-wig2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker></defs>
<g v-click="2">
<rect x="384" y="70" width="100" height="60" rx="10" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.4"/>
<text x="434" y="95" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#E8A98F">COST</text>
<text x="434" y="115" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">C</text>
<path d="M434 50 q6 12 0 18" fill="none" stroke="#E8A98F" stroke-width="2.4" marker-end="url(#bb-wig3)"/>
<defs><marker id="bb-wig3" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="434" y="44" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#E8A98F">C wiggles</text>
</g>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">
<div v-click class="bb-card"><div class="bb-eq big"><span class="bb-m">wiggle <b>w</b> by a hair &nbsp;→&nbsp; the cost wiggles by</span> &nbsp;<span class="bb-m r">∂C/∂w</span></div><div class="bb-because">that wiggle-size <i>is</i> the blame. three names for the same number: <b>blame</b>, <b>wiggle</b>, <b>sensitivity</b>.</div></div>

<div v-click class="bb-card rose"><div class="bb-eq">a knob with a big <span class="bb-m r">∂C/∂w</span> is <i>very</i> much to blame &nbsp;·&nbsp; a knob with <span class="bb-m r">∂C/∂w ≈ 0</span> is innocent</div><div class="bb-because">gradient descent simply nudges each knob <b>opposite</b> its blame — big blame, big nudge; no blame, leave it alone.</div></div>
</div>

<!--
Here's the idea that everything else hangs on, and it has three names because different people reach for it differently. Take one weight, w. Wiggle it by a hair — just a tiny change. That wiggle travels forward through the network and makes the cost wiggle by some amount. The size of that cost-wiggle, per unit of knob-wiggle, is written ∂C over ∂w. That number is the blame. It's also the sensitivity — how sensitive the cost is to this knob. Three names, one number. A knob with a large ∂C-∂w is very much to blame; one with ∂C-∂w near zero is basically innocent. And gradient descent is simply this: nudge each knob opposite to its blame. Big blame, big nudge. No blame, leave it alone. So the whole game is computing ∂C-∂w for all thirteen thousand knobs.
-->

---
class: slate-deck
---

# The naive way is hopeless

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">wiggle each knob, re-run the network, read off the cost-wiggle — for all 13,000</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 560 220" style="width:520px;height:auto;max-height:230px">
<g font-family="Caveat,cursive" style="font-size:13px" fill="#9DABA2">
<circle cx="40" cy="40" r="11" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="1.6"/><text x="40" y="44" text-anchor="middle">w</text>
<circle cx="40" cy="80" r="11" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="1.6"/><text x="40" y="84" text-anchor="middle">w</text>
<circle cx="40" cy="120" r="11" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="1.6"/><text x="40" y="124" text-anchor="middle">w</text>
<circle cx="40" cy="160" r="11" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="1.6"/><text x="40" y="164" text-anchor="middle">w</text>
<circle cx="40" cy="200" r="11" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="1.6"/><text x="40" y="204" text-anchor="middle">w</text>
<g v-click="1">
<circle cx="80" cy="40" r="11" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/><text x="80" y="44" text-anchor="middle" opacity=".5">b</text>
<circle cx="80" cy="80" r="11" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/><text x="80" y="84" text-anchor="middle" opacity=".5">b</text>
<circle cx="80" cy="120" r="11" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/><text x="80" y="124" text-anchor="middle" opacity=".5">b</text>
<circle cx="80" cy="160" r="11" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/><text x="80" y="164" text-anchor="middle" opacity=".5">b</text>
<circle cx="80" cy="200" r="11" fill="rgba(245,210,122,.06)" stroke="#9DABA2" stroke-width="1.6" opacity=".5"/><text x="80" y="204" text-anchor="middle" opacity=".5">b</text>
</g>
<text x="115" y="44" opacity=".55">w</text><text x="115" y="84" opacity=".55">w</text><text x="115" y="124" opacity=".55">w</text><text x="115" y="164" opacity=".55">w</text><text x="115" y="204" opacity=".55">w</text>
<text x="150" y="44" opacity=".4">w</text><text x="150" y="84" opacity=".4">w</text><text x="150" y="124" opacity=".4">w</text><text x="150" y="164" opacity=".4">w</text><text x="150" y="204" opacity=".4">w</text>
<text x="185" y="44" opacity=".3">b</text><text x="185" y="84" opacity=".3">b</text><text x="185" y="124" opacity=".3">b</text><text x="185" y="164" opacity=".3">b</text><text x="185" y="204" opacity=".3">b</text>
<text x="220" y="44" opacity=".25">w</text><text x="220" y="84" opacity=".25">w</text><text x="220" y="124" opacity=".25">w</text><text x="220" y="164" opacity=".25">w</text><text x="220" y="204" opacity=".25">w</text>
<text x="255" y="44" opacity=".2">w</text><text x="255" y="84" opacity=".2">w</text><text x="255" y="124" opacity=".2">w</text><text x="255" y="164" opacity=".2">w</text><text x="255" y="204" opacity=".2">w</text>
<text x="295" y="110" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:14px" fill="#9DABA2">… and 12,990 more …</text>
</g>
<g v-click="2">
<rect x="360" y="70" width="150" height="90" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="435" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#E8A98F">PER KNOB</text>
<text x="435" y="122" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">wiggle it, then</text>
<text x="435" y="142" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">re-run the whole net</text>
</g>
</svg>
</div>

<div class="mt-4 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box rose" style="text-align:center;max-width:760px"><b>13,000 knobs × re-run the network each time</b> = ~13,000 forward passes <i>per training step</i>. With tens of thousands of steps, that's hopeless — way too slow.</div>
<div v-click class="note-card note-stick" style="max-width:680px"><div class="hd">THE TRICK WE NEED</div>We need every knob's blame <i>without</i> wiggling them one at a time. The next slides build the shortcut: compute the blame <span class="pen">once</span>, at the output, and pass it backward.</div>
</div>

<!--
So how would you naively find every knob's blame? Wiggle one weight by a hair, re-run the entire network, see how much the cost moved — that's one blame. Then wiggle the next weight, re-run, read the cost. Thirteen thousand knobs means roughly thirteen thousand full forward passes, just to get the blames for a single training step. With tens of thousands of steps, that's hopeless — far too slow. We need every knob's blame without wiggling them one at a time. The shortcut, which the rest of this deck builds, is to compute the blame once, at the output, and then pass it backward along the wires.
-->

---
class: slate-deck
---

# Blame compounds down a chain

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a knob's blame = (how hard it pushed the next thing) × (that thing's blame)</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 560 150" style="width:540px;height:auto;max-height:160px">
<circle cx="70" cy="75" r="26" fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="70" y="81" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#F2EFE4">w</text>
<text x="70" y="125" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">the knob</text>
<line x1="98" y1="75" x2="208" y2="75" stroke="#F5D27A" stroke-width="2.6" marker-end="url(#bb-c1)"/>
<defs><marker id="bb-c1" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
<text x="153" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">× a</text>
<text x="153" y="92" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">how hard w</text>
<text x="153" y="104" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">pushed it</text>
<circle cx="240" cy="75" r="24" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="240" y="81" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">z</text>
<line x1="264" y1="75" x2="374" y2="75" stroke="#F5D27A" stroke-width="2.6" marker-end="url(#bb-c2)"/>
<defs><marker id="bb-c2" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
<text x="319" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F5D27A">× σ′</text>
<text x="319" y="92" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">how much z</text>
<text x="319" y="104" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">passed it on</text>
<circle cx="406" cy="75" r="24" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="406" y="81" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">a</text>
<line x1="430" y1="75" x2="516" y2="75" stroke="#E8A98F" stroke-width="2.6" marker-end="url(#bb-c3)"/>
<defs><marker id="bb-c3" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="473" y="62" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#E8A98F">× …</text>
<rect x="518" y="55" width="34" height="40" rx="8" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="535" y="80" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">C</text>
</svg>
</div>

<div class="mt-4 flex flex-col items-center gap-3" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click class="bb-card"><div class="bb-eq big">blame of <b>w</b> &nbsp;=&nbsp; <span class="bb-m y">(how hard w pushed z)</span> &nbsp;×&nbsp; <span class="bb-m y">(how hard z pushed a)</span> &nbsp;×&nbsp; <span class="bb-m r">(… all the way to the cost)</span></div></div>
<div v-click class="bb-because">read it as a sentence: <i>w's blame is how loud its voice was at each step down the chain, multiplied together.</i> That product-of-local-factors is the chain rule — no symbols required.</div>
<div v-click class="note-card note-stick" style="max-width:700px"><div class="hd">THE OPENING</div>Each factor is <span class="pen">local</span> — a neuron only needs to know its own input and its own responsiveness, not the whole network. Local factors, multiplied down a chain. That's what makes the shortcut possible.</div>
</div>

<!--
Here's the chain rule, but without the symbols. A weight sits inside a chain of causes: w pushes the score z, z pushes the activation a, a pushes the next thing, and so on, all the way to the cost. The weight's blame is the product of how loud its voice was at each step down that chain. How hard w pushed z — that's just the input w was given. How hard z pushed a — that's how responsive z was, its slope. And so on, all the way to the cost. Multiply those local factors together and you get w's blame. That product is the chain rule. And notice every factor is local: a neuron only needs its own input and its own responsiveness, not the whole network. Local factors, multiplied down a chain — that's exactly what lets us build the shortcut.
-->

---
class: slate-deck
---

# Start the blame at the output

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">you don't compute blame everywhere from scratch — you start with the one place it's obvious</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 460 220" style="width:420px;height:auto;max-height:230px">
<g fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="1.6" opacity=".5">
<circle cx="80" cy="110" r="20"/><circle cx="80" cy="110" r="20"/>
</g>
<g fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="1.6" opacity=".5">
<circle cx="220" cy="70" r="20"/><circle cx="220" cy="150" r="20"/>
</g>
<g stroke="#9DABA2" stroke-width="1.2" fill="none" opacity=".35">
<line x1="100" y1="110" x2="200" y2="70"/><line x1="100" y1="110" x2="200" y2="150"/>
</g>
<g fill="rgba(232,169,143,.10)" stroke="#E8A98F" stroke-width="2.6">
<circle cx="360" cy="110" r="24"/>
</g>
<text x="360" y="116" text-anchor="middle" font-family="Caveat,cursive" style="font-size:17px" fill="#F2EFE4">ŷ</text>
<g v-click="1">
<path d="M336 86 q-10 -16 -28 -8" fill="none" stroke="#E8A98F" stroke-width="3" marker-end="url(#bb-o1)"/>
<defs><marker id="bb-o1" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="360" y="48" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:14px" fill="#E8A98F">blame starts here</text>
</g>
<g v-click="2">
<rect x="390" y="80" width="60" height="60" rx="10" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.2"/>
<text x="420" y="106" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">COST</text>
<text x="420" y="124" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F2EFE4">C</text>
<line x1="384" y1="110" x2="390" y2="110" stroke="#E8A98F" stroke-width="1.6" stroke-dasharray="3 3" opacity=".6"/>
</g>
<g v-click="3">
<text x="360" y="170" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px" fill="#E8A98F">blame = ŷ − t</text>
<text x="360" y="192" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">how far the prediction is from the target</text>
</g>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">
<div v-click class="bb-card rose"><div class="bb-eq big">the output's blame is just <span class="bb-m r">how far off the prediction was</span> — <span class="bb-m r">(ŷ − t)</span>, scaled by how squishable the output is</div></div>
<div v-click class="bb-because">we didn't have to wiggle anything to get this — the cost <i>is</i> the error. One number, computed once, at the one place it's obvious.</div>
<div v-click class="note-card note-stick" style="max-width:680px"><div class="hd">THEN HAND IT BACK</div>From here, every other neuron's blame is built from the blame of the neuron <span class="pen">ahead</span> of it. The output's blame is the seed; the rest is passing it backward.</div>
</div>

<!--
You don't compute the blame everywhere from scratch. You start at the one place it's obvious: the output. The output's blame is simply how far off the prediction was — y-hat minus the target — scaled by how squishable the output neuron is. You didn't have to wiggle anything to get this; the cost itself is the error. It's one number, computed once, at the one place it's obvious. From here, every other neuron's blame is built out of the blame of the neuron ahead of it. The output's blame is the seed, and everything else is just passing it backward.
-->

---
class: slate-deck
---

# At each neuron, blame splits &amp; scales

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a neuron hands each upstream neuron a share ∝ how much it listened to them (the weight)</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 520 260" style="width:500px;height:auto;max-height:270px">
<circle cx="380" cy="130" r="26" fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="2.8"/>
<text x="380" y="136" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">N</text>
<text x="380" y="60" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#E8A98F">blame arrives from ahead →</text>
<g v-click="1">
<path d="M460 130 q-30 0 -54 0" fill="none" stroke="#E8A98F" stroke-width="3.4" marker-end="url(#bb-s1)"/>
<defs><marker id="bb-s1" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="440" y="120" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#E8A98F">δ</text>
</g>
<circle cx="120" cy="70" r="20" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="120" y="76" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F2EFE4">a₁</text>
<circle cx="120" cy="190" r="20" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="2.2"/>
<text x="120" y="196" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F2EFE4">a₂</text>
<text x="70" y="135" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">upstream</text>
<text x="70" y="152" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">neurons</text>
<g v-click="2">
<path d="M354 122 q-110 -34 -208 -48" fill="none" stroke="#E8A98F" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#bb-s2)"/>
<defs><marker id="bb-s2" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="232" y="78" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">× w₁ (big)</text>
</g>
<g v-click="3">
<path d="M354 138 q-110 30 -208 46" fill="none" stroke="#E8A98F" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#bb-s3)" opacity=".7"/>
<defs><marker id="bb-s3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="232" y="188" font-family="Caveat,cursive" style="font-size:15px" fill="#E8A98F">× w₂ (small)</text>
</g>
<g v-click="4">
<text x="250" y="250" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">N listened harder to a₁ (big w₁) → a₁ gets a bigger share of the blame</text>
</g>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">
<div v-click class="bb-card"><div class="bb-eq">a neuron's blame handed to upstream neuron <i>k</i> &nbsp;=&nbsp; <span class="bb-m r">δ (its own blame)</span> &nbsp;×&nbsp; <span class="bb-m y">wₖ (how much it listened to k)</span></div></div>
<div v-click class="bb-because">if a neuron feeds <b>several</b> downstream neurons, its total blame is the <b>sum</b> of the shares each one sends back — blame over all paths adds up.</div>
</div>

<!--
Now the move that makes the whole thing cheap. A neuron, N, receives its blame from the neuron ahead — call that arriving blame delta. N then hands a share of that blame to each neuron behind it, upstream — but not equally. The share it gives to upstream neuron k is delta times the weight w-k, the amount N listened to k in the first place. N listened harder to a-one — big weight — so a-one gets a bigger share of the blame. N barely listened to a-two — small weight — so a-two gets a small share. And if a neuron feeds several downstream neurons, its total blame is just the sum of the shares each one sends back. Blame over all the paths through the network adds up. So blame splits and scales at every neuron, moving one layer back at a time.
-->

---
class: slate-deck
---

# The squish gates the blame

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a neuron passes blame through in proportion to how <i>responsive</i> it is right now — σ′</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 480 230" style="width:440px;height:auto;max-height:240px">
<circle cx="300" cy="115" r="26" fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="2.8"/>
<text x="300" y="121" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">σ</text>
<text x="300" y="60" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">the squish</text>
<text x="300" y="170" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">slope = σ′</text>
<g stroke="#E8A98F" stroke-width="3" fill="none">
<path d="M360 115 q-20 0 -34 0" marker-end="url(#bb-g1)"/>
</g>
<defs><marker id="bb-g1" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="338" y="104" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#E8A98F">δ in</text>
<g v-click="1">
<path d="M276 115 q-100 0 -130 0" stroke="#E8A98F" stroke-width="3.4" stroke-dasharray="5 4" fill="none" marker-end="url(#bb-g2)"/>
<defs><marker id="bb-g2" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="210" y="104" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#E8A98F">δ × σ′ out</text>
</g>
<circle cx="110" cy="115" r="18" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2"/>
<text x="110" y="121" text-anchor="middle" font-family="Caveat,cursive" style="font-size:14px" fill="#F2EFE4">z</text>
</svg>
</div>

<div class="mt-3 grid grid-cols-2 gap-5" style="max-width:920px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box" style="min-height:150px;text-align:center">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">σ′ BIG — neuron alert</div>
<div class="mt-2" style="font-size:.98rem">the neuron is in the steep part of its curve — small inputs still move it. It passes the blame through <b>almost fully</b>.</div>
</div>
<div v-click class="sl-box rose" style="min-height:150px;text-align:center">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">σ′ ≈ 0 — neuron saturated</div>
<div class="mt-2" style="font-size:.98rem">the neuron is pinned near 0 or 1 — it's stopped responding. It <b>swallows the blame</b> and passes almost nothing back. Upstream neurons stop learning.</div>
</div>
</div>

<div v-click class="mt-4 flex justify-center">
<div class="bb-because">so blame is gated at every neuron by how alive that neuron currently is. A dead neuron is a blame dead-end.</div>
</div>

<!--
There's one more factor at every neuron. The blame coming in, delta, gets multiplied by the neuron's own responsiveness — its slope, written sigma-prime — before being passed back. When the neuron is alert, sitting in the steep part of its curve, sigma-prime is big and it passes the blame through almost fully. But when the neuron is saturated — pinned near zero or one — it's stopped responding, sigma-prime is near zero, and it swallows the blame and passes almost nothing back. The neurons behind it stop getting any signal, so they stop learning. A dead neuron is a blame dead-end. That's the squish gating the blame at every step.
-->

---
class: slate-deck
---

# δ — the blame message, and the whole gradient

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">name the blame arriving at a neuron δ — then every gradient is just δ × its input</div>

<div class="mt-6 flex flex-col items-center gap-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click class="bb-card rose"><div class="bb-eq big"><span class="bb-m r">δ</span> &nbsp;=&nbsp; the blame arriving at a neuron &nbsp;=&nbsp; <span class="bb-m r">(ŷ − t)</span> at the output, then passed back × weights × σ′ at each step</div><div class="bb-because">δ is the backward message — "how much is the cost this neuron's fault?"</div></div>

<div v-click class="bb-card"><div class="bb-eq big"><span class="bb-m r">∂C/∂w</span> &nbsp;=&nbsp; <span class="bb-m r">δ</span> &nbsp;×&nbsp; <span class="bb-m y">(the input that w was multiplying)</span></div><div class="bb-because">the weight's blame = the neuron's blame × how loud the upstream voice was</div></div>

<div v-click class="bb-card"><div class="bb-eq"><span class="bb-m r">∂C/∂b</span> &nbsp;=&nbsp; <span class="bb-m r">δ</span> &nbsp;&nbsp;(a bias's "input" is always 1)</div><div class="bb-because">the bias's blame is just the neuron's blame — nothing scales it</div></div>

<div v-click class="note-card note-stick" style="max-width:720px"><div class="hd">THE WHOLE BACKWARD PASS IN ONE BREATH</div>Compute <span class="bb-m r">δ</span> at the output, push it back one layer at a time (× weights, × σ′), and at each neuron read off its weight-gradients as <span class="bb-m r">δ</span> × <span class="bb-m y">input</span> and its bias-gradient as <span class="bb-m r">δ</span>. That's it. Every one of the 13,000 blames, from one backward sweep.</div>

</div>

<!--
Let's give the arriving blame a name — delta. At the output, delta is the error, y-hat minus the target, times how squishable the output is. Then, moving back one layer at a time, delta is the previous layer's delta times the weights times sigma-prime. Delta is the backward message: how much is the cost this neuron's fault. And once you have delta at a neuron, every gradient there is trivial. The blame of a weight is delta times the input that weight was multiplying — how loud the upstream voice was. The blame of a bias is just delta itself, because a bias's input is always one. So the entire backward pass is: compute delta at the output, push it back layer by layer — times the weights, times sigma-prime — and at each neuron read off its weight-blames as delta times input and its bias-blame as delta. That's it. Every one of the thirteen thousand blames, from a single backward sweep.
-->

---
class: slate-deck
---

# Why backward is genius — reuse

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">one forward pass (save the activations), one backward pass (hand the blame back) — that's all 13,000 blames</div>

<div class="flex justify-center mt-4">
<svg viewBox="0 0 620 300" style="width:580px;height:auto;max-height:300px">
<g stroke="#F5D27A" stroke-width="1.6" fill="none" opacity=".55">
<line x1="102" y1="110" x2="256" y2="70"/><line x1="102" y1="110" x2="256" y2="170"/><line x1="102" y1="110" x2="256" y2="270"/>
<line x1="102" y1="240" x2="256" y2="70"/><line x1="102" y1="240" x2="256" y2="170"/><line x1="102" y1="240" x2="256" y2="270"/>
<line x1="304" y1="70" x2="458" y2="125"/><line x1="304" y1="70" x2="458" y2="215"/>
<line x1="304" y1="170" x2="458" y2="125"/><line x1="304" y1="170" x2="458" y2="215"/>
<line x1="304" y1="270" x2="458" y2="125"/><line x1="304" y1="270" x2="458" y2="215"/>
</g>
<g fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.2">
<circle cx="80" cy="110" r="16"/><circle cx="80" cy="240" r="16"/>
<circle cx="280" cy="70" r="18"/><circle cx="280" cy="170" r="18"/><circle cx="280" cy="270" r="18"/>
<circle cx="480" cy="125" r="19" stroke="#E8A98F"/><circle cx="480" cy="215" r="19" stroke="#E8A98F"/>
</g>
<g v-click="1">
<path d="M120 90 Q160 60 200 50" fill="none" stroke="#F5D27A" stroke-width="3.4" marker-end="url(#bb-r1)"/>
<defs><marker id="bb-r1" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
<text x="60" y="40" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">① forward: data →</text>
<text x="60" y="56" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">save every activation</text>
</g>
<g v-click="2">
<path d="M440 235 Q400 270 360 280" fill="none" stroke="#E8A98F" stroke-width="3.4" stroke-dasharray="5 4" marker-end="url(#bb-r2)"/>
<defs><marker id="bb-r2" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker></defs>
<text x="440" y="262" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#E8A98F">② backward: blame ←</text>
<text x="440" y="278" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">reuse the saved activations</text>
</g>
</svg>
</div>

<div class="mt-3 grid grid-cols-2 gap-5" style="max-width:920px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box rose" style="min-height:140px;text-align:center">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">NAIVE (wiggle each knob)</div>
<div class="mt-2" style="font-size:1rem">~13,000 forward passes <b>per step</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">each blame computed from scratch, independently</div>
</div>
<div v-click class="sl-box" style="min-height:140px;text-align:center">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">BACKPROP (reuse + go back)</div>
<div class="mt-2" style="font-size:1rem">1 forward + 1 backward = <b>all</b> blames</div>
<div class="sl-dim mt-2" style="font-size:.9rem">each layer's blame built from the layer ahead's — shared work, computed once</div>
</div>
</div>

<div v-click class="mt-4 flex justify-center">
<div class="note-card note-stick" style="max-width:700px"><div class="hd">THAT'S THE INSIGHT</div>Backprop isn't a different <i>math</i> — it's a different <span class="pen">order</span>. Compute blame once at the cost, then reuse it backward. The naive way scales with the number of knobs; backprop doesn't. That's why it can handle millions of parameters.</div>
</div>

<!--
Now you can see why backprop is genius. It's not different mathematics — it's a different order of doing the same math. The naive approach wiggles each of the thirteen thousand knobs and re-runs the network each time, so the cost scales with the number of knobs. Backprop runs the network forward once, saving every activation along the way, then runs one backward sweep, handing the blame back layer by layer and reusing those saved activations. One forward pass plus one backward pass gives you all thirteen thousand blames. Each layer's blame is built from the layer ahead's, so the shared work is computed once, not re-done for every knob. Because the cost doesn't scale with the number of knobs, backprop can handle networks with millions of parameters — and that's why deep learning is feasible at all.
-->

---
class: slate-deck
---

# One crime is one opinion

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">average the blame over all your examples — that's the true gradient</div>

<div class="flex justify-center mt-5">
<svg viewBox="0 0 560 200" style="width:520px;height:auto;max-height:210px">
<g font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">
<rect x="20" y="50" width="80" height="60" rx="8" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="1.6"/><text x="60" y="86" text-anchor="middle">example of 2</text>
<rect x="20" y="120" width="80" height="60" rx="8" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="1.6"/><text x="60" y="156" text-anchor="middle">example of 7</text>
<rect x="120" y="50" width="80" height="60" rx="8" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="1.6"/><text x="160" y="86" text-anchor="middle">example of 3</text>
<rect x="120" y="120" width="80" height="60" rx="8" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="1.6"/><text x="160" y="156" text-anchor="middle">example of 9</text>
<text x="100" y="40" text-anchor="middle" fill="#9DABA2">… thousands of crimes …</text>
</g>
<g v-click="1">
<g stroke="#E8A98F" stroke-width="2" fill="none" stroke-dasharray="4 4" opacity=".7">
<path d="M100 80 q40 20 80 20"/><path d="M100 150 q40 -10 80 -10"/>
<path d="M200 80 q40 0 80 0"/><path d="M200 150 q40 0 80 0"/>
</g>
<text x="260" y="40" text-anchor="middle" fill="#E8A98F" font-family="Caveat,cursive" style="font-size:14px">each sends back its own blame list</text>
</g>
<g v-click="2">
<rect x="300" y="70" width="100" height="90" rx="12" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.4"/>
<text x="350" y="100" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#F5D27A">AVERAGE</text>
<text x="350" y="126" text-anchor="middle" font-family="Caveat,cursive" style="font-size:16px" fill="#F2EFE4">Σ / n</text>
<text x="350" y="148" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">all the blame lists</text>
</g>
<g v-click="3">
<rect x="430" y="70" width="110" height="90" rx="12" fill="rgba(245,210,122,.08)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="485" y="100" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#F5D27A">GRADIENT</text>
<text x="485" y="126" text-anchor="middle" font-family="Caveat,cursive" style="font-size:15px" fill="#F2EFE4">∂C/∂wᵢ</text>
<text x="485" y="148" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">for every knob</text>
<line x1="400" y1="115" x2="428" y2="115" stroke="#F5D27A" stroke-width="2" marker-end="url(#bb-av)"/>
<defs><marker id="bb-av" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker></defs>
</g>
</svg>
</div>

<div class="mt-3 flex flex-col items-center gap-3" style="max-width:860px;margin-left:auto;margin-right:auto">
<div v-click class="bb-card"><div class="bb-eq">one example's blame list is <i>selfish</i> — it only cares about that one image. Listen to <b>all</b> of them and <b>average</b>.</div></div>
<div v-click class="bb-because">the averaged blame for each knob <i>is</i> its gradient component — the true "how much is this knob to blame, across everything we've seen."</div>
</div>

<!--
Everything so far is the blame from a single training example — one crime, one opinion. But one example's blame list is selfish; it only cares about that one image. If you only listened to an image of a 2, the network would learn to call everything a 2. So you run the backward pass for every example, collect each one's blame list, and average them. The averaged blame for each knob is its true gradient component — how much that knob is to blame across everything you've seen. That averaged list is the negative gradient. One crime is one opinion; the network needs all of them.
-->

---
class: slate-deck
---

# When blame gets stuck

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">two ways a neuron can become a blame dead-end — and why it matters</div>

<div class="grid grid-cols-2 gap-6 mt-5" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 3v18M5 10l7-7l7 7"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">SATURATED NEURON</div>
<div class="mt-2" style="font-size:.98rem">pinned near 0 or 1, so <span class="bb-m r">σ′ ≈ 0</span>.</div>
<div class="sl-dim mt-2" style="font-size:.9rem">It <b>swallows</b> the blame and passes almost nothing back. Every neuron behind it stops learning — the signal died here.</div>
</div>

<div v-click class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">DEAD INPUT</div>
<div class="mt-2" style="font-size:.98rem">the upstream neuron was <span class="bb-m y">barely active</span> (a ≈ 0).</div>
<div class="sl-dim mt-2" style="font-size:.9rem">The weight's gradient is <span class="bb-m r">δ × a</span> — so a silent input means a <b>~zero nudge</b> for that weight, no matter how loud the blame.</div>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
<div class="note-card note-stick" style="max-width:720px"><div class="hd">WHY ReLU HELPED</div>ReLU is shaped so a neuron is either fully on (slope 1 — blame passes cleanly) or fully off (slope 0). No gentle saturation, no blame trickling away in the shallows. That's a big reason deep networks became trainable: <span class="pen">the blame keeps flowing</span>.</div>
</div>

<!--
Two ways a neuron can become a blame dead-end, and both matter. First, saturation: a neuron pinned near zero or one has sigma-prime near zero, so it swallows the blame and passes almost nothing back. Every neuron behind it stops learning — the signal died here. Second, a dead input: the weight's gradient is delta times the upstream activation, so if the upstream neuron was barely active — a near zero — that weight gets almost no nudge, no matter how loud the blame. This is why ReLU was such a breakthrough. ReLU is shaped so a neuron is either fully on — slope one, blame passes cleanly — or fully off — slope zero. There's no gentle saturation where the blame trickles away in the shallows. The blame keeps flowing, and that's a big part of why deep networks became trainable.
-->

---
class: slate-deck
---

# Stochastic gradient descent

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">averaging over every example every step is too slow — so sample the crimes</div>

<div class="mt-6 flex flex-col items-center gap-3" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="text-align:center;max-width:780px">A true step needs the blame <i>averaged over all</i> your examples — tens of thousands of backward passes per nudge. Too slow.</div>

<div v-click class="bb-card"><div class="bb-eq">instead: <b>shuffle</b> the data, grab a <b>mini-batch</b> (say 100 examples), average <i>their</i> blame, take one step. Repeat.</div></div>

<div v-click class="grid grid-cols-2 gap-5 w-full" style="max-width:820px">
<div class="sl-box" style="text-align:center;min-height:120px">
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TRADE</div>
<div class="mt-2" style="font-size:.95rem">each step uses a <i>sample</i>, not the whole set — so it's not the exact downhill direction, just a good guess.</div>
</div>
<div class="sl-box rose" style="text-align:center;min-height:120px">
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE WIN</div>
<div class="mt-2" style="font-size:.95rem">but each step is ~100× faster, and over many steps <b>every example gets its say</b>. You converge to a minimum anyway.</div>
</div>
</div>

<div v-click class="bb-because">a stumbling drunk man taking quick steps downhill, instead of a careful man computing the perfect step each time. That's <b>stochastic gradient descent</b>.</div>

</div>

<!--
A true gradient-descent step needs the blame averaged over all your examples — tens of thousands of backward passes for a single nudge. That's too slow. So instead you shuffle the data, grab a mini-batch of, say, a hundred examples, average their blame, and take one step. Repeat. The trade: each step uses a sample, not the whole set, so it's not the exact downhill direction — just a good guess. The win: each step is roughly a hundred times faster, and over many steps every example still gets its say, so you converge to a minimum anyway. It's a stumbling drunk man taking quick steps downhill, instead of a careful man computing the perfect step each time. That's stochastic gradient descent.
-->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8">
<svg viewBox="0 0 250 300" class="bb-prof" style="width:150px;height:180px">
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
<h1 style="font-size:2rem">The whole idea, on one card</h1>
<div class="sl-box mt-3" style="max-width:620px"><b>Wrong answer = a crime</b>. Each knob's <span class="sl-rose">blame</span> = how much the cost wiggles if you wiggle it (<span class="bb-m r">∂C/∂w</span>) — blame, wiggle, sensitivity, one number. Blame <span class="sl-yellow">compounds</span> down the chain (the chain rule), so compute it <span class="sl-rose">once at the output</span> and pass it <span class="sl-rose">backward</span>: at each neuron, <span class="sl-yellow">split &amp; scale</span> by the weights, <span class="sl-yellow">gate</span> by σ′, and read off gradients as <span class="bb-m r">δ × input</span>. One forward pass (save activations) + one backward sweep = <b>all</b> the blames — that reuse is why it scales. <span class="sl-rose">Average</span> over examples = the gradient; <span class="sl-rose">sample</span> a mini-batch = SGD. When σ′ ≈ 0 or the input is dead, <span class="sl-rose">blame gets stuck</span> — that's why ReLU helped.</div>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">YOUR TURN</div>Next time someone says "backprop is just the chain rule," you can say: yes — but the <i>clever</i> part is computing the blame once and passing it backward, so you get every gradient from a single sweep. <span class="pen">Like &amp; subscribe</span> for more ideas built from the ground up.</div>
</div>

<!--
Here's the whole idea on one card. A wrong answer is a crime. Each knob's blame is how much the cost wiggles if you wiggle that knob — blame, wiggle, and sensitivity are three names for the same number. Blame compounds down the chain, which is the chain rule, so you compute it once at the output and pass it backward: at each neuron you split and scale by the weights, gate it by sigma-prime, and read off the gradients as delta times the input. One forward pass — saving the activations — plus one backward sweep gives you every blame at once, and that reuse is the whole reason it scales to millions of parameters. Average the blame over all examples to get the true gradient, or sample a mini-batch for stochastic gradient descent. And when sigma-prime is near zero or the input is dead, the blame gets stuck — which is why ReLU unlocked deep learning. Next time someone tells you backprop is just the chain rule, you can add the part that actually matters: the clever bit is computing the blame once and passing it backward, so a single sweep gives you every gradient. If that clicked, like and subscribe for more ideas built from the ground up.
-->