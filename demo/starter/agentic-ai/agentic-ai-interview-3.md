---
theme: default
title: "Agentic AI Interview Questions · Part 3 — Memory & Context"
info: |
  ## Agentic AI Interview Questions · Part 3 — Memory & Context
  Agentic AI Explained series — interview special (3 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 3 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 3<br><span class="sl-rose">Memory & Context</span></h1>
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

<!-- Part three: memory and context — what stops an agent from being an amnesiac. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">Why does an agent need <span class="sl-yellow">memory</span> at all?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. Why does an agent need memory at all? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>The model is stateless — memory carries the thread</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE REASON</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the model itself is <b>stateless</b> — it forgets everything after the call. Memory carries context across steps: the goal, what's been done, the observations.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WITHOUT IT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">every step starts from zero — the agent <b>loses the goal</b> halfway through and forgets earlier results.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">no memory = amnesia every single step</span>
</div>

<!-- The answer. The model itself is stateless — it forgets everything after the call. Memory carries context across steps: the goal, what's been done, the observations. Without it, every step starts from zero, and the agent loses the goal halfway through. No memory means amnesia every single step. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What's the difference between <span class="sl-yellow">short-term</span> and <span class="sl-yellow">long-term</span> memory?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What's the difference between short-term and long-term memory? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Scratchpad = now · store = forever</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">SHORT-TERM</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">the <b>working context window</b> — a scratchpad holding the goal, the running plan, and the recent steps and observations.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">LONG-TERM</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a <b>persisted store</b> — vector DB, key-value, or database — for facts and history that survive across sessions.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">scratchpad holds the moment · the store holds the past</span>
</div>

<!-- The answer. Short-term memory is the working context window — a scratchpad holding the goal, the running plan, and the recent steps and observations. Long-term memory is a persisted store — a vector database, key-value store, or database — for facts and history that survive across sessions. The scratchpad holds the moment; the store holds the past. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">context rot</span> — the lost-in-the-middle problem?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. What is context rot, the lost-in-the-middle problem? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Long context ≠ used context</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PROBLEM</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">as context grows, models <b>drop or forget</b> information in the middle of long prompts — earlier instructions get diluted and the agent <b>loses the goal</b> mid-task.</div>
  </div>
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FIX</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>summarize</b> completed steps, <b>compress</b> old context, reorder critical info to the <b>ends</b>, and <b>externalize</b> cold facts to memory you retrieve on demand.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a big context window is not a free pass — it rots</span>
</div>

<!-- The answer. As context grows, models drop or forget information in the middle of long prompts — earlier instructions get diluted and the agent loses the goal mid-task. The fix: summarize completed steps, compress old context, reorder critical information to the ends, and externalize cold facts to memory you retrieve on demand. A big context window is not a free pass — it rots. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. The first three were the easy half. If you call yourself an agentic AI engineer, you should answer the last two — and question five is a full architecture design. Difficulty's rising now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you manage memory for a <span class="sl-yellow">long-horizon</span> task?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. How do you manage memory for a long-horizon task? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Don't dump — summarize, structure, retrieve</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TECHNIQUE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>summarize</b> finished steps, keep a <b>rolling scratchpad</b>, offload facts to a <b>long-term store</b> and retrieve on demand, and keep <b>structured state</b> (a plan checklist) instead of a raw transcript.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">TWO STORES</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>episodic</b> memory (what happened) and <b>semantic</b> memory (facts learned) — retrieve the relevant slice, not the whole history.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE PRINCIPLE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">raw transcripts don't scale. The agent should <b>remember meaning, not lines</b>.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">summarize what's done · structure what's live · retrieve what's needed</span>
</div>

<!-- The answer. Summarize finished steps, keep a rolling scratchpad, offload facts to a long-term store and retrieve on demand, and keep structured state — a plan checklist — instead of a raw transcript. Use episodic memory for what happened and semantic memory for facts learned, and retrieve the relevant slice, not the whole history. The principle: raw transcripts don't scale. The agent should remember meaning, not lines. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">Design a <span class="sl-yellow">memory architecture</span> for a customer-support agent.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard — the design question. Design a memory architecture for a customer-support agent. Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Scratchpad + profile + vector store + structured logs</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE LAYERS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>short-term</b>: current conversation + running plan. <b>Long-term</b>: user profile (KV), interaction history (DB), knowledge base (vector RAG). <b>Working</b>: scratchpad of tool-call results.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">EPISODIC RETRIEVAL</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">past tickets retrieved by <b>embedding similarity</b> so the agent cites how similar issues were resolved.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ UPDATE POLICY</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>summarize + persist</b> after each resolution; <b>retrieve</b> the relevant slice on each turn — never reload everything.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">scratchpad for the turn · profile for the user · vector store for the knowledge</span>
</div>

<!-- The expert answer. Layers: short-term — the current conversation plus running plan; long-term — a user profile in key-value storage, interaction history in a database, and a knowledge base as vector RAG; working memory — a scratchpad of tool-call results. Use episodic retrieval: past tickets fetched by embedding similarity so the agent can cite how similar issues were resolved. The update policy: summarize and persist after each resolution, and retrieve the relevant slice on each turn — never reload everything. Scratchpad for the turn, profile for the user, vector store for the knowledge. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 3 score — and how your project handles long context.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 4 — Planning & Reasoning</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 3 score, and tell me how your project handles long context. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 4 — Planning and Reasoning. -->