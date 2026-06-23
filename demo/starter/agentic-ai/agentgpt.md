---
theme: default
title: "AgentGPT, Explained Like an Automated Car Wash"
info: |
  ## AgentGPT, Explained Like an Automated Car Wash
  AgentGPT taught through the automated-car-wash analogy: you drive in, pick a package (give a
  goal), and the whole bay runs itself — think, act, observe — stage by stage, while you sit and
  watch behind the glass. The car-wash tunnel lands on slide 2 immediately, then the contrast
  with a single LLM call, the four parts, a worked EV-research example across two slides, the
  payoff, why it wins, the common pitfalls, and a recap. Slate (chalkboard) theme — same as
  react-detective. Einstein professor = shared guide; the car wash = the agent loop.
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

<div class="text-center">
<h1 style="font-size:3rem">AgentGPT, explained like an <span class="sl-rose">automated car wash</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">type a goal, watch the bays run themselves</div>
</div>

<div class="mt-6 flex justify-center">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:170px;height:204px">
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

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">THE ONE IDEA</div>AgentGPT is a <span class="pen">car wash for goals</span>: type a goal, and one agent runs itself through task after task — <b>think, act, observe</b> — until the result rolls out. No code.</div>
</div>

<!--
Here's AgentGPT, explained like an automated car wash. The one idea to hold onto: AgentGPT is a car wash for goals. You type a goal, and one agent runs itself through task after task — think, act, observe — until the result rolls out. No code. Let me show you that wash straight away.
-->

---
class: slate-deck
---

# The car wash, for goals

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">your goal is the car — each bay is one task-cycle in the agent's loop</div>

<div class="flex justify-center mt-2">
<svg viewBox="0 0 760 250" style="width:740px;max-width:96%;height:auto">
<defs>
<marker id="aa-ar" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="aa-ar-y" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<symbol id="aa-car" viewBox="0 0 64 42">
<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M6 28 Q6 19 15 17 L21 10 Q24 7 29 7 L43 7 Q48 7 51 11 L57 17 Q61 19 61 28 L61 30 L6 30 Z"/>
<circle cx="18" cy="33" r="5.5"/>
<circle cx="49" cy="33" r="5.5"/>
<path d="M23 17 L28 11 M42 11 L47 17"/>
</g>
</symbol>
</defs>

<!-- goal car (left, yellow) -->
<use href="#aa-car" x="2" y="120" width="56" height="37" style="color:#F5D27A"/>
<text x="30" y="112" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A">GOAL</text>
<line x1="56" y1="139" x2="64" y2="139" stroke="#F5D27A" stroke-width="2.5" marker-end="url(#aa-ar-y)"/>

<!-- tunnel (dim base) -->
<rect x="66" y="44" width="628" height="150" rx="10" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<!-- car-wash curtains hanging from the roof at each divider -->
<line x1="222" y1="44" x2="222" y2="64" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="3 3"/>
<line x1="380" y1="44" x2="380" y2="64" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="3 3"/>
<line x1="538" y1="44" x2="538" y2="64" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="3 3"/>
<!-- bay dividers -->
<line x1="222" y1="44" x2="222" y2="194" stroke="#9DABA2" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="380" y1="44" x2="380" y2="194" stroke="#9DABA2" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="538" y1="44" x2="538" y2="194" stroke="#9DABA2" stroke-width="1.5" stroke-dasharray="4 4"/>

<!-- bay labels (dim base) -->
<text x="144" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">TASK 1</text>
<text x="144" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">think · act · observe</text>
<text x="301" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">TASK 2</text>
<text x="301" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">think · act · observe</text>
<text x="459" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">TASK 3</text>
<text x="459" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">think · act · observe</text>
<text x="617" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">TASK 4</text>
<text x="617" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">think · act · observe</text>

<!-- conveyor (dashed) -->
<line x1="66" y1="178" x2="694" y2="178" stroke="#9DABA2" stroke-width="2" stroke-dasharray="6 5"/>
<text x="380" y="220" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">↻  the conveyor carries the car (and its growing context) bay to bay</text>

<!-- exit arrow + result car (dim on load) -->
<line x1="694" y1="139" x2="702" y2="139" stroke="#9DABA2" stroke-width="2.5" marker-end="url(#aa-ar)"/>
<use href="#aa-car" x="702" y="120" width="56" height="37" style="color:#9DABA2"/>
<text x="730" y="112" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2">RESULT</text>

