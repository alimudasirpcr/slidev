---
theme: default
title: "Agentic AI Interview Questions · Part 1 — The Essentials"
info: |
  ## Agentic AI Interview Questions · Part 1 — The Essentials
  Agentic AI Explained series — interview special (1 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 1 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 1<br><span class="sl-rose">The Essentials</span></h1>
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

<!-- Welcome to part one of the Agentic AI interview pack: the essentials. Five of the most-asked agentic AI questions, climbing from very easy to genuinely hard. One slide is the question, the next is the answer — so when you see a question, pause and answer out loud before I reveal it. The first three are warm-ups; the last two are where juniors and pros split. Let's see how far you get. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What's the difference between an <span class="sl-yellow">agent</span> and a <span class="sl-yellow">chatbot</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy — the single most common agentic AI question. What's the difference between an agent and a chatbot? Pause and answer out loud before I reveal it. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Agent acts · chatbot only talks</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">A CHATBOT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a <b>model + a prompt</b> — it only <b>generates text</b>. It can describe a margherita pizza beautifully and never make one.</div>
  </div>
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">AN AGENT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a model + <b>tools, memory, a loop, and guardrails</b> — it can <b>act</b>, observe results, and keep going until the goal is met.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">chatbot = talk · agent = act</span>
</div>

<!-- The answer. A chatbot is a model plus a prompt — it only generates text; it can describe a margherita pizza beautifully and never make one. An agent is that same model plus tools, memory, a loop, and guardrails — it can act, observe results, and keep going until the goal is met. The one-liner: a chatbot talks, an agent acts. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is the <span class="sl-yellow">agentic loop</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What is the agentic loop? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Observe → decide → act → repeat</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE LOOP</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">each step: <b>observe</b> the state → the model <b>reasons & decides</b> → it <b>acts</b> (calls a tool) → the result becomes the next observation.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT MATTERS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the loop is what makes it an <b>agent</b>, not a single reply — it persists across steps and reacts to what actually happened.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">sense · reason · act · repeat — until done</span>
</div>

<!-- The answer. Each step is the same shape: observe the current state, the model reasons and decides what to do, it acts by calling a tool, and the tool's result becomes the next observation — then it repeats. That loop is what makes it an agent, not a single reply: it persists across steps and reacts to what actually happened. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">Name the <span class="sl-yellow">core components</span> of an agentic architecture.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. Name the core components of an agentic architecture. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Brain · hands · pantry · ticket · expeditor · health code</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE SIX PARTS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>brain</b> (the model) · <b>tools</b> (callable functions) · <b>memory</b> (short + long term) · <b>planning</b> (decompose the goal) · <b>orchestration</b> (coordinate) · <b>guardrails</b> (safety limits).</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERN</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a model alone is a recipe — it can't act. The <b>whole architecture</b> is what cooks: each part does one job, assembled into a working system.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a model alone can't act — the architecture is what cooks</span>
</div>

<!-- The answer. Six parts: the brain, the model; tools, callable functions, the agent's hands; memory, short and long term; planning, decomposing the goal; orchestration, coordinating the parts; and guardrails, the safety limits. The pattern that shows you really get it: a model alone is a recipe — it can't act. The whole architecture is what cooks. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Quick checkpoint. If you answered the first three, nice — but those were the easy half. If you call yourself an agentic AI engineer, you should answer the last two. This is exactly where juniors and pros split. Difficulty's about to jump — question four is hard, question five is genuinely tough. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">What's the difference between an <span class="sl-yellow">LLM call</span> and an <span class="sl-yellow">agent step</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. What's the difference between an LLM call and an agent step? This is where interviews filter. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>A call generates · a step acts and remembers</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">AN LLM CALL</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">one inference: <b>prompt in, text out, stateless</b>. Nothing is remembered, nothing is done — it just predicts tokens.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">AN AGENT STEP</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">the LLM call <b>plus</b> tool execution, the observation fed back into context, a memory/state update, and loop control — it <b>acts and remembers</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE TAKEAWAY</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">a call is a function; a step is a function <b>inside a running program</b> that carries state, calls tools, and decides what's next.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a call predicts text · a step acts, observes, and remembers</span>
</div>

<!-- The answer. An LLM call is one inference — prompt in, text out, stateless. Nothing is remembered, nothing is done. An agent step is that call plus tool execution, the observation fed back into context, a memory or state update, and loop control — it acts and remembers. The takeaway: a call is a function; a step is a function inside a running program that carries state, calls tools, and decides what's next. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">When does adding <span class="sl-yellow">agentic</span> actually help — and when is it overkill?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard — the expert question. When does adding agentic actually help, and when is it overkill? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Reach for an agent when one prompt can't do it</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">HELPFUL WHEN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">multi-step tasks, needing <b>tools or external state</b>, dynamic branching, long-horizon goals a single prompt can't cover.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">OVERKILL WHEN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">a <b>single-shot answer</b> suffices — agents add latency, cost, failure modes, non-determinism, and far harder evaluation.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE JUDGEMENT</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">don't wrap a model in a loop just to call it 'agentic'. The loop earns its keep <b>only</b> when the task genuinely needs tools, memory, or branching.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">agentic = cost + risk — pay it only when one prompt isn't enough</span>
</div>

<!-- The expert answer. An agent earns its keep when the task is multi-step, needs tools or external state, branches dynamically, or spans a long horizon a single prompt can't cover. It's overkill when a single-shot answer suffices — because agents add latency, cost, failure modes, non-determinism, and far harder evaluation. The judgement: don't wrap a model in a loop just to call it agentic. Pay the cost only when one prompt genuinely isn't enough. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 1 score — and the one question you want explained in full.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 2 — Tools & Function Calling</div>

<!-- So — how many did you get? One or two is a solid start, three is good, four is strong, and if you nailed all five — hire this person. Drop your Part 1 score in the comments, and tell me which question you'd like explained in full. Every one of these has a full episode in the Agentic AI Explained series. Subscribe to the channel. Next up is Part 2 — Tools and Function Calling. -->