---
theme: default
title: Top Basic Concepts Explained for Automation
info: |
  ## Top Basic Concepts Explained for Automation
  A 100% conceptual, slide-only course on the LOGIC of automation — not the
  buttons of any one tool. Four modules: workflow anatomy (triggers/actions/
  logic/loops), API logic (the restaurant), webhooks (polling vs push), and
  data routing (split/filter/transform/map). Paper theme. ~181 frames ≈ 55 min.
  Narration: automation-concepts-narration.json (one entry per exported frame).
  v3 DEPTH: 10 new trace slides + expanded existing slides with concrete data
  walkthroughs for every concept (Jane Doe split, AND/OR table, loop trace,
  API key trace, debug cycle, webhook setup, merge timing, error path, whole
  machine data trace). 8 POE pauses retained.
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 55min
---

<div class="paper-tangle" style="max-width:640px">
  <span class="paper-chip pale">invoice paid → receipt filed</span>
  <span class="paper-chip pale">form submitted → team pinged</span>
  <span class="paper-chip pale">new sale → spreadsheet updated</span>
  <span class="paper-chip pale">signup → welcome email sent</span>
  <span class="paper-chip pale">9:00am → daily report built</span>
</div>

<div v-click class="mt-8 text-center">
  <b>and nobody — not one person — clicked anything</b>
</div>

<div v-click class="mt-8 text-center">
  <div class="paper-pill">automation isn't a tool — it's a way of <b style="color:#fff;background:#E8861B;padding:0 .3rem;border-radius:4px">thinking</b></div>
</div>

<!--
[Pacing: Fast, punchy] An invoice just got paid. A receipt filed itself. A
spreadsheet updated. And nobody — not one person — clicked anything. This is
automation. Not n8n, not Zapier, not Make, not code. Those are brands of the
same idea. Underneath every one is a way of THINKING — a logic — and once you
see that logic, you can build automations anywhere, in anything, for the rest
of your life.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <h1 class="text-4xl">Top Basic Concepts<br/>Explained for <span class="paper-orange">Automation</span></h1>
  <div class="paper-dim mt-2">no screen recordings · no "click here" · just the <b>logic</b></div>
</div>

<div class="paper-pipe mt-9 gap-3" style="flex-wrap:wrap">
  <div v-click class="paper-box" style="width:200px"><div class="flex items-center gap-2"><span class="paper-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">1</span><b>Anatomy of a Workflow</b></div><div class="paper-dim text-xs mt-1">triggers · actions · logic · loops</div></div>
  <div v-click class="paper-box" style="width:200px"><div class="flex items-center gap-2"><span class="paper-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">2</span><b>How Software Talks</b></div><div class="paper-dim text-xs mt-1">API logic · the restaurant</div></div>
  <div v-click class="paper-box" style="width:200px;opacity:.55"><div class="flex items-center gap-2"><span class="paper-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">3</span><b>Instant Data</b> <ph-lock class="pi paper-orange" /></div><div class="paper-dim text-xs mt-1">webhooks · 🔒 unlocked mid-course</div></div>
  <div v-click class="paper-box" style="width:200px"><div class="flex items-center gap-2"><span class="paper-badge" style="width:1.7rem;height:1.7rem;font-size:.8rem">4</span><b>Controlling the Flow</b></div><div class="paper-dim text-xs mt-1">routing · split · filter · map</div></div>
</div>

<div v-click class="mt-8 text-center paper-dim">
four modules · <b>each one builds on the last</b> · zero experience needed
</div>

<!--
[Pacing: Medium] No screen recordings. No "click the blue button." We teach
the concepts — the mental model behind every automation platform. Learn it once
and the buttons in any tool make sense.

Module one: the anatomy of a workflow — the skeleton. Triggers, actions,
if-this-then-that, and loops.

Module two: how software talks — how two separate systems pass information
across the internet, without you writing code.

[Tone: Teasing] Module three: the power of instant data — webhooks. The one
that makes automation feel like magic. I'm keeping it locked, because it only
lands after module two. Stick around — module three is where it clicks.

Module four: controlling the flow — split, filter, reshape, and send each
piece where it belongs.

Four modules, each building on the last. No experience needed — if you can
describe how you make coffee, you already think in workflows.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">2</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">3</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">4</span>
</div>

# Module 1 · The Anatomy of a <span class="paper-orange">Workflow</span>

<div class="paper-dim">flowcharts &amp; logic — the skeleton of every automation</div>

<div v-click class="mt-6 text-center">
  <div class="paper-card inline-block">every automation is just a <b>recipe</b> — a list of steps, in order <ph-list-numbers class="pi paper-orange" /></div>
</div>

<div v-click class="paper-pipe mt-6 gap-2">
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">FOLD</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">FILL</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">SEAL</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">LABEL</div></div>
</div>

<div v-click class="mt-5 text-center paper-dim text-sm">steps happen <b>in order</b> · each station does <b>one job</b> · the thing changes as it moves</div>

<!--
[Pacing: Medium] Module one. The anatomy of a workflow. The single most
important idea in automation, and it's almost embarrassingly simple: every
automation is just a recipe — a list of steps that happen in order. If you can
write a recipe, you can build an automation.

Picture it as a recipe playing out on a conveyor belt. A raw thing comes in one
end — an empty box — and station after station does one small job. Fold, fill,
seal, label. Out the other end: a finished package. A workflow is that belt,
and the thing riding it is your data. Notice three things true of EVERY
workflow: steps happen in order, each station does one job, and the thing
changes as it moves. Hold that picture — we're giving the stations their real
names.
-->

---
class: paper-deck
layout: center
---

# A real order on the belt · <span class="paper-orange">trace it</span>

<div class="paper-pipe mt-5 gap-2 text-sm">
  <div class="paper-stage active" style="background:#fef3e2"><div class="t" style="font-size:.75rem"><b>#2847</b></div><div class="paper-dim" style="font-size:.6rem">raw order</div></div>
  <div class="paper-arrow hot"></div>
  <div v-click class="paper-stage" style="background:#fef3e2"><div class="i"><ph-shield-check /></div><div class="t" style="font-size:.7rem">VERIFY</div></div>
  <div class="paper-arrow hot"></div>
  <div v-click class="paper-stage" style="background:#fef3e2"><div class="i"><ph-hand-grabbing /></div><div class="t" style="font-size:.7rem">PICK</div></div>
  <div class="paper-arrow hot"></div>
  <div v-click class="paper-stage" style="background:#fef3e2"><div class="i"><ph-package /></div><div class="t" style="font-size:.7rem">PACK</div></div>
  <div class="paper-arrow hot"></div>
  <div v-click class="paper-stage" style="background:#fef3e2"><div class="i"><ph-truck /></div><div class="t" style="font-size:.7rem">SHIP</div></div>
</div>

<div class="mt-5 text-xs" style="max-width:560px;margin:0 auto">
  <div class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">1</span><div><div class="tt">Order #2847 arrives — Sarah bought a blue hoodie</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">2</span><div><div class="tt">VERIFY: payment cleared? <b>Yes ✓</b> → move on</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">3</span><div><div class="tt">PICK: find blue hoodie in warehouse → got it</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">4</span><div><div class="tt">PACK: hoodie + packing slip in a box → sealed</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">5</span><div><div class="tt">SHIP: label printed → tracking #9X3 sent to Sarah</div></div></div>
</div>

<div v-click class="mt-4 text-center paper-dim text-sm">each station does <b>one job</b> · the order <b>changes state</b> as it moves · it enters raw and leaves <b>finished</b></div>

<!--
[Pacing: Slow, walking each station] Now let's put real data on that belt. An
actual Shopify order — number 2847 — Sarah just bought a blue hoodie. Watch it
ride the belt.

Station one: the order arrives. Raw data, just sitting there.

Station two: VERIFY. Did the payment actually clear? Yes — move on. If the
payment had failed, the belt stops right here. One station, one question.

Station three: PICK. Go find that blue hoodie in the warehouse. Found it.
Station four: PACK. Hoodie plus packing slip, into a box, sealed shut.

Station five: SHIP. Print the label, slap it on. Tracking number 9X3
generated and sent straight to Sarah's email.

Notice: each station did exactly one job. The order changed state at every
stop — raw, verified, picked, packed, shipped. It entered raw and left
finished. That's the conveyor belt. That's every workflow.
-->

---
class: paper-deck
layout: center
---

# Step Zero: <span class="paper-orange">Map it</span> first

<div class="grid grid-cols-2 gap-6 mt-6 items-center">
  <div class="paper-box" style="transform:rotate(-1deg)">
    <div class="paper-dim text-xs">messy human note</div>
    <div class="mt-1 text-sm" style="font-family:'Inter'">"so I do the thing… then I email them… then save it somewhere… usually."</div>
  </div>
  <div v-click>
    <div class="paper-item mb-2"><span class="paper-badge">1</span><div><div class="tt">New order arrives</div></div></div>
    <div class="paper-item mb-2"><span class="paper-badge">2</span><div><div class="tt">Is it over $100?</div><div class="st">← a decision was hiding here</div></div></div>
    <div class="paper-item mb-2"><span class="paper-badge">3</span><div><div class="tt">If yes → flag for review</div></div></div>
    <div class="paper-item mb-2"><span class="paper-badge">4</span><div><div class="tt">Save to spreadsheet</div></div></div>
    <div class="paper-item"><span class="paper-badge">5</span><div><div class="tt">Email the customer</div></div></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <div class="paper-pill" style="border-radius:14px">"Automate a bad process and you get a <b>faster bad process</b>."</div>
</div>

<div v-click class="mt-5 text-xs" style="max-width:520px;margin:0 auto">
  <div class="paper-dim text-center mb-1">now trace a real order through those 5 steps — order #2847, $45 total</div>
  <div class="paper-pipe gap-1 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip">1 arrives</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip">2 over $100? <b>NO</b></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip">ELSE: process normally</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip pale">4 save → 5 email</div>
  </div>
</div>

<div v-click class="mt-4 text-center paper-dim text-sm">mapping didn't just list steps — it revealed a <b>decision</b> hiding in step 2</div>

<!--
[Pacing: Slow, deliberate] But here's the step beginners skip — the one that
separates working automations from broken ones. Before you build anything, MAP
it. Write down every step in plain language, in order, including the messy
parts. You can't automate a process you can't describe.

