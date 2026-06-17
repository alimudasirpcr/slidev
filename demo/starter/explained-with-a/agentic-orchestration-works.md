---
theme: default
title: Gen-AI vs AI Agents vs Agentic AI — Explained in a Restaurant Kitchen
info: |
  ## Gen-AI vs AI Agents vs Agentic AI — Explained in a Restaurant Kitchen
  Paper-theme episode of "Explained With a ___": the menu brainstormer (Gen-AI),
  kitchen utensils (tools/APIs), the line cook (AI agent), the executive chef
  (agentic AI), tasting & re-cooking (reflection), the recipe box (memory).
  Hook: the API integration trap — an LLM writes Python instead of fetching data.
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 8min
---

<div class="paper-pipe gap-4">
  <div class="order-ticket"><div class="h">YOUR REQUEST</div>"get me <span class="k">order #4521</span><br>from the database"</div>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="paper-card text-left paper-mono text-xs" style="max-width: 270px">
    <div class="paper-dim">import sqlite3</div>
    <div class="paper-dim">conn = sqlite3.connect("shop.db")</div>
    <div class="paper-dim">row = cur.execute("SELECT…")</div>
    <div class="paper-orange mt-1"># code that WOULD fetch it…</div>
  </div>
</div>

<div v-click class="mt-6 text-center">
it didn't fetch anything — it wrote <b>an essay about fetching</b>
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-3xl">Gen-AI vs AI Agents vs <span class="paper-orange">Agentic AI</span></h1>
  <div class="paper-dim mt-1">explained in a <b>restaurant kitchen</b> <ph-cooking-pot class="pi paper-orange" /> — one analogy, no buzzwords</div>
</div>

<!--
Narration (HOOK — ~45s, the integration trap): Let me show you the most common AI
integration mistake on the planet. You ask an AI: get me order forty-five-twenty-one
from the database. You hand that to a vanilla LLM — the kind behind every chatbot —
and it answers instantly, confidently… with Python code. Beautiful code that WOULD
fetch the order. If anyone ever ran it. It didn't fetch anything — it wrote an essay
about fetching. Once you understand WHY, the whole agent-versus-agentic buzzword soup
untangles. So let's walk into a restaurant kitchen.
-->

---
class: paper-deck
layout: center
---

# The kitchen staff <ph-cooking-pot class="pi paper-orange" />

<div class="paper-pipe mt-9 gap-6">
  <div class="paper-actor"><div class="e"><ph-receipt /></div><div class="l"><b>order ticket</b> · user intent</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-lightbulb /></div><div class="l"><b>menu brainstormer</b> · Gen-AI</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l"><b>line cook</b> · AI agent</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-strategy /></div><div class="l"><b>executive chef</b> · agentic AI</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
same kitchen — <b>three very different employees</b>
</div>

<!--
Narration: Start with the ticket. Everything in a kitchen begins with an order ticket —
what the customer actually wants. Hold onto it: the ticket is the user's intent.
Employee one: the menu brainstormer — endless ideas, gorgeous descriptions, never
leaves the office. That's Gen-AI. Employee two: the line cook — one station, one pan,
executes one dish at a time. That's an AI agent. Employee three: the executive chef —
reads the ticket, plans the courses, delegates to cooks, tastes everything before it
leaves. That's agentic AI. Same kitchen, three very different employees. Let's meet
them one at a time.
-->

---
class: paper-deck
layout: center
---

# The brainstormer <ph-lightbulb class="pi paper-orange" />

<div class="mt-5 text-center">
  <span class="paper-chip pale">"what should I cook tonight?"</span>
</div>

<div v-click class="paper-pipe mt-6 gap-2">
  <span class="paper-chip">50 dish ideas</span>
  <span class="paper-chip">a tasting menu</span>
  <span class="paper-chip">a poem about pasta</span>
  <span class="paper-chip hot">a full recipe</span>
</div>

