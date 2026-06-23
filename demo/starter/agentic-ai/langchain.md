---
theme: default
title: "LangChain, Explained Like a LEGO Set"
info: |
  ## LangChain, Explained Like a LEGO Set
  LangChain taught through the LEGO analogy: it gives you standard snap-together
  bricks — model, prompt, memory, tool, retriever, output parser — that you snap
  into any LLM app or agent, joined by the LCEL | pipe. The baseplate + chain
  diagram lands on slide 2, then the contrast, the six bricks, a worked PDF-Q&A
  build (snap → chain → agent → swap the model), why it wins, and three pitfalls.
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
<h1 style="font-size:3rem">LangChain, explained like a <span class="sl-rose">LEGO set</span></h1>
<div class="sl-dim mt-1" style="font-size:1.2rem">standard snap-together bricks for building with LLMs</div>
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

<svg viewBox="0 0 200 180" style="width:150px;height:135px">
<g fill="none" stroke="#F5D27A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<rect x="20" y="58" width="160" height="92" rx="8"/>
<rect x="44" y="30" width="40" height="30" rx="6"/>
<rect x="116" y="30" width="40" height="30" rx="6"/>
<circle cx="64" cy="44" r="6"/>
<circle cx="136" cy="44" r="6"/>
<line x1="64" y1="30" x2="64" y2="58"/>
<line x1="136" y1="30" x2="136" y2="58"/>
<line x1="20" y1="92" x2="180" y2="92" stroke="#9DABA2" stroke-width="2"/>
<circle cx="50" cy="118" r="5" stroke="#9DABA2" stroke-width="2"/>
<circle cx="100" cy="118" r="5" stroke="#9DABA2" stroke-width="2"/>
<circle cx="150" cy="118" r="5" stroke="#9DABA2" stroke-width="2"/>
</g>
<text x="100" y="170" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#F5D27A">BRICKS</text>
</svg>
</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:620px"><div class="hd">THE ONE IDEA</div>LangChain is a <span class="pen">LEGO set</span>. It gives you standard snap-together bricks — model, prompt, memory, tool, retriever, parser — that you <b>snap</b> into any AI app or agent.</div>
</div>

<!--
Here's another way to understand LangChain — the LEGO analogy. The single idea to hold onto: LangChain is a LEGO set. It gives you standard snap-together bricks — a model brick, a prompt brick, memory, a tool, a retrieever, an output parser — that you snap into any AI app or agent you want to build. Let me show you the baseplate.
-->

---
class: slate-deck
---

# The baseplate: a chain of bricks

<div class="flex justify-center mt-1">
<svg viewBox="0 0 760 360" style="width:730px;height:auto;max-height:420px">
<defs>
<marker id="lc-a" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9DABA2"/></marker>
<marker id="lc-ar" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E8A98F"/></marker>
</defs>

<!-- AGENT loop arrow (dim at load) -->
<path id="lc-loop" d="M700 116 C 770 34, -12 34, 56 116" fill="none" stroke="#9DABA2" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#lc-a)"/>
<text x="380" y="24" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#9DABA2" letter-spacing="1.5">AGENT  ·  bend the chain into a loop</text>

<!-- baseplate -->
<rect x="30" y="226" width="700" height="52" rx="10" fill="rgba(242,239,228,.03)" stroke="#9DABA2" stroke-width="2"/>
<g fill="none" stroke="#9DABA2" stroke-width="1.6">
<circle cx="80" cy="252" r="5"/><circle cx="160" cy="252" r="5"/><circle cx="240" cy="252" r="5"/><circle cx="320" cy="252" r="5"/><circle cx="400" cy="252" r="5"/><circle cx="480" cy="252" r="5"/><circle cx="560" cy="252" r="5"/><circle cx="640" cy="252" r="5"/>
</g>
<text x="380" y="296" text-anchor="middle" font-family="Patrick Hand,cursive" style="font-size:14px" fill="#9DABA2">baseplate  ·  every brick talks the same Runnable "stud" interface</text>

