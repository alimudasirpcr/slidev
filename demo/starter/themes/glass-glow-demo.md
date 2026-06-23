---
theme: default
title: "Glass UI Glow — theme demo"
info: |
  ## Glass UI Glow theme
  Near-black frosted translucent panels with an ice-blue glow — premium SaaS / product / system-design.
class: glass-glow-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div class="text-center" style="margin-top:2.2rem;">

<div class="el-kicker"><span class="dot"></span> Theme demo · glass-glow</div>

# Inside a SaaS pricing page

<div class="el-subtitle" style="max-width:760px;margin:.4rem auto 0;">
A frosted, glow-lit look at the architecture behind the page that turns visitors into paying customers.
</div>

<div style="display:flex;justify-content:center;gap:1rem;margin-top:2.1rem;">
  <div class="el-swatch"><div class="chip" style="background:#081624;border-color:rgba(207,215,229,.2);"></div><div class="nm">bg</div><div class="hex">#081624</div></div>
  <div class="el-swatch"><div class="chip" style="background:#7EC8FF;"></div><div class="nm">accent</div><div class="hex">#7EC8FF</div></div>
  <div class="el-swatch"><div class="chip" style="background:rgba(28,36,51,.55);backdrop-filter:blur(18px);"></div><div class="nm">panel</div><div class="hex">frost</div></div>
  <div class="el-swatch"><div class="chip" style="background:#5BBA86;"></div><div class="nm">good</div><div class="hex">#5BBA86</div></div>
</div>

<div style="margin-top:2rem;">
  <span class="gg-chip solid">glass-glow-deck</span>
</div>

</div>

---
class: glass-glow-deck
---

<div style="max-width:1000px;margin:0 auto;">

<div class="el-kicker"><span class="dot"></span> Micro-explainer</div>

# Inside a SaaS pricing page

<div class="el-subtitle" style="margin:.2rem 0 1.4rem;">
Four frosted layers stack to render one pricing page — each is an independently swappable service.
</div>

<div class="el-arch-stack" style="width:100%;gap:.7rem;">

  <div class="gg-layer">
    <div class="l-name">Presentation · Next.js page + plan cards</div>
    <div class="l-tag">react · tailwind · glassmorphism UI · renders the 3 tiers</div>
  </div>

  <div class="el-arch-up">▲</div>

  <div class="gg-layer">
    <div class="l-name">Edge · entitlement + ABT routing</div>
    <div class="l-tag">cdn · edge fn · picks plan variant per visitor</div>
  </div>

  <div class="el-arch-up">▲</div>

  <div class="gg-layer">
    <div class="l-name">API · billing &amp; plans service</div>
    <div class="l-tag">stripe prices · feature flags · proration math</div>
  </div>

  <div class="el-arch-up">▲</div>

  <div class="gg-layer">
    <div class="l-name">Data · customers, usage, ledger</div>
    <div class="l-tag">postgres · events stream · metered usage rows</div>
  </div>

</div>

<div style="display:flex;justify-content:center;gap:1rem;margin-top:1.4rem;">
  <span class="gg-chip">frosted panels</span>
  <span class="gg-chip">ice-blue glow</span>
  <span class="gg-chip solid">glass-glow</span>
</div>

</div>

---
class: glass-glow-deck
---

<div class="text-center" style="margin-top:2.2rem;">

<div class="el-kicker"><span class="dot"></span> Over to you</div>

# Build the glass, ship the glow

<div style="max-width:760px;margin:1.2rem auto 0;">
<div class="el-challenge">
  <div class="tag">Comment Challenge <span class="arrow">→</span></div>
  Which pricing-page layer would <b>you</b> split out first — edge, API, or data? Drop your call below.
</div>
</div>

<div style="display:flex;justify-content:center;gap:.8rem;margin-top:1.5rem;">
  <span class="el-chip warm">⤴ Subscribe for the next deck</span>
</div>

<div class="el-small gg-dim" style="margin-top:1rem;">
Next up: the checkout funnel — where frost meets friction.
</div>

</div>