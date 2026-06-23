---
theme: default
title: "ReWOO, explained like a detective who plans every lead first"
info: |
  ## ReWOO, explained like a detective who plans every lead first
  ReWOO (Reasoning WithOut Observation, Xu et al. 2023) taught through the detective analogy:
  instead of chasing one clue at a time like ReAct, the detective writes the ENTIRE case plan
  on the whiteboard up front, dispatches every lead at once, then pieces the returned clues
  together. The whiteboard planner→workers→solver diagram lands on slide 2, then the ReAct
  contrast, the three roles, a worked supplier-sourcing case, the payoff, and the tradeoff.
  Slate (chalkboard) theme — same as react-detective. Einstein professor = guide.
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
<h1 style="font-size:3rem">ReWOO, explained like a <span class="sl-rose">detective</span> who plans every lead first</h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">Reasoning <i>without</i> observation — plan it all, then act</div>
</div>

<div class="mt-6 flex justify-center items-end gap-10">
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

<svg viewBox="0 0 200 200" style="width:166px;height:166px">
<g fill="none" stroke="#F2EFE4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<rect x="16" y="20" width="168" height="160" rx="6"/>
<line x1="16" y1="150" x2="184" y2="150"/>
<line x1="100" y1="20" x2="100" y2="40"/>
<circle cx="100" cy="48" r="7"/>
<rect x="32" y="60" width="80" height="14" rx="3"/>
<rect x="120" y="60" width="48" height="14" rx="3"/>
<rect x="32" y="84" width="60" height="14" rx="3"/>
<rect x="100" y="84" width="68" height="14" rx="3"/>
<rect x="32" y="108" width="92" height="14" rx="3"/>
<rect x="132" y="108" width="36" height="14" rx="3"/>
</g>
<text x="116" y="120" font-family="Caveat,cursive" style="font-size:20px;font-weight:700" fill="#F5D27A">#E</text>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">THE ONE IDEA</div>ReWOO plans the <span class="pen">whole case</span> on the board first, sends every lead at once, then solves — <b>reasoning without observation</b>.</div>
</div>

<!--
Here's another way to understand ReWOO — Reasoning WithOut Observation — the detective analogy. The single idea to hold onto: ReWOO plans the whole case on the whiteboard first, dispatches every lead at once, then pieces the clues together to solve it. Instead of reasoning after every clue, the detective reasons everything up front. Let me show you that whiteboard straight away.
-->

---
class: slate-deck
---

# The whiteboard: plan → dispatch → solve

<div class="flex justify-center mt-1">
<svg viewBox="0 0 740 450" style="width:720px;height:auto;max-height:460px">
<defs>
<marker id="rw-y" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="rw-w" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
<marker id="rw-r" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<!-- the case -->
<rect x="270" y="6" width="200" height="40" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5"/>
<text x="370" y="31" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#E8A98F">THE CASE (your goal)</text>
<line x1="370" y1="46" x2="370" y2="66" stroke="#9DABA2" stroke-width="2" marker-end="url(#rw-r)"/>

<!-- PLANNER (dim base) -->
<rect x="240" y="70" width="260" height="64" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">PLANNER</text>
<text x="370" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">writes the whole plan — no checking yet</text>

<!-- 3 WORKERS (dim base) -->
<rect x="30" y="208" width="180" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="120" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">WORKER #E1</text>
<text x="120" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">chase lead 1</text>
<rect x="280" y="208" width="180" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">WORKER #E2</text>
<text x="370" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">chase lead 2</text>
<rect x="530" y="208" width="180" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="620" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">WORKER #E3</text>
<text x="620" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">chase lead 3</text>

<!-- SOLVER (dim base) -->
<rect x="255" y="346" width="230" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="374" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">SOLVER</text>
<text x="370" y="394" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">pieces every clue into the answer</text>

