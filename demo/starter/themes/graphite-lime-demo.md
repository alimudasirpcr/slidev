---
theme: default
title: "Graphite & Lime — theme demo"
info: |
  ## Graphite & Lime theme
  Dark graphite bg (#1F2937) with a single lime accent (#A3E635 / #84CC16)
  used EXCLUSIVELY to mark active/success workflow states; cool gray
  (#94A3B8) marks pending/inactive — color literally encodes workflow
  status. Workflow/pipeline diagrams as the visual backbone, echoing
  n8n's node-and-edge canvas. Bad/red reserved for failures only.
class: graphite-lime-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div class="el-kicker"><span class="dot"></span>N8N · ONE WORKFLOW</div>

<div class="tt-free" style="max-width:1100px;margin-top:.7rem">
  <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:3.4rem;line-height:.98;letter-spacing:-.02em;color:#E5E7EB">
    An <span style="color:#A3E635">invoice workflow</span>
  </div>
  <div style="font-family:'Space Grotesk',sans-serif;font-weight:500;font-size:1.6rem;line-height:1.15;color:#B4BDC9;margin-top:.25rem">
    where color is status — lime runs, gray waits
  </div>
</div>

<div class="gl-canvas" style="margin-top:1.6rem;max-width:1100px">
  <div style="display:flex;align-items:center;gap:.4rem">
    <div class="gl-node active">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Email Trigger</div>
      <div class="gl-n-sub">ACTIVE · gmail</div>
    </div>
    <span class="gl-edge active"></span>
    <div class="gl-node active">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Extract</div>
      <div class="gl-n-sub">ACTIVE · pdf</div>
    </div>
    <span class="gl-edge pending"></span>
    <div class="gl-node pending">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Post</div>
      <div class="gl-n-sub">PENDING · http</div>
    </div>
  </div>

  <div style="display:flex;gap:.7rem;margin-top:1.3rem">
    <span class="gl-chip solid">● active</span>
    <span class="gl-chip gray">○ pending</span>
    <span class="gl-chip">3 / 3 nodes wired</span>
  </div>
</div>

<!--
Slide 1 — title in the workflow-canvas style: a two-line headline (lime
subject + gray clarifier), then a 3-node pipeline (Email Trigger -> Extract
-> Post) on the .gl-canvas dotted-grid background. Lime borders + dots mark
the two ACTIVE nodes; a gray dashed border + gray dot mark the PENDING Post
node; the connector into Post is a gray dashed .gl-edge. Status legend chips
underneath. Lime is used ONLY on active states — the accent discipline.
-->

---
class: graphite-lime-deck
---

<div class="el-kicker"><span class="dot"></span>AUTOMATION · STATUS ENCODING</div>

<h1 style="margin-top:.5rem;font-size:2.3rem">Five nodes, two <span class="gl-lime">live</span>, three <span class="gl-gray">queued</span></h1>

<div class="gl-canvas" style="margin-top:1.2rem;max-width:1140px">
  <div style="display:flex;align-items:center;gap:.35rem;flex-wrap:nowrap">
    <div class="gl-node active">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Email Trigger</div>
      <div class="gl-n-sub">ACTIVE</div>
    </div>
    <span class="gl-edge active"></span>
    <div class="gl-node active">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Extract PDF</div>
      <div class="gl-n-sub">ACTIVE</div>
    </div>
    <span class="gl-edge pending"></span>
    <div class="gl-node pending">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Validate</div>
      <div class="gl-n-sub">PENDING</div>
    </div>
    <span class="gl-edge pending"></span>
    <div class="gl-node pending">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Post to ERP</div>
      <div class="gl-n-sub">PENDING</div>
    </div>
    <span class="gl-edge pending"></span>
    <div class="gl-node pending">
      <span class="gl-dot"></span>
      <div class="gl-n-title">Slack Notify</div>
      <div class="gl-n-sub">PENDING</div>
    </div>
  </div>
</div>

<div class="flex gap-6 mt-4" style="max-width:1140px">
  <div class="el-card" style="flex:1.4">
    <div class="hd"><span class="gl-step active">1</span><span class="el-hl">Color encodes state</span></div>
    <div class="el-small">Every node carries its status on its border + dot. You read the
    pipeline's health at a glance — no labels needed. Lime = ran, gray = waiting.</div>
  </div>
  <div class="el-card" style="flex:1">
    <div class="el-meter">
      <div class="m-head"><span>progress</span><span class="v">2 / 5</span></div>
      <div class="el-meter-track"><div class="el-meter-fill" style="width:40%"></div></div>
    </div>
    <div class="el-small" style="margin-top:.6rem"><span class="gl-lime">2 active</span> · <span class="gl-gray">3 pending</span></div>
  </div>
</div>

<!--
Slide 2 — content. The full 5-node n8n invoice workflow on a .gl-canvas:
Email Trigger and Extract PDF are ACTIVE (lime borders + lime dots, solid
lime .gl-edge between them); Validate, Post to ERP, and Slack Notify are
PENDING (gray dashed borders, gray dots, dashed gray .gl-edge connectors).
Two .el-card panels below — one explains the status-encoding idea, the
other shows an .el-meter at 40% (2/5 active). Lime stays on active states
only; gray owns every pending element. One focused idea, one screen.
-->

---
class: graphite-lime-deck
---

<div class="text-center" style="margin-top:1.4rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.1rem">Wire your own <span class="gl-lime">node</span></h1>

  <div class="flex justify-center mt-5">
    <div class="el-challenge" style="max-width:740px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">Add a 6th node after Slack Notify — say, archive to S3. Which
      color does it get the moment it's wired in, and why?</div>
    </div>
  </div>

  <div class="mt-5 flex justify-center gap-4">
    <span class="gl-chip solid">▶ subscribe for more n8n</span>
    <span class="el-chip" style="color:#B4BDC9">next: branching & error paths</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge + solid lime
subscribe chip + one-line dim "next" tease. No mascots, no stacked
flourishes — vertical footprint small, bottom visible (the overflow
lesson: keep the outro lean). Lime appears only on the headline accent
word and the solid subscribe chip.
-->