---
theme: default
title: PR Approval & Routing — Supply Chain Automation
info: |
  ## Purchase Requisition Approval & Routing Tool
  Standalone product deck (frontech-deck theme). The PR lifecycle: a single
  requisition flows Requester → Manager → Finance Manager → Supply Chain
  Manager → Supply Chain Team (all must approve), then auto-routes to a
  Supply Chain employee by value band. Per-role pre-approval checklists (do's / don'ts), the
  human-behavior anti-patterns the system designs against, and the
  per-workflow Auto vs HITL setting.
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

<div class="el-kicker"><span class="dot"></span>Supply Chain · Procurement Automation</div>

<div class="el-display mt-6">Purchase Requisition,<br><span class="el-hl-accent">approved & routed</span> — automatically.</div>

<div class="el-subtitle mt-8">One requisition. Four sign-offs. Zero lost paperwork.<br>The tool that runs the PR from request to the right buyer's desk.</div>

<div class="mt-12 flex gap-4">
  <span class="el-chip hot">Manager → Finance → SCM → SC Team</span>
  <span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)">4 approval gates</span>
  <span class="el-chip warm">value-band routing</span>
  <span class="el-chip good">Auto / HITL switch</span>
</div>

<!--
Welcome. This deck walks through a Purchase Requisition approval and routing
tool — the system that runs every PR from the moment an end user submits it,
through four mandatory approval gates, to the right buyer's desk. We'll cover
the approval chain, value-band routing, per-role checklists, the Auto vs
Human-in-the-Loop setting, and the human-behavior anti-patterns the tool
is designed to neutralize.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>The problem</div>

# Today, a PR is a paper chase

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card bad">
  <div class="hd"><ph-warning-fill style="color:var(--el-bad)" /> What goes wrong</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Requests sit in inboxes — nobody owns the next step</li>
    <li><ph-x-circle-fill class="i-no" /> Approvers rubber-stamp or stall with no record</li>
    <li><ph-x-circle-fill class="i-no" /> Big purchases split to dodge thresholds</li>
    <li><ph-x-circle-fill class="i-no" /> Same item bought twice; budget checked too late</li>
    <li><ph-x-circle-fill class="i-no" /> Who handles which PR? Decided ad-hoc</li>
  </ul>
</div>

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> What the tool enforces</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> One ordered chain — every PR, same gates</li>
    <li><ph-check-circle-fill class="i-ok" /> A checklist behind every approval</li>
    <li><ph-check-circle-fill class="i-ok" /> Budget, duplicate & split checks at submission</li>
    <li><ph-check-circle-fill class="i-ok" /> Auto-routing to the right buyer by value</li>
    <li><ph-check-circle-fill class="i-ok" /> A full audit trail — who, when, why</li>
  </ul>
</div>

</div>

<!--
Before we show the solution, let's be honest about the problem. On the left
are the five things that go wrong in a manual PR process every single week:
requests sitting in inboxes with no owner, rubber-stamp approvals with no
verification, purchases split across PRs to dodge approval thresholds,
duplicates that slip through because budget is checked too late, and ad-hoc
assignment of who handles which PR. On the right are the five things this
tool enforces to fix every one of those problems. Notice it's a one-to-one
mapping — each enforcement on the right kills the corresponding failure on
the left.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# Who touches a requisition

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e"><div class="el-badge">1</div></div><div class="l"><b>Requester</b>End User</div></div>
  <div class="sig-actor warm"><div class="e"><div class="el-badge">2</div></div><div class="l"><b>Manager</b>business need</div></div>
  <div class="sig-actor good"><div class="e"><div class="el-badge">3</div></div><div class="l"><b>Finance Mgr</b>budget & cash</div></div>
  <div class="sig-actor"><div class="e"><div class="el-badge">4</div></div><div class="l"><b>Supply Chain Mgr</b>sourcing & vendor</div></div>
  <div class="sig-actor"><div class="e"><div class="el-badge">5</div></div><div class="l"><b>Supply Chain Team</b>team review</div></div>
  <div class="sig-actor dim"><div class="e"><div class="el-badge ghost">6</div></div><div class="l"><b>SC Employee</b>executes the buy</div></div>
</div>

<div class="el-subtitle mt-12">The first four <span class="el-hl-accent">must all approve</span>. The fifth is chosen by the system — by how much the PR is worth.</div>

<!--
Here are the six roles that touch every requisition. The end user raises the PR.
Then four approval gates must all pass in order: the Manager confirms the
business need, the Finance Manager clears the funds, the Supply Chain Manager
validates the vendor and sourcing approach, and the Supply Chain Team confirms
capacity. Only after all four approve does the system auto-assign a Supply Chain
Employee to execute — and who that employee is depends entirely on the PR's
value band, not on personal preference.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>The approval chain</div>

# All must approve — in order

<div class="el-flow mt-10">
  <div class="el-node"><div class="n-step">01</div><div class="n-title">Requester</div><div class="n-desc">Raises the PR with full specs & justification</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">02</div><div class="n-title">Manager</div><div class="n-desc">Need + budget owner sign-off</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">03</div><div class="n-title">Finance Mgr</div><div class="n-desc">Funds + controls approval</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">04</div><div class="n-title">Supply Chain Mgr</div><div class="n-desc">Vendor + sourcing sign-off</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">05</div><div class="n-title">Supply Chain Team</div><div class="n-desc">Team review & capacity check</div></div>
</div>

<div class="mt-8 flex justify-center">
  <div class="el-card hot" style="max-width: 1100px">
    <div class="flex items-center gap-5">
      <div class="el-badge">→</div>
      <div class="text-left">On the <b>final</b> approval, the PR is locked and <span class="el-hl-accent">auto-assigned</span> to a Supply Chain employee for execution — chosen by its value band.</div>
    </div>
  </div>
</div>

<div class="el-small mt-6" style="color:var(--el-dim)">Any reject sends it back to the requester with a reason — the chain never silently stops.</div>

<!--
This is the approval chain in detail. Every PR flows through these four gates
in exactly this order — no skipping, no parallel paths. Step 01 is the
submission, not an approval gate. Step 02: the Manager signs off on the
business need. Step 03: the Finance Manager clears the funds and runs
controls. Step 04: the Supply Chain Manager validates the vendor and sourcing
approach. Step 05: the Supply Chain Team confirms capacity. On the final
approval the PR is locked and auto-assigned to a Supply Chain employee. The
critical point at the bottom: any rejection at any gate sends the PR back to
the requester with a written reason. A rejection resets the chain because
prior approvals were given against the original content; if changes are minor,
prior approvers can fast-track re-approval by confirming only the delta. The
chain never silently stops.
-->

---
class: frontech-deck
---

<div class="el-kicker amber"><span class="dot"></span>The lifecycle</div>

# From request to delivered goods

