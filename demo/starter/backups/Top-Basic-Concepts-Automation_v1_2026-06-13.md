---
theme: default
title: Top Basic Concepts Explained for Automation
info: |
  ## Top Basic Concepts Explained for Automation
  A 100% conceptual, slide-only course on the LOGIC of automation — not the
  buttons of any one tool. Four modules: workflow anatomy (triggers/actions/
  logic/loops), API logic (the restaurant), webhooks (polling vs push), and
  data routing (split/filter/transform/map). Paper theme. 94 frames ≈ 48 min.
  Narration: automation-concepts-narration.json (one entry per exported frame).
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 48min
---

<div class="paper-tangle" style="max-width:640px">
  <span class="paper-chip pale">invoice paid → receipt filed</span>
  <span class="paper-chip pale">form submitted → team pinged</span>
  <span class="paper-chip pale">new sale → spreadsheet updated</span>
  <span class="paper-chip pale">signup → welcome email sent</span>
  <span class="paper-chip pale">9:00am → daily report built</span>
</div>

<div class="mt-8 text-center paper-dim">
…all happening right now — and <b>nobody is doing them</b>.
</div>

<div v-click class="mt-8 text-center">
  <div class="paper-pill">it isn't a tool — it's a way of <b style="color:#fff;background:#E8861B;padding:0 .3rem;border-radius:4px">thinking</b></div>
</div>

<!--
[Pacing: Slow, deliberate] Right now, while you're watching this, thousands of
tasks are being done — and nobody is doing them. An invoice gets paid, and a receipt
files itself. Someone fills out a form, and a message appears in a team's chat. A sale
happens, and a spreadsheet updates on its own. No clicking. No copy-paste. No human in
the loop. This is automation — and by the end of this hour, you won't just use it.
You'll understand exactly how it thinks.

Here's the secret almost nobody tells you. Automation isn't about a tool.
It's not n8n, or Zapier, or Make, or writing code. Those are just brands of the same
idea. Underneath every one of them is a way of THINKING — a logic — and once you can
see that logic, you can build automations anywhere, in anything, for the rest of your life.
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
[Pacing: Medium] So that's the promise. No screen recordings. No "click the
blue button in the top right." We teach the concepts — the mental model behind every
automation platform. Learn it once and the buttons in any tool make sense. Here are the
four ideas we'll build, one on top of the other.

Module one: the anatomy of a workflow — the skeleton. Triggers, actions,
if-this-then-that, and loops. Master this and you can describe almost any process as a diagram.

Module two: how software talks. How two separate systems pass information
across the internet, without you writing a single line of code.

[Tone: Teasing] Module three: the power of instant data — webhooks. The one
that makes automation feel like magic. I'm keeping it locked, because it only lands
after module two. Stick around — module three is where it clicks.

Module four: controlling the flow. Once data is moving, how do you steer it —
split one thing into two, filter what you don't want, reshape it, send each piece where
it belongs.

[Pacing: Slow] Four modules, each building on the last. No experience needed —
if you can describe how you make coffee, you already think in workflows. Let's start there.
-->

---
class: paper-deck
layout: center
---

# Module 1 · The Anatomy of a <span class="paper-orange">Workflow</span>

<div class="paper-dim">flowcharts &amp; logic — the skeleton of every automation</div>

<div v-click class="mt-8 text-center">
  <div class="paper-card inline-block">every automation is just a <b>recipe</b> — a list of steps, in order <ph-list-numbers class="pi paper-orange" /></div>
</div>

<div v-click class="paper-pipe mt-8 gap-2">
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">FOLD</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">FILL</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">SEAL</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage active"><div class="i"><ph-package /></div><div class="t">LABEL</div></div>
</div>

<!--
[Tone: Confident] Module one. The anatomy of a workflow. Before any fancy word,
the single most important idea in automation, and it's almost embarrassingly simple:
every automation — no matter how complex — is just a recipe. A list of steps that happen
in order. If you can write a recipe, you can build an automation.

Picture a factory assembly line. A raw thing comes in one end — an empty
cardboard box — and station after station does one small job. One folds, one fills, one
seals, one labels. Out the other end: a finished package. A workflow is that belt — and
the thing riding the belt is your data.

Notice three things true of EVERY workflow. One — steps happen in an order; you
can't seal the box before you fill it. Two — each station does one clear job. Three — the
thing being worked on changes as it moves. Hold that picture; we're just giving the
stations their real names.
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

<!--
[Pacing: Slow, deliberate] But here's the step beginners skip — the one that
separates working automations from broken ones. Before you build anything, you MAP it.
Process mapping means writing down — in plain language, like a human — every step that
currently happens, in order, including the messy parts. You can't automate a process
you can't describe. If you can't say it in words, a machine certainly can't do it.

Watch what happens when we tidy that up. "New order arrives." "Check if it's
over a hundred dollars." "If it is, flag it." "Save to the spreadsheet." "Email the
customer." Five plain sentences — and look, we already found a decision hiding in step
two. Mapping doesn't just prepare the build. It reveals the build.

