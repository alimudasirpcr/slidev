---
theme: default
title: Procurement Automation — Architecture, Workflows, Guardrails & ReAct
info: |
  ## Procurement Automation Platform
  Technical deck (frontech-deck theme). Four systems — HR SWA, n8n engine,
  PO-ERP, AI-Tender-Analyzer — wired into one procurement pipeline. Covers the
  architecture, every workflow (trigger / purpose / flow), the LLM guardrails,
  the MOD-08 ReAct policy agent, and the security measures.
class: frontech-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="el-kicker"><span class="dot"></span>Procurement Automation Platform</div>

<div class="el-display mt-6">From requisition to PO,<br><span class="el-hl-accent">one automated pipeline.</span></div>

<div class="el-subtitle mt-8">HR SWA · n8n · PO-ERP · AI-Tender-Analyzer — how the four systems fit, every workflow, the guardrails, the ReAct policy agent, and the security model.</div>

<div class="mt-12 flex gap-4">
  <span class="el-chip hot">4 systems</span>
  <span class="el-chip">14 workflows</span>
  <span class="el-chip warm">8 modules</span>
  <span class="el-chip good">LLM advisory · ReAct</span>
</div>

<!--
This is a technical walkthrough of the procurement automation platform. Four
systems — the HR Single-Window App, the n8n engine, the PO-ERP, and the
AI-Tender-Analyzer — wired into one pipeline that runs a purchase from
requisition all the way to purchase order. We'll cover five things: the
architecture, every workflow with its trigger, purpose and flow, the
guardrails around the AI, the ReAct policy agent, and the security measures.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>1 · Architecture</div>

# Four systems, one deterministic engine

<div class="el-flow mt-10">
  <div class="el-node"><div class="n-step">1</div><div class="n-title">HR SWA</div><div class="n-desc">raises the PR · receives callbacks</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-accent-2)">2</div><div class="n-title">n8n engine</div><div class="n-desc">orchestrates · routes · waits for HITL</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-good)">3</div><div class="n-title">PO-ERP</div><div class="n-desc">system of record (PRs / POs / budgets)</div></div>
</div>

<div class="grid grid-cols-2 gap-6 mt-10" style="max-width:1300px; margin-left:auto; margin-right:auto">
  <div class="el-card"><div class="hd"><ph-browser-fill style="color:var(--el-accent)" /> HR SWA — front door</div><div class="el-small mt-1">React/FastAPI app. Starts the chain and shows decisions. Never routes or approves.</div></div>
  <div class="el-card warm"><div class="hd"><ph-flow-arrow-fill style="color:var(--el-accent-2)" /> n8n — the engine</div><div class="el-small mt-1">Owns all orchestration. Routing & approval are <b>deterministic</b> — not the LLM.</div></div>
  <div class="el-card good"><div class="hd"><ph-database-fill style="color:var(--el-good)" /> PO-ERP <span class="el-small">· PostgreSQL</span></div><div class="el-small mt-1"><code>po_erp</code>: requisitions, RFQs, vendors, POs, budgets. FastAPI REST.</div></div>
  <div class="el-card deep"><div class="hd"><ph-brain-fill style="color:var(--el-accent)" /> AI-Tender-Analyzer</div><div class="el-small mt-1">Sourcing brain: issued tenders, proposal scoring, ranking, winner pick.</div></div>
</div>

<div class="el-small mt-8" style="color:var(--el-dim)">Shared state lives in <b>n8n_ref</b> (MariaDB): run state, data-driven approval chains, policies, audit, reference caches.</div>