<div class="el-timeline mt-16">
  <div class="el-tl-item"><div class="el-tl-dot"></div><div class="el-tl-year">1</div><div class="el-tl-label">End user <b>raises</b> the PR</div></div>
  <div class="el-tl-item"><div class="el-tl-dot"></div><div class="el-tl-year">2</div><div class="el-tl-label">Manager <b>reviews</b> need & budget</div></div>
  <div class="el-tl-item"><div class="el-tl-dot"></div><div class="el-tl-year">3</div><div class="el-tl-label">Finance <b>clears</b> funds & controls</div></div>
  <div class="el-tl-item"><div class="el-tl-dot"></div><div class="el-tl-year">4</div><div class="el-tl-label">SCM <b>approves</b> vendor & sourcing</div></div>
  <div class="el-tl-item"><div class="el-tl-dot"></div><div class="el-tl-year">5</div><div class="el-tl-label">SC Team <b>confirms</b> capacity</div></div>
  <div class="el-tl-item"><div class="el-tl-dot now"></div><div class="el-tl-year" style="color:var(--el-accent-2)">6</div><div class="el-tl-label">SC Employee <b>executes</b> the buy</div></div>
</div>

<div class="el-callout mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Key rule:</b> any rejection at any gate sends the PR back to step 1 with a reason. The chain never silently stops.</div>
</div>

<!--
Here's the same chain as a timeline — from the moment the end user raises
the PR to the moment the Supply Chain Employee executes the buy. Step 6 is
highlighted in amber because it's the destination, not another approval
gate. The callout at the bottom is worth emphasizing: the back-to-step-1 rule
is deliberate. It prevents partial approvals from accumulating — if anything
is wrong at any gate, the requester gets the PR back with a clear reason and
has to resubmit. This prevents the "approval with conditions" anti-pattern
where approvers wave something through and hope the next person catches the
problem.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>After approval · routing</div>

# Value decides who runs the buy

<div class="grid grid-cols-5 gap-6 mt-6 items-start">

<div class="col-span-3">
  <table class="sig-table">
    <thead><tr><th>PR value</th><th>Routed to</th><th>Profile</th></tr></thead>
    <tbody>
      <tr><td class="band">0 – 10,000</td><td class="who">Person 1</td><td style="color:var(--el-dim)">SC Officer — routine buys</td></tr>
      <tr><td class="band">10,000.01 – 50,000</td><td class="who">Person 2</td><td style="color:var(--el-dim)">Senior SC Officer</td></tr>
      <tr><td class="band">50,000.01 – 200,000</td><td class="who">Person 3</td><td style="color:var(--el-dim)">SC Lead — negotiated</td></tr>
      <tr><td class="band">200,000.01 +</td><td class="who">Person 4</td><td style="color:var(--el-dim)">Strategic Sourcing</td></tr>
    </tbody>
  </table>
</div>

<div class="col-span-2">
  <div class="el-card warm">
    <div class="hd"><ph-sliders-fill style="color:var(--el-accent-2)" /> Configurable</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-be" /> Bands, currency & thresholds are set in admin</li>
      <li><ph-dot-outline-fill class="i-be" /> Higher value → more senior buyer</li>
      <li><ph-dot-outline-fill class="i-be" /> Backup assignee if person is on leave</li>
      <li><ph-dot-outline-fill class="i-be" /> Load-balance within a band (optional)</li>
    </ul>
  </div>
</div>

</div>

<div class="el-small mt-6" style="color:var(--el-dim)">Routing removes the "who picks this up?" gap — and the bias that comes with hand-picking.</div>

<!--
Once the PR is approved, it doesn't just land on a random desk. The system
routes it to a specific Supply Chain employee based on the PR's total value.
The table on the left shows the four value bands: routine buys under 10k go
to an SC Officer, mid-range 10k–50k go to a Senior Officer, 50k–200k goes to
an SC Lead who can negotiate, and anything above 200k goes to Strategic
Sourcing. The card on the right highlights that this is fully configurable —
the admin sets the bands, the currency, and the thresholds. There's also a
backup assignee in case the primary person is on leave, and an optional
load-balancing feature within a band. The key point: this kills the "who
picks this up?" gap and eliminates the bias of hand-picking.
-->

---
class: frontech-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Value-band distribution</div>

# Where the PRs land

<div class="flex items-center gap-20 mt-14 justify-center">

<div class="el-donut">
  <div class="d-center"><div class="big">62%</div><div class="lbl">routine</div></div>
</div>

<div class="el-legend" style="gap:22px">
  <div class="lg"><span class="sw" style="background:var(--el-accent)"></span> <b>0–10k</b> &nbsp;62% — SC Officer</div>
  <div class="lg"><span class="sw" style="background:var(--el-accent-2)"></span> <b>10k–50k</b> &nbsp;22% — Senior Officer</div>
  <div class="lg"><span class="sw" style="background:var(--el-raised)"></span> <b>50k–200k</b> &nbsp;12% — SC Lead</div>
  <div class="lg"><span class="sw" style="background:var(--el-dim)"></span> <b>200k+</b> &nbsp;4% — Strategic Sourcing</div>
</div>

</div>

<div class="el-stack mt-10" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="seg" style="width:62%;background:var(--el-accent)">62%</div>
  <div class="seg" style="width:22%;background:var(--el-accent-2)">22%</div>
  <div class="seg" style="width:12%;background:var(--el-raised)">12%</div>
  <div class="seg" style="width:4%;background:var(--el-dim)">4%</div>
</div>

<div class="el-small mt-8" style="color:var(--el-dim)">Most PRs are routine — auto-approve them and let humans focus on the high-value exceptions.</div>

<!--
This visual shows the typical distribution: 62% of all PRs fall into the
routine 0–10k band. That's the donut chart on the left, the legend in the
middle, and the stacked bar at the bottom all telling the same story. The
implication is powerful — if the majority of your PRs are low-value and
routine, why are humans reviewing them at all? That's exactly what the
Auto-approve mode is for. Let the system handle the 62%, and let your humans
focus their judgment on the 4% that are strategic. The numbers will vary by
organization, but the pattern — a heavy routine tail and a thin strategic
slice — is consistent.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>The big setting</div>

# Auto-approval vs Human-in-the-loop

<div class="el-subtitle mt-2">Set per workflow. In HITL mode, PRs under the auto-approve threshold flow through automatically if all checks pass; all others require human approval at every gate.</div>

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">A</span>AUTO</div>
    <div class="el-body" style="color:var(--el-ink)"><b>Rules approve.</b> A PR that passes every check — in budget, approved vendor, within band, no flags — flows straight through. Humans only see exceptions.</div>
    <div class="el-small" style="color:var(--el-dim)">Best for: low-value, high-trust, high-volume categories.</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">H</span>HITL</div>
    <div class="el-body" style="color:var(--el-ink)"><b>People approve.</b> Every gate stops for an explicit human decision before it can move on. Slower, fully accountable.</div>
    <div class="el-small" style="color:var(--el-dim)">Best for: high-value, new vendors, regulated or audited spend.</div>
  </div>
</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-info-fill /> A <b>soft flag</b> forces that PR into HITL · a <b>hard-fail</b> auto-rejects it — in either mode.</span>
</div>

