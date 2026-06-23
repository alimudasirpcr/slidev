---
theme: default
title: "BabyAGI, Explained Like a Gardener"
info: |
  ## BabyAGI, Explained Like a Gardener with a Self-Seeding Plot
  BabyAGI (Yohei Nakajima, 2023) taught as a gardener tending a self-seeding plot: decide
  the next seed, prioritize the bed, tend that one plant, and watch it drop new seeds
  that refill the bed — the minimalist create → prioritize → execute loop that writes its
  own to-do list. The garden loop lands on slide 2 immediately, then the contrast, the
  three functions, a worked newsletter example, the payoff, why it wins, and the pitfalls.
  Slate (chalkboard) theme — same as react-detective & vectors. Einstein professor = guide.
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
<h1 style="font-size:3rem">BabyAGI, explained like a <span class="sl-rose">gardener</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">the minimalist <span class="sl-yellow">create → prioritize → execute</span> loop — a to-do list that writes itself</div>
</div>

<div class="mt-6 flex justify-center items-end gap-12">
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

<svg viewBox="0 0 170 200" style="width:148px;height:174px">
<g fill="none" stroke="#F2EFE4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<path d="M40 112 L46 162 Q85 170 124 162 L130 112 Z"/>
<path d="M34 106 Q85 98 136 106"/>
<path d="M85 106 L85 58"/>
<path d="M85 66 Q58 54 48 34 Q70 38 85 62"/>
<path d="M85 66 Q112 54 122 34 Q100 38 85 62"/>
</g>
<circle cx="85" cy="102" r="3.6" fill="#F5D27A"/>
<path d="M60 44 q-2 -10 6 -16" fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round"/>
<path d="M110 44 q2 -10 -6 -16" fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round"/>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>BabyAGI is a <span class="pen">gardener</span>: decide the next seed, prioritize the bed, tend it — and watch it drop <b>new seeds</b> that refill the bed. A self-writing to-do list, looped.</div>
</div>

<!--
Here's another way to understand BabyAGI — Yohei Nakajima's minimalist autonomous agent — through the gardener analogy. The single idea to hold onto: BabyAGI is a gardener. It decides the next seed to plant, prioritizes the bed, tends that one plant — and then watches the tended plant drop new seeds that refill the bed. It's a self-writing to-do list, looped. Let me show you that garden loop straight away.
-->

---
class: slate-deck
---

# The gardener's loop

<div class="flex justify-center mt-1">
<svg viewBox="0 0 740 350" style="width:720px;height:auto;max-height:430px">
<defs>
<marker id="bg-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="bg-a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="bg-a3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>

<!-- objective banner -->
<rect x="235" y="8" width="270" height="42" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5"/>
<text x="370" y="33" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#E8A98F">THE GARDEN — your objective</text>
<line x1="370" y1="50" x2="370" y2="86" stroke="#9DABA2" stroke-width="2" marker-end="url(#bg-a1)"/>

<!-- base nodes (dim) -->
<rect x="40" y="92" width="190" height="138" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<svg x="111" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#9DABA2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></svg>
<text x="135" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#9DABA2">CREATE</text>
<text x="135" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">pick the next seed</text>
<text x="135" y="218" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">task creation agent</text>

<rect x="275" y="92" width="190" height="138" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<svg x="346" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#9DABA2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m14 9l3-3l3 3M5 5.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zm0 9a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zM17 6v12"/></svg>
<text x="370" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#9DABA2">PRIORITIZE</text>
<text x="370" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">reorder the bed</text>
<text x="370" y="218" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">prioritization agent</text>

<rect x="510" y="92" width="190" height="138" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<svg x="581" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#9DABA2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m17 4l3 3m-1.5-1.5l-8 8m-2.224-2.216l4.44 4.44a.97.97 0 0 1 0 1.369l-2.704 2.704a4.108 4.108 0 0 1-5.809-5.81l2.704-2.703a.97.97 0 0 1 1.37 0z"/></svg>
<text x="605" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#9DABA2">EXECUTE</text>
<text x="605" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">tend that one plant</text>
<text x="605" y="218" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">execution agent</text>

