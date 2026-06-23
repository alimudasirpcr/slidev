---
theme: default
title: "Multi-Agent Systems, Explained Like a Hospital Team"
info: |
  ## Multi-Agent Systems, Explained Like a Hospital Team
  A multi-agent system taught through the hospital-team analogy: a complex case needs specialists.
  The attending physician is the orchestrator agent; cardiologist, radiologist, lab, pharmacist are
  specialist agents; referrals are handoffs; the shared chart is shared state/memory; the attending
  merges everything into one diagnosis. The hospital diagram lands on slide 2 immediately, then the
  one-GP-vs-team contrast, the four parts, a worked chest-pain case (triage → parallel consults →
  lab → pharmacy → merge), the payoff, why it wins, and common pitfalls. Slate (chalkboard) theme —
  same as react-detective. Einstein professor = guide; hospital team = the multi-agent system.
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
<h1 style="font-size:3rem">Multi-agent systems, explained like a <span class="sl-rose">hospital team</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">specialists, referrals, and one shared chart</div>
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

<svg viewBox="0 0 200 180" style="width:172px;height:155px">
<g fill="none" stroke="#F2EFE4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="10" width="172" height="160" rx="10"/>
<line x1="14" y1="40" x2="186" y2="40"/>
<circle cx="30" cy="25" r="4"/>
<circle cx="44" cy="25" r="4"/>
<path d="M70 150 Q100 140 130 150" stroke="#9DABA2" stroke-width="2.4"/>
</g>
<g fill="none" stroke="#F5D27A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(70,52) scale(2.2)">
<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
</g>
<text x="100" y="148" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">THE TEAM</text>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>A multi-agent system is a <span class="pen">hospital team</span>: specialists coordinated by an <b>attending</b>, sharing <b>one chart</b>, and merging their findings into <b>one diagnosis</b>.</div>
</div>

<!--
Here's another way to understand a multi-agent system — the hospital-team analogy. The single idea to hold onto: a multi-agent system is a hospital team — specialists coordinated by an attending, sharing one chart, and merging their findings into one diagnosis. Let me show you that team straight away.
-->

---
class: slate-deck
---

# The hospital, at a glance

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 440" style="width:730px;height:auto;max-height:440px">
<defs>
<marker id="aa-am" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="aa-ay" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="aa-ar" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<!-- the patient / case -->
<rect x="305" y="6" width="150" height="36" rx="12" fill="rgba(232,169,143,.05)" stroke="#E8A98F" stroke-width="2.5"/>
<text x="380" y="29" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F">PATIENT → COMPLEX CASE</text>
<line x1="380" y1="42" x2="380" y2="58" stroke="#9DABA2" stroke-width="2" marker-end="url(#aa-am)"/>

<!-- base nodes (dim) -->
<rect x="300" y="60" width="160" height="60" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="380" y="86" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">ATTENDING</text>
<text x="380" y="105" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">orchestrator</text>

<!-- specialist nodes (dim) -->
<rect x="24" y="186" width="150" height="66" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="99" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">CARDIOLOGIST</text>
<text x="99" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">history & risk</text>
<rect x="194" y="186" width="150" height="66" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="269" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">RADIOLOGIST</text>
<text x="269" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">ECG & imaging</text>
<rect x="364" y="186" width="150" height="66" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="439" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">LAB TECH</text>
<text x="439" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">bloods / troponin</text>
<rect x="534" y="186" width="150" height="66" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="609" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#9DABA2" letter-spacing="1.2">PHARMACIST</text>
<text x="609" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">drug interactions</text>

<!-- shared chart (dim) -->
<rect x="300" y="370" width="160" height="58" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="380" y="396" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">THE CHART</text>
<text x="380" y="415" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">shared state / memory</text>

<!-- referral arrows (dim) attending -> specialists -->
<line x1="350" y1="120" x2="110" y2="184" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#aa-am)"/>
<line x1="365" y1="120" x2="270" y2="184" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#aa-am)"/>
<line x1="395" y1="120" x2="438" y2="184" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#aa-am)"/>
<line x1="410" y1="120" x2="600" y2="184" stroke="#9DABA2" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#aa-am)"/>
<!-- write arrows (dim) specialists -> chart -->
<line x1="99" y1="252" x2="335" y2="368" stroke="#9DABA2" stroke-width="1.4" stroke-dasharray="3 4" marker-end="url(#aa-am)"/>
<line x1="269" y1="252" x2="360" y2="368" stroke="#9DABA2" stroke-width="1.4" stroke-dasharray="3 4" marker-end="url(#aa-am)"/>
<line x1="439" y1="252" x2="400" y2="368" stroke="#9DABA2" stroke-width="1.4" stroke-dasharray="3 4" marker-end="url(#aa-am)"/>
<line x1="609" y1="252" x2="425" y2="368" stroke="#9DABA2" stroke-width="1.4" stroke-dasharray="3 4" marker-end="url(#aa-am)"/>

