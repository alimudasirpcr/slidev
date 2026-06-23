---
theme: default
title: "Teal Trust — theme demo"
info: |
  ## Teal Trust theme
  White bg, seafoam-teal dominant (#14B8A6–#02C39A) + dark navy text (#1B1F3B),
  single coral accent (#FF7A59) used sparingly — edtech / data-science thumbnail aesthetic.
class: teal-trust-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<!-- presenter photo placeholder — bleeds off the right edge (swap the svg for <img src="...">) -->
<div class="tt-presenter">
  <svg width="150" height="170" viewBox="0 0 160 180" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="80" cy="56" r="30"/>
    <path d="M28 162 C 28 108 132 108 132 162"/>
  </svg>
  <div style="font-family:'JetBrains Mono',monospace;font-size:.68rem;letter-spacing:.2em;color:#8A91AD">PRESENTER</div>
</div>

<div style="max-width:1120px">
  <div class="el-kicker"><span class="dot"></span>DATA SCIENCE · ONE IDEA</div>

  <div class="tt-headline" style="margin-top:.7rem">
    <span class="tt-h-teal">Confidence Intervals</span>
    <span class="tt-h-navy">explained in one chart, honestly</span>
  </div>

  <div class="tt-hex" style="margin-top:1.8rem">
    <svg width="262" height="236" viewBox="0 0 200 180" fill="none">
      <path d="M60 18 L140 18 L182 90 L140 162 L60 162 L18 90 Z" stroke="#14B8A6" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="72" cy="72" r="5" fill="#FF7A59"/>
      <circle cx="104" cy="56" r="5" fill="#FF7A59"/>
      <circle cx="130" cy="74" r="5" fill="#FF7A59"/>
      <circle cx="86" cy="104" r="5" fill="#FF7A59"/>
      <circle cx="120" cy="108" r="5" fill="#FF7A59"/>
      <circle cx="100" cy="134" r="5" fill="#FF7A59"/>
    </svg>
  </div>

  <div class="tt-concepts" style="margin-top:1.8rem">
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 42 C 14 42 16 16 26 16 C 36 16 38 42 46 42"/><line x1="6" y1="42" x2="46" y2="42"/></svg></div>
      <div class="lab">Sample</div>
      <div class="sub">the dots you collected</div>
    </div>
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="26" x2="46" y2="26"/><line x1="16" y1="18" x2="16" y2="34"/><line x1="36" y1="18" x2="36" y2="34"/><line x1="16" y1="26" x2="36" y2="26" stroke="#02C39A" stroke-width="4"/><circle cx="26" cy="26" r="3" fill="#1B1F3B" stroke="none"/></svg></div>
      <div class="lab">Interval</div>
      <div class="sub">the likely range</div>
    </div>
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="26" y1="8" x2="26" y2="44"/><line x1="16" y1="8" x2="36" y2="8"/><line x1="16" y1="44" x2="36" y2="44"/><circle cx="26" cy="26" r="3.6" fill="#FF7A59" stroke="none"/></svg></div>
      <div class="lab">Margin</div>
      <div class="sub">the ± fuzz</div>
    </div>
  </div>
</div>

<div class="tt-logo" style="position:absolute;left:3rem;bottom:1.5rem">
  <svg class="mark" viewBox="0 0 30 30" fill="none"><path d="M9 3 L21 3 L27 15 L21 27 L9 27 L3 15 Z" stroke="#14B8A6" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="15" r="3" fill="#FF7A59"/></svg>
  <span class="tt-wordmark"><span class="teal">Teal</span><span class="navy">Trust</span></span>
</div>

<div class="tt-duration" style="position:absolute;right:3rem;bottom:1.6rem"><span class="tri"></span>08:42</div>

<!--
Slide 1 — title in the edtech-thumbnail style: a two-tone two-line
headline (bold teal subject + navy clarifier), a teal-outlined hexagon
diagram with coral data dots, a strip of 3 white concept-icon cards
with thin teal line-art (Sample / Interval / Margin), a presenter photo
placeholder bleeding off the right edge, a two-tone logo+wordmark
bottom-left, and a duration badge bottom-right. Coral (#FF7A59) is the
single warm accent — used only on the hexagon dots, the logo dot, and
the margin card's center dot.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>STATISTICS · ONE IDEA</div>

<h1 style="margin-top:.5rem;font-size:2.4rem">A <span class="tt-accent">range</span>, not a single number</h1>

<div class="mt-4" style="max-width:1080px">
  A confidence interval gives an <b>interval estimate</b> for an unknown
  quantity — say a poll's true support — instead of one fragile guess.
  Repeated samples produce overlapping intervals; <span class="tt-accent">about 95% of them</span>
  contain the real value.
</div>

<div class="flex gap-6 mt-5" style="max-width:1080px">
  <div class="el-card tt-box" style="flex:1.5">
    <div style="position:relative;height:84px">
      <div style="position:absolute;left:0;right:0;top:46px;height:2px;background:#DDE6E4"></div>
      <div style="position:absolute;left:44%;top:16px;width:7px;height:7px;border-radius:50%;background:#FF7A59;transform:translateX(-50%)"></div>
      <div style="position:absolute;left:48%;top:24px;width:7px;height:7px;border-radius:50%;background:#FF7A59;transform:translateX(-50%)"></div>
      <div style="position:absolute;left:52%;top:14px;width:7px;height:7px;border-radius:50%;background:#FF7A59;transform:translateX(-50%)"></div>
      <div style="position:absolute;left:56%;top:22px;width:7px;height:7px;border-radius:50%;background:#FF7A59;transform:translateX(-50%)"></div>
      <div style="position:absolute;left:49%;width:6%;top:40px;height:14px;background:rgba(20,184,166,.22);border:1.5px solid #14B8A6;border-radius:4px"></div>
      <div style="position:absolute;left:52%;top:36px;width:3px;height:22px;background:#1B1F3B;transform:translateX(-50%)"></div>
      <span style="position:absolute;left:49%;top:58px;transform:translateX(-50%);font-family:'JetBrains Mono',monospace;font-size:.7rem;color:#1B1F3B">49%</span>
      <span style="position:absolute;left:55%;top:58px;transform:translateX(-50%);font-family:'JetBrains Mono',monospace;font-size:.7rem;color:#1B1F3B">55%</span>
    </div>
    <div class="el-small" style="margin-top:.2rem">coral dots = samples · teal band = the 95% CI · navy tick = the point estimate</div>
  </div>

  <div class="el-card tt-box active" style="flex:1">
    <div class="el-stat" style="font-size:3rem">49% – 55%</div>
    <div class="el-small" style="margin-top:.4rem"><b>point</b> 52% · <b>margin</b> ±3%</div>
    <div class="el-small tt-dim" style="margin-top:.3rem">"we're 95% confident the true support is in here"</div>
  </div>
</div>

<div class="mt-5 flex gap-5">
  <span class="tt-chip">sample → interval</span>
  <span class="tt-arrow hot"></span>
  <span class="tt-chip solid">95% capture rate</span>
</div>

<!--
Slide 2 — content. A tight micro-explainer of a confidence interval,
rendered as a number line: coral sample dots above a teal interval
band (49%–55%) with a navy point-estimate tick at 52%. Paired with a
stat card reading the interval. Reuses shared .el-card + .el-stat and
theme .tt-box (+ .active), .tt-chip, .tt-arrow.hot. Coral stays
sparingly on the sample dots only.
-->

---
class: teal-trust-deck
---

<div class="text-center" style="margin-top:1.4rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.2rem">How <span class="tt-accent">confident</span> are you?</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:760px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">If you quadruple the sample size, the margin of error roughly halves.
      Sketch the new 95% CI for the 52% poll and post it.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="tt-chip solid">▶ subscribe for more stats</span>
    <span class="el-chip" style="color:#4A5275">next: p-values, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge + solid teal
subscribe chip + one-line dim "next" tease. No mascots, no stacked
flourishes — vertical footprint small, bottom visible (the overflow
lesson: keep the outro lean).
-->