---
theme: nord
background: https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2400
title: ERP Workflow Automation with n8n
info: |
  ## ERP Workflow Automation
  Automating Supply Chain & HR workflows using n8n as the orchestration layer.

  Architecture, business use cases, and employee experience.
class: text-center
transition: slide-left
mdc: true
---

# ERP Workflow Automation

### Orchestrating Supply Chain & HR with **n8n**

<div class="mt-6 text-lg opacity-80">
From manual, siloed processes → connected, event-driven automation
</div>

<div class="abs-br m-6 flex gap-3 text-xs opacity-70">
  <span>Architecture & Solution Proposal</span>
  <span>·</span>
  <span>{{ new Date().getFullYear() }}</span>
</div>

<style>
.slidev-layout.cover, .slidev-layout.cover h1, .slidev-layout.cover h3, .slidev-layout.cover p {
  color: #fff;
}
.slidev-layout.cover h1 { text-shadow: 0 2px 12px rgba(0,0,0,0.5); }
</style>

<!--
Opening: This deck proposes an automation layer on top of our existing ERP.
The goal is to let n8n orchestrate the repetitive, cross-department workflows
in Supply Chain and HR — without replacing the ERP itself.
-->

---
transition: fade-out
---

# The Problem We're Solving

Our ERP is the **system of record** — but the *work around it* is still manual.

<div class="grid grid-cols-2 gap-8 mt-6">

<div>

### 😣 Today's Pain
- Staff re-key data across ERP, email & spreadsheets
- Approvals stuck in inboxes for days
- No alerts when stock dips or POs slip
- HR onboarding = 20+ manual steps
- Errors found late, after they cost money

</div>

<div>

### 🎯 What We Want
- Trigger work **automatically** from ERP events
- Route approvals to the right person, instantly
- Proactive alerts, not reactive firefighting
- One orchestrated flow across departments
- A full audit trail for compliance

</div>

</div>

<div v-click class="mt-6 p-3 rounded bg-amber-400/10 border border-amber-400/30 text-center">
💡 The ERP already has the data and the APIs. We're adding the <b>nervous system</b> that connects it.
</div>

<!--
Set the pain in concrete terms — ask the room how many approvals are stuck in their inbox right now.
Key message: the ERP isn't the problem, the manual glue around it is. We're not ripping anything out.
-->

---

# n8n vs. Open-Source Alternatives

<div class="text-xs mt-3">

| Capability | 🟢 n8n | Node-RED | Activepieces | Dify |
|-----------|--------|----------|--------------|------|
| **Primary focus** | Business workflow automation | Flow-based event wiring | OSS Zapier-style automation | LLM / AI apps |
| **Self-hostable** | ✅ | ✅ | ✅ | ✅ |
| **License** | Fair-code (source-available) | OSS (Apache) | OSS (MIT) | OSS (Apache) |
| **Pre-built integrations** | 400+ | Community nodes | ~280 | LLM / data sources |
| **Visual builder** | ✅ | ✅ | ✅ | ✅ |
| **Code when needed** | ✅ JS / Python | ✅ JS functions | ⚠️ Limited | ⚠️ Prompt / flow |
| **Approvals (HITL)** | ✅ Built-in | ⚠️ Build it | ⚠️ Basic | ⚠️ |
| **Best for** | ERP + SaaS orchestration | IoT / event wiring | Simple SaaS automations | AI assistants |

</div>

<!--
We compared the open-source field, not proprietary SaaS. Node-RED is great for IoT/event wiring but lower-level.
Activepieces is a younger OSS Zapier-style tool with fewer enterprise features. Dify/Flowise are AI-first app
builders. n8n is the only one purpose-built for business workflow orchestration with 400+ connectors AND real
code when needed — the right centre of gravity for ERP-driven SCM & HR automation.
-->

---

# Why n8n Fits *Our* Use Case

<div class="text-xs mt-3">

| Our requirement | Why it matters | 🟢 n8n | Other OSS tools |
|-----------------|---------------|--------|------------------|
| **Self-hosted / on-prem** | HR & finance data privacy | ✅ Native | ✅ Most |
| **Business-workflow focused** | SCM & HR processes, not data ETL | ✅ Purpose-built | ⚠️ Varies (Airflow=ETL, Dify=AI) |
| **Talk to any ERP API** | Generic HTTP / Webhook nodes | ✅ Yes | ⚠️ Varies |
| **Connector breadth** | Email, Slack, DB, queues out-of-box | ✅ 400+ | ⚠️ Fewer / community |
| **Approvals (human-in-loop)** | Manager sign-off built in | ✅ Native | ⚠️ Build it |
| **Analyst + developer friendly** | Business owns the rules | ✅ Both | ⚠️ Often code-centric |
| **Code when needed** | Custom logic & mapping | ✅ JS / Python | ⚠️ Varies |

</div>

<!--
Map our actual requirements to the open-source field. The decisive differentiators for us: n8n is purpose-built
for business workflows (not data ETL like Airflow, not AI apps like Dify), it has the broadest connector set,
and it ships approvals / human-in-the-loop out of the box — which most of the others make you build yourself.
-->

---

# Right Tool for the Job

<div class="text-xs mt-3">

