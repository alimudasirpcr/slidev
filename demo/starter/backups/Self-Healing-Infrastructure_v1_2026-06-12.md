---
theme: default
title: "Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents"
info: |
  ## Self-Healing Infrastructure Complete Guide: OpenTelemetry + AI Agents
  Neon Glass deep-dive for Senior DevOps / SRE / Platform Architects.
  Closed-loop architecture: OTel context propagation → incident bundle →
  LLM tool calling → guarded remediation → telemetry verification.
  Covers traceparent/exemplars, typed tool schemas, blast-radius RBAC,
  approval tiers (HITL), circuit breakers on the healer, semantic
  validation via OPA, and a full demo: HTTP 500 cascade from an
  un-indexed query, healed end-to-end. ~15 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 15min
---

<div class="glass-win mx-auto" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">#war-room — prod-incidents</span></div>
  <div class="body">
    <div><span class="t-c">03:12:07</span> <span class="neon-pink">ALERT</span> checkout p99 &gt; 8s · error rate <span class="t-n">34%</span></div>
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-violet">DIAGNOSIS</span> deploy <span class="t-s">4f2c1e9</span> added un-indexed query on <span class="t-f">orders</span></div>
    <div v-click><span class="t-c">03:13:02</span> <span class="neon-cyan">ACTION</span> rollback initiated · <span class="t-c">03:14:11</span> <span class="neon-lime">RESOLVED</span> p99 142ms<br><span class="glass-dim">on-call engineer: still asleep</span></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <h1 style="font-size: 2.6rem">Self-Healing <span class="gradient-text">Infrastructure</span></h1>
  <div class="glass-dim mt-1">OpenTelemetry + AI Agents — the complete architecture, no fluff</div>
</div>

<!--
Narration (HOOK — ~50s): 03:12 AM. Checkout p99 blows past eight seconds, error rate
hits thirty-four percent. Nineteen seconds later, the incident is DIAGNOSED: a deploy
from eight minutes ago added an un-indexed query. Thirty seconds after that — rollback
initiated. By 03:14, p99 is back at 142 milliseconds. The on-call engineer slept
through the entire thing — and the postmortem was already written when she woke up.
That's not a demo trick. That's a closed-loop architecture you can build today with
OpenTelemetry and an AI agent with tool access. This is the complete guide — the
architecture, the exact mechanisms, and the guardrails that keep it from destroying
production. No fluff. Let's go.
-->

---
class: glass-deck
layout: center
---

# The map

<div class="mt-7 text-center">
  <span class="glass-chip cyan">1 · why dashboards don't fix anything</span>
  <span class="glass-chip cyan">2 · the closed-loop architecture</span>
  <span class="glass-chip cyan">3 · trace context → AI</span>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip violet">4 · the agent's hands: tool calling</span>
  <span class="glass-chip pink">5 · guardrails — the part everyone skips</span>
  <span class="glass-chip pink">6 · prove it: a live failure, healed</span>
</div>

<div v-click class="mt-7 text-center glass-dim">
chapters 5 and 6 are where production lives or dies — <b>stay for those</b>
</div>

<!--
Narration: Six chapters. One: why your dashboards don't actually fix anything. Two:
the closed-loop architecture end to end. Three: how OpenTelemetry trace context
physically reaches the AI. Four: the tool-calling mechanism — the agent's hands. Five:
the guardrails — the part every tutorial skips and every postmortem regrets. And six:
prove it — a real failure cascade, healed end to end, every step on screen. Chapters
five and six are where production lives or dies. Stay for those.
-->

---
class: glass-deck
layout: center
---

# Your MTTR is hiding in two boxes

<div class="glass-flow mt-8">
  <div class="glass-actor"><div class="e"><ph-bell /></div><div class="l"><b>detect</b> · seconds</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-magnifying-glass /></div><div class="l"><b>diagnose</b> · ???</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-brain /></div><div class="l"><b>decide</b> · ???</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-wrench /></div><div class="l"><b>act</b> · seconds</div></div>
</div>

<div v-click class="mt-6 text-center">
machines own the edges — <b>humans own the middle</b>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-stat" style="font-size: 3.4rem">~80%</span>
  <div class="glass-dim mt-1">of incident time is diagnosis + decision — not typing kubectl</div>