[Tone: Punchy] And the one warning that saves the most pain: automating a
broken process doesn't fix it — it breaks things faster, and now nobody's watching. So
map honestly. If a step is messy in real life, write the mess down. We clean it up on
purpose, not by accident.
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
[Pacing: Medium] The two words you'll hear most: trigger, and action. Picture a
row of dominoes. Every workflow has exactly one first domino — the one you tip to start
the chain. That first domino is the trigger. Everything that falls afterward, one
knocking into the next, are your actions.

[Tone: Emphatic on "when"] The trick for spotting a trigger: it always starts
with "when." WHEN a new email arrives. WHEN it's nine on a Monday. WHEN a payment clears.
The trigger is the event that wakes your automation up. Before it fires, your workflow is
asleep — costing nothing, doing nothing — just waiting for its "when."

Triggers come in three flavors, and that's the whole list. Scheduled — fires on
a clock. Event-based — fires because something happened. Manual — fires because a human
pressed go. Clock, event, or button. Every automation starts one of those three ways.

Actions? If a trigger is a "when," an action is a "do." DO create a record. DO
send the email. DO update the sheet. And the beautiful part: the output of one action
becomes the input of the next — like each domino's fall tips the next. The order is the logic.

So: one trigger — the when. Many actions — the dos. Quick gut check: "every time
someone subscribes, add them to the list and send a welcome email." Pause — which part is
the trigger, and which parts are the actions?

[Pause] "Every time someone subscribes" — that's your trigger. And two dos hide
in there: add them, and send the welcome. Two actions. If you saw that, you've got the
skeleton. Now let's give it a brain.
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

<div v-click class="mt-5 text-center">
  <span class="paper-chip">is equal to</span> <span class="paper-chip">is greater than</span> <span class="paper-chip">is less than</span> <span class="paper-chip">contains</span> <span class="paper-chip">is empty</span> <span class="paper-chip">is before / after</span>
</div>

<!--
[Pacing: Medium] So far our workflow is a straight line — step, step, step. But
real life has decisions. This is where we add a brain, with the simplest, most powerful
idea in logic: the if-then. Picture a road that forks. You reach a signpost that asks one
question, and the answer can only be one of two things: yes, or no. True, or false.

Make it real. IF the order total is greater than a hundred dollars… THEN send it
to a manager. Otherwise — and that "otherwise" has a name, the ELSE — just process it
normally. A logic gate asks one yes-or-no question and sends data down one of two roads.
The data can't take both. It commits to a path.

[Pacing: Slow] And here's what computers genuinely cannot do — handle "maybe."
Every condition has to boil down to a clean yes or no. A light switch — on or off, never
halfway. "Is this a big order?" is too fuzzy. "Is the total greater than a hundred?" has
exactly one answer every time. The skill is turning fuzzy human questions into crisp ones.

And you build those questions from a tiny vocabulary. Is this equal to that? Bigger,
smaller? Does the text contain "urgent"? Is the field empty? Is this date before that one?
That short list is the entire toolkit.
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
[Pacing: Medium] What if one question isn't enough? Two little words multiply your
power: AND, and OR. They feel obvious, but mixing them up is the number-one source of
automations that "work but do the wrong thing." With AND, every condition must be true.
Ship free only IF the customer is in the US AND the order is over a hundred. Both, or
nothing. AND is strict. AND is picky.

OR is the generous one. Just one condition needs to be true. Alert me IF the
email is urgent, OR it's from a VIP. Either trips the alarm. Keep this rule forever: AND
narrows down — stricter with every condition you add. OR opens up — catches more with
every condition you add. Same words you've used your whole life; the machine just takes
them literally.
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

<div v-click class="mt-4 text-center"><span class="paper-pill" style="border-radius:12px"><ph-warning class="pi" /> every branch needs a destination — <b>no dead ends</b></span></div>

<!--
[Pacing: Medium] Now stack these decisions. One if-then gives two paths. Put a
second decision on each, and you've got four outcomes. A third, and eight. This branching
shape is a decision tree — how a workflow handles real complexity without getting confused.
Each branch asks one simple yes-or-no question. The complexity is an illusion; it's just
simple questions, stacked.

[Tone: Storytelling] Walk one customer down. A support email arrives. Is this a
complaint? Yes — left branch. Is this a VIP? Yes — left again. It lands here: escalate to a
human, right now. A happy thank-you from a new customer would've walked a different path and
landed somewhere else entirely. Same tree, same simple questions, totally different
destinations. That's a decision tree doing the thinking a person used to do by hand.

[Tone: Cautionary] One pro tip, because it bites everyone: every branch needs
somewhere to go — including the ones you don't care about. If your tree handles "yes it's a
complaint" but never says what to do otherwise, that data hits a dead end and vanishes.
Always answer "and what happens otherwise?" A good tree has no dead ends.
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

<div v-click class="mt-5 text-center">
  <span class="paper-pill" style="border-radius:12px;color:#b03a2e;border-color:#b03a2e;background:#fbe7e3"><ph-warning class="pi" /> a loop with <b style="color:#b03a2e">no exit</b> runs forever — always give it a door</span>