<!-- dim flow arrows -->
<line x1="232" y1="161" x2="271" y2="161" stroke="#9DABA2" stroke-width="2" marker-end="url(#bg-a1)"/>
<line x1="467" y1="161" x2="506" y2="161" stroke="#9DABA2" stroke-width="2" marker-end="url(#bg-a1)"/>

<!-- step 1: CREATE highlighted -->
<g v-click="1">
<rect x="37" y="89" width="196" height="144" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<svg x="111" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#F5D27A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></svg>
<text x="135" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#F5D27A">CREATE</text>
<text x="135" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">pick the next seed</text>
</g>
<!-- step 2: PRIORITIZE highlighted -->
<g v-click="2">
<rect x="272" y="89" width="196" height="144" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<svg x="346" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#F5D27A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m14 9l3-3l3 3M5 5.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zm0 9a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zM17 6v12"/></svg>
<text x="370" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#F5D27A">PRIORITIZE</text>
<text x="370" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">reorder the bed</text>
</g>
<!-- step 3: EXECUTE highlighted -->
<g v-click="3">
<rect x="507" y="89" width="196" height="144" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<svg x="581" y="106" width="48" height="48" viewBox="0 0 24 24"><path fill="none" stroke="#F5D27A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m17 4l3 3m-1.5-1.5l-8 8m-2.224-2.216l4.44 4.44a.97.97 0 0 1 0 1.369l-2.704 2.704a4.108 4.108 0 0 1-5.809-5.81l2.704-2.703a.97.97 0 0 1 1.37 0z"/></svg>
<text x="605" y="178" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700;letter-spacing:1.5px" fill="#F5D27A">EXECUTE</text>
<text x="605" y="200" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">tend that one plant</text>
</g>
<!-- step 4: new seeds -> loop -->
<g v-click="4">
<path d="M605 236 C 605 312 135 312 135 236" fill="none" stroke="#E8A98F" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#bg-a2)"/>
<text x="370" y="306" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F">NEW SEEDS → LOOP AGAIN</text>
<text x="370" y="324" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">the result of the tended plant drops follow-up tasks</text>
</g>
</svg>
</div>

<!--
Here is the whole BabyAGI loop, mapped to our gardener — and watch each station light up. It all starts with the objective: the kind of garden you want. First, the gardener looks at what's already grown and decides the next seed to plant — that's CREATE, the task-creation agent. Then they reorder the bed by what matters most right now — that's PRIORITIZE, the prioritization agent. Then they tend that one top plant — that's EXECUTE, the execution agent. And the magic: tending that plant drops new seeds — the completed task's result suggests follow-up tasks, which fall back into the bed, and the gardener loops. Create, prioritize, execute — around and around, the garden growing toward the objective one plant at a time. The rest of this deck just unpacks that picture.
-->

---
class: slate-deck
---

# Two kinds of to-do list

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 220" style="width:170px;height:156px">
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<rect x="40" y="18" width="160" height="186" rx="6"/>
<line x1="40" y1="52" x2="200" y2="52"/>
<circle cx="58" cy="35" r="4"/><line x1="72" y1="35" x2="180" y2="35"/>
<line x1="58" y1="80" x2="180" y2="80"/>
<line x1="58" y1="108" x2="180" y2="108"/>
<line x1="58" y1="136" x2="180" y2="136"/>
<line x1="58" y1="164" x2="140" y2="164"/>
<path d="M58 184 l4 4 l8 -10" stroke="#F2EFE4"/>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A FIXED CHECKLIST</div>
<div class="sl-rose" style="font-size:1.2rem">Written once, never changes</div>
<div class="mt-1" style="font-size:.92rem">Every task is set at the start. When the world shifts, the list doesn't — you finish it and you're <b>done</b>, whether or not the goal is reached.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 220" style="width:170px;height:156px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 196 Q120 188 210 198"/>
<ellipse cx="58" cy="178" rx="6" ry="4" transform="rotate(-15 58 178)"/>
<ellipse cx="96" cy="184" rx="6" ry="4" transform="rotate(-15 96 184)"/>
<ellipse cx="148" cy="182" rx="6" ry="4" transform="rotate(-15 148 182)"/>
<ellipse cx="188" cy="186" rx="6" ry="4" transform="rotate(-15 188 186)"/>
<path d="M86 178 L86 132"/>
<path d="M86 142 Q60 130 52 110 Q74 114 86 138"/>
<path d="M86 142 Q112 130 120 110 Q98 114 86 138"/>
<path d="M150 180 L150 120"/>
<path d="M150 132 Q126 122 120 104 Q138 106 150 128"/>
</g>
<circle cx="120" cy="60" r="6" fill="#F5D27A"/>
<path d="M120 54 q-2 -14 8 -20" fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round"/>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A SELF-SEEDING GARDEN</div>
<div class="sl-yellow" style="font-size:1.2rem">Grows its own next steps</div>
<div class="mt-1" style="font-size:.92rem">Each completed task <b>drops new seeds</b> — follow-up tasks the agent invents from the result. The list rewrites itself toward the goal.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:740px"><b>A list you finish</b> &nbsp;→&nbsp; <b>a list that keeps writing itself</b></div>
</div>

