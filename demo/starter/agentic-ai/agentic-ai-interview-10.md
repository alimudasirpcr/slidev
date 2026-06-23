---
theme: default
title: "Agentic AI Interview Questions · Part 10 — Real-World Scenarios"
info: |
  ## Agentic AI Interview Questions · Part 10 — Real-World Scenarios
  Agentic AI Explained series — interview special (10 of 10, finale).
  Five most-asked agentic AI interview questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 10 of 10 · FINALE</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 10<br><span class="sl-rose">Real-World Scenarios</span></h1>
<div class="sl-dim mt-2" style="font-size:1.12rem">the 5 most-asked agentic AI questions — easy → expert. can you answer all five?</div>
</div>

<div class="mt-5 flex justify-center">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:150px;height:180px">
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

<div class="mt-6 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip warm">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">4 · hard</span>
  <span class="el-chip" style="border-color:rgba(179,84,63,.72);color:#B3543F">5 · very hard</span>
</div>

<!-- Part ten: real-world scenarios — the finale. Five questions plus a final bonus challenge I leave for the comments. Pause and answer each out loud before the reveal, and let's finish strong. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">Name one real-world use case where <span class="sl-yellow">agents</span> shine.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. Name one real-world use case where agents shine. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Any task that's read · decide · act · repeat</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE EXAMPLES</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>coding agents</b> (edit + run + test), <b>research agents</b> (search + summarize), <b>support agents</b> (query DB + draft + reply), <b>ops agents</b> (monitor + remediate).</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PATTERN</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">agents shine wherever a task is <b>multi-step over tools and data</b> — read, decide, act, repeat.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">any task that is read · decide · act · repeat</span>
</div>

<!-- The answer. Coding agents — edit, run, test. Research agents — search and summarize. Support agents — query a database, draft, reply. Ops agents — monitor and remediate. The pattern: agents shine wherever a task is multi-step over tools and data — read, decide, act, repeat. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">Walk through an agent architecture for a <span class="sl-yellow">research assistant</span>.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. Walk through an agent architecture for a research assistant. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Plan · search · read · loop · cite</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PARTS</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>brain</b> (LLM) + <b>tools</b> (web search, fetch, scrape) + <b>memory</b> (scratchpad + source store) + <b>plan</b> (decompose the question into sub-queries) + <b>loop</b> + <b>guardrails</b> (cite sources, time budget).</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FLOW</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">plan → search → read → decide if enough → search more or <b>write the cited report</b>.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">plan · search · read · loop · cite</span>
</div>

<!-- The answer. The parts: a brain, the LLM; tools — web search, fetch, scrape; memory — a scratchpad plus a source store; planning — decompose the question into sub-queries; the loop; and guardrails — cite sources and a time budget. The flow: plan, search, read, decide if it's enough, search more or write the cited report. Plan, search, read, loop, cite. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">How would you debug an agent that <span class="sl-yellow">loops forever</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. How would you debug an agent that loops forever? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Cap · dedupe · detect progress · stop</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TRACE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">read the trajectory — is it <b>re-calling the same tool with the same args</b>? Check: missing <b>iteration cap</b>, tool returning unchanged results, no progress detection, no stop condition.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FIXES</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">add a <b>max-iteration cap</b>, <b>dedupe</b> repeated calls, detect 'no new info', and add an <b>explicit stop condition</b> on success.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">cap the loops · dedupe the calls · detect progress · stop on success</span>
</div>

