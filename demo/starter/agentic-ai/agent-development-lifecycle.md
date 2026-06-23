---
theme: default
title: "The Agent Development Lifecycle, Explained Like Building a House"
info: |
  ## The Agent Development Lifecycle, Explained Like Building a House
  ADLC — the structured loop for building, testing, deploying, and continuously improving AI
  agents — taught through the building-a-house analogy: brief with the architect, blueprint, build,
  inspect, move in, live in it, renovate — and what monitoring learns loops back into the next
  design. The phase timeline lands on slide 2 immediately, then the contrast (sketch vs house),
  the seven phases, a worked invoice-triage agent, the payoff, why it wins, and pitfalls. Slate
  (chalkboard) theme — same as react-detective. Einstein professor = guide; house = the agent.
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
<h1 style="font-size:3rem">The Agent Development Lifecycle, explained like <span class="sl-rose">building a house</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">from blueprint to move-in day — and the <i>renovations</i> after</div>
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

<svg viewBox="0 0 200 200" style="width:158px;height:158px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 168 L100 50 L170 168 Z"/>
<rect x="84" y="118" width="32" height="50"/>
<rect x="58" y="92" width="24" height="22"/>
<rect x="118" y="92" width="24" height="22"/>
<line x1="30" y1="168" x2="170" y2="168"/>
<path d="M50 50 L100 50" stroke="#E8A98F" stroke-width="3"/>
<circle cx="100" cy="50" r="5" fill="#F5D27A" stroke="#F5D27A"/>
<line x1="60" y1="62" x2="100" y2="50" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="4 4"/>
</g>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>ADLC is <span class="pen">building a house</span>: brief, blueprint, build, inspect, move in, live in it, renovate — and what you learn living in it <b>loops back</b> into the next design.</div>
</div>

<!--
Here's another way to understand the Agent Development Lifecycle — the ADLC — the building-a-house analogy. The single idea to hold onto: ADLC is building a house. You take the brief, draw the blueprint, build, inspect, move in, live in it, renovate — and what you learn living in it loops back into the next design. Let me show you that cycle straight away.
-->

---
class: slate-deck
---

# The house-build lifecycle

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 380" style="width:720px;height:auto;max-height:420px">
<defs>
<marker id="aa-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="aa-a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="aa-a3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<!-- base dim nodes -->
<g font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="10" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="65" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">BRIEF</text>
<text x="65" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">do we need a house?</text>

<rect x="132" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="187" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">BLUEPRINT</text>
<text x="187" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">the drawings</text>

<rect x="254" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="309" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">BUILD</text>
<text x="309" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">construction</text>

<rect x="376" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="431" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">INSPECT</text>
<text x="431" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">meets code?</text>

<rect x="498" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="553" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">MOVE-IN</text>
<text x="553" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">handover</text>

<rect x="620" y="120" width="110" height="70" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="675" y="150" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1">MAINTAIN</text>
<text x="675" y="172" style="font-size:11px" fill="#7C8A81" font-family="Patrick Hand,cursive">live in it</text>
</g>

<!-- dim connecting arrows -->
<g stroke="#9DABA2" stroke-width="2" fill="none">
<line x1="120" y1="155" x2="130" y2="155" marker-end="url(#aa-a1)"/>
<line x1="242" y1="155" x2="252" y2="155" marker-end="url(#aa-a1)"/>
<line x1="364" y1="155" x2="374" y2="155" marker-end="url(#aa-a1)"/>
<line x1="486" y1="155" x2="496" y2="155" marker-end="url(#aa-a1)"/>
<line x1="608" y1="155" x2="618" y2="155" marker-end="url(#aa-a1)"/>
</g>

<!-- lit nodes (v-click reveals) -->
<g v-click="1" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="7" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="65" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">BRIEF</text>
<text x="65" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">do we need a house?</text>
</g>

<g v-click="2" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="129" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="187" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">BLUEPRINT</text>
<text x="187" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">the drawings</text>
</g>

<g v-click="3" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="251" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="309" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">BUILD</text>
<text x="309" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">construction</text>
</g>

<g v-click="4" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="373" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="431" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">INSPECT</text>
<text x="431" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">meets code?</text>
</g>

<g v-click="5" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="495" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="553" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">MOVE-IN</text>
<text x="553" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">handover</text>
</g>

