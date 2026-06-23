---
theme: default
title: "Agentic AI Interview Questions · Part 4 — Planning & Reasoning"
info: |
  ## Agentic AI Interview Questions · Part 4 — Planning & Reasoning
  Agentic AI Explained series — interview special (4 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 4 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 4<br><span class="sl-rose">Planning & Reasoning</span></h1>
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

<!-- Part four: planning and reasoning — how an agent thinks before it acts. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">planning</span> in an agent?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What is planning in an agent? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Decompose the goal before you act</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE IDEA</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">turning 'do X' into an <b>ordered plan of sub-steps</b>, then executing them one at a time — think before you act.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT HELPS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">a flat prompt can't handle a multi-step goal; planning lets the agent <b>track progress</b> and recover step by step.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">a goal becomes a plan before it becomes actions</span>
</div>

<!-- The answer. Planning is turning 'do X' into an ordered plan of sub-steps, then executing them one at a time — think before you act. A flat prompt can't handle a multi-step goal; planning lets the agent track progress and recover step by step. A goal becomes a plan before it becomes actions. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What's the difference between <span class="sl-yellow">ReAct</span> and <span class="sl-yellow">Chain-of-Thought</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. What's the difference between ReAct and Chain-of-Thought? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>CoT thinks · ReAct thinks, acts, sees, repeats</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">CHAIN-OF-THOUGHT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">reasoning only, in <b>one inference</b> — no tools, no observations. It just produces a longer internal train of thought.</div>
  </div>
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">REACT</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">interleaves <b>Reasoning + Acting</b> (tool calls) + <b>Observing</b> in a loop — it can use tools and react to real results.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">CoT reasons in one shot · ReAct reasons, acts, and reacts</span>
</div>

<!-- The answer. Chain-of-Thought is reasoning only, in one inference — no tools, no observations; it just produces a longer internal train of thought. ReAct interleaves reasoning, acting through tool calls, and observing in a loop — it can use tools and react to real results. CoT reasons in one shot; ReAct reasons, acts, and reacts. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">Name the common <span class="sl-yellow">planning patterns</span>.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. Name the common planning patterns. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Plan-then-execute · branch-and-search · self-critique</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERNS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>plan-then-execute</b> (full plan up front, then run it) · <b>ReWOO</b> (plan dependencies with fewer intermediate LLM calls) · <b>Tree of Thoughts</b> (explore branches, evaluate, pick) · <b>reflection</b> (critique your own output, revise).</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TRADE-OFF</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">more planning = fewer mid-loop calls but <b>brittler</b>; less planning = more reactive but <b>costlier</b>.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">one-shot plan · branching search · or self-critique</span>
</div>

<!-- The answer. Plan-then-execute — a full plan up front, then run it. ReWOO — plan dependencies with fewer intermediate LLM calls. Tree of Thoughts — explore branches, evaluate, pick. And reflection — critique your own output and revise. The trade-off: more planning means fewer mid-loop calls but a brittler plan; less planning means more reactive but costlier. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. Those were the warm-ups. If you call yourself an agentic AI engineer, you should answer the last two. Question five is the architecture trade-off — difficulty's jumping now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">When does planning <span class="sl-yellow">fail</span> — and how do you fix it?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. When does planning fail, and how do you fix it? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>A plan is a draft, not a contract</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">HOW IT FAILS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>over-planning</b> on bad assumptions, rigid plans that ignore new observations, plan/code drift, and <b>hallucinated steps</b>.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FIX</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>replan after each observation</b>, validate sub-steps as you go, keep the plan as <b>state you revise</b>, and mix planning with a reactive loop.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE MINDSET</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">replan on new evidence — a plan is a <b>draft</b>, not a <b>contract</b>.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">plan, then replan when the world surprises you</span>
</div>

<!-- The answer. Planning fails through over-planning on bad assumptions, rigid plans that ignore new observations, plan and code drift, and hallucinated steps. The fix: replan after each observation, validate sub-steps as you go, keep the plan as state you revise, and mix planning with a reactive loop. The mindset: replan on new evidence. A plan is a draft, not a contract. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">Compare <span class="sl-yellow">plan-and-execute</span> vs <span class="sl-yellow">ReAct</span> — when do you pick which?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. Compare plan-and-execute versus ReAct — when do you pick which? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Plan for efficiency · react for uncertainty</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">PLAN-AND-EXECUTE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>fewer LLM calls</b>, cheaper, faster — but <b>brittle</b> when the environment changes mid-run. Best for predictable, well-understood tasks.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">REACT</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>flexible and reactive</b> — it adapts to each observation — but <b>more calls, more cost</b>. Best for exploratory or uncertain tasks.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE HYBRID</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>plan first, then ReAct per sub-step</b>, and re-plan on failure — you get efficiency up top and reactivity where it matters.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">plan-then-execute for the known · ReAct for the unknown · hybrid for real life</span>
</div>

<!-- The expert answer. Plan-and-execute uses fewer LLM calls — it's cheaper and faster, but brittle when the environment changes mid-run; best for predictable, well-understood tasks. ReAct is flexible and reactive — it adapts to each observation — but costs more; best for exploratory or uncertain tasks. The hybrid: plan first, then ReAct per sub-step, and re-plan on failure. You get efficiency up top and reactivity where it matters. Plan for efficiency, react for uncertainty. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 4 score — and which planning pattern you reach for first.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 5 — Multi-Agent Systems</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 4 score, and which planning pattern you reach for first. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 5 — Multi-Agent Systems. -->