---
theme: default
title: "Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents"
info: |
  ## Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents
  Neon Glass deep-dive, ZERO-TO-MASTER edition: assumes no prior DevOps
  knowledge — every term explained at first use. Toolbox-first structure
  (sense / think / act), then trace context, agents & tool calling, prompt
  engineering, the closed-loop architecture, guardrails, a full demo
  (500 cascade from an un-indexed query), the self-learning loop, and
  the future of zero-touch operations. ~25 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 25min
---

<div class="glass-win mx-auto" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">#war-room — prod-incidents</span></div>
  <div class="body">
    <div><span class="t-c">03:12:07</span> <span class="neon-pink">ALERT</span> checkout latency &gt; 8s · error rate <span class="t-n">34%</span></div>
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-violet">DIAGNOSIS</span> deploy <span class="t-s">4f2c1e9</span> added un-indexed query on <span class="t-f">orders</span></div>
    <div v-click><span class="t-c">03:13:02</span> <span class="neon-cyan">ACTION</span> rollback initiated · <span class="t-c">03:14:11</span> <span class="neon-lime">RESOLVED</span> latency 142ms<br><span class="glass-dim">on-call engineer: still asleep</span></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <h1 style="font-size: 2.6rem">Self-Healing <span class="gradient-text">Infrastructure</span></h1>
  <div class="glass-dim mt-1">OpenTelemetry + AI Agents — from zero to master, every term explained</div>
</div>

<!--
Narration (HOOK): Stop waking up at 3 AM to fix broken production. Look at this
timeline. 03:12 — a web shop's checkout slows to eight seconds and a third of
customers see errors. Nineteen seconds later the system has DIAGNOSED its own problem:
a code change from eight minutes earlier added a slow database query. Thirty seconds
after that, it rolls the change back — automatically. By 03:14 everything is healthy.
The engineer on duty slept through the whole thing. In 2026, alerts that just notify
you are a relic. Today we build the system that fixes itself: OpenTelemetry wired into
an AI agent. And we build it from absolute zero — every tool, every term, explained
the moment it appears. By the end, you'll think like the people who run this in
production.
-->

---
class: glass-deck
layout: center
---

# Zero to master — the journey

<div class="mt-7 text-center">
  <span class="glass-chip cyan">1 · why pagers are dying</span>
  <span class="glass-chip cyan">2 · telemetry: the three signals</span>
  <span class="glass-chip cyan">3 · the toolbox (every tool, how it works)</span>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip violet">4 · traces → AI agents → tool calling</span>
  <span class="glass-chip pink">5 · guardrails + a live healed failure</span>
  <span class="glass-chip pink">6 · the system that learns · zero-touch future</span>
</div>

<div v-click class="mt-7 text-center glass-dim">
no prior DevOps knowledge needed — <b>every term is explained the moment it appears</b>
</div>

<!--
Narration: Here's the journey. First, why the traditional way of running systems —
pagers and dashboards — is failing. Second, telemetry: the three kinds of signals a
system emits, in plain language. Third — and before any architecture — the complete
toolbox: every tool we'll use and how each one works. Then we level up: how trace data
reaches an AI agent, how the agent takes actions, the guardrails that keep it from
destroying production, a real failure healed end to end, and finally the system that
LEARNS from every incident. No prior DevOps knowledge needed. Every term gets
explained the moment it appears. Let's start with the problem.
-->

---
class: glass-deck
layout: center
---

# The death of the pager

<div class="glass-flow mt-7">
  <div class="glass-actor"><div class="e"><ph-bell /></div><div class="l"><b>threshold alert</b> · "CPU &gt; 90%!"</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-user /></div><div class="l"><b>on-call human</b> · woken up</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-wrench /></div><div class="l"><b>manual fix</b> · at 3 AM</div></div>
</div>

<div v-click class="mt-6 text-center">
at microservice scale, thresholds lie: <b>50 services × 20 metrics = alert storms</b> — real failures hide in the noise
</div>

<div v-click class="mt-4 text-center">
the shift: <b>passive monitoring → active reasoning</b> — infrastructure as a living organism that notices, thinks, reacts
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-chip cyan">goal: the system finds and fixes its own failures before your phone ever buzzes</span>
</div>

<!--
Narration: First, the old world. Three pieces of jargon, quickly. "Production" is the
live system real users touch. "On-call" means a rotation where one engineer carries a
pager — today, an app — and must respond when something breaks, day or night. And a
"threshold alert" is a tripwire: IF CPU goes above ninety percent, page the human.
That worked when you had one big application. But modern systems are "microservices"
— dozens or hundreds of small services calling each other. Fifty services times twenty
metrics each is a thousand tripwires. They misfire constantly — alert storms, false
pages — while real failures hide in the noise, because complex failures don't cross
one neat threshold. So the industry is shifting from passive monitoring — screens a
human stares at — to active reasoning: treating infrastructure like a living organism
that notices its own symptoms, thinks about the cause, and reacts. The goal of this
whole video: a system that finds and fixes its own failures before your phone ever
buzzes.
-->