<!-- v-click 1: bay 1 lit -->
<g v-click="1">
<rect x="68" y="46" width="152" height="146" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.5"/>
<text x="144" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">TASK 1</text>
<text x="144" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">think · act · observe</text>
</g>
<!-- v-click 2: bay 2 lit -->
<g v-click="2">
<rect x="224" y="46" width="152" height="146" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.5"/>
<text x="301" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">TASK 2</text>
<text x="301" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">think · act · observe</text>
</g>
<!-- v-click 3: bay 3 lit -->
<g v-click="3">
<rect x="382" y="46" width="152" height="146" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.5"/>
<text x="459" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">TASK 3</text>
<text x="459" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">think · act · observe</text>
</g>
<!-- v-click 4: bay 4 lit -->
<g v-click="4">
<rect x="540" y="46" width="152" height="146" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.5"/>
<text x="617" y="72" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">TASK 4</text>
<text x="617" y="90" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">think · act · observe</text>
</g>
<!-- v-click 5: exit / result lit -->
<g v-click="5">
<use href="#aa-car" x="702" y="120" width="56" height="37" style="color:#F5D27A"/>
<text x="730" y="112" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A">RESULT</text>
<text x="730" y="170" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">goal done</text>
</g>
</svg>
</div>

<!--
Here's the whole picture. Your goal is the car at the entrance — and the tunnel is a row of wash bays. Each bay is one task-cycle: the agent thinks, acts, and observes. Bay one lights up — task one runs. Bay two — task two runs, carrying what bay one learned. Bay three — and so on, stage by stage, the conveyor moving the car through. Bay four — and note: each lit bay is one think-act-observe cycle inside one agent, not a separate sub-agent. And at the far end, the clean car rolls out — your finished result. You just watched the bays run themselves.
-->

---
class: slate-deck
---

# Two ways to use an LLM

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center;min-height:236px">
<div class="flex justify-center" style="margin-bottom:.5rem"><svg width="58" height="58" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3 20l1.3-3.9C1.976 12.663 2.874 8.228 6.4 5.726c3.526-2.501 8.59-2.296 11.845.48c3.255 2.777 3.695 7.266 1.029 10.501S11.659 20.922 7.7 19z"/></svg></div>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em">A SINGLE LLM CALL</div>
<div class="sl-rose mt-1" style="font-size:1.2rem">One answer, one shot</div>
<div class="mt-2" style="font-size:.92rem">You ask, it replies <b>from memory</b> — then <span class="sl-rose">you</span> do the searching, drafting, and checking yourself.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center;min-height:236px">
<div class="flex justify-center" style="margin-bottom:.5rem"><svg width="58" height="58" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em">AgentGPT</div>
<div class="sl-yellow mt-1" style="font-size:1.2rem">An autonomous run</div>
<div class="mt-2" style="font-size:.92rem">You give a <b>goal</b>, and the agent drives itself through many steps — searching, drafting, checking — until the goal is <span class="sl-yellow">done</span>.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:740px"><b>One answer</b> &nbsp;→&nbsp; <b>a self-running chase toward a finished result</b></div>
</div>

<!--
So why is this different from how you normally use ChatGPT? There are really two ways to use an LLM. A single LLM call is one answer, one shot — you ask, it replies from memory, and then you do all the next steps yourself. AgentGPT, by contrast, is an autonomous run. You give a goal, and the agent drives itself through many steps — searching, drafting, checking — until the goal is done. That's the shift: from one answer, to a self-running chase toward a finished result.
-->

---
class: slate-deck
---

# Four parts that make the wash run

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">you only touch the first one — the agent handles the rest</div>

<div class="grid grid-cols-2 gap-5 mt-6" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:180px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/><path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">1 · NAME + GOAL</div>
<div class="mt-1"><b>Your only input</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Type an agent name and a natural-language goal. No code, no terminal.</div>
<div class="mt-2" style="font-size:.92rem"><span class="sl-dim">car wash:</span> <span class="sl-rose">pick a package</span> and drive in.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:180px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5h8m-8 4h5m-5 6h8m-8 4h5M3 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm0 10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">2 · TASK DECOMPOSITION</div>
<div class="mt-1"><b>The planner</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">The LLM turns your goal into an ordered task list.</div>
<div class="mt-2" style="font-size:.92rem"><span class="sl-dim">car wash:</span> the <span class="sl-rose">bay sequence</span> gets laid out.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:180px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">3 · THINK-ACT-OBSERVE LOOP</div>
<div class="mt-1"><b>The engine</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">For each task: reason, call a tool, read the result — one bay running.</div>
<div class="mt-2" style="font-size:.92rem"><span class="sl-dim">car wash:</span> the <span class="sl-rose">conveyor</span> moves the car bay to bay.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:180px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">4 · TERMINATION</div>
<div class="mt-1"><b>The exit</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Ends when a final answer is returned — or a hard cap fires (loop limit, timeout, cost).</div>
<div class="mt-2" style="font-size:.92rem"><span class="sl-dim">car wash:</span> the <span class="sl-rose">clean car rolls out</span>.</div>
</div>
</div>

