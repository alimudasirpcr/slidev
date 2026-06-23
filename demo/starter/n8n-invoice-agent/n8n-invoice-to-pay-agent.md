---
theme: default
title: "Build an Autonomous Invoice-to-Pay Agent in n8n"
info: |
  ## Build an Autonomous Invoice-to-Pay Agent in n8n
  A lengthy, practical course. We build the real workflow node-by-node — and teach the
  agentic-AI concept behind every node as we drop it (triggers, structured output, the
  agent loop, tools, memory, guardrails, human-in-the-loop, feedback). Concrete stack:
  Gmail · OpenAI · Postgres · Slack · QuickBooks · payment HTTP API.
class: wb-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Inter
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="wb-pill">n8n · Agentic AI · hands-on build</div>

<div class="wb-display mt-5" style="font-size:78px">Invoice-to-Pay <span class="wb-pink">Agent</span></div>

<div class="wb-lead mt-3">we build the real n8n workflow — node by node — and learn the theory <b style="color:var(--wb-ink)">as we wire each one</b></div>

<div v-click class="wb-flow mt-8">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Email</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-check-fat-fill /></div><div><div class="nm">Approve</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-credit-card-fill /></div><div><div class="nm">Pay</div></div></div>
</div>

<div v-click class="wb-small mt-7" style="color:var(--wb-dim)">an invoice lands in an inbox → it gets read, checked, approved, and paid — with no human touching a keyboard (unless we tell it to)</div>

<!--
Welcome. We're going to build a real, working autonomous Invoice-to-Pay agent in n8n — the kind of thing finance teams actually want. And the way we'll do it is hands-on: we build the workflow node by node, and every single time we drop a node on the canvas, I'll teach you the agentic-AI concept behind it. Theory and practice, together. Here's the finished shape: an invoice email comes in, an AI agent reads and checks it, a human approves if needed, and it gets paid — no one touching a keyboard unless we want them to. Let's build it.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>The problem</div>

<h1>Why "Invoice-to-Pay" hurts</h1>

<div class="grid grid-cols-2 gap-7 mt-7" style="max-width:1180px;margin-left:auto;margin-right:auto">
<div class="el-card">
<div class="hd"><ph-clock-countdown-fill class="wb-coral" /> the manual way</div>
<div style="font-size:25px;line-height:1.45">open email → download PDF → type numbers into the system → find the PO → check it matches → chase an approver → schedule payment. <b>Per invoice.</b></div>
</div>
<div v-click class="el-card">
<div class="hd"><ph-warning-fill class="wb-amber" /> what goes wrong</div>
<div style="font-size:25px;line-height:1.45">typos, <b>duplicate payments</b>, missed due dates, no audit trail, and approvers buried in email.</div>
</div>
</div>

<div v-click class="wb-lead mt-7" style="font-size:30px">This is repetitive, rule-heavy, and multi-step — the <span class="wb-pink">perfect</span> job for an agent.</div>

<!--
First, why this problem? The manual Invoice-to-Pay process is brutal. For every invoice, someone opens an email, downloads a PDF, types the numbers into the accounting system, finds the matching purchase order, checks it all lines up, chases an approver, and schedules payment. Multiply that by hundreds of invoices. And it's error-prone: typos, duplicate payments, missed due dates, no audit trail. It's repetitive, rule-heavy, and multi-step — which is exactly the kind of job an agent is built for.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>Script vs Agent</div>

<h1>Why an <span class="wb-pink">agent</span>, not just a script</h1>

<div class="el-compare mt-7" style="max-width:1160px;margin-left:auto;margin-right:auto">
<div class="el-compare-card no">
<div class="badge"><span class="mk">~</span>A PLAIN SCRIPT</div>
<div class="el-body">great when every invoice looks identical. Breaks the moment a layout changes, a field is missing, or something looks "off".</div>
</div>
<div v-click class="el-compare-card yes">
<div class="badge"><span class="mk">✓</span>AN AGENT</div>
<div class="el-body"><b>reads</b> messy invoices, <b>reasons</b> about edge cases, <b>uses tools</b> to check facts, and <b>asks a human</b> when unsure.</div>
</div>
</div>

<div v-click class="wb-small mt-7" style="color:var(--wb-dim)">rule of thumb: predictable &amp; identical → script · messy &amp; judgment-y → agent</div>

<!--
Now, an honest question: why an agent and not just a plain script? If every invoice looked exactly the same, a script would be fine. But the second a vendor changes their layout, or a field is missing, or something looks off, a rigid script breaks. An agent is different: it reads messy invoices, reasons about edge cases, uses tools to check facts, and — crucially — asks a human when it's unsure. Rule of thumb: predictable and identical, use a script; messy and judgment-heavy, use an agent. Invoices are firmly in agent territory.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>The blueprint</div>

<h1>The workflow we'll build</h1>

<div class="wb-canvas mt-5">
<div class="wb-flow">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail</div><div class="sub">trigger</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-funnel-fill /></div><div><div class="nm">IF</div><div class="sub">has PDF?</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node"><div class="ico"><ph-file-pdf-fill /></div><div><div class="nm">Extract</div><div class="sub">from file</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div><div class="sub">→ JSON</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node data"><div class="ico"><ph-database-fill /></div><div><div class="nm">Postgres</div><div class="sub">find PO</div></div></div>
</div>
<div class="wb-flow mt-5">
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div><div class="sub">check &amp; decide</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-check-fat-fill /></div><div><div class="nm">Approval</div><div class="sub">Slack</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node"><div class="ico"><ph-receipt-fill /></div><div><div class="nm">QuickBooks</div><div class="sub">post bill</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-credit-card-fill /></div><div><div class="nm">Pay</div><div class="sub">HTTP</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-bell-fill /></div><div><div class="nm">Notify</div><div class="sub">+ log</div></div></div>
</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)">16 nodes total. We'll add them one at a time — and learn the concept behind each.</div>

<!--
Here's the blueprint — the whole workflow on the canvas. Top row: a Gmail trigger fires when an invoice arrives, an IF node checks there's a PDF, an Extract node reads the file, OpenAI turns it into clean JSON, and Postgres looks up the purchase order. Bottom row: the AI Agent checks everything and decides, a Slack approval step handles anything risky, QuickBooks posts the bill, an HTTP node pays it, and a final node notifies and logs. Sixteen nodes in total. Don't worry about the size — we'll add them one at a time, and learn the concept behind each one as we go.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>The stack</div>

<h1>The real tools we'll wire up</h1>

<div class="grid grid-cols-3 gap-4 mt-7" style="max-width:1200px;margin-left:auto;margin-right:auto">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail</div><div class="sub">invoices arrive</div></div></div>
<div v-click class="wb-node ai"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div><div class="sub">read + reason</div></div></div>
<div v-click class="wb-node data"><div class="ico"><ph-database-fill /></div><div><div class="nm">Postgres</div><div class="sub">POs + audit log</div></div></div>
<div v-click class="wb-node warn"><div class="ico"><ph-chat-circle-dots-fill /></div><div><div class="nm">Slack</div><div class="sub">human approval</div></div></div>
<div v-click class="wb-node"><div class="ico"><ph-receipt-fill /></div><div><div class="nm">QuickBooks</div><div class="sub">accounting</div></div></div>
<div v-click class="wb-node ok"><div class="ico"><ph-credit-card-fill /></div><div><div class="nm">Payment API</div><div class="sub">HTTP Request</div></div></div>
</div>

<div v-click class="wb-small mt-7" style="color:var(--wb-dim)">all are first-class n8n nodes — swap any for your own (Outlook, Anthropic, MySQL, Teams, Xero…)</div>

<!--
And here's the concrete stack we'll wire up. Gmail, where invoices arrive. OpenAI, to read and reason about them. Postgres, holding our purchase orders and the audit log. Slack, for human approvals. QuickBooks, our accounting system. And a payment API we'll call over HTTP. Every one of these is a built-in n8n node. And the beauty is they're swappable — if you use Outlook, Anthropic, MySQL, Teams, or Xero, the shape of the workflow is identical. Let's learn just enough n8n to start.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>n8n 101</div>

<h1>What is n8n?</h1>