</div>

<div v-click class="mt-5 text-center glass-dim">
your observability stack stops <b>exactly where the expensive part begins</b>
</div>

<!--
Narration: Break MTTR into its four boxes: detect, diagnose, decide, act. Detection is
solved — Prometheus fires in seconds. Acting is solved — a rollback is one command.
But the middle two boxes? A human gets paged, opens six Grafana tabs, greps logs,
correlates a deploy timeline — at three in the morning, with production burning.
Across most orgs, roughly eighty percent of incident time is diagnosis and decision.
Not execution. Which means your observability stack — all of it — stops exactly where
the expensive part begins. It shows. It never concludes, and it never acts.
-->

---
class: glass-deck
layout: center
---

# Close the loop

<div class="glass-flow mt-8">
  <div class="glass-actor"><div class="e"><ph-chart-line /></div><div class="l"><b>dashboards</b> · show</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-user /></div><div class="l"><b>a human bridge</b> · 3 AM</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-wrench /></div><div class="l"><b>infrastructure</b> · changes</div></div>
</div>

<div v-click class="mt-7 text-center">
every incident crosses a human bridge — and at 3 AM, <b>that bridge is slow, tired, and guessing</b>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="glass-card cyan" style="max-width: 560px">
    <div class="text-sm"><b>Self-healing</b> = telemetry in → diagnosis → action → verification — <span class="glass-dim">with the human moved from the middle of the loop to its edge, supervising action classes instead of executing commands</span></div>
  </div>
</div>

<!--
Narration: So here's the thesis. Today, every incident crosses a human bridge between
the dashboard and the fix. Self-healing doesn't mean firing your SREs — it means
closing the loop: telemetry in, diagnosis, action, verification — and moving the human
from the MIDDLE of that loop to its EDGE. You stop executing commands at 3 AM. You
start supervising action classes, setting policy, and reviewing the agent's work. The
rest of this video is the engineering required to do that safely.
-->

---
class: glass-deck
layout: center
---

# The closed-loop control plane

<div class="glass-flow mt-7">
  <div class="glass-actor"><div class="e"><ph-cube /></div><div class="l"><b>services</b> · OTel SDK</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-funnel /></div><div class="l"><b>OTel Collector</b> · pipeline</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-database /></div><div class="l"><b>Tempo · Mimir · Loki</b> · signals</div></div>
</div>

<div v-click class="glass-flow mt-5">
  <div class="glass-actor"><div class="e"><ph-bell /></div><div class="l"><b>Alertmanager</b> · webhook</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-robot /></div><div class="l"><b>AI agent</b> · diagnosis</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-terminal-window /></div><div class="l"><b>tool runtime</b> · guarded</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-stack /></div><div class="l"><b>K8s · Argo · flags</b> · act</div></div>
</div>

<div v-click class="mt-6 text-center">
the loop closes through telemetry — <b>every action is verified by the same signals that triggered it</b>
</div>

<div v-click class="mt-4 text-center">
  <span class="glass-chip">OTel Collector</span><span class="glass-chip">Tempo</span><span class="glass-chip">Mimir</span><span class="glass-chip">Loki</span><span class="glass-chip violet">LangGraph</span><span class="glass-chip violet">Claude tool use</span><span class="glass-chip pink">Argo Rollouts</span><span class="glass-chip pink">OPA</span>
</div>

<!--
Narration: The architecture, end to end. Top row — the sensory system you probably
already run: services instrumented with the OpenTelemetry SDK, exporting through an
OTel Collector into your signal stores — Tempo for traces, Mimir for metrics, Loki for
logs. Bottom row — the reflex arc: Alertmanager fires a webhook that wakes an AI
agent. The agent investigates using read tools, forms a diagnosis, and proposes
actions. Those actions execute through a guarded tool runtime — never directly — into
Kubernetes, Argo Rollouts, or feature flags. And here's the part that makes it a
CONTROL system rather than a script: the loop closes through telemetry. Every action
is verified by the same signals that triggered it. Concrete stack: OTel, the Grafana
LGTM backends, LangGraph for agent orchestration, Claude for tool calling, Argo for
progressive rollbacks, OPA for policy. Swap any layer — the architecture holds.
-->

