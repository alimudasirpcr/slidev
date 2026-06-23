---
theme: default
title: "Top 10 Concepts in Agentic AI · Part 2"
info: |
  ## Top 10 Concepts in Agentic AI · Part 2
  Direct, no-fluff rundown of 10 more ideas that turn an LLM into an agent — each with an analogy.
  One concept per slide, points revealed step by step. Glass-deck theme. Part 2 of 2.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
---

<div class="text-center">
  <h1 class="glass-kinetic" style="font-size:78px;line-height:1.05;margin:0">Top 10 Concepts in<br><span style="color:var(--el-accent)">Agentic AI</span></h1>
  <div class="glass-dim mt-6" style="font-size:30px">10 more — the practical layer · with an analogy for each · Part 2 of 2</div>
</div>

<!--
Ten more concepts — the practical layer that turns a clever agent into one you can actually run, debug, and trust. And an analogy for each, so they stick. No intro, no fluff. This is Part two. Let's go.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">11</span>
  <h1 style="margin:0">System Prompt</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">the agent's <b style="color:var(--el-ink)">standing instructions</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — the fixed instructions set before the conversation: role, rules, tone, which tools to use and when.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — it shapes every response; most agent behavior is engineered here, not in the model itself.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Watch out</b> — it competes for context space, and clever user input can try to override it.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> the employee handbook plus job description you hand a new hire on day one: it frames everything they do.</div>
</div>

<!--
Concept eleven: the system prompt — the agent's standing instructions. It's the fixed set of instructions you put in before the conversation even starts: the agent's role, its rules, its tone, and which tools to use and when. This matters more than people expect, because it shapes every single response — most agent behavior is engineered right here, in the prompt, not in the model itself. But watch out: the system prompt competes with everything else for limited context space, and clever user input can try to override it. The analogy: it's the employee handbook plus job description you hand a new hire on day one — it quietly frames everything they do.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">12</span>
  <h1 style="margin:0">Context Window &amp; Context Engineering</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">the agent's <b style="color:var(--el-ink)">working-memory budget</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — the fixed amount of text (tokens) the model can consider at once: system prompt + history + retrieved docs + tool results.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Context engineering</b> — deciding what to put in that limited space, and what to summarize or drop.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — too little and the agent forgets; too much and it's slow, costly, and loses the thread ("lost in the middle").</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a desk with limited surface: only so many papers fit, so you choose which to lay out and which to file away.</div>
</div>

<!--
Concept twelve: the context window and context engineering — the agent's working-memory budget. The context window is the fixed amount of text, measured in tokens, that the model can consider at once — and into it goes everything: the system prompt, the conversation history, retrieved documents, and tool results. Context engineering is the craft of deciding what to put in that limited space, and what to summarize or drop. It matters because the balance is delicate: too little context and the agent forgets; too much and it gets slow, costly, and loses the thread — the so-called "lost in the middle" problem. The analogy: it's a desk with limited surface — only so many papers fit, so you choose which to lay out and which to file away.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">13</span>
  <h1 style="margin:0">Structured Output</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px"><b style="color:var(--el-ink)">machine-readable</b> answers, not prose</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — forcing the model to return data in a fixed shape (JSON matching a schema) instead of freeform text.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — agents feed outputs into code and tools; structure makes that reliable and parseable.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">How</b> — JSON mode, function-call schemas, or constrained decoding guarantee a valid shape.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> filling out a form with labeled boxes instead of writing a freeform letter — the next system can actually read it.</div>
</div>

<!--
Concept thirteen: structured output — machine-readable answers, not prose. The idea is to force the model to return data in a fixed shape — JSON matching a schema — instead of freeform text. Why it matters: agents don't just talk to humans, they feed their outputs straight into code and tools, and structure is what makes that reliable and parseable. As for how: you use JSON mode, function-call schemas, or constrained decoding to guarantee a valid shape every time. The analogy: it's like filling out a form with labeled boxes instead of writing a freeform letter — the next system in line can actually read it.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">14</span>
  <h1 style="margin:0">Embeddings &amp; Vector Search</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">finding <b style="color:var(--el-ink)">meaning</b>, not keywords</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — turning text into vectors (lists of numbers) so similar meanings sit close together.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Vector search</b> — retrieval finds the nearest vectors, so it matches by meaning even when the words differ.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — it's the engine under RAG and long-term memory: "what's relevant?" becomes "what's nearby?"</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a giant map where every idea has a location and related ideas cluster — "car" lands next to "automobile," far from words that merely look similar.</div>
