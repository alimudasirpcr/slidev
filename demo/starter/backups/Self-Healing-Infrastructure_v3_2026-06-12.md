---
theme: default
title: "Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents"
info: |
  ## Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents
  Neon Glass deep-dive, zero-to-master, v3 (post-review): visceral 3 AM
  hook with split thesis, single compressed toolbox slide (sense/think/act
  causal chains), 3 POE pause questions (after bundle / after tool calling
  / after demo), healer-fails moved AFTER the demo, 4-beat animated
  architecture with policy fork + reverse verification line, prompt
  output-contract cut, governance frames cut + credibility line added.
  21 slides / 79 frames, ~21 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 21min
---

<div class="glass-win mx-auto" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">#war-room — prod-incidents</span></div>
  <div class="body">
    <div><span class="t-c">03:12:07</span> <span class="neon-pink">ALERT</span> checkout latency &gt; 8s · error rate <span class="t-n">34%</span></div>
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-violet">DIAGNOSIS</span> deploy <span class="t-s">4f2c1e9</span> added un-indexed query on <span class="t-f">orders</span></div>
    <div v-click><span class="t-c">03:13:02</span> <span class="neon-cyan">ACTION</span> rollback initiated · <span class="t-c">03:14:11</span> <span class="neon-lime">RESOLVED</span> latency 142ms</div>
    <div v-click><span class="neon-lime neon-pulse">on-call engineer: still asleep</span></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <h1 style="font-size: 2.6rem">Self-Healing <span class="gradient-text">Infrastructure</span></h1>
</div>

<div v-click class="text-center">
  <div class="glass-dim mt-1">OpenTelemetry + AI Agents — from zero to master, every term explained</div>
</div>

<!--
Narration (HOOK): It's 3 AM. Your phone is vibrating. Checkout is down, customers
can't pay, and you're half asleep, staring at twenty dashboards, hunting for one
broken query. Now watch a different 3 AM. 03:12 — checkout slows to eight seconds, a
third of customers see errors. Nineteen seconds later, the system has DIAGNOSED its
own problem: a code change from eight minutes earlier added a slow database query.
Thirty seconds after that, it rolls the change back — automatically. By 03:14,
everything is healthy. And the engineer on duty? Still asleep. In 2026, alerts that
just notify you are a relic. Today we build the system that fixes itself. (beat)
OpenTelemetry wired into an AI agent — from absolute zero, every term explained the
moment it appears. By the end, you'll think like the people who run this in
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
  <span class="glass-chip cyan">3 · the toolbox</span>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip violet">4 · traces → AI agents → tool calling</span>
  <span class="glass-chip pink">5 · a live failure, healed on screen</span>
  <span class="glass-chip pink">6 · guardrails · the system that learns</span>
</div>

<div v-click class="mt-7 text-center glass-dim">
no prior DevOps knowledge needed — <b>every term is explained the moment it appears</b>
</div>

<!--
Narration: Here's the journey. First, why the traditional way — pagers and dashboards
— is failing. Second, telemetry: the three kinds of signals a system emits, in plain
language. Third, the toolbox: every tool we'll use and how each one works. Then we
level up: how trace data reaches an AI agent, how the agent takes actions, a real
failure healed end to end on screen, the guardrails that keep it from destroying
production, and the system that LEARNS from every incident. No prior DevOps knowledge
needed — every term gets explained the moment it appears. And you won't just watch:
three times in this video, I'll hand the problem to YOU first. Let's start with the
problem.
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
Narration: First, the old world — and three pieces of jargon, quickly. "Production" is
the live system real users touch. "On-call" is a rotation where one engineer carries a
pager and must respond when something breaks — day or night. And a "threshold alert"
is a tripwire: IF CPU goes above ninety percent, page the human. That worked for one
big application. But modern systems are "microservices" — dozens or hundreds of small
services calling each other. Fifty services times twenty metrics is a thousand
tripwires. They misfire constantly — alert storms, false pages — while real failures
hide in the noise, because complex failures don't cross one neat threshold. So the
industry is shifting from passive monitoring — screens a human stares at — to active
reasoning: treating infrastructure like a living organism that notices its own
symptoms, thinks about the cause, and reacts. The goal of this whole video: a system
that finds and fixes its own failures before your phone ever buzzes.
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
Narration: "Telemetry" is everything a system reports about itself — the word
literally means "measuring at a distance." It comes as three signals. One: metrics —
numbers sampled over time. CPU at eighty percent, two hundred requests per second,
response time — which engineers call "latency." Cheap to store, easy to graph. Two:
logs — the diary. Every interesting event gets one text line: "payment failed for
order 1234, timeout." Three — the signal that makes this whole video possible: traces.
A trace follows ONE request on its entire journey: you click "buy", checkout calls
orders, orders queries the database — every hop recorded, with exact timings. The
division of labor: metrics tell you SOMETHING is wrong. Logs tell you WHAT happened.
Traces tell you WHERE. Now — the toolbox, in one slide.
-->

