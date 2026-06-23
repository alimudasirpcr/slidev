---
theme: default
title: "LangGraph, Explained Like a Subway Map You Can Run"
info: |
  ## LangGraph, Explained Like a Subway Map You Can Run
  LangGraph taught through the subway-map analogy: stations are nodes, tracks are edges,
  switches are conditional edges, the passenger is shared state, loop lines are cycles,
  checkpoint stations let you pause/resume, and conductor gates are human-in-the-loop
  approval. The subway map lands on slide 2 immediately, then the contrast with LangChain's
  straight chains, the six map pieces, a draft-review-publish worked example, the payoff,
  why it wins, pitfalls, and recap. Slate (chalkboard) theme — same as react-detective &
  vectors. Einstein professor = guide; subway map = the runnable graph.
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
<h1 style="font-size:3rem">LangGraph, explained like a <span class="sl-rose">subway map you can run</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">stations, switches, and state — the graph that tames the <i>agent loop</i></div>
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
<div class="note-card note-stick" style="max-width:640px"><div class="hd">THE ONE IDEA</div>LangGraph is a <span class="pen">subway map you can run as a program</span>. Stations are steps, switches are decisions, the passenger is the shared state, loop lines are cycles, and checkpoints let you pause and resume.</div>
</div>

<!--
Here's a way to understand LangGraph — the subway-map analogy. The single idea to hold onto: LangGraph is a subway map you can run as a program. Stations are steps, switches are decisions, the passenger is the shared state, loop lines are cycles, and checkpoints let you pause and resume. Let me draw that map straight away.
-->

---
class: slate-deck
---

# The subway map, running

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 430" style="width:720px;height:auto;max-height:440px">
<defs>
<marker id="lg-a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="lg-a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
<marker id="lg-a3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F2EFE4"/></marker>
<marker id="lg-a4" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#F5D27A"/></marker>
<g id="lg-tok">
<circle cx="0" cy="0" r="13" fill="#F5D27A" stroke="#2E3C36" stroke-width="2"/>
<g fill="none" stroke="#2E3C36" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(-7,-7) scale(0.58)">
<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm5-2V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 5v.01"/>
<path d="M3 13a20 20 0 0 0 18 0"/>
</g>
</g>
</defs>

<!-- base tracks (dim) -->
<line x1="202" y1="191" x2="298" y2="191" stroke="#9DABA2" stroke-width="3"/>
<line x1="422" y1="191" x2="478" y2="191" stroke="#9DABA2" stroke-width="3"/>
<line x1="602" y1="191" x2="618" y2="191" stroke="#9DABA2" stroke-width="3"/>

<!-- loop line back (dim) -->
<path d="M360 222 C 360 300 140 300 140 222" fill="none" stroke="#9DABA2" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#lg-a1)"/>
<text x="250" y="318" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#9DABA2" letter-spacing="1">LOOP LINE (needs work → back)</text>

<!-- checkpoint markers (dim) -->
<g stroke="#9DABA2" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M134 138 l0 -16"/><path d="M354 138 l0 -16"/><path d="M534 138 l0 -16"/><path d="M674 138 l0 -16"/>
<circle cx="134" cy="120" r="3" fill="#9DABA2"/><circle cx="354" cy="120" r="3" fill="#9DABA2"/>
<circle cx="534" cy="120" r="3" fill="#9DABA2"/><circle cx="674" cy="120" r="3" fill="#9DABA2"/>
</g>

<!-- base stations (dim) -->
<g>
<rect x="78" y="160" width="124" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="140" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">DRAFT</text>
<text x="140" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">write a draft</text>
<rect x="298" y="160" width="124" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="360" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">REVIEW</text>
<text x="360" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">grade the draft</text>
<rect x="478" y="160" width="124" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="540" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">GATE</text>
<text x="540" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">human approval</text>
<rect x="618" y="160" width="124" height="62" rx="14" fill="rgba(242,239,228,.02)" stroke="#9DABA2" stroke-width="2"/>
<text x="680" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">PUBLISH</text>
<text x="680" y="208" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:13px" fill="#7C8A81">ship it</text>
</g>