<!-- step 1: PLANNER lights -->
<g v-click="1">
<rect x="237" y="67" width="266" height="70" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="370" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">PLANNER</text>
<text x="370" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F5D27A">writes the whole plan — no checking yet</text>
</g>

<!-- step 2: workers fan out in parallel -->
<g v-click="2">
<path d="M300 137 C 200 165 120 175 120 208" fill="none" stroke="#F5D27A" stroke-width="2.5" marker-end="url(#rw-y)"/>
<path d="M370 137 L 370 208" fill="none" stroke="#F5D27A" stroke-width="2.5" marker-end="url(#rw-y)"/>
<path d="M440 137 C 540 165 620 175 620 208" fill="none" stroke="#F5D27A" stroke-width="2.5" marker-end="url(#rw-y)"/>
<rect x="27" y="205" width="186" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="120" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">WORKER #E1</text>
<text x="120" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">chase lead 1</text>
<rect x="277" y="205" width="186" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="370" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">WORKER #E2</text>
<text x="370" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">chase lead 2</text>
<rect x="527" y="205" width="186" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="620" y="236" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">WORKER #E3</text>
<text x="620" y="256" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F5D27A">chase lead 3</text>
<text x="620" y="200" text-anchor="end" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#F5D27A">all at once ⟂</text>
</g>

<!-- step 3: solver combines -->
<g v-click="3">
<path d="M120 273 C 200 300 300 320 340 346" fill="none" stroke="#F2EFE4" stroke-width="2.5" marker-end="url(#rw-w)"/>
<path d="M370 273 L 370 346" fill="none" stroke="#F2EFE4" stroke-width="2.5" marker-end="url(#rw-w)"/>
<path d="M620 273 C 540 300 440 320 400 346" fill="none" stroke="#F2EFE4" stroke-width="2.5" marker-end="url(#rw-w)"/>
<rect x="252" y="343" width="236" height="68" rx="16" fill="rgba(242,239,228,.05)" stroke="#F2EFE4" stroke-width="2.5"/>
<text x="370" y="374" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F2EFE4" letter-spacing="1.5">SOLVER</text>
<text x="370" y="394" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">pieces every clue into the answer</text>
</g>

<!-- step 4: vs ReAct serial dotted path -->
<g v-click="4">
<path d="M712 102 C 760 150 712 210 712 238 C 760 286 712 330 712 360" fill="none" stroke="#E8A98F" stroke-width="2.5" stroke-dasharray="6 5"/>
<text x="700" y="232" text-anchor="end" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F" transform="rotate(90 700 232)">ReAct: one clue, replan, repeat (serial)</text>
</g>

<!-- step 5: caption -->
<g v-click="5">
<rect x="190" y="420" width="360" height="26" rx="13" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2"/>
<text x="370" y="438" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">PLAN-ALL  →  EXECUTE-ALL  →  SOLVE</text>
</g>
</svg>
</div>

<!--
Here's the whole ReWOO flow on one whiteboard. It starts, like any case, with your goal. Step one: the Planner writes the entire plan in a single pass — every lead to chase, reasoning it all out without going to check anything yet. That is literally reasoning without observation. Step two: the workers fan out and chase all the leads at once, in parallel — no LLM re-thinking between them. Step three: the Solver takes every returned clue in one pass and pieces them into the answer. Contrast that with ReAct, the dotted path on the right — one clue, then replan, then the next clue, serially, re-feeding the whole case file to the model each step. So ReWOO is plan-all, execute-all, solve. The rest of this deck just unpacks that whiteboard.
-->

---
class: slate-deck
---