<!--
So why does that loop matter? Because there are really two kinds of to-do list. Think of a normal checklist — every task written once, at the start, and it never changes. You finish it and you're done, whether or not you actually reached the goal. BabyAGI, by contrast, is a self-seeding garden. Each completed task drops new seeds — follow-up tasks the agent invents from the result — so the list rewrites itself, growing toward the goal. That's the whole shift: from a list you finish, to a list that keeps writing itself.
-->

---
class: slate-deck
---

# Three functions, on repeat

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">every cycle the gardener runs is the same three functions</div>

<div class="grid grid-cols-3 gap-5 mt-7" style="max-width:960px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">CREATE</div>
<div class="mt-1"><b>Pick the next seed</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Given the objective and the last result, the task-creation agent proposes the next follow-up tasks.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">gardener:</span> "the <span class="sl-rose">finished draft</span> suggests three new jobs."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14 9l3-3l3 3M5 5.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zm0 9a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zM17 6v12"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">PRIORITIZE</div>
<div class="mt-1"><b>Reorder the bed</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">The prioritization agent re-ranks the pending tasks so the most relevant one is next.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">gardener:</span> "<span class="sl-rose">water the seedling</span> before <span class="sl-rose">pruning the hedge</span>."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 4l3 3m-1.5-1.5l-8 8m-2.224-2.216l4.44 4.44a.97.97 0 0 1 0 1.369l-2.704 2.704a4.108 4.108 0 0 1-5.809-5.81l2.704-2.703a.97.97 0 0 1 1.37 0z"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">EXECUTE</div>
<div class="mt-1"><b>Tend that one plant</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">The execution agent completes the top task with the LLM, producing a result that feeds the next step.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">gardener:</span> "now <span class="sl-rose">actually write issue 1</span>."</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="aa-loop">↻ &nbsp;each result drops new seeds — repeat toward the objective</div>
</div>

<!--
Let's name the three functions the gardener repeats. First, CREATE: given the objective and the last result, the task-creation agent proposes the next follow-up tasks — for the gardener, "the finished draft suggests three new jobs." Second, PRIORITIZE: the prioritization agent re-ranks the pending tasks so the most relevant one is next — "water the seedling before pruning the hedge." Third, EXECUTE: the execution agent completes the top task with the LLM, producing a result — "now actually write issue one." And the key: each result drops new seeds, so the gardener keeps looping toward the objective. That's the entire engine — three functions, on repeat.
-->

---
class: slate-deck
---

# Cycle 1 — the newsletter

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">THE OBJECTIVE</div>Grow a newsletter on AI tools.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CREATE 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></svg>
<span>From the objective, three first seeds: <b>pick a platform</b>, <b>draft issue 1</b>, <b>find 10 subscribers</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PRIORITIZE 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14 9l3-3l3 3M5 5.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zm0 9a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zM17 6v12"/></svg>
<span>Reorder the bed — <b>draft issue 1</b> goes first, because content is the prerequisite for everything else.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">EXECUTE 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 4l3 3m-1.5-1.5l-8 8m-2.224-2.216l4.44 4.44a.97.97 0 0 1 0 1.369l-2.704 2.704a4.108 4.108 0 0 1-5.809-5.81l2.704-2.703a.97.97 0 0 1 1.37 0z"/></svg>
<span>The execution agent <span class="aa-hit">writes issue 1</span> — the result is stored so the next cycle can read it.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="aa-loop">↻ &nbsp;issue 1 is done — now it drops new seeds</div>
</div>