<div class="wb-lead mt-4" style="font-size:32px">A visual <b style="color:var(--wb-ink)">workflow automation</b> tool. You drag <span class="wb-pink">nodes</span> onto a canvas and connect them — each node does one job, data flows left to right.</div>

<div v-click class="wb-flow mt-9">
<div class="wb-node trigger"><div class="ico"><ph-lightning-fill /></div><div><div class="nm">trigger</div><div class="sub">starts it</div></div></div>
<div class="wb-wire"></div>
<div class="wb-node"><div class="ico"><ph-gear-fill /></div><div><div class="nm">do a thing</div></div></div>
<div class="wb-wire"></div>
<div class="wb-node ok"><div class="ico"><ph-flag-fill /></div><div><div class="nm">result</div></div></div>
</div>

<div v-click class="wb-small mt-9" style="color:var(--wb-dim)">no servers to manage, runs your logic on a schedule or an event · think "Zapier with superpowers + AI"</div>

<!--
So, n8n. It's a visual workflow-automation tool. Instead of writing one big program, you drag nodes onto a canvas and connect them with lines. Each node does exactly one job, and data flows from left to right, node to node. Every workflow starts with a trigger — the thing that kicks it off — then a series of nodes that each do a thing, ending in some result. If you've heard of Zapier, think Zapier with superpowers and real AI built in. No servers to babysit; it runs your logic on a schedule or an event. Now let's learn the four things you must understand to read any n8n workflow.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>n8n 101 · concept 1</div>

<h1>Anatomy of a node</h1>

<div class="grid grid-cols-2 gap-8 mt-6 items-center">
<div class="flex justify-center">
<div class="wb-node ai" style="transform:scale(1.25)"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div><div class="sub">Message a model</div></div></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card"><div style="font-size:25px"><b>Trigger node</b> — has no input, only an output. It <b>starts</b> the run (an email, a schedule, a webhook).</div></div>
<div v-click class="el-card"><div style="font-size:25px"><b>Action node</b> — takes input on the left, does its job, sends output on the right.</div></div>
</div>
</div>

<div v-click class="wb-theory mt-7"><ph-graduation-cap-fill /> THEORY · every agent step is a node — "perceive", "think", "act" all become nodes</div>

<!--
Concept one: the anatomy of a node. A node is a single step. There are two kinds. A trigger node has no input — only an output. It's what starts the workflow: an incoming email, a schedule, a webhook. An action node takes input on its left, does its job, and passes output out its right. That's it. And here's the theory hook to carry through the whole course: every step of an agent — perceiving, thinking, acting — becomes a node on this canvas. The workflow IS the agent.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>n8n 101 · concept 2</div>

<h1>Connectors = data flow</h1>

<div class="wb-canvas mt-5 flex justify-center items-center" style="gap:0">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail</div></div></div>
<div class="wb-wire" style="width:120px"></div>
<div class="wb-node ai"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div></div></div>
</div>

<div v-click class="wb-lead mt-7" style="font-size:30px">The line isn't decoration — it's the <span class="wb-pink">pipe the data travels through</span>. Output of the left node becomes input of the right.</div>

<div v-click class="wb-theory mt-7"><ph-graduation-cap-fill /> THEORY · connectors are how an agent's output feeds its next step — the loop is just nodes wired back around</div>

<!--
Concept two: connectors — those lines between nodes. This is the part beginners overlook: the line is not decoration. It is the pipe the data travels through. Whatever comes out of the left node becomes the input of the right node. Connect Gmail to OpenAI, and the email flows into OpenAI. That's the entire model of how data moves. And the theory: connectors are exactly how an agent's output feeds its next step. Later, when we build the agent loop, the loop is literally just nodes wired back around to feed themselves.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>n8n 101 · concept 3</div>

<h1>Data is a list of <span class="wb-pink">items</span></h1>

<div class="wb-code mt-5" style="max-width:1000px">
<div><span class="c">// every node passes an array of items (JSON)</span></div>
<div>[ { <span class="k">"json"</span>: { <span class="k">"from"</span>: <span class="s">"billing@acme.com"</span>, <span class="k">"amount"</span>: <span class="n">4250</span> } },</div>
<div>&nbsp;&nbsp;{ <span class="k">"json"</span>: { <span class="k">"from"</span>: <span class="s">"ap@globex.com"</span>, <span class="k">"amount"</span>: <span class="n">980</span> } } ]</div>
</div>

<div v-click class="wb-lead mt-6" style="font-size:28px">Each node runs <b style="color:var(--wb-ink)">once per item</b>. Two invoices in → the node runs twice. This is why n8n scales without loops.</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · "items" = the agent's working memory for this run — the data on the desk right now</div>

<!--
Concept three: data. In n8n, data is always a list of items, and each item is just JSON. Here, two invoices arrived, so we have two items, each with a from-address and an amount. The key behavior: a node runs once per item automatically. Two invoices in, and the node runs twice — you almost never write a loop. And the theory tie-in: these items are the agent's working memory for this run. It's the data sitting on the desk right now, being passed from step to step.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>n8n 101 · concept 4</div>

<h1>Expressions, credentials, runs</h1>

<div class="grid grid-cols-3 gap-5 mt-7">
<div class="el-card"><div class="hd"><ph-brackets-curly-fill class="wb-pink" /> Expressions</div><div style="font-size:23px">pull data from earlier nodes: <br><code>&#123;&#123; $json.amount &#125;&#125;</code></div></div>
<div v-click class="el-card"><div class="hd"><ph-key-fill class="wb-pink" /> Credentials</div><div style="font-size:23px">API keys/logins stored <b>once, encrypted</b> — never in the node itself.</div></div>
<div v-click class="el-card"><div class="hd"><ph-play-fill class="wb-pink" /> Executions</div><div style="font-size:23px">each run is logged — click any node to see the exact data it produced.</div></div>
</div>

<div v-click class="wb-small mt-8" style="color:var(--wb-dim)">that's all the n8n you need — now we build, node by node</div>

<!--
Concept four, three quick essentials. Expressions: the double-curly-brace syntax that pulls data from earlier nodes — like get-the-amount from the JSON. Credentials: your API keys and logins, stored once and encrypted, never pasted into a node — so you connect to Gmail or OpenAI safely. And executions: every run is logged, and you can click any node to see the exact data it produced — that's your debugger. That's genuinely all the n8n you need to know. From here on, we build — node by node.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 1 · the trigger</div>

<h1>① Gmail Trigger</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node trigger" style="transform:scale(1.2)"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail Trigger</div><div class="sub">On message received</div></div></div>
<div class="wb-lead" style="font-size:27px">the workflow <b style="color:var(--wb-ink)">wakes up</b> the moment an invoice email lands</div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px">
<div style="font-size:25px;line-height:1.45">A <b>trigger</b> is the agent's <b>"perceive"</b> step — its senses. Nothing happens until the world pokes it. Here, the poke is a new email.</div>
</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · agents are event-driven — they sit idle until something happens, then act</div>

<!--
Node one — and it's a trigger. The Gmail Trigger node. Its whole job: wake the workflow the instant an invoice email lands in the inbox. In agent terms, the trigger is the perceive step — the agent's senses. And notice the pattern: nothing happens until the world pokes it. The agent sits idle until a new email arrives. That's a core truth about agents — they're event-driven. They don't run constantly; they wait for something to happen, then spring into action.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 1 · config</div>

<h1>Gmail Trigger — settings</h1>

<div class="grid grid-cols-2 gap-7 mt-5 items-start">
<div class="wb-panel">
<div class="ph">Gmail Trigger · parameters</div>
<div class="wb-field"><span class="lbl">Credential</span><span class="val">Gmail (OAuth2)</span></div>
<div class="wb-field"><span class="lbl">Event</span><span class="val">Message Received</span></div>
<div class="wb-field"><span class="lbl">Filters › Label</span><span class="val">INBOX/Invoices</span></div>
<div class="wb-field"><span class="lbl">Poll interval</span><span class="val"><span class="x">every 1 min</span></span></div>
<div class="wb-field"><span class="lbl">Download attachments</span><span class="val"><span class="x">ON</span></span></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card"><div style="font-size:24px"><b>Label filter</b> = only emails in the <i>Invoices</i> label fire it. Keep the agent focused.</div></div>
<div v-click class="el-card"><div style="font-size:24px"><b>Download attachments ON</b> → the PDF rides along as <b>binary</b> on the item.</div></div>
</div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">connector out → next node receives the email + the attached PDF</div>