<!-- pipes between bricks (the LCEL | operator) -->
<g stroke="#7C8A81" stroke-width="3" stroke-linecap="round">
<line x1="156" y1="148" x2="156" y2="208"/>
<line x1="268" y1="148" x2="268" y2="208"/>
<line x1="380" y1="148" x2="380" y2="208"/>
<line x1="492" y1="148" x2="492" y2="208"/>
<line x1="604" y1="148" x2="604" y2="208"/>
</g>
<g font-family="JetBrains Mono,monospace" style="font-size:13px;font-weight:700" fill="#7C8A81" text-anchor="middle">
<text x="156" y="180">|</text><text x="268" y="180">|</text><text x="380" y="180">|</text><text x="492" y="180">|</text><text x="604" y="180">|</text>
</g>

<!-- dim brick outlines (load) -->
<g font-family="JetBrains Mono,monospace" text-anchor="middle">
<g fill="none" stroke="#9DABA2" stroke-width="2">
<rect x="60" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
<rect x="172" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
<rect x="284" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
<rect x="396" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
<rect x="508" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
<rect x="620" y="116" width="96" height="100" rx="8" fill="rgba(242,239,228,.02)"/>
</g>
<g fill="none" stroke="#7C8A81" stroke-width="1.6">
<circle cx="84" cy="128" r="6"/><circle cx="132" cy="128" r="6"/>
<circle cx="196" cy="128" r="6"/><circle cx="244" cy="128" r="6"/>
<circle cx="308" cy="128" r="6"/><circle cx="356" cy="128" r="6"/>
<circle cx="420" cy="128" r="6"/><circle cx="468" cy="128" r="6"/>
<circle cx="532" cy="128" r="6"/><circle cx="580" cy="128" r="6"/>
<circle cx="644" cy="128" r="6"/><circle cx="692" cy="128" r="6"/>
</g>
<g style="font-size:12px;font-weight:700" fill="#7C8A81" letter-spacing="1">
<text x="108" y="172">MODEL</text>
<text x="220" y="172">PROMPT</text>
<text x="332" y="172">RETRIEVER</text>
<text x="444" y="172">MEMORY</text>
<text x="556" y="172">TOOL</text>
<text x="668" y="172">PARSER</text>
</g>
<g style="font-size:10px" fill="#7C8A81">
<text x="108" y="192">any LLM</text>
<text x="220" y="192">template</text>
<text x="332" y="192">RAG fetch</text>
<text x="444" y="192">state</text>
<text x="556" y="192">functions</text>
<text x="668" y="192">shape out</text>
</g>
</g>

<!-- v-click 1: MODEL -->
<g v-click="1" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="60" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="84" cy="128" r="6.4"/><circle cx="132" cy="128" r="6.4"/></g>
<text x="108" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">MODEL</text>
<text x="108" y="192" style="font-size:10px" fill="#F2EFE4">any LLM</text>
</g>

<!-- v-click 2: PROMPT -->
<g v-click="2" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="172" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="196" cy="128" r="6.4"/><circle cx="244" cy="128" r="6.4"/></g>
<text x="220" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">PROMPT</text>
<text x="220" y="192" style="font-size:10px" fill="#F2EFE4">template</text>
</g>

<!-- v-click 3: RETRIEVER -->
<g v-click="3" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="284" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="308" cy="128" r="6.4"/><circle cx="356" cy="128" r="6.4"/></g>
<text x="332" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">RETRIEVER</text>
<text x="332" y="192" style="font-size:10px" fill="#F2EFE4">RAG fetch</text>
</g>

<!-- v-click 4: MEMORY -->
<g v-click="4" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="396" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="420" cy="128" r="6.4"/><circle cx="468" cy="128" r="6.4"/></g>
<text x="444" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">MEMORY</text>
<text x="444" y="192" style="font-size:10px" fill="#F2EFE4">state</text>
</g>

<!-- v-click 5: TOOL -->
<g v-click="5" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="508" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="532" cy="128" r="6.4"/><circle cx="580" cy="128" r="6.4"/></g>
<text x="556" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">TOOL</text>
<text x="556" y="192" style="font-size:10px" fill="#F2EFE4">functions</text>
</g>