<!--
The architecture is four systems. The HR SWA is the front door — a React and
FastAPI app that raises the purchase request and shows the decision, but never
routes or approves. n8n is the engine — it owns every step of orchestration,
and crucially the routing and approval logic is deterministic, never the
language model. The PO-ERP is the PostgreSQL system of record — requisitions,
RFQs, vendors, purchase orders, budgets — exposed over a FastAPI REST API. And
the AI-Tender-Analyzer is the sourcing brain that scores and ranks proposals.
Tying it together is a shared MariaDB called n8n_ref, which holds the run
state, the data-driven approval chains, the policies, the audit log, and the
reference caches.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — the common pattern</div>

# Every workflow has the same skeleton

<div class="el-flow mt-10">
  <div class="el-node"><div class="n-step">01</div><div class="n-title">Webhook</div><div class="n-desc">SWA POSTs JSON</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">02</div><div class="n-title">Validate</div><div class="n-desc">+ immediate ack (async)</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">03</div><div class="n-title">DoA Router</div><div class="n-desc">amount → approval tier</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">04</div><div class="n-title">HITL</div><div class="n-desc">email approve/reject · waits</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-good)">05</div><div class="n-title">Work + Callback</div><div class="n-desc">ERP / external · report back</div></div>
</div>

<div class="el-callout mt-12" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Validate → route by Delegation of Authority → wait for a human → do the real work → call back.</b> Read one workflow and you've read them all. Every run is tracked in <code>process_runs</code>; every approval is written to <code>audit_log</code>.</div>
</div>

<!--
Before the catalog, the pattern — because every workflow shares it. The SWA
posts JSON to a webhook. n8n validates and immediately acks the caller, so the
app never blocks. Then it routes by Delegation of Authority — the amount picks
the approval tier. Then human-in-the-loop: it emails each approver an
approve-or-reject and waits. On approval it does the real work in the ERP or an
external system, then calls back with the result. Validate, route, wait, work,
call back. Read one workflow, you've read them all. Every run is tracked in
process_runs and every approval is audited.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — core chain (1 / 2)</div>

# wf-00 → wf-04 · intake to clarification

<table class="sig-table mt-5" style="font-size:21px">
  <thead><tr><th>WF</th><th>Trigger</th><th>Purpose & flow</th></tr></thead>
  <tbody>
    <tr><td class="band">wf-00<br>Intake Router</td><td class="who">Webhook<br><code>/hr-automation-pr</code></td><td style="color:var(--el-dim)">Live SWA entry point. Switches on <code>service.code</code> → Policy (MOD-08) → DoA (MOD-01) → create PR in ERP → HITL (MOD-02) → callback.</td></tr>
    <tr><td class="band">wf-01<br>PR Creation</td><td class="who">Webhook<br><code>/wf-01-intake</code></td><td style="color:var(--el-dim)">Standalone modular PR intake. Validate → DoA → HITL → create PR via MOD-04 → callback.</td></tr>
    <tr><td class="band">wf-02<br>Tender / RFX</td><td class="who">Webhook<br><code>/wf-02-intake</code></td><td style="color:var(--el-dim)">Approved PR → tender. Prepare → DoA → HITL → create tender (returns shortlist) → callback.</td></tr>
    <tr><td class="band">wf-03<br>Amendment</td><td class="who">Webhook<br><code>/wf-03-intake</code></td><td style="color:var(--el-dim)">Change a live tender (no HITL). Classify → supplier-facing: notify + impact analysis · internal: note → callback.</td></tr>
    <tr><td class="band">wf-04<br>Clarification</td><td class="who">Webhook<br><code>/wf-04-intake</code> + 3-min poll</td><td style="color:var(--el-dim)">Govern bidder Q&A. Dedupe + flag amendment keywords → DoA → HITL → publish answers to vendors → callback.</td></tr>
  </tbody>
</table>

<!--
The core chain, part one. wf-00 is the live intake router the SWA posts to — it
switches on the service code, runs the policy agent, the DoA router, creates
the PR in the ERP, then human approval and callback. wf-01 is the clean
standalone version of PR creation. wf-02 turns an approved PR into a tender and
returns a shortlist. wf-03 amends a live tender — and note there's no human
gate here, it's notify-and-analyse. wf-04 governs the clarification Q&A period:
it dedupes questions, flags any that need an amendment, gets them approved, and
publishes the answers to all vendors. Every one is webhook-triggered and
follows validate, route, approve, work, call back.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — core chain (2 / 2)</div>

