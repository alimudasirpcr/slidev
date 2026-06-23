---
theme: default
title: "ReAct, Explained Like a Detective"
info: |
  ## ReAct, Explained Like a Detective
  The ReAct framework (Reason + Act) taught through the detective analogy: a plain LLM is a
  detective locked in a windowless room guessing from old files; a ReAct agent is a detective
  in the field who loops Thought → Action → Observation until the case is solved. The loop graph
  lands on slide 2 immediately, then two worked cycles (the warehouse / the red van). Slate
  (chalkboard) theme — same as vector-operations. Einstein professor = guide; detective = agent.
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
<h1 style="font-size:3rem">ReAct, explained like a <span class="sl-rose">detective</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">Reason + Act — how an AI agent stops <i>guessing</i> and starts <i>investigating</i></div>
</div>

<div class="mt-6 flex justify-center items-end gap-10">
<svg viewBox="0 0 250 300" class="det-prof" style="width:170px;height:204px">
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

<svg viewBox="0 0 170 180" class="det-figure" style="width:165px;height:175px">
<g fill="none" stroke="#F2EFE4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 54 Q82 40 130 54 Q118 64 82 64 Q46 64 34 54 Z"/>
<path d="M54 52 Q54 22 82 22 Q110 22 110 52"/>
<path d="M56 47 Q82 56 108 47" stroke="#F5D27A" stroke-width="4"/>
<path d="M60 62 Q60 100 82 102 Q104 100 104 62"/>
<path d="M66 100 L52 138 M98 100 L112 138"/>
<path d="M52 138 Q82 150 112 138"/>
<path d="M82 102 L82 130"/>
<circle cx="122" cy="116" r="18" stroke="#F5D27A" stroke-width="3.6"/>
<line x1="135" y1="129" x2="152" y2="146" stroke="#F2EFE4" stroke-width="5.5"/>
</g>
<circle cx="74" cy="78" r="2.8" fill="#F2EFE4"/>
<circle cx="90" cy="78" r="2.8" fill="#F2EFE4"/>
<path d="M73 90 Q82 96 91 90" fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round"/>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">THE ONE IDEA</div>A ReAct agent doesn't <span class="pen">guess</span> the answer. Like a detective in the field, it loops — <b>think → act → observe</b> — gathering real evidence until the case is solved.</div>
</div>

<!--
Here's another way to understand the ReAct framework — Reason plus Act — the detective analogy. The single idea to hold onto: a ReAct agent doesn't guess the answer. Like a detective working a case out in the field, it loops — think, act, observe — gathering real evidence until the case is solved. Let me show you that loop straight away.
-->

---
class: slate-deck
---

# The detective's loop

<div class="flex justify-center mt-1">
<svg viewBox="0 0 740 410" style="width:700px;height:auto;max-height:430px">
<defs>
<marker id="rd-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="rd-a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="rd-a3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
<g id="rd-det">
<g fill="none" stroke="#F2EFE4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 54 Q82 40 130 54 Q118 64 82 64 Q46 64 34 54 Z"/>
<path d="M54 52 Q54 22 82 22 Q110 22 110 52"/>
<path d="M56 47 Q82 56 108 47" stroke="#F5D27A" stroke-width="11"/>
<path d="M60 62 Q60 100 82 102 Q104 100 104 62"/>
<circle cx="122" cy="116" r="18" stroke="#F5D27A" stroke-width="10"/>
<line x1="135" y1="129" x2="152" y2="146" stroke="#F2EFE4" stroke-width="14"/>
</g>
<circle cx="74" cy="78" r="7" fill="#F2EFE4"/><circle cx="90" cy="78" r="7" fill="#F2EFE4"/>
</g>
</defs>

<!-- the case -->
<rect x="270" y="6" width="200" height="40" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5"/>
<text x="370" y="31" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#E8A98F">THE CASE (your goal)</text>
<line x1="370" y1="46" x2="370" y2="66" stroke="#9DABA2" stroke-width="2" marker-end="url(#rd-a1)"/>

<!-- base nodes (dim) -->
<rect x="255" y="70" width="230" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">THOUGHT</text>
<text x="370" y="118" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">reason the next step</text>
<line x1="370" y1="132" x2="370" y2="158" stroke="#9DABA2" stroke-width="2" marker-end="url(#rd-a1)"/>
<rect x="255" y="162" width="230" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">ACTION</text>
<text x="370" y="210" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">use a tool / investigate</text>
<line x1="370" y1="224" x2="370" y2="250" stroke="#9DABA2" stroke-width="2" marker-end="url(#rd-a1)"/>
<rect x="255" y="254" width="230" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="370" y="282" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">OBSERVATION</text>
<text x="370" y="302" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">read the new clue</text>