---
class: glass-deck
layout: center
---

# Telemetry: the three signals

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Metrics</b> — numbers over time · <span class="glass-dim">CPU 80% · requests per second · latency — cheap to store, easy to graph</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Logs</b> — the diary · <span class="glass-dim">one text line per event: "payment failed for order 1234: timeout"</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Traces</b> — the journey · <span class="glass-dim">ONE request followed across every service it touched, with timing for each step</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
metrics say <b>something</b> is wrong · logs say <b>what</b> happened · traces say <b>where</b>
</div>

<!--
Narration: "Telemetry" is everything a system reports about itself — the word just
means "measuring at a distance." It comes in three signals. One: metrics — numbers
sampled over time. CPU at eighty percent, two hundred requests per second, response
time — which engineers call "latency." Cheap to store, easy to graph. Two: logs — the
diary. Every interesting event gets one text line: "payment failed for order 1234,
timeout." Three — the one that makes everything in this video possible: traces. A
trace follows ONE single request on its whole journey: you click "buy," the request
hits the checkout service, which calls the orders service, which queries the database
— and the trace records every hop with exact timings. Remember the division of labor:
metrics tell you SOMETHING is wrong. Logs tell you WHAT happened. Traces tell you
WHERE. Now — the toolbox.
-->

---
class: glass-deck
layout: center
---

# The toolbox 1/3 — sensing <span class="glass-chip cyan text-sm ml-2">collect &amp; store</span>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge"><ph-broadcast /></span>
    <div class="text-sm text-left"><b>OpenTelemetry (OTel)</b> — <span class="glass-dim">the open standard that instruments your code: a library you add once, and every request gets measured, labeled, and traced automatically</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-funnel /></span>
    <div class="text-sm text-left"><b>OTel Collector</b> — <span class="glass-dim">the post office: one process that receives ALL telemetry, cleans it, batches it, and routes each signal to the right database</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-database /></span>
    <div class="text-sm text-left"><b>Tempo · Mimir · Loki</b> — <span class="glass-dim">three open-source databases, one per signal: Tempo stores traces, Mimir stores metrics, Loki stores logs</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-bell /></span>
    <div class="text-sm text-left"><b>Grafana + Alertmanager</b> — <span class="glass-dim">Grafana is the window (dashboards over all three stores) · Alertmanager is the alarm bell — when a rule fires, it calls a webhook: an HTTP request to any URL you choose. Ours will wake an AI.</span></div>
  </div>
</div>

<!--
Narration: The toolbox, part one: sensing. First, OpenTelemetry — OTel for short. It's
not a company product; it's an open standard plus libraries. You add the OTel library
to your service once — that's called "instrumenting" your code — and from then on,
every request through it gets measured, labeled, and traced automatically. Second, the
OTel Collector: think of it as the post office. Every service mails its telemetry to
the Collector, which cleans it, batches it, and routes each signal to the right
database. Third, the storage: Tempo holds traces, Mimir holds metrics, Loki holds logs
— three open-source databases, one per signal type. And on top: Grafana, the window —
dashboards that can query all three. Plus Alertmanager, the alarm bell. When an alert
rule fires, Alertmanager calls a "webhook" — which is just an HTTP request sent to any
URL you choose. Normally that URL pages a human. In our system, it wakes an AI.
-->

---
class: glass-deck
layout: center
---

# The toolbox 2/3 — thinking <span class="glass-chip violet text-sm ml-2">diagnose &amp; decide</span>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card violet flex items-center gap-4">
    <span class="glass-badge"><ph-brain /></span>
    <div class="text-sm text-left"><b>Claude (the LLM)</b> — <span class="glass-dim">a Large Language Model: an AI trained on text that can read evidence, reason about it, and write conclusions. The "context window" is its working memory — what we put there is what it can think about</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-robot /></span>
    <div class="text-sm text-left"><b>LangGraph (agent framework)</b> — <span class="glass-dim">the harness that runs the loop: send evidence to the LLM → receive its requested action → execute it → feed the result back → repeat until done</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-book-open /></span>
    <div class="text-sm text-left"><b>The playbook store</b> — <span class="glass-dim">past incidents + runbooks (step-by-step fix guides) the agent can search — its long-term memory</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-lightbulb /></span>
    <div class="text-sm text-left"><span class="glass-dim">an LLM alone is <b>a brain in a jar</b> — the framework gives it hands, the playbook store gives it memory</span></div>
  </div>
</div>

<!--
Narration: Part two: thinking. The brain is an LLM — a Large Language Model, like
Claude. It's an AI trained on enormous amounts of text that can read evidence, reason
about it, and write conclusions. One term you'll hear constantly: the "context window"
— that's the model's working memory, the text it can see right now. Whatever evidence
we place in the context window is what it can think about; nothing more. Second:
LangGraph, an agent framework. The LLM by itself just produces text — the framework is
the harness that runs a loop around it: send evidence in, receive the model's
requested action, actually execute that action, feed the result back, repeat until the
job is done. And third: the playbook store — a searchable collection of past incidents
and "runbooks," which are step-by-step fix guides engineers write. That's the agent's
long-term memory. Put bluntly: an LLM alone is a brain in a jar. The framework gives
it hands. The playbook store gives it memory.
-->

