---
theme: default
title: "Agentic Automation, Explained Like a Self-Driving Fleet"
info: |
  ## Agentic Automation, Explained Like a Self-Driving Fleet
  Agentic automation taught through the self-driving-fleet analogy: traditional RPA is a conveyor
  belt — fast and reliable while nothing changes, but it jams the instant a step moves. An agentic
  system is a fleet of self-driving delivery cars — you give the goal, the agents route themselves,
  reroute around exceptions, use tools (GPS, phone the customer), and finish the job end-to-end
  without a human reprogramming the path. The conveyor-jam vs fleet-reroute diagram lands on slide 2,
  then the invoice worked example, the payoff, why it wins, and the pitfalls. Slate (chalkboard)
  theme — same as react-detective. Einstein professor = the shared guide.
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
<h1 style="font-size:3rem">Agentic automation, explained like a <span class="sl-rose">self-driving fleet</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">from a fixed <i>conveyor belt</i> to <i>goal-driven agents</i> that reroute</div>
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

<svg viewBox="0 0 240 220" style="width:200px;height:182px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M10 150 Q120 138 230 158"/>
<rect x="58" y="120" width="46" height="28" rx="5"/>
<path d="M58 124 L81 104 L104 124"/>
<line x1="81" y1="104" x2="81" y2="120"/>
<circle cx="70" cy="150" r="6"/>
<circle cx="92" cy="150" r="6"/>
<rect x="150" y="120" width="46" height="28" rx="5"/>
<path d="M150 124 L173 104 L196 124"/>
<line x1="173" y1="104" x2="173" y2="120"/>
<circle cx="162" cy="150" r="6"/>
<circle cx="184" cy="150" r="6"/>
<circle cx="200" cy="54" r="15"/>
<line x1="200" y1="28" x2="200" y2="18"/><line x1="222" y1="54" x2="232" y2="54"/><line x1="216" y1="38" x2="224" y2="30"/><line x1="216" y1="70" x2="224" y2="78"/><line x1="178" y1="54" x2="168" y2="54"/>
</g>
<path d="M197 60 L197 84 L208 80 L208 60" fill="#F5D27A" stroke="none"/>
<line x1="200" y1="84" x2="200" y2="150" stroke="#F5D27A" stroke-width="2.4" stroke-dasharray="4 4"/>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>Agentic automation swaps the <span class="pen">conveyor belt</span> for a <b>self-driving fleet</b>: give a <b>goal</b>, let the agents <b>reroute</b> and handle exceptions themselves.</div>
</div>

<!--
Here's another way to understand agentic automation — the self-driving-fleet analogy. The single idea to hold onto: agentic automation swaps the conveyor belt for a self-driving fleet. You stop programming every step, and instead you give a goal — and let the agents reroute and handle the exceptions themselves. Let me show you that picture straight away.
-->

---
class: slate-deck
---

# The conveyor jams — the fleet reroutes

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 420" style="width:740px;height:auto;max-height:440px">

<!-- ============ LEFT: CONVEYOR BELT ============ -->
<text x="185" y="30" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">CONVEYOR BELT · FIXED SCRIPT</text>
<!-- belt rails -->
<line x1="40" y1="250" x2="340" y2="252" stroke="#9DABA2" stroke-width="2.4"/>
<line x1="40" y1="276" x2="340" y2="278" stroke="#9DABA2" stroke-width="2.4"/>
<!-- rollers tick marks -->
<g stroke="#7C8A81" stroke-width="1.6">
<line x1="60" y1="250" x2="60" y2="276"/><line x1="100" y1="250" x2="100" y2="276"/><line x1="140" y1="250" x2="140" y2="276"/><line x1="180" y1="250" x2="180" y2="276"/><line x1="220" y1="250" x2="220" y2="276"/><line x1="260" y1="250" x2="260" y2="276"/><line x1="300" y1="250" x2="300" y2="276"/>
</g>
<!-- boxes flowing on belt -->
<g fill="none" stroke="#F2EFE4" stroke-width="2.2">
<rect x="56" y="224" width="30" height="26" rx="3"/>
<rect x="96" y="224" width="30" height="26" rx="3"/>
<rect x="136" y="224" width="30" height="26" rx="3"/>
</g>
<text x="71" y="240" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">1</text>
<text x="111" y="240" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">2</text>
<text x="151" y="240" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">3</text>