Watch what happens when we tidy that up. "New order arrives." "Check if over a
hundred dollars." "If yes, flag it." "Save to spreadsheet." "Email the
customer." Five sentences — and we already found a decision hiding in step two.
Mapping doesn't just prepare the build. It reveals the build.

Now let's trace a real order through those five steps. Order number 2847, $45
total. Step one: arrives. Step two: is 45 over 100? No — it takes the ELSE
path. Process normally. Step four: save to spreadsheet. Step five: email the
customer. That order walked a different road than a $150 order would. Same
five steps, different outcome. And we only know that because we mapped it
first.

[Tone: Punchy] Automating a broken process doesn't fix it — it breaks things
faster, and now nobody's watching. Map honestly. If a step is messy in real
life, write the mess down. We clean it up on purpose, not by accident.
-->

---
class: paper-deck
layout: center
---

# Trigger <span class="paper-dim">vs</span> Action

<div class="grid grid-cols-2 gap-6 mt-4">
  <div class="paper-box active text-center"><div class="text-xs paper-dim">the WHEN · one per workflow</div><div class="text-2xl mt-1"><b>TRIGGER</b></div><div class="mt-1"><ph-cursor-click class="pi paper-orange" style="font-size:1.6rem" /></div></div>
  <div class="paper-box text-center"><div class="text-xs paper-dim">the DO · as many as you need</div><div class="text-2xl mt-1"><b>ACTIONS</b></div><div class="mt-1"><ph-gear class="pi" style="font-size:1.6rem" /></div></div>
</div>

<div v-click class="mt-5 text-center"><span class="paper-chip hot">WHEN…</span> &nbsp;a new email arrives · it's 9am Monday · a payment clears</div>

<div v-click class="paper-pipe mt-4 gap-3">
  <div class="paper-stage"><div class="i"><ph-clock /></div><div class="t">SCHEDULED</div></div>
  <div class="paper-stage"><div class="i"><ph-tray /></div><div class="t">EVENT</div></div>
  <div class="paper-stage"><div class="i"><ph-hand-pointing /></div><div class="t">MANUAL</div></div>
</div>

<div v-click class="mt-4 text-center">actions are verbs: <span class="paper-chip">create</span> <span class="paper-chip">send</span> <span class="paper-chip">update</span> <span class="paper-chip">save</span> — <b>output of one feeds the next</b></div>

<div v-click class="mt-4 text-center paper-dim">"every time someone subscribes, add them to the list <b>and</b> send a welcome" — which is the trigger?</div>

<div v-click class="mt-3 text-center"><span class="paper-chip hot">subscribes = TRIGGER</span> → <span class="paper-chip pale">add to list</span> <span class="paper-chip pale">send welcome</span> <span class="paper-dim">(two actions)</span></div>

<!--
[Pacing: Medium] The two words you'll hear most: trigger, and action. Every
workflow has exactly one first domino — the one you tip to start the chain.
That first domino is the trigger. Everything that falls afterward are your
actions.

[Tone: Emphatic] The trick for spotting a trigger: it always starts with
"when." WHEN a new email arrives. WHEN it's nine on a Monday. WHEN a payment
clears. The trigger is the event that wakes your automation up. Before it
fires, your workflow is asleep — costing nothing, doing nothing — just waiting
for its "when."

Triggers come in three flavors — that's the whole list. Scheduled: fires on a
clock. Event-based: fires because something happened. Manual: fires because a
human pressed go. Clock, event, or button. Every automation starts one of
those three ways.

Actions? A trigger is a "when." An action is a "then." THEN create a record.
THEN send the email. THEN update the sheet. The output of one feeds the next —
like each domino's fall tips the one after it. The order is the logic.

[POE PAUSE] Quick gut check: "every time someone subscribes, add them to the
list and send a welcome." Which part is the trigger, and which parts are the
actions? Take a second.

[Payoff] "Every time someone subscribes" — that's your trigger. Two dos hide
in there: add them, and send the welcome. Two actions. If you saw that, you've
got the skeleton. Now let's give it a brain.
-->

---
class: paper-deck
layout: center
---

# Logic gates · the <span class="paper-orange">If / Then</span>

<div class="paper-pipe mt-6 gap-3">
  <div class="paper-box">data arrives</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box active"><ph-signpost class="pi paper-orange" /> <b>IF…?</b></div>
  <div class="flex flex-col gap-2">
    <div class="paper-chip pale">TRUE → this road</div>
    <div class="paper-chip">FALSE → that road</div>
  </div>
</div>

<div v-click class="mt-5 text-center"><span class="paper-chip hot">IF total &gt; $100</span> → <b>THEN</b> flag for manager · <b>ELSE</b> process normally</div>

<div v-click class="mt-5 flex items-center justify-center gap-3">
  <ph-toggle-right class="pi paper-orange" style="font-size:2rem" />
  <span>a condition only ever answers <b>YES or NO</b> — never "maybe". Computers can't do maybe.</span>
</div>

<div v-click class="mt-5 text-center paper-dim"><ph-question class="pi paper-orange" /> "Is this a big order?" — too fuzzy. "Is the total &gt; $100?" — <b>crisp, every time</b>. The skill: turning fuzzy questions into crisp ones.</div>

<div v-click class="mt-5 text-center">
  <span class="paper-chip">is equal to</span> <span class="paper-chip">is greater than</span> <span class="paper-chip">is less than</span> <span class="paper-chip">contains</span> <span class="paper-chip">is empty</span> <span class="paper-chip">is before / after</span>
</div>

<!--
[Pacing: Medium] So far our workflow is a straight line. But real life has
decisions. The if-then: a road that forks. A signpost asks one question, and
the answer can only be yes or no. True, or false.

IF the order total is greater than a hundred… THEN flag for manager. Otherwise
— that's the ELSE — process normally. A logic gate sends data down one of two
roads. It commits to a path.

[POE PAUSE] Here's what computers genuinely cannot do: handle "maybe." "Is this
a big order?" is too fuzzy for a machine. "Is the total greater than a
hundred?" has exactly one answer, every time. The skill is turning your fuzzy
human questions into crisp yes-or-no ones. Can you think of a fuzzy question
you've asked about data? How would you make it crisp?

And you build those crisp questions from a tiny vocabulary. Equal to, greater
than, less than, contains, is empty, before or after. That short list is the
entire toolkit.
-->

---
class: paper-deck
layout: center
---

# Walk the fork · <span class="paper-orange">two orders</span>, two roads

<div class="grid grid-cols-2 gap-8 mt-5">
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">Order A · $150</div>
    <div class="mt-3 text-sm">
      <div class="paper-item mb-2"><span class="paper-badge">?</span><div><div class="tt">Is $150 > $100?</div></div></div>
      <div v-click class="paper-chip hot mb-2">YES →</div>
      <div v-click class="paper-box active" style="border-color:#E8861B"><ph-flag class="pi paper-orange" /> <b>Flag for manager review</b></div>
    </div>
  </div>
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">Order B · $37</div>
    <div class="mt-3 text-sm">
      <div class="paper-item mb-2"><span class="paper-badge">?</span><div><div class="tt">Is $37 > $100?</div></div></div>
      <div v-click class="paper-chip mb-2">NO →</div>
      <div v-click class="paper-box"><ph-check-circle class="pi" /> Process normally</div>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center paper-dim">one fork · one crisp question · two totally different outcomes — that's the if/then</div>

<!--
[Pacing: Slow, dramatic] Let's walk two real orders through the fork. Order A:
a hundred and fifty bucks. The signpost asks one crisp question: "Is 150
greater than 100?" YES — left road. Flag it for the manager to review.

Order B: thirty-seven dollars. Same signpost, same question: "Is 37 greater
than 100?" NO — right road. Process it normally, no review needed.

One fork, one question, two totally different outcomes. And here's what makes
this work: the question is crisp. Not "is this a big order?" — fuzzy, depends
who you ask. "Is the total greater than 100?" — one answer, always the same.
That's the if/then.
-->

---
class: paper-deck
layout: center
---

# Combine conditions · <span class="paper-orange">AND / OR</span>

<div class="grid grid-cols-2 gap-6 mt-6">
  <div class="paper-box">
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">AND · strict</div>
    <div class="mt-3 text-sm">ship free IF<br/><span class="paper-chip pale">country = US</span> <b>AND</b> <span class="paper-chip pale">order &gt; $100</span></div>
    <div class="paper-dim text-xs mt-2">both must be true — a filter that narrows</div>
  </div>
  <div v-click class="paper-box active">
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">OR · generous</div>
    <div class="mt-3 text-sm">alert me IF<br/><span class="paper-chip hot">urgent</span> <b>OR</b> <span class="paper-chip hot">from VIP</span></div>
    <div class="paper-dim text-xs mt-2">either is enough — a net that widens</div>
  </div>
</div>

<!--
[Pacing: Medium] What if one question isn't enough? AND, and OR. Mixing them up
is the number-one source of automations that "work but do the wrong thing."
With AND, every condition must be true. Ship free only IF the customer is in
the US AND the order is over a hundred. Both, or nothing. AND is strict.
OR is the generous one. Just one condition needs to be true. Alert me IF the
email is urgent, OR it's from a VIP. Either trips the alarm. Keep this rule
forever: AND narrows down — stricter with every condition. OR opens up —
catches more with every condition.
-->

---
class: paper-deck
layout: center
---

# Test the gates · <span class="paper-orange">AND vs OR</span> side by side

<div class="grid grid-cols-2 gap-6 mt-5 text-xs">
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem;margin-bottom:.5rem">AND · ship free? (US + >$100)</div>
    <div class="paper-item mb-1"><span class="paper-badge">1</span><div><div class="tt">Canadian order · $150</div><div class="st" style="color:#b03a2e">✗ country ≠ US</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">2</span><div><div class="tt">US order · $50</div><div class="st" style="color:#b03a2e">✗ under $100</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">3</span><div><div class="tt">US order · $150</div><div class="st" style="color:#22c55e">✓ both true!</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">4</span><div><div class="tt">UK order · $200</div><div class="st" style="color:#b03a2e">✗ country ≠ US</div></div></div>
  </div>
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem;margin-bottom:.5rem">OR · alert? (urgent OR VIP)</div>
    <div class="paper-item mb-1"><span class="paper-badge">1</span><div><div class="tt">normal · non-VIP</div><div class="st" style="color:#b03a2e">✗ neither</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">2</span><div><div class="tt">urgent · non-VIP</div><div class="st" style="color:#22c55e">✓ urgent!</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">3</span><div><div class="tt">non-urgent · VIP</div><div class="st" style="color:#22c55e">✓ VIP!</div></div></div>
    <div v-click class="paper-item mb-1"><span class="paper-badge">4</span><div><div class="tt">urgent · VIP</div><div class="st" style="color:#22c55e">✓ both true!</div></div></div>
  </div>