</div>

<!--
[Pacing: Medium] Last piece of the skeleton, and it does the heavy lifting: the
loop. The problem it solves — you've got fifty new sign-ups to welcome. You don't build
fifty workflows. You build the welcome once and run it fifty times. A loop is the
instruction: "for each item in this pile, do the same thing, then come back for the next."
Pick up one envelope, stamp it, set it down, reach for the next — until the pile is empty.

The magic words are "for each." For EACH new subscriber, send a welcome. For
EACH row in the spreadsheet, check the price. For EACH unread email, file it. The loop
doesn't care if the pile has three items or three million — it patiently does them one at a
time. You wrote the instruction once; the loop supplies the patience.

[Tone: Playful warning] But loops have one famous trap: every loop needs a way to
STOP. Tell it "keep going" but never "until the pile is empty," and it spins forever — the
dreaded infinite loop, how people accidentally send themselves ten thousand emails at 3am.
The fix is simple: every loop needs a finish line. Always give your loop a door.
-->

---
class: paper-deck
layout: center
---

# Module 1 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-3 mt-5 text-sm">
  <div class="paper-box"><b>TRIGGER</b> = the WHEN <span class="paper-dim">(one per workflow)</span></div>
  <div class="paper-box"><b>ACTION</b> = the DO <span class="paper-dim">(as many as you need)</span></div>
  <div class="paper-box"><b>IF / THEN</b> = a fork — yes or no only</div>
  <div class="paper-box"><b>AND / OR</b> = strict / generous</div>
  <div class="paper-box"><b>DECISION TREE</b> = stacked forks, no dead ends</div>
  <div class="paper-box"><b>LOOP</b> = for each… with a door</div>
</div>

<div v-click class="mt-6 text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-storefront /></div><div class="l">your store</div></div>
    <div class="paper-dim text-2xl">…?…</div>
    <div class="paper-actor"><div class="e"><ph-envelope /></div><div class="l">your email tool</div></div>
  </div>
  <div class="paper-dim mt-3">different companies, different computers — how do two strangers pass a note?</div>
</div>

<!--
[Pacing: Slow] That's the entire anatomy of a workflow — pause and screenshot, it's
your map for everything ahead. A trigger is the when. Actions are the dos. An if-then is a
fork that only answers yes or no. AND is strict, OR is generous. Stack forks for a decision
tree. A loop does the same thing to every item in a pile — as long as you give it a door.
That's the skeleton. Now — here's the question that opens the next module.

[Tone: Curious] We've talked as if all our actions live in one place. But they
don't. Your store is one company. Your email tool is another. Your spreadsheet a third —
built by different people, on different computers, that have never met. So how does "a new
sale in the store" reach out and "add a row to a spreadsheet" somewhere else entirely? How
do two total strangers pass a note across the internet? That's module two.
-->

---
class: paper-deck
layout: center
---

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
internet stops feeling like magic and starts feeling like plumbing — in the best way. The
word is API. You've heard it. It sounds technical and scary. It's neither. By the end
you'll have a picture so simple you'll wonder why anyone made it confusing. The picture is
a restaurant.

First, the problem. Picture two separate companies. Your weather app, on your
phone. And a giant weather service on a computer in another country. Your app does NOT
have the weather — it doesn't know if it's raining. All the real information lives over
there, behind a wall, on their computer. Your app has to ask for it — politely, in a way
they understand — and get an answer back. An API is the official, agreed way to do exactly that.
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

<div v-click="2" class="mt-7 text-center">
  <span class="paper-pill" style="border-radius:12px"><ph-door class="pi" /> the kitchen door stays <b>closed</b> — you never need to see inside</span>
</div>

<!--
[Pacing: Slow] Walk into a restaurant. You sit at a table. In our story, you are
the app — the one who wants something. You're hungry; you want food. But here's the rule
the entire internet runs on, and I want you to feel it: you are never, ever allowed to
walk into the kitchen yourself.

Instead, you have a waiter. And the waiter — this is the whole lesson — is the
API. The one allowed to go between your table and the kitchen. You tell the waiter what
you want; the waiter carries it back and returns with your food. The messenger. The
middleman. You talk to the waiter. Never the kitchen.

[Tone: Conspiratorial] Behind that closed door is the kitchen — the server. The
other company's computer, where the real work happens. The door is closed: you can't see
the chef, you don't know the recipe, you've no idea how many cooks are back there. And the
genius is — you don't need to. As long as the waiter brings what you ordered, the kitchen
could be rebuilt overnight and you'd never know. That's why companies can completely change
their systems without breaking your app.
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
[Tone: Conversational] But you can't ask the waiter for anything in the universe.
The restaurant hands you a menu — and the menu is the documentation, the official list of
everything you're actually allowed to order. Today's weather. The seven-day forecast. Sign
me up for storm alerts. Each line is something the API can do. Programmers call each line
an "endpoint," but just think "menu item."

[Pacing: Slow] And this is crucial — if it's not on the menu, you cannot order
it. You can't ask a weather service for last night's football scores. Not on its menu. The
menu defines the entire relationship — everything possible, and by leaving things off,
everything that's not. Connecting two tools in an automation is really just reading each
one's menu and picking the items you need.
-->