<!-- The answer. Read the trajectory — is it re-calling the same tool with the same arguments? Check for a missing iteration cap, a tool returning unchanged results, no progress detection, and no stop condition. The fixes: add a max-iteration cap, dedupe repeated calls, detect 'no new info', and add an explicit stop condition on success. Cap the loops, dedupe the calls, detect progress, stop on success. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Final checkpoint. Those were the warm-ups. If you call yourself an agentic AI engineer, you should answer the last two — and then stay for the final bonus question, which I leave for the comments. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">Design an agent system to <span class="sl-yellow">triage and answer</span> support tickets at scale.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. Design an agent system to triage and answer support tickets at scale. Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Route · retrieve · draft · verify · escalate</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PIPELINE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>classifier</b> routes → <b>knowledge-RAG</b> drafts → <b>tool agent</b> queries CRM/orders → <b>critic/QA</b> checks → <b>human-in-loop</b> for risky → send.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE ORCHESTRATION</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>LangGraph</b> with shared state, <b>checkpoints</b>, retries, per-ticket <b>observability</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE EVALS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>resolution rate</b>, escalation accuracy, and <b>cost per ticket</b> — not just 'did it reply'.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">route · retrieve · draft · verify · escalate</span>
</div>

<!-- The answer. The pipeline: a classifier routes, knowledge-RAG drafts, a tool agent queries the CRM and orders, a critic or QA agent checks, human-in-the-loop for risky cases, then send. Orchestrate with LangGraph using shared state, checkpoints, retries, and per-ticket observability. The evals: resolution rate, escalation accuracy, and cost per ticket — not just 'did it reply'. Route, retrieve, draft, verify, escalate. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you <span class="sl-yellow">scale</span> an agent system to many concurrent users?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard — the finale. How do you scale an agent system to many concurrent users? Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>The LLM is the bottleneck — pool · cache · queue · shard</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE BOTTLENECKS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>LLM throughput and latency</b> (rate limits), <b>per-session state</b> persistence, <b>tool backends</b> (DB/API limits), and cost.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE SCALE-OUT</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>pool/route across model endpoints</b>, <b>async queues</b> + backpressure, <b>cache</b> tool and LLM results, <b>session-sharded</b> state, rate-limit tools, and autoscale with observability.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE PRINCIPLE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">make steps <b>stateless where possible</b>. The LLM call is the hot path — everything else must wait on it, not block it.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">the LLM is the bottleneck — pool · cache · queue · shard</span>
</div>

<!-- The expert answer. The bottlenecks: LLM throughput and latency — rate limits — per-session state persistence, tool backends like database and API limits, and cost. The scale-out: pool and route across model endpoints, async queues with backpressure, cache tool and LLM results, session-sharded state, rate-limit tools, and autoscale with observability. The principle: make steps stateless where possible. The LLM call is the hot path — everything else must wait on it, not block it. The LLM is the bottleneck — pool, cache, queue, shard. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(245,210,122,.55);color:#F5D27A">Bonus · YOUR TURN</div>

<h1 class="mt-6" style="font-size:2.5rem">Design an agent that can <span class="sl-yellow">read your codebase</span> and <span class="sl-yellow">open pull requests</span> — what guardrails do you put on it?</h1>

<div class="sl-dim mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto;font-size:1.1rem">No answer from me — the final challenge. <span class="sl-rose">Comment your guardrails</span> in order.</div>

<!-- The final bonus question, unanswered. Design an agent that can read your codebase and open pull requests — what guardrails do you put on it? Comment your guardrails; best answer gets pinned. -->

---
class: slate-deck center
---

<div class="flex justify-center items-center gap-8 mt-2">
<svg viewBox="0 0 250 300" class="aa-prof" style="width:110px;height:132px">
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
<h1 style="font-size:2.4rem">How many did you get?</h1>
<div class="sl-dim mt-2" style="font-size:1.1rem">1–2 = solid start · 3 = good · 4 = strong · <span class="sl-yellow">5 = hire this person</span></div>
</div>
</div>

<div class="el-challenge mt-5" style="max-width:1040px;margin-left:auto;margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 10 score — and your total across all 50 questions.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">that's the full 10-part pack — rewatch Part 1 and test yourself from the top</div>

<!-- And that's the finale — all ten parts, fifty questions. How did you do? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 10 score, and your total across all fifty questions. Subscribe — every concept here has a full episode in the Agentic AI Explained series. That's the complete ten-part pack; go rewatch Part 1 and test yourself again from the top. -->