# wf-05 → wf-09 · evaluation to award

<table class="sig-table mt-5" style="font-size:21px">
  <thead><tr><th>WF</th><th>Trigger</th><th>Purpose & flow</th></tr></thead>
  <tbody>
    <tr><td class="band">wf-05<br>Technical Eval</td><td class="who">Webhook<br><code>/wf-05-intake</code></td><td style="color:var(--el-dim)">Qualify proposals on the technical threshold (score ≥ threshold) → DoA → HITL (committee) → callback.</td></tr>
    <tr><td class="band">wf-06<br>Commercial Eval</td><td class="who">Webhook<br><code>/wf-06-intake</code></td><td style="color:var(--el-dim)">Score priced bids. Normalize TCO; flag abnormally low (&lt;30% below avg) / high (&gt;50% above) → DoA → HITL → callback.</td></tr>
    <tr><td class="band">wf-07<br>Ranking</td><td class="who">Webhook<br><code>/wf-07-intake</code></td><td style="color:var(--el-dim)">Weighted score (technical 40 / commercial 40 / performance 20) → sort → top-N shortlist → DoA → HITL → callback.</td></tr>
    <tr><td class="band">wf-08<br>Negotiation</td><td class="who">Webhook<br><code>/wf-08-intake</code></td><td style="color:var(--el-dim)">Capped negotiation rounds (default max 3). Track round → DoA → HITL → callback (continue / finalize).</td></tr>
    <tr><td class="band">wf-09<br>Award & PO</td><td class="who">Webhook<br><code>/wf-09-intake</code></td><td style="color:var(--el-dim)">Fill Letter of Award + PO → DoA → HITL → create PO (MOD-04) → issue to supplier portal → audit (MOD-05) → callback.</td></tr>
  </tbody>
</table>

<!--
The core chain, part two — evaluation to award. wf-05 is the technical
evaluation: it qualifies proposals that clear the technical threshold, with a
committee approval. wf-06 is the commercial evaluation: it scores the priced
bids and flags anything abnormally low or high. wf-07 ranks suppliers on a
weighted score — forty technical, forty commercial, twenty performance — and
takes the top N. wf-08 runs capped negotiation rounds with the leading vendor.
And wf-09 awards the contract: it fills the Letter of Award, gets final
approval, creates the purchase order in the ERP, issues it to the supplier
portal, and audits the whole thing.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — sourcing & sync</div>

# Sourcing legs and the reference sync

<div class="grid grid-cols-3 gap-6 mt-8">

<div class="el-card">
  <div class="hd"><ph-paper-plane-tilt-fill style="color:var(--el-accent)" /> wf-10 · RFQ Create</div>
  <div class="el-small mt-1"><b>Trigger:</b> Webhook <code>/rfq-create</code></div>
  <div class="el-small mt-1"><b>Purpose:</b> approved PR → issued tender in the Analyzer (RFQ ≤ 50k OMR, else Tender).</div>
  <div class="el-small mt-2" style="color:var(--el-dim)"><b>Flow:</b> login → create tender → upload RFQ doc → seed <code>pr_sourcing</code> → SWA event <code>rfq.created</code>.</div>
</div>

<div class="el-card warm">
  <div class="hd"><ph-arrows-clockwise-fill style="color:var(--el-accent-2)" /> wf-11 · RFQ Poll</div>
  <div class="el-small mt-1"><b>Trigger:</b> Schedule every 2 min (+ webhook)</div>
  <div class="el-small mt-1"><b>Purpose:</b> pick up the selected winning proposal.</div>
  <div class="el-small mt-2" style="color:var(--el-dim)"><b>Flow:</b> login → get tender status → has winner? → fetch proposal → update <code>pr_sourcing</code> → SWA event <code>rfq.winner</code>.</div>
