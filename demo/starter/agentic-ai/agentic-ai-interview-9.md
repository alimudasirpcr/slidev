---
theme: default
title: "Agentic AI Interview Questions · Part 9 — RAG & Knowledge"
info: |
  ## Agentic AI Interview Questions · Part 9 — RAG & Knowledge
  Agentic AI Explained series — interview special (9 of 10).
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

<div class="el-kicker"><span class="dot"></span>Agentic AI Interview · Part 9 of 10</div>

<div class="mt-5 text-center">
<h1 style="font-size:3.1rem">Part 9<br><span class="sl-rose">RAG & Knowledge</span></h1>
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

<!-- Part nine: RAG and knowledge — how an agent grounds itself in real facts. Five questions, very easy to very hard. Pause and answer each out loud before the reveal. -->

---
class: slate-deck center
---

<div class="el-chip good" style="font-size:22px;padding:8px 20px">Question 1 · VERY EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">RAG</span>?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question one, very easy. What is RAG? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>Search first · then answer</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE IDEA</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>Retrieval-Augmented Generation</b> — retrieve relevant docs from a knowledge store, feed them into the prompt, so the model answers with <b>grounded, up-to-date facts</b>.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">WHY IT BEATS FINE-TUNING</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">you update the <b>store</b>, not the model — facts stay fresh and <b>citable</b> without retraining.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">retrieve the evidence · then let the model answer</span>
</div>

<!-- The answer. RAG is Retrieval-Augmented Generation — retrieve relevant docs from a knowledge store, feed them into the prompt, so the model answers with grounded, up-to-date facts. It beats fine-tuning because you update the store, not the model — facts stay fresh and citable without retraining. Retrieve the evidence, then let the model answer. -->

---
class: slate-deck center
---

<div class="el-chip warm" style="font-size:22px;padding:8px 20px">Question 2 · EASY</div>

<h1 class="mt-6" style="font-size:2.55rem">How is <span class="sl-yellow">RAG</span> different from just giving the model more context?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question two, easy. How is RAG different from just giving the model more context? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Retrieve the needle · don't stuff the haystack</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">RAG</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>selectively retrieves only the relevant chunks</b> — scalable, fresh, works on huge corpora.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">STUFFING</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">dumping everything in is limited by the <b>context window</b>, costly, and <b>dilutes attention</b> — the model loses the answer in noise.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">retrieve the needle · don't stuff the haystack</span>
</div>

<!-- The answer. RAG selectively retrieves only the relevant chunks — scalable, fresh, works on huge corpora. Stuffing everything in is limited by the context window, costly, and dilates attention — the model loses the answer in the noise. Retrieve the needle; don't stuff the haystack. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px">Question 3 · MEDIUM</div>

<h1 class="mt-6" style="font-size:2.55rem">How do you <span class="sl-yellow">chunk and retrieve</span> documents well?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question three, medium. How do you chunk and retrieve documents well? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Chunk smart · retrieve top-k · rerank · cite</h1>

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="sl-box">
    <div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE PIPELINE</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4">chunk by <b>semantic boundaries</b> (not just fixed size) with overlap, <b>embed</b> chunks, store in a vector DB, retrieve <b>top-k</b> by similarity, <b>rerank</b>, and <b>cite sources</b>.</div>
  </div>
  <div class="sl-box rose">
    <div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE TRAP</div>
    <div class="mt-1" style="font-size:1.12rem;line-height:1.4"><b>bad chunking</b> splits concepts in half and loses context — the single biggest cause of bad retrieval.</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">chunk smart · retrieve top-k · rerank · cite</span>
</div>

<!-- The answer. The pipeline: chunk by semantic boundaries, not just fixed size, with overlap; embed the chunks; store in a vector database; retrieve top-k by similarity; rerank; and cite sources. The trap: bad chunking splits concepts in half and loses context — the single biggest cause of bad retrieval. Chunk smart, retrieve top-k, rerank, cite. -->

---
class: slate-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<h1 class="mt-3" style="font-size:2.4rem">That was the easy half.</h1>