| Open-source tool | Sweet spot | Why not the primary choice here |
|------------------|-----------|----------------------------------|
| **Apache Airflow** | Scheduled data pipelines / ETL | Batch DAGs, not event-driven business workflows |
| **Node-RED** | IoT & hardware event wiring | Lower-level; fewer business connectors |
| **Dify / Flowise** | LLM apps & chatbots | AI-first, not ERP transaction orchestration |
| **Activepieces** | Simple SaaS automations | Younger; fewer enterprise / scale features |
| **Windmill** | Developer script orchestration | Code-centric; less analyst-friendly |
| **🟢 n8n** | **Business workflow + API orchestration** | ✅ Exactly our SCM + HR use case |

</div>

<!--
Be fair — each tool is excellent in its niche. This slide shows we surveyed the field and chose deliberately:
Airflow for data, Node-RED for IoT, Dify for AI, Activepieces/Windmill for lighter or dev-centric needs. For
event-driven ERP business workflows with approvals, n8n is the best fit. We can still add Dify for AI later.
-->

---

# Why n8n as the Orchestrator

<div class="grid grid-cols-3 gap-4 mt-4">

<div v-click class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 🔌 Connects Everything
400+ native integrations + generic REST/Webhook nodes to talk to **any ERP API**.

</div>

<div v-click class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 🧩 Low / No-Code
Visual workflow builder. Business analysts can read and adjust flows — not just developers.

</div>

<div v-click class="p-2 rounded border border-purple-400/30 bg-purple-400/10">

### 🏠 Self-Hostable
Runs in our own Docker / cloud. Data stays inside our network — key for HR & finance.

</div>

<div v-click class="p-2 rounded border border-green-400/30 bg-green-400/10">

### ⚡ Event-Driven
Webhooks, schedules, and queue triggers. React the moment something happens in the ERP.

</div>

<div v-click class="p-2 rounded border border-orange-400/30 bg-orange-400/10">

### 🔁 Reliable
Built-in retries, error workflows, and execution logs for every run.

</div>

<div v-click class="p-2 rounded border border-pink-400/30 bg-pink-400/10">

### 🤖 AI-Ready
Native LLM nodes for document parsing, classification & smart routing later on.

</div>

</div>

<!--
Frame n8n as orchestration glue, not another system of record. Stress two things for this audience:
self-hosting (data stays in-house — matters for HR/finance) and that analysts can read the visual flows.
400+ integrations means little custom code.
-->

---
layout: center
class: text-center
---

# Solution Architecture

A loosely-coupled automation layer sitting **beside** the ERP — never replacing it.

<!--
Transition slide. One line: n8n sits beside the ERP, never replaces it. "Loosely coupled" means we can
add or remove workflows without ever touching the ERP itself — low risk to the system of record.
-->

---

# High-Level Architecture

```mermaid {scale: 0.5}
graph LR
    USERS[👥 Users<br/>Employees · Managers · Suppliers]
    N8N[⚙️ n8n<br/>Automation Layer<br/>Triggers · Rules · Approvals]
    ERP[🏢 ERP System<br/>API · Supply Chain · HR · DB]
    EXT[🔗 External<br/>Email · Docs · Notifications]

    USERS -->|requests| ERP
    ERP -->|events / webhooks| N8N
    N8N -->|read / write| ERP
    N8N -->|notify / archive| EXT
    EXT -->|alerts| USERS

    style N8N fill:#0d9488,color:#fff,stroke:#14b8a6,stroke-width:3px
    style ERP fill:#1e40af,color:#fff,stroke:#3b82f6,stroke-width:2px
    style USERS fill:#7c3aed,color:#fff,stroke:#a78bfa,stroke-width:2px
    style EXT fill:#475569,color:#fff,stroke:#94a3b8,stroke-width:2px
```

<!--
Walk the loop: users act in the ERP → ERP emits events → n8n applies rules → writes back → notifies.
Emphasize n8n never owns data; the ERP stays the single source of truth. External = email, docs, alerts.
-->

---

# How an Event Flows — Sequence

```mermaid {scale: 0.62}
sequenceDiagram
    participant E as Employee
    participant ERP as ERP API
    participant N as n8n
    participant M as Manager

    E->>ERP: Create request (PO / leave)
    ERP-->>N: Webhook event
    N->>N: Validate + apply rules
    alt Needs approval
        N->>M: Approval request
        M-->>N: Approve / Reject
    end
    N->>ERP: Update record
    N-->>E: Confirm + notify
    Note over N: All steps logged
```

<div class="mt-4 text-xs opacity-75 text-center">
The same pattern powers <b>both</b> Supply Chain and HR — only the rules and endpoints change.
</div>

<!--
Show the lifecycle of a single event end-to-end. Highlight the approval branch (human-in-the-loop) and
that every step is logged for audit. The punchline: this same pattern is reused for every workflow.
-->

---

# Three Ways to Build It

The same logical design can be delivered at three levels of maturity — pick based on **volume, compliance & timeline**.

<div class="grid grid-cols-3 gap-4 mt-6">

<div class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 🟢 A · Pilot
Single n8n instance, polling-based, email approvals.
<div class="mt-2 text-xs opacity-70">Stand up in days · prove value fast</div>

</div>

<div class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 🔵 B · Production
n8n **queue mode**, webhook-driven, Slack/Teams approvals, GitOps.
<div class="mt-2 text-xs opacity-70">Reliable · scales horizontally</div>

</div>

<div class="p-2 rounded border border-purple-400/30 bg-purple-400/10">

### 🟣 C · Enterprise
Event broker + n8n on Kubernetes, SSO, full audit & DR.
<div class="mt-2 text-xs opacity-70">Regulated · high-volume</div>

</div>

