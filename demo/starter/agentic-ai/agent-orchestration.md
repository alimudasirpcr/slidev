---
theme: default
title: "AI Agent Orchestration, Explained Like a Symphony"
info: |
  ## AI Agent Orchestration, Explained Like a Symphony
  Agent orchestration taught through the symphony-conductor analogy: specialist agents are the
  orchestra sections (strings, brass, woodwinds, percussion — each a specialist); the orchestrator
  is the conductor, who does not play an instrument but cues the right section at the right time,
  sets the order, balances the blend, and re-cues on a wrong note toward one performance. The
  conductor + sections diagram lands on slide 2, then a research-briefing worked example runs
  researcher -> analyst -> writer -> reviewer with a wrong-note recovery. Slate (chalkboard)
  theme — same as react-detective & vectors. Einstein professor = guide; conductor = orchestrator.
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
<h1 style="font-size:3rem">Agent orchestration, explained like a <span class="sl-rose">symphony</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">coordinating <i>specialist</i> agents toward <i>one</i> performance</div>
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

<svg viewBox="0 0 170 180" class="aa-figure" style="width:150px;height:160px">
<g fill="none" stroke="#F2EFE4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="85" cy="34" r="16"/>
<path d="M85 50 L85 104"/>
<path d="M85 62 L56 84 M85 62 L114 56"/>
<rect x="60" y="104" width="50" height="10" rx="2"/>
<path d="M85 114 L85 138 M70 138 L100 138"/>
<line x1="114" y1="56" x2="150" y2="20" stroke="#F5D27A" stroke-width="3.6"/>
<circle cx="150" cy="20" r="2.4" fill="#F5D27A"/>
</g>
<circle cx="80" cy="31" r="2.4" fill="#F2EFE4"/><circle cx="90" cy="31" r="2.4" fill="#F2EFE4"/>
<path d="M79 40 q5 4 11 0" fill="none" stroke="#F2EFE4" stroke-width="2.4" stroke-linecap="round"/>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>Orchestration is the <span class="pen">conductor</span>: it doesn't play — it <b>coordinates</b>, cueing the right specialist agent at the right time toward one outcome.</div>
</div>

<!--
Here's another way to understand agent orchestration — the symphony analogy. The single idea to hold onto: orchestration is the conductor. It doesn't play an instrument itself; it coordinates, cueing the right specialist agent at the right time toward one outcome. Let me show you that conductor and sections straight away.
-->

---
class: slate-deck
---

# The conductor and the sections

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 440" style="width:720px;height:auto;max-height:460px">
<defs>
<marker id="ao-cue" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<marker id="ao-out" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
</defs>

<!-- the score / plan (music stand) -->
<g>
<rect x="300" y="186" width="160" height="40" rx="6" fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="2"/>
<line x1="316" y1="200" x2="444" y2="200" stroke="#9DABA2" stroke-width="1.4"/>
<line x1="316" y1="210" x2="420" y2="210" stroke="#9DABA2" stroke-width="1.4"/>
<text x="380" y="222" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">THE SCORE (the plan)</text>
<line x1="380" y1="186" x2="380" y2="170" stroke="#9DABA2" stroke-width="2"/>
<line x1="368" y1="170" x2="392" y2="170" stroke="#9DABA2" stroke-width="2"/>
</g>

<!-- conductor on podium (center) -->
<g>
<rect x="348" y="120" width="64" height="10" rx="3" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="2.5"/>
<g fill="none" stroke="#F2EFE4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<circle cx="380" cy="86" r="14"/>
<path d="M380 100 L380 120"/>
<path d="M380 108 L358 118 M380 108 L404 100"/>
<line x1="404" y1="100" x2="436" y2="74" stroke="#F5D27A" stroke-width="3"/>
<circle cx="436" cy="74" r="2.6" fill="#F5D27A"/>
</g>
<circle cx="375" cy="84" r="2.2" fill="#F2EFE4"/><circle cx="385" cy="84" r="2.2" fill="#F2EFE4"/>
<text x="380" y="150" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#F5D27A" letter-spacing="1">CONDUCTOR</text>
<text x="380" y="164" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">the orchestrator — cues, doesn't play</text>
</g>