<!--
This is the single most important setting in the tool. In HITL mode, PRs
under the auto-approve threshold can flow through automatically if every
check passes; all others require human approval. In AUTO mode, all PRs flow
through automatically unless a soft flag or hard-fail intervenes. The amber
chip at the bottom is the safety valve: a soft flag forces a specific PR
into HITL review even in AUTO mode, and a hard-fail auto-rejects a PR in
either mode. So even in AUTO, the system isn't flying blind — it will pull a
flagged PR out of the fast lane.
-->

---
class: frontech-deck
---

<div class="el-kicker amber"><span class="dot"></span>SLA per gate</div>

# How long each approver gets

<div class="flex flex-col gap-8 mt-10" style="max-width:1200px">

<div class="el-meter">
  <div class="m-head"><span>Manager — need & budget</span><span class="v">24h</span></div>
  <div class="el-meter-track"><div class="el-meter-fill" style="width:100%"></div></div>
</div>

<div class="el-meter">
  <div class="m-head"><span>Finance Mgr — funds & controls</span><span class="v">24h</span></div>
  <div class="el-meter-track"><div class="el-meter-fill" style="width:100%"></div></div>
</div>

<div class="el-meter">
  <div class="m-head"><span>Supply Chain Mgr — vendor & sourcing</span><span class="v">48h</span></div>
  <div class="el-meter-track"><div class="el-meter-fill" style="width:75%"></div></div>
</div>

<div class="el-meter">
  <div class="m-head"><span>Supply Chain Team — team review</span><span class="v">24h</span></div>
  <div class="el-meter-track"><div class="el-meter-fill" style="width:100%"></div></div>
</div>

</div>

<div class="el-callout mt-10" style="max-width:1200px">
  <div class="c-ico">!</div>
  <div class="c-body"><b>Escalation:</b> when a gate's SLA is breached, the system auto-escalates to the approver's delegate. If the delegate also breaches, it escalates to the next management level. No silent bottlenecks.</div>
</div>

<!--
Each gate has an SLA — a clock that starts ticking the moment the PR lands
on that approver's desk. The Manager gets 24 hours. The Finance Manager gets
24 hours. The Supply Chain Manager gets 48 hours — a longer window because
vendor validation and price benchmarking often take more time. The Supply
Chain Team gets 24 hours. The meter bars show the SLA fill — the SCM bar is
at 75% because 48h is a larger bucket. The callout is the key: when a gate's
SLA is breached, the system doesn't just send a reminder — it auto-escalates
to the approver's designated delegate. If the delegate also breaches, it
escalates to the next management level. That's how you kill the silent
bottleneck problem permanently.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>How the checklist enforces the flow</div>

# The checklist is the gate

<div class="el-subtitle mt-2">No approval is ever recorded until the checks are satisfied — and some failures never reach a human at all.</div>

<div class="grid grid-cols-2 gap-8 mt-7">

<div class="el-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Hard-fail → auto-reject</div>
  <div class="el-small mt-1">The system rejects the PR on its own and returns it to the requester with the reason. It <b>never reaches an approver</b>.</div>
  <ul class="sig-list tight mt-2">
    <li><ph-x-circle-fill class="i-no" /> Over budget · no funds on the cost center</li>
    <li><ph-x-circle-fill class="i-no" /> Unapproved or blacklisted vendor</li>
    <li><ph-x-circle-fill class="i-no" /> Duplicate PR or split-PR detected</li>
    <li><ph-x-circle-fill class="i-no" /> Vendor bank details don't match the master</li>
    <li><ph-x-circle-fill class="i-no" /> Mandatory competitive quotes missing</li>
    <li><ph-x-circle-fill class="i-no" /> Required fields missing</li>
  </ul>
</div>

<div class="el-card good">
  <div class="hd"><ph-lock-key-fill style="color:var(--el-good)" /> Approve only after the checklist</div>
  <div class="el-small mt-1">The <b>Approve</b> button stays locked until every mandatory check on that gate is ticked. <b>No checklist, no sign-off.</b></div>
  <ul class="sig-list tight mt-2">
    <li><ph-check-circle-fill class="i-ok" /> Each mandatory item must be confirmed to unlock Approve</li>
    <li><ph-check-circle-fill class="i-ok" /> Soft flags don't block — they force a HITL review + a note</li>
    <li><ph-check-circle-fill class="i-ok" /> Every tick, override & reason is written to the audit trail</li>
    <li><ph-check-circle-fill class="i-ok" /> Segregation of duties: no person can both create and approve the same PR</li>
  </ul>
</div>

</div>

<div class="mt-7 flex justify-center items-center gap-3 el-small">
  <span class="el-chip"><ph-paper-plane-tilt-fill /> Submit</span>
  <div class="sig-arrow"></div>
  <span class="el-chip warm"><ph-shield-check-fill /> Auto-checks</span>
  <div class="sig-arrow"></div>
  <span class="el-chip" style="color:var(--el-bad);border-color:rgba(248,113,113,.5)"><ph-x-circle-fill /> hard-fail = reject</span>
  <span style="color:var(--el-dim)">or</span>
  <span class="el-chip good"><ph-lock-key-open-fill /> pass = checklist unlocks Approve</span>
</div>

<!--
The checklist is what turns the approval chain from a rubber stamp into a real
gate. On the left: hard-fails auto-reject the PR before it ever reaches a
human. Over budget, blacklisted vendor, duplicate PR, mismatched bank
details, missing competitive quotes, missing required fields — the system
catches these at submission and sends the PR back with the reason. On the
right: the Approve button stays locked until every mandatory check on that
gate is ticked. Soft flags don't block — they force a HITL review and a
written note, but the approver can still proceed with a documented exception.
Segregation of duties is enforced by the system: no person can both create
and approve the same PR. The flow at the bottom shows the path:
submit → auto-checks → hard-fail (reject) or pass (checklist unlocks the
Approve button). Note: in AUTO mode, the rule engine evaluates checklist
items that can be automated (budget, vendor status, duplicate check). Items
requiring human judgment are skipped — which is why AUTO is limited to
low-value, high-trust categories by the admin threshold.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>Per-role playbooks </div>

<div class="el-display mt-4">Every approval<br>has a <span class="el-hl-accent">checklist.</span></div>

<div class="el-subtitle mt-8">What to verify before you sign · what never to do · the human habits the system watches for.</div>

<div class="mt-10 flex justify-center gap-4">
  <span class="el-chip">Requester</span>
  <span class="el-chip warm">Manager</span>
  <span class="el-chip good">Finance Mgr</span>
  <span class="el-chip">Supply Chain Mgr</span>
  <span class="el-chip">Supply Chain Team</span>
  <span class="el-chip">SC Employee</span>
</div>

<div class="mt-10 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Pause — can you name the 4 approval gates from memory?</div>
</div>