---
class: paper-deck
layout: center
---

# Your order = the <span class="paper-orange">request</span> · 4 verbs

<div class="flex justify-center mt-3">
  <div class="order-ticket"><div class="h">ORDER TICKET · the request</div><div><span class="k">GET</span> current weather</div><div>for: <b>Lahore</b></div></div>
</div>

<div v-click class="paper-pipe mt-4 gap-2">
  <span class="paper-chip">▢</span><span class="paper-chip">▢</span><span class="paper-chip">▢</span><span class="paper-chip">▢</span>
</div>

<div class="mt-3 grid grid-cols-2 gap-2 text-sm" style="max-width:620px;margin:0 auto">
  <div v-click class="paper-box"><span class="paper-chip hot">GET</span> <b>read</b> — just looking, nothing changes</div>
  <div v-click class="paper-box"><span class="paper-chip hot">POST</span> <b>create</b> — make something new</div>
  <div v-click class="paper-box"><span class="paper-chip hot">PUT</span> <b>update</b> — change what exists</div>
  <div v-click class="paper-box"><span class="paper-chip hot">DELETE</span> <b>remove</b> — take it away</div>
</div>

<div v-click class="mt-4 text-center paper-dim">you "like" a photo — which verb is it really? <ph-heart class="pi paper-orange" /></div>

<div v-click class="mt-2 text-center"><span class="paper-chip hot">POST</span> you <b>created</b> a new "like" · un-like = <span class="paper-chip">DELETE</span></div>

<!--
[Tone: Conversational] So you place your order. You don't gesture at your hunger —
you give the waiter a precise ticket: "Get me the current weather, for Lahore." That ticket
is the request. It says exactly what you want and the details to make it. The waiter — the
API — carries it to the kitchen. Notice how specific it is. The clearer the ticket, the
better it comes back.

[Tone: A little fun] Here's what'll make you feel powerful. There are really only
four things you ever say to a waiter. Four. And every app, every website, every automation
is built from these same four requests in different costumes.

Number one: GET. "Show me — I just want to look." What's on the menu, what's
today's weather, what's in my account. GET is read-only — nothing changes. Most of what
your phone does all day is GET, GET, GET, fetching things to show you.

Number two: POST. "I'd like to place an order — create something new." Sign me up.
Submit this form. Add this customer. After a POST, something exists that didn't a moment
ago. If GET is reading the menu, POST is ordering the dish.

Number three: PUT. "Change my existing order." Make it spicy. Update my address.
The key word is existing — PUT modifies something already there. Not a new account; editing
the one you've got.

Number four: DELETE. You can guess. "Cancel my order, take it away." Remove this
record. Unsubscribe me. And that's the whole menu of verbs — GET read, POST create, PUT
update, DELETE remove. Every app you've ever touched is those four sentences in a trench coat.

[Tone: Quizzing · Pause] Quick gut check. When you "like" a photo, which of the
four is happening? You're not just looking, and not deleting… you're creating a little
record that says "this person liked this." Take a second. Which verb?

It's a POST — you created a new "like." Un-like it? That's a DELETE. See how the
costume changes but the four verbs never do? Once you see them behind ordinary buttons, you
can't un-see it. You're reading the internet now.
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
<div v-click="1" class="mt-2 text-center paper-dim">neat labelled tags — like luggage tags. Every app on earth can read them.</div>

<!--
[Tone: Conversational] Your request goes in. A moment later the waiter comes back —
and what they bring is the response. Two parts. First, the dish itself: the actual
information you asked for — the weather data, the customer record, the confirmation. And
second, a little receipt, which we'll get to. The whole round trip — request to the kitchen,
response to your table — is the most common event on the internet. Billions of times a second.

The response comes back in a tidy, labelled format every app knows how to read.
Don't worry what it's called yet — we have a whole module on it. For now, picture neat
labelled tags. Temperature: thirty-one. Sky: clear. City: Lahore. Each fact a label and a
value, like luggage tags. Your weather app reads "sky: clear" and paints a sunny icon.
Clean, labelled, predictable — that's how the kitchen plates its food.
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
[Pacing: Medium] Most good restaurants don't let strangers walk in and order.
There's a doorman, and to get past him you show a membership card. In API world, that card
is an API key — a long secret string you present with every single order. The doorman
checks it every time and asks three questions: who are you, what are you allowed to order,
and whose bill does this go on?

[Tone: Serious] Which is exactly why you guard that key with your life. Anyone who
gets it can walk in, order anything, in your name, and stick you with the bill. When a tool
asks you to "paste your API key," that's what's happening — you hand it a copy of your
membership card so it can order on your behalf. Treat keys like passwords. Because that's
exactly what they are.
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
  <div v-click class="paper-box"><b class="paper-orange">200</b> &nbsp;here's your dish — all good ✓</div>
  <div v-click class="paper-box"><b class="paper-orange">404</b> &nbsp;that's not on the menu — doesn't exist</div>
  <div v-click class="paper-box"><b class="paper-orange">401</b> &nbsp;members only — your card didn't check out</div>
  <div v-click class="paper-box"><b class="paper-orange">429</b> &nbsp;slow down — too many orders, too fast</div>
  <div v-click class="paper-box"><b class="paper-orange">500</b> &nbsp;the kitchen's on fire — <b>not your fault</b></div>