<!-- step 1: ATTENDING lights up -->
<g v-click="1">
<rect x="297" y="57" width="166" height="66" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="380" y="86" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">ATTENDING</text>
<text x="380" y="105" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#F2EFE4">orchestrator</text>
</g>

<!-- step 2: cardio + radio consult (parallel) -->
<g v-click="2">
<rect x="21" y="183" width="156" height="72" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="99" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">CARDIOLOGIST</text>
<text x="99" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">history & risk</text>
<rect x="191" y="183" width="156" height="72" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="269" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">RADIOLOGIST</text>
<text x="269" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">ECG & imaging</text>
<line x1="350" y1="120" x2="110" y2="184" stroke="#F5D27A" stroke-width="2.4" marker-end="url(#aa-ay)"/>
<line x1="365" y1="120" x2="270" y2="184" stroke="#F5D27A" stroke-width="2.4" marker-end="url(#aa-ay)"/>
<text x="200" y="160" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">referral · in parallel</text>
</g>

<!-- step 3: lab + pharmacy consult -->
<g v-click="3">
<rect x="361" y="183" width="156" height="72" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="439" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">LAB TECH</text>
<text x="439" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">bloods / troponin</text>
<rect x="531" y="183" width="156" height="72" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="609" y="212" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F5D27A" letter-spacing="1.2">PHARMACIST</text>
<text x="609" y="234" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">drug interactions</text>
<line x1="395" y1="120" x2="438" y2="184" stroke="#F5D27A" stroke-width="2.4" marker-end="url(#aa-ay)"/>
<line x1="410" y1="120" x2="600" y2="184" stroke="#F5D27A" stroke-width="2.4" marker-end="url(#aa-ay)"/>
<text x="540" y="160" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">referral</text>
</g>

<!-- step 4: shared CHART lights up + write arrows -->
<g v-click="4">
<rect x="297" y="367" width="166" height="64" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="380" y="396" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">THE CHART</text>
<text x="380" y="415" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#F2EFE4">shared state / memory</text>
<line x1="99" y1="252" x2="335" y2="368" stroke="#E8A98F" stroke-width="2" marker-end="url(#aa-ar)"/>
<line x1="269" y1="252" x2="360" y2="368" stroke="#E8A98F" stroke-width="2" marker-end="url(#aa-ar)"/>
<line x1="439" y1="252" x2="400" y2="368" stroke="#E8A98F" stroke-width="2" marker-end="url(#aa-ar)"/>
<line x1="609" y1="252" x2="425" y2="368" stroke="#E8A98F" stroke-width="2" marker-end="url(#aa-ar)"/>
<text x="200" y="330" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">writes back to shared chart</text>
</g>

<!-- step 5: attending merges -> diagnosis -->
<g v-click="5">
<path d="M380 367 C 300 320 300 160 345 124" fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#aa-am)"/>
<text x="270" y="250" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F2EFE4" transform="rotate(90 270 250)">merge → diagnosis</text>
<rect x="455" y="60" width="150" height="60" rx="14" fill="rgba(242,239,228,.05)" stroke="#F2EFE4" stroke-width="2.5"/>
<text x="530" y="86" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F2EFE4" letter-spacing="1.3">DIAGNOSIS</text>
<text x="530" y="105" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#9DABA2">+ treatment plan</text>
</g>
</svg>
</div>

<!--
Here's that whole team, mapped to a real hospital — and watch it work. It starts with the patient and a complex case landing on the attending — the orchestrator — who takes it. First the attending triages: reads the chart, sees this needs more than one view, and plans the subtasks. Then it fans out, in parallel, consulting the cardiologist and the radiologist — each referral carrying the shared chart along. Next, the lab technician and the pharmacist — more specialists, each with its own role and tools. Every specialist writes findings back to the same shared chart — that's the shared state, the memory they all read and update. Finally the attending pulls it all together, merging the findings into a single diagnosis and treatment plan. Decompose, fan out, share, merge. The rest of this deck unpacks that picture.
-->

---
class: slate-deck
---