<!-- step 1: THOUGHT -->
<g v-click="1">
<rect x="252" y="67" width="236" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="370" y="98" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">THOUGHT</text>
<use href="#rd-det" transform="translate(188,74) scale(0.30)"/>
</g>
<!-- step 2: ACTION -->
<g v-click="2">
<rect x="252" y="159" width="236" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="370" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">ACTION</text>
<use href="#rd-det" transform="translate(188,166) scale(0.30)"/>
</g>
<!-- step 3: OBSERVATION -->
<g v-click="3">
<rect x="252" y="251" width="236" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="370" y="282" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">OBSERVATION</text>
<use href="#rd-det" transform="translate(188,258) scale(0.30)"/>
</g>
<!-- step 4: not solved -> loop -->
<g v-click="4">
<path d="M485 285 C 645 285 645 101 491 101" fill="none" stroke="#E8A98F" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#rd-a2)"/>
<text x="640" y="193" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F" transform="rotate(90 640 193)">NOT SOLVED → LOOP AGAIN</text>
</g>
<!-- step 5: solved -> answer -->
<g v-click="5">
<line x1="370" y1="316" x2="370" y2="340" stroke="#F2EFE4" stroke-width="2.5" marker-end="url(#rd-a3)"/>
<text x="300" y="334" text-anchor="end" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">solved →</text>
<rect x="265" y="344" width="210" height="48" rx="14" fill="rgba(242,239,228,.05)" stroke="#F2EFE4" stroke-width="2.5"/>
<text x="370" y="366" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F2EFE4">CASE SOLVED → ANSWER</text>
<text x="370" y="383" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">when there's enough evidence</text>
</g>
</svg>
</div>

<!--
Here is the whole ReAct loop, mapped to our detective — and watch him walk it. It all starts with the case: your goal. First, the detective stops to THINK — reasoning out the next logical step. Then he takes an ACTION — using a tool to go and investigate. Then he makes an OBSERVATION — reading whatever new clue comes back. Now the fork: if the case isn't solved yet, he loops straight back to Thought with the new clue in hand, and goes around again. And only once there's enough evidence does he leave the loop and deliver the answer. Think, act, observe — around and around — until solved. The rest of this deck just unpacks that picture.
-->

---
class: slate-deck
---