<!-- STRINGS (top-left) -->
<g>
<rect x="40" y="36" width="180" height="64" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="130" y="62" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">STRINGS</text>
<text x="130" y="82" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">researcher · gather sources</text>
<path d="M60 96 q8 -7 16 0 t16 0 t16 0" fill="none" stroke="#9DABA2" stroke-width="2"/>
</g>

<!-- BRASS (top-right) -->
<g>
<rect x="540" y="36" width="180" height="64" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="630" y="62" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">BRASS</text>
<text x="630" y="82" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">analyst · synthesize</text>
<path d="M612 96 l16 -6 v12 z" fill="none" stroke="#9DABA2" stroke-width="2"/>
</g>

<!-- WOODWINDS (bottom-left) -->
<g>
<rect x="40" y="340" width="180" height="64" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="130" y="366" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">WOODWINDS</text>
<text x="130" y="386" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">writer · draft the piece</text>
<line x1="110" y1="352" x2="110" y2="396" stroke="#9DABA2" stroke-width="2"/>
<circle cx="110" cy="360" r="1.6" fill="#9DABA2"/><circle cx="110" cy="368" r="1.6" fill="#9DABA2"/><circle cx="110" cy="376" r="1.6" fill="#9DABA2"/>
</g>

<!-- PERCUSSION (bottom-right) -->
<g>
<rect x="540" y="340" width="180" height="64" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="630" y="366" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">PERCUSSION</text>
<text x="630" y="386" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#7C8A81">reviewer · fact-check</text>
<ellipse cx="630" cy="356" rx="14" ry="4" fill="none" stroke="#9DABA2" stroke-width="2"/>
<path d="M616 356 v12 a14 4 0 0 0 28 0 v-12" fill="none" stroke="#9DABA2" stroke-width="2"/>
</g>

<!-- v-click 1: cue STRINGS -->
<g v-click="1">
<path d="M345 100 C 280 90 220 84 188 80" fill="none" stroke="#F5D27A" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#ao-cue)"/>
<rect x="37" y="33" width="186" height="70" rx="16" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="3"/>
<text x="130" y="62" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">STRINGS</text>
<text x="130" y="82" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#C8C5BA">researcher · gather sources</text>
<path d="M60 96 q8 -7 16 0 t16 0 t16 0" fill="none" stroke="#F5D27A" stroke-width="2.4"/>
</g>

<!-- v-click 2: cue BRASS -->
<g v-click="2">
<path d="M415 100 C 480 90 540 84 572 80" fill="none" stroke="#F5D27A" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#ao-cue)"/>
<rect x="537" y="33" width="186" height="70" rx="16" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="3"/>
<text x="630" y="62" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">BRASS</text>
<text x="630" y="82" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#C8C5BA">analyst · synthesize</text>
<path d="M612 96 l16 -6 v12 z" fill="none" stroke="#F5D27A" stroke-width="2.4"/>
</g>

<!-- v-click 3: cue WOODWINDS -->
<g v-click="3">
<path d="M345 120 C 280 220 220 320 188 350" fill="none" stroke="#F5D27A" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#ao-cue)"/>
<rect x="37" y="337" width="186" height="70" rx="16" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="3"/>
<text x="130" y="366" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">WOODWINDS</text>
<text x="130" y="386" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#C8C5BA">writer · draft the piece</text>
<line x1="110" y1="352" x2="110" y2="396" stroke="#F5D27A" stroke-width="2.4"/>
<circle cx="110" cy="360" r="1.8" fill="#F5D27A"/><circle cx="110" cy="368" r="1.8" fill="#F5D27A"/><circle cx="110" cy="376" r="1.8" fill="#F5D27A"/>
</g>