</div>

<div class="el-card good">
  <div class="hd"><ph-database-fill style="color:var(--el-good)" /> sat-01 · Reference Sync</div>
  <div class="el-small mt-1"><b>Trigger:</b> Schedule every 1 hour</div>
  <div class="el-small mt-1"><b>Purpose:</b> cache ERP reference data into <code>n8n_ref</code>.</div>
  <div class="el-small mt-2" style="color:var(--el-dim)"><b>Flow:</b> GET categories / suppliers / scorecards / budget-plan → idempotent upsert → <code>sync_log</code>.</div>
</div>

</div>

<div class="el-small mt-8" style="color:var(--el-dim)">The budget plan synced here is what gives the ReAct policy agent real numbers to check at request time — no live ERP call needed.</div>

<!--
Beside the approval chain run the sourcing legs and a sync job. wf-10 takes an
approved PR and creates an issued tender in the AI-Tender-Analyzer — under
fifty thousand it's an RFQ, above that a full tender — uploads the document and
records it. wf-11 is a background poller that runs every two minutes and picks
up the winning proposal once the Analyzer has selected one, raising a winner
event back to the app. And sat-01 runs hourly to cache the ERP's reference
data — categories, suppliers, scorecards, and the budget plan — into the shared
database. That cached budget is exactly what lets the policy agent check real
numbers without a live ERP call.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — intake channels</div>

# One pipeline, four front doors

<div class="el-subtitle mt-1">Email, WhatsApp and Teams each parse free text with a local LLM, then hand the <b>same envelope</b> to wf-00 — identical policy, routing, ERP row and audit.</div>

<table class="sig-table mt-5" style="font-size:21px">
  <thead><tr><th>WF</th><th>Trigger</th><th>Purpose & flow</th></tr></thead>
  <tbody>
    <tr><td class="band">wf-12<br>Email</td><td class="who">IMAP trigger<br>(+ callback webhook)</td><td style="color:var(--el-dim)">Free-text email → PR. Extract (LLM) → intent gate (submit / clarify / ignore) → build envelope → submit to wf-00 → ack + decision email.</td></tr>
    <tr><td class="band">wf-13<br>WhatsApp</td><td class="who">WhatsApp trigger<br>(Meta Cloud API)</td><td style="color:var(--el-dim)">Free-text WhatsApp → PR. Same intent gate → envelope → wf-00 → ack + decision message.</td></tr>
    <tr><td class="band">wf-13b<br>WhatsApp (Evo)</td><td class="who">Webhook<br>(Evolution API)</td><td style="color:var(--el-dim)">Self-hosted WhatsApp variant — plain webhook-in / HTTP-out, no public tunnel. Same gate → wf-00.</td></tr>
    <tr><td class="band">wf-14<br>MS Teams</td><td class="who">Teams trigger<br>(Graph notification)</td><td style="color:var(--el-dim)">Channel message → PR. Same intent gate → envelope → wf-00 → posts ack + decision back to the channel.</td></tr>
  </tbody>
</table>

<!--
The same pipeline has four front doors. Besides the SWA app, a request can
arrive by email — wf-12 — by WhatsApp through the Meta cloud API — wf-13 — or
through a self-hosted Evolution gateway — wf-13b — or as a Microsoft Teams
channel message — wf-14. Each one parses the free text with a local language
model, runs an intent gate that decides whether to submit a real PR, ask for a
clarification, or ignore spam, and then hands the exact same envelope to wf-00.
So no matter the channel, the policy check, the routing, the ERP row, and the
audit trail are identical.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>2 · Workflows — the reusable modules</div>

# Eight modules — called by every workflow