</div>

<div class="mt-6 text-xs opacity-60 text-center">
Same workflows, same ERP API — only the <b>infrastructure & guarantees</b> differ.
</div>

<!--
Preview the three maturity levels — don't go deep yet. Set up the key idea that the SAME workflows run on
all three; only the infrastructure and guarantees (latency, scale, compliance) change. Details next.
-->

---

# Architecture Comparison

<div class="text-xs mt-2">

| Layer | 🟢 A · Pilot | 🔵 B · Production | 🟣 C · Enterprise |
|-------|-------------|------------------|-------------------|
| **n8n deployment** | Single instance (Docker) | Queue mode: main + workers | Queue mode on Kubernetes |
| **n8n datastore** | Postgres | Postgres (HA) | Postgres HA + backups/DR |
| **Trigger strategy** | Polling | Webhooks | CDC / event broker |
| **Approvals (HITL)** | Email links | Slack / Teams buttons | Slack/Teams + self-service portal |
| **Security** | API keys, self-hosted | Secrets vault, RBAC | Vault + SSO + full audit |
| **Scaling** | Low volume | Horizontal workers | Elastic + auto-scale |
| **Environments** | Single | dev / staging / prod + Git | Full GitOps + CI/CD |
| **Observability** | Execution logs | Alerts + dashboards | Central logging + SLOs |
| **Stand-up time** | Days | 2–3 weeks | 6–8 weeks |
| **Best for** | Pilot / PoC | Org-wide rollout | Regulated / high-volume |

</div>

<!--
The decision matrix — let them scan it. Draw attention to two rows: "Trigger strategy" and "Security",
because those are the real differentiators, driven by the ERP's webhook capability and compliance needs.
-->

---

# 🟢 Option A — Pilot

```mermaid {scale: 0.5}
graph LR
    ERP[🏢 ERP API] -->|Schedule Trigger| N8N[⚙️ n8n single<br/>Docker + Postgres]
    N8N -->|HTTP Request| ERP
    N8N -->|Email node| MAIL[📧 Email approvals<br/>+ notifications]

    style N8N fill:#0d9488,color:#fff,stroke:#14b8a6,stroke-width:3px
    style ERP fill:#1e40af,color:#fff
```

<div class="text-xs opacity-60 mt-1">Nodes: <b>Schedule Trigger</b> · <b>HTTP Request</b> · <b>Email</b> — all native, zero custom code.</div>

<div class="grid grid-cols-2 gap-6 mt-4 text-xs">

<div>

### ✅ Pros
- Fastest to deliver — days, not weeks
- Minimal infra & cost
- No dependency on ERP webhooks

</div>

<div>

### ⚠️ Trade-offs
- Polling adds latency & ERP load
- Single point of failure
- Not for high volume

</div>

</div>

<div class="mt-3 text-xs opacity-70">👉 Use to <b>prove the 2 pilot workflows</b>, then graduate to B.</div>

<!--
Cheapest and fastest. Polling means no dependency on ERP webhooks — ideal when the API capabilities are
still unknown. Single point of failure is acceptable for a pilot. All native nodes, zero custom code.
-->

---

# 🔵 Option B — Production

```mermaid {scale: 0.42}
graph LR
    ERP[🏢 ERP API] -->|Webhook node| MAIN[⚙️ n8n main]
    MAIN --> Q[(Redis<br/>queue)]
    Q --> W1[Worker 1]
    Q --> W2[Worker 2]
    W1 -->|HTTP Request| ERP
    W2 -->|HTTP Request| ERP
    W1 -->|Slack/Teams node| CH[💬 Slack / Teams]
    MAIN --- PG[(Postgres)]

    style MAIN fill:#0d9488,color:#fff,stroke:#14b8a6,stroke-width:3px
    style ERP fill:#1e40af,color:#fff
    style Q fill:#b91c1c,color:#fff
```

<div class="text-xs opacity-60 mt-1">Nodes: <b>Webhook</b> · <b>HTTP Request</b> · <b>Slack/Teams (Send & Wait)</b> · Redis queue mode — all native.</div>

<div class="grid grid-cols-2 gap-6 mt-3 text-xs">

<div>

### ✅ Pros
- Event-driven → low latency
- Workers scale with load
- Git-versioned, staging/prod, RBAC

</div>

<div>

### ⚠️ Trade-offs
- Needs ERP **webhook support**
- More moving parts (Redis, workers)
- Requires ops discipline

</div>

</div>

<div class="mt-2 text-xs opacity-70">👉 The <b>recommended target</b> for org-wide rollout.</div>

<!--
The recommended target. Queue mode = main + workers + Redis for reliability and throughput. Webhook-driven
for low latency. Call out the key prerequisite: this needs the ERP to support webhooks — verify early.
-->

---

# 🟣 Option C — Enterprise

```mermaid {scale: 0.42}
graph LR
    ERP[🏢 ERP] -->|CDC / events| BR[(Event broker<br/>Kafka / RabbitMQ)]
    BR -->|Kafka / AMQP Trigger| N8N[⚙️ n8n queue mode<br/>on Kubernetes]
    N8N -->|HTTP Request| GW[API Gateway] --> ERP
    N8N --> OBS[📊 Observability<br/>+ SLOs]
    IAM[🔐 SSO / IAM] -.-> N8N

    style N8N fill:#0d9488,color:#fff,stroke:#14b8a6,stroke-width:3px
    style ERP fill:#1e40af,color:#fff
    style BR fill:#7c3aed,color:#fff
```