# Two kinds of detective

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 200" style="width:170px;height:142px">
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="20" width="212" height="160" rx="6"/>
<line x1="14" y1="150" x2="226" y2="150"/>
<line x1="120" y1="20" x2="120" y2="40"/>
<circle cx="120" cy="48" r="8"/>
<rect x="30" y="62" width="40" height="14" rx="3"/>
<rect x="78" y="62" width="40" height="14" rx="3"/>
<rect x="126" y="62" width="40" height="14" rx="3"/>
<rect x="30" y="86" width="40" height="14" rx="3" stroke-dasharray="5 4"/>
</g>
<text x="56" y="106" font-family="Caveat,cursive" style="font-size:22px;font-weight:700" fill="#E8A98F">?</text>
<g transform="translate(150,76) scale(0.5)">
<g fill="none" stroke="#F2EFE4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 54 Q82 40 130 54 Q118 64 82 64 Q46 64 34 54 Z"/>
<path d="M54 52 Q54 22 82 22 Q110 22 110 52"/>
<path d="M56 47 Q82 56 108 47" stroke="#F5D27A" stroke-width="5"/>
<path d="M60 62 Q60 100 82 102 Q104 100 104 62"/>
<circle cx="122" cy="116" r="18" stroke="#F5D27A" stroke-width="4"/>
<line x1="135" y1="129" x2="152" y2="146" stroke="#F2EFE4" stroke-width="6"/>
</g>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A ReAct DETECTIVE</div>
<div class="sl-rose" style="font-size:1.2rem">One clue at a time</div>
<div class="mt-1" style="font-size:.92rem">Chases a clue → <b>re-plans</b> → chases the next → re-plans. Each loop re-feeds the whole case file to the model.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 200" style="width:170px;height:142px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="20" width="212" height="160" rx="6"/>
<line x1="14" y1="150" x2="226" y2="150"/>
<line x1="120" y1="20" x2="120" y2="40"/>
<circle cx="120" cy="48" r="8"/>
<rect x="30" y="62" width="55" height="14" rx="3"/>
<rect x="93" y="62" width="55" height="14" rx="3"/>
<rect x="156" y="62" width="55" height="14" rx="3"/>
<path d="M120 90 L 57 116 M120 90 L 120 116 M120 90 L 183 116"/>
</g>
<text x="120" y="84" text-anchor="middle" font-family="Caveat,cursive" style="font-size:20px;font-weight:700" fill="#F5D27A">all at once</text>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A ReWOO DETECTIVE</div>
<div class="sl-yellow" style="font-size:1.2rem">Plans the whole board first</div>
<div class="mt-1" style="font-size:.92rem">Writes every lead up front → sends them <b>all at once</b> → solves once. The model reasons only twice.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:760px"><b>Re-plan every loop</b> &nbsp;→&nbsp; <b>plan once, then batch</b></div>
</div>

<!--
So how is ReWOO different from the ReAct detective we met last time? There are really two kinds of detective. The ReAct detective chases one clue at a time: he finds a clue, comes back, re-plans, chases the next clue, re-plans again — and every loop re-feeds the whole case file back into the model. The ReWOO detective is different: he writes the entire plan on the whiteboard up front, then sends every lead at once, then solves once. The model only reasons twice — once to plan, once to solve. That is the whole shift: from re-planning every loop, to planning once and then batching.
-->

---
class: slate-deck
---

# Three roles on the board

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">ReWOO splits the agent into three fixed modules — the LLM only fills two of them</div>

<div class="grid grid-cols-3 gap-5 mt-7" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 7h.01M13 12h2m-6 4h.01M13 16h2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">PLANNER</div>
<div class="mt-1"><b>One LLM call</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Writes the whole plan as ordered steps, each with an <span class="sl-yellow">#E</span> placeholder. Reasons it all out — without seeing any tool result.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "Here are <span class="sl-rose">every lead</span> I'll chase, written out now."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M15 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5h2a2 2 0 0 1 2 2v1M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8v-1a2 2 0 0 1 2-2h2"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">WORKERS</div>
<div class="mt-1"><b>No LLM reasoning</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Just tool execution. Independent leads run in <span class="sl-yellow">parallel</span>; a lead that needs an earlier result waits for its <span class="sl-yellow">#E</span>.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "Assistants — go <span class="sl-rose">chase them all</span>."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h3a1 1 0 0 0 1-1V5a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">SOLVER</div>
<div class="mt-1"><b>One LLM call</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Gets every plan plus every piece of evidence at once, and synthesizes the final answer in a single pass.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "Now let me <span class="sl-rose">piece it together</span>."</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="aa-loop">only 2 LLM calls — plan, then solve — no matter how many tools</div>
</div>