<!-- maintain lights + iterate loop back to blueprint -->
<g v-click="6" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="617" y="117" width="116" height="76" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="675" y="150" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1">MAINTAIN</text>
<text x="675" y="172" style="font-size:11px" fill="#F5D27A" font-family="Patrick Hand,cursive">live in it</text>
<!-- iterate loop arc: from maintain bottom back to blueprint bottom -->
<path d="M675 195 C 675 300 187 300 187 195" fill="none" stroke="#E8A98F" stroke-width="2.5" stroke-dasharray="7 6" marker-end="url(#aa-a3)"/>
<text x="431" y="312" style="font-size:13px;font-weight:700" fill="#E8A98F" letter-spacing="2">ITERATE → back to the blueprint</text>
</g>
</svg>
</div>

<!--
Here is the whole lifecycle, mapped to building a house — and watch each phase light up. It begins with the brief. First, the brief with the architect: do we even need a house, and what's it for? That's Discover — confirm an agent is even the right tool. Then the blueprint — the architectural drawings. That's Design: choose the agent's model, tools, memory, and guardrails. Then construction. That's Build: wire the model, tools, memory, and prompts together. Then the building inspector. That's Evaluate: does the agent meet code — accuracy and safety gates? Then move-in day — Deploy: hand it over, progressively, a canary rollout. Then you live in it — Monitor: telemetry and traces. And here's the key — what you learn living in it loops straight back to the blueprint. That's Iterate. The whole thing is a cycle, not a line. The rest of this deck just unpacks that picture.
-->

---
class: slate-deck
---

# A sketch vs a house

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 200 180" style="width:170px;height:153px">
<g fill="none" stroke="#E8A98F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 150 L100 50 L170 150"/>
<path d="M30 150 L170 150"/>
<rect x="84" y="104" width="32" height="46" stroke-dasharray="5 5"/>
<line x1="58" y1="80" x2="82" y2="80" stroke-dasharray="4 4"/>
<line x1="118" y1="80" x2="142" y2="80" stroke-dasharray="4 4"/>
<text x="100" y="36" text-anchor="middle" font-family="Caveat,cursive" style="font-size:30px;font-weight:700" fill="#E8A98F">?</text>
</g>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A DEMO / PROTOTYPE</div>
<div class="sl-rose" style="font-size:1.2rem">A beautiful sketch</div>
<div class="mt-1" style="font-size:.92rem">It <b>works in a controlled run</b>, on the prompts you showed it — but you can't live in a drawing.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 200 180" style="width:170px;height:153px">
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 150 L100 50 L170 150 Z"/>
<rect x="84" y="104" width="32" height="46"/>
<rect x="56" y="78" width="26" height="26"/>
<rect x="118" y="78" width="26" height="26"/>
<line x1="30" y1="150" x2="170" y2="150"/>
<path d="M40 150 L40 162 M160 150 L160 162 M70 150 L70 162 M130 150 L130 162"/>
</g>
<circle cx="100" cy="120" r="2.6" fill="#F5D27A"/>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A PRODUCTION AGENT</div>
<div class="sl-yellow" style="font-size:1.2rem">A house you can live in</div>
<div class="mt-1" style="font-size:.92rem">It's been <b>designed, inspected, monitored, and maintained</b> — a system you can trust and hand to people.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:740px"><b>A flashy demo</b> &nbsp;→&nbsp; <b>a system you can trust and improve</b></div>
</div>

<!--
So why does this lifecycle matter? Because there are really two kinds of AI output. A sketch is a demo — a prototype that works in a controlled run, on the prompts you showed it. It's a beautiful drawing, but you can't live in a drawing. A house, by contrast, is a production agent — one that's been designed, inspected, monitored, and maintained. It's a system you can actually trust and hand to people. That's the whole shift: a flashy demo becomes a system you can trust and improve. The lifecycle is what turns a sketch into a house.
-->

---
class: slate-deck
---

# The seven phases

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">every house-build phase maps to one move of the lifecycle</div>

<div class="grid grid-cols-4 gap-4 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click="1">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2m0 7h.01M13 12h2m-6 4h.01M13 16h2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">DISCOVER</div>
<div class="mt-1"><b>Do we even need an agent?</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Set the use case, metrics &amp; risk level.</div>
</div>
</div>

