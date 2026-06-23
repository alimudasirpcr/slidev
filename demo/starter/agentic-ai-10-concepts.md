---
theme: default
title: "Top 10 Concepts in Agentic AI · Part 1"
info: |
  ## Top 10 Concepts in Agentic AI · Part 1
  Direct, no-fluff rundown of 10 ideas that turn an LLM into an agent — each with an analogy.
  One concept per slide, points revealed step by step. Glass-deck theme. Part 1 of 2.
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
  <div class="glass-dim mt-6" style="font-size:30px">the ideas that turn a chatbot into an agent — with an analogy for each · Part 1 of 2</div>
</div>

<!--
Ten concepts that take you from a language model that answers questions to an agent that gets things done — and an analogy for each, so they actually stick. No intro, no fluff. This is Part one. Let's go.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">01</span>
  <h1 style="margin:0">Agents</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">an LLM that <b style="color:var(--el-ink)">acts</b>, not just answers</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — a language model given a goal, a set of tools, and a loop to pursue it on its own.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">vs a chatbot</b> — a chatbot replies once; an agent decides the next step, takes it, and repeats until the goal is met.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Autonomy</b> — the dial for how much it does without you. More autonomy = more power and more risk.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> hiring an intern: you hand them a goal and tools and they work out the steps — versus a vending machine that dispenses one answer per button press.</div>
</div>

<!--
Concept one: agents. An agent is a language model given a goal, a set of tools, and a loop to pursue that goal on its own. The difference from a chatbot is action: a chatbot replies once and stops; an agent decides the next step, takes it, and repeats until the goal is met. The key variable is autonomy — how much it does without checking with you; more autonomy means more power and more risk. The analogy: an agent is like hiring an intern — you hand them a goal and some tools and they figure out the steps — whereas a plain chatbot is a vending machine that dispenses exactly one answer per button press.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">02</span>
  <h1 style="margin:0">Tools &amp; Function Calling</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">giving the model <b style="color:var(--el-ink)">hands</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — functions the model can call: web search, run code, query a database, hit an API, send an email.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">How it works</b> — the model outputs a structured call (name + arguments); your code runs it and feeds the result back in.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — an agent is only as capable as the tools you give it. No tools = just talk.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a brilliant mind locked in a room — useless until you give it a phone, a keyboard, and a credit card. Then it can actually do things.</div>
</div>

<!--
Concept two: tools, also called function calling — how you give the model hands. Tools are functions the model is allowed to call: web search, running code, querying a database, hitting an API, sending an email. The mechanism: the model doesn't run anything itself; it outputs a structured call — a name and arguments — your code executes it, and the result is fed back in. The takeaway: an agent is only as capable as the tools you give it; with none, it can only talk. The analogy: it's like a brilliant mind locked in a bare room — useless until you hand it a phone, a keyboard, and a credit card. Then it can actually act in the world.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">03</span>
  <h1 style="margin:0">The Agent Loop (ReAct)</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px"><b style="color:var(--el-ink)">Reason → Act → Observe</b>, repeat</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">The engine</b> — the agent thinks about what to do, takes an action (a tool call), observes the result, then loops.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">ReAct</b> — interleave <i>reasoning</i> ("I should search for X") with <i>acting</i>, so each step is informed by the last.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Stopping</b> — the loop ends when the goal is reached, or a step/budget limit is hit (so it can't run forever).</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> cooking by taste: take a bite, adjust the seasoning, taste again — not blindly following ten steps written before you ever touched the pan.</div>
</div>

<!--
Concept three: the agent loop, often called ReAct — the engine inside every agent. The model reasons about what to do, takes an action (usually a tool call), observes the result, then loops back with that new information. ReAct means interleaving reasoning — "I should search for X" — with acting, so each step is informed by the last instead of planned blind. And it needs a stopping condition: the loop ends when the goal is reached or a step or budget limit is hit, so it can't run forever. The analogy: it's like cooking by taste — you take a bite, adjust the seasoning, taste again — rather than blindly following ten steps written before you ever touched the pan.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">04</span>
  <h1 style="margin:0">Planning &amp; Decomposition</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">break a big goal into <b style="color:var(--el-ink)">steps</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — turning a vague goal into an ordered list of smaller, doable subtasks.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Two styles</b> — plan-then-execute (decide all steps up front) or replan as new information arrives.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — good decomposition is the difference between an agent that succeeds and one that flails.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a GPS turning "drive to the coast" into turn-by-turn directions — and rerouting the moment you miss a turn.</div>
