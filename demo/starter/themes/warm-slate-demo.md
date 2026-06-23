---
theme: default
title: "Warm Slate — theme demo"
info: |
  ## Warm Slate theme
  Warm off-white #F7F5F2 bg, slate #334155 primary text, amber-gold
  #D97706 accent (emphasis words + section markers only), muted blue-gray
  #94A3B8 captions. Lower visual density, more whitespace, larger type —
  strategy / career / governance narrative feel. Pull-quote callouts are
  the signature element. Fonts: Lora (serif) + Inter (sans) + JetBrains Mono.
class: warm-slate-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Lora'
  mono: 'JetBrains Mono'
---

<div style="max-width:980px;margin-top:1rem">
  <div class="ws-kicker"><span class="dot"></span>CAREER · ONE IDEA</div>

  <h1 style="margin-top:1.1rem;font-size:3.1rem;line-height:1.06">
    Why senior engineers<br/>write <span class="ws-accent">less</span> code
  </h1>

  <div class="ws-rule" style="margin-top:1.4rem"></div>

  <div style="margin-top:1.4rem;font-size:1.25rem;line-height:1.55;color:#64748B;max-width:720px">
    More deletions than additions. More questions than answers. The
    lever shifts from <b>typing</b> to <b>deciding</b> — and the
    smallest change that removes the largest risk wins.
  </div>
</div>

<div style="position:absolute;right:3rem;bottom:2.6rem">
  <svg width="190" height="150" viewBox="0 0 190 150" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 24 L24 126 L166 126"/>
    <path d="M24 108 C 60 108 64 64 92 64 C 120 64 124 44 152 44" stroke="#94A3B8"/>
    <circle cx="24" cy="108" r="4" fill="#D97706" stroke="none"/>
    <circle cx="92" cy="64" r="4" fill="#D97706" stroke="none"/>
    <circle cx="152" cy="44" r="4" fill="#D97706" stroke="none"/>
    <path d="M60 40 L88 40 M74 28 L74 52" stroke="#94A3B8" stroke-width="1.5"/>
  </svg>
</div>

<div style="position:absolute;left:3rem;bottom:1.5rem">
  <span class="ws-chip">seniority ≠ volume</span>
</div>

<!--
Slide 1 — title. Low-density narrative layout: lots of whitespace, a
large Lora headline ("Why senior engineers write less code" with amber
emphasis on "less"), a thin amber ws-rule section marker, a muted one-line
clarifier, and a single small line-illustration bottom-right (a descending
curve — fewer lines of code over time, three amber nodes on the path, a
faint plus-minus mark hinting at delete-vs-add). No dense diagram, no
icon strip. Amber (#D97706) used only on the emphasis word, the rule, the
chip dot, and the three curve nodes — accent discipline.
-->

---
class: warm-slate-deck
---

<div style="max-width:980px;margin-top:.6rem">
  <div class="ws-kicker"><span class="dot"></span>THE PRINCIPLE</div>

  <div class="ws-quote" style="margin-top:1.1rem">
    <span class="mark">“</span>The best code is no code at all.
    Every line you don't write is a line that can't break, rot, or be
    misunderstood by the next engineer.<span class="mark">”</span>
    <span class="by">— A SENIOR ENGINEER, ON A CODE REVIEW</span>
  </div>

  <div class="flex gap-6" style="margin-top:1.6rem;max-width:880px;align-items:stretch">
    <div class="el-card ws-card" style="flex:1">
      <div class="el-stat" style="font-size:2.6rem;color:#D97706">−40%</div>
      <div class="el-small" style="margin-top:.3rem">net lines added per quarter, as seniority rises</div>
    </div>
    <div class="el-card ws-card" style="flex:1">
      <div class="el-stat" style="font-size:2.6rem;color:#334155">+3×</div>
      <div class="el-small" style="margin-top:.3rem">questions asked before the first commit</div>
    </div>
    <div class="el-card ws-card tint" style="flex:1.2">
      <div class="el-small" style="color:#334155;font-weight:600">the shift</div>
      <div class="el-small" style="margin-top:.35rem">from <b>writing</b> features to <b>removing</b> risk</div>
    </div>
  </div>

  <div class="flex gap-4" style="margin-top:1.3rem">
    <span class="ws-chip">decide &gt; type</span>
    <span class="ws-arrow hot"></span>
    <span class="ws-chip solid">delete is a feature</span>
  </div>
</div>

<!--
Slide 2 — one focused idea: a single ws-quote pull-quote as the centerpiece
(large italic Lora in a warm amber-tinted box with a left amber rule — the
signature element), followed by a short supporting strip of three warm
cards (a −40% lines stat, a +3× questions stat, and a tinted "the shift"
callout) and a chip → arrow → solid chip row. Amber used only on the quote
rule, the −40% stat, and the solid chip — sparingly. One screen, no
overflow.
-->

---
class: warm-slate-deck
---

<div class="text-center" style="margin-top:1.3rem">
  <div class="ws-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.5rem;font-size:2.2rem">What did you <span class="ws-accent">not</span> ship this week?</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:720px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">Name one feature you talked yourself out of writing —
      and what you built (or deleted) instead. Share it below.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="ws-chip solid">▶ subscribe for more</span>
    <span class="el-chip" style="color:#64748B">next: the 10× engineer myth</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small centered headline (amber emphasis on
"not"), a single el-challenge (Comment Challenge), a solid amber
subscribe chip, and a one-line dim "next" tease. No mascots, no stacked
flourishes — vertical footprint small so nothing is cut off (the outro
overflow lesson).
-->