<!-- v-click 6: PARSER + highlight loop -->
<g v-click="6" font-family="JetBrains Mono,monospace" text-anchor="middle">
<rect x="620" y="116" width="96" height="100" rx="8" fill="rgba(245,210,122,.06)" stroke="#F5D27A" stroke-width="3"/>
<g fill="#F5D27A"><circle cx="644" cy="128" r="6.4"/><circle cx="692" cy="128" r="6.4"/></g>
<text x="668" y="172" style="font-size:12px;font-weight:700" fill="#F5D27A" letter-spacing="1">PARSER</text>
<text x="668" y="192" style="font-size:10px" fill="#F2EFE4">shape out</text>
</g>
<g v-click="6">
<path d="M700 116 C 770 34, -12 34, 56 116" fill="none" stroke="#E8A98F" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#lc-ar)"/>
<text x="380" y="24" text-anchor="middle" font-family="JetBrains Mono,monospace" style="font-size:12px;font-weight:700" fill="#E8A98F" letter-spacing="1.5">AGENT  ·  bend the chain into a loop</text>
</g>
</svg>
</div>

<!--
Here's the whole set on one baseplate. The chain is just bricks snapped in a row with the LCEL pipe — that vertical bar is the | operator. Watch each brick snap in. First, the Model brick — it wraps any LLM behind one interface. The Prompt brick holds your template, with variables. The Retriever brick fetches relevant context for RAG. The Memory brick keeps conversation state across turns. The Tool brick calls external functions and APIs. The OutputParser brick shapes the reply. And here's the magic: bend that chain into a loop and you've got an Agent — a chain that decides its own next step.
-->

---
class: slate-deck
---

# Two ways to build an LLM app

<div class="grid grid-cols-2 gap-8 mt-4" style="max-width:900px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg width="60" height="60" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">WITHOUT LANGCHAIN</div>
<div class="sl-rose" style="font-size:1.2rem">Hand-wired each time</div>
<div class="mt-1" style="font-size:.92rem">You write <b>bespoke glue</b> to wire a model to prompts, data, tools and memory. Nothing is reusable — every app starts over.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="display:flex;flex-direction:column;align-items:center;text-align:center">
<svg width="60" height="60" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h3a1 1 0 0 0 1-1V5a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/></svg>
<div class="sl-dim" style="font-size:.76rem;letter-spacing:.08em;margin-top:.2rem">WITH LANGCHAIN</div>
<div class="sl-yellow" style="font-size:1.2rem">Snap-together bricks</div>
<div class="mt-1" style="font-size:.92rem">That glue becomes <b>standard bricks</b> with one interface — snap them once and <b>reuse</b> them in every app.</div>
</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
<div class="sl-box rose" style="text-align:center;max-width:740px"><b>Custom plumbing per app</b> &nbsp;→&nbsp; <b>reusable bricks on a shelf</b></div>
</div>

<!--
So why does this matter? Because there are really two ways to build an LLM app. Without LangChain, every app is hand-wired — you write bespoke glue to connect a model to prompts, data, tools, and memory, and nothing is reusable. With LangChain, that glue becomes standard snap-together bricks — you snap them once and reuse them everywhere. That's the shift: from custom plumbing per app, to reusable bricks on a shelf.
-->

---
class: slate-deck
---

# Meet the bricks

<div class="text-center sl-dim mt-1" style="font-size:1.1rem">six you'll reach for constantly — every one speaks the same <span class="sl-yellow">Runnable</span> interface</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 9h6v6H9zm-6 1h2m-2 4h2m5-11v2m4-2v2m7 5h-2m2 4h-2m-5 7v-2m-4 2v-2"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">MODEL</div>
<div class="mt-1"><b>Wrap any LLM</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">80+ providers behind one interface.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm0 8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10-1h6m-6 4h6m-6 4h6"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">PROMPT</div>
<div class="mt-1"><b>Parameterize templates</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Fill variables into your prompt.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4.5"/><path d="M14 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0m4.5 2L21 22"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">RETRIEVER</div>
<div class="mt-1"><b>Fetch context for RAG</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Pull relevant chunks from a vector store.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8v4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></g></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">MEMORY</div>
<div class="mt-1"><b>Keep state across turns</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Hold conversation or agent history.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">TOOL</div>
<div class="mt-1"><b>Call external functions</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Web search, an API, a calculator.</div>
</div>
</div>