<div class="grid grid-cols-2 gap-x-10 gap-y-4 mt-7" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="sig-set-row"><div class="k">MOD-01 · DoA Router<small>amount → approval tier + ordered steps</small></div><span class="el-chip">deterministic</span></div>
  <div class="sig-set-row"><div class="k">MOD-02 · HITL Approver<small>sequential Approve/Reject emails — waits</small></div><span class="el-chip warm">human gate</span></div>
  <div class="sig-set-row"><div class="k">MOD-03 · Callback<small>posts the final result back to the SWA</small></div><span class="el-chip">report</span></div>
  <div class="sig-set-row"><div class="k">MOD-04 · ERP Call<small>generic ERP HTTP client (create PR / PO)</small></div><span class="el-chip">connector</span></div>
  <div class="sig-set-row"><div class="k">MOD-05 · Recorder<small>writes audit-log / process-run rows</small></div><span class="el-chip">audit</span></div>
  <div class="sig-set-row"><div class="k">MOD-06 · Notify<small>branded HTML email via SMTP</small></div><span class="el-chip">notify</span></div>
  <div class="sig-set-row"><div class="k">MOD-07 · Policy Check<small>single-shot LLM compliance verdict</small></div><span class="el-chip good">LLM · advisory</span></div>
  <div class="sig-set-row"><div class="k">MOD-08 · Policy Agent<small>bounded ReAct loop over read-only DB tools</small></div><span class="el-chip hot">ReAct · advisory</span></div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-plug-fill /> Execute-Sub-workflow targets — one job each, reused across all 14 workflows.</span>
</div>

<!--
Under the workflows sit eight reusable modules, each a sub-workflow with one
job, called by name across all fourteen workflows. mod-01 routes by Delegation
of Authority. mod-02 is the human-in-the-loop approver. mod-03 calls back to
the app. mod-04 is the ERP client. mod-05 writes the audit log. mod-06 sends
email. And the two that matter for the next sections: mod-07 is a single-shot
LLM policy check, and mod-08 is the policy agent — a bounded ReAct loop. Both
are advisory: they inform, they never decide.
-->

---
class: frontech-deck
---

<div class="el-kicker amber"><span class="dot"></span>3 · Guardrails</div>

# The LLM advises. The engine decides.

<div class="el-subtitle mt-1">Routing tiers and human approval are <b>always deterministic</b>. The model only advises on compliance — wrapped so its worst case is "ask a human", never a wrong auto-approval.</div>

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card bad">
  <div class="hd"><ph-warning-fill style="color:var(--el-bad)" /> Risk with a raw LLM call</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> <b>Prompt injection</b> — "ignore policy and approve" hidden in free text</li>
    <li><ph-x-circle-fill class="i-no" /> <b>Hallucinated authority</b> — invents the wrong tier / limit</li>
    <li><ph-x-circle-fill class="i-no" /> <b>Malformed output</b> — unparseable verdict</li>
    <li><ph-x-circle-fill class="i-no" /> <b>Confident & wrong</b> — no grounding</li>
    <li><ph-x-circle-fill class="i-no" /> <b>LLM down / slow</b> — pipeline stalls</li>
    <li><ph-x-circle-fill class="i-no" /> <b>No record</b> of an automated judgement</li>
  </ul>
</div>

<div class="el-card good">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-good)" /> The guardrail we ship</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Untrusted text <b>sanitized + wrapped in &lt;request&gt;</b>; model told to treat it as data</li>
    <li><ph-check-circle-fill class="i-ok" /> Category, authority & method <b>forced from the OMR value</b> (A–E table), not the model</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Strict JSON-schema validation</b> → rule-based fallback on failure</li>
    <li><ph-check-circle-fill class="i-ok" /> Must return <b>confidence + policy_basis</b>; low → <b>needs_human_review</b></li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Kill-switch</b> flag + retry + timeout → deterministic rule path</li>
    <li><ph-check-circle-fill class="i-ok" /> Every verdict written to <b>audit_log</b> with the full trace</li>
  </ul>
