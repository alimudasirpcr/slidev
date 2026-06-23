---
theme: default
title: "Agentic AI Interview Questions · Part 8 — Production & Reliability"
info: |
  ## Agentic AI Interview Questions · Part 8 — Production & Reliability
  Agentic AI Explained series — interview special (8 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 8 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 8<br><span class="sl-rose">Production & Reliability</span></h1>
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

<!-- Part eight: production and reliability — taking an agent from demo to dependable. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">Why are agents <span class="sl-yellow">hard</span> to put in production?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. Why are agents hard to put in production? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>A model returns one answer · an agent runs a program</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE REASONS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>non-determinism</b>, long-running loops, tool failures, cost and latency variance, state management, safety, and hard debugging and evaluation.</div>
  </div>
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE SHIFT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a model is a <b>function</b>. An agent is a <b>running program</b> with state, side effects, and a trajectory.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a model is a call · an agent is a whole running program</span>
</div>

<!-- The answer. The reasons: non-determinism, long-running loops, tool failures, cost and latency variance, state management, safety, and hard debugging and evaluation. The shift: a model is a function; an agent is a running program with state, side effects, and a trajectory. A model is a call; an agent is a whole running program. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">observability / tracing</span> for agents?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What is observability and tracing for agents? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>The kitchen ledger — trace every step</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHAT YOU LOG</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">every step: the input, the <b>LLM call + prompt</b>, the <b>tool call + args + result</b>, the output, latency, and cost — a full <b>trajectory you can replay</b>.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TOOLS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">LangSmith, Langfuse, or OpenTelemetry — turn each run into an inspectable, replayable trace.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">if you can't replay the run · you can't debug the agent</span>
</div>

<!-- The answer. You log every step: the input, the LLM call and prompt, the tool call with arguments and result, the output, latency, and cost — a full trajectory you can replay. The tools: LangSmith, Langfuse, or OpenTelemetry, which turn each run into an inspectable, replayable trace. If you can't replay the run, you can't debug the agent. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you handle <span class="sl-yellow">tool failures</span> and retries?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. How do you handle tool failures and retries? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Don't swallow errors — teach the agent from them</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERN</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>catch the tool error</b>, feed the error message <b>back to the agent</b> so it can self-correct, retry with backoff for transient errors, and fall back to an alternate tool.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE RULE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">never <b>swallow</b> an error silently. Either the agent learns from it or you fail loudly with a clear message.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">catch · feed back · retry · fall back — never swallow</span>
</div>

<!-- The answer. The pattern: catch the tool error, feed the error message back to the agent so it can self-correct, retry with backoff for transient errors, and fall back to an alternate tool. The rule: never swallow an error silently. Either the agent learns from it or you fail loudly with a clear message. Catch, feed back, retry, fall back — never swallow. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Those were the warm-ups. If you call yourself an agentic AI engineer, you should answer the last two — and question five is the full production-readiness answer. Difficulty's jumping now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you control <span class="sl-yellow">cost and latency</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. How do you control cost and latency? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Right-size the model · cache · cap · parallelize</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE LEVERS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>smaller models</b> for easy steps and routing, <b>cache</b> tool results and embeddings, <b>limit iterations</b>, <b>parallelize</b> independent calls, and <b>summarize</b> context.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">TIERED MODELS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">a <b>cheap planner</b> + a <b>strong executor</b> — route easy work down, hard work up. Guardrails that <b>stop early</b> save the most.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE BIGGEST WIN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">most cost is <b>wasted loops</b>. The iteration cap is a cost control, not just a safety one.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">small models for the easy · cache the repeatable · cap the rest</span>
</div>

<!-- The answer. The levers: smaller models for easy steps and routing, cache tool results and embeddings, limit iterations, parallelize independent calls, and summarize context. Use tiered models — a cheap planner plus a strong executor — routing easy work down and hard work up; guardrails that stop early save the most. The biggest win: most cost is wasted loops. The iteration cap is a cost control, not just a safety one. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you make an agent <span class="sl-yellow">reliable</span> enough for production?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. How do you make an agent reliable enough for production? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Constrain the degrees of freedom · then test the rest</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">CONSTRAIN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>structured / JSON outputs</b>, fixed seeds where useful, minimize free-form branching, <b>deterministic tools</b>, and <b>checkpoints</b> for replay.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">HARDEN</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>retries with backoff</b>, explicit fallback paths, and thorough <b>evals + regression suites</b> run on every change.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE PRINCIPLE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">you can't make a model deterministic. You <b>constrain the parts you can</b> and <b>test the parts you can't</b> — then canary and monitor.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">constrain the degrees of freedom · then test the rest</span>
</div>

<!-- The expert answer. Constrain: structured or JSON outputs, fixed seeds where useful, minimize free-form branching, deterministic tools, and checkpoints for replay. Harden: retries with backoff, explicit fallback paths, and thorough evals plus regression suites run on every change. The principle: you can't make a model deterministic. You constrain the parts you can and test the parts you can't — then canary and monitor. Constrain the degrees of freedom; then test the rest. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 8 score — and the production agent bug that kept you up.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 9 — RAG & Knowledge</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 8 score, and the production agent bug that kept you up. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 9 — RAG and Knowledge. -->