---
class: glass-deck
layout: center
---

# How a trace ID reaches the AI

<div class="glass-win mx-auto mt-5" style="max-width: 640px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">W3C trace context — the thread through everything</span></div>
  <div class="body">
    <div><span class="t-k">traceparent:</span> <span class="t-c">00</span>-<span class="t-f">4bf92f3577b34da6a3ce929d0e0e4736</span>-<span class="t-s">00f067aa0ba902b7</span>-<span class="t-c">01</span></div>
    <div class="glass-dim" style="font-size:.75rem">&nbsp;&nbsp;version · <span class="neon-cyan">trace-id (the incident's primary key)</span> · <span class="neon-lime">parent span</span> · flags</div>
    <div v-click class="mt-2">
      <div>checkout-api <span class="t-c">— 8.9s</span></div>
      <div>&nbsp;&nbsp;⤷ orders-api <span class="t-c">— 8.7s</span></div>
      <div>&nbsp;&nbsp;&nbsp;&nbsp;⤷ <span class="t-k">SELECT</span> orders <span class="neon-pink">— 4.2s ← 98% of the request</span></div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center">
<b>exemplars</b> close the metrics→traces gap — the p99 histogram bucket <b>carries the trace ID</b> of a request that lived in it
</div>

<div v-click class="mt-4 text-center glass-dim">
alert → exemplar → trace ID → full causal story · <b>no grepping, no guessing</b>
</div>

<!--
Narration: Now the mechanism everyone hand-waves: how does trace context actually
reach the AI? It starts with W3C trace context. Every request carries a traceparent
header — version, trace ID, parent span ID, flags. That trace ID is the incident's
primary key: every span in every service, and every log line written under it, shares
it. OTel SDKs propagate it across HTTP, gRPC, and queues automatically — and baggage
can carry deploy version or tenant alongside it. But the critical link is exemplars.
Your alert fires on a METRIC — p99 latency. Metrics are aggregates; you can't debug an
aggregate. Exemplars fix that: the histogram bucket carries the trace ID of a real
request that lived in it. So the path is: alert, exemplar, trace ID, full causal story
— the exact span tree you see here, with a four-point-two second SELECT screaming at
the bottom. No grepping. No guessing.
-->

---
class: glass-deck
layout: center
---

# The incident bundle

<div class="glass-win mx-auto mt-5" style="max-width: 600px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">payload → agent (assembled by the webhook handler)</span></div>
  <div class="body" style="font-size:.8rem">
    <div>{ <span class="t-f">"alert"</span>: <span class="t-s">"CheckoutP99SLOBurn"</span>, <span class="t-f">"service"</span>: <span class="t-s">"checkout"</span>,</div>
    <div>&nbsp;&nbsp;<span class="t-f">"exemplar_trace_id"</span>: <span class="t-s">"4bf92f35…"</span>, <span class="t-f">"slo_burn_rate"</span>: <span class="t-n">14.2</span> }</div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-chip cyan">full trace by ID</span>
  <span class="glass-chip cyan">logs WHERE trace_id = … (Loki)</span>
  <span class="glass-chip violet">last 3 deploys</span>
  <span class="glass-chip violet">service-graph neighbors</span>
  <span class="glass-chip pink">service runbook</span>
</div>

<div v-click class="mt-6 text-center">
the agent starts with what a senior SRE gathers in <b>20 minutes</b> — assembled in <span class="neon-cyan">~400ms</span>
</div>

<!--
Narration: The webhook handler doesn't just forward the alert — it assembles an
incident bundle. The alert name and SLO burn rate. The exemplar trace ID. Then, fanned
out in parallel: the full trace fetched by ID from Tempo. Every log line in Loki where
trace underscore ID matches — that's the power of structured logging under OTel.
The last three deploys for the service and its immediate neighbors from the service
graph. And the service's runbook, pulled into context. That bundle is what a senior
SRE assembles by hand in twenty minutes of tab-switching. Here, it's assembled in
about four hundred milliseconds — before the model is even invoked. Garbage context
in, garbage diagnosis out. This bundle is half the system's quality.
-->

---
class: glass-deck
layout: center
---

# The agent's hands: tool calling

<div class="glass-flow mt-6">
  <div class="glass-actor violet"><div class="e"><ph-brain /></div><div class="l"><b>model</b> · emits typed intent</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-terminal-window /></div><div class="l"><b>runtime</b> · executes</div></div>
  <div class="neon-line pink"><span class="pulse"></span></div>
  <div class="glass-actor pink"><div class="e"><ph-stack /></div><div class="l"><b>infra</b> · responds</div></div>
</div>

<div v-click class="glass-win mx-auto mt-5" style="max-width: 600px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">tool schema — what the model is allowed to want</span></div>
  <div class="body" style="font-size:.8rem">
    <div>{ <span class="t-f">"name"</span>: <span class="t-s">"rollback_deployment"</span>,</div>
    <div>&nbsp;&nbsp;<span class="t-f">"description"</span>: <span class="t-s">"Roll a service back to a previous revision via Argo"</span>,</div>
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
the model never touches a shell — it emits <b>typed intents</b> · the runtime owns execution
</div>

<!--
Narration: Chapter four — the agent's hands. The mechanism is LLM tool calling, and
the contract matters. You register tool schemas with the model: a name, a description,
and a strict input schema — here, rollback underscore deployment, where service is an
ENUM of services the agent is allowed to touch, not a free string. During inference,
the model doesn't run anything. It emits a tool underscore use block — a typed intent:
"I want rollback underscore deployment with these arguments." Your runtime — LangGraph,
or a hundred lines of your own code — validates that intent against the schema, runs
the guardrail stack we'll cover next, executes the real Argo call, and returns a tool
underscore result. The model reads the result and continues reasoning: investigate
more, act again, or conclude. Burn this into the design: the model NEVER touches a
shell. It expresses wants. The runtime decides and executes. That separation is the
entire security model.
-->

---
class: glass-deck
layout: center
---

# Tools are runbooks, not shells

<div class="mt-7 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Idempotent</b> — <span class="glass-dim">calling it twice is safe; retries are free, not catastrophic</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Scoped</b> — <span class="glass-dim">one verb, one resource class, typed params · `restart_pods(service)`, never `kubectl(args)`</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Dry-run first</b> — <span class="glass-dim">every mutating tool has a plan mode that returns the diff it WOULD apply</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">4</span>
    <div class="text-sm text-left"><b>Observable</b> — <span class="glass-dim">every call emits its own OTel span — the healer appears in its own traces</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-chip pink">if a tool can't be explained in one sentence, the agent shouldn't hold it</span>
</div>

<!--
Narration: Four design rules for the tools themselves. One — idempotent: calling a
tool twice must be safe, because agents retry; a retry should be free, not
catastrophic. Two — scoped: one verb, one resource class, typed parameters. restart
underscore pods of service — yes. A generic kubectl tool with a free-form args string
— absolutely not; that's a shell with extra steps. Three — dry-run first: every
mutating tool has a plan mode that returns the diff it WOULD apply, which becomes the
artifact a human approves. And four — observable: every tool call emits its own
OpenTelemetry span, so the healer shows up in its own traces and you can debug the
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
    <div class="text-sm text-left"><b>Blast-radius RBAC</b> — <span class="glass-dim">agent creds can rollback, scale, flip flags · they cannot DROP tables, delete volumes, or touch IAM — enforced by the platform, not the prompt</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Approval tiers (HITL)</b> — <span class="glass-dim">low-risk: auto · medium: execute-unless-vetoed (5-min Slack window) · high: human approves the dry-run diff first</span></div>
  </div>
  <div v-click class="glass-card pink flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Circuit breakers</b> — <span class="glass-dim">max N actions per service per window · auto-halt + page if error budget burns FASTER after an action</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">4</span>
    <div class="text-sm text-left"><b>Semantic validation</b> — <span class="glass-dim">OPA checks the plan against the diagnosis class — a "DB regression" diagnosis proposing IAM changes = block + page</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center">
autonomy is <b>earned per action class</b> — never granted globally
</div>

<!--
Narration: Chapter five. Everything until now makes the system capable. This chapter
makes it survivable. Four guardrail layers, in order of authority. Layer one:
blast-radius RBAC. The agent's service account can roll back, scale, and flip feature
flags. It physically cannot drop tables, delete persistent volumes, or touch IAM —
because its credentials don't allow it. This is enforced by the platform, NOT by the
prompt. Prompts are suggestions; RBAC is physics. Layer two: approval tiers — the
human-in-the-loop layer. Low-risk, reversible actions execute automatically.
Medium-risk actions are execute-unless-vetoed: posted to Slack with a five-minute
window. High-risk actions require a human to approve the dry-run diff BEFORE anything
runs. Layer three: circuit breakers on the healer itself — a hard cap on actions per
service per window, and an automatic halt-and-page if the error budget burns FASTER
after an action than before it. The agent must never win an argument with reality.
Layer four: semantic validation. An OPA policy checks that the proposed plan matches
the diagnosis class. If the agent diagnosed a database regression but proposes
touching IAM — block it, page a human, log everything. And the principle over all
four: autonomy is earned per action class, never granted globally.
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
      <b>Flapping detection</b> — <span class="glass-dim">same action on the same target twice in 30 min → freeze the service's automation + page</span><br>
      <b>Full audit trail</b> — <span class="glass-dim">every action logs: trace ID, diagnosis, dry-run diff, approver (human or policy), outcome</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 text-center">
the kill switch is a <b>feature flag evaluated before every tool call</b> — not a deploy
</div>

<!--
Narration: One more, because it's the one that bites: assume the healer itself fails.
An agent that rolls back, watches the metric stay red because of an unrelated cause,
and rolls back again — that's not self-healing, that's an outage generator with
conviction. So: flapping detection — the same action on the same target twice in
thirty minutes freezes automation for that service and pages a human. A full audit
trail — every action records the trace ID that triggered it, the diagnosis, the
dry-run diff, who approved it, human or policy, and the outcome. And the kill switch
is a feature flag evaluated before every single tool call — not a config deploy. When
you need it, you need it in seconds.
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
classic failure domain: the query was fine in staging — <b>staging has 10k rows</b>
</div>

<!--
Narration: Chapter six — prove it. The scenario: a deploy ships "find orders by
email." Twenty minutes later, checkout p99 goes from 142 milliseconds to nine point
four seconds, and a third of requests are returning 500. The cascade: the new query
sequential-scans forty-eight million rows, each call holds a Postgres connection for
four-plus seconds, the pool saturates at one hundred of one hundred, orders-api
requests queue and time out, and checkout — upstream — turns those timeouts into 500s.
Note what makes this realistic: nothing crashed. Every service is "healthy." And the
query was fine in staging — staging has ten thousand rows. This is the failure domain
that eats human hours, because the symptom is three services away from the cause.
-->

---
class: glass-deck
layout: center
---

# The loop, end to end

<div class="glass-win mx-auto mt-4" style="max-width: 660px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">agent transcript — #incidents</span></div>
  <div class="body" style="font-size:.78rem">
    <div><span class="t-c">03:12:07</span> <span class="neon-pink">alert</span> CheckoutP99SLOBurn · exemplar <span class="t-s">4bf92f35…</span></div>
    <div v-click><span class="t-c">03:12:09</span> <span class="neon-violet">tool</span> get_trace(4bf92f35…) → span orders-db <span class="t-k">SELECT</span> <span class="t-n">4.2s</span> <span class="t-c">(98% of request)</span></div>
    <div v-click><span class="t-c">03:12:14</span> <span class="neon-violet">tool</span> run_explain(query) → <span class="neon-pink">Seq Scan, 48M rows</span> · <span class="neon-violet">tool</span> list_deploys → <span class="t-s">4f2c1e9</span>, 8 min ago</div>
    <div v-click><span class="t-c">03:12:31</span> <span class="neon-cyan">diagnosis</span> regression in 4f2c1e9: un-indexed query → pool exhaustion <span class="t-c">(confidence 0.94)</span></div>
    <div v-click><span class="t-c">03:12:33</span> <span class="neon-lime">plan</span> [auto] rollback_deployment(checkout-orders → 4f2c1e8) · [HITL] open_pr(<span class="t-k">CREATE INDEX CONCURRENTLY</span> ix_orders_email)</div>
    <div v-click><span class="t-c">03:14:11</span> <span class="neon-lime">verify</span> p99 142ms · 500s 0.2% · breaker reset · RCA posted with trace links</div>
  </div>
</div>

<!--
Narration: Watch the whole loop in one transcript. 03:12:07 — the SLO burn alert
arrives carrying its exemplar trace ID. Two seconds later, the agent pulls the full
trace: one span owns ninety-eight percent of the request — a four-second SELECT.
It runs the EXPLAIN tool — read-only, auto-approved — and gets the smoking gun:
sequential scan, forty-eight million rows. It lists deploys: 4f2c1e9, eight minutes
ago, touched exactly this query path. 03:12:31 — diagnosis, confidence point-nine-
four: regression, un-indexed query, pool exhaustion. The plan has two actions in
different risk classes — and this is the architecture working: the rollback is
reversible and low-risk, so policy auto-approves it; Argo walks it out as a canary.
The REAL fix — CREATE INDEX CONCURRENTLY on a forty-eight-million-row table — is
high-risk, so it becomes a pull request a human reviews in the morning. 03:14:11 —
verification: the same SLO metric that fired now reads healthy, p99 back to 142
milliseconds, breaker resets, and the RCA is already in the channel with trace links.
Two minutes, four seconds — and the human's only job left is reviewing an index PR
over coffee.
-->

---
class: glass-deck
layout: center
---

# Don't deploy autonomy on day one

<div class="mt-7 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card flex items-center gap-4">
    <span class="glass-badge">1</span>
    <div class="text-sm text-left"><b>Read-only</b> — <span class="glass-dim">agent diagnoses + posts RCA with evidence · humans act · measure agreement rate</span></div>
  </div>
  <div v-click class="glass-card flex items-center gap-4">
    <span class="glass-badge">2</span>
    <div class="text-sm text-left"><b>Suggest</b> — <span class="glass-dim">proposed actions with dry-run diffs in Slack · still zero execution rights</span></div>
  </div>
  <div v-click class="glass-card violet flex items-center gap-4">
    <span class="glass-badge">3</span>
    <div class="text-sm text-left"><b>Gated</b> — <span class="glass-dim">one-click approve · agent executes through the guarded runtime</span></div>
  </div>
  <div v-click class="glass-card cyan flex items-center gap-4">
    <span class="glass-badge">4</span>
    <div class="text-sm text-left"><b>Autonomous</b> — <span class="glass-dim">only for action classes with a proven track record at stage 3</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center">
promotion between stages is a <b>data decision</b>, not a vibe
</div>

<!--
Narration: Last chapter — how to actually adopt this without betting production on it.
Four stages. Stage one: read-only. The agent diagnoses and posts RCAs with evidence —
humans still do everything. You're measuring one number: how often was the agent
right? Stage two: suggest. Proposed actions with dry-run diffs appear in Slack —
still zero execution rights. Stage three: gated. One click to approve, and the agent
executes through the guarded runtime. Stage four: autonomous — but only for the
specific action classes that earned a track record at stage three. Rollbacks might go
autonomous in a month; anything touching data, maybe never — and that's a valid end
state. Promotion between stages is a data decision — agreement rate, regression rate —
not a vibe.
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
    <div class="glass-actor cyan"><div class="e"><ph-shield-check /></div><div class="l">verification</div></div>
  </div>
  <h1 class="mt-8">Detection was never the hard part. <span class="gradient-text">Closing the loop is.</span></h1>
  <div class="glass-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="glass-chip cyan"><ph-chat-circle class="pi" /> which failure class would YOU trust an agent with first? — comments</span>
    <div class="glass-dim text-sm mt-3">full tool schemas + OPA policies from this video → repo in the description</div>
  </div>
</div>

<!--
Narration: So that's the system: telemetry in, diagnosis with full trace context,
guarded action, verification through the same signals — humans at the edge, policy in
the middle. Detection was never the hard part. Closing the loop is. Tell me in the
comments: which failure class would YOU trust an agent with first — rollbacks, scaling,
cache flushes? I read every one, and the best answers shape the follow-up. Tool
schemas and the OPA policies from this video are in the repo in the description. See
you in the next one.
-->