<!-- v-click 4: cue PERCUSSION -->
<g v-click="4">
<path d="M415 120 C 480 220 540 320 572 350" fill="none" stroke="#F5D27A" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#ao-cue)"/>
<rect x="537" y="337" width="186" height="70" rx="16" fill="rgba(245,210,122,.07)" stroke="#F5D27A" stroke-width="3"/>
<text x="630" y="366" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:14px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">PERCUSSION</text>
<text x="630" y="386" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:12px" fill="#C8C5BA">reviewer · fact-check</text>
<ellipse cx="630" cy="356" rx="14" ry="4" fill="none" stroke="#F5D27A" stroke-width="2.4"/>
<path d="M616 356 v12 a14 4 0 0 0 28 0 v-12" fill="none" stroke="#F5D27A" stroke-width="2.4"/>
</g>

<!-- v-click 5: blend -> ONE PERFORMANCE -->
<g v-click="5">
<line x1="380" y1="252" x2="380" y2="276" stroke="#F2EFE4" stroke-width="2.5" marker-end="url(#ao-out)"/>
<rect x="275" y="278" width="210" height="46" rx="14" fill="rgba(242,239,228,.06)" stroke="#F2EFE4" stroke-width="2.5"/>
<text x="380" y="300" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#F2EFE4">ONE PERFORMANCE</text>
<text x="380" y="316" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:11px" fill="#9DABA2">the conductor blends the sections</text>
</g>
</svg>
</div>

<!--
Here is the whole picture — a symphony orchestra, run by a conductor. In the centre is the conductor on the podium, baton raised, and the music stand holding the score. Around the stage are four sections, each a specialist: the strings, the brass, the woodwinds, the percussion. Now watch the conductor cue them. He raises the baton and cues the strings — they play. Then the brass. Then the woodwinds. Then the percussion. Each section does its own part; the conductor never plays a note. And when everyone has played, the conductor blends all four sections into one performance. The conductor's whole job is who plays when, in what order, and how the parts merge. That is orchestration.
-->

---
class: slate-deck
---

# A soloist vs an orchestra

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 200" style="width:200px;height:166px">
<g fill="none" stroke="#E8A98F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<circle cx="120" cy="54" r="16"/>
<path d="M120 70 L120 130"/>
<path d="M120 84 L96 110 M120 84 L144 110"/>
<path d="M104 130 L136 130"/>
<line x1="144" y1="110" x2="176" y2="84" stroke="#F5D27A" stroke-width="3"/>
<circle cx="176" cy="84" r="3" fill="#F5D27A"/>
</g>
<circle cx="115" cy="52" r="2.6" fill="#F2EFE4"/><circle cx="125" cy="52" r="2.6" fill="#F2EFE4"/>
<path d="M114 60 q6 4 12 0" fill="none" stroke="#F2EFE4" stroke-width="2.2" stroke-linecap="round"/>
<text x="60" y="166" font-family="Caveat,cursive" style="font-size:26px;font-weight:700" fill="#E8A98F">one player, one part</text>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">A SINGLE AGENT</div>
<div class="sl-rose" style="font-size:1.15rem">One soloist</div>
<div class="mt-1" style="font-size:.92rem">One model, one prompt, one set of tools — it has to <b>do everything itself</b>, and one long reasoning chain is one long point of failure.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg viewBox="0 0 240 200" style="width:200px;height:166px">
<g fill="none" stroke="#F5D27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
<circle cx="120" cy="40" r="12"/>
<path d="M120 52 L120 70"/>
<path d="M120 60 L100 76 M120 60 L140 76"/>
<line x1="140" y1="76" x2="160" y2="58" stroke="#F5D27A" stroke-width="2.6"/>
<circle cx="60" cy="120" r="11"/>
<path d="M60 131 L60 165 M60 138 L48 158 M60 138 L72 158"/>
<circle cx="120" cy="120" r="11"/>
<path d="M120 131 L120 165 M120 138 L108 158 M120 138 L132 158"/>
<circle cx="180" cy="120" r="11"/>
<path d="M180 131 L180 165 M180 138 L168 158 M180 138 L192 158"/>
<path d="M108 76 L68 110 M132 76 L172 110 M120 70 L120 110"/>
</g>
<text x="36" y="190" font-family="Caveat,cursive" style="font-size:24px;font-weight:700" fill="#F5D27A">many parts, one piece</text>
</svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">AN ORCHESTRATED TEAM</div>
<div class="sl-yellow" style="font-size:1.15rem">A whole orchestra</div>
<div class="mt-1" style="font-size:.92rem">Specialist agents, each tuned with its own prompt and tools, <b>coordinated by a conductor</b> that cues, sequences, and blends them into one result.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:760px"><b>One soloist doing everything</b> &nbsp;→&nbsp; <b>specialists coordinated toward one performance</b></div>
</div>