</div>

<div v-click class="mt-5 text-center"><span class="paper-chip hot">AND</span> 1 out of 4 passes · <span class="paper-chip hot">OR</span> 3 out of 4 pass — <b>AND narrows, OR widens</b></div>

<!--
[Pacing: Slow, item by item] Let's test each gate with real orders. Four
customers, same question: do they get free shipping? The rule is AND — you need
both: US AND over a hundred.

Canadian order, 150 bucks. Country isn't US — fail. Doesn't matter that the
total is high. AND demands both. US order, 50 bucks. Right country, but under a
hundred. Fail again. US order, 150. Both true — this one ships free! UK order,
200 dollars. Wrong country. Fail. One out of four. AND is strict.

Now the same four, but the rule is OR — alert if urgent OR VIP. Normal,
non-VIP — neither true, no alert. Urgent non-VIP — the urgency alone trips it.
Non-urgent VIP — being a VIP alone trips it. Urgent VIP — both are true, still
trips. Three out of four. OR is generous.

One out of four, versus three out of four. Same four people, totally different
results. AND narrows. OR widens. That's the rule that prevents the number one
automation mistake.
-->

---
class: paper-deck
layout: center
---

# Stack the forks · the <span class="paper-orange">Decision Tree</span>

<div class="flex justify-center mt-5">
  <div class="text-center">
    <div class="paper-box active inline-block"><ph-tree-structure class="pi paper-orange" /> complaint?</div>
    <div class="flex gap-12 mt-3 justify-center">
      <div>
        <div class="paper-chip pale">YES</div>
        <div class="paper-box mt-2">VIP?</div>
        <div class="flex gap-4 mt-2">
          <div class="paper-chip">no → queue</div>
          <div class="paper-chip hot">yes → escalate now</div>
        </div>
      </div>
      <div>
        <div class="paper-chip">NO</div>
        <div class="paper-box mt-2">auto-reply</div>
      </div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center paper-dim">a complaint <b>from a VIP</b> walks the lit path → escalate · a happy note lands elsewhere</div>

<div v-click class="mt-4 text-center paper-dim"><ph-question class="pi paper-orange" /> what happens to a support email that <b>isn't</b> a complaint — does your tree have a place for it?</div>

<div v-click class="mt-3 text-center"><span class="paper-pill" style="border-radius:12px"><ph-warning class="pi" /> every branch needs a destination — <b>no dead ends</b></span></div>

<!--
[Pacing: Medium] Stack these decisions and you get a decision tree — how a
workflow handles real complexity without getting confused. Each branch asks one
simple yes-or-no question.

Walk one customer down. Support email arrives. Complaint? Yes — left branch.
VIP? Yes — left again. Escalate to human, right now. A happy thank-you would
walk a different path and land somewhere else. Same tree, simple questions,
totally different destinations.

[POE PAUSE] Quick: what happens to a support email that ISN'T a complaint?
Does your tree have a place for it? If not, that data hits a dead end and
vanishes. Always answer "and what happens otherwise?" A good tree has no dead
ends.
-->

---
class: paper-deck
layout: center
---

# Walk the tree · <span class="paper-orange">two emails</span>, two paths

<div class="grid grid-cols-2 gap-6 mt-5 text-sm">
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">Sarah · VIP billing complaint</div>
    <div class="mt-3">
      <div class="paper-item mb-2"><span class="paper-badge">?</span><div><div class="tt">Complaint?</div></div></div>
      <div v-click class="paper-chip hot mb-2">YES ↓</div>
      <div v-click class="paper-item mb-2"><span class="paper-badge">?</span><div><div class="tt">VIP?</div></div></div>
      <div v-click class="paper-chip hot mb-2">YES ↓</div>
      <div v-click class="paper-box active" style="border-color:#E8861B"><ph-siren class="pi paper-orange" /> <b>Escalate now</b></div>
    </div>
  </div>
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">Tom · happy thank-you</div>
    <div class="mt-3">
      <div class="paper-item mb-2"><span class="paper-badge">?</span><div><div class="tt">Complaint?</div></div></div>
      <div v-click class="paper-chip mb-2">NO ↓</div>
      <div v-click class="paper-box"><ph-chat-text class="pi" /> Auto-reply</div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center paper-dim">same tree · two emails · completely different destinations — that's the power of a decision tree</div>

<!--
[Pacing: Slow, tracing] Now walk two real emails down the tree. Sarah wrote in
about a billing error — and she's a VIP. The tree asks: complaint? Yes — left
branch. VIP? Yes — left again. Escalate to a human right now. She jumps the
queue and gets a real person in minutes.

Tom wrote a happy thank-you. Complaint? No — right branch. Auto-reply. Two
seconds later, Tom gets a cheerful "thanks for the feedback." Same tree, same
two simple questions, completely different destinations. That's the power: one
tree handles every case, and every case lands exactly where it should.
-->

---
class: paper-deck
layout: center
---

# The <span class="paper-orange">Loop</span> · "for each"

<div class="paper-pipe mt-6 gap-4">
  <div class="text-center"><div class="paper-stat" style="font-size:2.6rem">50</div><div class="paper-dim text-xs">sign-ups waiting</div></div>
  <div class="paper-box active"><ph-repeat class="pi paper-orange" /> <b>for each</b> → send welcome</div>
  <div class="text-center"><ph-check-circle class="pi paper-orange" style="font-size:2rem" /><div class="paper-dim text-xs">done pile</div></div>
</div>

<div v-click class="mt-5 text-center"><b>for each</b> subscriber · <b>for each</b> row · <b>for each</b> unread email — one at a time, until the pile is empty</div>

<div v-click class="mt-5 text-center" style="background:rgba(176,58,46,0.08);padding:.8rem;border-radius:12px;border:1.5px solid rgba(176,58,46,0.3)">
  <span style="color:#b03a2e"><ph-warning class="pi" /> a loop with <b style="color:#b03a2e">no exit</b> runs forever</span> — always give it a door
</div>

<!--
[Pacing: Medium] Last piece of the skeleton, and the heavy lifter: the loop.
Fifty sign-ups to welcome? Don't build fifty workflows. Build the welcome once
and run it fifty times. "For each item in this pile, do the same thing, then
come back for the next." Pick up one envelope, stamp it, set it down, reach for
the next — until the pile is empty.

The magic words: "for each." For EACH subscriber, send a welcome. For EACH
row, check the price. For EACH unread email, file it. You wrote the instruction
once; the loop supplies the patience.

[Tone: Playful warning] But every loop needs a way to STOP. Tell it "keep
going" but never "until the pile is empty" and it spins forever — the dreaded
infinite loop, how people accidentally send themselves ten thousand emails at
3am. Every loop needs a finish line. Always give your loop a door.
-->

---
class: paper-deck
layout: center
---

# Loop in action · <span class="paper-orange">trace it</span>

<div class="text-sm mt-4" style="max-width:540px;margin:0 auto">
  <div class="paper-pipe gap-2 mb-4">
    <div class="text-center"><div class="paper-stat" style="font-size:1.6rem">3</div><div class="paper-dim text-xs">waiting pile</div></div>
    <div class="paper-box active"><ph-repeat class="pi paper-orange" /> <b>for each</b> → send welcome</div>
    <div class="text-center"><ph-check-circle class="pi paper-orange" style="font-size:1.5rem" /><div class="paper-dim text-xs">done pile</div></div>
  </div>

  <div v-click class="paper-item mb-2"><span class="paper-badge">1</span><div><div class="tt">pick up <b>Alice</b> → send welcome → done ✓</div><div class="st">pile: 2 left</div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge">2</span><div><div class="tt">pick up <b>Bob</b> → send welcome → done ✓</div><div class="st">pile: 1 left</div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge">3</span><div><div class="tt">pick up <b>Carol</b> → send welcome → done ✓</div><div class="st">pile: empty!</div></div></div>

  <div v-click class="mt-4 text-center">
    <span class="paper-pill" style="border-radius:12px">pile empty → <b>loop exits</b> · workflow continues</span>
  </div>
</div>

<!--
[Pacing: Slow, walking each item] Let's trace the loop step by step. Three
people signed up overnight: Alice, Bob, Carol. They're sitting in the waiting
pile. The loop reaches in: picks up Alice. Sends her a welcome email. Sets her
in the done pile. Two left. Reaches in again: Bob. Same instruction. Welcome
sent, done. One left. Carol. Same thing again. Done. Now the pile is empty —
and the loop STOPS. It exits, and the workflow moves on. That's it. One
instruction, three executions, automatic exit when the pile runs out.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">2</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">3</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">4</span>
</div>

# Module 1 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-3 mt-5 text-sm">
  <div class="paper-box"><b>TRIGGER</b> = the WHEN <span class="paper-dim">(one per workflow)</span></div>
  <div class="paper-box"><b>ACTION</b> = the THEN <span class="paper-dim">(as many as you need)</span></div>
  <div class="paper-box"><b>IF / THEN</b> = a fork — yes or no only</div>
  <div class="paper-box"><b>AND / OR</b> = strict / generous</div>
  <div class="paper-box"><b>DECISION TREE</b> = stacked forks, no dead ends</div>
  <div class="paper-box"><b>LOOP</b> = for each… with a door</div>
</div>

<!--
[Pacing: Slow] That's the anatomy of a workflow — screenshot it. Trigger is
the when. Actions are the thens. If-then is a fork: yes or no only. AND is
strict, OR is generous. Stack forks for a decision tree. A loop does the same
thing to every item — as long as you give it a door. That's the skeleton.
-->

---
class: paper-deck
layout: center
---

<div class="text-center paper-dim mb-6"><b>So far: one workflow, one system.</b> But in real life, your store, your email, and your spreadsheet are built by different companies on different computers that have never met.</div>