<div class="text-xs opacity-60 mt-1">Nodes: <b>Kafka / RabbitMQ Trigger</b> · <b>HTTP Request</b> · Error Trigger — all native; broker is infra, not a custom node.</div>

<div class="grid grid-cols-2 gap-6 mt-3 text-xs">

<div>

### ✅ Pros
- Fully decoupled & resilient (broker buffers spikes)
- SSO, full audit, disaster recovery
- Handles high volume / strict compliance

</div>

<div>

### ⚠️ Trade-offs
- Highest complexity & cost
- Needs platform/DevOps team
- Overkill for early phases

</div>

</div>

<div class="mt-2 text-xs opacity-70">👉 Adopt <b>only if</b> volume or regulation demands it.</div>

<!--
Only if volume or regulation demands it. The event broker decouples ERP from n8n and buffers spikes.
Be honest: highest cost and complexity, needs a platform/DevOps team — overkill for the early phases.
-->

---
layout: center
class: text-center
---

# Our Recommendation

<div class="text-2xl mt-4">
Start <b class="text-teal-400">🟢 A</b> · design for <b class="text-blue-400">🔵 B</b> · evolve to <b class="text-purple-400">🟣 C</b> only when needed
</div>

<div class="grid grid-cols-3 gap-4 mt-8 text-left text-xs">

<div class="p-3 rounded border border-teal-400/30 bg-teal-400/10">
<b>Now (Pilot)</b><br/>Single n8n + polling. Prove 2 workflows in weeks.
</div>

<div class="p-3 rounded border border-blue-400/30 bg-blue-400/10">
<b>Next (Production)</b><br/>Queue mode + webhooks once value is proven.
</div>

<div class="p-3 rounded border border-purple-400/30 bg-purple-400/10">
<b>Later (Enterprise)</b><br/>Broker + K8s if volume / compliance requires.
</div>

</div>

<div class="mt-8 text-xs opacity-60">
"Crawl → walk → run" keeps risk low and value early — without an architecture rewrite later.
</div>

<!--
Land the crawl-walk-run message. We can start Option A next week and grow into B without a rewrite —
the same workflows carry forward unchanged. This de-risks the investment and delivers value early.
-->

---

# n8n Connectors — Reuse vs Build

Most of what we need **already ships with n8n**. The only real build is a thin ERP layer.

<div class="grid grid-cols-2 gap-6 mt-3">

<div class="text-xs">

| Need | n8n Node | Status |
|------|----------|--------|
| Receive ERP events | Webhook | ✅ Native |
| Poll ERP (fallback) | Schedule Trigger | ✅ Native |
| Read / write ERP | HTTP Request | ✅ Native |
| Approvals (HITL) | Email · Slack · Teams *Send & Wait* | ✅ Native |
| Queue at scale | Redis (queue mode) | ✅ Native |
| Event broker (Opt C) | Kafka · RabbitMQ / AMQP | ✅ Native |
| Error handling | Error Trigger | ✅ Native |
| Mapping / logic | Code / Function | ✅ Native |

</div>

<div class="text-xs">

### 🛠️ What we build
- **ERP integration layer** — if no native node for your ERP, a reusable **HTTP Request sub-workflow** (auth + endpoints + field mapping). Build once, reuse everywhere.
- **Business-rule logic** per workflow (approval limits, escalation) in Code/IF nodes.
- *(Optional)* a custom **community node** later if we want a polished, reusable ERP node.

### ✅ What we don't build
Webhooks, polling, email/Slack/Teams, queues, brokers, retries, logging — all **configuration, not code**.

</div>

</div>

<div v-click class="mt-3 p-2 rounded bg-amber-400/10 border border-amber-400/30 text-xs text-center">
⚠️ If your ERP is a supported app (e.g. <b>Odoo, SAP, MS Dynamics, NetSuite</b>) a native/community node may already exist — we'll confirm in week 1 and skip the custom layer if so.
</div>

<!--
Key cost message: roughly 90% is configuration, not code. The only real build is a thin ERP adapter — and
even that disappears if a native/community node exists for our ERP. Promise to confirm this in week 1.
-->

---
layout: section
---

# Supply Chain Automation

<div class="mt-2 text-lg opacity-80 max-w-2xl">
The fastest ROI in the project — replacing daily manual stock checks, re-keyed POs and inbox approvals with <b>event-driven flows</b>.
</div>

<div class="grid grid-cols-3 gap-3 mt-8 text-xs">
  <div class="p-3 rounded border border-teal-400/30 bg-teal-400/10">
    <b>📦 6 use cases</b><br/>where work happens today
  </div>
  <div class="p-3 rounded border border-blue-400/30 bg-blue-400/10">
    <b>🔁 1 end-to-end flow</b><br/>auto-replenishment in detail
  </div>
  <div class="p-3 rounded border border-purple-400/30 bg-purple-400/10">
    <b>👤 Behaviour shift</b><br/>how the buyer's day changes
  </div>
</div>

<div class="mt-8 text-xs opacity-60">
Up next → the use cases, then a live flow, then the human impact.
</div>

<!--
Transition into Supply Chain. Frame it as the fastest ROI in the project. Preview the structure:
six use cases, then one flow in detail (auto-replenishment), then how the buyer's day changes.
-->

---

# Supply Chain — Use Cases

<div class="text-xs opacity-70 -mt-2 mb-2">
Six places where n8n removes manual work from the supply chain — each maps to a real daily task.
</div>

