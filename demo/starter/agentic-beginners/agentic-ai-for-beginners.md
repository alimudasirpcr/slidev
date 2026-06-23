---
theme: default
title: "Agentic AI for Beginners — Your Field Notebook"
info: |
  ## Agentic AI for Beginners — Your Field Notebook
  A complete beginner tutorial. Core analogy: an AI agent is a brilliant new intern you
  train — give it a loop, tools, memory, knowledge, rules, and feedback before it's useful.
  Covers: agent vs chatbot, the agent loop, tools/function calling, memory, planning, RAG,
  multi-agent teams, the harness, building your first agent, and safety/cost/when-not-to.
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 18min
---

<div class="paper-pill">Agentic AI · Beginner Tutorial</div>

<div class="mt-6">
<h1 class="text-5xl">Agentic <span class="paper-orange">AI</span> for Beginners</h1>
<div class="paper-dim mt-2 text-xl">your field notebook — from "what is an agent?" to building one</div>
</div>

<div v-click class="paper-card mt-8" style="max-width:760px;margin-left:auto;margin-right:auto">
<div class="text-lg">The one idea to hold onto: an AI agent is a <b>brilliant new intern</b>. It can think — but it's useless until you give it a <b>loop, tools, memory, and rules</b>.</div>
</div>

<div v-click class="paper-dim mt-6">no jargon assumed · every term explained the moment it appears</div>

<!--
Welcome to Agentic AI for beginners — think of this as your field notebook. By the end, you'll go from "what even is an agent?" all the way to understanding how to build one. Here's the single idea to hold onto the whole way through: an AI agent is like a brilliant new intern. It can think — but on its own it's useless. It only becomes powerful once you give it a loop to work in, tools to act with, memory to remember, and rules to stay safe. No jargon assumed — every term gets explained the moment it shows up.
-->

---
class: paper-deck
layout: center
---

# What's in this notebook <ph-notebook class="pi paper-orange" />

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:900px;margin-left:auto;margin-right:auto">
<div class="paper-item"><span class="paper-badge">1</span><div><div class="tt">Agent vs chatbot</div><div class="st">answering vs acting</div></div></div>
<div class="paper-item"><span class="paper-badge">2</span><div><div class="tt">The agent loop</div><div class="st">think → act → observe</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">3</span><div><div class="tt">Tools</div><div class="st">giving the intern hands</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">4</span><div><div class="tt">Memory</div><div class="st">sticky notes vs filing cabinet</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">5</span><div><div class="tt">Planning</div><div class="st">a checklist before acting</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">6</span><div><div class="tt">Knowledge &amp; RAG</div><div class="st">read the handbook first</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">7</span><div><div class="tt">Multi-agent teams</div><div class="st">a manager + specialists</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">8</span><div><div class="tt">The harness &amp; safety</div><div class="st">rules, feedback, when NOT to</div></div></div>
</div>

<!--
Here's what's in the notebook. First, the big one: how an agent differs from a chatbot — answering versus acting. Then the agent loop — think, act, observe. Tools, which give the intern hands. Memory — sticky notes versus a filing cabinet. Planning — a checklist before acting. Knowledge and RAG — reading the handbook first. Multi-agent teams — a manager plus specialists. And finally the harness and safety — the rules, the feedback, and when you should NOT use an agent at all. Let's open to page one.
-->

---
class: paper-deck
layout: center
---

# Page 1 · Chatbot vs Agent <ph-robot class="pi paper-orange" />

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:940px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold text-lg"><ph-chat-circle class="pi" /> A chatbot</div>
<div class="mt-2">you ask, it <b>answers</b> with text. It advises — then stops and waits for you.</div>
</div>
<div v-click class="paper-box active">
<div class="font-bold text-lg"><ph-lightning class="pi" /> An agent</div>
<div class="mt-2">you give a <b>goal</b>, it <b>takes actions</b> to reach it — and keeps going until it's done.</div>
</div>
</div>

<div v-click class="mt-7 text-center text-lg">A chatbot is an intern who <b>gives advice</b>. An agent is an intern who <b>does the task</b>.</div>