<div v-click="2">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m8 16l2-6l6-2l-2 6z"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v2m0 14v2m-9-9h2m14 0h2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">DESIGN</div>
<div class="mt-1"><b>Draw the blueprint</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Pick model, tools, memory &amp; guardrails.</div>
</div>
</div>

<div v-click="2">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m11.414 10l-7.383 7.418a2.09 2.09 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0L14.414 13m3.707 2.293l2.586-2.586a1 1 0 0 0 0-1.414l-7.586-7.586a1 1 0 0 0-1.414 0L9.121 6.293a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">BUILD</div>
<div class="mt-1"><b>Construction</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Wire prompts, tools &amp; retrieval in a harness.</div>
</div>
</div>

<div v-click="3">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">EVALUATE</div>
<div class="mt-1"><b>The building inspector</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Behavioral evals, red-teaming, human review.</div>
</div>
</div>

</div>

<div class="grid grid-cols-3 gap-4 mt-4" style="max-width:740px;margin-left:auto;margin-right:auto">

<div v-click="3">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 12v.01M3 21h18M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">DEPLOY</div>
<div class="mt-1"><b>Move-in day</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Canary rollout, sandboxing, rollback.</div>
</div>
</div>

<div v-click="4">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h4l3 8l4-16l3 8h4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">MONITOR</div>
<div class="mt-1"><b>Live in it</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Traces, drift, cost &amp; latency.</div>
</div>
</div>

<div v-click="4">
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="46" height="46" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">ITERATE</div>
<div class="mt-1"><b>Renovations</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">Traces → new evals; fix, re-eval, redeploy.</div>
</div>
</div>

</div>

<!--
Let's name the phases — seven moves, and every house-build phase maps to one. First, Discover: do we even need an agent? Set the use case, success metrics, scope, and risk level — the brief with the architect. Then Design: draw the blueprint — pick the model, tools, memory, guardrails, human-in-the-loop, and control flow. Then Build: construction — wire the prompts, tools, memory, and retrieval together in a harness. Then Evaluate: the building inspector — behavioral evals on labeled data, red-teaming, LLM-as-judge plus human review. Then Deploy: move-in day — a progressive canary rollout with rollback. Then Monitor: live in it — capture full traces, watch for drift in accuracy, cost, and latency. And finally Iterate: renovations — production traces become new eval cases, recurring failures become new metrics, and you fix, re-eval, and redeploy. The loop closes.
-->

---
class: slate-deck
---

# Worked example — an invoice agent

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">THE BUILD</div>An <span class="pen">invoice-triage</span> agent for the AP team</div>
</div>

<div class="mt-5 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DISCOVER</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 7h1m-1 6h6m-2 4h2"/></g></svg>
<span>~<b>200 invoices/day</b> in a dozen vendor formats. Do we need an agent? <span class="aa-hit">Yes — free-form layouts defeat fixed rules.</span> Goal: auto-extract &amp; categorize ≥95%, <b>zero auto-pay</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DESIGN</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m8 16l2-6l6-2l-2 6z"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v2m0 14v2m-9-9h2m14 0h2"/></g></svg>
<span>LLM core + <b>OCR tool</b> for scanned PDFs + business-rules layer + <b>vendor master-list</b> (memory) + <span class="aa-hit">human-approve gate for &gt; $10k</span>. Guardrail: never auto-pay; cite the source field.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">BUILD</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m11.414 10l-7.383 7.418a2.09 2.09 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0L14.414 13m3.707 2.293l2.586-2.586a1 1 0 0 0 0-1.414l-7.586-7.586a1 1 0 0 0-1.414 0L9.121 6.293a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0"/></svg>
<span>Wire the model, OCR tool, rules, prompts, and the <b>&gt;$10k escalation gate</b> in an agent harness.</span>
</div>

</div>

<!--
Let's build something real — an invoice-triage agent for the AP team. The team gets about two hundred invoices a day in a dozen vendor formats. Discover first: do we even need an agent? Yes — free-form vendor layouts defeat fixed rules. Set the goal: auto-extract and categorize ninety-five percent, with zero auto-pay. Then Design: an LLM core, an OCR tool for scanned PDFs, a business-rules layer, a vendor master-list for memory, and a human-approve gate for anything over ten thousand dollars. The guardrail: never auto-pay, and always cite the source field. Then Build: wire the model, the OCR tool, the rules, the prompts, and the ten-thousand-dollar escalation gate together in an agent harness. That's the first half of the lifecycle. Now we ship it — and live in it.
-->