<div class="paper-pipe gap-3 justify-center">
  <div class="paper-actor"><div class="e"><ph-storefront /></div><div class="l">your store</div></div>
  <div class="paper-dim text-2xl">…?…</div>
  <div class="paper-actor"><div class="e"><ph-envelope /></div><div class="l">your email tool</div></div>
</div>

<div class="mt-6 text-center paper-dim">how do two total strangers pass a note across the internet?</div>

<!--
[Tone: Curious] We've been talking as if all our actions live in one place. But
they don't. Your store is one company. Your email tool is another. Your
spreadsheet a third — built by different people, on different computers, that
have never met. So how does "a new sale in the store" reach out and "add a row
to a spreadsheet" somewhere else entirely? How do two total strangers pass a
note across the internet? Let's find out.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">3</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">4</span>
</div>

# Module 2 · How Software <span class="paper-orange">Talks</span>

<div class="paper-dim">API logic — explained with a restaurant <ph-fork-knife class="pi paper-orange" /></div>

<div v-click class="mt-8 flex justify-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-device-mobile /></div><div class="l"><b>your app</b><br/>wants something</div></div>
    <div class="paper-box" style="border-style:dashed">🧱 a wall 🧱<br/><span class="paper-dim text-xs">no walking through</span></div>
    <div class="paper-actor"><div class="e"><ph-buildings /></div><div class="l"><b>their server</b><br/>has the data</div></div>
  </div>
</div>

<!--
[Pacing: Medium] Module two. How software talks. Once this clicks, the whole
internet stops feeling like magic and starts feeling like plumbing — in the
best way. The word is API. It sounds technical. It's neither. By the end you'll
have a picture so simple you'll wonder why anyone made it confusing.

The problem: two separate companies. Your weather app on your phone. A giant
weather service on a computer in another country. Your app does NOT have the
weather. All the real information lives over there, behind a wall. Your app has
to ask for it — politely, in a way they understand — and get an answer back.
An API is the official, agreed way to do exactly that.
-->

---
class: paper-deck
layout: center
---

# Meet the cast <ph-fork-knife class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-6">
  <div class="paper-actor hot"><div class="e"><ph-armchair /></div><div class="l"><b>you</b> at the table<br/>= the app</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-person /></div><div class="l"><b>the waiter</b><br/>= the API</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l"><b>the kitchen</b><br/>= the server</div></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill" style="border-radius:12px"><ph-door class="pi" /> the kitchen door stays <b>closed</b> — you never need to see inside</span>
</div>

<!--
[Pacing: Slow] Walk into a restaurant. You sit at a table — you are the app.
You're hungry. But here's the rule the entire internet runs on: you are never
allowed to walk into the kitchen yourself.

Instead, you have a waiter. The waiter is the API — the one allowed to go
between your table and the kitchen. You tell the waiter what you want; the
waiter carries it back and returns with your food. You talk to the waiter.
Never the kitchen.

Behind that closed door is the kitchen — the server. The other company's
computer, where the real work happens. The door is closed: you can't see the
chef, you don't know the recipe. And the genius is — you don't need to. The
kitchen could be rebuilt overnight and you'd never know. That's why companies
can change their systems without breaking your app.
-->

---
class: paper-deck
layout: center
---

# The menu = the <span class="paper-orange">docs</span>

<div class="flex justify-center mt-5">
  <div class="paper-card text-left" style="min-width:340px">
    <div class="paper-dim text-xs" style="letter-spacing:.1em">THE MENU · what you may order</div>
    <div class="mt-2"><ph-caret-right class="pi paper-orange" /> get current weather</div>
    <div><ph-caret-right class="pi paper-orange" /> get 7-day forecast</div>
    <div><ph-caret-right class="pi paper-orange" /> subscribe to storm alerts</div>
    <div class="paper-dim text-xs mt-2">each line = an "endpoint"</div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-chip">last night's football scores</span> <ph-x-circle class="pi" style="color:#b03a2e" /> <b>not on the menu → can't order it</b>
</div>

<!--
[Tone: Conversational] You can't ask the waiter for anything in the universe.
The restaurant hands you a menu — the documentation, the official list of
everything you're allowed to order. Each line is something the API can do.
Programmers call each line an "endpoint" — think "menu item."

[Pacing: Slow] If it's not on the menu, you cannot order it. You can't ask a
weather service for football scores. The menu defines the entire relationship —
everything possible, and by leaving things off, everything that's not.
Connecting two tools in an automation is really just reading each one's menu.
-->

---
class: paper-deck
layout: center
---

# Your order = the <span class="paper-orange">request</span> · 4 verbs

<div class="flex justify-center mt-3">
  <div class="order-ticket"><div class="h">ORDER TICKET · the request</div><div><span class="k">GET</span> current weather</div><div>for: <b>Lahore</b></div></div>
</div>

<div v-click class="mt-5 grid grid-cols-2 gap-3 text-sm" style="max-width:620px;margin:0 auto">
  <div class="paper-box"><span class="paper-chip hot">GET</span> <b>read</b> — just looking, nothing changes</div>
  <div class="paper-box"><span class="paper-chip hot">POST</span> <b>create</b> — make something new</div>
  <div class="paper-box"><span class="paper-chip hot">PUT</span> <b>update</b> — change what exists</div>
  <div class="paper-box"><span class="paper-chip hot">DELETE</span> <b>remove</b> — take it away</div>
</div>

<div v-click class="mt-5 text-center paper-dim">you "like" a photo — which verb is it really? <ph-heart class="pi paper-orange" /></div>

<div v-click class="mt-2 text-center"><span class="paper-chip hot">POST</span> you <b>created</b> a new "like" · un-like = <span class="paper-chip">DELETE</span></div>

<!--
[Tone: Conversational] You give the waiter a precise ticket: "Get me the
current weather, for Lahore." That ticket is the request.

The beautiful thing is there are only four kinds of things you ever say to a
waiter. Four verbs. Every app, every website, every automation is built from
these four in different costumes.

GET: "Show me — just looking." Nothing changes. POST: "Create something new."
After a POST, something exists that didn't before. PUT: "Change my existing
order." Modifying something already there. DELETE: "Cancel it, take it away."

GET reads, POST creates, PUT updates, DELETE removes. Every app you've ever
touched is those four sentences, repeated a billion times.

[POE PAUSE] Quick gut check — when you "like" a photo, which verb? You're not
just looking, and not deleting… you're creating a new little record. Take a
second. Which one?

It's a POST — you created a new "like." Un-like it? That's a DELETE. See how
the costume changes but the four verbs never do? Once you see them behind
ordinary buttons, you can't un-see it.
-->

---
class: paper-deck
layout: center
---

# What comes back = the <span class="paper-orange">response</span>

<div class="paper-pipe mt-6 gap-4">
  <div class="paper-actor"><div class="e"><ph-person /></div><div class="l">waiter returns</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box active">🍽️ the dish <span class="paper-dim">(your data)</span> + 🧾 a receipt</div>
</div>

<div v-click class="mt-6 flex justify-center gap-3">
  <span class="paper-chip pale">temperature: 31</span>
  <span class="paper-chip pale">sky: clear</span>
  <span class="paper-chip pale">city: Lahore</span>
</div>
<div v-click class="mt-2 text-center paper-dim">neat labelled tags — like luggage tags. Every app on earth can read them.</div>

<!--
[Tone: Conversational] Your request goes in. The waiter comes back with the
response — two parts. First, the dish: the actual data you asked for. Second, a
little receipt — which we'll get to. The whole round trip, billions of times a
second, is the most common event on the internet.

The response comes back as neat labelled tags. Temperature: thirty-one. Sky:
clear. City: Lahore. Each fact a label and a value, like luggage tags. Your
weather app reads "sky: clear" and paints a sunny icon. Clean, labelled,
predictable — that's how the kitchen plates its food.
-->

---
class: paper-deck
layout: center
---

# The membership card = your <span class="paper-orange">API key</span>

<div class="paper-pipe mt-6 gap-4">
  <div class="paper-actor"><div class="e"><ph-user-circle /></div><div class="l">the doorman checks<br/>every order</div></div>
  <div class="paper-box active"><ph-identification-card class="pi paper-orange" /> <b>API KEY</b><br/><span class="paper-dim text-xs">who are you · what may you order · whose bill?</span></div>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-pill" style="border-radius:12px;color:#b03a2e;border-color:#b03a2e;background:#fbe7e3"><ph-warning class="pi" /> never share your key — anyone holding it orders <b style="color:#b03a2e">in your name, on your bill</b></span>
</div>

<!--
[Pacing: Medium] Most good restaurants don't let strangers order. There's a
doorman, and to get past him you show a membership card. That card is an API
key — a long secret string you present with every order. The doorman checks it
and asks: who are you, what may you order, whose bill?

[Tone: Serious] Which is why you guard that key with your life. Anyone who gets
it can walk in, order anything, in your name, and stick you with the bill. When
a tool asks you to "paste your API key," that's what's happening — you hand it
a copy of your membership card. Treat keys like passwords. Because that's
exactly what they are.
-->

---
class: paper-deck
layout: center
---

# The key in action · <span class="paper-orange">trace it</span>

<div class="text-sm mt-4" style="max-width:560px;margin:0 auto">
  <div class="paper-dim text-xs mb-2">a real request carrying a key — watch what the doorman sees</div>
  <div class="paper-card paper-mono text-xs">
    <div><span class="paper-chip hot" style="font-size:.65rem">GET</span> /weather?city=Lahore</div>
    <div class="mt-1"><span class="paper-dim">Authorization:</span> Bearer <b style="color:#E8861B">sk_live_abc123</b></div>
  </div>

  <div class="grid grid-cols-2 gap-3 mt-4">
    <div v-click>
      <div class="paper-box" style="border-left:3px solid #22c55e">
        <div class="paper-dim text-xs">key valid → 200 OK</div>
        <div class="text-xs mt-1">{temp: 31, sky: "clear"}</div>
      </div>
    </div>
    <div v-click>
      <div class="paper-box" style="border-left:3px solid #b03a2e">
        <div class="paper-dim text-xs">key expired → 401</div>
        <div class="text-xs mt-1" style="color:#b03a2e">{error: "invalid API key"}</div>
      </div>
    </div>
  </div>

  <div v-click class="mt-4 paper-box text-xs">
    <ph-key class="pi paper-orange" /> the key <b>sk_live_abc123</b> travels with <b>every single request</b> — the doorman checks it each time, not just once
  </div>