<!--
Page one: chatbot versus agent. A chatbot is simple — you ask, it answers with text. It gives you advice, then it stops and waits for your next message. An agent is different. You give it a goal, and it takes actions to reach that goal — and it keeps going, step after step, until the job is done. Here's the intern version: a chatbot is an intern who gives you advice. An agent is an intern who actually goes and does the task.
-->

---
class: paper-deck
layout: center
---

# The leap: answer → act <ph-arrow-bend-right-up class="pi paper-orange" />

<div class="order-ticket mt-4" style="font-size:.95rem">
<div class="h">GOAL</div>
"Book me a table for 2 tonight"
</div>

<div class="grid grid-cols-2 gap-6 mt-7" style="max-width:940px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold"><ph-chat-circle class="pi" /> chatbot</div>
<div class="mt-1 paper-dim">"Here's how you could book a table…" <i>(you still do the work)</i></div>
</div>
<div v-click class="paper-box active">
<div class="font-bold"><ph-lightning class="pi" /> agent</div>
<div class="mt-1">checks the time → searches restaurants → calls the booking API → confirms. <b>Done.</b></div>
</div>
</div>

<div v-click class="paper-dim mt-6 text-center">same brain — the agent is the one allowed to <b>pick up tools and act</b></div>

<!--
Let's make that leap concrete. The goal: book me a table for two tonight. A chatbot replies with instructions — here's how you could book a table — and you still do all the work yourself. An agent actually does it: it checks the time, searches for restaurants, calls the booking API, and confirms the reservation. Done. Same underlying brain — the difference is the agent is the one that's allowed to pick up tools and act on the world.
-->

---
class: paper-deck
layout: center
---

# Page 2 · The agent loop <ph-arrows-clockwise class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-2">
<div class="paper-stage active"><div class="i"><ph-brain /></div><div class="t">THINK</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="i"><ph-wrench /></div><div class="t">ACT</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="i"><ph-eye /></div><div class="t">OBSERVE</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage sage"><div class="i"><ph-repeat /></div><div class="t">REPEAT</div></div>
</div>

<div v-click class="mt-8 text-center text-lg">the agent <b>thinks</b> what to do, <b>acts</b> with a tool, <b>observes</b> the result, then <b>loops</b> — until the goal is met</div>

<!--
Page two: the agent loop. This is the engine of every agent, and it's just four steps. Think — the agent reasons about what to do next. Act — it uses a tool to actually do something. Observe — it looks at the result. And repeat — it loops back and thinks again, using what it just learned. Round and round, until the goal is met. That loop is the whole magic: it's what lets an agent handle a multi-step task instead of answering in one shot.
-->

---
class: paper-deck
layout: center
---

# The loop, with our intern <ph-user-focus class="pi paper-orange" />

<div class="paper-card mt-4" style="max-width:820px;margin-left:auto;margin-right:auto;text-align:left">
<div><span class="paper-orange font-bold">Think:</span> "I need today's date before I can book."</div>
<div v-click class="mt-2"><span class="paper-orange font-bold">Act:</span> calls the <span class="paper-mono">get_date()</span> tool.</div>
<div v-click class="mt-2"><span class="paper-orange font-bold">Observe:</span> "It's Friday. Now I'll search restaurants."</div>
<div v-click class="mt-2"><span class="paper-orange font-bold">Repeat:</span> think → act → observe… until the table is booked.</div>
</div>

<div v-click class="paper-dim mt-6 text-center">no human in the middle of each step — that's <b>autonomy</b></div>

<!--
Let's watch our intern run the loop. Think: I need today's date before I can book anything. Act: it calls a get-date tool. Observe: it's Friday — now I'll search restaurants. And then it repeats: think, act, observe, again and again, until the table is actually booked. Notice what's missing — there's no human stepping in between each step. The agent drives the loop itself. That self-driving quality is what we call autonomy.
-->

---
class: paper-deck
layout: center
---

# Page 3 · Tools — giving it hands <ph-wrench class="pi paper-orange" />

<div class="text-center text-lg mt-2">A brain with no hands can only <b>talk</b>. Tools let the agent <b>touch the world</b>.</div>

<div class="paper-pipe mt-7 gap-3 flex-wrap">
<span class="paper-chip"><ph-magnifying-glass class="pi" /> web search</span>
<span v-click class="paper-chip"><ph-terminal class="pi" /> run code</span>
<span v-click class="paper-chip"><ph-database class="pi" /> query a database</span>
<span v-click class="paper-chip"><ph-globe class="pi" /> call an API</span>
<span v-click class="paper-chip"><ph-file class="pi" /> read / write files</span>
</div>