<!--
This is the section divider. We're about to go through each role's playbook —
the verify-before-approving checklist, the do's and don'ts, and the human
behaviors the system watches for. Take a moment here: the pause cue asks
viewers whether they can name all four approval gates from memory. If you've
been following along, the answer should be: Manager, Finance Manager, Supply
Chain Manager, Supply Chain Team — the four approval gates after the
Requester submits. The next six slides cover each role in detail.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 01 · Requester — End User</div>

# Raise a clean PR

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Before you submit</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Confirm the need is real — check stock & open POs first</li>
    <li><ph-check-circle-fill class="i-ok" /> Use an existing contract / preferred vendor if one covers it</li>
    <li><ph-check-circle-fill class="i-ok" /> Full specs: qty, unit, required-by date, delivery site</li>
    <li><ph-check-circle-fill class="i-ok" /> Right cost center, GL code & budget line</li>
    <li><ph-check-circle-fill class="i-ok" /> Business justification + project / ticket link</li>
    <li><ph-check-circle-fill class="i-ok" /> Attach quotes (or a sole-source justification)</li>
    <li><ph-check-circle-fill class="i-ok" /> Vendor must exist on the approved vendor list — if not, flag for Supply Chain to initiate onboarding</li>
  </ul>
</div>

<div class="el-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Never</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Split one buy into several PRs to dodge a threshold</li>
    <li><ph-x-circle-fill class="i-no" /> Pad quantities "just in case"</li>
    <li><ph-x-circle-fill class="i-no" /> Flag routine as "urgent" to skip steps</li>
    <li><ph-x-circle-fill class="i-no" /> Leave specs vague — "misc supplies"</li>
    <li><ph-x-circle-fill class="i-no" /> Raise a PR after the goods were already ordered</li>
  </ul>
  <div class="el-small mt-3" style="color:var(--el-dim)"><ph-eye-fill style="color:var(--el-accent-2)" /> System watches: split detection, retro-PR flag, duplicate match.</div>
</div>

</div>

<!--
Role 01 is the Requester — the end user who raises the PR. On the left: seven
things to do before you submit. The most important one is first — confirm the
need is real by checking stock and open POs. Far too many PRs are raised for
items already on order. Note the vendor item at the bottom of the list: if the
vendor isn't on the approved list, the requester flags it for Supply Chain to
initiate onboarding — requesters don't raise vendor onboarding themselves.
On the right: five things you should never do. Split PRs, padded quantities,
fake urgency flags, vague specs, and retro-PRs are all anti-patterns the
system is specifically designed to detect. The amber note at the bottom: the
system watches for split detection, retro-PR flags, and duplicate matches —
so these aren't just rules on paper, they're enforced by the tool.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 02 · Manager — business need & budget owner</div>

# Pre-approval checklist

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card">
  <div class="hd"><ph-clipboard-text-fill style="color:var(--el-accent)" /> Verify before approving</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Need is justified & aligned to dept / project goals</li>
    <li><ph-check-circle-fill class="i-ok" /> Within approved budget — check remaining balance</li>
    <li><ph-check-circle-fill class="i-ok" /> Correct cost center & GL code</li>
    <li><ph-check-circle-fill class="i-ok" /> Quantity reasonable vs real use / past consumption</li>
    <li><ph-check-circle-fill class="i-ok" /> Timing right — needed now, not stockpiling early</li>
    <li><ph-check-circle-fill class="i-ok" /> No cheaper / internal alternative (reuse, transfer)</li>
    <li><ph-check-circle-fill class="i-ok" /> Specs sufficient, not gold-plated; SOW clear for services</li>
    <li><ph-check-circle-fill class="i-ok" /> Requester authorized for this category</li>
  </ul>
</div>

<div>
  <div class="el-card good mb-5">
    <div class="hd"><ph-thumbs-up-fill style="color:var(--el-good)" /> Do</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Decide within SLA; give a reason on reject</li>
      <li><ph-check-circle-fill class="i-ok" /> Challenge odd quantities & brand-new vendors</li>
      <li><ph-check-circle-fill class="i-ok" /> Set a delegate before going on leave</li>
    </ul>
  </div>
  <div class="el-card bad">
    <div class="hd"><ph-thumbs-down-fill style="color:var(--el-bad)" /> Don't</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Rubber-stamp to clear the inbox</li>
      <li><ph-x-circle-fill class="i-no" /> Approve your own request (hard-blocked by the system)</li>
      <li><ph-x-circle-fill class="i-no" /> Approve beyond your delegated authority limit (auto-routes to next tier)</li>
      <li><ph-x-circle-fill class="i-no" /> Wave through a split PR to "help a colleague"</li>
    </ul>
  </div>
</div>

</div>

<!--
Role 02 is the Manager — the business need and budget owner. This is the first
approval gate after the requester submits. The eight-point verify checklist is
on the left. The critical checks: is the need justified, is it within budget,
is the timing right, and is there a cheaper alternative? On the right, the
Do/Don't split is especially important. Do: decide within the SLA, challenge
odd quantities and brand-new vendors, and set a delegate before going on
leave. Don't: rubber-stamp to clear the inbox, approve your own request
(which the system hard-blocks as a segregation-of-duties violation), approve
beyond your delegated authority (which the system auto-routes to the next
tier), or wave through a split PR.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 03 · Finance Manager — funds & controls</div>

# Pre-approval checklist

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card">
  <div class="hd"><ph-clipboard-text-fill style="color:var(--el-accent)" /> Verify before approving</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Budget truly available — committed vs actual</li>
    <li><ph-check-circle-fill class="i-ok" /> Correct GL / cost center; capex vs opex right</li>
    <li><ph-check-circle-fill class="i-ok" /> Total correct incl. tax, duty, FX, shipping</li>
    <li><ph-check-circle-fill class="i-ok" /> Payment terms vs cash-flow position</li>
    <li><ph-check-circle-fill class="i-ok" /> Vendor bank details verified — flag recent changes (hard-fail catches mismatches at submission; this check catches suspicious recent changes)</li>
    <li><ph-check-circle-fill class="i-ok" /> Duplicate-PR check (submission hard-fail screens; confirm no near-duplicate missed) — flag for AP duplicate-invoice check at payment stage</li>
    <li><ph-check-circle-fill class="i-ok" /> Tax compliance (VAT / withholding) correct</li>
    <li><ph-check-circle-fill class="i-ok" /> Above threshold? Route to CFO sign-off</li>
  </ul>
</div>

<div>
  <div class="el-card good mb-5">
    <div class="hd"><ph-thumbs-up-fill style="color:var(--el-good)" /> Do</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Decide within SLA; flag overruns early</li>
      <li><ph-check-circle-fill class="i-ok" /> Time large payments via a <b>visible scheduled date</b>, not silence</li>
      <li><ph-check-circle-fill class="i-ok" /> Document any exception you approve</li>
    </ul>
  </div>
  <div class="el-card bad">
    <div class="hd"><ph-thumbs-down-fill style="color:var(--el-bad)" /> Don't</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> <b>Silently sit</b> on approvals to manage cash flow</li>
      <li><ph-x-circle-fill class="i-no" /> Approve over budget with no logged exception</li>
      <li><ph-x-circle-fill class="i-no" /> Approve a PR without confirming funds will be available when payment falls due</li>
    </ul>
  </div>