# Two kinds of detective

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 240" style="width:168px;height:168px">
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<rect x="16" y="20" width="208" height="200" rx="5"/>
<line x1="16" y1="186" x2="224" y2="186"/>
<line x1="120" y1="20" x2="120" y2="42"/><circle cx="120" cy="51" r="9"/>
<rect x="34" y="44" width="36" height="32"/><line x1="34" y1="44" x2="70" y2="76"/><line x1="70" y1="44" x2="34" y2="76"/>
<rect x="156" y="150" width="50" height="12"/><rect x="160" y="162" width="46" height="12"/><rect x="154" y="174" width="54" height="12"/>
</g>
<text x="150" y="96" font-family="Caveat,cursive" style="font-size:34px;font-weight:700" fill="#E8A98F">?</text>
<g transform="translate(58,84) scale(0.66)">
<g fill="none" stroke="#F2EFE4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 54 Q82 40 130 54 Q118 64 82 64 Q46 64 34 54 Z"/>
<path d="M54 52 Q54 22 82 22 Q110 22 110 52"/>
<path d="M56 47 Q82 56 108 47" stroke="#F5D27A" stroke-width="4.5"/>
<path d="M60 62 Q60 100 82 102 Q104 100 104 62"/>
<path d="M66 100 L52 138 M98 100 L112 138"/>
<path d="M52 138 Q82 150 112 138"/>
<path d="M82 102 L82 130"/>
<circle cx="122" cy="116" r="18" stroke="#F5D27A" stroke-width="4"/>
<line x1="135" y1="129" x2="152" y2="146" stroke="#F2EFE4" stroke-width="6"/>
</g>
<circle cx="74" cy="78" r="3" fill="#F2EFE4"/><circle cx="90" cy="78" r="3" fill="#F2EFE4"/>
<path d="M73 92 Q82 86 91 92" fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round"/>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A PLAIN AI MODEL</div>
<div class="sl-rose" style="font-size:1.2rem">Locked in a windowless room</div>
<div class="mt-1" style="font-size:.92rem">It can only <b>guess</b> — from old training manuals it read years ago. It can't check anything new.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 240" style="width:168px;height:168px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M8 190 Q120 182 232 194"/>
<circle cx="204" cy="40" r="15"/>
<line x1="204" y1="14" x2="204" y2="4"/><line x1="226" y1="40" x2="236" y2="40"/><line x1="220" y1="24" x2="228" y2="16"/><line x1="220" y1="56" x2="228" y2="64"/><line x1="182" y1="40" x2="172" y2="40"/>
<ellipse cx="34" cy="210" rx="7" ry="4.5" transform="rotate(-20 34 210)"/>
<ellipse cx="58" cy="200" rx="7" ry="4.5" transform="rotate(-20 58 200)"/>
<ellipse cx="82" cy="210" rx="7" ry="4.5" transform="rotate(-20 82 210)"/>
<ellipse cx="106" cy="200" rx="7" ry="4.5" transform="rotate(-20 106 200)"/>
</g>
<text x="206" y="150" font-family="Caveat,cursive" style="font-size:34px;font-weight:700" fill="#F5D27A">!</text>
<g transform="translate(96,80) scale(0.66)">
<g fill="none" stroke="#F2EFE4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 54 Q82 40 130 54 Q118 64 82 64 Q46 64 34 54 Z"/>
<path d="M54 52 Q54 22 82 22 Q110 22 110 52"/>
<path d="M56 47 Q82 56 108 47" stroke="#F5D27A" stroke-width="4.5"/>
<path d="M60 62 Q60 100 82 102 Q104 100 104 62"/>
<path d="M66 100 L52 138 M98 100 L112 138"/>
<path d="M52 138 Q82 150 112 138"/>
<path d="M82 102 L82 130"/>
<circle cx="122" cy="116" r="18" stroke="#F5D27A" stroke-width="4"/>
<line x1="135" y1="129" x2="152" y2="146" stroke="#F2EFE4" stroke-width="6"/>
</g>
<circle cx="74" cy="78" r="3" fill="#F2EFE4"/><circle cx="90" cy="78" r="3" fill="#F2EFE4"/>
<path d="M73 88 Q82 95 91 88" fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round"/>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A ReAct AGENT</div>
<div class="sl-yellow" style="font-size:1.2rem">Out in the field</div>
<div class="mt-1" style="font-size:.92rem">It <b>investigates</b> — a cycle of thinking and acting, following the evidence until the case is actually solved.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:720px"><b>Guessing from memory</b> &nbsp;→&nbsp; <b>investigating in the real world</b></div>
</div>

<!--
So why does that loop matter? Because there are really two kinds of detective. Think of a standard AI as a detective locked in a windowless room. Ask it to solve a case and it has to guess the answer, based only on the old training manuals it read years ago — it can't go and check anything. A ReAct agent, by contrast, is a detective actively working out in the field. Instead of guessing, it investigates, running that cycle of thinking and acting until the case is solved. That's the whole shift — from guessing out of memory, to investigating in the real world.
-->

---
class: slate-deck
---

# Three moves, on repeat

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">every loop the detective makes is the same three moves</div>

<div class="grid grid-cols-3 gap-5 mt-7" style="max-width:960px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">THOUGHT</div>
<div class="mt-1"><b>Reason the next step</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">The agent looks at the situation and works out what to do next.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "I need to know <span class="sl-rose">who was in the warehouse at 9 PM</span>."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">ACTION</div>
<div class="mt-1"><b>Use a tool</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">The agent interacts with an external tool or the environment.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "Check the <span class="sl-rose">security camera logs</span>."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0"/><path d="M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">OBSERVATION</div>
<div class="mt-1"><b>Read the result</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">The agent takes in the result and adds it to what it knows.</div>
<div class="mt-3" style="font-size:.95rem"><span class="sl-dim">detective:</span> "A <span class="sl-rose">red van</span> pulled in at <span class="sl-rose">8:55 PM</span>."</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="det-loop">↻ &nbsp;each Observation feeds the next Thought — repeat until solved</div>
</div>