# Two ways to handle a case

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:920px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 200 170" style="width:178px;height:150px">
<g fill="none" stroke="#E8A98F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<rect x="16" y="14" width="168" height="146" rx="8"/>
<line x1="16" y1="40" x2="184" y2="40"/>
<circle cx="30" cy="27" r="3.4"/>
<circle cx="42" cy="27" r="3.4"/>
<path d="M50 130 Q100 120 150 130" stroke="#9DABA2" stroke-width="2"/>
</g>
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(78,52) scale(2.6)">
<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
</g>
<text x="100" y="140" text-anchor="middle" font-family="Caveat,cursive" style="font-size:30px;font-weight:700" fill="#E8A98F">1</text>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">ONE GENERALIST AGENT</div>
<div class="sl-rose" style="font-size:1.2rem">A single GP</div>
<div class="mt-1" style="font-size:.92rem">It handles <b>everything in one big prompt</b> — simple, but its depth runs out fast, and one context does it all.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 200 170" style="width:178px;height:150px">
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<rect x="16" y="14" width="168" height="146" rx="8"/>
<line x1="16" y1="40" x2="184" y2="40"/>
<circle cx="30" cy="27" r="3.4"/>
<circle cx="42" cy="27" r="3.4"/>
<path d="M50 130 Q100 118 150 130" stroke="#9DABA2" stroke-width="2"/>
</g>
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(74,50) scale(2.1)">
<path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-17.87a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"/>
</g>
<text x="100" y="140" text-anchor="middle" font-family="Caveat,cursive" style="font-size:30px;font-weight:700" fill="#F5D27A">4+</text>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A COORDINATED TEAM</div>
<div class="sl-yellow" style="font-size:1.2rem">Specialists + attending</div>
<div class="mt-1" style="font-size:.92rem">Each specialist owns <b>one facet</b>; the attending <b>merges</b> — deep, but it costs coordination.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:760px"><b>Simple &amp; shallow</b> &nbsp;→&nbsp; <b>deep, but you pay for coordination</b></div>
</div>

<!--
So why build a team? Because there are really two ways to handle a complex case. One is a single GP — a generalist agent doing everything itself. It's simple, but its depth is limited; it can only reason so far on one big prompt. The other is a coordinated team — specialists each working their own angle, sharing one chart, merging at the end. Far more capable, but it costs coordination. That's the trade-off: a single generalist is simple but shallow; a team is deep, but you pay for it in coordination cost and more failure points.
-->

---
class: slate-deck
---

# Four parts every team needs

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">strip a multi-agent system down and these four are always there</div>

<div class="grid grid-cols-2 gap-5 mt-7" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:148px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-17.87a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">SPECIALIST AGENTS</div>
<div class="mt-1"><b>Workers with focused roles</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Each has its own prompt and tools. Incomplete on its own.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:148px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4H5a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0V6a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 1 0 12 0v-3m-9-9v2M6 3v2"/><path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">ORCHESTRATOR</div>
<div class="mt-1"><b>The attending physician</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Decomposes the task, routes subtasks &amp; merges the results.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:148px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">SHARED STATE</div>
<div class="mt-1"><b>The chart</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">A common object every agent reads &amp; writes — kept consistent with reducers + a checkpointer.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:148px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">HANDOFF / MESSAGE</div>
<div class="mt-1"><b>The referral</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Control + a filtered slice of context passed to the next agent. Untyped handoffs fail silently.</div>
</div>
</div>

</div>

<!--
Let's name the pieces every multi-agent system is built from. First, specialist agents — workers with focused roles, prompts, and tools. The cardiologist, the radiologist — each has incomplete capability on its own. Second, the orchestrator — the attending. It decomposes the task, routes subtasks to the right specialist, and merges the results. Third, shared state — the chart. A common structured object every agent reads and writes, kept consistent with reducers and a checkpointer. And fourth, the handoff — the referral. The agent-to-agent transfer of control and a filtered slice of context. Untyped handoffs are the number-one failure mode, so they're treated like typed, versioned API contracts.
-->

---
class: slate-deck
---

# The case — chest pain

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">THE CASE</div>A patient arrives with <span class="pen">chest pain</span>. Diagnose &amp; treat.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">TRIAGE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4H5a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0V6a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 1 0 12 0v-3m-9-9v2M6 3v2"/><path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></g></svg>
<span>The <b>attending</b> reads the chart — chest pain needs <b>multiple specialist views</b> — and plans the subtasks.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CONSULT A</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19.5 13.572L12 21l-2.896-2.868m-6.117-8.104A5 5 0 0 1 12 7.006a5 5 0 1 1 7.5 6.572"/><path d="M3 13h2l2 3l2-6l1 3h3"/></g></svg>
<span>The <b>cardiologist</b> takes the history &amp; risk factors, and writes findings back to the chart.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CONSULT B</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M3 7V5a2 2 0 0 1 2-2h2M3 17v2a2 2 0 0 0 2 2h2M17 3h2a2 2 0 0 1 2 2v2m-4 14h2a2 2 0 0 0 2-2v-2"/></svg>
<span>At the <b>same time</b>, the <b>radiologist</b> runs the ECG &amp; imaging — both working concurrently.</span>
</div>

