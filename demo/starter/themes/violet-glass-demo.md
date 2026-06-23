---
theme: default
title: "Violet Glass — theme demo"
info: |
  ## Violet Glass theme
  Near-black #0B1020 bg, violet #8B5CF6 dominant + sky-blue #38BDF8 secondary,
  with frosted-glass panels (white at 6-10% opacity, thin violet border,
  backdrop-filter blur) over soft radial violet/sky glows. Flagship /
  long-form glassmorphism aesthetic — premium, 2024-2026-current.
class: violet-glass-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Space Grotesk'
  serif: 'Inter'
  mono: 'JetBrains Mono'
---

<!-- soft radial glows behind the glass so the blur reads -->
<div class="vg-glow violet" style="left:-160px;top:-140px"></div>
<div class="vg-glow sky" style="right:-120px;bottom:-120px"></div>

<div style="position:relative;z-index:1;max-width:1120px">
  <div class="el-kicker"><span class="dot"></span>MACHINE LEARNING · ONE IDEA</div>

  <div class="mt-7">
    <h1 style="font-size:3.4rem;line-height:1.04">What is <span class="vg-accent">attention</span>?</h1>
    <div class="el-subtitle" style="margin-top:.5rem">a model learns to <b>look at the right words</b></div>
  </div>

  <div class="vg-card" style="margin-top:1.8rem;max-width:760px">
    <div class="vg-hd">Every token gets three questions answered</div>
    <div class="vg-sub">For each word, the layer asks <span class="vg-accent">what am I looking for?</span> <span class="vg-sky">what do I hold?</span> and <span class="el-hl">who should I listen to?</span> — then mixes answers by weight.</div>
  </div>

  <div class="mt-6 flex items-center gap-4">
    <span class="vg-chip">query</span>
    <span class="vg-arrow hot"></span>
    <span class="vg-chip">key</span>
    <span class="vg-arrow sky"></span>
    <span class="vg-chip solid">value</span>
  </div>
</div>

<!--
Slide 1 — title on a glass .vg-card over two soft radial glows (violet
top-left, sky bottom-right). Large generously-spaced headline, the
frosted-glass card carries the QKV framing, and a chip+arrow strip
shows query→key→value. Glass does the visual work; no heavy icons.
-->

---
class: violet-glass-deck
---

<!-- glow behind the QKV cards -->
<div class="vg-glow violet" style="left:30%;top:-120px"></div>

<div style="position:relative;z-index:1">
  <div class="el-kicker"><span class="dot"></span>TRANSFORMERS · ONE IDEA</div>
  <h1 style="margin-top:.5rem;font-size:2.3rem">Three roles, one <span class="vg-accent">weighted mix</span></h1>

  <div class="flex gap-6 mt-6" style="max-width:1080px">
    <div class="vg-card el-card" style="flex:1">
      <span class="vg-badge">Q</span>
      <div class="vg-hd" style="font-size:1.5rem">Query</div>
      <div class="vg-sub">what this token wants to find — its search intent.</div>
    </div>
    <div class="vg-card el-card tint" style="flex:1">
      <span class="vg-badge sky">K</span>
      <div class="vg-hd" style="font-size:1.5rem">Key</div>
      <div class="vg-sub">what each token advertises — its label for matching.</div>
    </div>
    <div class="vg-card el-card" style="flex:1">
      <span class="vg-badge ghost">V</span>
      <div class="vg-hd" style="font-size:1.5rem">Value</div>
      <div class="vg-sub">what each token actually contributes — the content mixed in.</div>
    </div>
  </div>

  <div class="mt-6 flex items-center gap-5" style="max-width:1080px">
    <div class="el-meter" style="flex:1">
      <div class="m-head"><span>similarity(query, key)</span><span class="v">0.82</span></div>
      <div class="el-meter-track"><div class="el-meter-fill" style="width:82%"></div></div>
    </div>
    <span class="vg-arrow hot"></span>
    <span class="vg-chip solid">softmax → weights</span>
  </div>

  <div class="el-callout mt-5" style="max-width:1080px">
    <div class="c-ico">★</div>
    <div class="c-body">The dot product <b>Q · K</b> scores how much each word matters; softmax turns scores into a <b>weighted average of Values</b>.</div>
  </div>
</div>

<!--
Slide 2 — content. Three frosted-glass .vg-cards hold the Query / Key /
Value idea with violet/sky/ghost badges, large type, sparse icons. A
meter shows a query·key similarity becoming softmax weights, and an
.el-callout states the rule. Reuses shared .el-card / .el-meter /
.el-callout plus theme .vg-card / .vg-badge / .vg-chip / .vg-arrow.
One screen, no overflow.
-->

---
class: violet-glass-deck
---

<div class="vg-glow violet" style="right:-120px;top:-100px"></div>

<div class="text-center" style="position:relative;z-index:1;margin-top:1.2rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.1rem">Now <span class="vg-accent">you</span> try it</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:720px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">For the sentence "the cat sat", which two words should "sat" attend to most? Sketch the weights.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="vg-chip solid">▶ subscribe for more ML</span>
    <span class="el-chip" style="color:#8B91B8">next: self-attention, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro on glass. Small headline + .el-challenge +
solid violet subscribe chip + one-line dim "next" tease. No mascots,
no stacked flourishes — vertical footprint small, nothing cut off.
-->