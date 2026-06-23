---
theme: default
title: "Coral Circuit — theme demo"
info: |
  ## Coral Circuit theme
  White bg, red-coral #EF4444 dominant (solid fill) + orange #F97316 two-tone
  partner, near-black #111827 text. Maximum-contrast thumbnail palette built
  for myth-bust / X-vs-Y slides: bold solid color blocks behind key stats,
  two-tone headline (word 1 red, word 2 orange), black text on white elsewhere.
class: coral-circuit-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Space Grotesk'
  serif: 'Inter'
  mono: 'JetBrains Mono'
---

<div style="max-width:1100px">
  <div class="el-kicker"><span class="dot"></span>CONCURRENCY · MYTH BUST</div>

  <div class="cc-headline" style="margin-top:.7rem">
    <span class="cc-h-red">MORE THREADS</span>
    <span class="cc-h-orange">≠ FASTER</span>
  </div>

  <div class="el-body" style="margin-top:1.1rem;max-width:760px">
    The loudest concurrency myth, busted with one number: past a few cores,
    adding threads <b>slows you down</b> — they spend more time fighting over
    locks than doing real work.
  </div>

  <div style="margin-top:1.9rem;display:flex;align-items:center;gap:1.4rem;flex-wrap:wrap">
    <div class="cc-block">
      <div class="num">8×</div>
      <div class="cap">slower at 64 threads</div>
    </div>
    <svg width="230" height="120" viewBox="0 0 230 120" fill="none" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="16" y1="104" x2="216" y2="104"/>
      <line x1="16" y1="104" x2="16" y2="14"/>
      <path d="M26 30 L60 34 L94 44 L128 62 L162 82 L196 98" stroke="#F97316" stroke-width="3"/>
      <circle cx="26" cy="30" r="4" fill="#EF4444" stroke="none"/>
      <circle cx="94" cy="44" r="4" fill="#EF4444" stroke="none"/>
      <circle cx="162" cy="82" r="4" fill="#EF4444" stroke="none"/>
      <text x="20" y="118" font-family="JetBrains Mono, monospace" font-size="11" fill="#9CA3AF" stroke="none">threads</text>
      <text x="150" y="20" font-family="JetBrains Mono, monospace" font-size="11" fill="#EF4444" stroke="none">latency</text>
    </svg>
  </div>

  <div class="mt-5 flex gap-3">
    <span class="cc-chip solid">myth</span>
    <span class="cc-arrow red"></span>
    <span class="cc-chip solid orange">reality</span>
  </div>
</div>

<!--
Slide 1 — title in the maximum-contrast myth-bust style: a two-tone
headline (word 1 red "MORE THREADS", word 2 orange "≠ FASTER"), a bold
solid red .cc-block stat (8× slower at 64 threads) with white text on it,
a thin-stroke line-art latency-vs-threads curve (red points + orange
rising trend) showing the penalty of thread contention, and a red→orange
myth/reality chip pair. Red+orange used only on the solid block, the
headline, the chips, and the diagram accents; body text stays near-black
on white.
-->

---
class: coral-circuit-deck
---

<div class="el-kicker"><span class="dot"></span>CONCURRENCY · ONE IDEA</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">The <span class="cc-red">lock</span> tax, in two numbers</h1>

<div class="cc-vs mt-5" style="max-width:1000px">
  <div class="cc-side red">
    <span class="lab">MYTH</span>
    <div class="txt"><b>64 threads</b> finishing a queue job in 1s.</div>
    <div class="cc-stat-pad">
      <div class="cc-stat">1.0s</div>
      <div class="cap">assumed wall-clock</div>
    </div>
    <span class="el-small" style="color:#475569">naive math: 64× the throughput</span>
  </div>
  <div class="cc-sep">vs</div>
  <div class="cc-side orange">
    <span class="lab">TRUTH</span>
    <div class="txt"><b>8s</b> — they serialize on one shared lock.</div>
    <div class="cc-stat-pad orange">
      <div class="cc-stat">8.0s</div>
      <div class="cap">measured wall-clock</div>
    </div>
    <span class="el-small" style="color:#475569">contention + cache bouncing dominate</span>
  </div>
</div>

<div class="el-callout mt-5" style="max-width:1000px">
  <div class="c-ico" style="background:rgba(239,68,68,.14);color:#EF4444">!</div>
  <div class="c-body">More threads help <b>only</b> when the work is independent — once they share a lock, throughput <b>falls</b> as cores rise.</div>
</div>

<!--
Slide 2 — content. A focused myth-vs-truth comparison using the .cc-vs
split (red MYTH side vs orange TRUTH side), each carrying a solid
.cc-stat-pad block with a huge white number (1.0s assumed vs 8.0s
measured). Below it an .el-callout restyled to red states the rule:
threads help only when work is independent. Reuses shared .el-kicker,
.el-callout and theme .cc-vs, .cc-stat-pad, .cc-chip. Red/orange stay
on the solid stat blocks and the MYTH/TRUTH labels; body text is
near-black on white.
-->

---
class: coral-circuit-deck
---

<div class="text-center" style="margin-top:1.3rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2rem">When did <span class="cc-red">threads</span> betray you?</h1>

  <div class="flex justify-center mt-4">
    <div class="el-challenge" style="max-width:720px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">Name a workload where adding a thread made it <b>slower</b> — and the one fix that rescued it.</div>
    </div>
  </div>

  <div class="mt-4 flex justify-center gap-3">
    <span class="cc-chip solid">▶ subscribe for more concurrency</span>
    <span class="el-chip" style="color:#475569">next: lock-free queues, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge + solid red
subscribe chip + one-line dim "next" tease. No mascots, no stacked
flourishes — vertical footprint small, bottom visible (the overflow
lesson: keep the outro lean). Red used only on the headline accent and
the subscribe chip.
-->