<!--
Let's configure it. First, the credential — your Gmail account, connected once via OAuth so we never store a password. Event: message received. Then a label filter — we only fire on emails in an "Invoices" label, so the agent isn't triggered by every newsletter. Poll interval: check every minute. And critically, Download attachments: ON — that pulls the PDF along with the email as binary data attached to the item. The output connector then hands the next node the email and its PDF. One node down.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 2 · the gate</div>

<h1>② IF — does it have a PDF?</h1>

<div class="wb-canvas mt-5 flex justify-center items-center">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-funnel-fill /></div><div><div class="nm">IF</div><div class="sub">has PDF?</div></div></div>
<div class="flex flex-col gap-2 ml-3">
<span class="wb-chip green">true → continue</span>
<span class="wb-chip">false → stop</span>
</div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:25px">An <b>IF node</b> has <b>two output connectors</b>: <span class="wb-green">true</span> and <span class="wb-dim">false</span>. Items take one path or the other — your first <b>branch</b>.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · guardrail #1 — never let the agent act on garbage input. Validate before you reason.</div>

<!--
Node two: an IF node, our first gate. Not every email in that label will actually have an invoice PDF — some are replies, some are spam. So the IF node asks a yes-or-no question: does this email have a PDF attachment? An IF node has two output connectors — a true path and a false path — and each item flows down exactly one. This is your first branch in the workflow. And the theory: this is guardrail number one. Never let an agent reason about garbage input. Validate first, reason second. If there's no PDF, we stop right here.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 2 · config</div>

<h1>IF — the condition</h1>

<div class="wb-panel mt-5" style="max-width:1000px">
<div class="ph">IF · conditions</div>
<div class="wb-field"><span class="lbl">Value 1</span><span class="val">&#123;&#123; $binary.attachment_0.fileType &#125;&#125;</span></div>
<div class="wb-field"><span class="lbl">Operation</span><span class="val">equals</span></div>
<div class="wb-field"><span class="lbl">Value 2</span><span class="val"><span class="x">pdf</span></span></div>
</div>

<div v-click class="wb-small mt-6" style="color:var(--wb-dim)">expression <code>&#123;&#123; $binary… &#125;&#125;</code> reads the attachment's type · only PDFs pass to the <span class="wb-green">true</span> branch</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · cheap deterministic checks first, expensive AI later — don't pay a model to reject junk</div>

<!--
Configuring the IF is simple. Value one is an expression reading the attachment's file type. Operation: equals. Value two: pdf. So only items whose attachment is actually a PDF flow down the true branch; everything else takes the false branch and stops. And here's a money-saving theory point: do your cheap, deterministic checks first, and your expensive AI calls later. There's no reason to pay an AI model to read an email that doesn't even have an invoice attached. Filter junk with simple logic; save the brain for real work.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 3 · read the file</div>

<h1>③ Extract from File</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node" style="transform:scale(1.15)"><div class="ico"><ph-file-pdf-fill /></div><div><div class="nm">Extract from File</div><div class="sub">PDF → text</div></div></div>
<div class="wb-lead" style="font-size:26px">turn the PDF <b style="color:var(--wb-ink)">binary</b> into raw text the model can read</div>
</div>

<div class="grid grid-cols-2 gap-6 mt-7">
<div v-click class="el-card"><div class="hd"><ph-file-fill class="wb-blue" /> binary vs JSON</div><div style="font-size:23px">the PDF arrived as <b>binary</b> (raw bytes). Models read <b>text</b>, so we extract first.</div></div>
<div v-click class="el-card"><div class="hd"><ph-scan-fill class="wb-blue" /> scanned invoice?</div><div style="font-size:23px">image-only PDF → add an <b>OCR</b> step (or use a vision model) to get text.</div></div>
</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · "perceive" often needs pre-processing — get clean text before the model thinks</div>

<!--
Node three: Extract from File. The PDF showed up as binary — raw bytes — but a language model reads text. So this node pulls the text out of the PDF. Quick note: if your invoices are scanned images rather than real PDFs, the text isn't in there, so you'd add an OCR step, or feed the image to a vision-capable model instead. Theory: the perceive step often needs pre-processing. Before the agent can think, you usually have to hand it clean, readable text. Garbage in, garbage out — so we clean the input first.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 4 · the first AI call</div>

<h1>④ OpenAI — read the invoice</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node ai" style="transform:scale(1.15)"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div><div class="sub">Message a Model</div></div></div>
<div class="wb-lead" style="font-size:26px">turn messy invoice text into <b style="color:var(--wb-ink)">clean, structured data</b></div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:25px;line-height:1.45">This is the agent's first bit of <b>understanding</b>. The same prompt works whether the invoice is from Acme or Globex — the model <b>adapts to any layout</b>. That's the superpower a script never had.</div></div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · an LLM is a flexible parser — it reads intent, not fixed positions</div>

<!--
Node four — our first AI call: the OpenAI node, set to "Message a Model." Its job is to turn the messy invoice text into clean, structured data. This is the agent's first moment of understanding. And here's why it beats a script: the same prompt works whether the invoice came from Acme or Globex, with totally different layouts. The model adapts. Theory: a language model is a flexible parser. It reads intent and meaning, not fixed positions on a page. That flexibility is exactly what lets one workflow handle a thousand different invoice formats.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 4 · structured output</div>

<h1>Force it to return <span class="wb-pink">JSON</span></h1>

<div class="wb-code mt-4" style="max-width:1020px">
<div><span class="c">// we don't want prose — we want this exact shape:</span></div>
<div>{ <span class="k">"vendor"</span>: <span class="s">"Acme Corp"</span>, <span class="k">"invoice_no"</span>: <span class="s">"INV-2042"</span>,</div>
<div>&nbsp;&nbsp;<span class="k">"po_number"</span>: <span class="s">"PO-7781"</span>, <span class="k">"amount"</span>: <span class="n">4250.00</span>,</div>
<div>&nbsp;&nbsp;<span class="k">"currency"</span>: <span class="s">"USD"</span>, <span class="k">"due_date"</span>: <span class="s">"2026-07-15"</span> }</div>
</div>

<div v-click class="wb-panel mt-5" style="max-width:1020px">
<div class="wb-field"><span class="lbl">Output Content as JSON</span><span class="val"><span class="x">ON</span></span></div>
<div class="wb-field"><span class="lbl">Output Parser</span><span class="val">Structured (schema)</span></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">structured output</b> — pin the model to a schema so the next node can trust the shape</div>

<!--
Now the most important setting on this node: structured output. We don't want the model to reply in paragraphs — we want this exact JSON shape every time: vendor, invoice number, PO number, amount, currency, due date. So we turn on "output content as JSON" and attach a structured output parser with that schema. Theory — and this is a term you'll use constantly: structured output. You pin the model to a schema so that every downstream node can trust the shape of the data. No surprises, no parsing prose. The model must return valid JSON matching your fields, or it's asked to try again.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 4 · why it matters</div>

<h1>Structured output = <span class="wb-pink">function calling</span> discipline</h1>

<div class="el-compare mt-6" style="max-width:1140px;margin-left:auto;margin-right:auto">
<div class="el-compare-card no">
<div class="badge"><span class="mk">X</span>FREE-TEXT</div>
<div class="el-body">"The invoice from Acme is $4,250, due mid-July…" — now <b>you</b> have to parse it. Brittle.</div>
</div>
<div v-click class="el-compare-card yes">
<div class="badge"><span class="mk">✓</span>SCHEMA</div>
<div class="el-body">clean keys &amp; types the workflow reads directly with <code>&#123;&#123; $json.amount &#125;&#125;</code>.</div>
</div>
</div>

<div v-click class="wb-small mt-7" style="color:var(--wb-dim)">same idea that powers <b style="color:var(--wb-ink)">tools</b>: the model emits structured calls, your system runs them</div>

<!--
Why does structured output matter so much? Compare the two. Free-text: the invoice from Acme is forty-two fifty, due mid-July — and now you have to parse that sentence with fragile string code. Schema: clean keys and types the workflow reads directly, like get-the-amount. Same reliability, zero parsing. And here's the connection that unlocks everything later: this is the exact same mechanism that powers tools and function calling. The model emits structured output — a clean JSON call — and your system runs it. Master structured output, and tool use is just the next step.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 5 · tidy up</div>