---
class: glass-deck
layout: center
---

# The toolbox — sense · think · act

<div class="mt-6 max-w-3xl mx-auto flex flex-col gap-3">
  <div class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge"><ph-broadcast /></span>
    <div class="text-sm text-left"><b class="neon-cyan">SENSE</b> — <span class="glass-dim"><b>OTel SDK</b> (instrument once, everything measured) → <b>Collector</b> (the post office, routes signals) → <b>Tempo · Mimir · Loki</b> (traces · metrics · logs) → <b>Grafana</b> (the window) + <b>Alertmanager</b> (the alarm bell — fires a webhook)</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge"><ph-brain /></span>
    <div class="text-sm text-left"><b class="neon-violet">THINK</b> — <span class="glass-dim"><b>Claude</b> (the LLM — reads evidence in its context window, reasons, concludes) → <b>LangGraph</b> (runs the loop: evidence in, action out, result back) → <b>playbook store</b> (past incidents + runbooks — long-term memory)</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge"><ph-stack /></span>
    <div class="text-sm text-left"><b class="neon-pink">ACT</b> — <span class="glass-dim"><b>Kubernetes</b> (runs the containers — the steering wheel) → <b>Argo Rollouts</b> (canary: 25% first, reversible) → <b>OPA</b> (the rule book, checked BEFORE every action) → <b>Slack</b> (where it asks humans)</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center">
an LLM alone is <b>a brain in a jar</b> — the toolbox gives it senses, hands, and memory
</div>

<!--
Narration: The whole toolbox, one slide, three lanes. The SENSE lane: we need to
collect the signals — that's OpenTelemetry: add its library to a service once —
"instrumenting" it — and every request gets measured and traced automatically. Those
signals need a place to go: the Collector, the post office, routes them. They need a
place to live: Tempo for traces, Mimir for metrics, Loki for logs. And they need to
raise their hand: Grafana is the window you look through, and Alertmanager is the
alarm bell — when a rule fires, it calls a webhook, which is just an HTTP request to a
URL you choose. Ours wakes an AI. The THINK lane: Claude, the Large Language Model —
it reads evidence placed in its "context window," its working memory, and reasons to a
conclusion. LangGraph runs the loop around it: evidence in, requested action out,
result fed back, repeat. And the playbook store holds past incidents and "runbooks" —
step-by-step fix guides — the agent's long-term memory. The ACT lane: Kubernetes runs
your services in containers and exposes everything through an API — the agent's
steering wheel. Argo Rollouts makes every change gradual and reversible — a "canary"
sends it to twenty-five percent of traffic first. OPA is the rule book checked before
every action. And Slack is where the agent reports and asks permission. Hold the
shape, not the names: an LLM alone is a brain in a jar — the toolbox gives it senses,
hands, and memory.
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
<b>exemplars</b>: the latency graph's data points carry the trace ID of a <b>real request</b> — the bridge from "graph looks bad" to "here's the exact story"
</div>

<div v-click class="mt-4 text-center glass-dim">
alert → exemplar → trace ID → the full causal story · <b>no grepping, no guessing</b>
</div>

<!--
Narration: Now the thread that ties every signal to every other. Every request carries
a "traceparent" header — a header is metadata riding along with a request — and inside
it, the trace ID: a unique tracking number, exactly like a parcel's. OTel passes it
along automatically every time one service calls another. Every "span" — one timed
step of the journey — carries it, and so does every log line written while handling
that request. Look at the tree: checkout took 8.9 seconds. It spent 8.7 waiting on
orders. And orders spent 4.2 seconds on a single database SELECT. Ninety-eight percent
of the request — one span. Now the clever link: exemplars. Alerts fire on metrics —
say p99 latency, the time the slowest one percent of requests take. But a metric is a
summary, and you can't debug a summary. Exemplars fix that: the data points behind the
graph carry the trace ID of a REAL request that lived there. So the chain is: alert
fires, alert carries an exemplar, exemplar carries a trace ID, trace ID unlocks the
full causal story. No grepping. No guessing.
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
Narration: When the alert fires, we don't just forward it — we assemble an incident
bundle: the evidence folder that goes into the model's context window. The alert name,
and how fast the "error budget" is burning — how much failure your SLA allows; burning
fast means users are hurting now. Then, fetched in parallel: the full trace from Tempo
via the exemplar's trace ID. Every Loki log line where trace_id matches. The last
three deploys — "what changed?" is always the first question. The neighboring
services, for blast radius. And the service's runbook. That's what a senior engineer
gathers in twenty minutes of tab-switching — assembled in four hundred milliseconds,
before the model is even invoked. Rule from production: garbage context in, garbage
diagnosis out. This bundle is half the system's quality.
-->