<!-- switch symbol at REVIEW exit -->
<g><path d="M422 191 l14 -12 l14 12 l-14 12 Z" fill="rgba(157,171,162,.08)" stroke="#9DABA2" stroke-width="2"/></g>
<text x="436" y="168" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#9DABA2">SWITCH</text>

<!-- v1: passenger at DRAFT -->
<g v-click="1">
<rect x="75" y="157" width="130" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="140" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">DRAFT</text>
<use href="#lg-tok" x="140" y="245"/>
<text x="140" y="270" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">STATE</text>
</g>

<!-- v2: passenger at REVIEW, switch inspects -->
<g v-click="2">
<rect x="295" y="157" width="130" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="360" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">REVIEW</text>
<path d="M422 191 l14 -12 l14 12 l-14 12 Z" fill="rgba(245,210,122,.10)" stroke="#F5D27A" stroke-width="2.5"/>
<text x="436" y="168" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">SWITCH</text>
<use href="#lg-tok" x="360" y="245"/>
<text x="360" y="270" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">STATE</text>
</g>

<!-- v3: needs work → loop back -->
<g v-click="3">
<path d="M360 222 C 360 300 140 300 140 222" fill="none" stroke="#E8A98F" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#lg-a2)"/>
<text x="250" y="318" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:11px;font-weight:700" fill="#E8A98F" letter-spacing="1">LOOP LINE (needs work → back)</text>
<rect x="75" y="157" width="130" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="140" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">DRAFT</text>
<use href="#lg-tok" x="140" y="245"/>
<text x="140" y="270" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">LOOP</text>
</g>

<!-- v4: ready → switch routes forward to GATE (conductor pause) -->
<g v-click="4">
<line x1="422" y1="191" x2="478" y2="191" stroke="#F5D27A" stroke-width="3.5" marker-end="url(#lg-a4)"/>
<rect x="475" y="157" width="130" height="68" rx="16" fill="rgba(232,169,143,.06)" stroke="#E8A98F" stroke-width="3"/>
<text x="540" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#E8A98F" letter-spacing="1.5">GATE</text>
<g transform="translate(528,128) scale(0.5)"><path fill="none" stroke="#E8A98F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></g>
<text x="540" y="124" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">HOLD</text>
<use href="#lg-tok" x="540" y="245" style="color:#E8A98F"/>
<text x="540" y="270" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#E8A98F">PAUSED</text>
</g>

<!-- v5: approve → PUBLISH, checkpoints all lit -->
<g v-click="5">
<line x1="602" y1="191" x2="618" y2="191" stroke="#F5D27A" stroke-width="3.5" marker-end="url(#lg-a4)"/>
<rect x="615" y="157" width="130" height="68" rx="16" fill="rgba(245,210,122,.05)" stroke="#F5D27A" stroke-width="3"/>
<text x="680" y="188" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:15px;font-weight:700" fill="#F5D27A" letter-spacing="1.5">PUBLISH</text>
<use href="#lg-tok" x="680" y="245"/>
<text x="680" y="270" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:10px;font-weight:700" fill="#F5D27A">DONE</text>
<g stroke="#F5D27A" fill="#F5D27A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle cx="134" cy="120" r="3"/><circle cx="354" cy="120" r="3"/><circle cx="534" cy="120" r="3"/><circle cx="674" cy="120" r="3"/>
</g>
<text x="380" y="400" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:14px" fill="#F5D27A">checkpoint saved at every stop → resume from the last one</text>
</g>

</svg>
</div>