<h1>⑤ Edit Fields (Set)</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node" style="transform:scale(1.15)"><div class="ico"><ph-pencil-simple-fill /></div><div><div class="nm">Edit Fields</div><div class="sub">Set</div></div></div>
<div class="wb-lead" style="font-size:26px">normalize the data into one clean item for the rest of the flow</div>
</div>

<div class="wb-panel mt-6" style="max-width:1040px">
<div class="ph">Edit Fields · set</div>
<div class="wb-field"><span class="lbl">invoice_id</span><span class="val">&#123;&#123; $json.vendor &#125;&#125;-&#123;&#123; $json.invoice_no &#125;&#125;</span></div>
<div class="wb-field"><span class="lbl">amount_cents</span><span class="val">&#123;&#123; $json.amount * 100 &#125;&#125;</span></div>
<div class="wb-field"><span class="lbl">received_at</span><span class="val">&#123;&#123; $now &#125;&#125;</span></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · a clean, predictable data shape now prevents a hundred bugs downstream</div>

<!--
Node five: Edit Fields, sometimes called the Set node. It's housekeeping, but important housekeeping. We build a clean, stable item: a unique invoice ID by combining vendor and invoice number; the amount converted to integer cents — because storing money as a float is how you create rounding bugs and accidental overpayments; and a received-at timestamp. Theory: a clean, predictable data shape right here prevents a hundred bugs downstream. Every later node — the database, the agent, the payment — can rely on these exact fields existing.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 6 · give it knowledge</div>

<h1>⑥ Postgres — find the PO</h1>

<div class="wb-canvas mt-4 flex justify-center items-center">
<div class="wb-node ai"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node"><div class="ico"><ph-pencil-simple-fill /></div><div><div class="nm">Set</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node data"><div class="ico"><ph-database-fill /></div><div><div class="nm">Postgres</div><div class="sub">SELECT … PO</div></div></div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:25px">The model knows English — not <b>your</b> purchase orders. So we fetch the matching PO from the database and hand it over.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · grounding — give the agent <b style="color:var(--wb-purple)">your facts</b> instead of letting it guess (the seed of RAG)</div>

<!--
Node six: Postgres. The model is brilliant at language, but it has no idea what your company's purchase orders are. So we query the database for the PO that matches this invoice's PO number, and hand that real data to the agent. Theory: this is grounding — giving the agent your facts instead of letting it guess. An ungrounded agent will happily hallucinate that a PO exists. A grounded one checks. This look-up-then-reason pattern is the seed of RAG, retrieval-augmented generation, which you'll meet everywhere in agent design.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 6 · config</div>

<h1>Postgres — the query</h1>

<div class="wb-panel mt-5" style="max-width:1040px">
<div class="ph">Postgres · execute query</div>
<div class="wb-field"><span class="lbl">Credential</span><span class="val">Postgres (AP database)</span></div>
<div class="wb-field"><span class="lbl">Operation</span><span class="val">Execute Query</span></div>
</div>

<div class="wb-code mt-4" style="max-width:1040px">
<div><span class="k">SELECT</span> * <span class="k">FROM</span> purchase_orders</div>
<div><span class="k">WHERE</span> po_number = <span class="s">'&#123;&#123; $json.po_number &#125;&#125;'</span>;</div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)"><b style="color:var(--wb-ink)">Parameterize</b> in production (<code>$1</code>, query params) — never paste raw user data into SQL · injection risk</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · the database is a <b style="color:var(--wb-purple)">tool</b> — but a dumb one runs fixed SQL; soon the AGENT will choose when to call it</div>

<!--
The Postgres config: pick the credential for your accounts-payable database, set operation to Execute Query, and write a SELECT that finds the purchase order by PO number, using an expression to drop in the value. One production warning: parameterize your queries — use query parameters, never paste raw model output straight into SQL, or you've opened the door to injection. Theory: right now the database is a tool, but a dumb tool — it runs a fixed query every time. In just a moment, the AI Agent will be able to decide for itself when to call this tool. That's the leap from automation to agent.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>Node 7 · the heart ⭐</div>

<div class="wb-display mt-2" style="font-size:64px">The <span class="wb-purple">AI Agent</span> node</div>

<div class="flex justify-center mt-7">
<div class="wb-node ai" style="transform:scale(1.4)"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div><div class="sub">Tools Agent</div></div></div>
</div>

<div v-click class="wb-lead mt-9" style="font-size:30px">everything so far was setup. <b style="color:var(--wb-ink)">This</b> node thinks, chooses tools, and decides what to do with the invoice.</div>

<!--
Node seven — the heart of the whole course: the AI Agent node. Everything we built so far was setup: we caught the email, read the PDF, structured the data, pulled the matching PO. All of that just fed this one node. The AI Agent is different from the simple OpenAI node we used earlier. That one answered a single question and stopped. This one thinks, chooses which tools to use, calls them, looks at the results, and decides what to do with the invoice. This is where automation becomes an agent. Let's open it up.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · the agent loop</div>

<h1>What the agent does inside</h1>

<div class="wb-flow mt-7">
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">THINK</div><div class="sub">what next?</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-wrench-fill /></div><div><div class="nm">ACT</div><div class="sub">call a tool</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-eye-fill /></div><div><div class="nm">OBSERVE</div><div class="sub">read result</div></div></div>
<div v-click class="wb-wire short"></div>
<div v-click class="wb-node"><div class="ico"><ph-arrows-clockwise-fill /></div><div><div class="nm">REPEAT</div><div class="sub">until done</div></div></div>
</div>

<div v-click class="el-card mt-7" style="max-width:1080px"><div style="font-size:24px">n8n runs this loop <b>for you</b>. The agent keeps calling tools and re-thinking until it has an answer — then it outputs a decision.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">the agent loop</b> — think → act → observe → repeat. The one idea behind every agent.</div>

<!--
So what actually happens inside that node? The agent loop. The agent thinks about what to do next. It acts by calling a tool. It observes the result that comes back. And it repeats — thinking again with that new information — until it has what it needs. The beautiful part: n8n runs this loop for you automatically. You don't wire the loop by hand; the AI Agent node keeps calling tools and re-thinking on its own, then outputs a final decision. This — think, act, observe, repeat — is the single most important idea in all of agentic AI. Every agent, everywhere, is some version of this loop.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · sub-node 1</div>

<h1>The brain: <span class="wb-purple">Chat Model</span></h1>

<div class="flex flex-col items-center mt-5">
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div></div></div>
<div class="wb-aiwire"></div>
<div class="wb-node sub"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI Chat Model</div></div></div>
</div>

<div v-click class="el-card mt-6" style="max-width:1040px"><div style="font-size:24px">The Chat Model attaches to the agent through a <b style="color:var(--wb-purple)">dotted purple connector</b> (<code>ai_languageModel</code>) — that's n8n's way of saying "this is the reasoning engine," not a data step.</div></div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> THEORY · the model is the <b>engine</b>; the agent node is the <b>car</b> around it (driver, gears, brakes)</div>

<!--
The AI Agent node isn't one box — it has sub-nodes that plug into its underside. The first is the Chat Model: the actual language model, like GPT-4, that does the reasoning. Notice how it connects: not with the usual pink data wire, but with a dotted purple connector called ai-language-model. n8n uses those special vertical connectors to say "this isn't a data step — this is a capability bolted onto the agent." Theory you've heard before: the model is the engine; the agent node is the car built around it — the driver, the gears, the brakes. The model alone just revs.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · sub-node 2</div>

<h1>Memory</h1>

<div class="flex flex-col items-center mt-5">
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div></div></div>
<div class="wb-aiwire"></div>
<div class="wb-node sub"><div class="ico"><ph-archive-fill /></div><div><div class="nm">Window Buffer Memory</div></div></div>
</div>

<div class="grid grid-cols-2 gap-6 mt-6">
<div v-click class="el-card"><div class="hd"><ph-note-fill class="wb-purple" /> within a run</div><div style="font-size:23px">the agent remembers each tool result as it loops — so step 4 knows what step 2 found.</div></div>
<div v-click class="el-card"><div class="hd"><ph-archive-fill class="wb-purple" /> across runs</div><div style="font-size:23px">swap in a DB-backed memory to recall <b>past invoices</b> from this vendor.</div></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · no memory = the agent forgets mid-task · memory is what makes the loop coherent</div>