---
class: glass-deck
layout: center
---

# Your turn: YOU are the agent

<div class="mt-7 flex justify-center">
  <div class="glass-card violet" style="max-width: 560px">
    <div class="text-sm text-left">the bundle just landed in your context window:</div>
    <div class="mt-3 text-center">
      <span class="glass-chip pink">alert: checkout latency SLO burn</span>
      <span class="glass-chip cyan">trace: ONE span = 98% of the time</span>
      <span class="glass-chip violet">deploys: one — 8 minutes ago</span>
    </div>
    <div class="mt-4 text-center"><b>what's your diagnosis — and your FIRST action?</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip cyan">lock it in — you'll see what the agent decided in the demo · drop your answer in the comments</span>
</div>

<!--
Narration (PAUSE POINT 1): Before we give the agent its hands — your turn. YOU are the
agent. The bundle just landed in your context window: a latency alert on checkout. A
trace where ONE span owns ninety-eight percent of the time. And exactly one deploy,
eight minutes ago. What's your diagnosis — and what's the FIRST action you'd take?
Pause for ten seconds and actually decide. Lock it in — because later in this video
you'll see what the agent decided, and you can check yourself against it. Drop your
answer in the comments too: I want to see how many of you beat the machine.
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
and writes text. Brilliant — but it can't DO anything. It can describe a rollback; it
can't perform one. Give it tools — real actions it's allowed to request… and you get
an agent: an LLM, plus tools, plus a loop. The loop is: observe, think, act — then
observe AGAIN to see what your action changed. That second observe is everything: the
agent sees the consequences of its own actions and adjusts. A chatbot answers you
once. An agent keeps working the problem until it's resolved — or a guardrail stops
it. The difference between a chatbot and an agent is the loop.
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
Narration: So how does "the AI takes an action" physically work? Tool calling. You
hand the model tool schemas — a schema is a strict, typed description: name,
one-sentence purpose, and exactly what inputs are accepted. Notice the service field
is an "enum" — a fixed list of allowed values. The model can't even EXPRESS a service
outside that list. When the model wants to act, it doesn't run anything. It emits a
tool_use block — "I want rollback_deployment with these arguments." The runtime
validates it against the schema, runs the guardrails, performs the real Argo call, and
returns a tool_result. The model reads it and continues: investigate more, act again,
or conclude. Burn this in: the model never touches a command line. It expresses WANTS.
The runtime decides and executes. That separation is the entire security model.
-->

---
class: glass-deck
layout: center
---

# Three seconds: can it do this?

<div class="mt-7 flex justify-center">
  <div class="glass-card pink" style="max-width: 560px">
    <div class="text-sm text-left">the agent diagnoses a slow query… but instead of <span class="glass-mono">rollback_deployment</span>, it emits:</div>
    <div class="mt-3 text-center"><span class="glass-chip pink glass-mono">"run this shell command on the database server"</span></div>
    <div class="mt-4 text-center"><b>can it do that? think about it — three seconds.</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
<b>No.</b> "shell command" isn't in any tool schema — the model <b>can't even express it</b> · typed schemas aren't documentation, <span class="neon-cyan">they're the first guardrail</span>
</div>

<!--
Narration (PAUSE POINT 2): Here's the scenario that keeps SRE leads up at night. The
agent diagnoses a slow database query — normal. But instead of emitting
rollback_deployment, it tries to emit: "run this shell command on the database
server." Can it do that? Think about it — three seconds. … No. And not because a rule
catches it — because "shell command" isn't in any tool schema. The model literally
cannot express that request; there's no vocabulary for it. Typed schemas aren't
documentation — they're the first guardrail. Hold that thought, because there are
three more layers coming after the demo.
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
  </div>
</div>