<div v-click class="mt-7 text-center paper-dim">
ask it to <b>cook</b>? it hands you… a recipe — words about food, <b>never food</b>
</div>

<div v-click class="mt-5 text-center">
<b>Gen-AI generates</b> — text, images, code · it never touches the stove
</div>

<!--
Narration: The brainstormer first. Ask: what should I cook tonight? Fifty dish ideas.
A tasting menu. A poem about pasta, if you want. Brilliant, fast, beautifully written.
But ask it to actually COOK… and it hands you a recipe. Words about food. Never food.
That's Gen-AI: it generates — text, images, code. It never touches the stove.
-->

---
class: paper-deck
layout: center
---

# Why you got code instead of data

<div class="paper-pipe mt-7 gap-4">
  <div class="order-ticket"><div class="h">TICKET</div>fetch <span class="k">order #4521</span></div>
  <div v-click class="paper-pipe gap-4">
    <div class="paper-arrow"></div>
    <div class="paper-card text-left paper-mono text-xs" style="max-width: 260px">
      <div class="paper-dim">"SELECT * FROM orders…"</div>
      <div class="paper-orange mt-1">← a STORY about fetching</div>
    </div>
  </div>
</div>

<div v-click class="mt-8 text-center">
no hands, no tools — an LLM alone <b>can only talk</b> · to act, it needs <b>utensils</b>
</div>

<!--
Narration: Which explains the database disaster from the start. Your ticket said:
fetch order forty-five-twenty-one. The brainstormer did the only thing it can do —
it wrote a STORY about fetching, in fluent Python. No hands. No tools. An LLM alone
can only talk. To act, it needs utensils.
-->

---
class: paper-deck
layout: center
---

# Utensils <ph-wrench class="pi paper-orange" />

<div class="paper-pipe mt-7 gap-3">
  <span class="paper-chip"><ph-database class="pi" /> database</span>
  <span class="paper-chip"><ph-globe class="pi" /> web search</span>
  <span class="paper-chip"><ph-calculator class="pi" /> calculator</span>
  <span class="paper-chip"><ph-envelope class="pi" /> send email</span>
</div>

<div v-click class="mt-6 text-center paper-dim">
each one does <b>ONE real thing</b> in the real world — not a description of the thing
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-chip pale paper-mono">db.get_order(4521) → a real row, from a real database</span>
</div>

<div v-click class="mt-5 text-center">
in AI-speak, utensils are <b>tools / APIs</b> — real actions instead of words
</div>

<!--
Narration: Utensils — tools. A database connector. A web search. A calculator. An email
sender. Each tool does ONE real thing in the real world — not a description of the
thing, the thing. db dot get underscore order, forty-five-twenty-one: that call returns
a real row from a real database. In AI-speak, utensils are APIs and tools. Real actions
instead of words. Now — who holds them?
-->

---
class: paper-deck
layout: center
---

# The line cook <ph-cooking-pot class="pi paper-orange" />

<div class="paper-pipe mt-7 gap-5">
  <div class="order-ticket"><div class="h">ORDER #0042</div>1× <span class="k">burger</span></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l">the <b>line cook</b></div></div>
</div>

<div v-click class="mt-6 paper-pipe gap-2">
  <span class="paper-chip hot"><ph-fire class="pi" /> grill</span>
  <span class="paper-chip">whisk</span>
  <span class="paper-chip">knife</span>
  <span class="paper-dim text-sm">← picks the ONE utensil the job needs</span>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip pale"><ph-hamburger class="pi" /> burger — real, hot, done</span>
</div>

<div v-click class="mt-5 text-center">
an <b>AI agent</b> = a model + tools, executing a specific task · one ticket, one tool, one result
</div>

<!--
Narration: The line cook. Hand him a ticket: one burger. He picks the ONE utensil the
job needs — the grill — and executes. No brainstorming, no debate. Burger comes back:
real, hot, done. That's an AI agent — a model connected to tools, executing a specific
task. One ticket, one tool, one result. Powerful… and limited. Because what happens
when the ticket says: banquet for forty?
-->