<!-- v1: the changed-step obstacle -->
<g v-click="1">
<rect x="262" y="216" width="40" height="44" rx="4" fill="rgba(232,169,143,.08)" stroke="#E8A98F" stroke-width="2.6" stroke-dasharray="5 4"/>
<line x1="268" y1="222" x2="296" y2="254" stroke="#E8A98F" stroke-width="2.8" stroke-linecap="round"/>
<line x1="296" y1="222" x2="268" y2="254" stroke="#E8A98F" stroke-width="2.8" stroke-linecap="round"/>
<text x="282" y="208" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">CHANGED STEP</text>
</g>

<!-- v2: JAM — boxes pile up, belt stops -->
<g v-click="2">
<g fill="none" stroke="#E8A98F" stroke-width="2.2">
<rect x="186" y="214" width="30" height="26" rx="3" transform="rotate(-6 201 227)"/>
<rect x="196" y="208" width="30" height="26" rx="3" transform="rotate(5 211 221)"/>
</g>
<text x="190" y="298" text-anchor="middle" font-family="Caveat,cursive" style="font-size:22px;font-weight:700" fill="#E8A98F">JAM</text>
<text x="185" y="322" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">one step changes → the whole line halts</text>
</g>

<!-- ============ RIGHT: SELF-DRIVING FLEET ============ -->
<text x="570" y="30" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">SELF-DRIVING FLEET · AGENTS</text>

<!-- goal flag (yellow) -->
<g>
<line x1="700" y1="150" x2="700" y2="74" stroke="#F5D27A" stroke-width="2.6"/>
<path d="M700 76 L726 82 L700 96 Z" fill="#F5D27A" stroke="none"/>
<text x="713" y="68" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">GOAL</text>
</g>

<!-- main road (dim) -->
<path d="M430 360 L700 100" fill="none" stroke="#9DABA2" stroke-width="2.4" stroke-dasharray="6 5"/>

<!-- start car (yellow) at base -->
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M418 360 h32 l-3 -8 h-26 z"/>
<circle cx="424" cy="364" r="3"/><circle cx="444" cy="364" r="3"/>
</g>

<!-- v3: closed-road obstacle on the fleet's path -->
<g v-click="3">
<rect x="552" y="214" width="44" height="40" rx="4" fill="rgba(232,169,143,.10)" stroke="#E8A98F" stroke-width="2.6"/>
<line x1="556" y1="218" x2="592" y2="250" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round"/>
<line x1="592" y1="218" x2="556" y2="250" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round"/>
<text x="574" y="206" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">CLOSED ROAD</text>
</g>

<!-- v4: fleet reroutes around it and reaches the goal -->
<g v-click="4">
<!-- reroute dashed yellow path -->
<path d="M446 356 C 520 300 600 300 656 200 L696 108" fill="none" stroke="#F5D27A" stroke-width="2.8" stroke-dasharray="7 5" stroke-linecap="round"/>
<!-- a car mid-reroute -->
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M560 312 h32 l-3 -8 h-26 z" transform="rotate(-30 576 308)"/>
<circle cx="566" cy="316" r="3" transform="rotate(-30 576 308)"/><circle cx="586" cy="316" r="3" transform="rotate(-30 576 308)"/>
</g>
<!-- a car that arrived at the goal -->
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M676 112 h32 l-3 -8 h-26 z" transform="rotate(-44 692 108)"/>
<circle cx="682" cy="116" r="3" transform="rotate(-44 692 108)"/><circle cx="702" cy="116" r="3" transform="rotate(-44 692 108)"/>
</g>
<text x="600" y="262" text-anchor="middle" font-family="Caveat,cursive" style="font-size:20px;font-weight:700" fill="#F5D27A">reroute</text>
<text x="570" y="394" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">agents reroute around obstacles → still reach the goal</text>
</g>

</svg>
</div>

<!--
Here is the whole analogy in one picture — and we'll reveal it piece by piece. On the left, the conveyor belt: a fixed script running identical steps every time, boxes flowing down the line. On the right, the self-driving fleet, with a goal flag up top. Now watch. A step changes on the conveyor — and the whole line jams. The boxes pile up, the belt halts; someone has to come reprogram it. But over on the right, the fleet meets a closed road too — and instead of jamming, the cars simply reroute around it, and still reach the goal. That bend-instead-of-break difference is the whole story.
-->

---
class: slate-deck
---