---
class: glass-deck
layout: center
---

# The toolbox 3/3 — acting <span class="glass-chip pink text-sm ml-2">change the world, safely</span>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card pink flex items-center gap-4">
    <span class="glass-badge"><ph-stack /></span>
    <div class="text-sm text-left"><b>Kubernetes (K8s)</b> — <span class="glass-dim">the platform that runs your services in containers and keeps the declared number of copies alive · restart, scale, replace — all via its API. The agent's steering wheel</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-git-branch /></span>
    <div class="text-sm text-left"><b>Argo Rollouts</b> — <span class="glass-dim">gradual, reversible deploys: a "canary" sends the new (or rolled-back) version to 25% of traffic first, watches the numbers, then proceeds — or aborts</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-shield-check /></span>
    <div class="text-sm text-left"><b>OPA (Open Policy Agent)</b> — <span class="glass-dim">policy as code: the rule book. Every action the AI proposes is checked against written rules BEFORE it runs</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge"><ph-chat-circle /></span>
    <div class="text-sm text-left"><b>Slack / PagerDuty</b> — <span class="glass-dim">where the agent reports its work and asks humans for permission on risky actions</span></div>
  </div>
</div>

<!--
Narration: Part three: acting. Kubernetes — K8s for short — is the platform that
actually runs your services. Your code ships in "containers" — sealed packages with
everything the app needs — and Kubernetes keeps the number of copies you declared
alive: one dies, it starts another. Crucially, everything Kubernetes does is available
through an API, so software — including our agent — can restart services, scale them
up, or swap versions. It's the agent's steering wheel. On top of it: Argo Rollouts,
which makes changes gradual and reversible. Instead of flipping all traffic to a new
version at once, a "canary" rollout sends it to twenty-five percent first, watches the
numbers, then proceeds — or aborts. Then OPA, the Open Policy Agent — policy as code.
It's the rule book: every action the AI proposes gets checked against written rules
BEFORE it runs. And finally Slack or PagerDuty — where the agent reports its work and,
for risky actions, asks a human for permission. That's the whole toolbox. Now let's
wire it together — starting with the thread that ties every signal to every other:
the trace ID.
-->

---
class: glass-deck
layout: center
---

# The trace ID — one thread through everything

<div class="glass-win mx-auto mt-5" style="max-width: 640px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">W3C trace context — travels in every request's headers</span></div>
  <div class="body">
    <div><span class="t-k">traceparent:</span> <span class="t-c">00</span>-<span class="t-f">4bf92f3577b34da6a3ce929d0e0e4736</span>-<span class="t-s">00f067aa0ba902b7</span>-<span class="t-c">01</span></div>
    <div class="glass-dim" style="font-size:.75rem">&nbsp;&nbsp;version · <span class="neon-cyan">trace-id — the request's tracking number</span> · <span class="neon-lime">parent span</span> · flags</div>
    <div v-click class="mt-2">
      <div>checkout-api <span class="t-c">— 8.9s</span></div>
      <div>&nbsp;&nbsp;⤷ orders-api <span class="t-c">— 8.7s</span></div>
      <div>&nbsp;&nbsp;&nbsp;&nbsp;⤷ <span class="t-k">SELECT</span> orders <span class="neon-pink">— 4.2s ← 98% of the request</span></div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center">
<b>exemplars</b>: the latency graph's data points carry the trace ID of a <b>real request</b> that lived there — the bridge from "graph looks bad" to "here's the exact story"
</div>

<div v-click class="mt-4 text-center glass-dim">
alert → exemplar → trace ID → the full causal story · <b>no grepping, no guessing</b>
</div>

<!--
Narration: Here's the mechanism that makes AI diagnosis possible. Every request gets a
"traceparent" header — a header is metadata that rides along with a request — and
inside it, the trace ID: a unique tracking number, exactly like a parcel's. OTel
passes it along automatically every time one service calls another. Every "span" —
that's one timed step of the journey, one box in this tree — carries it, and every log
line written while handling that request carries it too. One number ties everything
together. Look at the tree: checkout took 8.9 seconds, it spent 8.7 waiting on orders,
and orders spent 4.2 seconds on a single database SELECT. Ninety-eight percent of the
request, one span. Now the clever link: "exemplars." Alerts fire on metrics — say,
p99 latency, which means the time the slowest one percent of requests take. But a
metric is an average-like summary; you can't debug a summary. Exemplars fix that: the
data points behind the graph carry the trace ID of a REAL request that lived in that
bucket. So the chain is: alert fires, alert carries an exemplar, exemplar carries a
trace ID, trace ID unlocks the full causal story. No grepping. No guessing.
-->