</div>

<!--
[Tone: Conversational] Remember the little receipt the waiter handed back with your
dish? On it is a number that tells you, at a glance, how the order went. It's the status
code — and you've seen these your whole life without knowing their names. There are dozens;
you only ever need a handful. Here are the five that cover almost everything.

Two hundred. Everything's fine — here's exactly what you ordered. When an
automation runs smoothly and quietly, it's because the waiter keeps coming back with two
hundreds. Two hundred is the sound of success.

Four-oh-four. You've seen this on a broken web page. "That's not on the menu" —
you asked for something that doesn't exist. Wrong address, deleted page, a typo. The kitchen
says, "I have no idea what you're talking about."

Four-oh-one. Members only. Your card was missing, wrong, or expired. In automation
a four-oh-one almost always means your API key is bad or got revoked. Nine times out of ten,
when a connection "suddenly stops working," it's a four-oh-one — go check your key.

Four-twenty-nine. Slow down — you're ordering too fast. Every restaurant limits how
many tickets it takes from one table per minute; APIs call it rate limiting. Remember loops?
This is why a good loop sometimes pauses between items — to stay under the limit.

[Pacing: Slow] And five hundred. The kitchen is on fire. Something broke on THEIR
end, not yours. Beginners blame themselves and shouldn't — your order was fine; their server
melted down. Nothing to fix except maybe try again in a minute. Learn these five and you can
read almost any error any app ever throws at you.
-->

---
class: paper-deck
layout: center
---

# Module 2 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-2 mt-4 text-sm">
  <div class="paper-box"><b>WAITER</b> = the API</div>
  <div class="paper-box"><b>KITCHEN</b> = the server (door closed)</div>
  <div class="paper-box"><b>MENU</b> = the docs / endpoints</div>
  <div class="paper-box"><b>TICKET</b> = the request (GET·POST·PUT·DELETE)</div>
  <div class="paper-box"><b>DISH + RECEIPT</b> = the response</div>
  <div class="paper-box"><b>CARD</b> = your API key · <b>NUMBER</b> = status code</div>
</div>

<div v-click class="mt-6 text-center">
  <div class="paper-say" style="margin:0 auto">"is it ready? … is it ready? … is it ready?" <ph-lock-open class="pi paper-orange" /></div>
  <div class="paper-dim mt-3">you can't predict <b>when</b> a payment clears — so do you just keep asking? Time to unlock module 3.</div>
</div>

<!--
[Pacing: Slow] There's the whole restaurant on one screen — screenshot this too. The
waiter is the API. The kitchen is the server, door closed, doing the real work. The menu is
the docs — what you may order. Your ticket is the request; the four verbs are get, post,
put, delete. The dish and receipt are the response. Your card is the API key — guard it. The
number on the receipt is the status code. That's how every piece of software talks to every
other. But there's a catch — and fixing it is the most satisfying idea in the course.

[Tone: Curious] Every example so far had YOU asking first. You order, you wait,
you get an answer. But what about things you can't predict? You don't know exactly when a
customer pays, or when an order ships. So do you just keep asking the waiter every few
seconds, "is it ready? is it ready?" Exhausting — and expensive. There's got to be a better
way. Remember module three, the one I locked? Time to unlock it.
-->

---
class: paper-deck
layout: center
---

# Module 3 · The Power of <span class="paper-orange">Instant Data</span>

<div class="paper-dim">webhooks <ph-lock-open class="pi paper-orange" /> — from "eventually" to "instantly"</div>

<div v-click class="mt-8 flex justify-center">
  <div class="paper-pipe gap-4">
    <div class="paper-actor"><div class="e"><ph-car /></div><div class="l">back seat</div></div>
    <div class="paper-say">"are we there yet? … are we there yet? … are we there yet?"</div>
  </div>
</div>

<!--
[Tone: A little triumphant] Module three. The power of instant data — webhooks. This
takes your automations from "eventually" to "instantly," and it's built on one beautiful
flip of an idea you already understand. To feel why it matters, let me first show you the
clumsy way everyone does it before they learn this — because the clumsy way is the obvious
way, and that's exactly why it's a trap.

Picture the most annoying sound in the world: a kid in the back seat. "Are we
there yet? Are we there yet? Are we there yet?" Every thirty seconds, the same question. The
answer is almost always "no." And every "no" was a complete waste of breath. That, right
there, is a technique called polling — and it's how a huge number of automations check
whether something happened.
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

<div v-click class="mt-4 text-center paper-dim"><ph-question class="pi paper-orange" /> before the reveal — what's the obvious fix?</div>