</div>

<!--
[Pacing: Medium, concrete] Let's watch the membership card in action. Here's a
real request heading to the weather API: "GET the weather for Lahore." And
tucked into the request header is the key: "Authorization: Bearer sk_live_abc123."
That long string is your membership card. It travels with every single request.

The doorman checks it. If the key is valid — 200 OK, here's the weather: 31
degrees, clear sky. The door opens.

But look at what happens when the key has expired. Same request, same
everything — but now the doorman shakes his head. 401 Unauthorized. "Invalid
API key." The door stays shut. Same request, different key status, totally
different result. That's why your key matters on every single request — the
doorman doesn't remember you from last time.
-->

---
class: paper-deck
layout: center
---

# The receipt number = the <span class="paper-orange">status code</span>

<div class="flex justify-center mt-3">
  <div class="paper-card paper-mono">🧾 receipt · <span class="paper-stat" style="font-size:2.2rem">200</span></div>
</div>

<div class="mt-4 grid grid-cols-1 gap-2 text-sm" style="max-width:600px;margin:0 auto">
  <div v-click class="paper-box" style="border-left:3px solid #22c55e"><b class="paper-orange">200</b> &nbsp;here's your dish — all good ✓</div>
  <div v-click class="paper-box" style="border-left:3px solid #eab308"><b class="paper-orange">404</b> &nbsp;not on the menu · <b class="paper-orange">401</b> members only · <b class="paper-orange">429</b> slow down — too many orders</div>
  <div v-click class="paper-box" style="border-left:3px solid #ef4444"><b class="paper-orange">500</b> &nbsp;the kitchen's on fire — <b>not your fault</b></div>
</div>

<div v-click class="mt-5 text-center paper-dim">your automation runs at 3am and fails with 401 — <b>check your key first</b></div>

<!--
[Tone: Conversational] Remember that receipt? On it is a number — the status
code — and you only need a handful.

200: success — here's exactly what you ordered.

The 400s are about YOU. 404: "not on the menu" — doesn't exist. 401: "members
only" — your key is bad or expired. Nine times out of ten, when a connection
"suddenly stops working," it's a 401 — check your key. 429: "slow down" —
too many orders too fast. That's rate limiting. Remember loops? This is why a
good loop pauses between items.

The 500s are about THEM. 500: the kitchen is on fire. Something broke on their
end, not yours. Beginners blame themselves and shouldn't — your order was fine.
Nothing to fix except try again in a minute.

[POE PAUSE] Your automation runs at 3am and fails with a 401. What's the first
thing you check? Your API key — it probably expired or got revoked.
-->

---
class: paper-deck
layout: center
---

# Debug trace · <span class="paper-orange">401 → 200</span>

<div class="text-sm mt-4" style="max-width:560px;margin:0 auto">
  <div class="paper-dim text-center mb-2">the 3am failure — traced to resolution</div>
  <div class="paper-item mb-2"><span class="paper-badge">1</span><div><div class="tt">Automation runs at 3am → <span style="color:#b03a2e"><b>401 Unauthorized</b></span></div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge">2</span><div><div class="tt">Check the key → <b>expired last Tuesday</b></div><div class="st">someone rotated it and forgot to update the automation</div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge">3</span><div><div class="tt">Generate new key in the dashboard</div><div class="st"><span class="paper-dim" style="font-family:'JetBrains Mono';font-size:.7rem">sk_live_newKey456</span></div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge">4</span><div><div class="tt">Update the credential in the automation tool</div><div class="st">replace old key with new key</div></div></div>
  <div v-click class="paper-item mb-2"><span class="paper-badge" style="background:#22c55e">5</span><div><div class="tt" style="color:#22c55e">Retry → <b>200 OK</b> ✓</div><div class="st">back in business — took 5 minutes</div></div></div>
</div>

<div v-click class="mt-5 text-center paper-dim text-sm">90% of "my automation broke" = <b>a key expired</b> · check the key first, panic second</div>

<!--
[Pacing: Slow, walking the fix] Let's trace the most common 3am failure all the
way to resolution. Your automation runs at three in the morning and gets a 401.
Unauthorized. First thought: what's wrong with my workflow? Wrong question. The
first thing to check is the key.

You look — and the API key expired last Tuesday. Someone on the team rotated
credentials and forgot to update the automation. Generate a new key in the
dashboard. Copy it. Paste it into the automation tool, replacing the old one.
Retry the request. 200 OK. Back in business. Total fix time: five minutes.

Ninety percent of "my automation suddenly broke" stories end the same way: a
key expired. Check the key first, panic second.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">3</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">4</span>
</div>

# Module 2 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-2 mt-4 text-sm">
  <div class="paper-box"><b>WAITER</b> = the API</div>
  <div class="paper-box"><b>KITCHEN</b> = the server (door closed)</div>
  <div class="paper-box"><b>MENU</b> = the docs / endpoints</div>
  <div class="paper-box"><b>TICKET</b> = the request (GET·POST·PUT·DELETE)</div>
  <div class="paper-box"><b>DISH + RECEIPT</b> = the response</div>
  <div class="paper-box"><b>CARD</b> = your API key · <b>NUMBER</b> = status code</div>
</div>

<!--
[Pacing: Slow] There's the whole restaurant on one screen — screenshot it. The
waiter is the API. Kitchen is the server, door closed. Menu is the docs.
Ticket is the request; the four verbs are get, post, put, delete. Dish and
receipt are the response. Card is the API key — guard it. Number is the status
code. That's how every piece of software talks to every other.
-->

---
class: paper-deck
layout: center
---

<div class="text-center paper-dim mb-4"><b>Every example so far had YOU asking first.</b> But what about things you can't predict?</div>

<div class="paper-say" style="margin:0 auto">"is it ready? … is it ready? … is it ready?" <ph-lock-open class="pi paper-orange" /></div>

<div class="paper-dim mt-3 text-center">you can't predict <b>when</b> a payment clears — so do you just keep asking?</div>

<!--
[Tone: Curious] Here's the catch. Every example so far had you asking first.
You order, you wait, you get an answer. But what about things you can't
predict? You don't know when a customer pays, or when an order ships. Do you
just keep asking the waiter? Time to unlock module three.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">3</span>
  <span class="paper-badge" style="background:#ddd;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem;color:#999">4</span>
</div>

# Module 3 · The Power of <span class="paper-orange">Instant Data</span>

<div class="paper-dim">webhooks <ph-lock-open class="pi paper-orange" /> — from "eventually" to "instantly"</div>

<div v-click class="mt-8 flex justify-center">
  <div class="paper-pipe gap-4">
    <div class="paper-actor"><div class="e"><ph-car /></div><div class="l">back seat</div></div>
    <div class="paper-say">"are we there yet? … are we there yet? … are we there yet?"</div>
  </div>
</div>

<!--
[Tone: A little triumphant — the locked box opens] Module three. The power of
instant data — webhooks. This takes your automations from "eventually" to
"instantly," and it's built on one beautiful flip of an idea you already
understand. To feel why it matters, let me first show you the clumsy way
everyone does it before they learn this — because the clumsy way is the obvious
way, and that's exactly why it's a trap.

Picture the most annoying sound in the world: a kid in the back seat. "Are we
there yet?" Every thirty seconds. The answer is almost always "no." And every
"no" was a complete waste. That, right there, is a technique called polling.
-->

---
class: paper-deck
layout: center
---

# Polling · you keep <span class="paper-orange">asking</span>

<div class="paper-pipe mt-4 gap-2">
  <div class="paper-actor"><div class="e"><ph-device-mobile /></div><div class="l">your app</div></div>
  <div class="flex flex-col gap-1 text-sm">
    <div><span class="paper-chip">GET any new orders?</span> → <span class="paper-dim">No</span></div>
    <div><span class="paper-chip">GET any new orders?</span> → <span class="paper-dim">No</span></div>
    <div><span class="paper-chip">GET any new orders?</span> → <span class="paper-dim">No</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center"><span class="paper-stat" style="font-size:2.4rem">1,439</span> <span class="paper-dim">of 1,440 daily checks return</span> <b>nothing</b></div>

<div v-click class="mt-4 text-center">order at <b>0:05</b>, next poll at <b>1:00</b> → <span class="paper-chip" style="color:#b03a2e;border-color:#b03a2e">55s of delay</span> — ask more = waste more</div>

<div v-click class="mt-5 text-center"><ph-question class="pi paper-orange" style="font-size:1.2rem" /> <b>before the reveal</b> — if the problem is you keep asking and the answer's usually no… what's the obvious fix?</div>

<!--
[Pacing: Medium] Here's polling: your app walks up to the waiter every minute.
"Any new orders?" Most of the time: nothing. It works — but look at the cost.

Cost one: waste. 1,440 checks a day. Maybe one finds something. The other 1,439?
Pure waste — in compute, rate limits, sometimes literal money per request.

Cost two — worse: delay. Order arrives five seconds after your last check. It
sits there unnoticed for fifty-five seconds. Check more often? Now you've
multiplied the waste. A miserable trade-off: fast or cheap. You can't have both.

[POE PAUSE — HOLD] If the problem is you keep asking and the answer's usually
no… what if you didn't have to ask at all? What if the other side simply told
you the moment something happened? Hold that thought — it's the entire idea of
a webhook.
-->

---
class: paper-deck dark-surface
layout: center
---

<div class="text-center" style="padding:2rem 0">
  <div class="paper-say" style="background:#F9DFB5;border-color:#E8861B;font-size:1.1rem">"stop asking — the moment we arrive, <b>I'll tell you</b>." <ph-bell-ringing class="pi paper-orange" /></div>

  <div v-click class="mt-8 paper-pipe gap-3 justify-center">
    <div class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l">server</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-device-mobile /></div><div class="l">your app</div></div>
  </div>

  <div v-click class="mt-5" style="color:#E8861B;font-weight:700;font-size:1.3rem">the arrow flips → "reverse API"</div>

  <div v-click class="mt-5 paper-dim">one time, you hand over an address → <span style="background:rgba(232,134,27,0.15);padding:.2rem .5rem;border-radius:4px">your webhook URL</span> "send new sales right here"</div>

  <div v-click class="mt-5 paper-dim">event fires → <span style="background:rgba(232,134,27,0.15);padding:.2rem .5rem;border-radius:4px">who · what · how much</span> pushed to your door in <b style="color:#E8861B">~1 second</b></div>