<!--
Here is that map — a subway line you can actually run. Five things to spot: the stations, the tracks, the switch, the loop line back, and the checkpoint markers. Now watch the passenger ride it. The passenger — that's the shared state — boards at the first station, DRAFT. Each station is a node: a function that takes the state, does some work, and hands back a partial update. It rides the track to REVIEW. Here's the switch — a conditional edge. It inspects the state and picks the next station. REVIEW says "needs work" — so the switch routes backward along the loop line, straight back to DRAFT. That backward edge is the agent loop, the cycle a linear chain can't express. Next pass, the draft is better. REVIEW says "ready" — so the switch routes forward, but not to publish yet. It stops at the conductor gate, a human-in-the-loop check. A human approves, the gate opens, and the passenger reaches PUBLISH. And notice the checkpoint markers — at every stop the state is saved, so a crash here just means resuming from the last station. That's the whole map, running.
-->

---
class: slate-deck
---

# Two ways to wire your agent

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">a straight track, or a switchable map</div>

<div class="grid grid-cols-2 gap-8 mt-6" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:228px;text-align:center;display:flex;flex-direction:column;align-items:center">
<svg width="52" height="52" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6 6l6-6m-6-6l6 6"/></svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.3rem">LANGCHAIN · LINEAR CHAIN</div>
<div class="sl-rose" style="font-size:1.2rem;margin-top:.2rem">A straight track</div>
<div class="mt-2" style="font-size:.92rem">Runs <b>start to finish</b>, one step into the next. It can't <span class="sl-rose">loop</span>, can't <span class="sl-rose">branch</span>, can't <span class="sl-rose">pause</span>. Great for a pipeline — hopeless for an agent that has to retry.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:228px;text-align:center;display:flex;flex-direction:column;align-items:center">
<svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 17a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm12 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1m-6-6v3"/></svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.3rem">LANGGRAPH · RUNNABLE GRAPH</div>
<div class="sl-yellow" style="font-size:1.2rem;margin-top:.2rem">A switchable map</div>
<div class="mt-2" style="font-size:.92rem">Adds the three things an agent needs: <span class="sl-yellow">cycles</span> to retry, <span class="sl-yellow">shared state</span> carried station to station, and <span class="sl-yellow">control</span> over where execution goes next.</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:760px"><b class="sl-dim" style="color:#9DABA2">the LangChain team's rule of thumb:</b> &nbsp;if it draws a <b>straight arrow</b>, use LangChain &nbsp;·&nbsp; if it draws a <b class="sl-yellow">diamond</b> (a decision), use LangGraph</div>
</div>

<!--
So why does this map matter? Because there are really two ways to wire your agent. First, a straight track — that's LangChain's linear chain. It runs start to finish, one step into the next. It cannot loop, cannot branch, cannot pause. Great for a pipeline, hopeless for an agent that needs to retry. Second, a switchable map — that's LangGraph. It adds the three things an agent actually needs: cycles to retry, shared state carried between stations, and control over where execution goes next. The LangChain team's own rule: if your agent draws a straight arrow, use LangChain; if it draws a diamond — a decision — use LangGraph.
-->

---
class: slate-deck
---

# Six parts of the map

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">three about routing, three about the passenger &amp; control</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click="1">
<div class="sl-box" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0"/><path d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">NODES</div>
<div class="mt-1"><b>Stations</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem"><span class="sl-dim">add_node</span> — state in, update out.</div>
</div>
</div>

<div v-click="1">
<div class="sl-box" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6 6l6-6m-6-6l6 6"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">EDGES</div>
<div class="mt-1"><b>Tracks</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem"><span class="sl-dim">add_edge</span> — fixed track to the next node.</div>
</div>
</div>

<div v-click="2">
<div class="sl-box" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 8v8m2 2h6a2 2 0 0 0 2-2v-5"/><path d="m14 14l3-3l3 3"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">CONDITIONAL EDGES</div>
<div class="mt-1"><b>Switches</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem"><span class="sl-dim">add_conditional_edges</span> — routes by state.</div>
</div>
</div>

<div v-click="3">
<div class="sl-box rose" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm5-2V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 5v.01"/><path d="M3 13a20 20 0 0 0 18 0"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">STATE</div>
<div class="mt-1"><b>The passenger</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem">Typed schema, merged via <span class="sl-dim">reducers</span>.</div>
</div>
</div>