<!--
[Pacing: Medium] Here's polling in restaurant terms. Your app walks up to the waiter
every minute: "any new orders? any new orders? any new orders?" It's using a GET request —
remember those — over and over, on a schedule. Most of the time the answer is "nope." Your
app shrugs, waits a minute, asks again. It works — people build whole businesses on it. But
look at what it actually costs.

Cost number one: waste. Check once a minute and that's fourteen hundred and forty
checks a day. On a quiet day, maybe one finds something new. The other fourteen hundred and
thirty-nine? Pure wasted effort — you asked, the kitchen looked, the answer was "no." You're
paying — in compute, in rate limits, sometimes in literal money per request — for thousands
of pointless questions.

[Pacing: Slow] Cost number two is worse: delay. Say you check once a minute and a
sale happens five seconds after your last check. It sits there unnoticed for fifty-five
seconds. Want it faster? Check every ten seconds — now you've multiplied the waste by six.
A miserable trade-off: ask more and waste more, or waste less and find out later. Polling
forces you to choose between fast and cheap. You can't have both.

[Pause] So predict the fix with me. If the problem is you keep asking and the
answer's usually no… what if you didn't have to ask at all? What if the other side simply
told you the moment something happened? Hold that thought — it's the entire idea of a webhook.
-->

---
class: paper-deck
layout: center
---

# Webhook · they <span class="paper-orange">tell you</span>

<div class="flex justify-center mt-5">
  <div class="paper-say" style="background:#F9DFB5;border-color:#E8861B">"stop asking — the moment we arrive, <b>I'll tell you</b>." <ph-bell-ringing class="pi paper-orange" /></div>
</div>

<div v-click class="mt-6 paper-pipe gap-3">
  <div class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l">server</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-actor hot"><div class="e"><ph-device-mobile /></div><div class="l">your app</div></div>
  <div class="paper-chip hot">the arrow flips → "reverse API"</div>
</div>

<div v-click class="mt-4 text-center">one time, you hand over an address → <span class="paper-chip pale">your webhook URL</span> "send new sales right here"</div>

<div v-click class="mt-4 text-center">event fires → <span class="paper-chip pale">who · what · how much</span> pushed to your door in <b>~1 second</b></div>

<!--
[Tone: Warm reveal] Now imagine the parent turns around: "Stop asking. I promise —
the moment we arrive, I will tell you." And the kid goes quiet. No more questions, no wasted
breath. Just calm, until the one moment that matters: "We're here!" That single promise —
"don't call me, I'll call you" — is a webhook. Instead of your app constantly asking, the
other system promises to reach out the instant something happens.

[Pacing: Slow] Here's why people call a webhook a "reverse API." In module two, YOU
always started the conversation — you asked, the server answered, the arrow pointed from you
to them. A webhook flips that arrow completely. Now the server starts the conversation. It
reaches out and knocks on your app's door, unprompted, the instant the event happens. Same
restaurant, same waiter — but now the kitchen comes to find YOU.

But for the kitchen to find you, it needs to know where you are. So one time — just
once, at the start — you hand over your table number. In webhook terms, you give the system a
special address, a URL, and say "whenever a new sale happens, send the details right here."
Set it up once, and you never ask again.

[Tone: Energized] And it gets better — the webhook doesn't just say "something
happened." It brings the details with it. The moment the sale clears, the server pushes a
package to your address: who bought, what, how much — those neat labelled tags from module
two, delivered to your door about a second after it happened. No asking. No waiting. No waste.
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
[Pacing: Slow] Head to head. Polling: YOU do the asking, constantly, and most of the
time there's nothing there — slow and wasteful. Webhooks: THEY do the telling, only when
something actually happens — instant, with zero waste. Every check carries real news, because
checks only happen when there's news to carry. When you can use a webhook, you almost always
should. Faster, cheaper, cleaner in every way.

[Tone: Honest] So why does polling still exist? One reason: not every system offers
webhooks. Some older or simpler tools have no way to call you — no doorbell to ring. Then
you've no choice but to keep politely asking. The rule is easy: if a webhook is available,
take it. If not, fall back to polling — and check no more often than you genuinely need.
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

<!--
[Tone: Grounding] You live inside webhooks every day without realizing. That instant
"you got paid" buzz, before the email even lands? Webhook. Someone fills out a contact form
and your team's chat pings two seconds later? Webhook. "Your package has shipped" the second
the label prints? Webhook. Anytime something feels suspiciously instant — like the internet
just knew — there's almost always a webhook quietly doing the telling.

[Pacing: Slow] Now watch three modules click together. Remember triggers from
module one — the "when" that wakes a workflow up? A webhook is the purest trigger there is.
"WHEN the server pings my address… start the workflow." The incoming webhook is the finger
that tips the first domino. So the full picture: a webhook fires the instant something
happens, carries the data with it, becomes your trigger, and your chain of actions runs — all
within a second, with nobody asking "are we there yet." That's a real-time automation.
-->

---
class: paper-deck
layout: center
---

# Module 3 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-3 mt-6 text-sm">
  <div class="paper-box"><b>POLLING</b> = you ask, over &amp; over <span class="paper-dim">("are we there yet?")</span></div>
  <div class="paper-box active"><b>WEBHOOK</b> = they tell you, instantly <span class="paper-dim">("we're here!")</span></div>
  <div class="paper-box">a webhook is an <b>API in reverse</b></div>
  <div class="paper-box">…and your <b>best trigger</b></div>