<div v-click class="paper-dim mt-7 text-center">a tool is just a <b>function the agent is allowed to call</b></div>

<!--
Page three: tools — giving the intern hands. A brain with no hands can only talk. Tools are what let an agent actually touch the world. A tool can be a web search, running code, querying a database, calling an API, or reading and writing files. And here's the demystifier: under the hood, a tool is just a function — a piece of code — that the agent is allowed to call. That's it. Give it more tools, and it can do more things.
-->

---
class: paper-deck
layout: center
---

# How a tool call works <ph-plugs-connected class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-2">
<div class="paper-stage active"><div class="t">AGENT ASKS</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">YOUR CODE RUNS</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">RESULT BACK</div></div>
</div>

<div v-click class="paper-card mt-7" style="max-width:760px;margin-left:auto;margin-right:auto;text-align:left">
<div class="paper-mono text-sm">model → <span class="paper-orange">{"tool":"get_weather","city":"Muscat"}</span></div>
<div class="paper-mono text-sm mt-1">your code runs it → <span class="paper-orange">"38°C, sunny"</span> → back to the model</div>
</div>

<div v-click class="paper-dim mt-5 text-center">the model doesn't run the tool — it <b>asks</b>, your program runs it. (This is "function calling.")</div>

<!--
So how does a tool call actually work? Three steps. The agent asks — it outputs a structured request, like: call get-weather for Muscat. Your code runs that function for real. And the result goes back to the model. Here's the part beginners miss: the model itself never runs the tool. It only asks for it in a structured way; your program is what actually executes it and hands back the answer. That request-and-run pattern has a name you'll hear everywhere — function calling.
-->

---
class: paper-deck
layout: center
---

# Page 4 · Memory <ph-brain class="pi paper-orange" />

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:940px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold text-lg"><ph-note class="pi" /> short-term</div>
<div class="mt-2">the <b>context window</b> — sticky notes on the desk. Fast, but <b>limited</b> and wiped each session.</div>
</div>
<div v-click class="paper-box active">
<div class="font-bold text-lg"><ph-archive class="pi" /> long-term</div>
<div class="mt-2">a <b>filing cabinet</b> — save facts and fetch them later. This is how agents "remember."</div>
</div>
</div>

<div v-click class="paper-dim mt-7 text-center">agents "forget" because the desk is small — long-term memory is the cabinet you add</div>

<!--
Page four: memory. Agents have two kinds. Short-term memory is the context window — think of it as sticky notes on the desk. It's fast, but it's limited in size, and it gets wiped at the end of each session. Long-term memory is a filing cabinet — the agent saves facts and fetches them back later. That's how an agent can "remember" you across conversations. And this explains a thing beginners notice: agents seem to forget — that's just the small desk. Long-term memory is the filing cabinet you add on purpose.
-->

---
class: paper-deck
layout: center
---

# Page 5 · Planning <ph-list-checks class="pi paper-orange" />

<div class="text-center text-lg mt-2">Big goals fail in one jump. Good agents <b>make a checklist first</b>.</div>

<div class="paper-card mt-6" style="max-width:720px;margin-left:auto;margin-right:auto;text-align:left">
<div><ph-circle class="pi paper-dim" /> 1. find today's date</div>
<div v-click class="mt-1"><ph-circle class="pi paper-dim" /> 2. search restaurants nearby</div>
<div v-click class="mt-1"><ph-circle class="pi paper-dim" /> 3. check availability for 2</div>
<div v-click class="mt-1"><ph-circle class="pi paper-dim" /> 4. book + confirm</div>
</div>

<div v-click class="paper-dim mt-6 text-center">plan → then run each step in the loop · this is <b>"plan-and-execute"</b></div>

<!--
Page five: planning. Big goals fail when an agent tries to do everything in one jump. Good agents do what a good intern does — they write a checklist first. Step one, find today's date. Step two, search restaurants nearby. Step three, check availability for two. Step four, book and confirm. Then the agent runs each step through the loop we learned. Making the plan first, then executing it step by step, is a common pattern with a name: plan-and-execute.
-->

