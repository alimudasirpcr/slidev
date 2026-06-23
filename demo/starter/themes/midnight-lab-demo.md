---
theme: default
title: "Midnight Lab — theme demo"
info: |
  ## Midnight Lab theme
  Dark navy lab with cyan glow — built for tech/AI explainers and code walkthroughs.
class: midnight-lab-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div class="text-center" style="margin-top:1.4rem;">

<div class="el-kicker" style="justify-content:center;">
  <span class="dot"></span> MIDNIGHT LAB · THEME DEMO
</div>

<h1 style="margin-top:.9rem;">What is an <b>embedding</b>?</h1>

<div class="el-subtitle" style="color:var(--el-ink-2); margin-top:.5rem;">
  Turning meaning into numbers a model can reason over.
</div>

<div class="el-row el-center el-wrap" style="justify-content:center; gap:1.6rem; margin-top:1.8rem;">
  <div class="el-swatch" style="width:130px;">
    <div class="chip" style="background:#0F1B2B; border-color:var(--el-line-2);"></div>
    <div class="nm">navy</div>
    <div class="hex">#0F1B2B</div>
  </div>
  <div class="el-swatch" style="width:130px;">
    <div class="chip" style="background:#1F3B5C;"></div>
    <div class="nm">panel</div>
    <div class="hex">#1F3B5C</div>
  </div>
  <div class="el-swatch" style="width:130px;">
    <div class="chip" style="background:#00B4D8;"></div>
    <div class="nm">accent</div>
    <div class="hex">#00B4D8</div>
  </div>
  <div class="el-swatch" style="width:130px;">
    <div class="chip" style="background:#7FD8FF;"></div>
    <div class="nm">glow</div>
    <div class="hex">#7FD8FF</div>
  </div>
</div>

<div style="margin-top:1.4rem;">
  <span class="ml-chip">cyan-glow · space-grotesk</span>
  <span class="ml-badge ghost" style="margin-left:.6rem; vertical-align:-0.55rem;">v1</span>
</div>

</div>

---
class: midnight-lab-deck
---

<div class="el-kicker"><span class="dot"></span> MICRO-EXPLAINER</div>
<h2 style="font-family:'Space Grotesk',sans-serif; font-size:1.7rem; font-weight:700; margin:.6rem 0 .9rem; color:#F4F6FA;">
  A word becomes a <span class="ml-accent">vector</span> — and nearby vectors mean similar things.
</h2>

<div class="el-row el-center" style="gap:.6rem; margin-bottom:1rem;">
  <div class="ml-card" style="flex:1; min-width:0;">
    <div class="hd">Input</div>
    <div style="font-size:1rem; color:var(--el-ink-2); line-height:1.35;">A token like <span class="ml-mono ml-light">"king"</span> — text the model can't do math on yet.</div>
  </div>
  <div class="ml-arrow glow"></div>
  <div class="ml-card" style="flex:1; min-width:0;">
    <div class="hd">Embed model</div>
    <div style="font-size:1rem; color:var(--el-ink-2); line-height:1.35;">A trained neural net maps the token into a <span class="ml-cyan">high-dimensional space</span>.</div>
  </div>
  <div class="ml-arrow glow"></div>
  <div class="ml-card" style="flex:1; min-width:0;">
    <div class="hd">Vector</div>
    <div style="font-size:1rem; color:var(--el-ink-2); line-height:1.35;">Out comes a list of numbers — the <b>embedding</b>. Similar words land <b>close together</b>.</div>
  </div>
</div>

<div class="el-row el-center" style="gap:1.2rem; align-items:stretch;">
  <div class="ml-code" style="flex:1; min-width:0;">
<span class="c"># 384-dim embedding, truncated</span><br>
king&nbsp;&nbsp;= [<span class="v">0.21</span>, <span class="v">-0.04</span>, <span class="v">0.18</span>, <span class="c">…</span>]<br>
queen = [<span class="v">0.23</span>, <span class="v">-0.02</span>, <span class="v">0.17</span>, <span class="c">…</span>] <span class="c"># ← near king</span>
  </div>
  <div class="el-callout" style="flex:1.1; min-width:0; padding:1rem 1.2rem;">
    <div class="c-ico">→</div>
    <div class="c-body" style="font-size:1rem; line-height:1.4;">Distance <b>is</b> meaning. Cosine similarity between two vectors scores how alike two words are — the basis of search, RAG, and semantic clustering.</div>
  </div>
</div>

---
class: midnight-lab-deck
---

<div class="text-center" style="margin-top:1.1rem;">

<div class="el-kicker" style="justify-content:center;"><span class="dot"></span> OVER TO YOU</div>

<div class="el-challenge" style="max-width:760px; margin:1rem auto 0; padding:1.1rem 1.4rem;">
  <div class="tag" style="margin-bottom:.6rem;">
    <span class="arrow">→</span> COMMENT CHALLENGE
  </div>
  <div style="font-size:1.05rem; color:var(--el-ink); line-height:1.4;">
    Which two words would you expect to have the <b>closest</b> embeddings — and which pair would be <b>farthest</b>? Drop your guess below.
  </div>
</div>

<div style="margin-top:.9rem;">
  <span class="el-chip warm">▸ Subscribe for more AI explainers</span>
</div>

<div class="el-small" style="color:var(--el-ink-3); margin-top:.7rem;">
  Next up: <span class="ml-light">cosine similarity, visualized.</span>
</div>

</div>