</div>

<!--
Concept fourteen: embeddings and vector search — finding meaning, not keywords. An embedding turns a piece of text into a vector — a long list of numbers — arranged so that similar meanings sit close together in space. Vector search then works by finding the nearest vectors, which means it matches on meaning even when the actual words are different. This is why it matters: it's the engine underneath RAG and long-term memory, where the question "what's relevant?" quietly becomes "what's nearby?" The analogy: picture a giant map where every idea has a location and related ideas cluster together — "car" lands right next to "automobile," and far from words that merely look similar.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">15</span>
  <h1 style="margin:0">Workflows vs Agents</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px"><b style="color:var(--el-ink)">fixed rails</b> vs <b style="color:var(--el-ink)">free roaming</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Workflow</b> — a predefined pipeline: step A then B then C, every time — predictable and cheap.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Agent</b> — decides its own steps dynamically — flexible and handles the unknown, but less predictable.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">The rule</b> — use a workflow when the steps are known; reach for an agent only when they aren't. Most "agents" should be workflows.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a workflow is a train on fixed rails; an agent is a car that picks its own route. Rails are reliable; cars handle the messy unknown.</div>
</div>

<!--
Concept fifteen: workflows versus agents — fixed rails versus free roaming. A workflow is a predefined pipeline: step A, then B, then C, every single time — predictable and cheap. An agent, by contrast, decides its own steps dynamically — flexible, able to handle the unknown, but less predictable. So here's the rule worth remembering: use a workflow when the steps are known, and reach for a full agent only when they genuinely aren't. Most things people call "agents" should really be workflows. The analogy: a workflow is a train on fixed rails; an agent is a car that picks its own route. Rails are reliable; cars handle the messy unknown.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">16</span>
  <h1 style="margin:0">Cost, Latency &amp; Token Budgets</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">the <b style="color:var(--el-ink)">economics</b> of running agents</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — every step costs tokens (money) and time, and agent loops multiply both with each turn and tool call.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — a chatty multi-step agent can cost 10 to 100 times a single model call, and feel far slower.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Levers</b> — use smaller models for easy steps, cache, make fewer/cheaper tool calls, cap the loop length.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a taxi meter running on every word: long trips and detours add up fast, so you plan the route.</div>
</div>

<!--
Concept sixteen: cost, latency, and token budgets — the economics of running agents. Every step an agent takes costs tokens, which is money, and time — and because agents run in loops, both multiply with each turn and each tool call. Why this matters: a chatty, multi-step agent can easily cost ten to a hundred times a single model call, and feel far slower to the user. The good news is you have levers: use smaller models for the easy steps, cache results, make fewer and cheaper tool calls, and cap how long the loop can run. The analogy: it's a taxi meter running on every word — long trips and detours add up fast, so you plan the route before you set off.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">17</span>
  <h1 style="margin:0">Observability &amp; Tracing</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">seeing what the agent <b style="color:var(--el-ink)">actually did</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — logging every step of the loop — prompts, tool calls, results, decisions — as a trace you can replay.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — agents are non-deterministic; without traces you can't debug why it did something weird.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">In practice</b> — tools like LangSmith, Langfuse, or OpenTelemetry capture the full run.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a flight recorder, a black box: when something goes wrong, you replay exactly what the agent saw and chose.</div>
</div>