<!--
Let's name the three moves. First, Thought: the agent analyses the situation to figure out the next logical step. For the detective, that sounds like "I need to know who was in the warehouse at nine PM." Second, Action: the agent interacts with an external tool or the environment — the detective's action is "check the security camera logs." Third, Observation: the agent receives the result and adds it to its context — the detective observes "a red van pulled in at eight fifty-five PM." And the key: each observation feeds straight into the next thought. The detective keeps looping until the case is solved.
-->

---
class: slate-deck
---

# Cycle 1 — the warehouse

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:460px"><div class="hd">THE CASE</div>Who robbed the warehouse?</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:740px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">THOUGHT 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg>
<span>"I need to know <b>who was in the warehouse at 9:00 PM</b>."</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">ACTION 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm5 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/><path d="M19 7v7a7 7 0 0 1-14 0V7m7 7h.01"/></g></svg>
<span>Check the <b>security camera logs</b>.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">OBSERVATION 1</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2m10 0H9m10 0h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></g></svg>
<span>The log shows a <span class="det-hit">red van</span> pulling in at <span class="det-hit">8:55 PM</span>.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="det-loop">↻ &nbsp;new clue in hand — not solved yet, so loop back to Thought</div>
</div>

<!--
Let's run a real cycle. The case: who robbed the warehouse? Thought one — the detective reasons: "I need to know who was in the warehouse at nine PM." Action one — he checks the security camera logs. Observation one — the log shows a red van pulling in at eight fifty-five PM. That's a new clue, but it doesn't name a culprit yet. The case isn't solved, so the detective loops back, carrying the red van into his next thought.
-->

---
class: slate-deck
---

# Cycle 2 — the red van

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:460px"><div class="hd">CLUE CARRIED OVER</div>a <span class="pen">red van</span>, 8:55 PM</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:740px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">THOUGHT 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6"/></svg>
<span>"Now I need to find out <b>who owns the red van</b>."</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">ACTION 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6c0 1.657 3.582 3 8 3s8-1.343 8-3s-3.582-3-8-3s-8 1.343-8 3"/><path d="M4 6v6c0 1.657 3.582 3 8 3m8-3.5V6"/><path d="M4 12v6c0 1.657 3.582 3 8 3m3-3a3 3 0 1 0 6 0a3 3 0 1 0-6 0m5.2 2.2L22 22"/></g></svg>
<span>Run the <b>license plate</b> in the database.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="det-step">OBSERVATION 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 10h2m-2 4h2M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect width="20" height="14" x="2" y="5" rx="2"/></g></svg>
<span>The vehicle is registered to <span class="det-hit">John Doe</span>.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:520px"><b>Enough evidence</b> — time to leave the loop.</div>
</div>

<!--
The observation from cycle one becomes the thought for cycle two. Thought two: "Now I need to find out who owns the red van." Action two: run the license plate in the database. Observation two: the vehicle is registered to John Doe. Now the detective has a name, backed by a chain of real evidence — that's enough to leave the loop.
-->

---
class: slate-deck center
---

# Case solved

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:760px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">FINAL ANSWER</div>
<div style="font-size:1.5rem;margin-top:.3rem"><b>John Doe</b> — tracked from a <span class="sl-rose">red van at 8:55 PM</span> to a registered owner, one clue at a time.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">LOCKED-ROOM AI</div>
<div class="mt-1">names a <b>plausible-sounding suspect</b> from memory — and may be completely wrong.</div>
</div>
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">ReAct DETECTIVE</div>
<div class="mt-1">names a suspect <b>backed by a trail of evidence</b> you can re-check, step by step.</div>
</div>
</div>

<!--
Case solved. The answer: John Doe — and notice how we got there. We tracked a red van at eight fifty-five PM to its registered owner, one clue at a time. Compare the two detectives. The locked-room AI just names a plausible-sounding suspect from memory, and it might be completely wrong. The ReAct detective names a suspect backed by a trail of real evidence — a trail you can re-check, step by step. That difference is the whole point of ReAct.
-->

---
class: slate-deck
---

