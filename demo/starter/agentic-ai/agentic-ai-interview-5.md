---
theme: default
title: "Agentic AI Interview Questions · Part 5 — Multi-Agent Systems"
info: |
  ## Agentic AI Interview Questions · Part 5 — Multi-Agent Systems
  Agentic AI Explained series — interview special (5 of 10).
  Five most-asked agentic AI interview questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
class: slate-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Caveat'
---

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 5 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 5<br><span class="sl-rose">Multi-Agent Systems</span></h1>
<div class="sl-dim mt-2" style="font-size:1.12rem">the 5 most-asked agentic AI questions — easy → expert. can you answer all five?</div>
</div>

<div class="mt-5 flex justify-center">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:150px;height:180px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.4" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
</div>

<div class="mt-6 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip warm">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">4 · hard</span>
  <span class="el-chip" style="border-color:rgba(179,84,63,.72);color:#B3543F">5 · very hard</span>
</div>

<!-- Part five: multi-agent systems — when one agent isn't enough. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is a <span class="sl-yellow">multi-agent system</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What is a multi-agent system? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>A team of specialists, not one generalist</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE IDEA</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>multiple agents</b>, each with a role, working together on a goal — collaborating, dividing labor, or debating.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE CONTRAST</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">instead of one giant agent that does everything, you split the work across <b>focused specialists</b>.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">one generalist → many specialists</span>
</div>

<!-- The answer. A multi-agent system is multiple agents, each with a role, working together on a goal — collaborating, dividing labor, or debating. Instead of one giant agent that does everything, you split the work across focused specialists. One generalist becomes many specialists. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">Why use <span class="sl-yellow">multiple agents</span> instead of one big one?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. Why use multiple agents instead of one big one? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Split the work, not the brain</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE BENEFITS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>separation of concerns</b>, specialization, smaller focused contexts, <b>parallelism</b>, better tool isolation, and modularity.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE COST</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">more moving parts, harder orchestration, and new failure modes — coordination overhead.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">specialize the agents · shrink their contexts · parallelize the work</span>
</div>

<!-- The answer. The benefits: separation of concerns, specialization, smaller focused contexts, parallelism, better tool isolation, and modularity. The cost: more moving parts, harder orchestration, and new failure modes — coordination overhead. Specialize the agents, shrink their contexts, parallelize the work. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">Name the common <span class="sl-yellow">multi-agent patterns</span>.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. Name the common multi-agent patterns. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Supervisor · pipeline · debate</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERNS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>supervisor/orchestrator</b> routes sub-tasks to workers · <b>hierarchical</b> (manager → workers) · <b>sequential pipeline</b> (A→B→C) · <b>debate/critic</b> (agents critique each other) · <b>network/handoff</b>.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">PICK BY SHAPE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">supervisor for centralized control, pipeline for fixed stages, debate for quality through adversarial review.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">route · chain · or argue — by the shape of the task</span>
</div>

<!-- The answer. Supervisor or orchestrator routes sub-tasks to workers. Hierarchical — a manager over workers. Sequential pipeline — A to B to C. Debate or critic — agents critique each other. And network or handoff. Pick by shape: supervisor for centralized control, pipeline for fixed stages, debate for quality through adversarial review. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. The first three were the easy half. If you call yourself an agentic AI engineer, you should answer the last two — and question five is the hardest debugging question in the pack. Difficulty's rising now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do agents <span class="sl-yellow">communicate</span> and hand off state?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. How do agents communicate and hand off state? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Shared state or explicit handoff — never implicit</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE MECHANISMS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>shared state / blackboard</b> all agents read and write, <b>message passing</b>, and <b>explicit handoffs</b> — one agent passes the task plus its context to the next.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">STRUCTURED STATE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">pass a <b>typed state object</b> (e.g. LangGraph state) along edges — not free-form chat transcripts.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE RULE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">define <b>clear contracts</b> between agents. Implicit coupling is how multi-agent systems silently break.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">shared state or explicit handoff · never implicit coupling</span>
</div>

