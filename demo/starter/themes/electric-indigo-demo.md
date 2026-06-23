---
theme: default
title: "Electric Indigo — theme demo"
info: |
  ## Electric Indigo theme
  Dark indigo-navy (#151A33) slide bg with violet #7B61FF + cyan #00D4FF accents
  and coral #FF6B6B used sparingly. Sandwich rule: dense content sits on WHITE
  light panels (dark text), while title/section/closing stay on dark. Network/node
  motif + oversized faded background numerals are the visual signature.
class: electric-indigo-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div style="max-width:1120px">
  <div class="el-kicker"><span class="dot"></span>MACHINE LEARNING · ONE IDEA</div>

  <div class="ei-headline" style="margin-top:.7rem">
    <span class="ei-h-violet">What is backpropagation?</span>
    <span class="ei-h-cyan">how a neural net learns from its mistakes</span>
  </div>

  <div style="margin-top:1.6rem">
    <svg width="460" height="170" viewBox="0 0 460 170" fill="none" stroke-width="2" stroke-linecap="round">
      <!-- forward edges (cyan) -->
      <path d="M70 40 L210 60" stroke="#00D4FF"/>
      <path d="M70 85 L210 85" stroke="#00D4FF"/>
      <path d="M70 130 L210 110" stroke="#00D4FF"/>
      <path d="M210 60 L350 85" stroke="#00D4FF"/>
      <path d="M210 85 L350 85" stroke="#00D4FF"/>
      <path d="M210 110 L350 85" stroke="#00D4FF"/>
      <!-- backward edges (violet, dashed) -->
      <path d="M350 85 L210 60" stroke="#7B61FF" stroke-dasharray="5 6"/>
      <path d="M210 60 L70 40" stroke="#7B61FF" stroke-dasharray="5 6"/>
      <path d="M210 85 L70 85" stroke="#7B61FF" stroke-dasharray="5 6"/>
      <path d="M210 110 L70 130" stroke="#7B61FF" stroke-dasharray="5 6"/>
      <!-- nodes -->
      <circle cx="70" cy="40" r="9" fill="#151A33" stroke="#7B61FF" stroke-width="2.4"/>
      <circle cx="70" cy="85" r="9" fill="#151A33" stroke="#7B61FF" stroke-width="2.4"/>
      <circle cx="70" cy="130" r="9" fill="#151A33" stroke="#7B61FF" stroke-width="2.4"/>
      <circle cx="210" cy="60" r="9" fill="#151A33" stroke="#7B61FF" stroke-width="2.4"/>
      <circle cx="210" cy="110" r="9" fill="#151A33" stroke="#7B61FF" stroke-width="2.4"/>
      <circle cx="350" cy="85" r="10" fill="#7B61FF" stroke="#7B61FF" stroke-width="2.4"/>
    </svg>
  </div>

  <div class="mt-3 flex gap-5 items-center" style="max-width:1080px">
    <span class="ei-chip cyan">— forward pass (cyan)</span>
    <span class="ei-chip">← backprop (violet)</span>
    <span class="el-chip" style="color:#FF6B6B;border-color:rgba(255,107,107,.5)">the delta to fix</span>
  </div>
</div>

<div class="ei-logo" style="position:absolute;left:3rem;bottom:1.5rem">
  <svg class="mark" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="15" r="11" stroke="#7B61FF" stroke-width="2"/>
    <circle cx="15" cy="15" r="3.4" fill="#00D4FF"/>
  </svg>
  <span class="ei-wordmark"><span class="violet">Electric</span><span class="white">Indigo</span></span>
</div>

<div class="ei-chip cyan" style="position:absolute;right:3rem;bottom:1.6rem">duration 06:48</div>

<!--
Slide 1 — dark title in the sandwich style. Two-tone headline (bold violet
subject + cyan clarifier), a network/node motif: three input nodes → two
hidden → one output, with cyan forward edges (solid) and violet backward
edges (dashed) showing backprop's reverse pass. A strip of chips labels
the three flows; coral reserved for the single "delta to fix" chip. Logo
+ wordmark bottom-left, duration chip bottom-right. No v-clicks.
-->

---
class: electric-indigo-deck
---

<div class="el-kicker"><span class="dot"></span>THE IDEA · IN 3 STEPS</div>
<h1 style="margin-top:.4rem;font-size:2.2rem">Backprop = <span class="ei-violet">measure</span> the error, then <span class="ei-cyan">push it backward</span></h1>

<div class="mt-4 ei-light-panel" style="max-width:1100px;position:relative;overflow:hidden">
  <span class="ei-numeral" style="right:1rem;top:-1.4rem">3</span>

  <div class="flex gap-7 items-start" style="position:relative;z-index:1">
    <div style="flex:1">
      <div class="flex gap-3 items-center"><span class="ei-step">1</span><b>Forward pass</b></div>
      <div class="sub" style="margin-top:.45rem">Push inputs through the net. Each neuron fires, the output is a <b>prediction</b>.</div>
    </div>
    <span class="ei-arrow hot" style="margin-top:.7rem"></span>
    <div style="flex:1">
      <div class="flex gap-3 items-center"><span class="ei-step">2</span><b>Measure the gap</b></div>
      <div class="sub" style="margin-top:.45rem">Compare prediction to truth → the <span class="ei-coral">loss</span>. That gap is the thing that should change.</div>
    </div>
    <span class="ei-arrow hot" style="margin-top:.7rem"></span>
    <div style="flex:1">
      <div class="flex gap-3 items-center"><span class="ei-step">3</span><b>Push it backward</b></div>
      <div class="sub" style="margin-top:.45rem">Send that gap backward, <span class="ei-cyan">splitting by weights</span>, nudging each one to reduce the loss.</div>
    </div>
  </div>

  <div class="mt-5 flex gap-4 items-center" style="position:relative;z-index:1">
    <span class="el-chip" style="color:#4A5275">repeat on mini-batches → gradient descent</span>
    <span class="ei-chip solid">that's learning</span>
  </div>
</div>

<!--
Slide 2 — the SANDWICH: dark slide bg + a single WHITE .ei-light-panel
holding the dense 3-step explanation. Step numbers use .ei-step (violet
circles), connectors use .ei-arrow.hot (cyan), and a faded oversized
.ei-numeral "3" sits behind the card as the signature. The panel sets
its own dark text (#1B1F3B) so it does NOT inherit the white chrome ink.
Coral (#FF6B6B) is used on a single word ("loss") — the thing that
should change. One screen, no overflow.
-->

---
class: electric-indigo-deck
---

<div class="text-center" style="margin-top:1.2rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.1rem">Now <span class="ei-violet">you</span> teach it back</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:760px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">In one sentence: if a neuron's weight caused a big error, should it
      move more or less than a weight that barely contributed? Say why.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="ei-chip solid">▶ subscribe for more ML</span>
    <span class="el-chip" style="color:#C7CEE8">next: gradient descent, gently</span>
  </div>
</div>

<!--
Slide 3 — compact dark outro. Small headline + .el-challenge + solid
violet subscribe chip + one-line dim "next" tease. No mascots, no
stacked flourishes — vertical footprint small so nothing is cut off
(the overflow lesson: keep the outro lean).
-->