# Why the field detective wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M18.9 7a8 8 0 0 1 1.1 5v1a6 6 0 0 0 .8 3M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6"/><path d="M12 11v2a14 14 0 0 0 2.5 8M8 15a18 18 0 0 0 1.8 6m-4.9-2a22 22 0 0 1-.9-7v-1a8 8 0 0 1 12-6.95"/></g></svg><div><b>Grounded in real evidence</b><div class="sl-dim mt-1" style="font-size:.92rem">acts on what it finds now, not stale training memory</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg><div><b>Self-correcting</b><div class="sl-dim mt-1" style="font-size:.92rem">a surprising observation just reshapes the next thought</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.5 5.5L5 7l2.5-2.5m-4 7L5 13l2.5-2.5m-4 7L5 19l2.5-2.5M11 6h9m-9 6h9m-9 6h9"/></svg><div><b>Auditable</b><div class="sl-dim mt-1" style="font-size:.92rem">every Thought → Action → Observation is a step you can inspect</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2m0-12a2 2 0 0 1 2 2a2 2 0 0 1 2-2a2 2 0 0 1-2-2a2 2 0 0 1-2 2M9 18a6 6 0 0 1 6-6a6 6 0 0 1-6-6a6 6 0 0 1-6 6a6 6 0 0 1 6 6"/></svg><div><b>Handles new cases</b><div class="sl-dim mt-1" style="font-size:.92rem">give it new tools and it investigates things it never trained on</div></div></div></div>
</div>

<!--
So why does the field detective win? Four reasons. One: it's grounded in real evidence — it acts on what it finds right now, not on stale training memory. Two: it's self-correcting — a surprising observation just reshapes the next thought, no restart needed. Three: it's auditable — every thought, action, and observation is a step you can inspect to see exactly how it reached the answer. And four: it handles brand-new cases — give it new tools and it can investigate things it was never trained on. That's the power of letting the model reason and act, in a loop.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the detective checks the wrong camera?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the loop is only as good as the detective's choices — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 7H4a1 1 0 0 1-1-1V4c0-.275.11-.523.29-.704M7 3h13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-9m-.64 3.35a4 4 0 1 0 5.285 5.3"/><path d="M19 7v7q0 .482-.064.947m-1.095 2.913A7 7 0 0 1 5 14V7m7 7h.01M3 3l18 18"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WRONG TOOL</div>
<div class="mt-1"><b>Checks the wrong camera</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">picks a tool that can't answer the question — the real clue never arrives.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.828 9.172a4 4 0 1 0 0 5.656A10 10 0 0 0 12 12a10 10 0 0 1 2.172-2.828a4 4 0 1 1 0 5.656A10 10 0 0 1 12 12a10 10 0 0 0-2.172-2.828"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">INFINITE LOOP</div>
<div class="mt-1"><b>Never concludes</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">re-checks the same logs forever, going round and round without ever solving.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6m-5-2v.01"/><path d="M10 10a1.5 1.5 0 1 0-1.14-2.474"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">REASONING SLIP</div>
<div class="mt-1"><b>Misreads the clue</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">"blue van" becomes "red van" — then confidently chases the wrong lead.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:660px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<div><div class="hd">NEXT CASE</div>Keeping the detective on track — <span class="pen">guardrails &amp; ReAct failure modes</span> — is a whole investigation of its own. That's the next video.</div>
</div>
</div>

<!--
ReAct is powerful — but it's only as good as the detective's choices. So before we wrap, a common pitfall: what if the detective checks the wrong camera? Here are three ways the loop breaks. First, the wrong tool: if he checks a camera that doesn't even cover the warehouse, the action runs but the real clue never arrives — a tool-selection error. Second, the infinite loop: he keeps re-checking the same logs, going round and round, never deciding he's done — the agent loops forever without solving. Third, a reasoning slip: he misreads the clue — "blue van" becomes "red van" — then confidently chases the wrong lead, the loop running perfectly on a wrong conclusion. Keeping the detective on track — guardrails, and the failure modes of ReAct — is a whole investigation of its own. That's the next video.
-->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8">
<svg viewBox="0 0 250 300" class="det-prof" style="width:160px;height:192px">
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
<h1 style="font-size:2.2rem">The whole framework, on one card</h1>
<div class="sl-box mt-3" style="max-width:560px"><b>ReAct</b> = <span class="sl-yellow">Thought → Action → Observation</span>, looped until the case is solved. Reason about the next step, take it with a tool, read the result — repeat.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>Which case would you point a detective-agent at? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole framework on a single card. ReAct equals Thought, Action, Observation, looped until the case is solved. The agent reasons about the next step, takes it with a tool, reads the result — and repeats. That's it. Quick question for you: which case would you point a detective-agent at? Drop it in the comments, and if this made ReAct click, like and subscribe for more AI ideas explained with a good analogy.
-->