<div class="grid grid-cols-2 gap-2 t-4">

<div v-click class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 📦 Auto-Replenishment
Stock dips below threshold → n8n drafts a Purchase Order, routes for approval, sends to supplier.

</div>

<div v-click class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### ✅ PO Approval Routing
Value-based rules send POs to the right approver tier — auto-escalate if no response.

</div>

<div v-click class="p-2 rounded border border-purple-400/30 bg-purple-400/10">

### 🚚 Shipment Tracking
Poll carrier APIs, update ERP delivery status, alert on delays before customers notice.

</div>

<div v-click class="p-2 rounded border border-green-400/30 bg-green-400/10">

### 🧾 Invoice 3-Way Match
Match PO ↔ Goods Receipt ↔ Invoice. Auto-approve clean matches, flag exceptions.

</div>

<div v-click class="p-2 rounded border border-orange-400/30 bg-orange-400/10">

### 📊 Supplier Scorecards
Aggregate on-time %, defect rates → scheduled reports to procurement.

</div>

<div v-click class="p-2 rounded border border-pink-400/30 bg-pink-400/10">

### ⚠️ Low-Stock Alerts
Real-time notifications to category managers with suggested reorder quantities.

</div>

</div>

<!--
Six concrete use cases — don't read all of them. Pick the 2-3 that resonate with this audience and tie
each back to their actual daily pain. Each click reveals one card. Auto-replenishment is the pilot.
-->

---

# Flow: Smart Auto-Replenishment

```mermaid {scale: 0.4}
flowchart LR
    A[⏰ Stock check] --> B{Below<br/>reorder point?}
    B -->|No| Z[End]
    B -->|Yes| C[Draft PO in ERP]
    C --> E{Value<br/>over limit?}
    E -->|No| F[Auto-approve]
    E -->|Yes| G[Manager approval]
    G --> F
    F --> J[Send to supplier<br/>+ update ERP]
    J --> L[📩 Notify + audit log]

    style A fill:#0d9488,color:#fff
    style G fill:#f59e0b,color:#fff
    style L fill:#22c55e,color:#fff
```

<div class="mt-3 text-xs opacity-75">
<b>Behaviour change:</b> the buyer goes from *manually checking spreadsheets daily* → *approving a ready-made PO on their phone in seconds.*
</div>

<!--
Walk the two decision diamonds: reorder point and approval limit. The real story is the behaviour change —
the buyer approves a ready-made PO on mobile instead of checking spreadsheets daily. Time saved + fewer stock-outs.
-->

---
layout: section
---

# HR Automation

<div class="mt-2 text-lg opacity-80 max-w-2xl">
Where automation is felt most by <b>people</b> — turning slow, multi-step HR processes into a smooth self-service experience.
</div>

<div class="grid grid-cols-3 gap-3 mt-8 text-xs">
  <div class="p-3 rounded border border-teal-400/30 bg-teal-400/10">
    <b>🚀 6 use cases</b><br/>onboarding to offboarding
  </div>
  <div class="p-3 rounded border border-blue-400/30 bg-blue-400/10">
    <b>🔁 2 flows</b><br/>onboarding & leave journey
  </div>
  <div class="p-3 rounded border border-purple-400/30 bg-purple-400/10">
    <b>👤 Behaviour shift</b><br/>employee & HR experience
  </div>
</div>

<div class="mt-8 text-xs opacity-60">
Up next → the use cases, then the flows, then what employees actually experience.
</div>

<!--
Transition into HR. Frame it as the area where automation is felt most by people. Preview the structure:
six use cases, two flows (onboarding + leave journey), then the employee experience.
-->

---

# HR — Use Cases

<div class="text-xs opacity-70 -mt-2 mb-2">
Six high-frequency HR processes where n8n removes manual coordination — each touches the whole employee lifecycle.
</div>

<div class="grid grid-cols-2 gap-2 mt-4">

<div v-click class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 🚀 Employee Onboarding
New hire in ERP → auto-create accounts, assign assets, schedule training, notify IT & facilities.

</div>

<div v-click class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 🌴 Leave Management
Self-service request → balance check → manager approval → ERP update → calendar sync.

</div>

<div v-click class="p-2 rounded border border-purple-400/30 bg-purple-400/10">

### 💸 Expense Claims
Submit receipt → OCR extract → policy check → approval → payroll feed.

</div>

<div v-click class="p-2 rounded border border-green-400/30 bg-green-400/10">

### 📈 Performance Cycles
Auto-trigger review forms, reminders, and consolidation on schedule.

</div>

<div v-click class="p-2 rounded border border-orange-400/30 bg-orange-400/10">

### 👋 Offboarding
Revoke access, reclaim assets, run exit checklist, final settlement — nothing forgotten.

</div>

<div v-click class="p-2 rounded border border-pink-400/30 bg-pink-400/10">

### 🎂 Engagement Nudges
Birthdays, anniversaries, document-expiry & compliance reminders, fully automated.

</div>

</div>

<!--
Six lifecycle processes, onboarding to offboarding. Onboarding is the flagship Phase-1 pilot. Offboarding
resonates strongly for security/compliance — automatic access revocation means nothing gets forgotten.
-->

---

# Flow: Employee Onboarding