</div>

<!--
Here are the four parts that make the wash run. One: name plus goal — your only input. You type an agent name and a natural-language goal, no code. In the car wash, that's picking a package and driving in. Two: task decomposition — the planner. The LLM turns your goal into an ordered task list; that's the bay sequence being laid out. Three: the think-act-observe loop — the engine. For each task it reasons, calls a tool, and reads the result — one bay running, the conveyor moving the car along. Four: termination — the exit. The loop ends when the model returns a final answer with no further task, or a hard cap fires — loop limit, timeout, or cost. The clean car rolls out.
-->

---
class: slate-deck
---

# Worked example — part 1

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:560px"><div class="hd">THE GOAL · agent "EV-Analyst"</div>Research the EV market and write a <span class="pen">1-page summary</span>.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">THINK 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg>
<span>Decompose the goal into tasks: <b>top EV makers</b> → <b>sales figures</b> → <b>battery &amp; charging trends</b> → <b>draft</b> → <b>review</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">ACT 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"/></svg>
<span>Run a <b>web search</b> for the top EV makers.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">OBSERVE 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0"/><path d="M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6"/></g></svg>
<span>Results come back: <span class="aa-hit">Tesla, BYD, VW, Hyundai-Kia</span> — appended to context.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="aa-loop">↻ &nbsp;context grew — goal not done, so loop back to Think</div>
</div>

<!--
Let's run a real goal. The agent is called EV-Analyst, and the goal is: research the EV market and write a one-page summary. Think one: the agent decomposes the goal into tasks — top EV makers, sales figures, battery and charging trends, draft, review. Act one: it runs a web search for the top EV makers. Observe one: results come back — Tesla, BYD, VW, Hyundai-Kia — and they're appended to the agent's context. Context just grew, but the goal isn't done yet, so the agent loops back to Think, and the next bay lights up.
-->

---
class: slate-deck
---

# Worked example — part 2

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:560px"><div class="hd">CONTEXT CARRIED OVER</div>makers <span class="pen">+</span> 2024-25 sales figures <span class="pen">+</span> trends</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">THINK 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg>
<span>Time to <b>draft</b> — assemble makers + figures + trends into one page.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">ACT 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 9h1m-1 4h6m-6 4h6"/></g></svg>
<span>Write the <b>1-page draft</b>, pulling everything in context together.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">OBSERVE 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 9l2 2l4-4"/></g></svg>
<span>A <b>review</b> task checks for unsupported claims and trims them.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:620px"><b>Final answer returned, no further task</b> — the loop exits. You typed <span class="sl-yellow">one goal</span>; the bays ran themselves.</div>
</div>

<!--
The makers list carries into the next cycle, along with the sales figures the agent gathered in between. Think two: time to draft — assemble makers, figures, and trends into one page. Act two: the agent writes the one-page draft, pulling everything in its context together. Observe two: a review task checks the draft for unsupported claims and trims them — the agent reads its own output back. Now the model returns the summary as a final answer, with no further task call. The loop exits — the clean car rolls out. You typed one goal; you watched the bays run themselves.
-->

---
class: slate-deck center
---

# From a prompt to a deliverable

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:840px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:150px">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE OLD WAY</div>
<div class="mt-1" style="font-size:1.15rem"><b>One prompt, one answer</b></div>
<div class="mt-2" style="font-size:.92rem">Then <span class="sl-rose">you</span> do the searching, drafting, and checking — by hand, step after step.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE AGENTGPT WAY</div>
<div class="mt-1" style="font-size:1.15rem"><b>One goal in, a deliverable out</b></div>
<div class="mt-2" style="font-size:.92rem">The agent <span class="sl-yellow">drove itself</span> across every step in between — you just watched the bays.</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:680px"><div class="sl-yellow" style="font-size:1.25rem"><b>From a prompt to a finished deliverable, hands-off.</b></div><div class="sl-dim mt-1" style="font-size:.95rem">That's the whole point of an autonomous agent.</div></div>
</div>