</div>

<div class="mt-8 text-center paper-dim">the data has arrived at your door, instantly — now the last question: <b>where does it all go?</b></div>

<!--
[Pacing: Slow] Screenshot the showdown. Polling is the kid in the back seat — you
asking, over and over, wasting most of the breath. A webhook is the promise "I'll tell you
the second we're there" — the other system reaching out the instant it happens, data in hand.
It's an API in reverse, and it's the best trigger you'll ever wire up. Now — the data has
arrived at your door, instantly. There's just one question left, and it's the one that makes
automations actually useful: now that the data's here… where does it all go?
-->

---
class: paper-deck
layout: center
---

# Module 4 · Controlling the <span class="paper-orange">Flow</span>

<div class="paper-dim">data routing — send it · split it · filter it · reshape it</div>

<div v-click class="mt-8 flex justify-center">
  <div class="order-ticket"><div class="h">NEW SIGNUP · the traveller</div><div><span class="k">name</span> Maria</div><div><span class="k">email</span> maria@…</div><div><span class="k">plan</span> Pro</div><div><span class="k">country</span> Spain</div></div>
</div>

<!--
[Tone: Confident] Module four. Controlling the flow — data routing. Everything so far
was about getting data to move. This final module is about steering it. Raw data showing up
at your door is like groceries dumped on the kitchen floor — useful, but only once you sort
it, put each thing where it belongs, and throw out what you don't need. By the end you'll
know the four things you can do to any piece of data: send it, split it, filter it, reshape it.

Let's follow one real piece of data the whole way. Someone named Maria just signed
up — that webhook from module three fired, and here's the package it delivered: her name, her
email, the plan she chose, her country. This little bundle of labelled facts is our traveller.
Watch where it needs to go — one signup almost never has just one destination.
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

<!--
[Pacing: Medium] Here's the first and most important move: splitting. When Maria
signs up you don't want just one thing to happen — you want several. Save her details to the
database, AND send her a warm welcome email. So the workflow takes her data and splits it —
makes copies, sends one down each path at the same time. This differs from the decision tree
in module one. A decision picks ONE road. A split takes ALL the roads. Both things happen, in
parallel.

[Pacing: Slow] Nail this distinction, because mixing it up is the most common
beginner mistake. A branch — the if-then — is an either/or. Big order OR small; data goes one
way and the other road stays empty. A split is an AND. Save it AND email her; data goes down
both. One word to remember: branch is "or," split is "and." When you catch yourself saying "I
want to do this AND that," you need a split.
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
[Pacing: Medium] Next move: filtering. Sometimes you only want certain data to
continue. Picture a bouncer at a club with a guest list. Everyone walks up; the bouncer checks
each against a rule and only lets the right ones through. A filter is exactly that — a bouncer
for your data. And it's built from the same yes-or-no conditions we learned in module one. The
filter asks its question, and only data that answers "yes" gets to pass.

Let's filter Maria's path. Say you only send this VIP welcome to people on the Pro
plan. Drop a bouncer on the path: "only continue if plan equals Pro." Maria's on Pro — she
sails through. A free-plan signup on the same path? The bouncer stops them; their journey ends
there. Filtering makes sure each action only runs for the data it's actually meant for. It's
the great trimmer of unnecessary work.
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

<!--
[Pacing: Medium] Third move: transformation. Often the data you receive isn't quite
the shape the next step needs, so you reshape it on the way through. Maybe take her first name
and country and combine them into a friendly greeting — "Hola, Maria" for Spain. Maybe split
"Maria Garcia" into first and last name. Maybe take a price, ninety-nine, and add a dollar
sign and two decimals so it reads nicely. Transformation is just reshaping data so the next
station can use it — like prepping an ingredient before it hits the pan.

Transformations come in a few everyday shapes. Split one field into several.
Combine several into one. Or reformat a single value — uppercase, add a currency symbol,
round a number, tidy a date. None of it complicated. Just making the data presentable for
whoever's next in line — the data changing clothes to suit the room it's about to walk into.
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

<div v-click="3" class="mt-3 text-center"><ph-warning class="pi" style="color:#b03a2e" /> wrong bucket → "Hello, <b style="color:#b03a2e">maria@email.com</b>!" — 90% of bugs are a mis-mapped bucket</div>

<!--
[Pacing: Slow] Now the idea that quietly powers every automation you'll ever build —
and I'll teach it with zero code, just buckets. When two systems talk, each labels its info
its own way. The signup form calls it "full underscore name." The email tool calls the same
thing "FirstName." Same meaning, different labels. So before Maria's data can move across,
somebody has to match the labels. That matching is the single most common task in all of
automation.

So we draw connections — pour from one bucket into the right bucket on the other
side. "full name" pours into "FirstName." "email address" into "Email." "plan type" into
"Tier." That's what people mean by "mapping the data," or "JSON mapping." You're not writing
code — you're standing between two systems drawing lines that say "this label here is the same
as that label there." Connect the buckets, and the data flows.

