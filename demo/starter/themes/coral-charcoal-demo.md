---
theme: default
title: "Coral & Charcoal Pop — theme demo"
info: |
  ## Coral & Charcoal Pop theme
  Charcoal background with hot coral — highlight-driven comparisons, vs-videos, myth-busting.
class: coral-charcoal-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div class="text-center" style="max-width: 1040px; margin: 0 auto;">
  <div class="el-kicker"><span class="dot"></span>CORAL &amp; CHARCOAL POP</div>
  <h1 class="mt-3">Monolith <span class="co-coral">vs</span> Microservices</h1>
  <div class="el-subtitle mt-2" style="font-size: 1.35rem;">charcoal calm · coral pops hard for the verdict</div>

  <div class="flex justify-center gap-6 mt-8">
    <div class="el-swatch"><div class="chip" style="background:#36454F"></div><div class="nm">bg</div><div class="hex">#36454F</div></div>
    <div class="el-swatch"><div class="chip" style="background:#44535E"></div><div class="nm">panel</div><div class="hex">#44535E</div></div>
    <div class="el-swatch"><div class="chip" style="background:#FF6B6B"></div><div class="nm">coral</div><div class="hex">#FF6B6B</div></div>
    <div class="el-swatch"><div class="chip" style="background:#5BBA86"></div><div class="nm">good</div><div class="hex">#5BBA86</div></div>
  </div>

  <div class="mt-7 flex justify-center gap-3">
    <span class="co-badge">1</span>
    <span class="co-chip coral">highlight-driven</span>
    <span class="co-chip">myth-busting</span>
  </div>
</div>

<!--
Slide 1 — title. .el-kicker, big h1 with coral "vs", .el-subtitle dim line,
4-color .el-swatch row of the palette, and a co-badge + co-chip flourish.
-->

---
class: coral-charcoal-deck
---

<div class="el-kicker"><span class="dot"></span>THE COMPARISON</div>
<h1 class="mt-2" style="font-size: 2.4rem;">One deploy unit, or <span class="co-coral">many</span>?</h1>

<div class="el-compare mt-6">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">✕</span> Monolith</div>
    <div class="el-small" style="color:#C9D2D8;">One process, one deploy. Auth, billing, UI all live in one codebase.</div>
    <div class="co-mono" style="color:#8A969F; font-size:.82rem;">+ simple ops &nbsp; − one bug stalls everyone</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span> Microservices</div>
    <div class="el-small" style="color:#C9D2D8;">Each service ships independently, scaled by its own load.</div>
    <div class="co-mono" style="color:#8A969F; font-size:.82rem;">+ team autonomy &nbsp; − network &amp; ops tax</div>
  </div>
</div>

<div class="el-callout mt-6" style="border-color: rgba(255,107,107,.45); background: rgba(255,107,107,.08);">
  <div class="c-ico" style="background: rgba(255,107,107,.14); color:#FF6B6B;">!</div>
  <div class="c-body" style="font-size:1.15rem;"><b style="color:#FF6B6B;">Verdict:</b> start monolith, split only when a team or a load outgrows it — coral is the callout you can't miss.</div>
</div>

<!--
Slide 2 — micro-explainer. .el-compare (no vs yes) for Monolith vs Microservices,
then a coral el-callout for the verdict. Coral pops hard as the theme demands.
-->

---
class: coral-charcoal-deck
---

<div class="text-center" style="max-width: 980px; margin: 0 auto;">
  <div class="el-kicker" style="justify-content:center;"><span class="dot"></span>OVER TO YOU</div>
  <h1 class="mt-2" style="font-size: 2.2rem;">Which side is <span class="co-coral">your</span> codebase on?</h1>

  <div class="el-challenge mt-5" style="padding: 1.1rem 1.5rem;">
    <div class="tag"><span class="arrow">→</span> Comment Challenge</div>
    <div style="font-size:1.05rem; color:#C9D2D8;">Drop your verdict below: monolith-first, or split-from-day-one? What was the trigger that forced your split?</div>
  </div>

  <div class="mt-5 flex justify-center gap-3">
    <span class="el-chip warm" style="color:#FF9F9F; border-color: rgba(255,159,159,.5);">Subscribe for more</span>
    <span class="co-chip">next: event-driven services</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline, .el-challenge, warm subscribe .el-chip,
one-line dim "next" tease. No mascots, no stacked flourishes — bottom stays visible.
-->