<div v-click>
<div class="sl-box" style="min-height:150px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#F5D27A"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4a2 2 0 0 0-2 2v3a2 3 0 0 1-2 3a2 3 0 0 1 2 3v3a2 2 0 0 0 2 2M17 4a2 2 0 0 1 2 2v3a2 3 0 0 0 2 3a2 3 0 0 0-2 3v3a2 2 0 0 1-2 2"/></svg></div>
<div class="sl-yellow" style="font-family:'JetBrains Mono',monospace;font-size:.74rem;letter-spacing:.1em">PARSER</div>
<div class="mt-1"><b>Shape the output</b></div>
<div class="sl-dim mt-2" style="font-size:.92rem">Turn raw text into strings, JSON or objects.</div>
</div>
</div>

</div>

<!--
Let's meet the bricks — six you'll reach for constantly. Every brick speaks the same Runnable interface, so they all snap together. The Model brick wraps any of eighty-plus LLM providers behind one interface — swap it freely. The Prompt brick is a ChatPromptTemplate — parameterize your prompt with variables. The Retriever brick fetches relevant chunks from a vector store for RAG. The Memory brick keeps conversation or agent state across turns. The Tool brick is an external function the agent can call — web search, an API, a calculator. And the OutputParser brick shapes raw output into strings, JSON, or typed objects.
-->

---
class: slate-deck
---

# Worked build — a PDF Q&A agent (1/2)

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:460px"><div class="hd">THE CASE</div>Answer questions over a PDF — one brick at a time.</div>
</div>

<div class="mt-6 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SNAP · MODEL</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 9h6v6H9zm-6 1h2m-2 4h2m5-11v2m4-2v2m7 5h-2m2 4h-2m-5 7v-2m-4 2v-2"/></g></svg>
<span><b>llm = ChatOpenAI()</b> — pick any model; it's just a brick.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SNAP · PROMPT</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm0 8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10-1h6m-6 4h6m-6 4h6"/></svg>
<span><b>"Answer ONLY from this context: {context}"</b> — a template with holes.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SNAP · RETRIEVER</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4.5"/><path d="M14 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0m4.5 2L21 22"/></g></svg>
<span>Load the PDF, <b>split &amp; embed</b> it into a vector store, then <span class="aa-hit">retriever = store.as_retriever()</span>.</span>
</div>

</div>

<!--
Let's build something real: a PDF Q&A agent, one brick at a time. The case: answer questions over a PDF. Snap the Model brick — llm equals ChatOpenAI. Snap the Prompt brick — "answer ONLY from this context." Snap the Retriever brick — load the PDF, split it, embed it into a vector store, and retrieve the relevant chunks. Three bricks snapped, two to go.
-->

---
class: slate-deck
---

# Worked build — finish it (2/2)

<div class="flex justify-center mt-2">
<div class="note-card note-stick" style="max-width:480px"><div class="hd">SNAP THE LAST BRICKS</div>then bend the <span class="pen">chain</span> into an agent.</div>
</div>

<div class="mt-5 flex flex-col gap-3" style="max-width:760px;margin-left:auto;margin-right:auto">

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SNAP · MEMORY</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8v4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></g></svg>
<span>Wrap it so <b>follow-up questions</b> keep their context across turns.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SNAP · TOOL + PARSER</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/></svg>
<span>A <b>web-search fallback</b> tool for questions not in the PDF, plus a parser to shape the reply.</span>
</div>

<div v-click class="sl-box" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">CHAIN → AGENT</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
<span>Pipe it as <span class="aa-hit">retriever | prompt | llm | parser</span>, then <b>create_agent()</b> — the chain <b>loops</b>, choosing PDF vs web per question.</span>
</div>