# Fixed rails vs goal-driven

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 220" style="width:170px;height:156px">
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<line x1="20" y1="150" x2="220" y2="152"/>
<line x1="20" y1="176" x2="220" y2="178"/>
<rect x="40" y="124" width="28" height="26" rx="3"/>
<rect x="78" y="124" width="28" height="26" rx="3"/>
<rect x="116" y="124" width="28" height="26" rx="3"/>
<rect x="170" y="116" width="36" height="38" rx="4" stroke-dasharray="5 4"/>
<line x1="174" y1="120" x2="202" y2="150"/>
<line x1="202" y1="120" x2="174" y2="150"/>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">RPA · FIXED SCRIPT</div>
<div class="sl-rose" style="font-size:1.2rem">Breaks on change</div>
<div class="mt-1" style="font-size:.92rem">Every step is <b>hard-coded</b> — a moved button, a renamed field, a new template and it <span class="sl-rose">jams</span>.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 220" style="width:170px;height:156px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<line x1="200" y1="150" x2="200" y2="60"/>
<path d="M200 62 L226 68 L200 82 Z" fill="#F5D27A" stroke="none"/>
<path d="M30 180 C 90 150 150 150 200 100" stroke-dasharray="6 5"/>
<g>
<path d="M18 180 h32 l-3 -8 h-26 z"/>
<circle cx="24" cy="184" r="3"/><circle cx="44" cy="184" r="3"/>
</g>
<g transform="translate(110,128) rotate(-26)">
<path d="M0 0 h32 l-3 -8 h-26 z"/>
<circle cx="6" cy="4" r="3"/><circle cx="26" cy="4" r="3"/>
</g>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">AGENT · GOAL-DRIVEN</div>
<div class="sl-yellow" style="font-size:1.2rem">Adapts on change</div>
<div class="mt-1" style="font-size:.92rem">You give the <b>goal</b> + tools; the agent picks its own <b>path</b> per case and reroutes around surprises.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:760px"><b>Programming every step</b> &nbsp;→&nbsp; <b>declaring a goal and letting agents figure out the steps</b></div>
</div>

<!--
So why does the fleet matter? Because there are really two kinds of automation. On the left, traditional RPA — a fixed script. Every step is hard-coded: connect here, click this, read that field. It's fast and reliable while nothing changes — but the moment a button moves, a field is renamed, or a template changes, it jams, and someone has to reprogram it. On the right, an agentic system. You give it the goal plus a set of tools, and the agent picks its own path per case and reroutes around surprises. That's the whole shift — from programming every step, to declaring a goal and letting the agents figure out the steps.
-->

---
class: slate-deck
---

# What makes it agentic

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">four parts that turn a fixed script into a self-driving fleet</div>

<div class="grid grid-cols-4 gap-4 mt-7" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:210px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">GOAL, NOT STEPS</div>
<div class="mt-1"><b>Declare the outcome</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">"process today's invoices" — the agent plans its own route there.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:210px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">TOOLS</div>
<div class="mt-1"><b>Act on the world</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">APIs, inbox, ERP, vector store — the fleet's GPS and phone, not a single scripted path.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:210px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">ADAPTS</div>
<div class="mt-1"><b>Reroutes on change</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">a new format, a moved field — the agent reasons and chooses a different path.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:210px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 3l8 4v5c0 4.5-3 7.5-8 9c-5-1.5-8-4.5-8-9V7l8-4z"/><path d="M9 12l2 2l4-4"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">SELF-HEALS</div>
<div class="mt-1"><b>Handles exceptions</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">missing PO? it emails the requester and parks the invoice — instead of crashing.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="aa-loop">↻ &nbsp;the loop: perceive → reason → act → observe — then route again</div>
</div>

<!--
What actually makes a system agentic? Four parts. First, a goal, not steps: you declare the outcome — "process today's invoices" — and the agent plans its own route there. Second, tools: APIs, an inbox, an ERP, a vector store. These are the fleet's GPS and phone, the things it uses to act on the world rather than follow one scripted path. Third, it adapts: a new format or a moved field doesn't crash it — the agent reasons and picks a different path. And fourth, it self-heals: when something's missing — say, a purchase order — it handles the exception, emailing the requester and parking the invoice, instead of failing the job. Underneath all four runs the same loop: perceive, reason, act, observe — then route again.
-->

---
class: slate-deck
---

# Worked example — the conveyor tries invoices

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">THE TASK</div>Process the morning's inbound invoices.</div>
</div>