<div class="sl-dim mt-6" style="max-width:980px;margin-left:auto;margin-right:auto;font-size:1.1rem">If you call yourself an <b>agentic AI engineer</b>, you should be able to answer the <span class="sl-rose">last two</span> — this is where juniors and pros split.</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip" style="border-color:rgba(179,84,63,.5);color:#D9876F">difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!-- Checkpoint. The first three were the easy half. If you call yourself an agentic AI engineer, you should answer the last two — and question five is a full debugging walkthrough. Difficulty's rising now. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.5);color:#D9876F">Question 4 · HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">What is <span class="sl-yellow">agentic RAG</span> — and how's it different from plain RAG?</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question four, hard. What is agentic RAG, and how's it different from plain RAG? Pause and answer. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Plain RAG searches once · agentic RAG searches until it's sure</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">PLAIN RAG</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>one retrieve, then answer</b> — a single fixed retrieval step, no judgement about whether it was enough.</div></div>
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">AGENTIC RAG</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">the agent <b>decides if and when to retrieve</b>, can query multiple sources, <b>iterate</b> (retrieve → evaluate → re-retrieve), use tools, and <b>self-correct</b> on gaps.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE DIFFERENCE</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">plain RAG is a step. Agentic RAG is a <b>loop</b> the agent controls.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">plain RAG searches once · agentic RAG searches until it's sure</span>
</div>

<!-- The answer. Plain RAG is one retrieve, then answer — a single fixed retrieval step with no judgement about whether it was enough. Agentic RAG has the agent decide if and when to retrieve, query multiple sources, iterate — retrieve, evaluate, re-retrieve — use tools, and self-correct on gaps. Plain RAG is a step; agentic RAG is a loop the agent controls. Plain RAG searches once; agentic RAG searches until it's sure. -->

---
class: slate-deck center
---

<div class="el-chip" style="font-size:22px;padding:8px 20px;border-color:rgba(179,84,63,.72);color:#B3543F">Question 5 · VERY HARD</div>

<h1 class="mt-6" style="font-size:2.55rem">Diagnose a RAG agent that retrieves the <span class="sl-yellow">wrong chunks</span>.</h1>

<div class="sl-dim mt-8" style="font-size:1.05rem">pause — answer out loud before the next slide</div>

<!-- Question five, very hard. Diagnose a RAG agent that retrieves the wrong chunks. Pause and give it your best shot. -->

---
class: slate-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Debug chunk · embed · query · retrieve · rerank — in order</h1>

<div class="flex flex-col gap-3 mt-5" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sl-box"><div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE CHECKS</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>chunking</b> (too big, too small, or splitting concepts) · <b>embeddings</b> (model mismatch with query) · <b>query</b> (raw question ≠ good search query) · <b>top-k</b> too low · no <b>reranking</b> · wrong metadata filters · <b>stale index</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">THE FIXES</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38"><b>query rewriting</b>, <b>hybrid</b> (keyword + vector) search, a <b>reranker</b>, better chunking, and measuring <b>retrieval recall</b>.</div></div>
  <div class="sl-box rose"><div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">✓ THE ORDER</div><div class="mt-1" style="font-size:1.05rem;line-height:1.38">fix the <b>query</b> first — a perfect index can't save a bad search query. Then chunk, then retrieve, then rerank.</div></div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sl-chip">most bad retrieval is a bad query, not a bad index</span>
</div>

<!-- The expert answer. The checks, in order: chunking — too big, too small, or splitting concepts; embeddings — model mismatch with the query; the query itself — a raw question is not a good search query; top-k too low; no reranking; wrong metadata filters; and a stale index. The fixes: query rewriting, hybrid keyword plus vector search, a reranker, better chunking, and measuring retrieval recall. The order: fix the query first — a perfect index can't save a bad search query. Then chunk, then retrieve, then rerank. Most bad retrieval is a bad query, not a bad index. -->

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
  <div style="font-size:30px;font-family:'Caveat',cursive;font-weight:700;color:#F2EFE4">Drop your Part 9 score — and the RAG fix that surprised you most.</div>
</div>

<div class="mt-5 flex justify-center">
  <span class="el-chip" style="color:#F5D27A"><b>subscribe</b> — every concept has a full episode in the Agentic AI Explained series</span>
</div>

<div class="sl-dim mt-3 text-center" style="font-size:1.05rem">next up: Part 10 — Real-World Scenarios (the finale)</div>

<!-- How many did you get? One or two is a solid start, three good, four strong, five — hire this person. Drop your Part 9 score, and the RAG fix that surprised you most. Every concept here has a full episode in the Agentic AI Explained series. Subscribe. Next up is Part 10 — Real-World Scenarios, the finale. -->