<div v-click class="mt-1 flex justify-center">
<div class="aa-loop">⇄ &nbsp;parallel writes to the chart need a merge reducer — but the two views land fast</div>
</div>

</div>

<!--
Let's run a real case. A patient arrives with chest pain — diagnose and treat. Step one: the attending triages. It reads the chart, recognizes that chest pain needs multiple specialist views, and plans the subtasks dynamically. Step two: it fans out to the cardiologist, who takes the history and risk factors, and writes findings back to the chart. At the same time, in parallel, the radiologist runs the ECG and imaging — both specialists working concurrently, both writing to the shared chart. Parallel writes to the chart need a merge reducer so they don't clobber each other — but the two views come back together fast.
-->

---
class: slate-deck
---

# The case continues — merge &amp; treat

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">CHART CARRIED FORWARD</div>each handoff carries the <span class="pen">shared chart</span> along</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CONSULT C</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3h6m-5 6h4m-4-6v6L6 20a.7.7 0 0 0 .5 1h11a.7.7 0 0 0 .5-1L14 9V3"/></svg>
<span>The <b>lab technician</b> runs cardiac enzymes &amp; troponin bloods — this depends on earlier work, so it runs <b>after</b>, not in parallel.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CONSULT D</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4.5 12.5l8-8a4.94 4.94 0 0 1 7 7l-8 8a4.94 4.94 0 0 1-7-7m4-4l7 7"/></svg>
<span>Lab results land on the chart; the attending routes to the <b>pharmacist</b> for a drug-interaction check on the proposed meds.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">MERGE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m18 4l3 3l-3 3m0 10l3-3l-3-3"/><path d="M3 7h3a5 5 0 0 1 5 5a5 5 0 0 0 5 5h5m0-10h-5a4.98 4.98 0 0 0-3 1m-4 8a5 5 0 0 1-3 1H3"/></g></svg>
<span>The <b>attending</b> pulls every specialist's output off the chart and <b>reconciles</b> any conflict into one view.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:580px"><b>Diagnosis + treatment plan.</b> The final chart is the <span class="sl-dim">audit trail</span> — and a checkpointer would resume from the last good state if any agent timed out.</div>
</div>

<!--
The case continues, with the shared chart carried forward into every handoff. Step three: the attending calls the lab technician for cardiac enzymes and troponin bloods. This depends on the earlier work, so it runs after, not in parallel. Step four: the lab results land on the chart, and the attending routes to the pharmacist for a drug-interaction check on the proposed meds. Step five: the attending — the merge step — pulls every specialist's output off the chart and reconciles any conflict. The result: a single diagnosis and treatment plan. The final chart is the audit trail — and if the lab had timed out, a checkpointer would let the run resume from the last good state rather than restarting from triage.
-->

---
class: slate-deck center
---

# Depth one agent can't reach

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:780px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="66" height="66" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/></g></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">THE PAYOFF</div>
<div style="font-size:1.4rem;margin-top:.3rem">The cardiologist's history, the radiologist's imaging, the lab's bloods, and the pharmacist's check — <span class="sl-rose">all reconciled into one plan</span>.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:840px;margin-left:auto;margin-right:auto">
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">SINGLE GENERALIST</div>
<div class="mt-1">gives you <b>one plausible answer</b> from one big prompt — and it may be wrong, with no way to see why.</div>
</div>
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">MULTI-AGENT TEAM</div>
<div class="mt-1">gives you a diagnosis backed by <b>four specialist views</b>, merged and cross-checked — and an audit trail you can re-read.</div>
</div>
</div>

<!--
Case solved. The payoff: a depth a single agent simply can't reach — the cardiologist's history, the radiologist's imaging, the lab's bloods, and the pharmacist's check, all reconciled into one plan. Compare the two. The single generalist gives you one plausible answer from one big prompt, and it may be wrong, with no way to see why. The team gives you a diagnosis backed by four specialist views, merged and cross-checked — and an audit trail you can re-read. That difference is the whole point of a multi-agent system.
-->

---
class: slate-deck
---