<!--
Second sub-node: Memory, plugged in with another dotted purple connector. Memory does two things. Within a single run, it lets the agent remember each tool result as it loops — so by step four it still knows what it found at step two. That's what keeps a multi-step task coherent. And across runs, you can swap in a database-backed memory so the agent recalls past invoices from this vendor — useful for spotting "wait, we already paid this." Theory: without memory, an agent forgets mid-task and goes in circles. Memory is what turns a string of tool calls into one coherent train of thought.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · sub-node 3 ⭐</div>

<h1>Tools — the agent's hands</h1>

<div class="flex flex-col items-center mt-3">
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">AI Agent</div></div></div>
<div class="wb-aiwire" style="height:26px"></div>
<div class="wb-flow">
<div class="wb-node sub"><div class="ico"><ph-database-fill /></div><div><div class="nm">lookup_PO</div></div></div>
<div v-click class="wb-node sub"><div class="ico"><ph-wallet-fill /></div><div><div class="nm">check_budget</div></div></div>
<div v-click class="wb-node sub"><div class="ico"><ph-copy-fill /></div><div><div class="nm">find_duplicate</div></div></div>
</div>
</div>

<div v-click class="el-card mt-5" style="max-width:1080px"><div style="font-size:23px">Each tool is a node the agent may call <b>on its own</b>, via an <code>ai_tool</code> connector. The agent reads each tool's <b>description</b> to know when to use it.</div></div>

<div v-click class="wb-theory mt-4"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">tools / function calling</b> — the model can't touch your DB; it <i>asks</i> to, and n8n runs it</div>

<!--
Third and most important sub-node: tools — the agent's hands. We give it three. Lookup-PO, to fetch a purchase order. Check-budget, to see if there's budget left. And find-duplicate, to catch an invoice we've already paid. Each tool is its own node, connected by an ai-tool connector, and the agent can call any of them, on its own, whenever it decides it needs to. How does it know which to use? It reads each tool's description — so write those descriptions clearly. Theory: this is tools, or function calling. The model itself can't touch your database. It asks to use a tool, and n8n runs it and hands back the result. That request-and-run is the whole game.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · the rules</div>

<h1>The system prompt = the rules</h1>

<div class="wb-code mt-4" style="max-width:1080px;font-size:20px">
<div><span class="c"># System prompt (the agent's job description)</span></div>
<div>You are an accounts-payable agent. For each invoice:</div>
<div>1. call <span class="k">lookup_PO</span> and confirm the PO exists &amp; matches the vendor.</div>
<div>2. call <span class="k">check_budget</span>; 3. call <span class="k">find_duplicate</span>.</div>
<div>Approve ONLY if PO matches, amount ≤ PO + 2%, budget ok, no duplicate.</div>
<div>Otherwise set status="flag" with a reason. <span class="k">Never</span> invent a PO.</div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · the prompt is your <b style="color:var(--wb-purple)">steering</b> — vague rules → a wandering agent; precise rules → a reliable one</div>

<!--
One more thing makes the agent reliable: the system prompt — its job description. We tell it plainly: you are an accounts-payable agent; for each invoice, call lookup-PO and confirm the PO exists and matches the vendor, then check budget, then check for duplicates. Approve only if the PO matches, the amount is within two percent of the PO, budget is okay, and there's no duplicate. Otherwise, flag it with a reason. And never invent a PO. Theory: the system prompt is your steering. Vague rules produce a wandering, unpredictable agent. Precise rules — with clear approve-or-flag criteria — produce a reliable one. This prompt is where most of your engineering effort goes.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 7 · in action</div>

<h1>Watch it reason</h1>

<div class="wb-code mt-4" style="max-width:1100px;font-size:21px">
<div><span class="c">THINK</span> "I need the PO." → <span class="c">ACT</span> lookup_PO(<span class="s">"PO-7781"</span>)</div>
<div><span class="c">OBSERVE</span> PO found, vendor Acme, total $4,200</div>
<div v-click><span class="c">THINK</span> "Invoice is $4,250 — 1.2% over, within 2%." → <span class="c">ACT</span> check_budget()</div>
<div v-click><span class="c">OBSERVE</span> budget ok → <span class="c">ACT</span> find_duplicate() → none</div>
<div v-click><span class="c">DECIDE</span> <span class="s">{ status: "approve", reason: "3-way match ok" }</span></div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">the agent chose the order of tool calls itself — you only gave it the goal &amp; the tools</div>

<!--
Let's watch the loop actually run. The agent thinks: I need the PO — and acts by calling lookup-PO for PO-7781. It observes: PO found, vendor Acme, total forty-two hundred. It thinks again: the invoice is forty-two fifty, that's one-point-two percent over, within my two-percent tolerance — and acts by checking the budget. Observes: budget okay. Calls find-duplicate: none. And it decides: approve, reason — three-way match okay. Notice what just happened: the agent chose the order of those tool calls itself. You never scripted "first do this, then that." You gave it a goal and some tools, and it figured out the path. That's autonomy.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 8 · validate the math</div>

<h1>⑧ IF — the 3-way match</h1>

<div class="el-card mt-5" style="max-width:1100px"><div style="font-size:25px;line-height:1.45"><b>3-way match</b> = the invoice agrees with the <b>purchase order</b> and the <b>goods receipt</b>. The classic AP control, now enforced in one node.</div></div>

<div class="wb-panel mt-5" style="max-width:1040px">
<div class="ph">IF · 3-way match</div>
<div class="wb-field"><span class="lbl">agent status</span><span class="val">equals "approve"</span></div>
<div class="wb-field"><span class="lbl">amount ≤ PO × 1.02</span><span class="val"><span class="x">true</span></span></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · guardrail — re-check the agent's decision in <b>deterministic code</b>; don't trust the model alone</div>

<!--
Node eight: another IF, enforcing the three-way match. In accounts payable, the three-way match is the classic control: the invoice has to agree with the purchase order AND the goods receipt before you pay. We let the agent reason about it — but then we re-check it here in plain logic: is the agent's status "approve," and is the amount within two percent of the PO? Theory, and it's a big one: re-check the agent's decision in deterministic code. Don't trust the model alone for something as consequential as paying money. The agent reasons; the guardrail verifies. Belt and suspenders.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 9 · stop double-pays</div>

<h1>⑨ Code — duplicate &amp; fraud check</h1>

<div class="wb-code mt-4" style="max-width:1060px;font-size:21px">
<div><span class="c">// Code node — runs before anything irreversible</span></div>
<div><span class="k">const</span> seen = <span class="k">await</span> db.exists(invoice_id);</div>
<div><span class="k">if</span> (seen) <span class="k">return</span> [{ json: { status: <span class="s">"duplicate"</span> } }];</div>
<div><span class="k">if</span> (amount &gt; <span class="n">50000</span>) flag(<span class="s">"unusually large"</span>);</div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">the <b style="color:var(--wb-ink)">Code node</b> runs JavaScript when you need logic no single node gives you</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">idempotency</b> — paying twice is the #1 AP disaster; make "pay" safe to retry</div>

<!--
Node nine: a Code node, for a duplicate and fraud check. Sometimes you need logic no single node gives you, and the Code node lets you write plain JavaScript. Here, before anything irreversible happens, we check: have we already seen this invoice ID? If yes, mark it a duplicate and stop. And we flag anything unusually large for extra scrutiny. Theory: idempotency. Paying the same invoice twice is the number-one accounts-payable disaster. So we make the pay step safe to retry by checking, every time, whether we've already processed this exact invoice. Design every consequential action so that running it twice can't cause harm.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 10 · when to involve a human</div>

<h1>⑩ IF — over the threshold?</h1>