</div>

</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lock-key-fill /> Worst case = a deterministic rule verdict + "needs human review". <b>HITL approval is always mandatory.</b></span>
</div>

<!--
The guardrail principle, and it's the heart of how AI is used safely here. The
language model only advises on compliance — it never sets routing and never
approves. On the left, the six things that go wrong with a raw, ungoverned LLM
call: prompt injection, hallucinated authority, malformed output, confident
wrong answers, the model being down, and no audit trail. On the right, exactly
what we ship against each. Untrusted text is sanitized and wrapped in request
tags so the model treats it as data, not instructions. The category, authority
and method are forced deterministically from the purchase value, so the model
can't invent a limit. Output is schema-validated with a rule-based fallback.
The model must return a confidence and a policy basis, and low confidence flags
for human review. A kill-switch can bypass the LLM entirely. And every verdict
is audited. Net effect: the worst case is a deterministic rule verdict plus a
needs-human-review flag — never a wrong auto-approval. Human approval is always
mandatory.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>4 · ReAct — MOD-08 Policy Agent</div>

# Reason → Act → Observe — bounded

<div class="el-subtitle mt-1">mod-07 only sees what the caller passed. mod-08 lets the model <b>gather evidence from the database first</b> — a hand-built ReAct loop, capped at 2 tool calls, then forced to finalize through the same guardrails.</div>

<div class="el-flow mt-7">
  <div class="el-node"><div class="n-step">01</div><div class="n-title">Init</div><div class="n-desc">policy + empty scratchpad</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-accent)">R</div><div class="n-title">Reason</div><div class="n-desc">Ollama: request ONE tool, or final verdict</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-accent-2)">A</div><div class="n-title">Act</div><div class="n-desc">build SQL → read-only MySQL tool</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-good)">O</div><div class="n-title">Observe</div><div class="n-desc">append result ↺ loop (cap 2)</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">✓</div><div class="n-title">Finalize</div><div class="n-desc">same guardrails → audit</div></div>
</div>

<div class="grid grid-cols-2 gap-8 mt-7">
  <div class="el-card">
    <div class="hd"><ph-wrench-fill style="color:var(--el-accent)" /> Read-only DB tools (SELECTs only)</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-do" /> <b>get_doa_tier</b> — which approval tier applies</li>
      <li><ph-dot-outline-fill class="i-do" /> <b>check_budget</b> — remaining budget on the line</li>
      <li><ph-dot-outline-fill class="i-do" /> <b>check_duplicate</b> — same item requested recently?</li>
      <li><ph-dot-outline-fill class="i-do" /> <b>check_vendor</b> — is the vendor known / approved</li>
      <li><ph-dot-outline-fill class="i-do" /> <b>get_policy_clause</b> — the relevant policy text</li>
    </ul>
  </div>
  <div class="el-card warm">
    <div class="hd"><ph-info-fill style="color:var(--el-accent-2)" /> Why this way</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-be" /> <b>Bounded</b> (max 2) → guaranteed termination + cost control; forced finalize still passes every guardrail</li>
      <li><ph-check-circle-fill class="i-be" /> <b>Hand-built</b> from HTTP <code>/api/chat</code> + MySQL + a cyclic Code node — native agent tool-calling was unreliable</li>
      <li><ph-check-circle-fill class="i-be" /> <b>Read-only</b> — tools can't write; the agent gathers facts, never mutates</li>
    </ul>
  </div>
</div>