---
class: paper-deck
layout: center
---

# Page 6 · Knowledge &amp; RAG <ph-books class="pi paper-orange" />

<div class="text-center text-lg mt-2">The model knows the <b>internet</b>, not <b>your</b> documents. So hand it the handbook.</div>

<div class="paper-pipe mt-7 gap-2">
<div class="paper-stage active"><div class="t">QUESTION</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="i"><ph-magnifying-glass /></div><div class="t">RETRIEVE DOCS</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">ANSWER FROM THEM</div></div>
</div>

<div v-click class="paper-dim mt-7 text-center"><b>RAG</b> = Retrieval-Augmented Generation: fetch your relevant docs, then answer from them</div>

<!--
Page six: knowledge and RAG. A model is trained on the public internet — but it does not know your company's documents, your wiki, or your private data. So we hand it the handbook. The pattern is simple: take the question, retrieve the most relevant documents from your own data, and let the model answer using those documents. That pattern is called RAG — Retrieval-Augmented Generation. It's how you make an agent answer accurately about your stuff instead of guessing.
-->

---
class: paper-deck
layout: center
---

# Page 7 · Multi-agent teams <ph-users-three class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-6">
<div class="paper-actor hot"><div class="e"><ph-user-gear /></div><div class="l"><b>manager</b> · splits the work</div></div>
<div v-click class="paper-actor"><div class="e"><ph-magnifying-glass /></div><div class="l"><b>researcher</b></div></div>
<div v-click class="paper-actor"><div class="e"><ph-code /></div><div class="l"><b>coder</b></div></div>
<div v-click class="paper-actor"><div class="e"><ph-check-square /></div><div class="l"><b>reviewer</b></div></div>
</div>

<div v-click class="paper-dim mt-8 text-center">one big intern is okay — a <b>small team of specialists</b> is often better</div>

<!--
Page seven: multi-agent teams. Sometimes one agent isn't the best setup. Instead, you use a team. A manager agent splits the work and delegates — to a researcher agent, a coder agent, and a reviewer agent, each focused on one job. It's exactly like a real team: specialists who each do one thing well, coordinated by a manager. One big generalist intern can work — but a small team of specialists is often faster and more reliable, because each one stays in its lane.
-->

---
class: paper-deck
layout: center
---

# Page 8 · The harness <ph-shield-check class="pi paper-orange" />

<div class="text-center text-lg mt-2">Raw intelligence isn't enough. The <b>harness</b> is everything you build around it.</div>

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:900px;margin-left:auto;margin-right:auto">
<div class="paper-box"><b>Rules</b> · how it should behave</div>
<div v-click class="paper-box"><b>Tools / skills</b> · what it can do</div>
<div v-click class="paper-box"><b>Guardrails</b> · what it must <b>never</b> do</div>
<div v-click class="paper-box"><b>Feedback</b> · read errors &amp; self-correct</div>
</div>

<div v-click class="paper-dim mt-6 text-center">rules + tools + guardrails + feedback = a <b>trustworthy</b> agent (deep-dive: the Race-Car episode)</div>

<!--
Page eight: the harness. Raw intelligence on its own isn't enough to trust. The harness is everything you build around the model to make it reliable. Four pieces. Rules — how it should behave. Tools, or skills — what it's able to do. Guardrails — what it must never do, like deleting a database. And feedback — the ability to read its own errors and correct itself. Put those together — rules, tools, guardrails, feedback — and you get an agent you can actually trust. If you want the deep dive on this, check the Race-Car episode.
-->

---
class: paper-deck
layout: center
---

# Page 9 · Build your first agent <ph-wrench class="pi paper-orange" />

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:920px;margin-left:auto;margin-right:auto">
<div class="paper-item"><span class="paper-badge">1</span><div><div class="tt">Pick a model</div><div class="st">the brain / engine</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">2</span><div><div class="tt">Write the loop</div><div class="st">think → act → observe</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">3</span><div><div class="tt">Give it 1–2 tools</div><div class="st">start tiny</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">4</span><div><div class="tt">Add a guardrail</div><div class="st">confirm risky actions</div></div></div>
</div>

<div v-click class="paper-pill mt-7">start with ONE tool and ONE goal — then grow it</div>

