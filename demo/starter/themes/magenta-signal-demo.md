---
theme: default
title: "Magenta Signal — theme demo"
info: |
  ## Magenta Signal theme
  Near-black #0B0F1A bg, magenta #FF2D78 primary, cyan #00E5FF secondary
  (used sparingly), white text + #9CA3AF captions. DARK HOOK theme —
  high saturation only because exposure is short; one huge bold word +
  one bold magenta shape per slide, nothing else competing.
class: magenta-signal-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Space Grotesk'
  serif: 'Inter'
  mono: 'JetBrains Mono'
---

<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4rem;position:relative">
  <div class="el-kicker"><span class="dot"></span>JS · HOT SAUCE HOOK</div>

  <div class="ms-hook huge" style="text-align:center">STOP</div>

  <span class="ms-shape underline" style="margin-top:.2rem"></span>

  <div class="ms-sub">using var</div>
</div>

<div class="ms-cyan-line" style="position:absolute;right:3rem;bottom:1.6rem">magenta signal</div>

<!--
Slide 1 — the signature hook layout: ONE huge bold magenta word ("STOP")
at ~8.5rem, ONE bold magenta underline shape, and a tiny mono sub "using var".
Near-empty, high-impact. No v-clicks. This is the thumbnail pattern —
magenta works because the slide is gone in two seconds.
-->

---
class: magenta-signal-deck
---

<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4rem;position:relative">
  <div class="el-kicker"><span class="dot"></span>WHY · ONE REASON</div>

  <div class="ms-hook" style="text-align:center">HOISTED.</div>

  <span class="ms-shape circle"></span>

  <div class="el-callout" style="max-width:620px;background:rgba(20,26,46,.72);border:1px solid rgba(255,255,255,.10);backdrop-filter:blur(12px)">
    <div class="c-ico" style="background:rgba(255,45,120,.16);color:#FF2D78">!</div>
    <div class="c-body"><b style="color:#FF2D78">var</b> declarations move to the top of scope —
    so you can read a value before the line that "assigns" it. Use
    <span class="ms-cyan">let</span> / <span class="ms-cyan">const</span> instead.</div>
  </div>
</div>

<div class="ms-cyan-line" style="position:absolute;right:3rem;bottom:1.6rem">one reason</div>

<!--
Slide 2 — still sparse. ONE bold word ("HOISTED.") at ~7rem, ONE bold magenta
circle shape, plus a single shared .el-callout (semi-transparent glass panel)
carrying the one focused idea: var is hoisted, so let/const are safer. Cyan
appears only on the let/const tokens — the sparing-secondary rule. Nothing
else competes with the magenta word + shape.
-->

---
class: magenta-signal-deck
---

<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2rem;position:relative">
  <div class="ms-hook" style="font-size:5.2rem;text-align:center">SWITCH.</div>

  <span class="ms-shape rect"></span>

  <div class="el-challenge" style="max-width:680px;background:linear-gradient(180deg,rgba(255,45,120,.14),rgba(255,45,120,.05));border:1px solid rgba(255,45,120,.45);text-align:left">
    <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
    <div class="el-small">Replace every <b style="color:#FF2D78">var</b> in your last snippet with
    <span class="ms-cyan">const</span> (or <span class="ms-cyan">let</span> if it mutates).
    Which line broke, and why?</div>
  </div>

  <div class="flex gap-4" style="margin-top:.2rem">
    <span class="ms-chip solid"><span class="tri"></span>subscribe</span>
    <span class="ms-chip">next: let vs const — when each wins</span>
  </div>
</div>

<!--
Slide 3 — compact outro. A slightly smaller "SWITCH." headline + one magenta
rect shape, the shared .el-challenge (magenta-tinted), a solid magenta subscribe
chip with play triangle, and a one-line "next" tease chip. Vertical footprint
small, nothing cut off — the outro-overflow lesson. Cyan only on const/let tokens.
-->