<!--
So why does a conductor matter? Because there are two ways to play. First, the soloist: a single agent — one model, one prompt, one set of tools — that has to do everything itself. It works, but one long reasoning chain is one long point of failure, and it can only see one perspective. Second, the orchestra: a team of specialist agents, each tuned with its own prompt and tools, coordinated by a conductor that cues, sequences, and blends them into one result. That's the whole shift — from one soloist doing everything, to specialists coordinated toward one performance.
-->

---
class: slate-deck
---

# The conductor's four jobs

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">the conductor doesn't play — but the conductor is busy</div>

<div class="grid grid-cols-2 gap-5 mt-6" style="max-width:940px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">CUE</div>
<div class="mt-1"><b>Route the right subtask to the right section</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem"><span class="sl-dim">conductor:</span> "strings, <span class="sl-rose">you take the melody</span>."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path d="M11.795 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M14 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0m1-15v4M7 3v4m-4 4h16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M18 16.496V18l1 1" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">TEMPO</div>
<div class="mt-1"><b>Set the order — who plays when</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem"><span class="sl-dim">conductor:</span> "<span class="sl-rose">brass after strings</span>, not over them."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20h10M6 6l6-1l6 1m-6-3v17m-3-8L6 6l-3 6a3 3 0 0 0 6 0m12 0l-3-6l-3 6a3 3 0 0 0 6 0"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">BALANCE</div>
<div class="mt-1"><b>Blend the sections into one result</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem"><span class="sl-dim">conductor:</span> "<span class="sl-rose">soften the brass</span> so the strings carry."</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="50" height="50" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.78rem;letter-spacing:.1em">RECOVER</div>
<div class="mt-1"><b>Re-cue on a wrong note</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem"><span class="sl-dim">conductor:</span> "<span class="sl-rose">strings, that bar again</span> — louder and in tune."</div>
</div>
</div>

</div>

<!--
The conductor never plays a note — but the conductor has four jobs. First, cue: route the right subtask to the right section. The conductor says "strings, you take the melody." Second, tempo: set the order — who plays when. "Brass comes in after the strings, not over them." Third, balance: blend the sections into one result — "soften the brass so the strings can carry the line." And fourth, recover: re-cue on a wrong note — "strings, play that bar again, louder and in tune." Cue, tempo, balance, recover. That is the conductor's whole job — and it maps cleanly onto what an orchestrator agent does.
-->

---
class: slate-deck
---

# A research briefing — act 1

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:460px"><div class="hd">THE GOAL</div>Produce a <span class="pen">research briefing</span> on a topic.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CUE → STRINGS</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"/></svg>
<span>Conductor cues the <b>researcher</b> with the topic and search tools.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PLAYS →</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M6 4h12v4l-3 2v8l3 2v4H6v-4l3-2v-8L6 8z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
<span>Researcher returns a list of <b>citations and notes</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CUE → BRASS</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M15.5 13a3.5 3.5 0 0 0-3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1-7 0v-1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M17.5 16a3.5 3.5 0 0 0 0-7H17M19 9.3V6.5a3.5 3.5 0 0 0-7 0M6.5 16a3.5 3.5 0 0 1 0-7H7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
<span>Conductor cues the <b>analyst</b> with the researcher's output.</span>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="aa-loop">♭ &nbsp;analyst hits a wrong note — one source looks unreliable</div>
</div>