<!--
Concept seventeen: observability and tracing — seeing what the agent actually did. The practice is to log every step of the loop — the prompts, the tool calls, the results, the decisions — as a trace you can replay later. Why it matters: agents are non-deterministic, so the same input can take a different path each time, and without traces you simply can't debug why it did something weird. In practice you reach for tools like LangSmith, Langfuse, or OpenTelemetry to capture the full run. The analogy: it's a flight recorder — a black box — so when something goes wrong, you can replay exactly what the agent saw and exactly what it chose.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">18</span>
  <h1 style="margin:0">Robustness: Errors, Timeouts &amp; Retries</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">surviving the <b style="color:var(--el-ink)">messy real world</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — tools fail, APIs time out, models return junk; a real agent expects and handles that.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">How</b> — timeouts, retries with backoff, validating tool results, and fallbacks when a step fails.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — without it, one flaky tool call derails the whole task.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a good waiter when the kitchen is slow: don't freeze — apologize, retry, or offer an alternative.</div>
</div>

<!--
Concept eighteen: robustness — errors, timeouts, and retries — surviving the messy real world. Out in production, things break: tools fail, APIs time out, models return junk, and a real agent has to expect all of that and handle it gracefully. How? With timeouts, retries with backoff, validating tool results before trusting them, and fallbacks for when a step just won't work. Why it matters: without this, a single flaky tool call is enough to derail the entire task. The analogy: think of a good waiter when the kitchen is running slow — they don't freeze up, they apologize, retry, or offer you an alternative.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">19</span>
  <h1 style="margin:0">Prompt Injection &amp; Security</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">the new <b style="color:var(--el-ink)">#1 attack surface</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — malicious instructions hidden in content the agent reads — a web page, a doc, an email — that hijack its behavior.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it's dangerous</b> — an agent with tools can be tricked into leaking data or taking harmful actions.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Defenses</b> — least privilege, treat retrieved content as untrusted, sandbox tools, require human approval for risky actions.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a con artist slipping fake instructions into the mail your assistant reads — and the assistant dutifully obeying them.</div>
</div>

<!--
Concept nineteen: prompt injection and security — the new number-one attack surface. Prompt injection is malicious instructions hidden inside content the agent reads — a web page, a document, an email — designed to hijack its behavior. Why it's so dangerous: an agent with real tools can be tricked into leaking data or taking harmful actions on your behalf. The defenses are layered: least privilege, treating all retrieved content as untrusted, sandboxing tools, and requiring human approval for anything risky. The analogy: it's a con artist slipping fake instructions into the mail your assistant reads — and the assistant dutifully obeying them.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">20</span>
  <h1 style="margin:0">Computer Use &amp; GUI Agents</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">agents that <b style="color:var(--el-ink)">operate apps</b> like a person</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — agents that see a screen and control a mouse and keyboard — clicking, typing, browsing — instead of calling APIs.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — it unlocks the huge world of software that has no API; the agent uses apps the way you do.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">The catch</b> — slower, more brittle (UIs change), and higher-stakes, so guardrails matter most here.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a virtual employee using the same mouse, keyboard, and screen you do — no special back door, just the app.</div>
</div>

<!--
Concept twenty: computer use and GUI agents — agents that operate apps like a person. Instead of calling clean APIs, these agents see a screen and control a mouse and keyboard directly — clicking, typing, browsing, just like a human. Why it matters: it unlocks the enormous world of software that has no API at all; the agent simply uses the apps the way you do. But there's a catch — it's slower, more brittle because UIs change, and higher-stakes, so guardrails matter most of all right here. The analogy: it's a virtual employee using the very same mouse, keyboard, and screen you do — no special back door, just the app.
-->

---
class: glass-deck center
---

<div class="text-center">
  <h1 style="font-size:60px;margin:0">That's all 20.</h1>
  <div class="glass-dim mt-6" style="font-size:28px">system prompt · context · structured output · embeddings · workflows vs agents · cost · observability · robustness · security · computer use</div>
  <div class="mt-6" style="font-size:26px;color:var(--el-accent)">Twenty concepts, twenty analogies — the full mental model of agentic AI.</div>
</div>

<!--
And that's all twenty — system prompt, context, structured output, embeddings, workflows versus agents, cost, observability, robustness, security, and computer use, each with an analogy to make it stick. Twenty concepts, twenty analogies — the full mental model of agentic AI.
-->