---
class: glass-deck
layout: center
---

# The incident bundle — what the AI actually receives

<div class="glass-win mx-auto mt-5" style="max-width: 600px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">payload → agent (assembled by the webhook handler)</span></div>
  <div class="body" style="font-size:.8rem">
    <div>{ <span class="t-f">"alert"</span>: <span class="t-s">"CheckoutLatencySLOBurn"</span>, <span class="t-f">"service"</span>: <span class="t-s">"checkout"</span>,</div>
    <div>&nbsp;&nbsp;<span class="t-f">"exemplar_trace_id"</span>: <span class="t-s">"4bf92f35…"</span>, <span class="t-f">"burn_rate"</span>: <span class="t-n">14.2</span> }</div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-chip cyan">full trace (Tempo)</span>
  <span class="glass-chip cyan">logs WHERE trace_id = … (Loki)</span>
  <span class="glass-chip violet">last 3 deploys</span>
  <span class="glass-chip violet">neighboring services</span>
  <span class="glass-chip pink">the service's runbook</span>
</div>

<div v-click class="mt-6 text-center">
what a senior engineer gathers in <b>20 minutes of tab-switching</b> — assembled in <span class="neon-cyan">~400ms</span>, before the model is even invoked
</div>

<!--
Narration: When the alert fires, we don't just forward it to the AI — we assemble an
incident bundle, the evidence folder that goes into the model's context window. The
alert name and how fast the "error budget" is burning — an error budget is the amount
of failure your reliability target allows; burning it fast means users are hurting NOW.
Then, fetched in parallel: the full trace from Tempo, using the exemplar's trace ID.
Every log line from Loki where trace_id matches — searchable like that only because
OTel stamps the ID onto every line. The last three deploys — because "what changed?"
is the first question any engineer asks. The neighboring services, so the agent knows
the blast radius. And the service's runbook. This bundle is what a senior engineer
gathers in twenty minutes of tab-switching, assembled in four hundred milliseconds —
before the model is even invoked. One rule from production experience: garbage context
in, garbage diagnosis out. This bundle is half the system's quality.
-->

---
class: glass-deck
layout: center
---

# What exactly is an "AI agent"?

<div class="glass-flow mt-7">
  <div class="glass-actor violet"><div class="e"><ph-brain /></div><div class="l"><b>LLM alone</b> · reads &amp; writes text</div></div>
  <div v-click class="neon-line violet"><span class="pulse"></span></div>
  <div v-click class="glass-actor cyan"><div class="e"><ph-robot /></div><div class="l"><b>agent</b> = LLM + tools + a loop</div></div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip">observe</span>
  <span class="neon-cyan mx-1">→</span>
  <span class="glass-chip">think</span>
  <span class="neon-cyan mx-1">→</span>
  <span class="glass-chip">act</span>
  <span class="neon-cyan mx-1">→</span>
  <span class="glass-chip cyan">observe again</span>
</div>

<div v-click class="mt-6 text-center">
the difference between a chatbot and an agent is <b>the loop</b>
</div>

<!--
Narration: Quick but crucial: what exactly is an "AI agent"? An LLM alone reads text
and writes text. Brilliant, but it can't DO anything — it can describe a rollback, not
perform one. An agent is what you get when you give an LLM three things: tools — real
actions it's allowed to request; a loop — observe, think, act, then observe AGAIN to
see what its action changed; and a goal. That second observe is everything: the agent
sees the consequences of its own actions and adjusts. A chatbot answers you once. An
agent keeps working the problem until it's resolved — or until a guardrail tells it to
stop. The difference between a chatbot and an agent is the loop.
-->

---
class: glass-deck
layout: center
---

# Tool calling — how the AI actually acts

<div class="glass-win mx-auto mt-5" style="max-width: 600px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">tool schema — what the model is allowed to want</span></div>
  <div class="body" style="font-size:.8rem">
    <div>{ <span class="t-f">"name"</span>: <span class="t-s">"rollback_deployment"</span>,</div>
    <div>&nbsp;&nbsp;<span class="t-f">"description"</span>: <span class="t-s">"Roll a service back to a previous version via Argo"</span>,</div>
    <div>&nbsp;&nbsp;<span class="t-f">"input_schema"</span>: { <span class="t-f">"service"</span>: <span class="t-k">enum</span>, <span class="t-f">"to_revision"</span>: <span class="t-k">string</span> } }</div>
  </div>
</div>

<div v-click class="glass-win mx-auto mt-4" style="max-width: 600px">
  <div class="body" style="font-size:.8rem">
    <div><span class="neon-violet">→ tool_use</span> rollback_deployment { service: <span class="t-s">"checkout-orders"</span>, to_revision: <span class="t-s">"4f2c1e8"</span> }</div>
    <div><span class="neon-cyan">← tool_result</span> { status: <span class="t-s">"progressing"</span>, strategy: <span class="t-s">"canary 25%"</span> }</div>
  </div>
</div>