---
class: paper-deck
layout: center
---

# The executive chef <ph-strategy class="pi paper-orange" />

<div class="mt-5 flex justify-center">
  <div class="order-ticket hot"><div class="h">BANQUET · TABLE OF 40</div>12 dishes · 3 courses · <span class="k">2 allergies</span></div>
</div>

<div v-click class="paper-pipe mt-6 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-strategy /></div><div class="l">chef <b>plans</b> first</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box text-left text-sm px-4 py-2">
    <ph-list-checks class="pi paper-orange" /> <b>the prep plan</b><br>
    <span class="paper-dim">starters → mains → desserts · nut-free track split off</span>
  </div>
</div>

<div v-click class="paper-pipe mt-5 gap-3">
  <span class="paper-chip"><ph-cooking-pot class="pi" /> grill cook</span>
  <span class="paper-chip"><ph-cooking-pot class="pi" /> saucier</span>
  <span class="paper-chip"><ph-cooking-pot class="pi" /> pastry</span>
  <span class="paper-dim text-sm">← each task routed to the right cook + utensil</span>
</div>

<div v-click class="mt-6 text-center">
<b>agentic AI</b> doesn't just execute — it <b>orchestrates</b>: plans · delegates · sequences · adapts
</div>

<!--
Narration: Banquet for forty. Twelve dishes, three courses, two allergies. No single
cook with a single pan survives this ticket. Enter the executive chef. First, the plan:
break the banquet into prep lists — starters, mains, desserts, a nut-free track split
off. Then delegation: each task routed to the right cook with the right utensil —
grill to the grill station, sauce to the saucier. That's agentic AI: it doesn't just
execute. It orchestrates — plans, delegates, sequences, and adapts when the oven's full.
-->

---
class: paper-deck
layout: center
---

# The tasting spoon <ph-arrows-clockwise class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-5">
  <div class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l">cook finishes the <b>sauce</b></div></div>
  <div class="paper-arrow"></div>
  <div class="paper-actor hot"><div class="e"><ph-strategy /></div><div class="l">chef <b>tastes</b> it</div></div>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip">"too salty" — back it goes</span>
</div>

<div v-click class="mt-4 text-center">
  <span class="paper-chip pale"><ph-arrows-clockwise class="pi" /> re-cook → taste again → passes</span>
</div>

<div v-click class="mt-6 text-center">
check your own output, catch the failure, redo — <b>reflection</b> · the gap between "ran a tool" and <b>"did the job"</b>
</div>

<!--
Narration: But here's what separates a real chef from a script: the tasting spoon.
Sauce comes off the cook's station — the chef tastes it. Too salty. Back it goes.
Re-cook, taste again — now it passes. That loop — check your own output, catch the
failure, redo — is reflection. Self-correction. And it's the single biggest difference
between "ran a tool" and "did the job."
-->

---
class: paper-deck
layout: center
---

# The recipe box <ph-folders class="pi paper-orange" />

<div class="paper-pipe mt-7 gap-4">
  <div class="paper-actor"><div class="e"><ph-folders /></div><div class="l">the <b>recipe box</b></div></div>
  <div class="flex flex-col gap-2 text-left">
    <span class="paper-chip">table 9: <b>nut allergy</b></span>
    <span class="paper-chip">last week's order</span>
    <span class="paper-chip">"the hollandaise burned last time"</span>
  </div>
</div>

<div v-click class="mt-7 text-center paper-dim">
without it: every ticket starts from <b>zero</b> · with it: the kitchen <b>remembers</b> — across steps and visits
</div>

<div v-click class="mt-4 text-center">
that's <b>state / memory</b> — agents barely need it · agentic systems <b>live and die by it</b>
</div>