```mermaid {scale: 0.6}
flowchart LR
    A[🧑 New hire<br/>in ERP] --> B[⚙️ n8n fires]
    B --> C[IT accounts · Assets<br/>Payroll · Training]
    C --> H[Notify manager<br/>+ welcome pack]
    H --> I{Ready by<br/>Day 1?}
    I -->|No| J[⏰ Escalate]
    I -->|Yes| K[✅ Complete<br/>in ERP]

    style A fill:#1e40af,color:#fff
    style B fill:#0d9488,color:#fff
    style K fill:#22c55e,color:#fff
    style J fill:#f59e0b,color:#fff
```

<div class="mt-3 text-xs opacity-75">
<b>Behaviour change:</b> HR moves from *chasing 6 departments over email* → *monitoring one dashboard that drives itself.*
</div>

<!--
Parallel tasks fan out from a single trigger (IT, assets, payroll, training all at once). The Day-1
readiness check with escalation is the key reliability point. HR monitors a dashboard instead of chasing.
-->

---

# User & Employee Behaviour

How real people's daily behaviour changes with automation in place.

<div class="mt-4">

| Persona | Before (manual) | After (automated) |
|---------|-----------------|-------------------|
| 🧑‍💼 **Employee** | Emails HR, waits, follows up | Self-service form → instant status updates |
| 👔 **Manager** | Hunts through inbox to approve | One-tap approve/reject with full context |
| 📦 **Procurement** | Checks stock manually, re-keys POs | Reviews ready-made POs, handles exceptions only |
| 🧾 **Finance** | Manual 3-way matching | Reviews only flagged mismatches |
| 🧑‍💻 **HR Ops** | Coordinates onboarding by hand | Oversees an automated checklist |
| 🛠️ **IT Admin** | Reacts to access tickets | Access provisioned/revoked automatically |

</div>

<div v-click class="mt-4 p-3 rounded bg-teal-400/10 border border-teal-400/30 text-center text-xs">
🎯 The shift: people stop doing <b>data entry & chasing</b> → they do <b>decisions & exceptions.</b>
</div>

<!--
This is the PM's priority slide — the human/behaviour angle. Walk the before/after for each persona.
Land the closing line: people move from data entry and chasing to decisions and exceptions.
-->

---

# Employee Journey — Leave Request

<div class="grid grid-cols-2 gap-8 mt-2">

<div>

### 👤 What the employee sees
<v-clicks>

1. Opens self-service form, picks dates
2. Sees live leave balance instantly
3. Submits — gets *"awaiting manager"* status
4. Receives approval notification same day
5. Calendar auto-updated, no follow-up needed

</v-clicks>

</div>

<div>

### ⚙️ What n8n does behind the scenes
<v-clicks>

1. Validates dates & checks balance via ERP API
2. Applies leave policy rules
3. Routes to the correct manager
4. Writes decision back to ERP
5. Syncs calendar, payroll & sends confirmation

</v-clicks>

</div>

</div>

<div v-click class="mt-6 p-3 rounded bg-blue-400/10 border border-blue-400/30 text-center">
The employee experiences <b>simplicity</b>; the complexity is absorbed by the orchestration layer.
</div>

<!--
Split-screen: simple for the employee, complex underneath. Reveal both columns in sync to show the contrast.
This is the UX story — all the orchestration complexity is absorbed so the employee just sees a smooth flow.
-->

---

# Integration & Data Flow Patterns

<div class="grid grid-cols-2 gap-6 mt-4">

<div>

### 📥 Inbound (ERP → n8n)
- **Webhooks** — real-time events (new hire, PO, stock change)
- **Polling** — scheduled checks where webhooks aren't available
- **Queue** — high-volume events processed reliably

</div>

<div>

### 📤 Outbound (n8n → ERP & others)
- **REST API calls** — read/write ERP records
- **Notifications** — email, Slack, Teams
- **Documents** — generate & archive PDFs

</div>

</div>

<div v-click class="mt-6">

### 🔐 Cross-cutting concerns
<div class="grid grid-cols-4 gap-3 mt-2 text-xs">
  <div class="p-3 rounded border border-white/15 bg-white/5">🔑 OAuth2 / API keys in n8n credentials vault</div>
  <div class="p-3 rounded border border-white/15 bg-white/5">📜 Full execution logs = audit trail</div>
  <div class="p-3 rounded border border-white/15 bg-white/5">🔁 Retries + error workflows</div>
  <div class="p-3 rounded border border-white/15 bg-white/5">🧪 Staging vs production environments</div>
</div>

</div>

<!--
Technical-audience slide. Inbound = webhook / poll / queue. Outbound = API calls / notifications / documents.
Cross-cutting concerns (credentials, audit logs, retries, environments) apply to every workflow.
-->

---

# Governance, Security & Reliability

<div class="grid grid-cols-3 gap-4 mt-4">

<div class="p-2 rounded border border-red-400/30 bg-red-400/10">

### 🛡️ Security
- Self-hosted — data stays in-house
- Encrypted credentials store
- Role-based access to workflows
- Least-privilege ERP service accounts

</div>

<div class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 📋 Governance
- Versioned workflows in Git
- Change approval before production
- Clear ownership per workflow
- Compliance-ready audit logs

</div>

<div class="p-2 rounded border border-green-400/30 bg-green-400/10">

### ⚙️ Reliability
- Automatic retries & dead-letter handling
- Error workflows alert the team
- Idempotent writes to the ERP
- Monitoring & uptime alerts

</div>

</div>

<div v-click class="mt-6 p-3 rounded bg-amber-400/10 border border-amber-400/30 text-center text-xs">
⚠️ <b>Human-in-the-loop</b> stays for high-value decisions — automation handles the work, people keep control.
</div>