</div>

<!--
Concept four: planning and decomposition. Agents handle big goals by breaking them down — turning something vague like "research and write a report" into an ordered list of smaller, concrete subtasks. Two styles: plan-then-execute, deciding all the steps up front, or replanning as new information arrives. This matters more than almost anything: good decomposition is the difference between an agent that steadily succeeds and one that flails. The analogy: it's like a GPS turning "drive to the coast" into turn-by-turn directions — and rerouting the instant you miss a turn.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">05</span>
  <h1 style="margin:0">Memory</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px"><b style="color:var(--el-ink)">short-term</b> context vs <b style="color:var(--el-ink)">long-term</b> recall</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Short-term</b> — what fits in the context window right now: this conversation, recent steps, the scratchpad.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Long-term</b> — saved facts and past experiences, stored outside the model (often a vector store) and fetched when relevant.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — memory keeps an agent coherent across many steps and across sessions.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> your desk vs your filing cabinet: short-term is the papers spread in front of you; long-term is the cabinet you walk to for an old file.</div>
</div>

<!--
Concept five: memory. Agents have two kinds. Short-term memory is whatever fits in the context window right now — the current conversation, the recent steps, the scratchpad — fast but limited, and it resets. Long-term memory is saved facts and past experiences stored outside the model, often in a vector store, and pulled back in when relevant. Memory is what keeps an agent coherent across a long chain of steps and remembers you across sessions. The analogy: think of your desk versus your filing cabinet — short-term memory is the papers spread out in front of you, long-term is the cabinet you walk over to when you need an old file.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">06</span>
  <h1 style="margin:0">Retrieval (RAG)</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">ground the agent in <b style="color:var(--el-ink)">real knowledge</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — fetch relevant documents and drop them into the prompt before the model answers.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why</b> — keeps answers current and specific to your data, with no retraining of the model.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Payoff</b> — far less hallucination: the agent answers from what it retrieved, and can cite it.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> an open-book exam: instead of memorizing the whole textbook, you look up the relevant page right before you answer.</div>
</div>

<!--
Concept six: retrieval-augmented generation, RAG. The model only knows its frozen, generic training data. RAG fixes that: before answering, the agent fetches the most relevant documents — from your docs, a database, the web — and drops them into the prompt. This keeps answers current and specific to your data with no expensive retraining, and the payoff is far less hallucination: the agent answers from what it actually retrieved and can cite its sources. The analogy: it's an open-book exam — instead of memorizing the entire textbook, you look up the relevant page right before you answer.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">07</span>
  <h1 style="margin:0">Reflection &amp; Self-Critique</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">the agent <b style="color:var(--el-ink)">checks its own work</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — after acting, the agent evaluates the result and critiques itself before moving on.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it enables</b> — catching errors, retrying, and improving the plan based on its own feedback.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why it matters</b> — a generate-then-verify loop dramatically raises reliability over a single pass.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a writer editing their own draft before hitting publish — or a chess player pausing to ask "wait, is this actually a good move?"</div>
</div>

<!--
Concept seven: reflection, or self-critique. Instead of trusting its first attempt, the agent looks back at what it produced and critiques it — is this correct, does it meet the goal — before moving on. That lets it catch its own errors, retry, and improve the plan from its own feedback. It's simple but high-impact: a generate-then-verify loop dramatically raises reliability over a single blind pass. The analogy: it's like a writer editing their own draft before hitting publish — or a chess player pausing to ask, "wait, is this actually a good move?"
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">08</span>
  <h1 style="margin:0">Multi-Agent Systems</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">a team of <b style="color:var(--el-ink)">specialized</b> agents</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — split the work across agents with distinct roles: a planner, a coder, a reviewer, a researcher.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Orchestration</b> — a manager agent coordinates them, routes subtasks, and merges their results.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">The trade-off</b> — more capable, but adds coordination cost and failure points — not always worth it.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a film crew: a director, a camera operator, an editor — each an expert, all coordinated toward one finished movie.</div>
