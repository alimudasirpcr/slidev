---
theme: default
title: "Cloud Blue — theme demo"
info: |
  ## Cloud Blue theme
  Light ice-white bg (#F4F8FB), cloud-blue primary (#2563EB) (AWS/Azure-adjacent),
  slate-navy ink (#0F172A). Architecture-diagram-first: rounded cloud-console
  service cards + boxes-and-arrows dominate. Orange #F97316 is callout-only
  (cost / risk / limitation), never decorative.
class: cloud-blue-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div style="max-width:1140px">
  <div class="el-kicker"><span class="dot"></span>CLOUD · ONE REQUEST, TRACED</div>

  <h1 style="margin-top:.6rem;font-size:2.5rem">A serverless request, <span class="cb-accent">traced</span></h1>
  <div class="el-small" style="margin-top:.2rem;max-width:760px">Three cloud-console services stand between a click and a row in the database — follow the arrows.</div>

  <div class="flex items-center gap-4" style="margin-top:2rem;flex-wrap:wrap">
    <div class="cb-service">
      <div class="slot">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </div>
      <div class="col"><div class="lab">API Gateway</div><div class="sub">ROUTE /orders</div></div>
    </div>
    <div class="cb-arrow" style="width:54px"></div>
    <div class="cb-service active">
      <div class="slot">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 L4 14 h7 l-1 8 9-12 h-7 z"/></svg>
      </div>
      <div class="col"><div class="lab">Lambda</div><div class="sub">handler.js</div></div>
    </div>
    <div class="cb-arrow" style="width:54px"></div>
    <div class="cb-service">
      <div class="slot">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6 v12 c0 1.7 3.6 3 8 3 s8-1.3 8-3 V6"/><path d="M4 12 c0 1.7 3.6 3 8 3 s8-1.3 8-3"/></svg>
      </div>
      <div class="col"><div class="lab">DynamoDB</div><div class="sub">orders table</div></div>
    </div>
  </div>

  <div class="flex gap-5 mt-5" style="align-items:center">
    <span class="cb-chip">HTTP in</span>
    <span class="cb-arrow" style="width:34px"></span>
    <span class="cb-chip solid">query → row</span>
  </div>
</div>

<div class="tt-logo" style="position:absolute;left:3rem;bottom:1.5rem;display:inline-flex;align-items:center;gap:.5rem">
  <svg width="26" height="26" viewBox="0 0 30 30" fill="none"><path d="M8 18 a6 6 0 0 1 1-11.8 a7 7 0 0 1 13 1.4 a5 5 0 0 1 -1 9.8 z" stroke="#2563EB" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="15" r="2.4" fill="#38BDF8"/></svg>
  <span style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:.9rem;letter-spacing:.2em;text-transform:uppercase"><span style="color:#2563EB">Cloud</span><span style="color:#0F172A">Blue</span></span>
</div>

<!--
Slide 1 — title in the architecture-diagram-first pattern: a three-node
service chain (API Gateway -> Lambda -> DynamoDB) rendered as cloud-console
service cards joined by blue arrow connectors. Thin-stroke line-art icons
(stroke, not fill) in the accent blue. The active node (Lambda) carries the
blue border + soft shadow. Chips + a small arrow reinforce the request flow.
No orange anywhere on the title slide.
-->

---
class: cloud-blue-deck
---

<div class="el-kicker"><span class="dot"></span>CLOUD · ONE IDEA</div>

<h1 style="margin-top:.5rem;font-size:2.3rem">The <span class="cb-accent">cold start</span> you didn't budget for</h1>

<div class="flex gap-5 mt-4" style="max-width:1120px;align-items:flex-start">
  <div class="col" style="flex:1.4">
    <div class="flex items-center gap-3" style="flex-wrap:wrap">
      <div class="cb-service"><div class="slot"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></div><div class="col"><div class="lab">API GW</div><div class="sub">~2 ms</div></div></div>
      <div class="cb-arrow" style="width:40px"></div>
      <div class="cb-service active"><div class="slot"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 L4 14 h7 l-1 8 9-12 h-7 z"/></svg></div><div class="col"><div class="lab">Lambda</div><div class="sub">init 480 ms</div></div></div>
      <div class="cb-arrow" style="width:40px"></div>
      <div class="cb-service"><div class="slot"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6 v12 c0 1.7 3.6 3 8 3 s8-1.3 8-3 V6"/></svg></div><div class="col"><div class="lab">DynamoDB</div><div class="sub">12 ms</div></div></div>
    </div>

    <div class="el-meter" style="margin-top:1.1rem;max-width:520px">
      <div class="m-head"><span>p50 latency</span><span class="v">494 ms</span></div>
      <div class="el-meter-track"><div class="el-meter-fill" style="width:74%"></div></div>
      <div class="m-head" style="margin-top:.3rem"><span class="cb-dim" style="font-size:.78rem">of which Lambda init = 97%</span><span class="cb-dim" style="font-size:.78rem">480 ms</span></div>
    </div>
  </div>

  <div style="flex:1">
    <div class="cb-callout">
      <div class="flag">!</div>
      <div class="body">A single idle Lambda costs <b>~$0</b> — but a fleet of 200
      warming every 5 min adds <b>$34 / mo</b> before a single user request.
      Concurrency scales the bill, not just the latency.</div>
    </div>
    <div class="el-card" style="margin-top:.9rem;padding:.9rem 1.1rem">
      <div class="el-small"><b>fix:</b> provisioned concurrency on the hot path,
      scheduled pings off it.</div>
    </div>
  </div>
</div>

<!--
Slide 2 — content. The full request trace as a boxes-and-arrows chain
(.cb-service) with per-node latency, an .el-meter showing p50 latency and
the Lambda-init share, and ONE orange .cb-callout flagging the cost
surprise (the only place orange appears). Reuses shared .el-card +
.el-meter alongside theme classes. One focused idea, fits one screen.
-->

---
class: cloud-blue-deck
---

<div class="text-center" style="margin-top:1.3rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.2rem">Trace <span class="cb-accent">your</span> next cold start</h1>

  <div class="flex justify-center mt-4">
    <div class="el-challenge" style="max-width:720px;text-align:left">
      <div class="tag"><span class="arrow">?</span>COMMENT CHALLENGE</div>
      <div class="el-small">Open CloudWatch for one Lambda. Post the split between
      Init / Invoke / Overhead for your slowest request.</div>
    </div>
  </div>

  <div class="mt-4 flex justify-center gap-4">
    <span class="cb-chip solid">▶ subscribe for more cloud</span>
    <span class="el-chip" style="color:#475569">next: provisioned concurrency, gently</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + el-challenge (Comment Challenge)
+ a solid blue subscribe chip + a one-line dim "next" tease. No mascots,
no stacked flourishes — small vertical footprint so nothing is cut off.
-->