[Tone: Demystifying] And that word that scares everyone — JSON? Look how harmless it
is. JSON is just data stored as labels and values. A label, and what's inside. "FirstName,"
Maria. "Tier," Pro. Buckets with names. When people show you JSON as a wall of brackets and
quotes, that's only the formatting — the writing style. Underneath it's always just labelled
buckets. See buckets instead of brackets and JSON stops being scary forever.

And here's where most real bugs come from — not anything complicated, just a bucket
poured into the wrong bucket. Connect the email to the "first name" slot by mistake and your
welcome email cheerfully says "Hello, maria-at-email-dot-com!" The machine did exactly what you
told it. It always does. Ninety percent of fixing a broken automation is checking your mapping.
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

<div v-click class="mt-6 text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-box" style="border-color:#b03a2e"><ph-x-circle class="pi" style="color:#b03a2e" /> email tool down</div>
    <div class="paper-arrow hot"></div>
    <div class="paper-box active"><ph-lifebuoy class="pi paper-orange" /> error path → notify a human</div>
  </div>
  <div class="paper-dim mt-3">every step has a happy path <b>and</b> an unhappy one — design both</div>
</div>

<!--
[Tone: Conversational] One more move to round out your toolkit: merging. We split
Maria's data down two paths. Sometimes, once each finishes, you want to bring them back
together — wait until both the database save AND the email send are done, then do a final
step, like posting "new Pro customer onboarded" to your team chat. Merging is the opposite of
splitting: instead of one becoming many, many become one again. Split for parallel work; merge
to regroup before the finale.

[Pacing: Slow] And here's what separates a hobbyist automation from a professional
one: planning for when something goes wrong. What if the email tool is down? What if Maria's
data arrives with no email at all? A beginner's workflow silently dies and nobody finds out
for a week. A pro adds an error path — a route that catches the failure and does something
sensible: log it, retry it, or ping a human. Every step has a happy path and an unhappy path.
Design both. Your future self will thank you.
-->

---
class: paper-deck
layout: center
---

# Module 4 · cheat sheet <span class="paper-dim text-base">— pause &amp; screenshot</span>

<div class="grid grid-cols-2 gap-2 mt-5 text-sm">
  <div class="paper-box"><b>SPLIT</b> = do all roads (AND)</div>
  <div class="paper-box"><b>BRANCH</b> = pick one road (OR)</div>
  <div class="paper-box"><b>FILTER</b> = the bouncer</div>
  <div class="paper-box"><b>TRANSFORM</b> = reshape for the next step</div>
  <div class="paper-box"><b>MAP</b> = connect the buckets (that's all JSON is)</div>
  <div class="paper-box"><b>MERGE</b> = regroup · <b>ERROR PATH</b> = catch the fall</div>
</div>

<!--
[Pacing: Slow] Screenshot the routing cheat sheet. To steer any data: split it to do
several things at once — that's "and." Branch it to choose between roads — that's "or." Filter
it with a bouncer so only the right data continues. Transform it to reshape for the next step.
Map it by connecting the labelled buckets between two systems — that's all JSON really is.
Merge the paths back when you need to regroup. And always design an error path for when things
go sideways. Master those, and there's no data flow you can't control.
-->

---
class: paper-deck
layout: center
---

# The whole machine, running once

<div class="paper-pipe mt-6 gap-1 text-xs" style="flex-wrap:wrap">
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

<div v-click class="mt-8 text-center">
  <div class="paper-pill" style="border-radius:14px">you don't learn a tool — you learn to <b>see the flow</b></div>
</div>

<!--
[Tone: Triumphant] Let's stand back and watch everything run as one machine. Maria
signs up. A webhook — module three — fires instantly and becomes our trigger, the first domino
from module one. A filter — module four — checks she's a real, complete signup. Her data
splits down two paths. On one, we transform and map it into labelled buckets and save it to the
database — that's the API logic from module two doing the talking. On the other, we send her
welcome email. Both paths finish, we merge them, and post a note to the team. Trigger, logic,
API, webhook, routing — four modules, one seamless flow. A complete, real, professional
automation — and you understand every single piece of it.

[Tone: Reflective] Here's what I most want you to take away. We never opened a tool.
We never clicked a button. Yet you could now sit in front of any automation platform on earth
and understand what its screens ask, because they all ask about these same five things: what's
the trigger, what are the actions, what's the logic, how do the systems talk, where does the
data go. The tool is just a costume. You've learned the body underneath — and that knowledge
doesn't expire when the software updates.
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
[Tone: Warm, to camera] So now it's your turn — and I genuinely want to know. See that
question on the screen? Drop a comment and tell me the very first task you'd automate now that
you can see the flow. The boring email you send every Monday? The spreadsheet you update by
hand? Describe it as a trigger and a few actions — and watch how easy it suddenly is to
picture. I read every single comment. If this made automation click for you, the next video
builds a complete workflow from one of your suggestions, start to finish. Like, subscribe — and
I'll see you there.
-->