<div v-click class="mt-5 text-center">
the model emits a <b>typed request</b> — your runtime validates it, runs the guardrails, executes, and returns the result
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip pink">the model NEVER touches a shell — it expresses wants · the runtime decides and executes</span>
</div>

<!--
Narration: So how does "the AI takes an action" physically work? The mechanism is
called tool calling. You hand the model a list of tool schemas — a schema is a strict,
typed description: the tool's name, what it does in one sentence, and exactly what
inputs it accepts. Here: rollback_deployment, and notice the service field is an
"enum" — a fixed list of allowed values, not free text. The model cannot even EXPRESS
a service outside that list. When the model wants to act, it doesn't run anything — it
emits a tool_use block: "I want rollback_deployment with these arguments." Your
runtime — LangGraph, or a hundred lines of your own code — validates the request
against the schema, runs the guardrail checks we'll cover shortly, performs the real
Argo call, and returns a tool_result. The model reads the result and continues
reasoning: investigate more, act again, or conclude. Burn this in: the model never
touches a command line. It expresses WANTS. The runtime decides and executes. That
separation is the entire security model.
-->

---
class: glass-deck
layout: center
---

# Prompt engineering for DevOps

<div class="glass-win mx-auto mt-5" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">system prompt — the agent's employee handbook</span></div>
  <div class="body" style="font-size:.8rem">
    <div><span class="t-c"># role</span></div>
    <div>You are a diagnostic SRE agent. Evidence first, action second.</div>
    <div v-click class="mt-2"><span class="t-c"># architecture &amp; constraints</span><br>Services, owners, dependencies. You may: rollback, scale, flip flags.<br>You may NOT: touch data, secrets, or IAM. Prefer reversible actions.</div>
    <div v-click class="mt-2"><span class="t-c"># output contract</span><br>diagnosis { cause, confidence, evidence: [trace_ids] }<br>plan { actions[], each tagged with risk_class }</div>
  </div>
</div>

<div v-click class="mt-5 text-center">
the prompt teaches <b>judgment</b> · the hard guardrails enforce <b>limits</b> — you need both, never just the prompt
</div>

<!--
Narration: Before the agent runs, it gets a system prompt — standing instructions that
sit at the top of its context window for every incident. Think of it as the employee
handbook, and it has three sections. The role: "you are a diagnostic SRE agent —
evidence first, action second," which sets the personality away from guessing and
toward investigation. The architecture and constraints: a map of the services and
their owners, plus the rules of engagement — you may roll back, scale, and flip
feature flags; you may NOT touch data, secrets, or identity systems; always prefer the
reversible action. And the output contract: answers must arrive as a structured
diagnosis — cause, confidence score, and the trace IDs used as evidence — plus a plan
where every action is tagged with a risk class. That structure is what lets the rest
of the system process the agent's output automatically. One warning, and it's
important: the prompt teaches JUDGMENT, but it does not enforce LIMITS. A prompt can
be argued with; we need walls that can't be. That's the guardrails chapter, right
after we assemble the full machine.
-->

---
class: glass-deck
layout: center
---

# The closed-loop control plane — assembled

<div class="glass-flow mt-7">
  <div class="glass-actor"><div class="e"><ph-cube /></div><div class="l"><b>services</b> · OTel SDK</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-funnel /></div><div class="l"><b>Collector</b> · routes</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-database /></div><div class="l"><b>Tempo · Mimir · Loki</b></div></div>
</div>

<div v-click class="glass-flow mt-5">
  <div class="glass-actor"><div class="e"><ph-bell /></div><div class="l"><b>Alertmanager</b> · webhook</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-robot /></div><div class="l"><b>AI agent</b> · diagnoses</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-terminal-window /></div><div class="l"><b>tool runtime</b> · guarded</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-stack /></div><div class="l"><b>K8s · Argo · flags</b></div></div>
</div>

<div v-click class="mt-6 text-center">
the loop closes through telemetry — <b>every action is verified by the same signals that triggered it</b>
</div>

<div v-click class="mt-4 text-center glass-dim">
you now know every box on this diagram — <b>that's the whole machine</b>
</div>

<!--
Narration: Now assemble everything you've learned into one machine. Top row — the
sensory system: services instrumented with the OTel SDK, exporting through the
Collector into Tempo, Mimir, and Loki. Bottom row — the reflex arc: Alertmanager
fires its webhook and wakes the agent. The agent receives the incident bundle,
investigates with read-only tools, forms its structured diagnosis, and proposes a
plan. Those actions flow through the guarded tool runtime — never directly — into
Kubernetes, Argo Rollouts, or feature flags. And the detail that makes this a control
system rather than a fancy script: the loop CLOSES through telemetry. After every
action, the agent watches the same metrics, logs, and traces that raised the alarm —
to verify the fix actually fixed. Pause on this slide if you need to. You now know
every box on this diagram. That's the whole machine — what's left is making it safe.
-->

---
class: glass-deck
layout: center
---