</div>

<!--
[Tone: The big reveal — triumphant, this is the course's payoff] "Stop asking.
I promise — the moment we arrive, I will tell you." The kid goes quiet. No more
questions. Just calm, until the one moment that matters: "We're here!"

That promise — "don't call me, I'll call you" — is a webhook. Instead of your
app constantly asking, the other system promises to reach out the instant
something happens.

And that's why it's called a "reverse API." In module two, YOU always started
the conversation. The arrow pointed from you to them. A webhook flips that
arrow. Now the server starts the conversation. Same restaurant, same waiter —
but now the kitchen comes to find YOU.

For the kitchen to find you, it needs your address. So one time — just once —
you hand over your webhook URL: "whenever a new sale happens, send the details
right here." Set it up once. Never ask again.

And the webhook doesn't just say "something happened." It brings the details.
The moment the sale clears, the server pushes a package to your address: who
bought, what, how much — those labelled tags from module two, delivered about
one second after it happened. No asking. No waiting. No waste.
-->

---
class: paper-deck
layout: center
---

# Setting up a webhook · <span class="paper-orange">4 steps</span>

<div class="text-sm mt-4" style="max-width:540px;margin:0 auto">
  <div class="paper-item mb-3"><span class="paper-badge">1</span><div><div class="tt">Go to Webhooks settings in the other system</div><div class="st">Stripe, Shopify, Twilio — they all have a "Webhooks" page</div></div></div>
  <div v-click class="paper-item mb-3"><span class="paper-badge">2</span><div><div class="tt">Paste your webhook URL</div><div class="st"><span class="paper-dim" style="font-family:'JetBrains Mono';font-size:.7rem">https://yourapp.com/webhooks/stripe</span></div></div></div>
  <div v-click class="paper-item mb-3"><span class="paper-badge">3</span><div><div class="tt">Select which events to listen for</div><div class="st"><span class="paper-chip" style="font-size:.7rem">payment succeeded</span> — not ALL events, just the ones you need</div></div></div>
  <div v-click class="paper-item mb-3"><span class="paper-badge">4</span><div><div class="tt">Save — now whenever that event fires, they POST here</div><div class="st">done once · works forever · zero polling</div></div></div>
</div>

<div v-click class="mt-5 text-center paper-dim text-sm">you hand over your address once — from then on, they ring the bell every time</div>

<!--
[Pacing: Medium, concrete] Let's make this real. Setting up a webhook is four
steps — same in every platform.

One: open the Webhooks page in the other system. Stripe, Shopify, Twilio —
they all have one. It's usually under Settings.

Two: paste your webhook URL. This is the address the other system will send
data to. Your automation tool generates this for you — it looks like a normal
URL, but it's your private doorbell.

Three: pick which events you care about. Not everything — just "payment
succeeded," or "order created," or whatever your workflow needs. Be specific.
Every extra event is noise.

Four: save. That's it. Now whenever that event happens on their end, they
POST the data straight to your URL. You set it up once and it works forever.
Zero polling. Zero waste.
-->

---
class: paper-deck
layout: center
---

# Head to head

<div class="grid grid-cols-2 gap-6 mt-6">
  <div class="paper-box">
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">POLLING</div>
    <div class="mt-3 text-sm leading-7">YOU ask · constantly<br/>mostly nothing<br/><b style="color:#b03a2e">slow · wasteful</b></div>
  </div>
  <div class="paper-box active">
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">WEBHOOK</div>
    <div class="mt-3 text-sm leading-7">THEY tell you · on the event<br/>always real news<br/><b>instant · efficient</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center paper-dim">…but if a system has <b>no doorbell to ring</b>, you've no choice — fall back to polling (just don't over-ask)</div>

<!--
[Pacing: Slow] Head to head. Polling: you ask, constantly, mostly nothing —
slow and wasteful. Webhooks: they tell you, only when something happens —
instant, zero waste. When you can use a webhook, you almost always should.

[Tone: Honest] So why does polling still exist? One reason: not every system
offers webhooks. Some older tools have no doorbell to ring. Then you fall back
to polling — check no more often than you genuinely need.
-->

---
class: paper-deck
layout: center
---

# You live inside webhooks already

<div class="paper-pipe mt-7 gap-5">
  <div class="paper-actor hot"><div class="e"><ph-credit-card /></div><div class="l"><b>payment received</b><br/>instant buzz</div></div>
  <div class="paper-actor hot"><div class="e"><ph-note-pencil /></div><div class="l"><b>form submitted</b><br/>chat pings</div></div>
  <div class="paper-actor hot"><div class="e"><ph-package /></div><div class="l"><b>package shipped</b><br/>label prints</div></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill" style="border-radius:12px"><ph-cursor-click class="pi" /> a webhook is the purest <b>trigger</b> there is — it tips the first domino</span>
</div>

<div class="mt-6 text-xs" style="max-width:520px;margin:0 auto">
  <div v-click class="paper-dim text-center mb-2">trace the full chain — a Stripe payment webhook becomes your trigger</div>
  <div v-click class="paper-pipe gap-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip hot">Stripe fires webhook</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip pale">{amount: $49, customer: Maria}</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-box active" style="padding:.2rem .5rem"><b>TRIGGER fires</b></div>
  </div>
  <div v-click class="paper-pipe gap-2 mt-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-box" style="padding:.2rem .5rem">step 1: add $49 to sheet</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-box" style="padding:.2rem .5rem">step 2: send receipt to Maria</div>
    <div class="paper-arrow hot"></div>
    <div style="color:#22c55e"><ph-check-circle class="pi" /> done ✓</div>
  </div>
</div>

<div v-click class="mt-5 text-center paper-dim"><ph-question class="pi paper-orange" style="font-size:1rem" /> what if a <b>thousand</b> webhooks all fire into the same loop — does it survive?</div>

<!--
[Tone: Grounding] You live inside webhooks every day. That instant "you got
paid" buzz? Webhook. Someone fills a form and your chat pings two seconds
later? Webhook. "Your package shipped" the second the label prints? Webhook.
Anytime something feels suspiciously instant — there's almost always a webhook.

Now watch three modules click together. Remember triggers from module one?
A webhook is the purest trigger there is. "WHEN the server pings my address…
start the workflow." A webhook fires the instant something happens, carries the
data, becomes your trigger, and your chain of actions runs — all within a
second. That's a real-time automation.

Let's trace it with real data. Stripe fires a webhook the instant a payment
clears. The payload arrives: amount forty-nine dollars, customer Maria. That
webhook IS your trigger — it tips the first domino. Step one: add the $49 to
the spreadsheet. Step two: send a receipt email to Maria. Done. The entire
chain fired because one webhook pinged your address.

[POE PAUSE] And here's the edge case worth thinking about: what if a thousand
webhooks all fire into the same loop? Black Friday at midnight. A thousand
customers hit "buy" in the same second. A thousand webhooks, one workflow.
Does it survive? In module one we said every loop needs a door. With a
thousand webhooks, that door better be wide — and your rate limit from module
two better be generous. The answer is: queue them, process them one at a time,
and give each its own timeout. The concepts don't change — the scale does.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">3</span>
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">4</span>
</div>

# Module 3 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-3 mt-6 text-sm">
  <div class="paper-box"><b>POLLING</b> = you ask, over &amp; over <span class="paper-dim">("are we there yet?")</span></div>
  <div class="paper-box active"><b>WEBHOOK</b> = they tell you, instantly <span class="paper-dim">("we're here!")</span></div>
  <div class="paper-box">a webhook is an <b>API in reverse</b></div>
  <div class="paper-box">…and your <b>best trigger</b></div>
</div>

<div class="mt-8 text-center paper-dim">the data has arrived at your door, instantly — now the last question: <b>where does it all go?</b></div>

<!--
[Pacing: Slow] Screenshot the showdown. Polling is the kid in the back seat —
asking, over and over, wasting most of the breath. A webhook is "I'll tell you
the second we're there" — instant, data in hand. An API in reverse, and your
best trigger. Now — the data has arrived at your door. Where does it all go?
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">3</span>
  <span class="paper-badge" style="background:#E8861B;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">4</span>
</div>

# Module 4 · Controlling the <span class="paper-orange">Flow</span>

<div class="paper-dim">data routing — send it · split it · filter it · reshape it</div>

<div v-click class="mt-8 flex justify-center">
  <div class="order-ticket"><div class="h">NEW SIGNUP · the traveller</div><div><span class="k">name</span> Maria</div><div><span class="k">email</span> maria@…</div><div><span class="k">plan</span> Pro</div><div><span class="k">country</span> Spain</div></div>
</div>

<!--
[Tone: Confident] Module four. Controlling the flow — data routing. Everything
so far was about getting data to move. This final module is about steering it.
Raw data at your door is like groceries dumped on the kitchen floor — useful,
but only once you sort it, put each thing where it belongs, and throw out what
you don't need. By the end you'll know the four things you can do to any piece
of data: send it, split it, filter it, reshape it.

Let's follow one real piece of data the whole way. Someone named Maria signed
up — that webhook from module three fired, and here's the package: her name,
email, plan, country. This little bundle is our traveller. Watch where it needs
to go.
-->

---
class: paper-deck
layout: center
---

# Split · take <span class="paper-orange">all</span> the roads

<div class="paper-pipe mt-6 gap-3">
  <div class="paper-chip pale">Maria</div>
  <div class="paper-box active"><ph-arrows-split class="pi paper-orange" /> SPLIT</div>
  <div class="flex flex-col gap-3">
    <div class="paper-box"><ph-database class="pi paper-orange" /> add to database</div>
    <div class="paper-box"><ph-envelope class="pi paper-orange" /> send welcome email</div>
  </div>
</div>

<div v-click class="mt-6 grid grid-cols-2 gap-6 text-sm">
  <div class="paper-box"><b>BRANCH</b> (if/then) = one road <b>OR</b> the other <div class="paper-dim mt-1">a switch — pick one</div></div>
  <div class="paper-box active"><b>SPLIT</b> = this road <b>AND</b> that road <div class="paper-dim mt-1">a fork — do both</div></div>
</div>

<div v-click class="mt-5 text-center paper-dim"><ph-question class="pi paper-orange" style="font-size:1rem" /> "I want to send a welcome email AND log the signup" — split or branch?</div>

<!--
[Pacing: Medium] First move: splitting. When Maria signs up you want several
things to happen. Save her details AND send a welcome email. The workflow takes
her data and splits it — copies, one down each path, at the same time. A
decision picks ONE road. A split takes ALL the roads. Both happen, in parallel.

Nail this distinction. A branch — the if-then — is either/or. A split is and.
Branch is "or," split is "and."

[POE PAUSE] "I want to send a welcome email AND log the signup" — split or
branch? AND means split. When you hear yourself say "and," you need a split.
-->

---
class: paper-deck
layout: center
---

# Filter · the <span class="paper-orange">bouncer</span>

<div class="paper-pipe mt-6 gap-3">
  <div class="flex flex-col gap-1">
    <span class="paper-chip">Maria · Pro</span>
    <span class="paper-chip">Sam · Free</span>
    <span class="paper-chip">Lee · Pro</span>
  </div>
  <div class="paper-box active"><ph-funnel class="pi paper-orange" /> only if <b>plan = Pro</b></div>
  <div class="flex flex-col gap-1">
    <span class="paper-chip pale">Maria ✓</span>
    <span class="paper-chip pale">Lee ✓</span>
  </div>
</div>

<div v-click class="mt-6 text-center"><span class="paper-chip">Sam · Free</span> <ph-x-circle class="pi" style="color:#b03a2e" /> turned away at the rope — built from the same <b>yes / no</b> conditions as module 1</div>

<!--
[Pacing: Medium] Next: filtering. A bouncer at a club with a guest list.
Everyone walks up; only the right ones get through. Built from the same yes-or-no
conditions from module one.

Filter Maria's path: "only continue if plan equals Pro." Maria's on Pro — she
sails through. A free-plan signup? The bouncer stops them. Their journey ends
there. Filtering makes sure each action only runs for the data it's meant for.
-->

---
class: paper-deck
layout: center
---

# Transform · <span class="paper-orange">reshape</span> the data

<div class="paper-pipe mt-6 gap-3">
  <div class="flex flex-col gap-1"><span class="paper-chip pale">name: Maria</span><span class="paper-chip pale">country: Spain</span></div>
  <div class="paper-box active"><ph-magic-wand class="pi paper-orange" /> reshape</div>
  <div class="paper-chip hot">greeting: "Hola, Maria!"</div>
</div>

<div v-click class="mt-6 paper-pipe gap-4 text-sm">
  <div class="paper-box"><ph-scissors class="pi paper-orange" /> <b>split</b><div class="paper-dim">full name → first + last</div></div>
  <div class="paper-box"><ph-link class="pi paper-orange" /> <b>combine</b><div class="paper-dim">city + country → location</div></div>
  <div class="paper-box"><ph-paint-brush class="pi paper-orange" /> <b>format</b><div class="paper-dim">31 → 31°C · tidy a date</div></div>
</div>

<div v-click class="mt-5 text-center paper-dim">the data changes clothes to suit the room it's about to walk into</div>

<!--
[Pacing: Medium] Third move: transformation. The data you receive isn't always
the shape the next step needs. So you reshape it. Name plus country becomes
"Hola, Maria!" for Spain. Split a full name into first and last. Format a
number with a currency symbol.

Transformations come in a few everyday shapes: split, combine, format. Just
making the data presentable for whoever's next in line. Think of it as the data
changing clothes to suit the room it's about to walk into.
-->

---
class: paper-deck
layout: center
---

# Split trace · <span class="paper-orange">"Jane Doe"</span> → Jane + Doe

<div class="text-sm mt-4" style="max-width:560px;margin:0 auto">
  <div class="paper-item mb-3"><span class="paper-badge">in</span><div><div class="tt">full_name: <b>"Jane Doe"</b></div><div class="st">the CRM stores one field</div></div></div>

  <div class="paper-pipe gap-3 mb-3">
    <div v-click class="paper-box active"><ph-magnifying-glass class="pi paper-orange" /> <b>find the space</b><div class="paper-dim text-xs mt-1">position 4 — between Jane and Doe</div></div>
  </div>

  <div class="grid grid-cols-2 gap-3">
    <div v-click class="paper-item"><span class="paper-badge" style="background:#22c55e">L</span><div><div class="tt">everything <b>before</b> the space</div><div class="st">first_name: <b>"Jane"</b></div></div></div>
    <div v-click class="paper-item"><span class="paper-badge" style="background:#22c55e">R</span><div><div class="tt">everything <b>after</b> the space</div><div class="st">last_name: <b>"Doe"</b></div></div></div>
  </div>

  <div v-click class="paper-pipe gap-3 mt-4 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip pale">full_name: "Jane Doe"</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip hot">first_name: "Jane"</div>
    <div class="paper-chip hot">last_name: "Doe"</div>
  </div>

  <div v-click class="mt-4 paper-box text-xs">
    <ph-warning class="pi" style="color:#eab308" /> edge case: <b>"Mary Jane Watson"</b> → first: "Mary" · last: "Jane Watson" — or split at the <b>last</b> space? Your rule decides. Pick one, test it, document it.
  </div>
</div>

<!--
[Pacing: Slow, deliberate — this is the user's specific callout] Now let's
actually walk through a transform, step by step. The CRM sends us a full name:
"Jane Doe." But the email tool demands a first name and a last name — two
separate fields. We have to split.

Step one: the input arrives. Full_name: "Jane Doe." One string.

Step two: find the space character. It's at position four — right between Jane
and Doe.

Step three: everything before the space becomes first_name. "Jane."

Step four: everything after the space becomes last_name. "Doe."

Output ready: first_name "Jane," last_name "Doe" — exactly what the next
system needs.

[Tone: Honest] But here's the edge case that trips people up. What about "Mary
Jane Watson"? Two spaces. Does it split into "Mary" and "Jane Watson"? Or do
you split at the LAST space and get "Mary Jane" and "Watson"? Neither is wrong
— but you have to pick a rule, test it, and document it. The data doesn't
decide. You do.
-->

---
class: paper-deck
layout: center
---

# More transforms · <span class="paper-orange">format</span> &amp; <span class="paper-orange">combine</span>

<div class="grid grid-cols-2 gap-6 mt-5 text-sm">
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">FORMAT · add meaning</div>
    <div class="mt-3">
      <div class="paper-item mb-2"><span class="paper-badge">in</span><div><div class="tt">temperature: <b>31</b></div></div></div>
      <div v-click class="paper-item mb-2"><span class="paper-badge" style="background:#22c55e">out</span><div><div class="tt">display: <b>"31°C"</b></div></div></div>
      <div v-click class="paper-dim text-xs mt-1">a raw number means nothing to a human — add the unit and suddenly it's a weather card</div>
    </div>
    <div v-click class="mt-3 paper-box text-xs">
      <b>more formats:</b> $49.00 · 2025-06-13 · +92-300-1234567 — every system wants its own dress code
    </div>
  </div>
  <div>
    <div class="paper-pill" style="border-radius:10px;padding:.2rem .8rem">COMBINE · merge fields</div>
    <div class="mt-3">
      <div class="paper-item mb-2"><span class="paper-badge">in</span><div><div class="tt">city: <b>"Lahore"</b> · country: <b>"Pakistan"</b></div></div></div>
      <div v-click class="paper-item mb-2"><span class="paper-badge" style="background:#22c55e">out</span><div><div class="tt">location: <b>"Lahore, Pakistan"</b></div></div></div>
      <div v-click class="paper-dim text-xs mt-1">the shipping label needs one field — combine two into one with a comma and a space</div>
    </div>
    <div v-click class="mt-3 paper-box text-xs">
      <b>more combines:</b> first + last → full name · street + zip → address — the opposite of split
    </div>
  </div>
</div>

<!--
[Pacing: Medium] Two more transform flavors you'll use constantly. Format: take
a raw number and make it human-readable. 31 becomes "31 degrees Celsius." A raw
number means nothing to a person looking at a weather card — add the unit symbol
and it's instantly readable. Every system wants its own dress code: currency
gets a dollar sign, dates get hyphens, phone numbers get plus signs and dashes.

Combine: the mirror image of split. Two separate fields become one. "Lahore"
and "Pakistan" become "Lahore, Pakistan" — one field for the shipping label.
First name plus last name becomes full name. Street plus zip becomes a
complete address. Combine is the opposite of split: many become one.
-->

---
class: paper-deck
layout: center
---

# Map the <span class="paper-orange">buckets</span> · what JSON really is

<div class="paper-pipe mt-5 gap-6">
  <div class="flex flex-col gap-2">
    <div class="paper-dim text-xs">from the signup form</div>
    <div class="paper-box">full_name</div>
    <div class="paper-box">email_address</div>
    <div class="paper-box">plan_type</div>
  </div>
  <div v-click="1" class="flex flex-col gap-2 text-center text-2xl paper-orange"><div>→</div><div>→</div><div>→</div></div>
  <div class="flex flex-col gap-2">
    <div class="paper-dim text-xs">the email tool needs</div>
    <div class="paper-box">FirstName</div>
    <div class="paper-box">Email</div>
    <div class="paper-box">Tier</div>
  </div>
</div>

<div v-click="2" class="mt-5 text-center"><span class="paper-chip pale">FirstName: Maria</span> ← JSON is just <b>a label and a value</b>. Buckets, not brackets.</div>

<div v-click="3" class="mt-4 text-center paper-dim">second example — order → invoice</div>

<div v-click="4" class="paper-pipe gap-3 mt-2 text-xs justify-center">
  <span class="paper-chip pale">order_total → Amount</span>
  <span class="paper-chip pale">cust_email → Recipient</span>
  <span class="paper-chip pale">order_date → InvoiceDate</span>
</div>

<div v-click="5" class="mt-3 text-center"><ph-warning class="pi" style="color:#b03a2e" /> wrong bucket → "Hello, <b style="color:#b03a2e">maria@email.com</b>!" — 90% of bugs are a mis-mapped bucket</div>

<!--
[Pacing: Slow — this is the key practical concept] Now the idea behind almost
every automation bug you'll ever debug: data mapping. Zero code — just buckets.

When two systems talk, each labels its info differently. The signup form says
"full_name." The email tool says "FirstName." Same meaning, different labels.
Somebody has to match them up. That matching is the single most common task in
all of automation.

Draw connections — pour from one bucket into the right bucket on the other
side. "Full name" → "FirstName." "Email address" → "Email." "Plan type" →
"Tier." That's "mapping the data," or "JSON mapping." You're not writing code —
you're drawing lines that say "this label here equals that label there."

JSON? Just data as labels and values. A label, and what's inside. "FirstName,"
Maria. Buckets with names. When people show you walls of brackets, that's only
the formatting. Underneath it's always labelled buckets.

And here's a second mapping — an order going into an invoice. "Order_total"
pours into "Amount." "Cust_email" into "Recipient." Same pattern, different
labels. Once you see the pattern, you see it everywhere.

[Tone: Warning with a smile] And here's where most real bugs come from — a
bucket poured into the wrong bucket. Connect the email to "first name" by
mistake and your welcome cheerfully says "Hello, maria-at-email-dot-com!" The
machine did exactly what you told it. 90% of fixing a broken automation is
checking your mapping.
-->

---
class: paper-deck
layout: center
---

# Merge &amp; the <span class="paper-orange">error path</span>

<div class="paper-pipe mt-6 gap-3">
  <div class="flex flex-col gap-2"><div class="paper-box"><ph-database class="pi" /> saved ✓</div><div class="paper-box"><ph-envelope class="pi" /> emailed ✓</div></div>
  <div class="paper-box active"><ph-arrows-merge class="pi paper-orange" /> MERGE</div>
  <div class="paper-chip pale">post "new Pro customer" to chat</div>
</div>

<div class="mt-4 text-xs" style="max-width:520px;margin:0 auto">
  <div v-click class="paper-dim text-center mb-1">merge WAITS for both paths to finish</div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">A</span><div><div class="tt">database save — done at 0:03 ✓</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">B</span><div><div class="tt">welcome email — still sending…</div><div class="st">merge holds</div></div></div>
  <div v-click class="paper-item mb-1"><span class="paper-badge" style="font-size:.6rem;width:1.2rem;height:1.2rem">B</span><div><div class="tt">welcome email — done at 0:07 ✓</div><div class="st" style="color:#22c55e">merge fires now!</div></div></div>
</div>

<div v-click class="mt-5 text-center paper-dim"><b>without</b> an error path — the workflow silently dies, nobody finds out for a week</div>

<div v-click class="mt-4 text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-box" style="border-color:#b03a2e"><ph-x-circle class="pi" style="color:#b03a2e" /> email tool down</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-box active"><ph-lifebuoy class="pi paper-orange" /> error path → notify a human</div>
  </div>
</div>

<div class="mt-3 text-xs" style="max-width:520px;margin:0 auto">
  <div v-click class="paper-dim text-center mb-1">trace the full failure-to-fix cycle</div>
  <div v-click class="paper-pipe gap-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip">send email → 500</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip hot">error path catches it</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip pale">Slack: "email failed for Maria, error 500"</div>
  </div>
  <div v-click class="paper-pipe gap-2 mt-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip">human sees at 9am</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip">check email API → key expired</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-chip">new key → retry → <span style="color:#22c55e">200 OK ✓</span></div>
  </div>
</div>

<div v-click class="mt-4 text-center"><span class="paper-pill" style="border-radius:12px">every step has a happy path <b>and</b> an unhappy one — design both</span></div>

<!--
[Tone: Conversational] One more move: merging. We split Maria's data down two
paths. Once each finishes, we bring them back together — wait for both, then
do a final step like posting "new Pro customer" to chat. Merge is the opposite
of split: many become one again.

[Pacing: Slow, tracing] But merge doesn't fire the instant the first path
finishes. It WAITS. Watch: the database save completes in three seconds. Done.
But the email is still sending. Merge holds. At seven seconds, the email goes
through. NOW both paths are done — merge fires, and the chat notification goes
out. Merge is patient. It waits for everyone.

[Pacing: Slow — the mark of a pro] And here's what separates a hobbyist from a
pro: planning for when something goes wrong. WITHOUT an error path, the
workflow silently dies. Nobody finds out for a week. WITH an error path: the
email tool is down, the failure gets caught, and a human gets pinged: "hey,
this one needs you."

Let's trace that failure all the way to resolution. Send welcome email — the
API returns a 500. The kitchen is on fire. The error path catches it and posts
to Slack: "Email failed for Maria, error 500." Next morning at nine, a human
sees it, checks the email API, realizes the key expired, generates a new one,
retries — and gets a 200 OK. Problem found, problem fixed. That entire loop
only happened because you designed the unhappy path. Every step has a happy
path and an unhappy one. Design both. Your future self will thank you.
-->

---
class: paper-deck
layout: center
---

<div style="display:flex;justify-content:center;gap:.5rem;margin-bottom:1.5rem">
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">1</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">2</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">3</span>
  <span class="paper-badge" style="background:#999;color:#fff;width:1.5rem;height:1.5rem;font-size:.75rem;text-align:center;line-height:1.5rem">4</span>
</div>

# Module 4 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="paper-pipe mt-5 gap-2 text-xs" style="flex-wrap:wrap;justify-content:center">
  <div class="paper-box"><b>SPLIT</b> all roads (AND)</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b>BRANCH</b> one road (OR)</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b>FILTER</b> the bouncer</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b>TRANSFORM</b> reshape</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b>MAP</b> connect buckets</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b>MERGE</b> regroup</div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><b style="color:#b03a2e">ERROR PATH</b> catch the fall</div>
</div>

<!--
[Pacing: Slow] Screenshot the routing cheat sheet — now as a pipeline, because
that's how data actually flows. Split to do several things at once. Branch to
choose between roads. Filter so only the right data continues. Transform to
reshape. Map the labelled buckets. Merge to regroup. And always plan the error
path. Master those, and there's no data flow you can't control.
-->

---
class: paper-deck
layout: center
---

<div style="background:repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(232,134,27,0.04) 28px,rgba(232,134,27,0.04) 29px);padding:1.5rem;border-radius:12px">

# The whole machine, running once

<div class="paper-pipe mt-4 gap-1 text-xs" style="flex-wrap:wrap">
  <div class="paper-box active"><ph-bell-ringing class="pi paper-orange" /> webhook<br/><span class="paper-dim">M3 · trigger</span></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><ph-funnel class="pi" /> filter<br/><span class="paper-dim">M4</span></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><ph-arrows-split class="pi" /> split<br/><span class="paper-dim">M4</span></div>
  <div class="paper-arrow hot"></div>
  <div class="flex flex-col gap-1">
    <div class="paper-box"><ph-database class="pi" /> map → save <span class="paper-dim">M2+M4</span></div>
    <div class="paper-box"><ph-envelope class="pi" /> welcome email</div>
  </div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box"><ph-arrows-merge class="pi" /> merge → notify</div>
</div>

</div>

<div class="mt-5 text-xs" style="max-width:600px;margin:0 auto">
  <div class="paper-dim text-center mb-2">now trace Maria's real data through every station</div>
  <div class="paper-pipe gap-1 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div v-click class="paper-chip hot">webhook fires: {Maria, maria@…, Pro, Spain}</div>
    <div class="paper-arrow hot"></div>
    <div v-click class="paper-chip pale">filter: plan=Pro? YES</div>
    <div class="paper-arrow hot"></div>
    <div v-click class="paper-chip pale">split → copy A + copy B</div>
  </div>
  <div v-click class="paper-pipe gap-1 mt-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip">A: map {full_name→FirstName} → save ✓</div>
    <div class="paper-chip">B: "Hola, Maria!" → email ✓</div>
  </div>
  <div v-click class="paper-pipe gap-1 mt-2 text-xs" style="flex-wrap:wrap;justify-content:center">
    <div class="paper-chip pale">merge both ✓ → post "new Pro customer Maria" to Slack</div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <div class="paper-pill" style="border-radius:14px">four modules, one seamless flow — <b>you understand every piece</b></div>
</div>

<!--
[Tone: Triumphant] Let's stand back and watch everything run as one machine —
with real data.

Maria signs up. A webhook — module three — fires instantly. The payload
arrives: her name, email, Pro plan, Spain. That webhook IS your trigger, the
first domino from module one.

A filter — module four — checks: is the plan Pro? Yes. She passes.

Her data splits down two paths. Copy A and copy B, each carrying all her
details. Path A: we map her data into the right labelled buckets — full_name
becomes FirstName — and save it to the database. Done. Path B: transform her
name and country into a greeting and send "Hola, Maria!" Done.

Both paths finish. Merge waits for both, then fires: "New Pro customer Maria"
posted to the team Slack. Trigger, logic, API, webhook, routing — four
modules, one seamless flow, and you watched every piece of data travel through
it. A complete, professional automation. And you understand every piece of it.
-->

---
class: paper-deck
layout: center
---

<div class="text-center" style="padding:3rem 0">
  <h1 style="font-size:2.2rem;font-weight:700;line-height:1.3">You don't learn a tool.<br/>You learn to <span class="paper-orange">see the flow</span>.</h1>
</div>

<!--
[Pacing: Slow, deliberate. Silence after.] We never opened a single tool. We
never clicked a button. Yet you could now sit in front of any automation
platform on earth and understand what its screens ask, because they all ask
about the same five things: what's the trigger, what are the actions, what's
the logic, how do the systems talk, and where does the data go. The tool is
just a costume. You've learned the body underneath — and that knowledge doesn't
expire when the software updates.
-->

---
class: paper-deck
layout: center
---

# Your turn <ph-chat-circle-dots class="pi paper-orange" />

<div class="flex justify-center mt-8">
  <div class="paper-card" style="min-width:420px">
    <div class="paper-dim text-xs">COMMENT ↓</div>
    <div class="mt-2 text-lg">What's the <b>first task</b> you'd automate now that you can see the flow?</div>
    <div class="paper-dim text-sm mt-2">describe it as a trigger + a few actions…</div>
  </div>
</div>

<div class="mt-7 text-center paper-dim">like · subscribe — next video builds a full workflow from <b>your</b> suggestion</div>

<!--
[Tone: Warm, to camera] Now it's your turn — and I genuinely want to know. Drop
a comment and tell me the very first task you'd automate. The boring email you
send every Monday? The spreadsheet you update by hand? Describe it as a
trigger and a few actions — and watch how easy it suddenly is to picture. I
read every single comment. If this made automation click for you, the next
video builds a complete workflow from one of your suggestions, start to finish.
Like, subscribe — and I'll see you there.
-->