<!--
Let's run a real cycle. The objective: grow a newsletter on AI tools. CREATE one — from the objective, the agent plants three first seeds: pick a platform, draft issue one, find ten subscribers. PRIORITIZE one — it reorders the bed, putting draft issue one first, because content is the prerequisite for everything else. EXECUTE one — the execution agent writes issue one, and that result is stored so the next cycle can read it. Issue one is done — and that result is about to drop new seeds.
-->

---
class: slate-deck
---

# Cycle 2 — the plot keeps growing

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">RESULT CARRIED OVER</div>issue 1 is <span class="pen">written &amp; stored</span></div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CREATE 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></svg>
<span>The finished draft drops new seeds: <b>edit issue 1</b>, <b>schedule the send</b>, <b>plan issue 2</b>, <b>set up a landing page</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PRIORITIZE 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14 9l3-3l3 3M5 5.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zm0 9a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5zM17 6v12"/></svg>
<span>Reorder — <b>edit issue 1</b> on top, since you polish before you send.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">EXECUTE 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 4l3 3m-1.5-1.5l-8 8m-2.224-2.216l4.44 4.44a.97.97 0 0 1 0 1.369l-2.704 2.704a4.108 4.108 0 0 1-5.809-5.81l2.704-2.703a.97.97 0 0 1 1.37 0z"/></svg>
<span>The agent <span class="aa-hit">edits issue 1</span> — which itself drops more seeds: proofread, add a subscribe link, draft social posts.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:560px"><b>The to-do list writes itself</b> — the newsletter grows one plant at a time.</div>
</div>

<!--
The result from cycle one feeds straight into cycle two. CREATE two — the finished draft drops new seeds: edit issue one, schedule the send, plan issue two, set up a landing page. PRIORITIZE two — edit issue one goes on top, since you polish before you send. EXECUTE two — the agent edits issue one, which itself drops more seeds: proofread, add a subscribe link, draft social posts. Each cycle, the completed task's result generates the next batch of tasks — so the to-do list writes itself, and the newsletter grows one plant at a time, toward "grow a newsletter on AI tools." It keeps going until you stop it, since there is no built-in exit.
-->

---
class: slate-deck center
---

# The payoff

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:780px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3m0 2a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3m0 5V10"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">BABYAGI IN ONE LINE</div>
<div style="font-size:1.5rem;margin-top:.3rem">A <b>tiny loop</b> — <span class="sl-yellow">create → prioritize → execute</span> — that <span class="sl-rose">runs itself</span> toward a goal.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">A FIXED PLAN</div>
<div class="mt-1">you <b>write every task up front</b>, then grind through it — even if the goal moves.</div>
</div>
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">BABYAGI</div>
<div class="mt-1">you give a <b>goal and one seed</b>, and the loop <b>grows the rest</b> from each result.</div>
</div>
</div>

<!--
Here's the payoff. BabyAGI in one line: a tiny loop — create, prioritize, execute — that runs itself toward a goal. Compare the two ways. A fixed plan means you write every task up front, then grind through it — even if the goal moves underneath you. BabyAGI means you give a goal and one seed, and the loop grows the rest of the list from each result. That difference — a plan you author, versus a plan that grows itself — is the whole point of BabyAGI.
-->

---
class: slate-deck
---

