---
theme: default
title: "Amber Console — theme demo"
info: |
  ## Amber Console theme
  Dark VS Code #1E1E1E bg, light-gray #D4D4D4 body, dim gray #6A6A6A for
  disabled/grid. STRICTLY monochrome + ONE accent — amber #FFB000 is the
  only hue, used boldly on numbers and the active path; negatives are
  GRAYED OUT, never a second color. A subtle 1px amber-tinted grid
  texture sits behind every slide — the phosphor / "under-the-hood" feel.
class: amber-console-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'JetBrains Mono'
  serif: 'Inter'
  mono: 'JetBrains Mono'
---

<div class="ac-grid"></div>

<div style="position:relative;z-index:1;max-width:1100px">
  <div class="el-kicker"><span class="dot"></span>SYSTEMS · ONE IDEA</div>

  <h1 style="margin-top:.8rem;font-size:2.7rem;line-height:1.05">
    <span class="ac-ink">Stack vs Heap</span><br>
    <span class="ac-dim" style="font-weight:500">// memory, laid out</span>
  </h1>

  <div class="el-body" style="margin-top:1rem;max-width:760px">
    Every byte your program owns lives in one of two places. The <b>stack</b>
    is a fast, ordered scratchpad; the <b>heap</b> is a slow, free-form pool.
    Knowing which is which is the first <span class="ac-amber">under-the-hood</span> idea.
  </div>

  <div class="flex gap-6 mt-6" style="max-width:760px">
    <div class="ac-block raised" style="flex:1">
      <div class="hd"><span class="ac-badge">S</span>STACK</div>
      <div class="ac-stat" style="font-size:2.2rem">LIFO</div>
      <div class="el-small ac-dim" style="margin-top:.3rem">frames · automatic · scoped</div>
    </div>
    <div class="ac-block raised" style="flex:1">
      <div class="hd"><span class="ac-badge ghost">H</span>HEAP</div>
      <div class="ac-stat" style="font-size:2.2rem">free</div>
      <div class="el-small ac-dim" style="margin-top:.3rem">manual · dynamic · scattered</div>
    </div>
  </div>
</div>

<div style="position:absolute;left:3rem;bottom:1.5rem;z-index:1;display:flex;align-items:center;gap:.5rem">
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#FFB000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4 L21 4 L23 13 L21 22 L5 22 L3 13 Z"/><path d="M8 10 L12 14 L18 9" stroke="#FFB000"/></svg>
  <span style="font-family:'JetBrains Mono',monospace;font-weight:700;font-size:.8rem;letter-spacing:.18em;text-transform:uppercase"><span class="ac-amber">amber</span><span class="ac-ink">·console</span></span>
</div>

<div class="ac-chip solid" style="position:absolute;right:3rem;bottom:1.6rem;z-index:1">▶ 06:18</div>

<!--
Slide 1 — title in the console-thumbnail style: monochrome headline
with one amber keyword ("under-the-hood") and a dim "// comment"
clarifier line, two dark STACK/HEAP panels with amber stat labels and
ghost-vs-solid amber badges, a thin-stroke amber checkmark logo
bottom-left, and a solid amber duration badge bottom-right. A subtle
.ac-grid texture (1px amber grid at 5% opacity) sits behind the slide.
Amber is the ONLY hue — everything else is grayscale.
-->

---
class: amber-console-deck
---

<div class="ac-grid"></div>

<div style="position:relative;z-index:1;max-width:1100px">
  <div class="el-kicker"><span class="dot"></span>MEMORY · LAYOUT</div>

  <h1 style="margin-top:.4rem;font-size:2.2rem">Two regions, <span class="ac-amber">two rules</span></h1>

  <div class="flex gap-5 mt-5" style="align-items:stretch">
    <div class="ac-block raised" style="flex:1">
      <div class="hd"><span class="ac-badge">S</span>STACK</div>
      <div class="ac-stat" style="font-size:2.4rem">12 <span class="ac-dim" style="font-size:1rem">ms</span></div>
      <div class="el-small" style="margin-top:.4rem"><span class="ac-amber">push/pop</span> per call frame</div>
      <div class="el-small ac-dim" style="margin-top:.3rem">size: known at compile time</div>
    </div>

    <div class="ac-arrow hot" style="align-self:center"></div>

    <div class="ac-block raised" style="flex:1">
      <div class="hd"><span class="ac-badge ghost">H</span>HEAP</div>
      <div class="ac-stat" style="font-size:2.4rem">240 <span class="ac-dim" style="font-size:1rem">ms</span></div>
      <div class="el-small" style="margin-top:.4rem"><span class="ac-amber">alloc/free</span> on demand</div>
      <div class="el-small ac-dim" style="margin-top:.3rem">size: known at runtime</div>
    </div>
  </div>

  <div class="el-callout mt-5" style="max-width:880px">
    <div class="c-ico">!</div>
    <div class="c-body" style="font-size:1.05rem">
      Wrong choice? <b class="ac-dim" style="color:#6A6A6A">stack overflow</b> or <b class="ac-dim" style="color:#6A6A6A">memory leak</b> —
      both are <span class="ac-dim">gray</span> in this theme: a mistake is never a second color, just a dimmed state.
    </div>
  </div>

  <div class="mt-4 flex gap-3">
    <span class="ac-chip">local → stack</span>
    <span class="ac-chip solid">dynamic → heap</span>
    <span class="ac-chip dim">freed → gone</span>
  </div>
</div>

<!--
Slide 2 — content. Two dark STACK/HEAP panels with amber stat numbers
(12 ms / 240 ms) and a right-angle .ac-arrow.hot (amber, the active
path) between them. Negatives (stack overflow / memory leak) are shown
DIM GRAY, never a second hue — the single-accent discipline. Reuses
shared .el-callout and theme .ac-block.raised, .ac-chip(+.solid/.dim),
.ac-arrow.hot. Grid texture behind.
-->

---
class: amber-console-deck
---

<div class="ac-grid"></div>

<div class="text-center" style="position:relative;z-index:1;margin-top:1.2rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2rem">Where does <span class="ac-amber">your</span> object live?</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:720px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">A recursive function builds a 10k-node tree. Stack or heap — and why?
      Sketch the call frames and post it.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-3">
    <span class="ac-chip solid">▶ subscribe for more systems</span>
    <span class="ac-chip dim">next: pointers, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge + solid amber
subscribe chip + dim "next" tease. No mascots, no stacked flourishes —
vertical footprint small, nothing cut off (the overflow lesson). Amber
is the single accent on the subscribe CTA only.
-->