<!--
Address the "is this safe?" objection head-on. Self-hosted, RBAC, audit logs, idempotent writes. Close on
human-in-the-loop: automation does the work, but people keep control of high-value decisions. Reassure, don't oversell.
-->

---

# Phase 1 Scope

Deliberately narrow — prove the model on **two flagship workflows** before scaling.

<div class="grid grid-cols-2 gap-6 mt-4">

<div class="p-2 rounded border border-green-400/30 bg-green-400/10">

### ✅ In Scope
- **Supply Chain:** Auto-replenishment → PO → approval
- **HR:** Employee onboarding orchestration
- Email/Slack approvals + notifications
- Read/write to ERP via existing APIs
- Execution logging & error alerts

</div>

<div class="p-2 rounded border border-red-400/30 bg-red-400/10">

### 🚫 Out of Scope (for now)
- All other workflows (Phase 2+)
- AI/OCR document parsing
- ERP UI changes or custom modules
- Multi-region / DR setup
- Mobile app

</div>

</div>

<div v-click class="mt-4 p-3 rounded bg-blue-400/10 border border-blue-400/30 text-xs">
🎯 <b>Success criteria:</b> both workflows run end-to-end in production, with &lt;1% error rate and measurable time saved over 4 weeks.
</div>

<!--
Scope discipline — this is what protects the timeline. Name the two pilot workflows clearly and be explicit
about what's OUT of scope. State the measurable success criteria so everyone agrees what "done" looks like.
-->

---

# Workflow Specification — Worked Example

Every workflow is documented in this format before build. Example: **Auto-Replenishment**.

<div class="text-xs mt-2">

| Field | Specification |
|-------|--------------|
| **Trigger** | Scheduled (hourly) stock-level check via ERP inventory API |
| **Inputs** | SKU, current qty, reorder point, preferred supplier, lead time |
| **Steps** | Check level → calc reorder qty → draft PO → route approval → send to supplier → update ERP |
| **Systems touched** | ERP (inventory, purchasing), email/Slack, supplier endpoint |
| **Approver** | Auto if &lt; limit; else Category Manager → escalate after 24h |
| **Outputs** | Approved PO in ERP, supplier notified, warehouse alerted |
| **Failure handling** | Retry 3× → dead-letter → alert procurement ops |
| **Owner** | Procurement + Automation team |

</div>

<div class="mt-2 text-xs opacity-60">Each Phase-1 workflow gets one of these — it becomes the build & test contract.</div>

<!--
Show how we document every workflow before building it. This spec becomes the build-and-test contract.
Reassures the PM and architect that we plan rigorously before automating — no cowboy automation.
-->

---

# Non-Functional Requirements

<div class="grid grid-cols-2 gap-6 mt-4 text-xs">

<div>

### 📈 Performance & Scale
- **Volume:** _e.g._ ~200 POs/day, ~30 hires/month
- **Latency:** event processed &lt; 30s
- **Throughput:** scale workers to handle peaks

### ⏱️ Availability & SLA
- **Uptime:** 99.5% target for automation layer
- **Approval SLA:** routed within minutes, escalated after 24h

</div>

<div>

### 🔐 Security & Compliance
- PII (HR) encrypted in transit & at rest
- Least-privilege ERP service accounts
- Full audit trail retained _e.g._ 12 months
- Data residency: stays on-prem / in-region

### ♻️ Reliability
- Idempotent ERP writes (no duplicates)
- Retries + dead-letter for every workflow

</div>

</div>

<div class="mt-3 text-xs opacity-60">Italic values are placeholders — replace with your real numbers.</div>

<!--
The non-functional targets. IMPORTANT: the italic numbers are placeholders — replace with real volume and
SLA figures before presenting. Flag PII/compliance handling for HR data, since that draws the most scrutiny.
-->

---

# Risks & Mitigations

<div class="text-xs mt-2">

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **ERP API can't push webhooks** | Forces polling, adds latency | Start with polling (Option A); confirm webhook support early |
| **ERP API rate limits** | Throttled / failed calls | Batch + backoff; queue mode to smooth load |
| **Duplicate actions on retry** | Double POs / accounts | Idempotency keys on every write |
| **Staff don't adopt** | Value not realized | Involve users early; keep approvals in tools they already use |
| **Single point of failure (pilot)** | Downtime | Plan migration to queue mode (Option B) |
| **Scope creep** | Delays pilot | Strict Phase-1 scope; backlog for the rest |

</div>

<!--
Shows we've thought about what can go wrong. The top risk is whether the ERP supports webhooks — mitigated
by starting with polling. Adoption risk is mitigated by keeping approvals in tools staff already use.
-->

---

# Dependencies & Assumptions

<div class="grid grid-cols-2 gap-6 mt-4">

<div>

### 🔗 Dependencies
- ERP exposes **documented, stable APIs** for inventory, purchasing & HR
- ERP service account with required permissions
- Access to email/Slack/Teams for approvals
- Infra to host n8n (Docker host / VM / cluster)

</div>

<div>

### 📌 Key Assumptions
- ERP remains the **system of record** (n8n never owns data)
- API endpoints exist for every read/write we need
- Business owners available to define rules & approve flows
- Network connectivity between n8n and ERP is reliable

</div>

</div>