# Tools are runbooks, not shells

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Idempotent</b> — <span class="glass-dim">calling it twice is safe (agents retry!) · <b>Scoped</b> — one verb, one resource, typed params: `restart_pods(service)` — never `kubectl(args)`</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Dry-run first</b> — <span class="glass-dim">every mutating tool has a plan mode returning the diff it WOULD apply · <b>Observable</b> — every call emits its own OTel span: the healer appears in its own traces</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip pink">if a tool can't be explained in one sentence, the agent shouldn't hold it</span>
</div>

<!--
Narration: Design rules for the tools themselves — four, paired up. Idempotent: a
fancy word with a simple meaning — calling it twice has the same effect as calling it
once. Agents retry when things time out; a retry must be free, not catastrophic. And
scoped: one verb, one resource type, typed parameters. restart_pods of a named service
— yes. A generic kubectl tool accepting any command string — never; that's just a
shell with extra steps. Then: dry-run first — every tool that changes anything has a
plan mode that returns the "diff," the exact change it WOULD make, without making it.
That diff becomes the thing a human approves. And observable — every tool call emits
its own OTel span, so the healer shows up in its own traces and you can debug the
debugger. The smell test: if you can't explain a tool in one sentence, the agent
shouldn't hold it.
-->

---
class: glass-deck
layout: center
---

# Guardrails — the part that keeps your job

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Blast-radius RBAC</b> — <span class="glass-dim">the agent's account can rollback, scale, flip flags · it CANNOT drop tables, delete storage, touch credentials — enforced by permissions, not by the prompt</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Approval tiers (human-in-the-loop)</b> — <span class="glass-dim">low risk: auto · medium: executes unless a human vetoes within 5 min (Slack) · high: a human must approve the dry-run diff first</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Circuit breakers</b> — <span class="glass-dim">max N actions per service per window · auto-halt + page if things get WORSE after an action</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">4</span>
    <div class="text-sm text-left"><b>Semantic validation (OPA)</b> — <span class="glass-dim">does the plan MATCH the diagnosis? "DB regression" diagnosis + "change permissions" plan = block + page</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center">
autonomy is <b>earned per action class</b> — never granted globally
</div>

<!--
Narration: Now the chapter that decides whether this system is an asset or a horror
story. Four guardrail layers. Layer one: blast-radius RBAC. RBAC means role-based
access control — permissions attached to an account. The agent's account can roll
back, scale, and flip feature flags. It physically CANNOT drop database tables, delete
storage volumes, or touch credentials — because its permissions don't include those
verbs. Note the philosophy: this is enforced by the platform, not by the prompt.
Prompts are suggestions. Permissions are physics. Layer two: approval tiers — the
human-in-the-loop layer, meaning a person stays part of the decision. Low-risk,
reversible actions run automatically. Medium-risk actions post to Slack and execute
unless a human vetoes within five minutes. High-risk actions wait for a human to
approve the dry-run diff BEFORE anything happens. Layer three: circuit breakers — same
idea as the electrical panel in your house. A hard cap on actions per service per time
window, and an automatic halt-plus-page if the numbers get WORSE after an action. The
agent must never win an argument with reality. Layer four: semantic validation. An OPA
policy asks: does the plan MATCH the diagnosis? If the agent diagnosed a database
regression but proposes changing permissions — block it, page a human, log everything.
And over all four, the principle: autonomy is earned per action class, never granted
globally.
-->

---
class: glass-deck
layout: center
---

# Assume the healer fails too

<div class="mt-6 text-center" style="font-size: 1.25rem">
"an agent in a retry loop is an <span class="neon-pink">outage generator</span>"
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="glass-card pink" style="max-width: 560px">
    <div class="text-sm text-left">
      <b>Flapping detection</b> — <span class="glass-dim">same action on the same target twice in 30 min → freeze that service's automation + page a human</span><br>
      <b>Full audit trail</b> — <span class="glass-dim">every action records: the trace ID that triggered it, the diagnosis, the dry-run diff, who approved (human or policy), the outcome</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center">
the kill switch is a <b>feature flag checked before every tool call</b> — off in seconds, no deploy needed
</div>

<!--
Narration: One more safety idea — the one that bites teams in practice: assume the
healer itself fails. Picture an agent that rolls a service back, watches the metric
stay red because the real cause was elsewhere, and rolls back again, and again. That's
not self-healing — that's an outage generator with conviction. Two defenses. Flapping
detection: the same action on the same target twice in thirty minutes freezes
automation for that service and pages a human. And a full audit trail: every action
records the trace ID that triggered it, the diagnosis, the dry-run diff, who approved
it — human or policy — and the outcome. Auditors will ask; you'll be glad it's there.
And the kill switch: a feature flag — a remote on/off setting — checked before every
single tool call. When you need the agent off, you need it off in seconds, not after
a deploy.
-->

---
class: glass-deck
layout: center
---

# Prove it: the 500 cascade

<div class="mt-5 text-center">
  <span class="glass-chip violet">deploy 4f2c1e9 · "find orders by email"</span>
  <span class="glass-chip pink">p99: 142ms → 9.4s</span>
  <span class="glass-chip pink">HTTP 500: 34%</span>