<!--
Narration: One more thing real kitchens have: the recipe box. Your allergies. Last
week's order. Which sauce burned last time. Without it, every ticket starts from zero —
amnesia. With it, the kitchen remembers — across steps, and across visits. That's
state. Memory. Agents barely need it. Agentic systems live and die by it.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-lightbulb class="pi paper-orange" /> brainstorming the menu <span class="paper-dim">= Gen-AI</span></div>
    <div><ph-wrench class="pi paper-orange" /> kitchen utensil <span class="paper-dim">= tool / API</span></div>
    <div><ph-cooking-pot class="pi paper-orange" /> line cook <span class="paper-dim">= AI agent</span></div>
    <div><ph-strategy class="pi paper-orange" /> executive chef <span class="paper-dim">= agentic AI</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-receipt class="pi paper-orange" /> order ticket <span class="paper-dim">= user intent</span></div>
    <div><ph-arrows-clockwise class="pi paper-orange" /> tasting &amp; re-cooking <span class="paper-dim">= reflection</span></div>
    <div><ph-folders class="pi paper-orange" /> recipe box <span class="paper-dim">= state / memory</span></div>
    <div><ph-list-checks class="pi paper-orange" /> the prep plan <span class="paper-dim">= task decomposition</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-users-three class="pi paper-orange" /> many cooks, one chef <span class="paper-dim">= multi-agent routing</span></div>
      <div><ph-detective class="pi paper-orange" /> health inspector <span class="paper-dim">= evals · next video</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. Brainstorming the menu is Gen-AI,
the utensil is a tool or API, the line cook is an AI agent, the executive chef is
agentic AI. (click) The order ticket is user intent, tasting-and-re-cooking is
reflection, the recipe box is state and memory, and the prep plan is task
decomposition. (click) Two for the road: many cooks under one chef — that's multi-agent
routing… and the health inspector — that's the next video. Bonus first.
-->

---
class: paper-deck
layout: center
---

# Order #4521 — done right

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 590px">
  <div><span class="paper-dim">ticket:</span> "get order #4521" <span class="paper-orange">← same request that broke the brainstormer</span></div>
  <div class="mt-1"><span class="paper-orange font-bold">chef:</span> not a writing job — <span class="font-bold">a database job</span> → route to the db cook</div>
  <div v-click class="mt-3"><span class="paper-dim">cook:</span> db.get_order(4521) → {"id": 4521, "total": "$42.10"} <span class="paper-orange">← real data</span></div>
  <div v-click class="mt-3"><span class="paper-orange font-bold">chef tastes:</span> valid JSON? ✓ · right order id? ✓ → <span class="font-bold">served</span></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">plan → tool → verify → serve · that's the whole difference</span>
</div>

<!--
Narration (BONUS/PAYOFF — ~45s): Because we owe the hook an ending. Same ticket: get
order forty-five-twenty-one. This time the executive chef reads it and routes it —
this isn't a writing job, it's a database job. The cook fires the database tool and
gets the real row back: actual data, not Python poetry. Then the tasting spoon: is the
JSON valid? Is it the order you asked for? Checked — then served. Plan, tool, verify,
serve. THAT's the difference between a chatbot that writes code about your database…
and a system that answers from it.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-lightbulb /></div><div class="l">dreams the menu</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-cooking-pot /></div><div class="l">cooks one dish</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-strategy /></div><div class="l">runs the kitchen</div></div>
  </div>
  <h1 class="mt-8">Same brain — give it <span class="paper-orange">hands</span>, then give it a <span class="paper-orange">kitchen</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which AI mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">next: the <b>health inspector</b> walks in — evals &amp; hallucinations <ph-detective class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So: Gen-AI dreams the menu. An agent cooks one dish with one tool. Agentic
AI runs the kitchen — plans, delegates, tastes, remembers. Drop a comment with the AI
mystery I should explain next — I read every one. And next time: the health inspector
walks in. How do you know the dish is actually safe? Evals, hallucinations, and how AI
teams catch them. See you there.
-->