</div>

</div>

<!--
Role 03 is the Finance Manager — the funds and controls gate. This is where the
money conversation happens. The eight-point checklist includes: committed vs
actual budget, correct GL and cost center, total including all hidden costs
like tax, duty, FX, and shipping, payment terms against the cash-flow
position, and vendor bank verification. Note the bank-detail check explains
why it's complementary to the hard-fail at submission: the hard-fail catches
exact mismatches, but the Finance Manager checks for suspicious recent changes
the exact-match rule would miss. The duplicate-PR check is also clarified:
it confirms nothing the submission screen missed, and flags the AP team to
run a duplicate-invoice check at the payment stage — that's a separate
downstream control. The Don't section has the single most important
anti-pattern: silently sitting on approvals to manage cash flow. This is the
"cash-flow stall." The fix: use a visible "scheduled for" date instead of
silence. That makes the delay a logged decision, not a black hole.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 04 · Supply Chain Manager — sourcing & vendor</div>

# Pre-approval checklist

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card">
  <div class="hd"><ph-clipboard-text-fill style="color:var(--el-accent)" /> Verify before approving</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Vendor approved & compliant — tax docs, certs, not blacklisted</li>
    <li><ph-check-circle-fill class="i-ok" /> Vendor screened against sanctions & restricted-party lists</li>
    <li><ph-check-circle-fill class="i-ok" /> Best route: existing contract, framework, or fresh RFQ</li>
    <li><ph-check-circle-fill class="i-ok" /> If using an existing contract, confirm it covers the required delivery date</li>
    <li><ph-check-circle-fill class="i-ok" /> Price benchmarked & fair; enough competitive quotes</li>
    <li><ph-check-circle-fill class="i-ok" /> Can it consolidate with open PRs for a volume discount</li>
    <li><ph-check-circle-fill class="i-ok" /> Stock & pending-PO check across the organization — not just the requester's department</li>
    <li><ph-check-circle-fill class="i-ok" /> Lead time realistic vs required-by date</li>
    <li><ph-check-circle-fill class="i-ok" /> Incoterms, delivery, warranty, MOQ feasible</li>
    <li><ph-check-circle-fill class="i-ok" /> Supply risk assessed — alternates if single-source</li>
  </ul>
</div>

<div>
  <div class="el-card good mb-5">
    <div class="hd"><ph-thumbs-up-fill style="color:var(--el-good)" /> Do</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Push to preferred vendors & negotiated contracts</li>
      <li><ph-check-circle-fill class="i-ok" /> Check vendor capacity & past OTIF / quality</li>
      <li><ph-check-circle-fill class="i-ok" /> Confirm correct part numbers & units of measure</li>
    </ul>
  </div>
  <div class="el-card bad">
    <div class="hd"><ph-thumbs-down-fill style="color:var(--el-bad)" /> Don't</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Override the unapproved-vendor block to push a vendor through without completing onboarding</li>
      <li><ph-x-circle-fill class="i-no" /> Ignore an existing contract to favor a vendor</li>
      <li><ph-x-circle-fill class="i-no" /> Accept unrealistic lead times or skip QC for speed</li>
    </ul>
  </div>
</div>

</div>

<!--
Role 04 is the Supply Chain Manager — the vendor and sourcing expert. This is
the gate where commercial reality meets the PR. The verify list now includes
ten items. The new additions: sanctions and restricted-party screening — this
is a critical compliance check that no other gate covers. Contract expiry
alignment — if the contract being used expires before the delivery date, this
is a common failure mode. And the stock and pending-PO check is now explicitly
scoped across the organization, not just the requester's department. The Don't
section now warns against the real anti-pattern: overriding the system's
unapproved-vendor block to push a vendor through without onboarding, not just
"approving a new vendor" — because the hard-fail already blocks unapproved
vendors at submission.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 05 · Supply Chain Team — team review</div>

# Pre-approval checklist

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card">
  <div class="hd"><ph-clipboard-text-fill style="color:var(--el-accent)" /> Verify before approving</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Request aligns with team capacity & current workload</li>
    <li><ph-check-circle-fill class="i-ok" /> Category fits the team's scope and expertise</li>
    <li><ph-check-circle-fill class="i-ok" /> No conflicting or overlapping PRs from other team members</li>
    <li><ph-check-circle-fill class="i-ok" /> Delivery timeline feasible given team priorities</li>
    <li><ph-check-circle-fill class="i-ok" /> Specs sufficient for the team to execute without rework</li>
  </ul>
</div>

<div>
  <div class="el-card good mb-5">
    <div class="hd"><ph-thumbs-up-fill style="color:var(--el-good)" /> Do</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Raise concerns early — before the chain moves forward</li>
      <li><ph-check-circle-fill class="i-ok" /> Flag resource conflicts to the Supply Chain Manager</li>
      <li><ph-check-circle-fill class="i-ok" /> Confirm the PR was assigned to this team's category scope</li>
    </ul>
  </div>
  <div class="el-card bad">
    <div class="hd"><ph-thumbs-down-fill style="color:var(--el-bad)" /> Don't</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Rubber-stamp based solely on prior approvals — the team gate exists because earlier gates do not assess execution feasibility</li>
      <li><ph-x-circle-fill class="i-no" /> Let personal workload preferences influence the decision</li>
      <li><ph-x-circle-fill class="i-no" /> Delay review — this gate protects execution quality</li>
    </ul>
  </div>
</div>

</div>

<!--
Role 05 is the Supply Chain Team — the team review gate. This is a step in the
chain that many organizations skip, and it's where execution problems start.
The team checks whether they have the capacity, whether the category fits
their scope, whether there are conflicting PRs from other team members, and
whether the delivery timeline is feasible given current priorities. The
Do item now confirms category scope rather than second-guessing the value-band
routing — value bands are system-determined and admin-configured, not
something the team should manually override. The Don't section now targets
the real team-specific anti-pattern: rubber-stamping based solely on prior
approvals. The team gate exists precisely because earlier gates don't assess
execution feasibility. If the team is busy, the answer isn't to rubber-stamp
and hope — it's to flag the conflict so the Supply Chain Manager can
rebalance or escalate.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Role 06 · Supply Chain Employee — the executor</div>

# After approval: turn PR into delivered goods

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Execution checklist</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Confirm assignment matches the value band</li>
    <li><ph-check-circle-fill class="i-ok" /> Confirm budget is still available before issuing the PO</li>
    <li><ph-check-circle-fill class="i-ok" /> Re-validate vendor, price & terms, then issue the PO</li>
    <li><ph-check-circle-fill class="i-ok" /> Get vendor acknowledgement; confirm delivery date</li>
    <li><ph-check-circle-fill class="i-ok" /> Track lead time — expedite if it slips</li>
    <li><ph-check-circle-fill class="i-ok" /> Goods receipt: verify qty, quality & spec against PO; record GRN for Finance 3-way match</li>
    <li><ph-check-circle-fill class="i-ok" /> Update inventory / ERP, hand complete documentation to Finance</li>
  </ul>