<div v-click="4">
<div class="sl-box" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1-7 0a5 5 0 0 0-7 0zm0 16v-7"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">CHECKPOINT</div>
<div class="mt-1"><b>The saved stop</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem">Saves state — <span class="sl-dim">pause · resume · time-travel</span>.</div>
</div>
</div>

<div v-click="4">
<div class="sl-box rose" style="min-height:140px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">HUMAN GATE</div>
<div class="mt-1"><b>The conductor</b></div>
<div class="sl-dim mt-2" style="font-size:.86rem"><span class="sl-dim">interrupt()</span> — pause for human approval.</div>
</div>
</div>

</div>

<!--
Now let's name the parts of the map — six pieces, three of them about routing, three about the passenger and control. Stations and tracks: a NODE is a function — it receives the state and returns a partial update. An EDGE is a fixed track to the next station. You add them with add_node and add_edge. The switch — a conditional edge. add_conditional_edges inspects the state and routes to the next node. This is what gives you branching, loops, and fan-out. The passenger — the shared State, a typed schema. Here's the refinement: the passenger doesn't get mutated in place. At each station it hands in a slip of changes, and a freshly-merged passenger boards the next train — merged via per-field reducers. Finally, two control pieces. A checkpoint saves the state at every stop — pause, resume, even time-travel to any earlier station. And a conductor gate is interrupt — it pauses for a human to approve before a risky station.
-->

---
class: slate-deck
---

# Worked example — draft, review, publish

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:520px"><div class="hd">THE AGENT</div>Turn a rough prompt into a <span class="pen">published draft</span> — looping until it's good, with a human approving the final.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">STATE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm5-2V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 5v.01"/><path d="M3 13a20 20 0 0 0 18 0"/></g></svg>
<span>The passenger boards: <b>state = { draft, status, attempts }</b>. A typed schema every station reads and updates.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DRAFT</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 20h4L18.5 9.5a2.828 2.828 0 1 0-4-4L4 16zm9.5-13.5l4 4"/></svg>
<span>Station one calls the LLM, writes a draft, bumps the counter — returns <b>{ draft, attempts: attempts+1 }</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">REVIEW</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"/></svg>
<span>Station two grades the draft and sets <b>status = "needs_work"</b> or <b>"ready"</b>.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SWITCH</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M5 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 8v8m2 2h6a2 2 0 0 0 2-2v-5"/><path d="m14 14l3-3l3 3"/></g></svg>
<span>The conditional edge reads <b>status</b>. <span class="aa-hit">"needs_work" → back to DRAFT</span>. That's the loop — bounded by the attempt counter so a stuck LLM can't ride forever.</span>
</div>

</div>

<!--
Let's run a real agent: draft, review, publish. The passenger is a state holding the draft, a status, and an attempt counter. The passenger boards — state with draft, status, and attempts. That typed schema is what every station reads and updates. Station one, DRAFT: the node calls the LLM, writes a draft, and bumps the attempt counter. It returns just the keys it touched. Station two, REVIEW: the node evaluates the draft and sets status to "needs_work" or "ready". Now the switch reads status. "needs_work" — so the conditional edge routes backward to DRAFT. That's the loop, bounded by an attempt counter so a stuck LLM can't ride forever.
-->

---
class: slate-deck
---

# The map completes — loop, gate, publish

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:520px"><div class="hd">ROUND TWO</div>the improved draft rides back through <span class="pen">review</span></div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">DRAFT 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
<span>The loop returns to DRAFT with the feedback in state. A better draft comes out, and the passenger rides to <b>REVIEW</b>.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">REVIEW 2</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0m18 11l-6-6"/></svg>
<span>This time the draft passes: <b>status = "ready"</b>. The switch routes <b>forward</b> — but to the conductor gate, not straight to publish.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">GATE</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.46 20.846A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-.09 7.06M15 19l2 2l4-4"/></svg>
<span>The gate calls <b>interrupt()</b> and pauses — state is saved. A human reviews the draft, then resumes with <b>Command(resume="approve")</b>. The gate opens.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">PUBLISH</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4h10l4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2"/><path d="M10 14a2 2 0 1 0 4 0a2 2 0 1 0-4 0m4-10v4H8V4"/></g></svg>
<span>Through to PUBLISH — the run ends. Because a checkpointer saved every stop, a crash mid-run just means restarting with the same <b>thread_id</b> and resuming from the last checkpoint.</span>
</div>