</div>

<div v-click class="glass-flow mt-6">
  <div class="glass-actor"><div class="e"><ph-globe /></div><div class="l"><b>checkout</b> · 500s upstream</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-cube /></div><div class="l"><b>orders-api</b> · timeouts</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-database /></div><div class="l"><b>Postgres</b> · pool 100/100</div></div>
</div>

<div v-click class="glass-win mx-auto mt-5" style="max-width: 600px">
  <div class="body" style="font-size:.8rem">
    <div><span class="t-k">SELECT</span> * <span class="t-k">FROM</span> orders <span class="t-k">WHERE</span> customer_email = <span class="t-n">$1</span></div>
    <div><span class="neon-pink">Seq Scan on orders</span> <span class="t-c">(rows=48,000,000) — no index</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center glass-dim">
the query was fine in staging — <b>staging has 10k rows, production has 48 million</b>
</div>

<!--
Narration: Time to prove it works. The scenario — and some quick vocabulary as we go.
A deploy ships a "find orders by email" feature. Twenty minutes later, p99 latency —
the time the slowest one percent of requests take — jumps from 142 milliseconds to 9.4
seconds, and a third of requests return HTTP 500, the status code for "the server
broke." The cascade: the new database query has no "index." An index is the database's
phone book — without it, the database reads every single row to find a match. That's
called a sequential scan, and here it scans forty-eight MILLION rows, taking four-plus
seconds per call. Each call holds a connection from the "connection pool" — a fixed
set of phone lines to the database, here one hundred. Slow queries hog all hundred
lines, new requests queue and time out, and checkout — upstream — turns those timeouts
into 500s for users. Note what makes this nasty: nothing crashed; every service
reports "healthy." And the query was fine in staging — the test environment — because
staging has ten thousand rows. Production has forty-eight million. The symptom is
three services away from the cause. This is the failure that eats human hours.
-->

---
class: glass-deck
layout: center
---

# The loop, end to end

<div class="glass-win mx-auto mt-4" style="max-width: 660px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">agent transcript — #incidents</span></div>
  <div class="body" style="font-size:.78rem">
    <div><span class="t-c">03:12:07</span> <span class="neon-pink">alert</span> CheckoutLatencySLOBurn · exemplar <span class="t-s">4bf92f35…</span></div>
    <div v-click><span class="t-c">03:12:09</span> <span class="neon-violet">tool</span> get_trace(4bf92f35…) → span orders-db <span class="t-k">SELECT</span> <span class="t-n">4.2s</span> <span class="t-c">(98% of request)</span></div>
    <div v-click><span class="t-c">03:12:14</span> <span class="neon-violet">tool</span> run_explain(query) → <span class="neon-pink">Seq Scan, 48M rows</span> · <span class="neon-violet">tool</span> list_deploys → <span class="t-s">4f2c1e9</span>, 8 min ago</div>
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-cyan">diagnosis</span> regression in 4f2c1e9: un-indexed query → pool exhaustion <span class="t-c">(confidence 0.94)</span></div>
    <div v-click><span class="t-c">03:12:33</span> <span class="neon-lime">plan</span> [auto] rollback_deployment(checkout-orders → 4f2c1e8) · [human-approval] open_pr(<span class="t-k">CREATE INDEX CONCURRENTLY</span> ix_orders_email)</div>
    <div v-click><span class="t-c">03:14:11</span> <span class="neon-lime">verify</span> p99 142ms · 500s 0.2% · breaker reset · RCA posted with trace links</div>
  </div>
</div>

<!--
Narration: Watch the whole loop in one transcript. 03:12:07 — the alert arrives
carrying its exemplar trace ID. Two seconds later the agent pulls the full trace: one
span owns ninety-eight percent of the request — a four-second SELECT. It runs the
EXPLAIN tool — EXPLAIN asks the database to describe HOW it executes a query, it's
read-only, so policy auto-approves — and gets the smoking gun: sequential scan,
forty-eight million rows. It lists recent deploys: 4f2c1e9, eight minutes ago, touched
exactly this query path. 03:12:31 — diagnosis, confidence 0.94: regression, un-indexed
query, pool exhaustion. Now watch the guardrails work in real time. The plan has two
actions in two risk classes. The rollback is reversible and low-risk: policy
auto-approves, and Argo walks it out as a canary — twenty-five percent of traffic
first. The REAL fix — building the missing index on a forty-eight-million-row table —
is high-risk, so it becomes a pull request: a proposed code change a human reviews in
the morning. 03:14:11 — verification: the same metric that fired now reads healthy.
P99 back to 142 milliseconds, errors at zero point two percent, circuit breaker
resets, and the RCA — the root-cause analysis, the incident's written story — is
already posted with trace links. Two minutes, four seconds. The human's only remaining
job: review an index PR over coffee.
-->

---
class: glass-deck
layout: center
---