<!--
Page nine: build your first agent. You don't need a giant framework to start. Four steps. One, pick a model — that's the brain, the engine. Two, write the loop — think, act, observe. Three, give it just one or two tools — start tiny. Four, add a single guardrail, like asking for confirmation before any risky action. That's a real, working agent. The biggest beginner mistake is starting too big. Start with one tool and one goal, get that solid, then grow it.
-->

---
class: paper-deck
layout: center
---

# Page 10 · Safety, cost &amp; limits <ph-warning class="pi paper-orange" />

<div class="paper-card mt-4" style="max-width:840px;margin-left:auto;margin-right:auto;text-align:left">
<div><ph-coins class="pi paper-orange" /> <b>Cost:</b> loops cost tokens — cap the steps so it can't run forever.</div>
<div v-click class="mt-2"><ph-shield-warning class="pi paper-orange" /> <b>Safety:</b> a wrong action is real — gate dangerous tools.</div>
<div v-click class="mt-2"><ph-test-tube class="pi paper-orange" /> <b>Quality:</b> test it (evals) before you trust it.</div>
</div>

<div v-click class="mt-6 text-center text-lg">When <b>not</b> to use an agent: a simple, one-shot, predictable task. Then a plain script or chatbot wins.</div>

<!--
Page ten: safety, cost, and limits — the grown-up stuff. Cost: every loop spends tokens, so always cap the number of steps, or an agent can run forever and burn money. Safety: a wrong action is real — it can delete data or send the wrong email — so gate your dangerous tools behind guardrails. Quality: test the agent with evals before you trust it with anything important. And the most underrated lesson of all — know when not to use an agent. If a task is simple, one-shot, and predictable, a plain script or a chatbot will beat an agent every time. Reach for an agent when the task is multi-step and needs to adapt.
-->

---
class: paper-deck
layout: center
---

# The cheat page <ph-bookmark-simple class="pi paper-orange" />

<div class="grid grid-cols-2 gap-x-8 gap-y-2 mt-5" style="max-width:980px;margin-left:auto;margin-right:auto;text-align:left">
<div><b class="paper-orange">Agent</b> — gets a goal, takes actions in a loop</div>
<div v-click><b class="paper-orange">Tool</b> — a function the agent can call</div>
<div v-click><b class="paper-orange">Function calling</b> — the model asks, your code runs it</div>
<div v-click><b class="paper-orange">Context window</b> — short-term memory (the desk)</div>
<div v-click><b class="paper-orange">RAG</b> — retrieve your docs, then answer</div>
<div v-click><b class="paper-orange">Harness</b> — rules + tools + guardrails + feedback</div>
</div>

<div v-click class="paper-pill mt-7">pause &amp; screenshot — this is the whole vocabulary</div>

<!--
Here's your cheat page — the whole vocabulary on one screen. An agent gets a goal and takes actions in a loop. A tool is a function the agent can call. Function calling is when the model asks for a tool and your code runs it. The context window is short-term memory — the desk. RAG is retrieving your documents and then answering from them. And the harness is rules plus tools plus guardrails plus feedback. Pause and screenshot this one — if you know these six terms, you can follow almost any agentic AI conversation.
-->

---
class: paper-deck
layout: center
---

<div class="paper-pill">Agentic AI · Beginner Tutorial</div>

<h1 class="text-3xl mt-5">You now speak <span class="paper-orange">agent</span> <ph-confetti class="pi paper-orange" /></h1>

<div v-click class="paper-card mt-6" style="max-width:780px;margin-left:auto;margin-right:auto">
<div class="text-lg"><b>Comment challenge:</b> what's the first tiny agent you'd build — and the one tool it needs?</div>
</div>

<div v-click class="paper-dim mt-6">if this notebook made agents click, <b>like &amp; subscribe</b> — the next page is "build your first agent, live"</div>

<!--
And that's the notebook — you now speak agent. You've got the loop, tools, memory, planning, RAG, teams, the harness, and the safety basics. Here's your comment challenge: what's the first tiny agent you would build — and what's the one tool it would need? Drop it below; I read them. If this notebook made agentic AI finally click, like and subscribe — because the next page is building your first agent, live, step by step. See you there.
-->