<div v-click class="mt-5 text-center">
the prompt teaches <b>judgment</b> · the hard guardrails enforce <b>limits</b> — you need both, never just the prompt
</div>

<!--
Narration: Before any incident, the agent gets a system prompt — standing instructions
that sit at the top of its context window. The employee handbook, two sections that
matter. The role: "you are a diagnostic SRE agent — evidence first, action second."
That sets the personality away from guessing, toward investigation. And the
architecture and constraints: a map of the services and their owners, plus the rules
of engagement — you may roll back, scale, and flip feature flags; you may NOT touch
data, secrets, or identity; always prefer the reversible action. You'll see the shape
of its answers in the demo — structured, with confidence scores and evidence. One
warning, and it's important: the prompt teaches JUDGMENT, but it does not enforce
LIMITS. A prompt can be argued with. We need walls that can't be — and they're coming.
First: the full machine.
-->

---
class: glass-deck
layout: center
---

# The closed-loop control plane — assembled

<div class="glass-flow mt-6">
  <div class="glass-actor"><div class="e"><ph-cube /></div><div class="l"><b>services</b> · OTel SDK</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-funnel /></div><div class="l"><b>Collector</b> · routes</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-database /></div><div class="l"><b>Tempo · Mimir · Loki</b></div></div>
</div>

<div v-click class="glass-flow mt-4">
  <div class="glass-actor"><div class="e"><ph-bell /></div><div class="l"><b>Alertmanager</b> · webhook</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-robot /></div><div class="l"><b>AI agent</b> · diagnoses</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-terminal-window /></div><div class="l"><b>tool runtime</b> · guarded</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-stack /></div><div class="l"><b>K8s · Argo · flags</b></div></div>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip cyan">✓ policy passes → action proceeds</span>
  <span class="glass-chip pink">✗ policy fails → blocked + human paged</span>
</div>

<div v-click class="mt-4 flex items-center justify-center gap-3">
  <span class="glass-chip pink">act</span>
  <div class="neon-line rev" style="width: 220px"><span class="pulse"></span></div>
  <span class="glass-chip cyan"><ph-shield-check class="pi" /> verified by the SAME telemetry that raised the alarm</span>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip cyan">sense: OTel → LGTM</span>
  <span class="glass-chip violet">think: bundle → agent</span>
  <span class="glass-chip pink">act: guarded runtime</span>
  <span class="glass-chip">verify: same signals</span>
</div>

<!--
Narration: Now assemble everything into one machine — watch it light up in four beats.
Beat one, the sensory system: services instrumented with the OTel SDK, flowing through
the Collector into Tempo, Mimir, and Loki. Beat two, the reflex arc fires:
Alertmanager's webhook wakes the agent, the agent investigates with read-only tools
and proposes a plan into the guarded tool runtime. Beat three — watch the fork at the
runtime: every action hits the policy check. Passes? It proceeds to Kubernetes, Argo,
or a feature flag. Fails? Blocked, and a human gets paged instead. The guardrail is IN
the wiring, not bolted on. And beat four — the part that makes this a control system,
not a script: the loop closes. Verification flows BACK through the same telemetry that
raised the alarm. Look at the whole circuit: sense, think, act, verify. You now know
every box on this diagram — that's the entire machine, and you built the understanding
piece by piece.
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
Narration: Time to prove it all works — and to check the diagnosis YOU locked in
earlier. A deploy ships "find orders by email." Twenty minutes later, p99 latency —
the time the slowest one percent of requests take — jumps from 142 milliseconds to 9.4
seconds, and a third of requests return HTTP 500: the status code for "the server
broke." The cascade: the new query holds a database connection for four-plus seconds
per call. The "connection pool" — a fixed set of phone lines to the database, here one
hundred — saturates. New requests queue and time out. Checkout, upstream, turns those
timeouts into 500s for users. The root cause: the query has no "index." An index is
the database's phone book — without it, the database reads EVERY row to find a match.
A sequential scan: forty-eight million rows, every call. And what makes this nasty:
nothing crashed — every service reports "healthy." The query was fine in staging,
the test environment… because staging has ten thousand rows. The symptom is three
services away from the cause. This is the failure that eats human hours.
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
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-cyan">diagnosis</span> regression in 4f2c1e9: un-indexed query → pool exhaustion <span class="t-c">(confidence 0.94)</span> <span class="neon-lime">← did you call it?</span></div>
    <div v-click><span class="t-c">03:12:33</span> <span class="neon-lime">plan</span> [auto] rollback_deployment(checkout-orders → 4f2c1e8) · [human-approval] open_pr(<span class="t-k">CREATE INDEX CONCURRENTLY</span> ix_orders_email)</div>
    <div v-click>
      <div><span class="t-c">03:14:11</span> <span class="neon-lime">verify</span> p99 142ms · 500s 0.2% · breaker reset · RCA posted with trace links</div>
      <div class="mt-1"><span class="glass-dim">p99</span> <span class="neon-pink">▇▇▇▇▇▆▅</span><span class="neon-lime">▃▂▁ 9.4s → 142ms</span> <span class="glass-dim">· errors</span> <span class="neon-pink">▇▆▅</span><span class="neon-lime">▂▁ 34% → 0.2%</span></div>
    </div>
  </div>
