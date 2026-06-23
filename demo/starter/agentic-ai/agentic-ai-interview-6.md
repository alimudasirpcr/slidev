---
theme: default
title: "Agentic AI Interview Questions · Part 6 — Frameworks & Orchestration"
info: |
  ## Agentic AI Interview Questions · Part 6 — Frameworks & Orchestration
  Agentic AI Explained series — interview special (6 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 6 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 6<br><span class="sl-rose">Frameworks & Orchestration</span></h1>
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

<!-- Part six: frameworks and orchestration — the plumbing that turns a model into a running agent. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is an <span class="sl-yellow">agent framework</span> for?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What is an agent framework for? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>The scaffolding so you build agents, not plumbing</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHAT IT GIVES YOU</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the <b>plumbing</b> — the loop, tool calling, memory, state, and orchestration — so you focus on the agent's behavior, not reinventing the wheel.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE VALUE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">you skip weeks of boilerplate and get a tested execution model plus an ecosystem of integrations.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">the framework handles the loop · you handle the agent</span>
</div>

<!-- The answer. A framework gives you the plumbing — the loop, tool calling, memory, state, and orchestration — so you focus on the agent's behavior instead of reinventing the wheel. You skip weeks of boilerplate and get a tested execution model plus an ecosystem of integrations. The framework handles the loop; you handle the agent. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What's the difference between <span class="sl-yellow">LangChain</span>, <span class="sl-yellow">LangGraph</span>, and <span class="sl-yellow">LlamaIndex</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What's the difference between LangChain, LangGraph, and LlamaIndex? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>LangChain general · LangGraph graphs · LlamaIndex retrieval</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">LANGCHAIN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>chains + tools + generic agent abstractions</b> — broad and high-level; great for quick composition.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">LANGGRAPH</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>graph-based stateful orchestration</b> — explicit nodes and edges, typed shared state, cycles, and human-in-the-loop. Best for multi-agent and complex flows.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">LLAMAINDEX</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>RAG-first and data-centric</b> — retrieval, indexing, and query engines are the core; agents are built on top.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">LangChain = chains · LangGraph = graphs + state · LlamaIndex = retrieval</span>
</div>

<!-- The answer. LangChain is chains plus tools plus generic agent abstractions — broad and high-level, great for quick composition. LangGraph is graph-based stateful orchestration — explicit nodes and edges, typed shared state, cycles, and human-in-the-loop; best for multi-agent and complex flows. LlamaIndex is RAG-first and data-centric — retrieval, indexing, and query engines are the core, with agents built on top. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">LangGraph</span>'s graph-and-state model?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. What is LangGraph's graph-and-state model? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Nodes do work · edges route · state flows</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE MODEL</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>agents/actions are nodes</b>, <b>transitions are edges</b>, a <b>typed shared State object</b> flows along edges. Supports <b>cycles</b> (loops), conditional routing, and <b>checkpoints</b> for persistence and resume.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT HELPS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the graph makes control flow <b>explicit and inspectable</b> — you can see, replay, and debug the exact path.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a state machine for agents — visible, resumable, debuggable</span>
</div>

<!-- The answer. Agents and actions are nodes, transitions are edges, and a typed shared State object flows along edges. It supports cycles for loops, conditional routing, and checkpoints for persistence and resume. The graph makes control flow explicit and inspectable — you can see, replay, and debug the exact path. It's a state machine for agents — visible, resumable, debuggable. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Those were the warm-ups. If you call yourself an agentic AI engineer, you should answer the last two — question five is the build-vs-buy judgement. Difficulty's jumping now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you add <span class="sl-yellow">human-in-the-loop</span> to an agent?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. How do you add human-in-the-loop to an agent? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Pause · ask · resume</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERN</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>interrupt before risky actions</b>, surface a preview, wait for approval, then <b>resume</b>. In LangGraph: an interrupt node plus resume, or a confirmation tool that blocks until a human responds.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHEN TO USE IT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">high-stakes tool calls — <b>send email, make a payment, delete data, run irreversible SQL</b>. Anything you can't undo.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">interrupt the risky step · get a human yes · then continue</span>
</div>

<!-- The answer. The pattern: interrupt before risky actions, surface a preview, wait for approval, then resume. In LangGraph that's an interrupt node plus resume, or a confirmation tool that blocks until a human responds. Use it for high-stakes tool calls — send email, make a payment, delete data, run irreversible SQL. Anything you can't undo. Interrupt the risky step, get a human yes, then continue. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">When would you build <span class="sl-yellow">custom</span> vs use a <span class="sl-yellow">framework</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. When would you build custom versus use a framework? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Framework for speed of building · custom for speed of running</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">USE A FRAMEWORK</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">when you need standard loops, state, and orchestration and want the ecosystem — move fast, less bespoke bugs.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">BUILD CUSTOM</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">when you need tight control over <b>latency, cost, determinism</b>, or an unusual execution model — frameworks add abstraction overhead and lock-in.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE COMMON PATH</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>start with a framework</b>, then <b>extract hot paths to custom</b> code once you know where the time and money go.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">framework to learn what you need · custom once you know the bill</span>
</div>

<!-- The expert answer. Use a framework when you need standard loops, state, and orchestration and want the ecosystem — you move fast with fewer bespoke bugs. Build custom when you need tight control over latency, cost, determinism, or an unusual execution model — frameworks add abstraction overhead and lock-in. The common path: start with a framework, then extract hot paths to custom code once you know where the time and money go. Framework for speed of building; custom for speed of running. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 6 score — and which framework you'd never go back from.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 7 — Guardrails, Safety & Evaluation</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 6 score, and which framework you'd never go back from. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 7 — Guardrails, Safety and Evaluation. -->