<!--
Now let's name the three roles on the board. ReWOO splits the agent into three fixed modules, and the LLM only fills two of them. First, the Planner — a single LLM call that writes the entire plan as ordered steps, each with an #E placeholder for its evidence. It reasons the whole thing out without seeing any tool result yet. For the detective that sounds like: "Here is every lead I'll chase, written out now." Second, the Workers — this layer does no LLM reasoning at all. It just executes the tools. Independent leads run in parallel; a lead that needs an earlier result simply waits for that #E. The detective says: "Assistants — go chase them all." Third, the Solver — one more LLM call that receives every plan and every piece of evidence at once, and synthesizes the final answer. The detective says: "Now let me piece it together." The key insight: only two LLM calls — plan, then solve — no matter how many tools you run.
-->

---
class: slate-deck
---

# The case — cheapest supplier for part X

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:520px"><div class="hd">THE CASE</div>Find the <span class="pen">cheapest supplier</span> for part X in Europe.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PLANNER</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 7h.01M13 12h2m-6 4h.01M13 16h2"/></g></svg>
<span>"Four leads. I'll write them all <b>before I check anything</b>."</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">LEAD #E1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6"/><path d="M4 6v6a8 3 0 0 0 16 0V6"/><path d="M4 12v6a8 3 0 0 0 16 0v-6"/></g></svg>
<span>Query the <b>internal DB</b> for our last-known suppliers of part X and their reference prices.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">LEAD #E2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m.6-3h16.8M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18m1-18a17 17 0 0 1 0 18"/></g></svg>
<span>Web-scrape the <b>three top European vendor sites</b> for part X list prices.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">LEAD #E3</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m3 7l9 6l9-6"/></g></svg>
<span>Email a <b>broker</b> requesting a quote for part X, qty 100, delivered to Germany.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">LEAD #E4</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.2 7a6 7 0 1 0 0 10M13 10H5m0 4h8"/></svg>
<span>Convert any <b>non-EUR</b> prices in <span class="aa-hit">#E1, #E2, #E3</span> to EUR with an FX tool — <span class="sl-dim">a lead that <i>depends</i> on the first three.</span></span>
</div>

</div>

<!--
Let's work a real case: find the cheapest supplier for part X in Europe. The Planner sits down at the board and, in one pass, writes out four leads — all before checking a single thing. Lead #E1: query the internal database for our last-known suppliers of part X and their reference prices. Lead #E2: web-scrape the three top European vendor sites for part X list prices. Lead #E3: email a broker requesting a quote for part X, quantity one hundred, delivered to Germany. And lead #E4: convert any non-EUR prices in #E1, #E2, #E3 to euros using an FX tool. Notice #E4 is a lead that depends on the first three — the Planner declares that dependency up front, as a placeholder, even though it hasn't seen those results yet. That's reasoning without observation, including the dependencies.
-->

---
class: slate-deck
---

# Dispatch — all at once, then solve

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the workers chase the leads; the LLM stays silent until the end</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">WORKERS</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M15 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5h2a2 2 0 0 1 2 2v1M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-2 8v-1a2 2 0 0 1 2-2h2"/></svg>
<span><b>#E1, #E2, #E3 fire in parallel</b> — no LLM is re-called between them. <span class="sl-dim">#E4 waits for those three, then runs.</span></span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">EVIDENCE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 9l2 2l4-4"/></g></svg>
<span>DB: Vendor A <span class="aa-hit">€42/u</span> · scrape: Vendor B <span class="aa-hit">€38/u</span>, Vendor C €51/u · broker: <span class="aa-hit">€44/u</span> · FX converts a USD quote inside #E2.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SOLVER</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h3a1 1 0 0 0 1-1V5a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/></svg>
<span>Takes the <b>whole board</b> — all four plans + all evidence — in one pass: <b>cheapest = Vendor B, €38/u</b>.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:640px"><b>ReAct</b> would have gone DB → read → decide → scrape → read → decide → email → read → … <span class="sl-dim">serially, re-feeding the case file every step.</span></div>
</div>