</div>

<!--
Round two. The improved draft rides back through REVIEW. The loop returns to DRAFT with the feedback in state; a better draft comes out, and the passenger rides to REVIEW. This time the draft passes: status is "ready". The switch routes forward — but to the conductor gate, not straight to publish. The gate calls interrupt and pauses; state is saved. A human reviews the draft and resumes with a Command. The gate opens. Through to PUBLISH — the agent finalizes and the run ends. And because a checkpointer saved every stop, a crash mid-run just means restarting with the same thread_id and resuming from the last checkpoint. Result: a draft that iterated until good, a human who approved it, and a run that survived a crash. That's the map, end to end.
-->

---
class: slate-deck
---

# The payoff — the loop, made explicit

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the control flow IS the diagram</div>

<div class="grid grid-cols-2 gap-8 mt-6" style="max-width:880px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:200px;text-align:center;display:flex;flex-direction:column;align-items:center">
<svg width="52" height="52" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-6 6l6-6m-6-6l6 6"/></svg>
<div class="sl-rose" style="font-size:1.15rem;margin-top:.3rem">The old way — a linear chain</div>
<div class="mt-2" style="font-size:.92rem">Runs straight through. Can't <span class="sl-rose">loop</span> when the draft is bad, can't <span class="sl-rose">pause</span> for a human, can't <span class="sl-rose">recover</span> from a crash. You bolt all that on by hand — badly.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:200px;text-align:center;display:flex;flex-direction:column;align-items:center">
<svg width="52" height="52" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
<div class="sl-yellow" style="font-size:1.15rem;margin-top:.3rem">The LangGraph way</div>
<div class="mt-2" style="font-size:.92rem">The loop <b>is</b> the graph. <span class="sl-yellow">Cycles</span> retry, <span class="sl-yellow">shared state</span> carries the work, <span class="sl-yellow">checkpoints</span> persist, the <span class="sl-yellow">conductor gate</span> gives a real approval step.</div>
</div>
</div>

</div>

<div v-click class="mt-7 flex justify-center">
<div class="sl-box" style="text-align:center;max-width:760px">From a <b>chain you debug in your head</b> &nbsp;→&nbsp; a <b class="sl-yellow">map you can read, run, and resume</b>.</div>
</div>

<!--
So here's the payoff: the agent loop, made explicit and runnable. The old way — a linear chain — runs straight through. It can't loop when the draft is bad, can't pause for a human, can't recover from a crash. You bolt all that on by hand, badly. The LangGraph way — the loop is the graph. Cycles retry, shared state carries the work, checkpoints persist, and the conductor gate gives you a real approval step. The control flow is the diagram. One shift: from a chain you debug in your head, to a map you can read, run, and resume.
-->

---
class: slate-deck
---

# Why the map wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg><div><b>Cycles</b><div class="sl-dim mt-1" style="font-size:.92rem">a backward conditional edge gives you the agent loop — observe, decide, retry — bounded by a recursion limit so it can't spin forever</div></div></div></div>

<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm5-2V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 5v.01"/><path d="M3 13a20 20 0 0 0 18 0"/></g></svg><div><b>Shared state</b><div class="sl-dim mt-1" style="font-size:.92rem">a typed schema with reducer merge semantics — even parallel branches merge cleanly (merge-before-route, so the switch always sees consistent state)</div></div></div></div>