<!--
Let's run a real piece. The goal: produce a research briefing on a topic. The conductor raises the baton and cues the strings — the researcher agent, with its search tools. The researcher plays: it returns a list of citations and notes. Then the conductor cues the brass — the analyst agent, handing it the researcher's output to synthesize. But listen — the analyst hits a wrong note. One of those sources looks unreliable. That's a problem the conductor has to handle, and we'll see how in act two.
-->

---
class: slate-deck
---

# A research briefing — act 2

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">WRONG-NOTE RECOVERY</div>Analyst flags a <span class="pen">bad source</span> → conductor re-cues the researcher.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:780px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">RE-CUE → STRINGS</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
<span>Conductor sends the researcher back for <b>one replacement source</b>, then re-feeds the analyst.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CUE → WOODWINDS</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 17V5c0-1.121-.879-2-2-2s-2 .879-2 2v12l2 2zM16 7h4m-2 12H5a2 2 0 1 1 0-4h4a2 2 0 1 0 0-4H6"/></svg>
<span>Now the conductor cues the <b>writer</b> with the validated findings — it drafts the briefing.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CUE → PERCUSSION</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<span>Then the <b>reviewer</b> — it fact-checks every claim against the source list and returns corrections.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">BLEND →</span>
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0m10 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 8v8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M7 8a4 4 0 0 0 4 4h4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
<span>The conductor <b>synthesizes</b> — merging the reviewed draft into one coherent briefing.</span>
</div>

</div>

<!--
Act two. The wrong note doesn't end the performance — the conductor handles it. The analyst flagged a bad source, so the conductor re-cues the strings: it sends the researcher back for one replacement source, then re-feeds it to the analyst. Problem solved, no restart. Now the conductor moves on. It cues the woodwinds — the writer — with the validated findings, and the writer drafts the briefing. Then it cues the percussion — the reviewer — which fact-checks every claim against the source list and returns corrections. Finally the conductor blends: it synthesizes, merging the reviewed draft into one coherent briefing. Researcher, analyst, writer, reviewer — cued, sequenced, recovered, and blended by one conductor.
-->

---
class: slate-deck center
---

# Many specialists, one performance

<div v-click class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:780px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.4rem"><svg width="62" height="62" viewBox="0 0 24 24" style="color:#F5D27A"><path d="M9 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2m10 0H9m10 0h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><circle cx="17" cy="18" r="2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><circle cx="7" cy="18" r="2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg></div>
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">THE OUTPUT</div>
<div style="font-size:1.4rem;margin-top:.3rem"><b>One research briefing</b> — built by four specialists, <span class="sl-rose">coordinated by one conductor</span>.</div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-6 mt-7" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">SOLOIST</div>
<div class="mt-1">one agent <b>drafts the whole briefing alone</b> — one chain, one perspective, every error unrecoverable.</div>
</div>
<div class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">ORCHESTRATED</div>
<div class="mt-1">four specialists each <b>own their part</b>, a conductor cues and recovers, and the result is one coherent piece.</div>
</div>
</div>

<!--
And here's the payoff: many specialists, one performance. The output is a single research briefing — but it was built by four specialists, coordinated by one conductor. Compare the two approaches. The soloist drafts the whole briefing alone: one reasoning chain, one perspective, and every error unrecoverable. The orchestrated team has four specialists each owning their part, a conductor that cues and recovers, and the result is one coherent piece. That difference is the whole point of orchestration.
-->

---
class: slate-deck
---

