---
theme: default
title: "Agentic AI Interview Questions · Part 2 — Tools & Function Calling"
info: |
  ## Agentic AI Interview Questions · Part 2 — Tools & Function Calling
  Agentic AI Explained series — interview special (2 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 2 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 2<br><span class="sl-rose">Tools & Function Calling</span></h1>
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

<!-- Part two: tools and function calling — the agent's hands. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. The first three are warm-ups; the last two separate juniors from real agent engineers. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is a <span class="sl-yellow">tool</span> (a function) in an agent?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What is a tool, a function, in an agent? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>A callable function — the agent's hands</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE IDEA</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a function the model can invoke <b>by name with arguments</b> — it extends the model beyond text: search, run code, query a DB, send an email.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT EXISTS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the model alone can only <b>talk</b>. Tools let it <b>act</b> on the world and read real data.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">the model is the brain · tools are the hands</span>
</div>

<!-- The answer. A tool is a callable function the model can invoke by name with arguments — it extends the model beyond text: search the web, run code, query a database, send an email. The model alone can only talk; tools let it act on the world and read real data. The model is the brain; the tools are the hands. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">How does <span class="sl-yellow">function calling</span> actually work?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. How does function calling actually work? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Schema → model emits a call → runtime runs it → result back</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FLOW</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">expose tool <b>schemas</b> (name, description, JSON params) → the model returns a <b>structured tool call</b> (name + args) → your <b>runtime executes</b> it → the result is fed back as an <b>observation</b>.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ KEY POINT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the model doesn't run the function — <b>your code does</b>. The model only <b>decides</b> which tool and which arguments.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">the model decides · your runtime executes · the result returns</span>
</div>

<!-- The answer. You expose tool schemas — name, description, JSON params — to the model. The model returns a structured tool call, name and arguments. Your runtime executes it, and the result is fed back as an observation. Key point: the model doesn't run the function, your code does. The model only decides which tool and which arguments. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">What makes a <span class="sl-yellow">good tool</span> — and a bad one?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. What makes a good tool, and a bad one? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>A tool is only as good as its description</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">GOOD TOOL</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">clear <b>name + precise description</b> (when to use, when not), narrow scope, <b>typed params</b>, returns <b>structured data</b>, idempotent where possible, graceful errors.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">BAD TOOL</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">vague description, overlapping names, bloated scope, free-text returns — the model picks the <b>wrong tool</b> or passes bad args, and fails silently.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">write the description like the model has never seen your codebase</span>
</div>

<!-- The answer. A good tool has a clear name and a precise description — when to use it and when not — narrow scope, typed params, structured return data, idempotence where possible, and graceful errors. A bad tool has a vague description, overlapping names, bloated scope, and free-text returns — and the model picks the wrong tool or passes bad arguments and fails silently. Write the description like the model has never seen your codebase. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Those were the warm-ups. If you call yourself an agentic AI engineer, you should answer the last two. Difficulty's jumping one more time — question four is hard, question five is the expert one. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">When do you call tools in <span class="sl-yellow">parallel</span> vs <span class="sl-yellow">sequentially</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. When do you call tools in parallel versus sequentially? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Independent → parallel · dependent → chain</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">PARALLEL</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">when calls are <b>independent</b> — no data dependency between them — fire them together to <b>cut latency</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">SEQUENTIAL</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">when one call's <b>output feeds the next</b> — you must wait, then call again with the new data.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE RULE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">declare independence explicitly, fire a batch, then <b>merge the observations</b>. Never assume parallelism the framework doesn't guarantee.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">independent → parallel for speed · dependent → chain for correctness</span>
</div>

<!-- The answer. Parallel when the calls are independent — no data dependency between them — so you fire them together to cut latency. Sequential when one call's output feeds the next, so you wait, then call again with the new data. The rule: declare independence explicitly, fire a batch, then merge the observations. Independent for speed; dependent for correctness. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do tools <span class="sl-yellow">fail</span> in practice — and how do you prevent it?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. How do tools fail in practice, and how do you prevent it? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Validate · cap · confirm · evaluate</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">FAILURE MODES</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>hallucinated or invalid args</b>, wrong tool chosen, infinite tool loops, result ignored, schema drift, missing error handling, and <b>side-effect risk</b> — a tool that sends email or deletes data.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PREVENTION</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>schema validation</b> + retries that feed the error back to the model, a <b>max-iteration cap</b>, sharp tool descriptions, <b>permission/confirmation</b> guardrails on destructive tools, and an <b>eval suite</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE NON-NEGOTIABLE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">every destructive tool needs an explicit <b>human confirm</b> and least-privilege scope. Tools act in the real world — treat them like production endpoints.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">validate inputs · cap the loops · confirm the damage · evaluate the tools</span>
</div>

<!-- The expert answer. Tools fail through hallucinated or invalid arguments, the wrong tool being chosen, infinite loops, results being ignored, schema drift, missing error handling, and side-effect risk — a tool that sends email or deletes data. Prevention: schema validation with retries that feed the error back to the model, a max-iteration cap, sharp tool descriptions, permission and confirmation guardrails on destructive tools, and an eval suite. The non-negotiable: every destructive tool needs an explicit human confirm and least-privilege scope. Validate, cap, confirm, evaluate. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 2 score — and the worst tool-use bug you've shipped.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 3 — Memory & Context</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 2 score, and the worst tool-use bug you've shipped. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 3 — Memory and Context. -->