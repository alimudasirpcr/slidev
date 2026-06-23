---
theme: default
title: "Signal Teal — theme demo"
info: |
  ## Signal Teal theme
  White bg, seafoam-teal #0EA5A4 dominant accent, charcoal-navy #1B1F3B ink,
  coral #FF7A59 used as a micro-accent only (1-2 small highlight dots).
  Competent-but-approachable default tutorial theme: two-tone headline,
  thin-stroke teal line-art icons in their own white rounded-rect containers.
class: signal-teal-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div style="max-width:1120px">
  <div class="el-kicker"><span class="dot"></span>DATABASES · ONE IDEA</div>

  <div class="sg-headline" style="margin-top:.7rem">
    <span class="sg-h-teal">Database Indexes</span>
    <span class="sg-h-navy">found in one tree</span>
  </div>

  <div class="flex gap-7 items-center" style="margin-top:2rem">
    <div class="sg-ico-card" style="width:300px">
      <div class="ico">
        <!-- thin-stroke teal line-art B-tree: root + two levels of keys -->
        <svg width="220" height="150" viewBox="0 0 220 150" fill="none" stroke="#0EA5A4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <!-- root node -->
          <rect x="84" y="14" width="52" height="26" rx="6"/>
          <line x1="100" y1="14" x2="100" y2="40"/>
          <line x1="120" y1="14" x2="120" y2="40"/>
          <!-- connectors root -> children -->
          <line x1="96" y1="40" x2="48" y2="74"/>
          <line x1="110" y1="40" x2="110" y2="74"/>
          <line x1="124" y1="40" x2="172" y2="74"/>
          <!-- child nodes -->
          <rect x="20" y="74" width="56" height="26" rx="6"/>
          <line x1="38" y1="74" x2="38" y2="100"/>
          <line x1="58" y1="74" x2="58" y2="100"/>
          <rect x="82" y="74" width="56" height="26" rx="6"/>
          <line x1="100" y1="74" x2="100" y2="100"/>
          <line x1="120" y1="74" x2="120" y2="100"/>
          <rect x="144" y="74" width="56" height="26" rx="6"/>
          <line x1="162" y1="74" x2="162" y2="100"/>
          <line x1="182" y1="74" x2="182" y2="100"/>
          <!-- connectors children -> leaf row -->
          <line x1="48" y1="100" x2="38" y2="126"/>
          <line x1="68" y1="100" x2="80" y2="126"/>
          <line x1="110" y1="100" x2="110" y2="126"/>
          <line x1="152" y1="100" x2="140" y2="126"/>
          <line x1="182" y1="100" x2="182" y2="126"/>
          <!-- leaf pointers (dashed) -->
          <line x1="38" y1="132" x2="80" y2="132" stroke-dasharray="4 4"/>
          <line x1="110" y1="132" x2="140" y2="132" stroke-dasharray="4 4"/>
          <line x1="182" y1="132" x2="210" y2="132" stroke-dasharray="4 4"/>
          <!-- coral "you are here" marker on one leaf key -->
          <circle cx="110" cy="132" r="4.5" fill="#FF7A59" stroke="none"/>
        </svg>
      </div>
      <div class="lab">B-tree index</div>
      <div class="sub">ordered keys · O(log n) lookup</div>
    </div>

    <div style="max-width:560px">
      <div class="el-body">
        A database index is a <b>sorted copy</b> of a column's values,
        kept in a balanced tree. Instead of scanning every row, the
        engine <span class="sg-accent">walks the tree</span> — comparing
        a few keys per level — and lands on the matching leaf in
        logarithmic time.
      </div>
      <div class="mt-4 flex gap-3 items-center">
        <span class="sg-chip">root</span>
        <span class="sg-arrow hot"></span>
        <span class="sg-chip">leaf</span>
        <span class="sg-arrow hot"></span>
        <span class="sg-chip solid">row pointer</span>
      </div>
    </div>
  </div>
</div>

<div style="position:absolute;left:3rem;bottom:1.5rem;font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.2em;color:#94A3B8">
  SIGNAL · TEAL
</div>
<div class="sg-chip" style="position:absolute;right:3rem;bottom:1.5rem">06:30</div>