---
class: slate-deck
---

# Ship it — and live in it

<div class="mt-5 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">EVALUATE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<span>Run on <b>50 labeled invoices</b>. Gates: extraction accuracy ≥95%, <span class="aa-hit">vendor-hallucination rate = 0</span>. Adversarial: a $9,999 invoice to confirm the gate fires at the boundary. Rebuild until it passes.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DEPLOY</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 12v.01M3 21h18M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>
<span><b>Canary rollout</b> — route 10% of real invoices through the agent first, watch the traces, then expand.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">MONITOR</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h4l3 8l4-16l3 8h4"/></svg>
<span>Traces reveal the agent occasionally returns a vendor name <span class="aa-hit">not in the master list</span> — a <b>hallucinated vendor</b> — on one invoice layout. Caught only because monitoring captured the full trajectory.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">ITERATE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
<span>Add a <b>vendor-verify tool</b> that checks every vendor against the master DB and escalates on no-match. The hallucinated-vendor trace becomes a <span class="aa-hit">new eval case</span>. Re-run evals, redeploy. The loop closes.</span>
</div>

</div>

<div v-click class="mt-5 flex justify-center">
<div class="aa-loop">↻ &nbsp;and the next monitoring cycle will surface the next edge case</div>
</div>

<!--
Now ship it — and live in it. Evaluate: run the agent on fifty human-labeled invoices. The gates: field-extraction accuracy above ninety-five percent, and a vendor-hallucination rate of zero. Adversarial test: feed it a nine-nine-nine-nine-dollar invoice to confirm the gate fires at the right boundary, plus a malformed invoice to test the exception path. Rebuild until the gates pass. Then Deploy: a canary rollout — route ten percent of real invoices through the agent first, watch the traces, then expand. Then Monitor: the traces reveal the agent occasionally returns a vendor name that isn't in the master list — a hallucinated vendor — on one specific invoice layout. Caught only because monitoring captured the full trajectory. Then Iterate: add a vendor-verify tool that checks every vendor against the master DB and escalates on no-match. The hallucinated-vendor trace becomes a new eval case. Re-run evals, redeploy — and the loop closes. The next monitoring cycle will surface the next edge case.
-->

---
class: slate-deck center
---

# A demo becomes a system

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:780px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"/><path d="M19 13.488V12h2l-9-9l-9 9h2v7a2 2 0 0 0 2 2h4.525M15 19l2 2l4-4"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">THE PAYOFF</div>
<div style="font-size:1.4rem;margin-top:.3rem">The invoice agent didn't just get <span class="sl-rose">built</span> — it got <b>inspected, watched, and renovated</b>. A demo becomes a system you can trust and improve.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:840px;margin-left:auto;margin-right:auto">
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE OLD WAY</div>
<div class="mt-1">Ship a <b>flashy prototype</b> and pray — it works in the demo, then silently degrades in the wild.</div>
</div>
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE AGENTIC WAY</div>
<div class="mt-1"><b>Design, inspect, monitor, iterate</b> — a system that <span class="sl-yellow">compounds in quality</span> with every cycle.</div>
</div>
</div>

<!--
So what did the lifecycle buy us? The payoff: a demo becomes a system you can trust and improve. The invoice agent didn't just get built — it got inspected, watched, and renovated. Compare the two approaches. The old way: ship a flashy prototype and pray — it works in the demo, then silently degrades in the wild. The agentic way: design, inspect, monitor, and iterate — a system that compounds in quality with every cycle. That difference is the whole point of the ADLC.
-->

---
class: slate-deck
---