# Why this tiny loop wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 8l-4 4l4 4m10-8l4 4l-4 4M14 4l-4 16"/></svg><div><b>Radically minimal</b><div class="sl-dim mt-1" style="font-size:.92rem">three functions, roughly a hundred lines of Python — readable end to end.</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zm6-4v2m-3 8v9m6-9v9M5 16l4-2m6 0l4 2M9 18h6M10 8v.01M14 8v.01"/></svg><div><b>Self-directing</b><div class="sl-dim mt-1" style="font-size:.92rem">no human re-planning — the agent writes its own next to-do from each result.</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2m0-12a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2M9 18a6 6 0 0 1 6-6a6 6 0 0 1-6-6a6 6 0 0 1-6 6a6 6 0 0 1 6 6"/></svg><div><b>Emergent planning</b><div class="sl-dim mt-1" style="font-size:.92rem">the plan isn't designed up front — it appears, step by step, out of the results.</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg><div><b>Easy to grasp</b><div class="sl-dim mt-1" style="font-size:.92rem">three named functions and one loop — read it once and you understand the whole agent.</div></div></div></div>
</div>

<!--
So why does this tiny loop win? Four reasons. One: it's radically minimal — three functions, roughly a hundred lines of Python, readable end to end. Two: it's self-directing — no human re-planning, the agent writes its own next to-do from each result. Three: emergent planning — the plan isn't designed up front, it appears step by step out of the results. And four: it's easy to grasp — three named functions and one loop, read it once and you understand the whole agent. That's the power of doing less, in a loop.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the garden grows the wrong way?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the loop is only as good as the seeds it drops — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9V8a3 3 0 0 1 6 0v1M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1-10 0v-3a6 6 0 0 1 1-3m-5 4h4m10 0h4m-9 7v-6m-8 5l3.35-2M20 19l-3.35-2M4 7l3.75 2.4M20 7l-3.75 2.4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WEED TAKEOVER</div>
<div class="mt-1"><b>Task explosion</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">each cycle spawns low-value tangential subtasks — the bed fills with weeds that crowd out the real goal.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.828 9.172a4 4 0 1 0 0 5.656A10 10 0 0 0 12 12a10 10 0 0 1 2.172-2.828a4 4 0 1 1 0 5.656A10 10 0 0 1 12 12a10 10 0 0 0-2.172-2.828"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">NO STOPPING</div>
<div class="mt-1"><b>Never finishes</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">no built-in "done" or "good enough" — it keeps planting forever, burning cost unless you cap or stop it.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0m-4 14h4.5c.71 0 1.372-.212 1.924-.576m1.545-2.459A3.5 3.5 0 0 0 16.5 12h-.499m-4 0H8.5a3.5 3.5 0 0 1-2.477-5.972M8.5 5H12M3 3l18 18"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">DRIFT</div>
<div class="mt-1"><b>Wanders off-goal</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">each new seed comes from the last result, so small off-goal steps compound — the plot drifts from the objective.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg>
<div><div class="hd">NEXT</div>Pruning the bed — <span class="pen">task pruning, stopping conditions &amp; re-grounding</span> — is a whole garden of its own. That's the next video.</div>
</div>
</div>

<!--
BabyAGI is elegant — but it's only as good as the seeds it drops. So before we wrap, a common pitfall: what if the garden grows the wrong way? Here are three ways the loop breaks. First, weed takeover: each cycle spawns low-value tangential subtasks, so the bed fills with weeds that crowd out the real goal — a documented failure mode of task-driven loops. Second, no stopping: there's no built-in "done" or "good enough," so it keeps planting forever, burning cost unless you cap or stop it. Third, drift: each new seed comes from the last result rather than the original objective, so small off-goal steps compound and the plot wanders from what you actually asked for. Pruning the bed — task pruning, stopping conditions, and re-grounding on the objective — is a whole garden of its own. That's the next video.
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
<h1 style="font-size:2.2rem">The whole agent, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>BabyAGI</b> = <span class="sl-yellow">create → prioritize → execute</span>, looped. Decide the next seed, reorder the bed, tend the top plant — and let its result drop the next seeds. A self-writing to-do list.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>What goal would you hand a gardener-agent — and what's the first seed? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole agent on a single card. BabyAGI equals create, prioritize, execute, looped. Decide the next seed, reorder the bed, tend the top plant — and let its result drop the next seeds. A self-writing to-do list. That's it. Quick question for you: what goal would you hand a gardener-agent, and what's the first seed you'd plant? Drop it in the comments — and if this made BabyAGI click, like and subscribe for more AI ideas explained with a good analogy.
-->