</div>

<!--
Concept eight: multi-agent systems. Sometimes one agent isn't enough, so you split the work across several specialized agents — a planner, a coder, a reviewer, a researcher — each focused on one role. An orchestrator, or manager agent, coordinates them: routing subtasks to the right agent and merging the results. This can be far more capable than a single agent, but be honest about the trade-off — it adds coordination overhead and more places to fail; a single well-built agent often wins. The analogy: it's like a film crew — a director, a camera operator, an editor — each an expert, all coordinated toward one finished movie.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">09</span>
  <h1 style="margin:0">Model Context Protocol (MCP)</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">a <b style="color:var(--el-ink)">universal plug</b> for tools &amp; data</div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">What it is</b> — an open standard for connecting agents to tools, data sources, and apps.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Why</b> — build a tool (an MCP server) once, and any MCP-compatible agent can use it — no custom glue per app.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">The shift</b> — from one-off integrations to a shared, growing library of ready-made connectors.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> USB-C: one universal port, so any tool plugs into any agent — instead of a drawer full of proprietary cables.</div>
</div>

<!--
Concept nine: the Model Context Protocol, MCP. As agents need more tools and data, integrating each one by hand gets painful fast. MCP is an open standard for connecting agents to tools, data sources, and applications in a consistent way. The win is reuse: build a tool once as an MCP server, and any MCP-compatible agent can use it — no bespoke glue per app. It shifts the world from one-off integrations to a shared, growing library of ready-made connectors. The analogy: it's USB-C for AI — one universal port, so any tool plugs into any agent, instead of a drawer full of proprietary cables.
-->

---
class: glass-deck
---

<div class="flex items-center gap-4">
  <span class="el-badge" style="font-size:26px">10</span>
  <h1 style="margin:0">Guardrails, Evals &amp; Humans</h1>
</div>
<div class="glass-dim mt-2" style="font-size:28px">keeping agents <b style="color:var(--el-ink)">safe and honest</b></div>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Guardrails</b> — limits on what an agent may do: allowed tools, validated inputs/outputs, blocked actions.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Evals</b> — measuring whether the agent actually works. They're the unit tests of agentic AI.</div>
  <div v-click class="glass-card"><b style="color:var(--el-accent)">Human-in-the-loop</b> — approval gates so a person signs off before any risky or irreversible action.</div>
  <div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a learner driver: guardrails are the instructor's brake pedal, evals are the driving test, and human-in-the-loop is the supervisor who can grab the wheel.</div>
</div>

<!--
Concept ten: guardrails, evals, and human-in-the-loop — the discipline that makes agents safe to ship. Guardrails are the limits on what an agent may do: which tools it can use, validating its inputs and outputs, blocking dangerous actions. Evals are how you measure whether it actually works — the unit tests of agentic AI, and without them you're flying blind. And human-in-the-loop means approval gates: for any risky or irreversible action, a person signs off first. The analogy: it's like a learner driver — guardrails are the instructor's brake pedal, evals are the driving test you have to pass, and human-in-the-loop is the supervisor sitting beside you who can grab the wheel.
-->

---
class: glass-deck center
---

<div class="text-center">
  <h1 style="font-size:60px;margin:0">That's Part 1.</h1>
  <div class="glass-dim mt-6" style="font-size:28px">agent · tools · the loop · planning · memory · retrieval · reflection · multi-agent · MCP · guardrails</div>
  <div class="mt-6" style="font-size:26px;color:var(--el-accent)">Part 2 → 10 more: prompts, context, structured output, embeddings, and beyond</div>
</div>

<!--
And that's Part one — agents, tools, the loop, planning, memory, retrieval, reflection, multi-agent systems, MCP, and guardrails, each with an analogy to make it stick. In Part two we go ten deeper: the system prompt, the context window, structured output, embeddings, and beyond.
-->