<!--
Now the workers move. #E1, #E2, and #E3 fire in parallel — and crucially, no LLM is re-called between them. The model is silent while the tools run. #E4, the FX conversion, waits for those three to come back, then runs. The evidence lands: the database says Vendor A at forty-two euros a unit; the scrape says Vendor B at thirty-eight euros and Vendor C at fifty-one; the broker replies forty-four; and the FX tool converts a USD quote that was hiding inside #E2. Now the Solver wakes up — one LLM call — takes the whole board: all four plans plus all the evidence, and concludes: the cheapest is Vendor B, at thirty-eight euros a unit. Contrast that with ReAct, which would have gone: query the database, read the result, decide what's next, scrape, read, decide, email, read — serially, re-feeding the entire case file into the model at every single step.
-->

---
class: slate-deck center
---

# Case solved

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:780px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 9l2 2l4-4"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">FINAL ANSWER</div>
<div style="font-size:1.5rem;margin-top:.3rem"><b>Vendor B, €38/u</b> — the cheapest across <span class="sl-rose">four leads run at once</span>, solved in a single pass.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:840px;margin-left:auto;margin-right:auto">
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">ReAct WAY</div>
<div class="mt-1">DB → read → decide → scrape → read → decide → email → read → solve. <b>N+1 LLM calls</b>, tokens grow ~quadratically.</div>
</div>
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">ReWOO WAY</div>
<div class="mt-1">Plan once → run all in parallel → solve once. <b>2 LLM calls</b>, tokens grow ~linearly — same answer.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:680px">At ten tools, that's an <span class="sl-yellow">~82% drop</span> in LLM calls — and roughly <span class="sl-yellow">half the tokens</span>, averaged over six benchmarks.</div>
</div>

<!--
Case solved. The answer: Vendor B, at thirty-eight euros a unit — the cheapest across four leads that all ran at once, and the Solver concluded it in a single pass. Now compare the two ways of getting there. The ReAct way: query the database, read, decide, scrape, read, decide, email, read, then solve — that's N plus one LLM calls, and because the whole context is re-fed every step, the tokens grow roughly quadratically. The ReWOO way: plan once, run everything in parallel, solve once — just two LLM calls, tokens grow roughly linearly, and you get the same answer. At ten tools, that's about an eighty-two percent drop in LLM calls, and roughly half the tokens, averaged over the paper's six benchmarks.
-->

---
class: slate-deck
---

# Why planning-first wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:920px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="M14.8 9A2 2 0 0 0 13 8h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-1.8-1M12 7v10"/></g></svg><div><b>Fewer tokens</b><div class="sl-dim mt-1" style="font-size:.92rem">context is fed only twice, so cost grows linearly, not quadratically</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 3v7h6l-8 11v-7H5z"/></svg><div><b>Lower latency</b><div class="sl-dim mt-1" style="font-size:.92rem">independent tools fire in parallel, so the case finishes sooner</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 8v8m2 2h6a2 2 0 0 0 2-2v-5"/><path d="m14 14l3-3l3 3"/></g></svg><div><b>True parallelism</b><div class="sl-dim mt-1" style="font-size:.92rem">dependencies are declared up front, so the call graph is a DAG, not a chain</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 18h14M9 9l3 3l-3 3m5 0l3 3l-3 3M3 3v18m0-9h9m6-9l3 3l-3 3M3 6h18"/></svg><div><b>Simpler trace</b><div class="sl-dim mt-1" style="font-size:.92rem">a plan plus a solve is easy to read, replay, and debug</div></div></div></div>
</div>