<div v-click class="sl-box rose" style="display:flex;gap:.9rem;align-items:center">
<span class="aa-step">SWAP THE MODEL</span>
<svg width="38" height="38" viewBox="0 0 24 24" style="color:#E8A98F;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M19 8v5a5 5 0 0 1-5 5h-3l3-3m0 6l-3-3m-6-2v-5a5 5 0 0 1 5-5h3l-3-3m0 6l3-3"/></g></svg>
<span>Change line 1 to <b>ChatAnthropic()</b> — <span class="aa-hit">nothing else changes</span>, because every brick talks the same interface.</span>
</div>

</div>

<!--
Now finish it. Snap the Memory brick so follow-up questions keep their context. Snap the Tool brick — a web-search fallback for questions not in the PDF — and the OutputParser brick to shape the reply. Now snap the whole row into a chain with the pipe: retriever, prompt, llm, parser. Then bend it into an Agent with create_agent — the chain becomes a loop that decides PDF versus web per question. And the payoff of standard interfaces: swap the Model brick — GPT for Claude — and nothing else changes.
-->

---
class: slate-deck center
---

# Compose, don't re-plumb

<div class="mt-5 flex justify-center">
<div class="sl-box" style="max-width:760px;text-align:center">
<div class="sl-dim" style="font-size:.8rem;letter-spacing:.1em">YOUR PDF Q&amp;A AGENT</div>
<div style="font-size:1.35rem;margin-top:.3rem">A chatbot, a RAG bot, and an agent — all <span class="sl-yellow">snapped from the same shelf of bricks</span>.</div>
</div>
</div>

<div class="grid grid-cols-2 gap-6 mt-7" style="max-width:840px;margin-left:auto;margin-right:auto">
<div v-click class="sl-box rose">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE OLD WAY</div>
<div class="mt-1">Rewrite the <b>plumbing</b> for every new app — model glue, prompt glue, retrieval glue, all bespoke.</div>
</div>
<div v-click class="sl-box">
<div class="sl-dim" style="font-size:.78rem;letter-spacing:.08em">THE LANGCHAIN WAY</div>
<div class="mt-1"><b>Compose</b> any LLM app from reusable parts — swap a brick, keep the rest.</div>
</div>
</div>

<!--
And there's your PDF Q&A agent — assembled entirely from reusable parts. A chatbot, a RAG bot, and an agent are all just different arrangements of the same bricks. The old way: you rewrite the plumbing for every new app — model glue, prompt glue, retrieval glue, all bespoke. The LangChain way: compose any LLM app from reusable parts, and swap a brick while keeping the rest.
-->

---
class: slate-deck
---

# Why the LEGO set wins

<div class="grid grid-cols-2 gap-5 mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h3a1 1 0 0 0 1-1V5a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 0 0-4 0v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/></svg><div><b>Reusable</b><div class="sl-dim mt-1" style="font-size:.92rem">snap a brick once, reuse it across every app</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M19 8v5a5 5 0 0 1-5 5h-3l3-3m0 6l-3-3m-6-2v-5a5 5 0 0 1 5-5h3l-3-3m0 6l3-3"/></g></svg><div><b>Swappable</b><div class="sl-dim mt-1" style="font-size:.92rem">swap the model — or any brick — without touching the rest</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 3v7h6l-8 11v-7H5z"/></svg><div><b>Fast to prototype</b><div class="sl-dim mt-1" style="font-size:.92rem">a working RAG chain in a few lines of pipe</div></div></div></div>
<div v-click><div class="sl-box" style="text-align:left;display:flex;gap:.9rem;align-items:center"><svg width="44" height="44" viewBox="0 0 24 24" style="color:#F5D27A;flex-shrink:0"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m7 16.5l-5-3l5-3l5 3V19l-5 3z"/><path d="M2 13.5V19l5 3m0-5.455l5-3.03m5 2.985l-5-3l5-3l5 3V19l-5 3zM12 19l5 3m0-5.5l5-3m-10 0V8L7 5l5-3l5 3v5.5M7 5.03v5.455M12 8l5-3"/></g></svg><div><b>Huge ecosystem</b><div class="sl-dim mt-1" style="font-size:.92rem">80+ model providers, 50+ vector stores &amp; tools, prebuilt</div></div></div></div>
</div>