</div>

<div class="el-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Never</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Attempt to circumvent the re-approval chain for post-approval changes (e.g., verbal order with a different vendor while the PR re-routes)</li>
    <li><ph-x-circle-fill class="i-no" /> Receipt goods you haven't physically checked</li>
    <li><ph-x-circle-fill class="i-no" /> Close a PO with open discrepancies</li>
  </ul>
  <div class="el-small mt-4" style="color:var(--el-dim)"><ph-eye-fill style="color:var(--el-accent-2)" /> A material change after approval re-opens the chain — by design.</div>
</div>

</div>

<!--
Role 06 is the Supply Chain Employee — the person who actually executes the
buy after all four approvals are done. This isn't an approval gate; the
employee was chosen by the value-band routing. The execution checklist on the
left covers: confirming the assignment, confirming budget is still available
before issuing the PO (between approval and PO issuance, budget may have been
consumed by other approved PRs — this is a common race condition), re-validating
vendor and price before issuing the PO, getting vendor acknowledgement,
tracking lead time, verifying goods receipt against the PO and recording the
GRN for Finance to run the 3-way match (note: the 3-way match — PO vs GRN vs
Invoice — is a Finance/AP process, not something the SC Employee performs;
the employee records the GRN that Finance needs), and handing complete
documentation to Finance. On the right: three critical Nevers. The first now
targets the real human behavior of circumventing the re-approval chain, not
just restating the system guardrail. The amber note at the bottom is the
safety net: a material change after approval automatically re-opens the entire
approval chain. By design.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>The human factor</div>

# Behaviors the system designs against

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card hot">
  <div class="hd"><ph-clock-countdown-fill style="color:var(--el-accent)" /> The cash-flow stall</div>
  <div class="el-small mt-1">A Finance Manager <b>delays approving</b> a purchase — quietly waiting for a customer invoice to be paid so the cash is in before money goes out.</div>
  <div class="el-small mt-3" style="color:var(--el-bad)"><ph-arrow-bend-down-right-bold /> Cost: late delivery, lost early-payment discounts, vendor trust eroded, and no record of why.</div>
  <div class="el-small mt-3" style="color:var(--el-good)"><ph-arrow-bend-down-right-bold /> Fix: SLA timer + a <b>visible "scheduled for"</b> date. Delay becomes a logged decision, not a black hole.</div>
</div>

<div class="el-card">
  <div class="hd"><ph-users-three-fill style="color:var(--el-accent-2)" /> The everyday habits</div>
  <ul class="sig-list tight">
    <li><ph-warning-fill class="i-be" /> Rubber-stamping to empty the inbox</li>
    <li><ph-warning-fill class="i-be" /> "Friday afternoon" approvals with no checks</li>
    <li><ph-warning-fill class="i-be" /> PR splitting to slip under a threshold</li>
    <li><ph-warning-fill class="i-be" /> Approver on leave → silent bottleneck</li>
    <li><ph-warning-fill class="i-be" /> Maverick / retro buying — order first, PR later</li>
    <li><ph-warning-fill class="i-be" /> Vendor favoritism & "urgent" inflation</li>
    <li><ph-warning-fill class="i-be" /> Year-end "spend it or lose it" budget dumps</li>
  </ul>
</div>

</div>

<!--
This slide names the behaviors the system is designed to neutralize. On the
left: the cash-flow stall — the single most damaging anti-pattern. A Finance
Manager quietly delays approving a purchase to wait for a customer invoice to
come in first. The cost: late delivery, lost early-payment discounts, eroded
vendor trust, and zero record of why. The fix: the SLA timer plus a visible
"scheduled for" date turns the delay from a silent black hole into a logged
decision. On the right: seven everyday habits that most procurement teams
will recognize — rubber-stamping, Friday-afternoon approvals, PR splitting,
silent bottlenecks when an approver is on leave, retro buying, vendor
favoritism, and year-end budget dumps. Every single one of these is
addressed by a specific guardrail in the tool.
-->

---
class: frontech-deck center
---

<div class="el-challenge mt-20" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:64px">Have you seen the<br><span class="el-hl-accent">cash-flow stall</span> in real life?</div>
  <div class="el-subtitle mt-6">Tell us in the comments — what happened, and how long did the PR sit?</div>
</div>

<!--
This is the engagement hook — the comment challenge. We're asking viewers to
share a real-world example of the cash-flow stall. How long did the PR sit?
What happened to the delivery timeline? This is the moment where the
presentation shifts from "here's how the tool works" to "here's why this
matters to you." Real stories in the comments make the content stick. Give
viewers a beat to think about it before moving on.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Guardrails</div>

# How the tool neutralizes them

<div class="grid grid-cols-3 gap-6 mt-8">

<div class="el-card">
  <div class="hd"><ph-timer-fill style="color:var(--el-accent)" /> Time</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-do" /> SLA timer on every gate</li>
    <li><ph-dot-outline-fill class="i-do" /> Auto-escalate when it's breached</li>
    <li><ph-dot-outline-fill class="i-do" /> Auto-delegate on out-of-office</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-accent-2)" /> Controls</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-be" /> Budget hard-stop at submission (funds encumbered at final approval)</li>
    <li><ph-dot-outline-fill class="i-be" /> Duplicate & split-PR detection</li>
    <li><ph-dot-outline-fill class="i-be" /> Vendor / bank-change fraud flags</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-eye-fill style="color:var(--el-good)" /> Visibility</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-ok" /> Full audit trail: who, when, why</li>
    <li><ph-dot-outline-fill class="i-ok" /> Value-band routing kills assignment bias</li>
    <li><ph-dot-outline-fill class="i-ok" /> Scheduled-delay field, no silent stalls</li>
  </ul>
</div>

</div>

<div class="mt-10 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> The rule: every delay and every override leaves a trace.</span>
</div>

<div class="mt-10 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:30ch; text-align:center">
    <span class="mark">"</span>What can't be seen, can't be audited. What can't be audited, <span class="el-hl-accent">will be gamed.</span><span class="mark">"</span>
  </div>
</div>

<!--
The guardrails map directly to the anti-patterns from the previous slide.
Time guardrails: SLA timers on every gate, auto-escalation when breached, and
auto-delegation when an approver is out of office — this kills the silent
bottleneck. Controls: budget hard-stop at submission (note: the check confirms
availability, but funds are encumbered at final approval to prevent
double-allocation by in-flight PRs), duplicate and split-PR detection, and
vendor/bank-change fraud flags — this kills the rubber-stamp and the
split-dodge. Visibility: full audit trail, value-band routing to kill
assignment bias, and the scheduled-delay field to kill the silent stall. The
quote at the bottom is the principle that underlies the entire tool: what
can't be seen can't be audited, and what can't be audited will be gamed.
Every delay, every override, every exception must leave a trace — or people
will find a way around it.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>Admin · settings</div>