<div v-click class="mt-4 p-3 rounded bg-amber-400/10 border border-amber-400/30 text-xs text-center">
⚠️ <b>Biggest dependency:</b> the ERP API surface. Validate it in week 1 — it shapes which architecture (A/B/C) is feasible.
</div>

<!--
Make assumptions explicit so there are no surprises later. Hammer the single biggest dependency: the ERP API
surface (what it can read/write, whether it pushes events). We validate this in week 1 — it decides A vs B vs C.
-->

---

# Cost, Team & Ownership

<div class="grid grid-cols-3 gap-4 mt-4 text-xs">

<div class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 💰 Cost
- n8n: **self-hosted (free)** core, or paid cloud/enterprise
- Infra: 1 small VM (pilot) → cluster (scale)
- No per-workflow licensing

</div>

<div class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 👥 Team
- Automation/workflow developer
- ERP API / integration owner
- Business analyst (rules)
- Ops (monitoring, support)

</div>

<div class="p-2 rounded border border-purple-400/30 bg-purple-400/10">

### 🧭 Ownership
- Each workflow has a **named owner**
- Workflows versioned in Git
- Change approval before prod
- Runbook for failures

</div>

</div>

<div class="mt-4 text-xs opacity-70 text-center">
Lean to start: a small cross-functional squad can deliver the Phase-1 pilot.
</div>

<!--
n8n core is free and self-hosted — strong low-cost story. A lean cross-functional squad can deliver the pilot.
Every workflow has a named owner plus a runbook — this answers the inevitable "who maintains all this?" question.
-->

---

# Implementation Roadmap

```mermaid {scale: 0.75}
timeline
    title Phased Rollout
    Phase 1<br>Foundation : Deploy n8n : Connect ERP API : Pilot
    Phase 2<br>Supply Chain : Replenishment : PO approvals : Invoice match
    Phase 3<br>HR : Onboarding : Leave & expenses : Offboarding
    Phase 4<br>Scale : Dashboards : AI parsing : Org-wide
```

<div class="grid grid-cols-4 gap-3 mt-6 text-xs text-center">
  <div v-click class="p-2 rounded bg-teal-400/10 border border-teal-400/30">Weeks 1–3<br/><b>Prove it works</b></div>
  <div v-click class="p-2 rounded bg-blue-400/10 border border-blue-400/30">Weeks 4–8<br/><b>SCM value</b></div>
  <div v-click class="p-2 rounded bg-purple-400/10 border border-purple-400/30">Weeks 9–12<br/><b>HR value</b></div>
  <div v-click class="p-2 rounded bg-green-400/10 border border-green-400/30">Ongoing<br/><b>Scale & optimize</b></div>
</div>

<!--
Four phases over ~12 weeks, then ongoing. Phase 1 proves the model; Supply Chain and HR value follow.
Adjust the week numbers to the real plan before presenting — these are indicative, not committed dates.
-->

---

# Expected Business Impact

<div class="grid grid-cols-2 gap-6 mt-4">

<div>

### 📊 Measurable Outcomes
| Metric | Baseline | Target |
|--------|----------|--------|
| Manual data-entry hrs/wk | _measure_ | ↓ 70% |
| Approval cycle time | 2–3 days | &lt; 4 hrs |
| Onboarding time-to-ready | _measure_ | ↓ 50% |
| Stock-out incidents/mo | _measure_ | ↓ 40% |
| Invoice exception catch | reactive | proactive |

<div class="text-xs opacity-60 mt-1">Capture baselines in week 1 to prove the delta.</div>

</div>

<div>

### 💚 Qualitative Wins
<v-clicks>

- Staff focus on decisions, not data entry
- Fewer errors & missed steps
- Faster, more consistent employee experience
- Full visibility & audit trail
- A platform that grows with new use cases

</v-clicks>

</div>

</div>

<!--
Tie everything back to value. Stress capturing baselines in week 1 so we can prove the delta later. Don't
undersell the qualitative wins — staff satisfaction, fewer errors, and a reusable platform compound over time.
-->

---
layout: center
class: text-center
---

# Key Takeaways

<div class="grid grid-cols-3 gap-6 mt-8 text-left">

<div v-click class="p-2 rounded border border-teal-400/30 bg-teal-400/10">

### 🧩 Augment, don't replace
n8n sits beside the ERP and orchestrates the work around it.

</div>

<div v-click class="p-2 rounded border border-blue-400/30 bg-blue-400/10">

### 🔁 One pattern, many wins
Same event-driven model powers both Supply Chain & HR.

</div>

<div v-click class="p-2 rounded border border-green-400/30 bg-green-400/10">

### 👥 People do better work
Automation removes the busywork; humans keep the decisions.

</div>

</div>

<!--
The three things to leave them with: augment (don't replace) the ERP, one pattern powers many wins, and
people do better work. Repeat crawl-walk-run if useful, then move to the close.
-->

---
layout: center
class: text-center
---

# Thank You

<div class="mt-6 text-lg opacity-80">
Let's automate the work — and free our people for the decisions that matter.
</div>

<div class="mt-8 flex justify-center gap-6 text-xs opacity-60">
  <span>Supply Chain</span>
  <span>·</span>
  <span>HR</span>
  <span>·</span>
  <span>Powered by n8n + ERP API</span>
</div>

<div class="abs-br m-6 text-xs opacity-50">
Questions & discussion welcome
</div>

<!--
Open the floor. Anticipate the likely questions: which ERP, does it support webhooks, what's the cost,
how secure is it, and the timeline. Keep the Architecture Comparison slide handy to jump back to.
-->