</div>

<!--
Narration: Watch the whole loop in one transcript. 03:12:07 — the alert arrives,
carrying its exemplar trace ID. Two seconds later, the agent pulls the full trace: one
span owns ninety-eight percent of the request — a four-second SELECT. It runs the
EXPLAIN tool — EXPLAIN asks the database to describe HOW it would execute a query;
read-only, so policy auto-approves — and gets the smoking gun: sequential scan,
forty-eight million rows. It lists deploys: 4f2c1e9, eight minutes ago, touching
exactly this query path. 03:12:31 — diagnosis, confidence zero point nine four:
regression, un-indexed query, pool exhaustion. Did you call it? If you locked in
"rollback the deploy" earlier — you just matched a production-grade agent. Now watch
the guardrails work. Two actions, two risk classes. The rollback is reversible and
low-risk: policy auto-approves, Argo walks it out as a canary. The REAL fix — building
the missing index on a forty-eight-million-row table — is high-risk: it becomes a pull
request a human reviews in the morning. 03:14:11 — verification: watch the graph.
P99 falls off a cliff — nine point four seconds down to 142 milliseconds — errors from
thirty-four percent to zero point two. The same metric that fired now reads healthy,
and the RCA — the root-cause analysis — is already posted with trace links. Two
minutes, four seconds.
-->

---
class: glass-deck
layout: center
---

# But what if the rollback DIDN'T work?

<div class="mt-7 flex justify-center">
  <div class="glass-card pink" style="max-width: 560px">
    <div class="text-sm text-left">the agent rolls back… and <b>p99 stays at 9 seconds</b> — the real cause was somewhere else.</div>
    <div class="mt-4 text-center"><b>what does the agent do next — and what should STOP it from doing it again… and again?</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip cyan">that question is the entire next chapter — and it's the one that decides if this system survives production</span>
</div>

<!--
Narration (PAUSE POINT 3): The rollback worked — latency dropped, errors gone. But sit
with this for a second: what if it DIDN'T? What if the agent rolls back the deploy and
p99 stays pinned at nine seconds — because the real cause was somewhere else entirely?
What does the agent do next? And more importantly — what should STOP it from doing the
same thing again, and again, and again? Think about it. That question is the entire
next chapter — and it's the one that decides whether this system survives contact with
production.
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
Narration: Here's the answer. Picture exactly what you just imagined: the agent rolls
back, the metric stays red because the real cause was elsewhere, so it rolls back
again. And again. That's not self-healing — that's an outage generator with
conviction. Two defenses. Flapping detection: the same action on the same target twice
in thirty minutes freezes automation for that service and pages a human — the agent
admits defeat instead of doubling down. And a full audit trail: every action records
the trace ID that triggered it, the diagnosis, the dry-run diff — the exact change it
proposed — who approved it, human or policy, and the outcome. And the kill switch: a
feature flag — a remote on/off setting — checked before every single tool call. When
you need the agent off, you need it off in seconds. Not after a deploy.
-->

---
class: glass-deck
layout: center
---

# Guardrails — the part that keeps your job

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">0</span>
    <div class="text-sm text-left"><b>The tools themselves</b> — <span class="glass-dim">idempotent (safe to retry) · scoped (one verb, typed inputs) · dry-run mode (show the diff first) · each call traced</span></div>
  </div>
  <div v-click class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Blast-radius RBAC</b> — <span class="glass-dim">the agent's account can rollback, scale, flip flags · it CANNOT drop tables, delete storage, touch credentials — enforced by permissions, not the prompt</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Approval tiers (human-in-the-loop)</b> — <span class="glass-dim">low risk: auto · medium: executes unless vetoed in 5 min (Slack) · high: a human approves the diff first</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Circuit breakers</b> — <span class="glass-dim">max N actions per service per window · auto-halt + page if things get WORSE after an action</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">4</span>
    <div class="text-sm text-left"><b>Semantic validation (OPA)</b> — <span class="glass-dim">does the plan MATCH the diagnosis? "DB regression" + "change permissions" = block + page</span></div>
  </div>