# What the admin controls

<div class="grid grid-cols-2 gap-8 mt-6">

<div>
  <div class="sig-set-row">
    <div class="k">PR workflow mode<small>auto-approve vs human-in-the-loop</small></div>
    <div class="sig-toggle on"><div class="track"><div class="knob"></div></div><span class="lbl">HITL</span></div>
  </div>
  <div class="sig-set-row">
    <div class="k">Auto-approve under threshold<small>only when every check passes</small></div>
    <div class="el-chip warm">≤ 10,000</div>
  </div>
  <div class="sig-set-row">
    <div class="k">SLA per gate<small>escalate when breached</small></div>
    <div class="el-chip">24h</div> <span class="el-small" style="color:var(--el-dim)">(SCM: 48h)</span>
  </div>
  <div class="sig-set-row">
    <div class="k">Require 3 quotes above<small>or sole-source justification</small></div>
    <div class="el-chip">50,000</div>
  </div>
</div>

<div class="el-card deep">
  <div class="hd"><ph-list-numbers-fill style="color:var(--el-accent)" /> Value-band routing</div>
  <table class="sig-table">
    <tbody>
      <tr><td class="band">0–10k</td><td class="who">Person 1</td></tr>
      <tr><td class="band">10k–50k</td><td class="who">Person 2</td></tr>
      <tr><td class="band">50k–200k</td><td class="who">Person 3</td></tr>
      <tr><td class="band">200k+</td><td class="who">Person 4</td></tr>
    </tbody>
  </table>
  <div class="el-small mt-3" style="color:var(--el-dim)">Approval chain (Manager → Finance → SCM → SC Team) and CFO escalation threshold are configured here too. CFO escalation adds a 5th gate for PRs above the CFO delegation threshold — the approver's SLA and threshold value are set in this panel.</div>
</div>

</div>

<!--
This slide shows the admin configuration panel. The four settings rows on the
left: the PR workflow mode (currently set to HITL), the auto-approve
threshold (under 10k with all checks passing), the SLA per gate (24 hours
default, with SCM configurable to 48 hours), and the 3-quote requirement
above 50k. On the right: the value-band routing table — this is where the
admin maps PR value ranges to specific employees. The note at the bottom now
includes CFO escalation detail: when a PR exceeds the CFO delegation
threshold, it adds a 5th approval gate. The CFO's SLA and threshold value are
configured in this same panel. The admin controls the structure, not just the
thresholds.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>Under the hood</div>

<div class="el-display mt-4">Modular workflow<br><span class="el-hl-accent">architecture</span></div>

<div class="el-subtitle mt-8">One orchestrator. Seven plug-and-play modules. Each does <b>one thing</b> well — and can be swapped, upgraded, or reused independently.</div>

<div class="mt-10 flex justify-center gap-4">
  <span class="el-chip"><ph-plug-fill /> 7 sub-workflows</span>
  <span class="el-chip warm"><ph-flow-arrow-fill /> 1 orchestrator</span>
  <span class="el-chip good"><ph-swap-fill /> plug-and-play</span>
</div>

<!--
This is the section divider. We're shifting from what the tool does to how it
works under the hood. The architecture is modular — one orchestrator workflow
calls seven sub-workflows, and each sub-workflow is a standalone module that
does one thing well. That means any module can be swapped, upgraded, or reused
in a different workflow without touching the rest. Think of it like
plug-and-play components: the orchestrator is the spine, the sub-workflows are
the muscles, and each muscle has a single job.
-->

---
class: frontech-deck
---

<div class="el-kicker amber"><span class="dot"></span>Before · monolithic</div>

# One big workflow vs seven focused ones

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card bad">
  <div class="hd"><ph-warning-fill style="color:var(--el-bad)" /> Monolithic</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Everything in one large workflow — change one thing, risk breaking everything</li>
    <li><ph-x-circle-fill class="i-no" /> No reuse — validation logic is embedded, not callable from elsewhere</li>
    <li><ph-x-circle-fill class="i-no" /> Hard to test — you must run the entire pipeline to check one step</li>
    <li><ph-x-circle-fill class="i-no" /> Hard to maintain — one big file, no clear boundaries</li>
    <li><ph-x-circle-fill class="i-no" /> Single point of failure — one broken node can halt the whole process</li>
  </ul>
</div>

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Modular</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Each module is standalone — update one without touching the rest</li>
    <li><ph-check-circle-fill class="i-ok" /> Reusable — any module can be called from any workflow</li>
    <li><ph-check-circle-fill class="i-ok" /> Testable — validate each module independently before wiring it in</li>
    <li><ph-check-circle-fill class="i-ok" /> Maintainable — small files, clear scope, easy to reason about</li>
    <li><ph-check-circle-fill class="i-ok" /> Resilient — one module failing doesn't crash unrelated modules</li>
  </ul>
</div>

</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip warm"><ph-lightning-fill /> The rule: <b>one module, one job</b> — wired together by the orchestrator.</span>
</div>

<!--
This is the monolithic vs modular comparison. On the left: the old way —
everything in one giant workflow. If you need to change the email logic, you
open a file that also contains validation, routing, and the ERP connection.
One typo can break the entire pipeline. On the right: the modular approach.
Each module is a separate workflow that does exactly one thing. You can test
the validator without running the full pipeline. You can swap the email module
without touching the approval router. The orchestrator wires them together —
it doesn't contain any logic itself, it just calls modules in sequence and
handles the branching. The chip at the bottom is the principle: one module,
one job, wired by the orchestrator.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>The orchestrator</div>

# The main pipeline

<div class="el-flow mt-10">
  <div class="el-node"><div class="n-step">01</div><div class="n-title">Poll PRs</div><div class="n-desc">Check for new requisitions</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">02</div><div class="n-title">Claim PR</div><div class="n-desc">Lock it — prevent duplicate processing</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">03</div><div class="n-title">Validate</div><div class="n-desc">Mandatory fields & business rules</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">04</div><div class="n-title">Compute Facts</div><div class="n-desc">Extract rule-checkable data</div></div>
</div>

<div class="el-flow mt-6">
  <div class="el-node"><div class="n-step">05</div><div class="n-title">LLM Checklist</div><div class="n-desc">AI evaluates completeness</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-good)">✓</div><div class="n-title" style="color:var(--el-good)">Auto-approve?</div><div class="n-desc" style="color:var(--el-good)">Yes → record decision</div></div>
  <div class="el-flow-arrow" style="color:var(--el-accent-2)">or</div>
  <div class="el-node"><div class="n-step" style="background:var(--el-accent-2)">✗</div><div class="n-title" style="color:var(--el-accent-2)">Route Approval</div><div class="n-desc" style="color:var(--el-accent-2)">No → assign the right approver</div></div>
</div>