<!--
So what's the payoff? The old way: one prompt, one answer — then you do the searching, drafting, and checking yourself, by hand, step after step. The AgentGPT way: one goal in, a finished deliverable out. The agent drove itself across every step in between — you just watched the bays. From a prompt to a finished deliverable, hands-off. That's the whole point of an autonomous agent.
-->

---
class: slate-deck
---

# Why the car wash wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.904 17.563a1.2 1.2 0 0 0 2.228.308l2.09-3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047-1.047a1.067 1.067 0 0 0 0-1.509l-4.907-4.907l3.113-2.09a1.2 1.2 0 0 0-.309-2.228L4 4z"/></svg><div><b>No-code accessibility</b><div class="sl-dim mt-1" style="font-size:.92rem">type a goal in a browser — no terminal, no Python, no setup</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 3v7h6l-8 11v-7H5z"/></svg><div><b>Autonomy</b><div class="sl-dim mt-1" style="font-size:.92rem">once the goal is set, the agent runs itself — no nudging each step</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 17a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm12 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1m-6-6v3"/></svg><div><b>Decomposes for you</b><div class="sl-dim mt-1" style="font-size:.92rem">hands it a goal and it writes its own task list — planning you didn't write</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm4-2v4"/></svg><div><b>Browser-based &amp; live</b><div class="sl-dim mt-1" style="font-size:.92rem">every task streams in the page — watch each bay think, act, observe</div></div></div></div>
</div>

<!--
So why does the car wash win? Four reasons. One: no-code accessibility — you type a goal in a browser, no terminal, no Python, no setup. It opened autonomous agents to a huge non-technical audience. Two: autonomy — once the goal is set, the agent runs itself, deciding the next task and calling tools without you nudging each step. Three: it decomposes for you — hand it a goal and it writes its own task list, planning you didn't have to write. And four: browser-based and live — every task streams in the page, so you watch each bay think, act, and observe, like watching the wash through the glass.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the wash never finishes?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the loop is only as good as the agent's choices — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.828 9.172a4 4 0 1 0 0 5.656A10 10 0 0 0 12 12a10 10 0 0 1 2.172-2.828a4 4 0 1 1 0 5.656A10 10 0 0 1 12 12a10 10 0 0 0-2.172-2.828"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">INFINITE WANDERING</div>
<div class="mt-1"><b>Never converges on "done"</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">with no cap, it repeats the same call forever — the car circles back into the wash, and the meter keeps running.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9 5v.01"/><path d="M12 13.5a1.5 1.5 0 0 1 1-1.5a2.6 2.6 0 1 0-3-4"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">GOAL TOO VAGUE</div>
<div class="mt-1"><b>"Do something cool"</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">the planner has nothing to decompose — tasks drift, and the output is confident but wrong. The wash can't pick a package.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">RUNAWAY COST &amp; CONTEXT</div>
<div class="mt-1"><b>The meter keeps climbing</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">every Think appends tokens — context fills, earlier steps get lost, and the agent drifts into confident hallucination loops.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<div><div class="hd">NEXT STOP</div>Keeping the agent on track — <span class="pen">caps, sharp goals, and guardrails</span> — is a whole topic of its own. That's the next video.</div>
</div>
</div>

<!--
AgentGPT is powerful — but it's only as good as the agent's choices. So a common pitfall: what if the wash never finishes? Three ways it breaks. First, infinite wandering: with no — or too high — an iteration cap, the agent repeats the same call with the same arguments and never converges on done. The car circles back into the wash forever, and the meter keeps running. Second, goal too vague: "do something cool" gives the planner nothing to decompose, so tasks drift and the output is confident but wrong — the wash literally can't pick a package. Third, runaway cost and context: every Think step appends tokens; over many steps the context fills, earlier steps get lost, and the agent drifts into repetitive hallucination loops that look like progress. The wash never stops — and the bill climbs. Keeping the agent on track — caps, sharp goals, and guardrails — is a whole topic of its own. That's the next video.
-->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:160px;height:192px">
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
<h1 style="font-size:2.2rem">The whole app, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>AgentGPT</b> = <span class="sl-yellow">type a goal</span>, and one agent loops — <b>think → act → observe</b> — through a task list until the <span class="sl-yellow">result rolls out</span>. You don't code; you watch the bays.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>What goal would you send through the wash? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole app on a single card. AgentGPT equals: type a goal, and one agent loops — think, act, observe — through a task list until the result rolls out. You don't code; you watch the bays. Quick question for you: what goal would you send through the wash? Drop it in the comments — and if this made AgentGPT click, like and subscribe for more AI ideas explained with a good analogy.
-->