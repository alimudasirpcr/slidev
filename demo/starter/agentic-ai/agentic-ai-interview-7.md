---
theme: default
title: "Agentic AI Interview Questions · Part 7 — Guardrails, Safety & Evaluation"
info: |
  ## Agentic AI Interview Questions · Part 7 — Guardrails, Safety & Evaluation
  Agentic AI Explained series — interview special (7 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 7 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 7<br><span class="sl-rose">Guardrails, Safety & Evaluation</span></h1>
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

<!-- Part seven: guardrails, safety, and evaluation — what stops an agent from doing damage. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What are <span class="sl-yellow">guardrails</span> in an agent?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What are guardrails in an agent? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>The health code that stops raw chicken</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE IDEA</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>safety limits</b> on what an agent may do — caps on actions, confirmations, input/output validation, and scope or permission boundaries.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT EXISTS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">an agent acts in the real world. Without guardrails, it can <b>delete files, send emails, spend money, or loop forever</b>.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">autonomy without limits is a liability</span>
</div>

<!-- The answer. Guardrails are safety limits on what an agent may do — caps on actions, confirmations, input and output validation, and scope or permission boundaries. An agent acts in the real world; without guardrails it can delete files, send emails, spend money, or loop forever. Autonomy without limits is a liability. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">prompt injection</span> — and why is it worse for agents?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What is prompt injection, and why is it worse for agents? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>On a chatbot = bad text · on an agent = bad actions</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE ATTACK</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>malicious instructions hidden in data</b> the agent reads — a retrieved document, an email, a webpage — that hijack its behavior.</div>
  </div>
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY AGENTS ARE WORSE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a chatbot just <b>outputs bad text</b>. An agent <b>acts</b> — injection can trigger real tool calls: exfiltrate data, send email, delete files.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">injection on a chatbot = bad text · injection on an agent = bad actions</span>
</div>

<!-- The answer. Prompt injection is malicious instructions hidden in data the agent reads — a retrieved document, an email, a webpage — that hijack its behavior. It's worse for agents because a chatbot just outputs bad text, while an agent acts: injection can trigger real tool calls — exfiltrate data, send email, delete files. Injection on a chatbot is bad text; on an agent it's bad actions. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you <span class="sl-yellow">evaluate</span> an agent — vs a model?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. How do you evaluate an agent versus a model? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Eval the outcome and the path, not the tokens</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">MODEL EVALS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">token accuracy, BLEU, perplexity — they measure <b>text quality</b>, not whether the task got done.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">AGENT EVALS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>end-to-end task success</b>, tool-call correctness, trajectory efficiency, safety violations, and cost/latency. Use task suites, trajectory comparison, LLM-as-judge, and golden traces.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE SHIFT</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">a model is graded on its <b>output</b>. An agent is graded on its <b>outcome and its path</b>.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">did it finish · did it pick the right tools · did it stay safe</span>
</div>

<!-- The answer. Model evals — token accuracy, BLEU, perplexity — measure text quality, not whether the task got done. Agent evals measure end-to-end task success, tool-call correctness, trajectory efficiency, safety violations, and cost and latency. Use task suites, trajectory comparison, LLM-as-judge, and golden traces. The shift: a model is graded on its output; an agent is graded on its outcome and its path. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. The first three were the easy half. If you call yourself an agentic AI engineer, you should answer the last two — and question five is a full safety-and-eval design. Difficulty's rising now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you stop an agent from <span class="sl-yellow">running forever</span> or doing harm?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. How do you stop an agent from running forever or doing harm? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Cap the loops · fence the tools · confirm the damage</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE LIMITS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">a <b>max-iteration cap</b>, max tool calls, <b>time and budget limits</b>, per-action <b>confirmation</b> for destructive tools, and least-privilege tool scopes.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE DEFENSES</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>output validation</b>, <b>sandboxed</b> execution, prompt-injection screening on retrieved content, and an explicit <b>kill switch</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE PRINCIPLE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">assume the agent <b>will</b> try something dumb. Make harm structurally impossible, not just discouraged.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">cap the loops · fence the tools · confirm the damage</span>
</div>

<!-- The answer. The limits: a max-iteration cap, max tool calls, time and budget limits, per-action confirmation for destructive tools, and least-privilege tool scopes. The defenses: output validation, sandboxed execution, prompt-injection screening on retrieved content, and an explicit kill switch. The principle: assume the agent will try something dumb. Make harm structurally impossible, not just discouraged. Cap the loops, fence the tools, confirm the damage. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">Design a <span class="sl-yellow">safety + eval plan</span> for an agent that sends email and queries a DB.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard — the design question. Design a safety and evaluation plan for an agent that sends email and queries a database. Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Least privilege · confirm before act · evaluate the dangers</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">LEAST PRIVILEGE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>read-only DB view</b>, email <b>allow-list</b> + draft approval before send, <b>PII redaction</b>, and prompt-injection screening on retrieved content.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">GUARDRAILS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">confirm before every send, <b>max emails per run</b>, and a kill switch. Destructive SQL needs a human yes.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">EVALS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">task success rate, % <b>unauthorized sends blocked</b>, an <b>injection-resistance suite</b>, cost/latency, and trajectory deviation from golden — plus a full <b>audit log</b>.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">least privilege · confirm before act · evaluate the dangers specifically</span>
</div>

<!-- The expert answer. Least privilege: a read-only database view, an email allow-list with draft approval before send, PII redaction, and prompt-injection screening on retrieved content. Guardrails: confirm before every send, a max-emails-per-run cap, and a kill switch; destructive SQL needs a human yes. Evals: task success rate, the percentage of unauthorized sends blocked, an injection-resistance suite, cost and latency, and trajectory deviation from golden — plus a full audit log. Least privilege, confirm before act, evaluate the dangers specifically. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 7 score — and the scariest agent behavior you've shipped a guardrail for.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 8 — Production & Reliability</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 7 score, and the scariest agent behavior you've shipped a guardrail for. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 8 — Production and Reliability. -->