<div class="el-flow mt-6">
  <div class="el-node"><div class="n-step">06</div><div class="n-title">Send Email</div><div class="n-desc">Notify approver with decision link</div></div>
  <div class="el-flow-arrow">→</div>
  <div class="el-node"><div class="n-step">07</div><div class="n-title">Record Decision</div><div class="n-desc">Write result back to ERP</div></div>
</div>

<div class="el-small mt-6" style="color:var(--el-dim)">The orchestrator calls each step as a sub-workflow — no logic lives inside the orchestrator itself.</div>

<!--
This is the orchestrator flow — the main pipeline that runs every PR from poll
to decision. Step 01: the system polls for new requisitions at regular intervals.
Step 02: it claims the PR — locking it so no other instance processes the same
one. Step 03: the validator checks mandatory fields and business rules. Step 04:
compute facts extracts the data that rules can check. Step 05: the LLM
checklist evaluator — an AI model — evaluates whether the PR is complete and
compliant. Then the branch: if the checklist passes and the PR is within the
auto-approve threshold, it's recorded as auto-approved. If not, the approval
router assigns the right approver based on value band. Step 06: send an email
to the approver with a decision link. Step 07: record the final decision back
to the ERP. The key point at the bottom: the orchestrator itself contains no
logic — it's just a sequence of sub-workflow calls with branching. All the
intelligence lives in the modules.
-->

---
class: frontech-deck
---

<div class="el-kicker"><span class="dot"></span>The seven modules</div>

# One job each — plug-and-play

<div class="grid grid-cols-2 gap-6 mt-6">

<div class="el-card">
  <div class="hd"><ph-plug-fill style="color:var(--el-accent)" /> ERP API Helper</div>
  <div class="el-small mt-1">The connector. Makes any ERP API call — GET, POST, PATCH, DELETE. All other modules that need ERP access call this one. Swap the ERP, update one module.</div>
</div>

<div class="el-card">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-accent-2)" /> PR Data Validator</div>
  <div class="el-small mt-1">The gatekeeper. Validates mandatory fields and custom business rules. Returns a pass/fail with specific errors and warnings. Rules are configurable per call — no hardcoded checks.</div>
</div>

<div class="el-card">
  <div class="hd"><ph-lock-fill style="color:var(--el-accent)" /> PR Claim Handler</div>
  <div class="el-small mt-1">The lock. Claims a PR in the ERP to prevent duplicate processing — the race-condition guard. If another instance already claimed it, this module returns "already claimed."</div>
</div>

<div class="el-card">
  <div class="hd"><ph-signpost-fill style="color:var(--el-accent-2)" /> Approval Router</div>
  <div class="el-small mt-1">The traffic director. Routes approval requests based on configurable amount thresholds. Low-value goes one path, high-value requires dual approval. Works for PRs, POs, invoices — any document.</div>
</div>

<div class="el-card">
  <div class="hd"><ph-envelope-simple-fill style="color:var(--el-accent)" /> Email Notifier</div>
  <div class="el-small mt-1">The messenger. Sends different email types — notifications, approval requests (with wait-for-response), alerts, and status updates. One module, four modes.</div>
</div>

<div class="el-card">
  <div class="hd"><ph-brain-fill style="color:var(--el-accent-2)" /> LLM Checklist Evaluator</div>
  <div class="el-small mt-1">The AI judge. Evaluates PR compliance against configurable rules using a local language model. Returns completeness, missing requirements, and confidence score — not just pass/fail.</div>
</div>

</div>

<div class="mt-6 flex justify-center">
  <div class="el-card" style="max-width:calc(50% - 12px)">
    <div class="hd"><ph-floppy-disk-fill style="color:var(--el-good)" /> PR Decision Recorder</div>
    <div class="el-small mt-1">The final write. Records every decision — auto-approval, manager approval, or rejection — back to the ERP. The audit trail closer.</div>
  </div>
</div>

<!--
These are the seven sub-workflow modules. Each one has a single job and does it
well. The ERP API Helper is the connector — every module that needs ERP access
goes through it, so if you swap your ERP system, you only update one module. The
PR Data Validator is the gatekeeper — it checks mandatory fields and business
rules, and you can pass different rules per call, no hardcoded checks. The PR
Claim Handler prevents race conditions — if two instances try to process the
same PR, only one wins. The Approval Router is the traffic director — it maps
amount thresholds to approval levels, and it works for any document type, not
just PRs. The Email Notifier handles four modes: regular notifications, approval
requests that pause the workflow until the manager responds, priority alerts,
and status updates. The LLM Checklist Evaluator uses a local AI model to
evaluate completeness — it returns more than pass/fail, it tells you exactly
what's missing and how confident it is. And the PR Decision Recorder is the
final write — every decision, whether auto-approved, manually approved, or
rejected, gets recorded back to the ERP. The audit trail closer.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>Why modular wins</div>

<div class="el-display mt-4">Change the email module.<br><span class="el-hl-accent">Nothing else moves.</span></div>

<div class="el-stat-strip mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">7</div><div class="cap">independent modules — each testable alone</div></div>
  <div class="el-stat-cell"><div class="fig">1</div><div class="cap">orchestrator — no logic, just wiring</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--el-good)">0</div><div class="cap">logic duplicated across workflows</div></div>
</div>

<div class="el-subtitle mt-12">Swap a module · reuse a module · test a module — <b>without touching the rest.</b></div>

<!--
This is the closing argument for the modular architecture. The key number is
in the middle: the orchestrator contains zero logic — it's pure wiring. That
means every piece of intelligence lives in exactly one module, nothing is
duplicated, and nothing is hidden inside the orchestrator. If you need to
change how emails are sent, you change the Email Notifier module and nothing
else moves. If you need a different validation rule, you update the Validator
and the rest of the pipeline doesn't care. The subtitle is the takeaway: swap
a module, reuse a module, test a module — without touching the rest.
-->

---
class: frontech-deck center
---

<div class="el-kicker"><span class="dot"></span>In one line</div>

<div class="el-display mt-4">Same chain. Right buyer.<br><span class="el-hl-accent">Nothing in the dark.</span></div>

<div class="el-stat-strip mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">4</div><div class="cap">sign-offs, every PR, in order</div></div>
  <div class="el-stat-cell"><div class="fig">1</div><div class="cap">setting flips Auto ↔ HITL</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--el-good)">0</div><div class="cap">untraceable delays or overrides</div></div>
</div>

<div class="el-subtitle mt-12">A checklist behind every approval · a buyer for every value · an audit trail for everything.</div>

<div class="mt-10 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>What approval step is most often the bottleneck in your organization?</div>
</div>

<!--
The closing slide. Three numbers: 4 sign-offs in order on every PR, 1
setting that flips between Auto and HITL, and 0 untraceable delays or
overrides. The subtitle is the one-line summary of the whole tool: a
checklist behind every approval, a buyer for every value, an audit trail for
everything. The pause cue at the bottom is the closing engagement hook — ask
viewers which approval step is the bottleneck in their organization. This
drives comments and makes the content personally relevant. Leave this slide up
for a few seconds so viewers can read the three numbers and the subtitle
before the video ends.
-->