<div class="wb-canvas mt-5 flex justify-center items-center">
<div class="wb-node ok"><div class="ico"><ph-check-fat-fill /></div><div><div class="nm">clean</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-funnel-fill /></div><div><div class="nm">IF</div><div class="sub">amount &gt; $5k?</div></div></div>
<div class="flex flex-col gap-2 ml-3">
<span class="wb-chip">≤ $5k → auto-pay</span>
<span class="wb-chip warn" style="color:var(--wb-amber);border-color:rgba(246,183,60,.5)">&gt; $5k → human</span>
</div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:24px">Small, clean invoices flow straight through. Big ones route to a person. You choose the <b>risk line</b>.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · autonomy is a <b>dial</b>, not a switch — automate the safe 80%, escalate the risky 20%</div>

<!--
Node ten: an IF that decides when a human needs to be involved. Small, clean invoices — say under five thousand dollars, with a perfect three-way match — flow straight through to auto-payment. Bigger ones route to a person for sign-off. You choose where that risk line sits. Theory, and this reframes how people think about agents: autonomy is a dial, not an on-off switch. You don't have to choose between fully manual and fully automatic. Automate the safe eighty percent, and escalate the risky twenty percent to a human. That blend is what makes an agent trustworthy in the real world.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 11 · human-in-the-loop</div>

<h1>⑪ Slack — Send and Wait</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node warn" style="transform:scale(1.15)"><div class="ico"><ph-chat-circle-dots-fill /></div><div><div class="nm">Slack</div><div class="sub">Send and Wait for response</div></div></div>
<div class="wb-lead" style="font-size:25px">posts the invoice + the agent's reasoning, with <b style="color:var(--wb-ink)">Approve / Reject</b> buttons</div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:24px;line-height:1.4">The workflow <b>literally pauses here</b> — for minutes or days — until someone clicks. Then it resumes from this exact node with their answer.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">human-in-the-loop</b> — the agent does the work; a person owns the consequential call</div>

<!--
Node eleven: the human approval, using Slack's Send-and-Wait action. It posts the invoice and, crucially, the agent's own reasoning into a Slack channel, with Approve and Reject buttons. Here's the magic: the workflow literally pauses at this node — for minutes, hours, or even days — until a human clicks a button. Then it wakes up and resumes from this exact spot with their decision. Theory: this is human-in-the-loop. The agent does all the heavy lifting — reading, checking, reasoning — and a person owns the final consequential call. The human isn't doing the work anymore; they're approving it. That's the sweet spot.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 11 · why it's safe</div>

<h1>The approver sees the <span class="wb-pink">why</span></h1>

<div class="wb-panel mt-5" style="max-width:1060px">
<div class="ph">Slack message · preview</div>
<div style="font-size:23px;line-height:1.6;font-family:'JetBrains Mono',monospace">
<div>🧾 <b>Acme Corp · INV-2042 · $4,250</b></div>
<div>PO-7781 matched · 1.2% over (within 2%) · budget ok · no dup</div>
<div class="wb-dim">Agent recommends: APPROVE</div>
<div class="mt-2">[ ✅ Approve ]&nbsp;&nbsp;[ ❌ Reject ]</div>
</div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">explainability</b> — show the reasoning, not just the verdict, so the human can actually judge</div>

<!--
Why is this approval step actually safe, and not just a rubber stamp? Because of what the approver sees. The Slack message shows the vendor, invoice, and amount — but also the agent's reasoning: PO matched, one-point-two percent over which is within tolerance, budget okay, no duplicate, recommendation approve. The human can judge in three seconds. Theory: explainability. Always show the reasoning, not just the verdict. If the agent only said "approve," the human would be rubber-stamping blind. Showing the why is what makes human oversight meaningful instead of theater.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 12 · route the outcome</div>

<h1>⑫ Switch — three ways out</h1>

<div class="wb-canvas mt-5 flex justify-center items-center">
<div class="wb-node"><div class="ico"><ph-arrows-split-fill /></div><div><div class="nm">Switch</div><div class="sub">on decision</div></div></div>
<div class="flex flex-col gap-2 ml-4">
<span class="wb-chip green">approved → pay</span>
<span v-click class="wb-chip">rejected → notify + log</span>
<span v-click class="wb-chip" style="color:var(--wb-amber);border-color:rgba(246,183,60,.5)">needs-info → email vendor</span>
</div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:24px">A <b>Switch</b> is an IF with <b>many</b> outputs — one branch per outcome, each its own path.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · handle <b>every</b> branch — "what happens when it says no?" is where amateur agents break</div>

<!--
Node twelve: a Switch node, to route the outcome three ways. A Switch is just an IF with more than two outputs — one branch per case. Approved goes to payment. Rejected goes to notify-and-log. Needs-info emails the vendor for a corrected invoice. Each is its own path on the canvas. Theory: handle every branch. The number-one way amateur agents break is that the builder only designed the happy path — what happens when everything's fine — and never asked, "what happens when it says no, or when it's unsure?" A production agent has a defined, graceful answer for every outcome.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 13 · write to the books</div>

<h1>⑬ QuickBooks — post the bill</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node" style="transform:scale(1.15)"><div class="ico"><ph-receipt-fill /></div><div><div class="nm">QuickBooks</div><div class="sub">Create Bill</div></div></div>
<div class="wb-lead" style="font-size:25px">record the approved invoice in the <b style="color:var(--wb-ink)">accounting system</b></div>
</div>

<div class="wb-panel mt-6" style="max-width:1040px">
<div class="ph">QuickBooks · Create Bill</div>
<div class="wb-field"><span class="lbl">Vendor</span><span class="val">&#123;&#123; $json.vendor &#125;&#125;</span></div>
<div class="wb-field"><span class="lbl">Amount</span><span class="val">&#123;&#123; $json.amount &#125;&#125;</span></div>
<div class="wb-field"><span class="lbl">PO Ref</span><span class="val">&#123;&#123; $json.po_number &#125;&#125;</span></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · this is an <b style="color:var(--wb-purple)">action that changes the world</b> — past here, mistakes are real money</div>

<!--
Node thirteen: QuickBooks, to post the bill. Once an invoice is approved, we record it in the accounting system — create a bill with the vendor, amount, and PO reference, mapped in with expressions. Theory: this is the moment the agent stops thinking and starts changing the world. Everything before this was reversible — reading, checking, reasoning. From here on, mistakes are real: a wrong bill in the books, real money. So the closer you get to consequential actions, the tighter your guardrails should be. That's exactly why all our checks came before this node, not after.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 14 · the money move</div>

<h1>⑭ HTTP Request — pay it</h1>

<div class="wb-panel mt-5" style="max-width:1060px">
<div class="ph">HTTP Request · schedule payment</div>
<div class="wb-field"><span class="lbl">Method / URL</span><span class="val">POST /v1/payments</span></div>
<div class="wb-field"><span class="lbl">Auth</span><span class="val">Header (credential)</span></div>
<div class="wb-field"><span class="lbl">Idempotency-Key</span><span class="val"><span class="x">&#123;&#123; $json.invoice_id &#125;&#125;</span></span></div>
<div class="wb-field"><span class="lbl">Body</span><span class="val">amount, vendor, due_date</span></div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">the <b style="color:var(--wb-ink)">HTTP Request</b> node calls <b>any</b> REST API — your payment provider, an ERP, anything without a dedicated node</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · that <code>Idempotency-Key</code> = the same invoice can <b>never</b> pay twice, even on a retry</div>

<!--
Node fourteen: the actual payment, via an HTTP Request node. This is n8n's universal node — it calls any REST API, so even if your payment provider has no dedicated node, you can still hit it. We POST to the payments endpoint, authenticate with a header credential, send the amount and vendor in the body — and look at that one field: the Idempotency-Key, set to our unique invoice ID. Theory: that key is the safety net we promised earlier. It guarantees the same invoice can never be paid twice, even if the workflow retries after a network blip. The payment API sees the same key and refuses to charge again. This single header prevents the worst-case AP failure.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 15 · close the loop</div>

<h1>⑮ Notify &amp; log</h1>

<div class="wb-flow mt-6">
<div class="wb-node ok"><div class="ico"><ph-credit-card-fill /></div><div><div class="nm">Paid</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-chat-circle-dots-fill /></div><div><div class="nm">Slack</div><div class="sub">"paid ✓"</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node data"><div class="ico"><ph-database-fill /></div><div><div class="nm">Postgres</div><div class="sub">audit log</div></div></div>
</div>