# Why the orchestra wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 17a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm12 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1m-6-6v3"/></svg><div><b>Parallelism</b><div class="sl-dim mt-1" style="font-size:.92rem">independent sections play at once — the conductor fans them out, not one after another</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M3 21h4L20 8a1.5 1.5 0 0 0-4-4L3 17zM14.5 5.5l4 4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg><div><b>Specialization</b><div class="sl-dim mt-1" style="font-size:.92rem">each agent has its own prompt, tools, and model tier — the right capability at each step</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m12 3l3.35 3.35M9 15l-3.35 3.35m0-12.7L9 9m9.35-3.35L15 9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg><div><b>Resilience</b><div class="sl-dim mt-1" style="font-size:.92rem">a wrong note is re-cued in one section — you don't redo the whole performance</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path d="M14 3v4a1 1 0 0 0 1 1h4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2M9 9h1m-1 4h6m-6 4h6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg><div><b>One coherent output</b><div class="sl-dim mt-1" style="font-size:.92rem">the conductor synthesizes — reconciling conflicts, not just concatenating parts</div></div></div></div>
</div>

<!--
So why does the orchestra win? Four reasons. One: parallelism — independent sections can play at once, because the conductor fans them out instead of playing one after another. Two: specialization — each agent has its own prompt, tools, and model tier, so the task gets the right capability at each step. Three: resilience — a wrong note is re-cued in just one section; you don't have to redo the whole performance. And four: one coherent output — the conductor synthesizes, reconciling conflicts between sections rather than just concatenating their parts. That's the power of coordinating specialists instead of relying on one giant soloist.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the conductor loses the orchestra?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">orchestration is only as good as the conductor's discipline — three ways it breaks</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:204px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m2.7-6.3l12.6 12.6"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">CONDUCTOR PLAYS EVERY NOTE</div>
<div class="mt-1"><b>Micromanagement bottleneck</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">the conductor dictates every step — sections lose autonomy and everything funnels through one slow neck.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:204px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 4h4v4m-5 1l5-5M4 20l5-5m7 5h4v-4M4 4l16 16"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">NO SCORE</div>
<div class="mt-1"><b>Sections clash</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">no shared plan or schema-validated handoffs — agents overwrite each other and the blend can't reconcile it.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:204px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zm8 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">MISSED CUE</div>
<div class="mt-1"><b>A silent gap</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">a section never plays — an agent errors out and the failure is swallowed, leaving a hole in the result.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<div><div class="hd">NEXT</div>Keeping the conductor in line — <span class="pen">orchestration patterns &amp; failure modes</span> (hub-and-spoke vs mesh, the conductor as single point of failure) — is the next video.</div>
</div>
</div>

<!--
Orchestration is powerful — but it's only as good as the conductor's discipline. So before we wrap, a common pitfall: what if the conductor loses the orchestra? Three ways it breaks. First, the conductor plays every note — micromanagement. If the conductor dictates every step instead of handing off bounded subtasks, the sections lose autonomy and everything funnels through one slow neck; you pay orchestrator cost on every detail. Second, no score — the sections clash. Without a shared plan or schema-validated handoffs, agents overwrite each other's writes and the blend step can't reconcile the conflict. Third, a missed cue — a silent gap. A section never plays: an agent errors out and the failure is swallowed, leaving a hole in the result with no error surfaced. Keeping the conductor in line — orchestration patterns and the failure modes, like the conductor being a single point of failure — is a whole topic of its own. That's the next video.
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
<div class="sl-box mt-3" style="max-width:580px"><b>Orchestration</b> = the <span class="sl-yellow">conductor</span>: cue the right specialist agent at the right time, set the order, blend the results, and re-cue on a wrong note — <span class="sl-rose">many specialists, one performance</span>.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>What task would you split into sections — and who's your conductor? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole idea on a single card. Orchestration is the conductor: cue the right specialist agent at the right time, set the order, blend the results, and re-cue on a wrong note — many specialists, one performance. Quick question for you: what task would you split into sections, and who would be your conductor? Drop it in the comments — and if this made orchestration click, like and subscribe for more AI ideas explained with a good analogy.
-->