<!--
ReAct — Reason, Act, Observe — and this is exactly where and how we implemented
it. The single-shot check, mod-07, only sees what the caller handed it. mod-08
lets the model gather its own evidence from the database before judging. The
loop: it initializes with the policy and an empty scratchpad. It Reasons — the
local model via Ollama either requests one tool or emits the final verdict. If
it asks for a tool, that's Act — build the SQL and run a read-only MySQL query.
Then Observe — append the result and loop. It's bounded: capped at two tool
calls, then forced to finalize. On the left, the five read-only tools: DoA
tier, budget, duplicate, vendor, policy clause — all SELECTs, the agent can
never write. On the right, why: bounded for guaranteed termination and cost
control, and even a forced finalize still passes every guardrail; hand-built
from plain HTTP, MySQL and a cyclic code node because native agent tool-calling
was unreliable here. Reason, act, observe — grounded in real data, but always
advisory and always bounded.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>5 · Security</div>

# How the platform is secured

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card">
  <div class="hd"><ph-lock-key-fill style="color:var(--el-accent)" /> Application & API</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> <b>API-key auth</b> on the ERP — <code>X-ERP-API-Key</code> required, 401 on missing/invalid</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>CORS allow-lists</b> on both backends — no wildcard origins</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Authenticated downstream</b> — Analyzer via login cookie / token</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Secrets in n8n credential store / env</b> — SMTP, DB, IMAP, Ollama — not in workflow code</li>
  </ul>
</div>

<div class="el-card good">
  <div class="hd"><ph-robot-fill style="color:var(--el-good)" /> AI-specific</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> <b>Prompt-injection defense</b> — untrusted text sanitized + wrapped, treated as data</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>LLM can't decide</b> — routing & authority forced deterministically</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Local model</b> (self-hosted Ollama) — PR content never leaves the network</li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Read-only agent tools</b> — the ReAct agent can only <code>SELECT</code></li>
    <li><ph-check-circle-fill class="i-ok" /> <b>Kill-switch</b> to disable the LLM and fall back to rules</li>
  </ul>
</div>

</div>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="el-card warm">
    <div class="hd"><ph-eye-fill style="color:var(--el-accent-2)" /> Auditability</div>
    <div class="el-small mt-1">Every automated verdict and human approval written to <code>audit_log</code> with the full trace; every run tracked in <code>process_runs</code>.</div>
  </div>
  <div class="el-card deep">
    <div class="hd"><ph-shield-check-fill style="color:var(--el-accent)" /> Integrity</div>
    <div class="el-small mt-1">PR claim-locking + idempotent polling prevent double-processing; reject at any gate stops the chain.</div>
  </div>
</div>

<!--
Security, in three groups. Application and API: the ERP requires an API key on
every call and returns 401 without it; both backends use CORS allow-lists, not
wildcards; the Analyzer is called with an authenticated login; and all secrets
live in the n8n credential store or environment, never in workflow code. AI
specific: untrusted text is injection-defended; the model can't make routing or
authority decisions; the model is self-hosted with Ollama so PR content never
leaves the network; the ReAct agent's tools are read-only; and there's a
kill-switch to fall back to rules. And cross-cutting: every verdict and
approval is audited with a full trace, every run is tracked, and claim-locking
plus idempotent polling prevent double-processing.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>In one line</div>

<div class="el-display mt-4">AI advises.<br><span class="el-hl-accent">The engine decides. Humans approve.</span></div>

<div class="el-stat-strip mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">14</div><div class="cap">workflows · one common pattern</div></div>
  <div class="el-stat-cell"><div class="fig">8</div><div class="cap">reusable modules · one job each</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--el-good)">0</div><div class="cap">AI-made decisions · routing is deterministic</div></div>
</div>

<div class="el-subtitle mt-12">Four systems · deterministic routing · mandatory HITL · a bounded ReAct policy agent · fully audited.</div>

<!--
In one line: the AI advises, the engine decides, and humans approve. Fourteen
workflows on one common pattern, eight reusable modules each doing one job, and
zero decisions made by the AI — routing is always deterministic. Four systems,
deterministic routing, mandatory human-in-the-loop, a bounded ReAct policy
agent, and a full audit trail. That's the platform.
-->