<div v-click class="el-card mt-6" style="max-width:1080px"><div style="font-size:24px">Post a confirmation to the team, and write a full record — who, what, when, the agent's reasoning — to the <b>audit log</b>.</div></div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">observability</b> — if you can't see what the agent did, you can't trust or improve it</div>

<!--
Node fifteen: close the loop. After payment, post a confirmation to the team's Slack so everyone can see it happened, and write a complete record to the audit log in Postgres: who, what, when, the amount, and the agent's full reasoning. Theory: observability. If you can't see what your agent did and why, you can't trust it, you can't debug it, and you can't improve it. An audit log isn't bureaucracy — it's the agent's flight recorder. When something looks wrong next month, this log is how you find out exactly what the agent was thinking at the time.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Node 16 · when things break</div>

<h1>⑯ Error Trigger workflow</h1>

<div class="flex items-center gap-6 mt-5">
<div class="wb-node warn" style="transform:scale(1.15);border-left-color:var(--wb-pink)"><div class="ico" style="background:rgba(234,75,113,.16);color:var(--wb-pink)"><ph-warning-octagon-fill /></div><div><div class="nm">Error Trigger</div><div class="sub">a separate workflow</div></div></div>
<div class="wb-lead" style="font-size:25px">catches <b style="color:var(--wb-ink)">any</b> node that fails — API down, bad data, timeout</div>
</div>

<div class="grid grid-cols-2 gap-6 mt-6">
<div v-click class="el-card"><div class="hd"><ph-arrow-clockwise-fill class="wb-green" /> retry</div><div style="font-size:23px">transient failure (timeout)? retry with backoff before giving up.</div></div>
<div v-click class="el-card"><div class="hd"><ph-bell-ringing-fill class="wb-amber" /> alert + park</div><div style="font-size:23px">real failure? alert a human and park the invoice — <b>never</b> silently drop it.</div></div>
</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">feedback sensors</b> — errors are signals; a good agent reads them and recovers, not crashes</div>

<!--
Node sixteen, our last: the Error Trigger, which lives in its own little workflow. It catches any node that fails anywhere in the main flow — the payment API is down, the data was malformed, a timeout. Two responses. If it's a transient failure, like a timeout, retry with backoff before giving up. If it's a real failure, alert a human and park the invoice in a queue — never silently drop it, because a dropped invoice is an unpaid vendor. Theory: this is feedback sensors. Errors aren't just crashes — they're signals. A good agent reads its own error messages and recovers, instead of falling over. That's the difference between a toy and a system you can leave running overnight.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>Run it</div>

<h1>Testing: pin, execute, inspect</h1>

<div class="grid grid-cols-3 gap-5 mt-7" style="max-width:1200px;margin-left:auto;margin-right:auto">
<div class="el-card"><div class="hd"><ph-push-pin-fill class="wb-pink" /> Pin data</div><div style="font-size:22px">freeze one sample invoice so every run uses the same input.</div></div>
<div v-click class="el-card"><div class="hd"><ph-play-fill class="wb-pink" /> Execute</div><div style="font-size:22px">click <b>Execute Workflow</b> — watch each connector light up in order.</div></div>
<div v-click class="el-card"><div class="hd"><ph-magnifying-glass-fill class="wb-pink" /> Inspect</div><div style="font-size:22px">click any node to see the <b>exact</b> data it received and produced.</div></div>
</div>

<div v-click class="wb-theory mt-8"><ph-graduation-cap-fill /> THEORY · debugging an agent = reading the data <b>between</b> the nodes, one hop at a time</div>

<!--
We've built all sixteen nodes — now let's run it. Three moves. First, pin data: freeze one sample invoice so every test uses the same input and you're comparing apples to apples. Second, execute: hit Execute Workflow and watch each connector light up in order as data flows through. Third, inspect: click any node and see the exact data it received and the exact data it produced. Theory: debugging an agent is just reading the data between the nodes, one hop at a time. When something's wrong, you walk the connectors until you find the node where the data first looks off. That's the whole skill.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Run it · the log</div>

<h1>Reading the execution log</h1>

<div class="wb-canvas mt-5">
<div class="wb-flow">
<div class="wb-node trigger"><div class="ico"><ph-check-circle-fill style="color:var(--wb-green)" /></div><div><div class="nm">Gmail</div><div class="sub">1 item ✓</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-check-circle-fill style="color:var(--wb-green)" /></div><div><div class="nm">OpenAI</div><div class="sub">1 item ✓</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-check-circle-fill style="color:var(--wb-green)" /></div><div><div class="nm">Agent</div><div class="sub">3 tool calls ✓</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-check-circle-fill style="color:var(--wb-green)" /></div><div><div class="nm">Pay</div><div class="sub">200 OK ✓</div></div></div>
</div>
</div>

<div v-click class="wb-small mt-6" style="color:var(--wb-dim)">green = ran · a red node shows <b style="color:var(--wb-ink)">exactly</b> where it failed and the error message — your feedback sensor, live</div>

<div v-click class="wb-theory mt-5"><ph-graduation-cap-fill /> THEORY · this log is the loop made visible — every think/act/observe is recorded</div>

<!--
Here's what a successful run looks like in the execution log: each node turns green with the number of items it handled — Gmail one item, OpenAI one item, the Agent shows its three tool calls, payment returns a 200 OK. If any node fails, it turns red and shows you exactly where and the error message — that's your feedback sensor, live and visible. Theory: this log is the agent loop made visible. Every think, every act, every observe is recorded right here. When you're learning an agent's behavior, reading this log is the fastest way to understand what it actually did versus what you thought it would do.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>End to end</div>

<h1>One invoice, start to finish</h1>

<div class="wb-code mt-5" style="max-width:1120px;font-size:20px">
<div><span class="c">1</span> email "Invoice INV-2042.pdf" lands in INBOX/Invoices</div>
<div v-click><span class="c">2</span> PDF → OpenAI → { vendor:Acme, amount:4250, po:PO-7781 }</div>
<div v-click><span class="c">3</span> Agent: lookup_PO ✓ · check_budget ✓ · find_duplicate ✓ → approve</div>
<div v-click><span class="c">4</span> $4,250 ≤ $5k threshold → auto-pay (no human needed)</div>
<div v-click><span class="c">5</span> QuickBooks bill created · payment POSTed · Slack "paid ✓" · logged</div>
</div>

<div v-click class="wb-pill mt-7">elapsed: ~12 seconds · humans involved: 0</div>

<!--
Let's trace one real invoice end to end. Step one: an email with INV-2042 dot pdf lands in the Invoices label. Step two: the PDF is read and OpenAI returns clean JSON — Acme, forty-two fifty, PO-7781. Step three: the agent runs its loop — lookup PO, check budget, check duplicate, all clear — and approves. Step four: forty-two fifty is under our five-thousand threshold and perfectly matched, so it auto-pays, no human needed. Step five: QuickBooks bill created, payment posted, Slack confirmation, and the whole thing logged. Total elapsed time: about twelve seconds. Humans involved: zero. That's an autonomous Invoice-to-Pay agent.
-->

---
class: wb-deck
---

<div class="el-kicker amber"><span class="dot"></span>Production · 1</div>

<h1>Keep it cheap &amp; bounded</h1>

<div class="grid grid-cols-2 gap-6 mt-6">
<div class="el-card"><div class="hd"><ph-coins-fill class="wb-amber" /> cap the loop</div><div style="font-size:24px">set <b>max iterations</b> on the agent — never let it call tools forever and burn tokens.</div></div>
<div v-click class="el-card"><div class="hd"><ph-gauge-fill class="wb-amber" /> right-size the model</div><div style="font-size:24px">a cheaper model for extraction; the strong one only for the agent's reasoning.</div></div>
</div>

<div v-click class="wb-theory mt-7"><ph-graduation-cap-fill /> THEORY · every loop iteration costs money — bounded autonomy is the only safe autonomy</div>

<!--
We've got a working agent. Now let's make it production-grade. First, cost and bounds. Cap the loop: set a maximum number of iterations on the agent node so it can never spin forever calling tools and burning tokens — a runaway loop is a runaway bill. And right-size your models: use a cheaper, faster model for the simple extraction step, and save the expensive, powerful model for the agent's actual reasoning. Theory: every iteration of the loop costs real money. Bounded autonomy is the only safe autonomy. An agent without limits isn't powerful — it's a liability.
-->