<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8v4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></g></svg><div><b>Persistence &amp; resume</b><div class="sl-dim mt-1" style="font-size:.92rem">a checkpoint at every superstep — a long run survives a crash, resumes from the last stop, time-travels to any earlier state</div></div></div></div>

<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M6 21v-2a4 4 0 0 1 4-4h4m1 4l2 2l4-4"/></svg><div><b>Human control</b><div class="sl-dim mt-1" style="font-size:.92rem">interrupt pauses reliably, saves state, and waits — approval gates and mid-run edits are a first-class part of the graph, not an afterthought</div></div></div></div>

</div>

<!--
Why does the map win? Four reasons. One: cycles. A conditional edge that points backward gives you the agent loop — observe, decide, retry — bounded by a recursion limit so it can't spin forever. Two: shared state. A typed schema with reducer merge semantics means even parallel branches merge cleanly — merge-before-route, so the switch always sees consistent state. Three: persistence. A checkpoint at every superstep means a long run survives a crash, resumes from the last stop, and can time-travel to any earlier state for debugging. And four: human control. interrupt pauses reliably, saves state, and waits — so approval gates and mid-run edits are a first-class part of the graph, not an afterthought.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What happens when you misuse the map?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">three ways the subway map bites back</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">MAP TOO TANGLED</div>
<div class="mt-1"><b>Spaghetti subway</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">reaching for a graph when a straight chain would do. A tangle of edges that barely branch is harder to read and debug than the chain it replaced.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6"/><path d="M4 6v6a8 3 0 0 0 16 0V6"/><path d="M4 12v6a8 3 0 0 0 16 0v-6"/></g></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">STATE BLOAT</div>
<div class="mt-1"><b>Passenger carries everything</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">an append-reducer adds forever — a loop stuffs in messages every pass, inflating tokens and burying bugs. Trim, scope, split schemas.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:208px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">FORGOT THE CHECKPOINT</div>
<div class="mt-1"><b>No saved stops</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">no checkpointer, and a crash loses everything. Even with one, non-idempotent nodes break resume — the station re-runs, side effects fire twice.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg>
<div><div class="hd">NEXT</div>Designing the map well — <span class="pen">when to branch, how to shape state, where to put the gate</span> — is a whole topic of its own. That's the next video.</div>
</div>
</div>

<!--
LangGraph is powerful — but it's easy to misuse. Three pitfalls I see again and again. First, the spaghetti map. You reach for a graph when a straight chain would do. The LangChain team's own guidance: if it draws a linear arrow, use LangChain. A tangled graph with edges that barely branch is harder to read and debug than the chain it replaced. Second, state bloat. A reducer like "append" adds forever — a loop that keeps stuffing in messages grows the state every iteration, inflating tokens and burying bugs. Trim messages, use private channels, give nodes only what they need. Third, forgot the checkpoint. No checkpointer, and a crash mid-run loses everything. Even with one, non-idempotent nodes break resume — the interrupted station re-runs from its top, so side effects fire twice. Compile with a checkpointer and a thread_id, and keep nodes idempotent. Designing the map well — when to branch, how to shape state, where to put the gate — is a whole topic of its own. That's the next video.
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
<h1 style="font-size:2.2rem">The whole framework, on one card</h1>
<div class="sl-box mt-3" style="max-width:580px"><b>LangGraph</b> = <span class="sl-yellow">a subway map you can run</span>. Stations are nodes, tracks are edges, switches are conditional edges, the passenger is shared state, loop lines are cycles, checkpoints let you resume, conductor gates are human approval. Draw the map — then run it.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">YOUR TURN</div>What agent loop would you turn into a map? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole framework on a single card. LangGraph is a subway map you can run: stations are nodes, tracks are edges, switches are conditional edges, the passenger is shared state, loop lines are cycles, checkpoints let you resume, and conductor gates are human approval. Draw the map, then run it. Quick question for you: what agent loop would you turn into a map? Drop it in the comments — and if this made LangGraph click, like and subscribe for more AI ideas explained with a good analogy.
-->