<div class="mt-5 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">STEP 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 13h3l3 3h4l3-3h3"/><path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/></g></svg>
<span>Connect the inbox, download every <b>invoice*.pdf</b> attachment.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">STEP 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 7V5a1 1 0 0 1 1-1h2"/><path d="M17 4h2a1 1 0 0 1 1 1v2"/><path d="M20 17v2a1 1 0 0 1-1 1h-2"/><path d="M7 20H5a1 1 0 0 1-1-1v-2"/><path d="M4 12h16"/></g></svg>
<span>OCR three fields — <b>vendor</b>, <b>invoice #</b>, <b>total</b> — at <span class="sl-rose">fixed screen coordinates</span>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">STEP 3</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 18a4 4 0 0 1 0-8a5 5 0 0 1 10 0a4 4 0 0 1 0 8"/><path d="M12 12v8"/><path d="M9 15l3-3l3 3"/></g></svg>
<span>Post those three fields into the <b>ERP</b> by clicking the same buttons. Mark the email read.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step" style="color:#E8A98F">THE JAM</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3l9 16a2 2 0 0 1-1.7 3H4.7A2 2 0 0 1 3 19l9-16z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
<span>A supplier renames <span class="aa-hit">"Invoice Number"</span> → <span class="aa-hit">"Inv #"</span> and sends a <span class="aa-hit">.docx</span>. The script <b>halts</b> — someone reprograms it.</span>
</div>

</div>

<!--
Let's walk a real case — processing the morning's inbound invoices — and watch the conveyor belt try it first. Step one: connect the inbox, download every attachment whose name matches invoice-dot-pdf. Step two: OCR three fields — vendor, invoice number, total — at fixed screen coordinates. Step three: post those three fields into the ERP by clicking the exact same buttons, and mark the email read. It runs identically every time — until it doesn't. A supplier renames "Invoice Number" to "Inv number-sign" and sends a docx instead of a pdf. The script can't find its fields. It halts. The whole line jams, and someone has to go in and reprogram it.
-->

---
class: slate-deck
---

# Worked example — the fleet handles invoices

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:520px"><div class="hd">SAME GOAL · AGENT + TOOLS</div>Process today's invoices — inbox, invoice-reader, ERP API, email, PO store.</div>
</div>

<div class="mt-5 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">READ</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 13h3l3 3h4l3-3h3"/><path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/></g></svg>
<span>Reads the inbox and picks up <b>whatever arrived</b> — PDF, image, .docx, even a plain email body.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">UNDERSTAND</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"/><path d="M9 13h6M9 17h4"/></g></svg>
<span>Understands the invoice <b>regardless of layout</b> — vendor, number, line items, total. No fixed coordinates.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step" style="color:#E8A98F">EXCEPTION</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 7l9 6l9-6"/><rect x="3" y="5" width="18" height="14" rx="2"/></g></svg>
<span>PO missing? It doesn't crash — it <b>emails the requester</b> for it and parks the invoice until it arrives.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">POST + LOG</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/></g></svg>
<span>Posts complete invoices via the <b>ERP API</b> and logs every case to an audit trail. New format next week? Still handled.</span>
</div>

</div>

<!--
Now the same goal, but handed to the fleet — an agent with tools. First it reads the inbox and picks up whatever arrived, in any format: PDF, image, docx, even a plain email body. Then it understands the invoice regardless of layout — vendor, number, line items, total — no fixed coordinates involved. Now the exception: a purchase order is missing. The agent doesn't crash. It emails the requester asking for the PO, and parks the invoice until it arrives. For the complete ones, it posts them through the ERP API and logs every case to an audit trail. And here's the punch — next week a supplier sends a brand-new format, and the agent still handles it. No reprogramming. That bend-instead-of-break behaviour is the whole point.
-->

---
class: slate-deck center
---

# The payoff — automation that bends

<div v-click class="grid grid-cols-2 gap-6 mt-6" style="max-width:860px;margin-left:auto;margin-right:auto">
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE OLD WAY · CONVEYOR</div>
<div class="mt-1" style="font-size:1.05rem"><b>Breaks</b> the moment a step changes — then someone reprograms it, again and again.</div>
</div>
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE AGENTIC WAY · FLEET</div>
<div class="mt-1" style="font-size:1.05rem"><b>Bends</b> around the change, handles the exception, and keeps the job running end-to-end.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:560px"><div class="hd">THE PAYOFF</div>You stop re-scripting bots every time a UI moves, and start <span class="pen">declaring goals</span> the fleet can reach on its own.</div>
</div>

<!--
So what's the payoff, stated plainly? The old way breaks the moment a step changes — then someone reprograms the conveyor, again and again. The agentic way bends around the change, handles the exception, and keeps the job running end-to-end. Practically, you stop re-scripting bots every time a UI moves, and start declaring goals the fleet can reach on its own. That's the shift from programming every step to declaring an outcome.
-->

---
class: slate-deck
---