<!--
So why does planning-first win? Four reasons. One: fewer tokens. The context is fed only twice — to the Planner and to the Solver — so the cost grows linearly with steps, not quadratically like ReAct. Two: lower latency. Independent tools fire in parallel, so the whole case finishes sooner. Three: true parallelism. Because every dependency is declared up front as an #E placeholder, the call graph is a DAG — a directed acyclic graph — not a serial chain; only the leads that truly depend on earlier results have to wait. And four: a simpler trace. A single plan plus a single solve is easy to read, replay, and debug, compared to a long interleaved Thought-Action-Observation log. That's the payoff for giving up mid-run adaptation.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the plan was wrong?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">planning everything up front is powerful — but it has one sharp edge</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m2.7-6.3l12.6 12.6"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">PLAN WAS WRONG</div>
<div class="mt-1"><b>Can't replan mid-run</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">a lead turns out useless — but the remaining workers still run on the stale plan. The wasted calls are already in flight.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">CONFLICTING CLUES</div>
<div class="mt-1"><b>Solver gets confused</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">workers return contradictory results, and the Solver must reconcile them in one pass — with no chance to re-query a source.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12.802 2.165l5.575 2.389c.48.206.863.589 1.07 1.07l2.388 5.574c.22.512.22 1.092 0 1.604l-2.389 5.575c-.206.48-.589.863-1.07 1.07l-5.574 2.388c-.512.22-1.092.22-1.604 0l-5.575-2.389a2.04 2.04 0 0 1-1.07-1.07l-2.388-5.574a2.04 2.04 0 0 1 0-1.604l2.389-5.575c.206-.48.589-.863 1.07-1.07l5.574-2.388a2.04 2.04 0 0 1 1.604 0M12 8v4m0 4h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">ALL-OR-NOTHING</div>
<div class="mt-1"><b>Bad plan propagates</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">a hallucinated or mis-specified plan is executed by every worker, with zero chance to self-correct along the way.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<div><div class="hd">NEXT CASE</div>When <span class="pen">each clue could change the plan</span> — embodied AI, live data, dead leads — that's where ReAct still wins. The next video compares them head-to-head.</div>
</div>
</div>

<!--
ReWOO is powerful — but planning everything up front has one sharp edge: it cannot adapt mid-run. So before we wrap, a common pitfall: what if the plan was wrong? Here are three ways it breaks. First, the plan was wrong: a lead turns out useless, but ReWOO can't replan, so the remaining workers still run on the stale plan and the wasted calls are already in flight. Second, conflicting clues: workers return contradictory results, and the Solver has to reconcile them in a single pass, with no chance to re-query a source. Third, all-or-nothing: a hallucinated or mis-specified plan — wrong tool, wrong query — is executed by every worker, with zero chance to self-correct along the way. So when each clue could genuinely change the plan — embodied AI, live data, dead leads — that's where ReAct still wins. Comparing them head-to-head is the next video.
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
<h1 style="font-size:2.2rem">The whole pattern, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>ReWOO</b> = <span class="sl-yellow">Planner → Workers (parallel) → Solver</span>. Plan the whole case on the board first, dispatch every lead at once, then solve in one pass — reasoning <i>without</i> observation.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">YOUR TURN</div>What task would you batch-plan with ReWOO — and where would you keep ReAct instead? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole pattern on a single card. ReWOO equals Planner, then Workers in parallel, then Solver. Plan the whole case on the board first, dispatch every lead at once, then solve in one pass — reasoning without observation. Quick question for you: what task would you batch-plan with ReWOO, and where would you keep ReAct instead? Drop it in the comments — and if this made ReWOO click, like and subscribe for more AI ideas explained with a good analogy.
-->