# Why the lifecycle wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9V8a3 3 0 0 1 6 0v1M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1-10 0v-3a6 6 0 0 1 1-3m-5 4h4m10 0h4m-9 7v-6m-8 5l3.35-2M20 19l-3.35-2M4 7l3.75 2.4M20 7l-3.75 2.4"/></svg><div><b>Evals catch bugs</b><div class="sl-dim mt-1" style="font-size:.92rem">behavioral testing surfaces failures before a non-deterministic system reaches users</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0"/><path d="M21 12q-3.6 6-9 6t-9-6q3.6-6 9-6t9 6"/></g></svg><div><b>Monitoring catches drift</b><div class="sl-dim mt-1" style="font-size:.92rem">models, data, tools &amp; prompts all drift — traces make degradation visible</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m3 17l6-6l4 4l8-8"/><path d="M14 7h7v7"/></g></svg><div><b>Iteration compounds</b><div class="sl-dim mt-1" style="font-size:.92rem">each production trace becomes a new eval case — quality improves every cycle</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg><div><b>Guardrails ship safe</b><div class="sl-dim mt-1" style="font-size:.92rem">designing human-in-the-loop &amp; escalation up front means you can ship early without shipping blindly</div></div></div></div>
</div>

<!--
So why does the lifecycle win? Four reasons. One: evals catch bugs. Behavioral testing surfaces failures before a non-deterministic system ever reaches users. Two: monitoring catches drift. The world changes under a deployed agent — models, data, tools, and prompts all drift — and traces make that degradation visible. Three: iteration compounds. Each production trace becomes a new eval case, so quality improves with every cycle. And four: guardrails ship safe. Designing human-in-the-loop and escalation up front means you can ship early without shipping blindly. That's the power of treating an agent like a house you live in, not a sketch you frame.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if you skip a phase?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the lifecycle is only as strong as the phase you skipped — three ways teams go wrong</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m7-2l4 4m0-4l-4 4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">SKIP EVALS</div>
<div class="mt-1"><b>Move in before inspection</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">no behavioral validation for a system whose output varies run to run — unit tests aren't enough.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">BUILD BEFORE DESIGN</div>
<div class="mt-1"><b>Framing with no blueprint</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">an ad-hoc agent with no tool boundaries, memory model, or guardrails — demos fine, can't scale or be governed.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673A8.7 8.7 0 0 1 12 18q-5.4 0-9-6q1.908-3.18 4.32-4.674m2.86-1.146A9 9 0 0 1 12 6q5.4 0 9 6q-1 1.665-2.138 2.87M3 3l18 18"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">DEPLOY &amp; FORGET</div>
<div class="mt-1"><b>No monitoring, silent drift</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">the model updates, data shifts, tools change — without traces, degradation is invisible until it harms someone.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12V9a3 3 0 0 1 3-3h13m-3-3l3 3l-3 3m3 3v3a3 3 0 0 1-3 3H4m3 3l-3-3l3-3"/></svg>
<div><div class="hd">NEXT</div>Each pitfall maps to a phase you skipped — and each is a whole topic of its own. <span class="pen">Eval design, observability &amp; guardrails</span> are where the real engineering lives. That's the next video.</div>
</div>
</div>

<!--
The lifecycle is powerful — but skip a phase and the house falls down. So before we wrap, a common pitfall: what if you skip a phase? Here are three ways teams go wrong. First, skip evals — move in before inspection. Shipping without behavioral evals means no validation that the agent meets accuracy and safety bars. For a non-deterministic system, traditional unit tests are not enough — you need labeled datasets, multi-turn simulations, and red-teaming. Second, build before design — start framing with no blueprint. Skipping architecture gives you an ad-hoc agent with no defined tool boundaries, memory model, or guardrails. It demos fine but can't scale or be governed. Third, deploy and forget — no monitoring, silent drift. A deployed agent drifts as the model updates, data shifts, and tools change. Without traces, degradation is invisible until it causes harm. Each pitfall maps to a phase you skipped — and each is a whole topic of its own. Eval design, observability, and guardrails are where the real engineering lives. That's the next video.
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
<h1 style="font-size:2.2rem">The whole lifecycle, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>ADLC</b> = <span class="sl-yellow">brief → blueprint → build → inspect → move in → live in it → renovate</span> — and what you learn loops back. <b>Discover, Design, Build, Evaluate, Deploy, Monitor, Iterate</b> — a cycle, not a line.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">YOUR TURN</div>What's one agent you'd build with this lifecycle? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole lifecycle on a single card. ADLC equals brief, blueprint, build, inspect, move in, live in it, renovate — and what you learn loops back. Discover, Design, Build, Evaluate, Deploy, Monitor, Iterate — a cycle, not a line. That's it. Quick question for you: what's one agent you'd build with this lifecycle? Drop it in the comments — and if this made ADLC click, like and subscribe for more AI ideas explained with a good analogy.
-->