---
class: wb-deck
---

<div class="el-kicker amber"><span class="dot"></span>Production · 2</div>

<h1>Lock it down</h1>

<div class="grid grid-cols-3 gap-5 mt-6">
<div class="el-card"><div class="hd"><ph-key-fill class="wb-amber" /> credentials</div><div style="font-size:22px">keys in n8n credentials, <b>never</b> in prompts or code.</div></div>
<div v-click class="el-card"><div class="hd"><ph-lock-key-fill class="wb-amber" /> least privilege</div><div style="font-size:22px">the payment key can pay — it can't read all customers.</div></div>
<div v-click class="el-card"><div class="hd"><ph-shield-check-fill class="wb-amber" /> caps</div><div style="font-size:22px">hard ceiling: auto-pay never above <b>$X</b>, full stop.</div></div>
</div>

<div v-click class="wb-theory mt-7"><ph-graduation-cap-fill /> THEORY · assume the agent <b>will</b> be wrong sometimes — limit the blast radius so a mistake stays small</div>

<!--
Second, security — lock it down. Keep every API key in n8n's encrypted credentials, never pasted into a prompt or a code node, where it could leak into a log or a model. Use least privilege: the payment credential should be able to make payments and nothing else — not read your entire customer list. And set hard caps: a rule that auto-pay never exceeds some dollar amount, full stop, no matter what the agent decides. Theory: assume the agent will be wrong sometimes — because it will. Your job is to limit the blast radius so that when it makes a mistake, the mistake stays small and recoverable.
-->

---
class: wb-deck
---

<div class="el-kicker amber"><span class="dot"></span>Production · 3</div>

<h1>Trust, but verify</h1>

<div class="grid grid-cols-2 gap-6 mt-6">
<div class="el-card"><div class="hd"><ph-test-tube-fill class="wb-amber" /> evals</div><div style="font-size:24px">run 50 past invoices through it · does it approve/flag like your AP team did?</div></div>
<div v-click class="el-card"><div class="hd"><ph-list-magnifying-glass-fill class="wb-amber" /> shadow mode</div><div style="font-size:24px">launch it <b>recommending only</b> — humans still click — until you trust it.</div></div>
</div>

<div v-click class="wb-theory mt-7"><ph-graduation-cap-fill /> THEORY · <b style="color:var(--wb-purple)">evals</b> — measure agent quality on real cases before you hand it the keys</div>

<!--
Third, trust but verify. Before you let this agent pay anything on its own, run evals: take fifty past invoices where you already know the right outcome, run them through the agent, and check — does it approve and flag the same way your accounts-payable team did? And launch in shadow mode: at first, the agent only recommends, while humans still click every button. You watch it for a few weeks, and once it's matching the humans, you turn on autonomy. Theory: evals are how you measure agent quality on real cases before you hand it the keys. You'd never give a new hire the company credit card on day one — same with an agent.
-->

---
class: wb-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Production · 4</div>

<h1>Know when <span class="wb-pink">not</span> to automate</h1>

<div class="el-card mt-6" style="max-width:1040px;margin-left:auto;margin-right:auto"><div style="font-size:26px;line-height:1.45">Brand-new vendor · a dispute · an amount far over the PO · anything the agent is <b>unsure</b> about → <b>always</b> a human.</div></div>

<div v-click class="wb-lead mt-7" style="font-size:28px">a great agent isn't the one that does <i>everything</i> — it's the one that <span class="wb-pink">knows its limits</span></div>

<!--
And fourth, the wisest production lesson: know when not to automate. Some invoices should always go to a human, no matter how confident the agent is — a brand-new vendor you've never paid, an invoice under dispute, an amount wildly over the purchase order, or simply anything the agent itself flags as uncertain. Build those as hard rules, not suggestions. Theory: a great agent isn't the one that tries to do everything. It's the one that knows its limits and hands off cleanly when it's out of its depth. Confidence to act, and humility to escalate — that's the whole craft.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Recap</div>

<h1>You built the whole thing</h1>

<div class="wb-canvas mt-4">
<div class="wb-flow">
<div class="wb-node trigger"><div class="ico"><ph-envelope-simple-fill /></div><div><div class="nm">Gmail</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node warn"><div class="ico"><ph-funnel-fill /></div><div><div class="nm">IF</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-sparkle-fill /></div><div><div class="nm">OpenAI</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node data"><div class="ico"><ph-database-fill /></div><div><div class="nm">Postgres</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-brain-fill /></div><div><div class="nm">Agent</div></div></div>
</div>
<div class="wb-flow mt-4">
<div class="wb-node warn"><div class="ico"><ph-check-fat-fill /></div><div><div class="nm">Approve</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node"><div class="ico"><ph-arrows-split-fill /></div><div><div class="nm">Switch</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node"><div class="ico"><ph-receipt-fill /></div><div><div class="nm">QuickBooks</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-credit-card-fill /></div><div><div class="nm">Pay</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-bell-fill /></div><div><div class="nm">Notify</div></div></div>
</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)">16 nodes · 1 agent · a real autonomous Invoice-to-Pay pipeline</div>

<!--
Step back and look at what you built — the whole canvas, sixteen nodes, one real autonomous Invoice-to-Pay pipeline. From an email landing in an inbox, through reading, structuring, grounding, the agent's reasoning loop, the guardrails, the human approval, posting to accounting, paying, and logging. This isn't a toy demo — it's the shape of a system finance teams actually run. And you understand every node and every connector in it.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Recap · the theory</div>

<h1>Every concept → a node</h1>

<div class="grid grid-cols-2 gap-x-8 gap-y-2 mt-5" style="max-width:1080px;margin-left:auto;margin-right:auto;text-align:left">
<div><b class="wb-pink">Trigger / perceive</b> → Gmail node</div>
<div v-click><b class="wb-pink">Structured output</b> → OpenAI JSON</div>
<div v-click><b class="wb-pink">Grounding / RAG</b> → Postgres lookup</div>
<div v-click><b class="wb-pink">The agent loop</b> → AI Agent node</div>
<div v-click><b class="wb-pink">Tools / function calling</b> → ai_tool sub-nodes</div>
<div v-click><b class="wb-pink">Memory</b> → memory sub-node</div>
<div v-click><b class="wb-pink">Guardrails</b> → IF / Code checks</div>
<div v-click><b class="wb-pink">Human-in-the-loop</b> → Slack approval</div>
<div v-click><b class="wb-pink">Feedback sensors</b> → Error Trigger</div>
<div v-click><b class="wb-pink">Observability</b> → audit log</div>
</div>

<!--
And here's the payoff — every agentic-AI concept you'll ever read about, mapped to a node you just placed. Trigger and perceive: the Gmail node. Structured output: the OpenAI JSON. Grounding and RAG: the Postgres lookup. The agent loop: the AI Agent node. Tools and function calling: the ai-tool sub-nodes. Memory: the memory sub-node. Guardrails: the IF and Code checks. Human-in-the-loop: the Slack approval. Feedback sensors: the Error Trigger. Observability: the audit log. You didn't just learn the theory — you wired it. That's the fastest way these ideas ever stick.
-->

---
class: wb-deck center
---

<div class="wb-pill">Autonomous Invoice-to-Pay · n8n</div>

<h1 class="mt-5">From inbox to <span class="wb-pink">paid</span>, on its own</h1>

<div v-click class="el-card mt-6" style="max-width:820px;margin-left:auto;margin-right:auto"><div style="font-size:25px"><b>Comment challenge:</b> which node would you add next — a vendor-onboarding check, a Sheets dashboard, or fraud scoring?</div></div>

<div v-click class="wb-small mt-6" style="color:var(--wb-dim)">if building this taught you more than ten theory videos, <b style="color:var(--wb-ink)">like &amp; subscribe</b> — next: we give this agent its own long-term memory</div>

<!--
That's the build — an agent that takes an invoice from inbox to paid, on its own, with humans only where they matter. Comment challenge: which node would you add next — a vendor-onboarding check, a Google Sheets dashboard, or a fraud-scoring step? Tell me below; I'll build the best one in a follow-up. If building this taught you more than ten theory videos ever could, like and subscribe — because next, we give this agent its own long-term memory, so it learns your vendors over time. See you in the next build.
-->