# Why the team wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4H5a2 2 0 0 0-2 2v3.5a5.5 5.5 0 0 0 11 0V6a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 1 0 12 0v-3m-9-9v2M6 3v2"/><path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></g></svg><div><b>Specialization</b><div class="sl-dim mt-1" style="font-size:.92rem">each agent has a focused role and its own tools — real depth per facet</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 17h-8l-3.5-5H3m18-5h-8l-3.495 5"/><path d="m18 10l3-3l-3-3m0 16l3-3l-3-3"/></g></svg><div><b>Parallelism</b><div class="sl-dim mt-1" style="font-size:.92rem">independent facets explored at once — Anthropic's agent cut research time ~90%</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 17a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm12 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1m-6-6v3"/></svg><div><b>Separation of concerns</b><div class="sl-dim mt-1" style="font-size:.92rem">each agent works in an isolated sub-context — one prompt isn't polluted by everything</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="m9 12l2 2l4-4"/></g></svg><div><b>Handles complexity</b><div class="sl-dim mt-1" style="font-size:.92rem">outperforms single agents ~90% on tasks needing independent directions</div></div></div></div>
</div>

<!--
So why does the team win? Four reasons. One: specialization — each agent has a focused role and its own tools, so each facet of the problem gets real depth. Two: parallelism — independent facets are explored at the same time; Anthropic's research agent cut research time about ninety percent with three to five parallel subagents. Three: separation of concerns — each agent works in its own isolated context, so one big prompt doesn't get polluted by everything at once. And four: it handles complexity a single agent can't — Anthropic reports multi-agent systems outperform single agents by about ninety percent on tasks that need independent directions. That's the power of a coordinated team.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the hospital mismanages the team?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a team is only as good as its coordination — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:1000px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-17.87a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">TOO MANY SPECIALISTS</div>
<div class="mt-1"><b>A committee that never decides</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">mesh links grow as N(N-1)/2 — 5 agents = 10 links, 10 = 45. Coordination cost exceeds value. Premature multi-agent = the new premature microservices.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-4v4m0 4h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">CHART DRIFT</div>
<div class="mt-1"><b>Specialists read stale state</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">a specialist reads an out-of-date chart and reaches a contradictory conclusion. The fix isn't "keep it updated" — it's reducers + a checkpointer + version pinning.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m18 4l3 3l-3 3m0 10l3-3l-3-3"/><path d="M3 7h3a5 5 0 0 1 5 5a5 5 0 0 0 5 5h5m0-10h-5a4.98 4.98 0 0 0-3 1m-4 8a5 5 0 0 1-3 1H3"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">NO ATTENDING</div>
<div class="mt-1"><b>Everyone shouts at once</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">remove the orchestrator and specialists produce unmerged, contradictory output. A swarm with no merge step is just noise — cap max_turns or you loop forever.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01"/></svg>
<div><div class="hd">NEXT CASE</div>Picking the right pattern — <span class="pen">supervisor vs swarm vs pipeline vs orchestrator-worker</span> — and taming these failure modes is a whole investigation of its own. That's the next video.</div>
</div>
</div>

<!--
A team is powerful — but coordination isn't free. So before we wrap, a common pitfall: what happens when the hospital mismanages the team? Here are three ways it breaks. First, too many specialists. Coordination overhead exceeds value — a committee that never decides. Links in a mesh grow quadratically: N times N-minus-one over two — five agents is ten links, ten is forty-five. Premature multi-agent decomposition is the new premature microservices. Second, chart drift. A specialist reads stale shared state and reaches a conclusion that contradicts the others. The fix isn't just "keep the chart updated" — it's reducers, a checkpointer, and version pinning. Third, no attending. Remove the orchestrator and the specialists all shout at once — unmerged, contradictory output, with no one to reconcile it. A swarm with no merge step is just noise. Choosing the right pattern — supervisor, swarm, pipeline, or orchestrator-worker — and taming these failure modes is a whole investigation of its own. That's the next video.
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
<h1 style="font-size:2.2rem">The whole system, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>A multi-agent system</b> = <span class="sl-yellow">specialists + an attending</span>, sharing <span class="sl-yellow">one chart</span>, merging into <span class="sl-yellow">one diagnosis</span>. Decompose, fan out (in parallel), share state, merge — repeat for each case.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">YOUR TURN</div>What problem would you hand to a <span class="pen">team of agents</span> instead of one? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole system on a single card. A multi-agent system equals specialists plus an attending, sharing one chart, merging into one diagnosis. The attending decomposes the task, fans out to specialists in parallel, they share state on the chart, and the attending merges the results — repeat for each case. That's it. Quick question for you: what problem would you hand to a team of agents instead of one? Drop it in the comments, and if this made it click, like and subscribe for more AI ideas explained with a good analogy.
-->