<!-- The answer. The mechanisms: shared state or a blackboard all agents read and write, message passing, and explicit handoffs — one agent passes the task plus its context to the next. Pass a typed state object, like LangGraph state, along edges — not free-form chat transcripts. The rule: define clear contracts between agents. Implicit coupling is how multi-agent systems silently break. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you <span class="sl-yellow">debug</span> a failing multi-agent system?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. How do you debug a failing multi-agent system? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Isolate · trace · cap · evaluate the system</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">FAILURE MODES</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>cascading errors</b> (one bad output poisons downstream), infinite loops between agents, talking past each other, duplicated work, context explosion from full transcripts, and non-determinism across runs.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE DEBUG METHOD</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>trace each agent's I/O</b>, unit-test agents in <b>isolation</b>, cap rounds, add an explicit 'stop' agent, and <b>evaluate the whole system</b> — not just the parts.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE SHIFT</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">agent-level tests pass but the system still fails. You must <b>eval the composition</b>, not the components.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">unit-test the agents · system-test the team</span>
</div>

<!-- The expert answer. Failure modes: cascading errors — one bad output poisons downstream — infinite loops between agents, talking past each other, duplicated work, context explosion from full transcripts, and non-determinism across runs. The debug method: trace each agent's input and output, unit-test agents in isolation, cap rounds, add an explicit stop agent, and evaluate the whole system, not just the parts. The shift: agent-level tests pass but the system still fails. You must eval the composition, not the components. Unit-test the agents; system-test the team. -->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8 mt-2">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:110px;height:132px">
<g fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M70 86 Q44 74 56 52 Q40 48 54 30 Q70 36 66 44 Q66 20 88 28 Q90 8 110 20 Q124 4 138 20 Q160 10 160 34 Q182 26 174 48 Q192 50 176 70 Q190 78 172 92"/>
<ellipse cx="116" cy="98" rx="46" ry="44"/>
<path d="M70 98 q-11 2 -7 15 q3 9 11 4"/>
<path d="M162 98 q11 2 7 15 q-3 9 -11 4"/>
<circle cx="98" cy="96" r="15"/>
<circle cx="136" cy="96" r="15"/>
<path d="M113 96 q5 -3 10 0"/>
<path d="M83 92 l-13 -5"/>
<path d="M151 92 l13 -5"/>
<path d="M84 76 q14 -6 26 -1"/>
<path d="M124 75 q13 -4 24 2"/>
<path d="M116 102 q-5 13 -9 18 q6 4 11 1"/>
<path d="M92 126 q12 -7 24 -2 q12 -5 24 2 q-9 13 -24 9 q-15 4 -24 -9 Z" fill="#F2EFE4"/>
<path d="M82 140 Q68 166 60 198 L172 198 Q164 166 150 140"/>
<path d="M110 142 l6 15 l6 -15"/>
<path d="M158 162 Q186 158 200 142"/>
</g>
<circle cx="98" cy="96" r="3" fill="#F5D27A"/>
<circle cx="136" cy="96" r="3" fill="#F5D27A"/>
<line x1="200" y1="142" x2="238" y2="38" stroke="#F5D27A" stroke-width="3.4" stroke-linecap="round"/>
<circle cx="238" cy="38" r="3.6" fill="#F5D27A"/>
</svg>
<div class="text-left">
<h1 style="font-size:2.4rem">How many did you get?</h1>
<div class="sl-dim mt-2" style="font-size:1.1rem">1–2 = solid start · 3 = good · 4 = strong · <span class="sl-yellow">5 = hire this person</span></div>
</div>
</div>

<div class="el-challenge mt-5" style="max-width:1040px;margin-left:auto;margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 5 score — and the multi-agent bug that took you longest to find.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 6 — Frameworks & Orchestration</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 5 score, and the multi-agent bug that took you longest to find. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 6 — Frameworks and Orchestration. -->