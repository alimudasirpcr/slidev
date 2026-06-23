---
theme: default
title: "Agentic Architecture, Explained Like a Restaurant Kitchen"
info: |
  ## Agentic Architecture, Explained Like a Restaurant Kitchen
  The parts that turn a model into a system that actually cooks — taught through a working
  restaurant kitchen. The LLM is the head chef (the deciding brain); tools are the cooking
  stations (the agent's hands); memory is the pantry + recipe book; planning is the order
  ticket; orchestration is the expeditor; guardrails are the health code. The floor-plan
  diagram lands on slide 2, then a contrast (recipe vs kitchen), the six parts, a worked
  margherita-pizza order, the payoff, why it wins, common pitfalls, recap. Slate
  (chalkboard) theme — same as react-detective. Einstein professor = guide; kitchen = agent.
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
<h1 style="font-size:3rem">Agentic architecture, explained like a <span class="sl-rose">restaurant kitchen</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">the parts that turn a model into a system that actually <i>cooks</i></div>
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

<svg viewBox="0 0 200 180" class="aa-kitchen" style="width:160px;height:144px">
<g fill="none" stroke="#F5D27A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
<path d="M12 3c1.918 0 3.52 1.35 3.91 3.151A4 4 0 0 1 18 13.874V21H6v-7.126a4 4 0 1 1 2.092-7.723A4 4 0 0 1 12 3M6.161 17.009L18 17" transform="translate(82 -2) scale(1.5)"/>
<path d="M30 150 Q100 138 170 152"/>
<rect x="40" y="150" width="120" height="14" rx="3"/>
<rect x="46" y="128" width="20" height="22" rx="2"/>
<rect x="78" y="128" width="20" height="22" rx="2"/>
<rect x="110" y="128" width="20" height="22" rx="2"/>
<rect x="140" y="128" width="20" height="22" rx="2"/>
</g>
<text x="100" y="120" text-anchor="middle" font-family="Caveat,cursive" style="font-size:18px;font-weight:700" fill="#E8A98F">kitchen</text>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:640px"><div class="hd">THE ONE IDEA</div>An agentic architecture is a <span class="pen">kitchen</span>: a brain that decides, hands that cook, a pantry that remembers, a ticket that plans, an expeditor that coordinates, and a health code that keeps it safe.</div>
</div>

<!--
Here's another way to understand agentic architecture — the restaurant kitchen analogy. The single idea to hold onto: an agentic architecture is a kitchen — a brain that decides, hands that cook, a pantry that remembers, a ticket that plans, an expeditor that coordinates, and a health code that keeps it safe. Let me walk you through that kitchen.
-->

---
class: slate-deck
---

# The kitchen floor plan

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 440" style="width:720px;height:auto;max-height:460px">
<defs>
<marker id="aa-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
</defs>

<!-- the order ticket (goal) at top -->
<rect x="290" y="8" width="180" height="40" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5" stroke-dasharray="5 4"/>
<text x="380" y="33" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#E8A98F">THE ORDER (your goal)</text>
<line x1="380" y1="48" x2="380" y2="72" stroke="#9DABA2" stroke-width="2" marker-end="url(#aa-a1)"/>

<!-- kitchen rectangle outline (dim) -->
<rect x="40" y="76" width="680" height="320" rx="16" fill="none" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="6 5"/>
<text x="60" y="98" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">the kitchen</text>

<!-- HEAD CHEF center (dim base) -->
<rect x="300" y="190" width="160" height="74" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="380" y="218" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">HEAD CHEF</text>
<text x="380" y="240" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">the model — decides</text>

<!-- STATIONS around edge (dim base) -->
<rect x="70" y="120" width="120" height="54" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="130" y="142" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">GRILL</text>
<text x="130" y="160" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">tool</text>
<rect x="570" y="120" width="120" height="54" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="630" y="142" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">OVEN</text>
<text x="630" y="160" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">tool</text>
<rect x="70" y="280" width="120" height="54" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="130" y="302" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">BLENDER</text>
<text x="130" y="320" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">tool</text>

<!-- PANTRY (dim base) right-mid -->
<rect x="570" y="280" width="120" height="54" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="630" y="302" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">PANTRY</text>
<text x="630" y="320" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">memory</text>

<!-- TICKET RAIL (dim base) above chef -->
<rect x="300" y="110" width="160" height="50" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="380" y="132" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">TICKET RAIL</text>
<text x="380" y="150" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">planning</text>

<!-- EXPEDITOR (dim base) below chef -->
<rect x="300" y="294" width="160" height="50" rx="12" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="380" y="316" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2">EXPEDITOR</text>
<text x="380" y="334" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#7C8A81">orchestration</text>

<!-- HEALTH CODE shield (dim base) corner -->
<path d="M150 358 L150 392 Q150 408 175 414 Q200 408 200 392 L200 358 L175 350 Z" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="175" y="382" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:9px;font-weight:700" fill="#9DABA2">HEALTH</text>
<text x="175" y="396" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:9px;font-weight:700" fill="#9DABA2">CODE</text>

<!-- dim connectors chef->stations -->
<g stroke="#9DABA2" stroke-width="1.4" stroke-dasharray="4 4" fill="none">
<line x1="300" y1="210" x2="190" y2="155"/>
<line x1="460" y1="210" x2="570" y2="155"/>
<line x1="320" y1="264" x2="190" y2="285"/>
<line x1="440" y1="264" x2="570" y2="295"/>
</g>

<!-- step 1: HEAD CHEF lights up -->
<g v-click="1">
<rect x="296" y="186" width="168" height="82" rx="16" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<text x="380" y="218" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">HEAD CHEF</text>
<text x="380" y="240" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">the model — decides</text>
<g transform="translate(388,252)" stroke="#F5D27A" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-7 -2 a3 3 0 0 0 3 3 a3 3 0 0 1-3 3 m3 -6 a3 3 0 0 1 3 3 m-6 0 a3 3 0 0 1-3 -3 m3 6 v2 m-3 -8 v3 m6 0 v3"/></g>
</g>

<!-- step 2: STATIONS (tools) light up -->
<g v-click="2">
<rect x="66" y="116" width="128" height="62" rx="14" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="130" y="142" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">GRILL</text>
<text x="130" y="160" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">tool</text>
<rect x="566" y="116" width="128" height="62" rx="14" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="630" y="142" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">OVEN</text>
<text x="630" y="160" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">tool</text>
<rect x="66" y="276" width="128" height="62" rx="14" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="130" y="302" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">BLENDER</text>
<text x="130" y="320" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">tool</text>
</g>

<!-- step 3: PANTRY (memory) lights up -->
<g v-click="3">
<rect x="566" y="276" width="128" height="62" rx="14" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="630" y="302" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">PANTRY</text>
<text x="630" y="320" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">memory</text>
</g>

<!-- step 4: TICKET RAIL (planning) lights up -->
<g v-click="4">
<rect x="296" y="106" width="168" height="58" rx="14" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="2.6"/>
<text x="380" y="132" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">TICKET RAIL</text>
<text x="380" y="150" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">planning</text>
</g>

<!-- step 5: EXPEDITOR (orchestration) lights up -->
<g v-click="5">
<rect x="296" y="290" width="168" height="58" rx="14" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.6"/>
<text x="380" y="316" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F">EXPEDITOR</text>
<text x="380" y="334" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#F2EFE4">orchestration</text>
</g>

<!-- step 6: HEALTH CODE (guardrails) lights up -->
<g v-click="6">
<path d="M146 354 L146 392 Q146 410 175 416 Q204 410 204 392 L204 354 L175 346 Z" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="2.8"/>
<text x="175" y="382" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:9px;font-weight:700" fill="#E8A98F">HEALTH</text>
<text x="175" y="396" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:9px;font-weight:700" fill="#E8A98F">CODE</text>
<text x="300" y="386" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">guardrails — never serve raw dough</text>
</g>
</svg>
</div>

<!--
Here is the whole kitchen, laid out as a floor plan — and watch each part light up. One goal flows through it: a finished dish. At the center is the head chef — the model, the deciding brain that reads the order and picks what to do next. Around the edge sit the cooking stations — grill, oven, blender. These are the agent's tools, its hands; the model calls them and the kitchen runs them. Off to the side is the pantry and recipe book — the agent's memory. Short-term context is the pass counter; long-term knowledge lives in the store-room. Above the chef is the ticket rail — planning. The chef reads the raw order and decomposes the dish into steps. Below the chef is the expeditor — orchestration. It routes each step to the right station and coordinates the whole service. And over it all is the health code and fire suppression — guardrails, the safety limits on what may be served. That's the whole architecture.
-->

---
class: slate-deck
---

# A recipe vs a kitchen

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">why a model alone isn't enough — you need the whole kitchen</div>

<div class="grid grid-cols-2 gap-8 mt-5" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center;min-height:240px">
<div class="flex justify-center" style="margin-bottom:.4rem">
<svg viewBox="0 0 24 24" width="74" height="74" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m3 0v18m4-14h2m-2 4h2"/></g></svg>
</div>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A RECIPE (a model alone)</div>
<div class="sl-rose mt-1" style="font-size:1.2rem">Instructions on a page</div>
<div class="mt-1" style="font-size:.92rem">It can <b>describe</b> a margherita pizza beautifully — the dough, the sauce, the basil — and never actually make one. It can only generate text.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center;min-height:240px">
<div class="flex justify-center" style="margin-bottom:.4rem">
<svg viewBox="0 0 24 24" width="74" height="74" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 3v12h-5c-.023-3.681.184-7.406 5-12m0 12v6h-1v-3M8 4v17M5 4v3a3 3 0 1 0 6 0V4"/></svg>
</div>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A KITCHEN (an architecture)</div>
<div class="sl-yellow mt-1" style="font-size:1.2rem">Actually cooks</div>
<div class="mt-1" style="font-size:.92rem">The recipe plus a <b>chef</b>, <b>stations</b>, a <b>pantry</b>, an <b>expeditor</b>, and a <b>health code</b> — that's what turns instructions into a finished dish.</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:760px"><b>A model alone can't act</b> &nbsp;→&nbsp; <b>the whole architecture is what cooks</b></div>
</div>

<!--
So why do you need all of this? Here's the contrast. A recipe alone can't cook — it's just instructions on a page. A model by itself only generates text; it can describe a margherita pizza beautifully, the dough, the sauce, the basil, and never actually make one. A kitchen, by contrast, actually cooks. The recipe plus a chef, stations, a pantry, an expeditor, and a health code — that's what turns instructions into a finished dish. That's the whole shift: a model alone can't act; the whole architecture is what cooks.
-->

---
class: slate-deck
---

# Six parts of the kitchen

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">each part of the architecture maps to one part of the kitchen</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15.5 13a3.5 3.5 0 0 0-3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1-7 0v-1.8"/><path d="M17.5 16a3.5 3.5 0 0 0 0-7H17M19 9.3V6.5a3.5 3.5 0 0 0-7 0M6.5 16a3.5 3.5 0 0 1 0-7H7M5 9.3V6.5a3.5 3.5 0 0 1 7 0v10"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">HEAD CHEF</div>
<div class="mt-1"><b>The model — the brain</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">interprets the goal, picks the next action.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4"/><path d="M12 8L7 3L3 7l5 5M7 8L5.5 9.5M16 12l5 5l-4 4l-5-5m4 1l-1.5 1.5"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">COOKING STATIONS</div>
<div class="mt-1"><b>Tools / actions</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">callable functions the model invokes.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2m2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">PANTRY</div>
<div class="mt-1"><b>Memory</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">short-term context + long-term knowledge.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 7h.01M13 12h2m-6 4h.01M13 16h2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">TICKET RAIL</div>
<div class="mt-1"><b>Planning</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">decompose the goal into sub-steps.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">EXPEDITOR</div>
<div class="mt-1"><b>Orchestration</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">routes steps, coordinates the stations.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:168px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">HEALTH CODE</div>
<div class="mt-1"><b>Guardrails</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">limits on what may be served / done.</div>
</div>
</div>

</div>

<!--
Let's name the six parts, one card each. First, the head chef — the model, the brain. It interprets the goal and picks the next action. In the kitchen, that's the chef who decides what to cook next. Second, the cooking stations — tools. Callable functions the model invokes; in the kitchen, the grill, oven, and blender are the chef's hands. Third, the pantry — memory. Short-term context plus long-term knowledge; in the kitchen, the pass counter holds what's happening now, and the store-room holds the past. Fourth, the ticket rail — planning. The goal is decomposed into sub-steps; in the kitchen, the chef reads the order and breaks the dish down. Fifth, the expeditor — orchestration. It routes each step and coordinates the stations; in the kitchen, it calls out the orders and tracks the pass. And sixth, the health code — guardrails. Limits on what may be served or done; in the kitchen, never serve raw dough, and the fire suppression kicks in when needed.
-->

---
class: slate-deck
---

# Order in — make a margherita pizza

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">THE ORDER</div>Make a <span class="pen">margherita pizza</span> — dough, sauce, basil, mozzarella, baked.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">TICKET</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 7h.01M13 12h2m-6 4h.01M13 16h2"/></g></svg>
<span>The head chef reads the order and decomposes it: <b>fetch dough, sauce, basil &amp; mozzarella → stretch → top → bake → check doneness → plate</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CHEF DECIDES</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15.5 13a3.5 3.5 0 0 0-3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1-7 0v-1.8"/><path d="M17.5 16a3.5 3.5 0 0 0 0-7H17M19 9.3V6.5a3.5 3.5 0 0 0-7 0M6.5 16a3.5 3.5 0 0 1 0-7H7M5 9.3V6.5a3.5 3.5 0 0 1 7 0v10"/></g></svg>
<span>The chef reasons over the plan and picks the first action: <b>"I need ingredients — fetch them from the pantry."</b></span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PANTRY FETCH</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2m2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4"/></svg>
<span>The chef calls the pantry tool (memory lookup) for <span class="aa-hit">basil</span>, <span class="aa-hit">mozzarella</span>, <span class="aa-hit">dough</span> — the pantry returns the ingredients.</span>
</div>

</div>

<!--
Let's cook something. The order: make a margherita pizza. Step one, the ticket — the head chef reads the order and decomposes it: fetch dough, sauce, basil and mozzarella, stretch, top, bake, check doneness, plate. Step two, the chef decides — it reasons over the plan and picks the first action: I need ingredients, so I'll fetch them from the pantry. Step three, the pantry fetch — the chef calls the pantry tool, a memory lookup, for basil, mozzarella, and dough, and the pantry returns the ingredients. That's the observation back to the chef.
-->

---
class: slate-deck
---

# Cook, route, check, serve

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the order completes — and every step is logged</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">GRILL STATION</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4"/><path d="M12 8L7 3L3 7l5 5M7 8L5.5 9.5M16 12l5 5l-4 4l-5-5m4 1l-1.5 1.5"/></g></svg>
<span>The chef calls the <b>grill station</b> (a tool — the bake function) and passes the assembled pizza. The grill returns a cooked-pizza observation.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">EXPEDITOR</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg>
<span>The expeditor <b>routes each step</b> — ingredients to the pantry, baking to the grill — and tracks every sub-task. If a step fails, it routes a re-bake.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">HEALTH CHECK</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<span>Before it goes out, the health-code check verifies doneness — <b>never serve raw dough</b>. If it's underbaked, the guardrail blocks the pass and sends it back.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DISH OUT</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 21.5c-3.04 0-5.952-.714-8.5-1.983L12 3l8.5 16.517A19.1 19.1 0 0 1 12 21.5"/><path d="M5.38 15.866a14.94 14.94 0 0 0 6.815 1.634a14.94 14.94 0 0 0 6.502-1.479M13 11.01V11m-2 3v-.01"/></g></svg>
<span>All sub-tasks done, guardrail passed — the orchestrator sends the <b>finished margherita</b> out the pass. And every step was logged to the <b>kitchen ledger</b>.</span>
</div>

</div>

<!--
Now the cooking happens. Step four, the grill station — the chef calls the grill, a tool, the bake function, and passes the assembled pizza. The grill returns a cooked-pizza observation. Step five, the expeditor — it routes each step, ingredients to the pantry and baking to the grill, and tracks that every sub-task completed; if a step fails, it routes a re-bake. Step six, the health check — before the dish goes out, the health-code check verifies doneness. Never serve raw dough. If the pizza is underbaked, the guardrail blocks the pass and sends it back for another cycle. Step seven, dish out — all sub-tasks done, guardrail passed, the orchestrator sends the finished margherita out the pass. And every step was logged to the kitchen ledger — that's the audit trail.
-->

---
class: slate-deck center
---

# The payoff

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:820px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 21.5c-3.04 0-5.952-.714-8.5-1.983L12 3l8.5 16.517A19.1 19.1 0 0 1 12 21.5"/><path d="M5.38 15.866a14.94 14.94 0 0 0 6.815 1.634a14.94 14.94 0 0 0 6.502-1.479M13 11.01V11m-2 3v-.01"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">A MODEL + AN ARCHITECTURE</div>
<div style="font-size:1.45rem;margin-top:.3rem">A <b>model</b> plus an <b>architecture</b> = an agent that <span class="sl-yellow">actually delivers</span>.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:860px;margin-left:auto;margin-right:auto">
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">MODEL + PROMPT</div>
<div class="mt-1">describes a margherita pizza <b>beautifully</b> — and never makes one. No hands, no pantry, no plan.</div>
</div>
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">MODEL + ARCHITECTURE</div>
<div class="mt-1">the same brain, now with hands that cook, a pantry that remembers, a ticket that plans, an expeditor that coordinates, a health code that keeps it safe — and it <b>delivers the dish</b>.</div>
</div>
</div>

<!--
So what's the payoff? A model plus an architecture equals an agent that actually delivers. Compare the two. A model plus a prompt can describe a margherita pizza beautifully and never make one — it has no hands, no pantry, no plan. A model plus an architecture is the same brain, now with hands that cook, a pantry that remembers, a ticket that plans, an expeditor that coordinates, and a health code that keeps it safe — and it delivers the dish. That difference is the whole point of the architecture.
-->

---
class: slate-deck
---

# Why the architecture wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:920px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-4-2z"/><path d="M12 4v2.5a.5.5 0 0 1-.5.5a1.5 1.5 0 0 0 0 3a.5.5 0 0 1 .5.5V12m0 0v1.5a.5.5 0 0 0 .5.5a1.5 1.5 0 0 1 0 3a.5.5 0 0 0-.5.5V20m8-8h-2.5a.5.5 0 0 1-.5-.5a1.5 1.5 0 0 0-3 0a.5.5 0 0 1-.5.5H12m0 0h-1.5a.5.5 0 0 0-.5.5a1.5 1.5 0 0 1-3 0a.5.5 0 0 0-.5-.5H4"/></g></svg><div><b>Composable</b><div class="sl-dim mt-1" style="font-size:.92rem">each part does one job — you assemble them into a working kitchen</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 10H3l4-4m0 8h14l-4 4"/></svg><div><b>Swappable</b><div class="sl-dim mt-1" style="font-size:.92rem">swap the chef (the model) without rebuilding the kitchen — or one tool without touching the brain</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg><div><b>Safe by design</b><div class="sl-dim mt-1" style="font-size:.92rem">guardrails stop unsafe autonomy — the health code never lets raw chicken out the pass</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8v4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></g></svg><div><b>Observable</b><div class="sl-dim mt-1" style="font-size:.92rem">every step is traced to the kitchen ledger — you can re-read exactly how the dish was made</div></div></div></div>
</div>

<!--
Why does the architecture win? Four reasons. One: it's composable — each part does one job, and you assemble them into a working kitchen. Two: it's swappable — swap the chef, the model, without rebuilding the kitchen, or swap one tool without touching the brain. Three: it's safe by design — guardrails stop unsafe autonomy; the health code never lets raw chicken out the pass. And four: it's observable — every step is traced to the kitchen ledger, so you can re-read exactly how the dish was made.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What's missing from the kitchen?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the architecture is only as good as its parts — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2m2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">MISSING MEMORY</div>
<div class="mt-1"><b>Forgets the order mid-service</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">as the task grows, context rots — the agent loses the goal halfway through and forgets earlier steps.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10.941c2.333-3.308.167-7.823-1-8.941c0 3.395-2.235 5.299-3.667 6.706C5.903 10.114 5 12 5 14.294C5 17.998 8.134 21 12 21s7-3.002 7-6.706c0-1.712-1.232-4.403-2.333-5.588c-2.084 3.353-3.257 3.353-4.667 2.235"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">NO GUARDRAILS</div>
<div class="mt-1"><b>Serves raw chicken</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">unsafe autonomy with no limits — deletes files, sends emails, spends money, runs unbounded loops.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4"/><path d="M12 8L7 3L3 7l5 5M7 8L5.5 9.5M16 12l5 5l-4 4l-5-5m4 1l-1.5 1.5"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">TOOLS NOT WIRED</div>
<div class="mt-1"><b>Chef has no grill</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">the agent can only talk, never act — or tools are poorly described, so it calls the wrong one.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<div><div class="hd">NEXT SERVICE</div>Wiring the kitchen right — <span class="pen">tool design, memory &amp; guardrails</span> — is a whole topic of its own. That's the next video.</div>
</div>
</div>

<!--
But the architecture is only as good as its parts. So before we wrap, a common pitfall: what's missing from the kitchen? Three ways it breaks. First, missing memory — the cook forgets the order mid-service. As the task grows, context rots, the agent loses the goal halfway through and forgets earlier steps. Second, no guardrails — it serves raw chicken. That's unsafe autonomy with no limits: the agent deletes files, sends emails, spends money, or runs unbounded loops with no cap. Third, tools not wired — the chef has no grill. The agent can only talk, never act; or worse, the tools exist but are poorly described, so it calls the wrong one and fails silently. Wiring the kitchen right — tool design, memory, and guardrails — is a whole topic of its own. That's the next video.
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
<h1 style="font-size:2.2rem">The whole architecture, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>Agentic architecture</b> = a <span class="sl-yellow">brain that decides</span>, <span class="sl-yellow">hands that cook</span>, a <span class="sl-yellow">pantry that remembers</span>, a <span class="sl-yellow">ticket that plans</span>, an <span class="sl-rose">expeditor that coordinates</span>, and a <span class="sl-rose">health code that keeps it safe</span>. The model alone is just a recipe; the architecture is the kitchen.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">YOUR TURN</div>Which part of the kitchen is your project missing? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole architecture on a single card. Agentic architecture equals a brain that decides, hands that cook, a pantry that remembers, a ticket that plans, an expeditor that coordinates, and a health code that keeps it safe. The model alone is just a recipe; the architecture is the kitchen. Quick question for you: which part of the kitchen is your project missing? Drop it in the comments — and if this made agentic architecture click, like and subscribe for more AI ideas explained with a good analogy.
-->