# The loop that learns

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Every incident is stored</b> — <span class="glass-dim">diagnosis, evidence traces, the fix, the outcome — a growing case library</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Similar-incident retrieval</b> — <span class="glass-dim">next alert, the agent searches past cases by MEANING (embeddings) — "I've seen this shape before: pool exhaustion after deploy" → faster, more confident</span></div>
  </div>
  <div v-click class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>The playbook updates itself</b> — <span class="glass-dim">index PR merged + a new CI rule proposed: "new queries must show their EXPLAIN plan before merge" — the same bug can't ship twice</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
healing fixes <b>tonight</b> · learning prevents <b>next month</b>
</div>

<!--
Narration: Here's where it goes from impressive to compounding: the loop that learns.
Step one: every incident is stored — the diagnosis, the evidence traces, what was
done, and whether it worked. A growing case library. Step two: similar-incident
retrieval. On the next alert, the agent searches that library by MEANING, not by
keywords — the technique is called embeddings, where texts with similar meaning land
near each other so "pool exhaustion after deploy" matches a past case even if the
words differ. The agent walks in saying "I've seen this shape before," diagnoses
faster, and its confidence scores actually mean something. Step three — my favorite:
the playbook updates itself. The index PR gets merged, and the agent proposes a new
automated check for the build pipeline: "new database queries must show their EXPLAIN
plan before merge." Think about what that means: the same class of bug cannot ship
twice. Healing fixes tonight. Learning prevents next month.
-->

---
class: glass-deck
layout: center
---

# Zero-touch is earned — and what happens to SREs

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>The trust ladder</b> — <span class="glass-dim">read-only (agent diagnoses, humans act) → suggest (dry-run diffs in Slack) → gated (one-click approve) → autonomous, per action class with a proven record</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>The SRE role shifts</b> — <span class="glass-dim">from executing fixes at 3 AM → designing tools, policies, and guardrails — governing a fleet of agents instead of a pager</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Governance is the new uptime</b> — <span class="glass-dim">an agent with write-access to production is a privileged identity: scoped credentials, audited actions, reviewed policies — security work, not an afterthought</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
promotion up the ladder is a <b>data decision</b> — agreement rate, regression rate — never a vibe
</div>

<!--
Narration: Last chapter: how to roll this out, and what it means for the humans. You
don't deploy autonomy on day one — trust is a ladder. Stage one: read-only; the agent
diagnoses and posts its analysis, humans still do everything, and you measure one
number — how often was it right? Stage two: suggest; proposed actions with dry-run
diffs in Slack, still zero execution rights. Stage three: gated; one click to approve.
Stage four: autonomous — per action class, only where the track record at stage three
earned it. Rollbacks might get there in a month. Anything touching data — maybe never,
and that's a valid end state. Now, does this kill the SRE job? It transforms it. The
engineer stops being the 3 AM executor and becomes the designer: building the tools,
writing the policies, setting the guardrails — governing a fleet of agents instead of
carrying a pager. And take governance seriously: an agent with write-access to
production is a privileged identity, the same category as an admin account. Scoped
credentials, audited actions, reviewed policies — that's security work, not an
afterthought. Promotion up the ladder is a data decision — agreement rate, regression
rate — never a vibe.
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <div class="glass-flow">
    <div class="glass-actor"><div class="e"><ph-broadcast /></div><div class="l">telemetry</div></div>
    <div class="neon-line"><span class="pulse"></span></div>
    <div class="glass-actor violet"><div class="e"><ph-brain /></div><div class="l">diagnosis</div></div>
    <div class="neon-line violet"><span class="pulse"></span></div>
    <div class="glass-actor pink"><div class="e"><ph-wrench /></div><div class="l">guarded action</div></div>
    <div class="neon-line"><span class="pulse"></span></div>
    <div class="glass-actor cyan"><div class="e"><ph-shield-check /></div><div class="l">verify + learn</div></div>
  </div>
  <h1 class="mt-8">Detection was never the hard part. <span class="gradient-text">Closing the loop is.</span></h1>
  <div class="glass-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="glass-chip cyan"><ph-chat-circle class="pi" /> which failure would YOU trust an agent to fix first? — comments</span>
    <div class="glass-dim text-sm mt-3">tool schemas + OPA policies + the demo setup → repo in the description</div>
  </div>
</div>

<!--
Narration: So that's the complete system — and you built the understanding from zero.
Telemetry in: metrics, logs, traces, tied together by trace IDs. Diagnosis: an agent
with the evidence bundle in its context window. Guarded action: typed tools, RBAC
walls, approval tiers, circuit breakers. Then verification through the same signals
that raised the alarm — and a memory that turns every incident into prevention.
Detection was never the hard part. Closing the loop is. Tell me in the comments: which
failure would YOU trust an agent to fix first — rollbacks, scaling, cache flushes? I
read every one, and the best answers shape the follow-up. Tool schemas, OPA policies,
and the full demo setup are in the repo in the description. Now go build a system that
lets you sleep. See you in the next one.
-->