</div>

<div v-click class="mt-4 text-center">
autonomy is <b>earned per action class</b> — never granted globally
</div>

<!--
Narration: Now zoom out to the full guardrail stack — five layers. Layer zero: the
tools themselves are built defensively. Idempotent — calling one twice has the same
effect as once, so retries are safe. Scoped — one verb, typed inputs, never a free
command string. Dry-run mode — every mutating tool can show the diff it WOULD apply
without applying it. And every call emits its own trace. Layer one: blast-radius
RBAC — role-based access control, permissions attached to an account. The agent's
account can roll back, scale, and flip flags; it physically CANNOT drop tables, delete
storage, or touch credentials. Enforced by the platform, not the prompt — prompts are
suggestions, permissions are physics. Layer two: approval tiers — human-in-the-loop.
Low-risk actions run automatically; medium-risk post to Slack and execute unless
vetoed in five minutes; high-risk wait for a human to approve the diff first. Layer
three: circuit breakers — like your house's electrical panel: a hard cap on actions
per window, and auto-halt-plus-page if things get WORSE after an action. The agent
must never win an argument with reality. Layer four: semantic validation — the OPA
policy asks, does the plan MATCH the diagnosis? Database regression diagnosed but the
plan touches permissions? Block, page, log. And over all five: autonomy is earned per
action class — never granted globally.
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
    <div class="text-sm text-left"><b>Similar-incident retrieval</b> — <span class="glass-dim">next alert, the agent searches past cases by MEANING (embeddings) — "I've seen this shape before" → faster, more confident</span></div>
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
Step one — every incident is stored: the diagnosis, the evidence traces, what was
done, whether it worked. A growing case library. Step two — similar-incident
retrieval. On the next alert, the agent searches that library by MEANING, not
keywords. The technique is called embeddings: texts with similar meaning land near
each other, so "pool exhaustion after deploy" matches a past case even when the words
differ. The agent walks in saying "I've seen this shape before" — faster diagnosis,
and confidence scores that mean something. Step three — my favorite: the playbook
updates itself. The index PR gets merged, and the agent proposes a new automated check
for the build pipeline: "new database queries must show their EXPLAIN plan before
merge." Think about what that means: the same class of bug cannot ship twice. Healing
fixes tonight. Learning prevents next month.
-->

---
class: glass-deck
layout: center
---

# Zero-touch is earned

<div class="mt-6 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>The trust ladder</b> — <span class="glass-dim">read-only (agent diagnoses, humans act) → suggest (dry-run diffs in Slack) → gated (one-click approve) → autonomous, per action class with a proven record</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>The SRE role shifts</b> — <span class="glass-dim">from executing fixes at 3 AM → designing the tools, policies, and guardrails — governing a fleet of agents instead of carrying a pager</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
this isn't hypothetical — teams running <b>thousands of services</b> run this pattern today · <b>nobody deployed it on day one — they earned every level</b>
</div>

<!--
Narration: Last chapter: how to roll this out. Trust is a ladder. Read-only: the agent
diagnoses and posts its analysis, humans still do everything — and you measure one
number: how often was it right? Suggest: proposed actions with dry-run diffs in Slack,
zero execution rights. Gated: one click to approve. Autonomous: per action class, only
where the track record earned it. Rollbacks might get there in a month; anything
touching data — maybe never, and that's a valid end state. And the inevitable
question — does this kill the SRE job? It transforms it. The engineer stops being the
3 AM executor and becomes the designer: building the tools, writing the policies,
setting the guardrails — governing a fleet of agents instead of carrying a pager. And
this isn't hypothetical: teams running thousands of services run this pattern in
production today. But nobody deployed it on day one. They earned every level — and now
you know exactly how.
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
walls, approval tiers, circuit breakers. Verification through the same signals that
raised the alarm — and a memory that turns every incident into prevention. Detection
was never the hard part. Closing the loop is. Tell me in the comments: which failure
would YOU trust an agent to fix first — rollbacks, scaling, cache flushes? And did you
beat the agent's diagnosis earlier? I read every one, and the best answers shape the
follow-up. Tool schemas, OPA policies, and the full demo setup are in the repo in the
description. Now go build a system that lets you sleep. See you in the next one.
-->