<!--
Slide 1 — title in the Signal Teal signature pattern: a two-tone
headline (teal keyword "Database Indexes" + navy supporting line
"found in one tree"), one .sg-ico-card holding a thin-stroke teal
B-tree line-art icon (root → children → leaves with dashed leaf
pointers). Coral (#FF7A59) is the single micro-accent — one "you
are here" marker dot on a leaf key. Generous white space; the icon
sits in its own container, not touching edges.
-->

---
class: signal-teal-deck
---

<div class="el-kicker"><span class="dot"></span>QUERY PLAN · ONE IDEA</div>

<h1 style="margin-top:.5rem;font-size:2.4rem">With an index, the <span class="sg-accent">tree</span> does the walking</h1>

<div class="flex gap-6 mt-5" style="max-width:1120px">
  <!-- without an index: full table scan -->
  <div class="el-card sg-card" style="flex:1">
    <div class="hd"><span class="sg-badge teal2">1</span> No index — full scan</div>
    <div class="flex gap-4 items-center mt-2">
      <div class="sg-ico-card" style="flex:1;min-width:0;padding:.9rem">
        <div class="ico" style="width:64px;height:44px">
          <svg width="120" height="44" viewBox="0 0 120 44" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round">
            <line x1="6" y1="10" x2="114" y2="10"/>
            <line x1="6" y1="22" x2="114" y2="22"/>
            <line x1="6" y1="34" x2="114" y2="34"/>
            <circle cx="98" cy="22" r="3.6" fill="#FF7A59" stroke="none"/>
          </svg>
        </div>
        <div class="sub">reads every row</div>
      </div>
      <span class="sg-arrow"></span>
      <div class="el-stat" style="font-size:2.6rem;color:#94A3B8">O(n)</span>
    </div>
    <div class="el-small sg-dim" style="margin-top:.6rem">1,000,000 rows touched</div>
  </div>

  <!-- with an index: tree walk -->
  <div class="el-card sg-card" style="flex:1;border-color:rgba(14,165,164,.45);box-shadow:0 8px 26px rgba(14,165,164,.10)">
    <div class="hd"><span class="sg-badge">2</span> With index — tree walk</div>
    <div class="flex gap-4 items-center mt-2">
      <div class="sg-ico-card" style="flex:1;min-width:0;padding:.9rem;border-color:rgba(14,165,164,.35)">
        <div class="ico" style="width:64px;height:44px">
          <svg width="120" height="44" viewBox="0 0 120 44" fill="none" stroke="#0EA5A4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="48" y="4" width="24" height="12" rx="3"/>
            <line x1="58" y1="16" x2="40" y2="24"/>
            <line x1="62" y1="16" x2="80" y2="24"/>
            <rect x="28" y="24" width="24" height="12" rx="3"/>
            <rect x="68" y="24" width="24" height="12" rx="3"/>
            <line x1="40" y1="36" x2="40" y2="40" stroke-dasharray="3 3"/>
            <line x1="80" y1="36" x2="80" y2="40" stroke-dasharray="3 3"/>
            <circle cx="80" cy="40" r="3.6" fill="#FF7A59" stroke="none"/>
          </svg>
        </div>
        <div class="sub">walks root → leaf</div>
      </div>
      <span class="sg-arrow hot"></span>
      <div class="el-stat" style="font-size:2.6rem">~20</div>
    </div>
    <div class="el-small sg-dim" style="margin-top:.6rem">~20 comparisons · 1 row returned</div>
  </div>
</div>

<div class="mt-4">
  <span class="el-callout" style="display:inline-flex;max-width:1120px">
    <span class="c-ico">i</span>
    <span class="c-body">An index trades <b>extra storage</b> for <b>read speed</b> — pay it once, query forever.</span>
  </span>
</div>

<!--
Slide 2 — content. One focused idea: a query without an index
(full scan, O(n), reads every row) vs with an index (tree walk,
~20 comparisons, one row). Uses .sg-ico-card containers holding
thin-stroke line-art icons (a flat row of rows vs a small tree),
shared .el-card / .el-stat, theme .sg-card / .sg-badge / .sg-arrow.
Coral is the micro-accent — one "you are here" dot per icon. An
.el-callout closes the tradeoff. Fits one screen.
-->

---
class: signal-teal-deck
---

<div class="text-center" style="margin-top:1.4rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.2rem">Index <span class="sg-accent">this</span> query</h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:760px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">Given <code>WHERE email = ?</code> on a 5M-row users table,
      name the column you'd index and the one query shape that would
      still ignore it. Post your answer.</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="sg-chip solid">▶ subscribe for more databases</span>
    <span class="el-chip" style="color:#475569">next: composite indexes, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge + solid teal
subscribe chip + one-line dim "next" tease. No mascots, no stacked
flourishes — vertical footprint small, nothing cut off.
-->