<!--
So why does the LEGO set win? Four reasons. One: reusable — snap a brick once, reuse it across every app. Two: swappable — swap the model, or any brick, without touching the rest, because the interface is standard. Three: fast to prototype — a working RAG chain in a few lines of pipe. And four: huge ecosystem — eighty-plus model providers, fifty-plus vector stores and tools, all prebuilt. That's the power of standard parts.
-->

---
class: slate-deck
---

<div class="el-kicker amber"><span class="dot"></span>Common pitfall</div>

# What if the bricks don't behave?

<div class="text-center sl-dim mt-1" style="font-size:1.05rem">the LEGO set has three sharp edges — standard parts, real-world friction</div>

<div class="grid grid-cols-3 gap-5 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">BRICK SPRAWL</div>
<div class="mt-1"><b>Spaghetti chain</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">too many pieces snapped together — fragile, and hard to debug when one brick's output shape doesn't match the next.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0M12 16h.01"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">ABSTRACTION LEAKS</div>
<div class="mt-1"><b>Hidden details leak</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">the bricks hide token limits, retries &amp; provider quirks — you often drop a layer to debug.</div>
</div>
</div>

<div v-click>
<div class="sl-box rose" style="min-height:198px;text-align:center">
<div class="flex justify-center" style="margin-bottom:.3rem"><svg width="48" height="48" viewBox="0 0 24 24" style="color:#E8A98F"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg></div>
<div class="sl-rose" style="font-family:'JetBrains Mono',monospace;font-size:.72rem;letter-spacing:.1em">VERSION CHURN</div>
<div class="mt-1"><b>The set changes fast</b></div>
<div class="sl-dim mt-2" style="font-size:.9rem">bricks get renamed &amp; deprecated (LLMChain → LCEL, then 1.0) — pin your versions or builds break.</div>
</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
<div class="note-card note-stick" style="max-width:680px;display:flex;gap:.85rem;align-items:center">
<svg width="40" height="40" viewBox="0 0 24 24" style="color:#B3543F;flex-shrink:0"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4m-8 12h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H13"/></svg>
<div><div class="hd">NEXT</div>Keeping long chains sane — <span class="pen">LangSmith tracing, LangGraph &amp; when to drop a layer</span> — is a whole video of its own. That's next.</div>
</div>
</div>

<!--
LangChain is powerful — but the LEGO set has three sharp edges. First, brick sprawl: snap too many pieces together and you get a fragile spaghetti chain, hard to debug when one brick's output shape doesn't match the next. Second, abstraction leaks: the bricks hide details you sometimes need to reach past — token limits, retries, provider quirks — so you often drop a layer to debug. Third, version churn: the set changes fast; bricks get renamed and deprecated, like LLMChain giving way to LCEL and then 1.0, breaking your build. Pin your versions. Navigating long chains — LangSmith tracing, LangGraph, and when to drop a layer — is a whole video of its own. That's next.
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
<div class="sl-box mt-3" style="max-width:580px"><b>LangChain</b> = a <span class="sl-yellow">LEGO set</span>: standard bricks — model, prompt, memory, tool, retriever, parser — you <b>snap</b> into any LLM app or agent, joined by the <span class="sl-yellow">|</span> pipe.</div>
</div>
</div>

<div v-click class="mt-7 flex justify-center">
<div class="note-card note-stick" style="max-width:600px"><div class="hd">YOUR TURN</div>What would you build first with these bricks? Drop it in the comments — and <span class="pen">like &amp; subscribe</span> for more AI ideas explained with an analogy.</div>
</div>

<!--
Here's the whole framework on a single card. LangChain is a LEGO set: standard bricks — model, prompt, memory, tool, retriever, parser — that you snap into any LLM app or agent, joined by the | pipe. Quick question for you: what would you build first with these bricks? Drop it in the comments — and if this made LangChain click, like and subscribe for more AI ideas explained with a good analogy.
-->