# Why the fleet wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 17l6-12l6 12z"/><circle cx="17" cy="6" r="3"/><rect x="14" y="13" width="7" height="7"/></g></svg><div><b>Handles variety</b><div class="sl-dim mt-1" style="font-size:.92rem">mixed formats, unstructured emails, PDFs — one agent, not one bot per template</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h4l3 8l4-16l3 8h4"/></svg><div><b>Self-heals on exceptions</b><div class="sl-dim mt-1" style="font-size:.92rem">a missing field triggers a recovery action, not a production halt</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 12h16"/><path d="M14 6l6 6l-6 6"/></g></svg><div><b>End-to-end</b><div class="sl-dim mt-1" style="font-size:.92rem">one goal spans inbox, ERP, email — cross-system, not one isolated click</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/></svg><div><b>Less maintenance</b><div class="sl-dim mt-1" style="font-size:.92rem">no re-scripting every time a UI or template drifts — the agent reroutes</div></div></div></div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-dim" style="font-size:.95rem;text-align:center;max-width:680px">Honest caveat: agents are <span class="sl-rose">non-deterministic</span> and cost more per run (LLM inference) — so the win is real but <b>selective</b>, not a wholesale replacement for scripts.</div>
</div>

<!--
So why does the fleet win? Four reasons. One: it handles variety — mixed formats, unstructured emails, PDFs of every layout — one agent covers what would need one bot per template. Two: it self-heals on exceptions — a missing field triggers a recovery action, not a production halt. Three: it's end-to-end — one goal can span the inbox, the ERP, and email, across systems, instead of one isolated click. And four: less maintenance — you stop re-scripting every time a UI or template drifts, because the agent just reroutes. The honest caveat, though: agents are non-deterministic and they cost more per run, because every loop is LLM inference. So the win is real but selective — not a wholesale replacement for your scripts.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if you send the fleet with no map?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">autonomy is powerful — three ways a self-driving fleet crashes</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3l9 16a2 2 0 0 1-1.7 3H4.7A2 2 0 0 1 3 19l9-16z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">FULL AUTONOMY, RISKY ROUTE</div>
<div class="mt-1"><b>Drives into the river</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">agents that can post to the ERP or make payments with <b>no approval gate</b> — the highest-risk deployment there is.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect x="4" y="4" width="12" height="12" rx="1.5"/><path d="M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">OVER-AUTOMATING</div>
<div class="mt-1"><b>A fleet where one driver would do</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">throwing an LLM agent at a stable, repetitive task — you pay for flexibility nobody needs and inherit <b>non-determinism</b>.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 4l6 2l6-2v14l-6 2l-6-2l-6 2V6z"/><path d="M9 4v14"/><path d="M15 6v14"/><path d="M3 3l18 18"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">NO TELEMETRY</div>
<div class="mt-1"><b>Lost without a map</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">no trajectory logging of reasoning, tool calls, and privilege use — you can't <b>debug</b> or <b>trust</b> where the fleet went.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3l8 4v5c0 4.5-3 7.5-8 9c-5-1.5-8-4.5-8-9V7l8-4z"/><path d="M9 12l2 2l4-4"/></svg>
<div><div class="hd">NEXT ROUTE</div>Keeping the fleet safe — <span class="pen">guardrails, approval gates &amp; observability</span> — is a whole route of its own. That's the next video.</div>
</div>
</div>

<!--
Agentic automation is powerful — but a self-driving fleet with no map will crash. So before we wrap, a common pitfall: what if you send the fleet with no map? Here are three ways it goes wrong. First, full autonomy on a risky route — agents that can post to the ERP or make payments with no approval gate. That's a car with no map driving into a river; it's the highest-risk deployment there is. Second, over-automating — sending a whole fleet where one careful driver would do. You throw an LLM agent at a stable, repetitive task, pay for flexibility nobody needs, and inherit non-determinism you didn't have to. Third, no telemetry — no trajectory logging of reasoning, tool calls, and privilege use. You have no map of where the fleet went, so you can't debug or trust it. Keeping the fleet safe — guardrails, approval gates, and observability — is a whole route of its own. That's the next video.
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
<h1 style="font-size:2.2rem">The whole idea, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>Agentic automation</b> = swap the <span class="sl-rose">conveyor belt</span> for a <span class="sl-yellow">self-driving fleet</span>: give a <b>goal</b> + tools, let the agents <b>route, reroute, and handle exceptions</b> end-to-end.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>Which conveyor-belt workflow would you hand to a fleet? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole idea on a single card. Agentic automation equals swapping the conveyor belt for a self-driving fleet: you give a goal and the tools, and you let the agents route, reroute, and handle exceptions end-to-end. That's it. Quick question for you: which conveyor-belt workflow would you hand to a fleet? Drop it in the comments — and if this made agentic automation click, like and subscribe for more AI ideas explained with a good analogy.
-->