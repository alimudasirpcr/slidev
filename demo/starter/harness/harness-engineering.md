---
theme: default
title: "Harness Engineering — Explained Like a Race Car"
info: |
  ## Harness Engineering — Explained Like a Race Car
  The LLM is the engine. The harness is the car you build around it: chassis & steering
  (rules), transmission & tires (skills/MCP), brakes & traction control (security hooks),
  telemetry & dashboard (feedback sensors). Plus the real tools engineers use for each.
class: race-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="race-sub" style="font-size:24px">1,000 horsepower — bolted to nothing.</div>

<div class="race-display mt-1" style="font-size:52px">Harness <span class="race-red">Engineering</span></div>

<div class="flex justify-center mt-4">
<div style="width:1360px;display:flex;flex-direction:column;gap:8px">
<div class="race-engine flow-pulse" style="align-self:center;width:340px;padding:6px 22px"><span style="font-size:20px;color:#ff4338">ENGINE · the LLM</span> <span style="font-size:15px;color:#aeb4bd">raw power</span></div>
<div class="race-layer chassis" style="display:flex;align-items:center;gap:18px">
<div style="flex:none;width:290px"><div class="ly-name race-cyan" style="font-size:22px">Chassis &amp; Steering</div><div class="ly-part" style="font-size:15px">Global Rules &amp; Conventions</div></div>
<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="race-tool" style="font-size:18px">CLAUDE.md</span><span class="race-tool" style="font-size:18px">.cursor/rules</span><span class="race-tool" style="font-size:18px">AGENTS.md</span><span class="race-tool" style="font-size:18px">copilot-instructions</span><span class="race-tool" style="font-size:18px">system prompt</span><span class="race-tool" style="font-size:18px">JSON Schema / Pydantic</span></div>
</div>
<div class="race-layer trans" style="display:flex;align-items:center;gap:18px">
<div style="flex:none;width:290px"><div class="ly-name race-yellow" style="font-size:22px">Transmission &amp; Tires</div><div class="ly-part" style="font-size:15px">Skills / MCP Servers</div></div>
<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="race-tool" style="font-size:18px">MCP servers</span><span class="race-tool" style="font-size:18px">function calling</span><span class="race-tool" style="font-size:18px">Agent Skills</span><span class="race-tool" style="font-size:18px">LangGraph</span><span class="race-tool" style="font-size:18px">CrewAI</span><span class="race-tool" style="font-size:18px">Composio</span></div>
</div>
<div class="race-layer brakes" style="display:flex;align-items:center;gap:18px">
<div style="flex:none;width:290px"><div class="ly-name race-red" style="font-size:22px">Brakes &amp; Traction</div><div class="ly-part" style="font-size:15px">Security Hooks</div></div>
<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="race-tool" style="font-size:18px">PreToolUse hooks</span><span class="race-tool" style="font-size:18px">sandboxing</span><span class="race-tool" style="font-size:18px">Guardrails AI</span><span class="race-tool" style="font-size:18px">NeMo Guardrails</span><span class="race-tool" style="font-size:18px">OPA</span><span class="race-tool" style="font-size:18px">CI test gates</span></div>
</div>
<div class="race-layer tele" style="display:flex;align-items:center;gap:18px">
<div style="flex:none;width:290px"><div class="ly-name race-green" style="font-size:22px">Telemetry &amp; Dashboard</div><div class="ly-part" style="font-size:15px">Feedback Sensors</div></div>
<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="race-tool" style="font-size:18px">LangSmith</span><span class="race-tool" style="font-size:18px">Langfuse</span><span class="race-tool" style="font-size:18px">promptfoo</span><span class="race-tool" style="font-size:18px">OpenTelemetry</span><span class="race-tool" style="font-size:18px">lint / type / test loop</span></div>
</div>
</div>
</div>

<div v-click class="race-sub mt-4" style="font-size:25px">the LLM is the <span class="race-red">engine</span> — the harness is the whole <b style="color:var(--race-ink)">car</b> around it</div>

<div v-click class="race-small mt-2" style="color:var(--race-dim)">four systems turn raw intelligence into a car that wins races</div>

<div v-click class="race-small mt-2" style="color:var(--race-dim)">stay to the end — Layer 4 is what separates a demo from a product</div>

<!--
Harness engineering, on one screen. At the core sits the engine — the large language model, raw power. Wrapped around it are four systems, each with the real tools you'd actually reach for. A thousand-horsepower engine bolted to nothing goes nowhere; the LLM is the engine, and the harness is the entire car you build around it. Four systems turn that raw intelligence into a car that wins races: chassis and steering, transmission and tires, brakes and traction, telemetry and dashboard. Stay to the end — Layer 4 is the one that separates a flashy demo from a real product.
-->

---
class: race-deck center
---

<div class="el-kicker"><span class="dot"></span>The idea</div>

<h1>An engine is not a car</h1>

<div class="grid grid-cols-2 gap-8 mt-8" style="max-width:1100px;margin-left:auto;margin-right:auto">
<div v-click class="el-card">
<div class="hd"><ph-engine-fill style="color:var(--race-red)" /> the engine — the LLM</div>
<div style="font-size:27px;line-height:1.4">raw intelligence. Predicts text brilliantly — but <b>touches nothing</b>, remembers nothing, and has no brakes.</div>
</div>
<div v-click class="el-card good">
<div class="hd"><ph-car-profile-fill style="color:var(--race-green)" /> the harness — the car</div>
<div style="font-size:27px;line-height:1.4">everything around the engine that turns power into <b>motion, direction, and safety</b> — a working agent.</div>
</div>
</div>

<div v-click class="race-sub mt-8" style="font-size:30px">Harness engineering = <span class="race-red">building the car</span>, not tuning the engine</div>

<!--
Here's the whole idea in one line: an engine is not a car. A large language model is a phenomenal engine — it predicts text brilliantly. But on its own it touches nothing, remembers nothing, and has no brakes. The harness is everything you build around it that turns that power into motion, direction, and safety — a working agent. Harness engineering isn't about tuning the engine. It's about building the car.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>The blueprint</div>

<h1>The whole car — and the tools in each part</h1>

<div class="flex justify-center mt-5">
<div style="width:1320px;display:flex;flex-direction:column;gap:10px">
<div class="race-engine" style="align-self:center;width:360px;padding:8px 24px"><span style="font-size:22px;color:#ff4338">ENGINE · the LLM</span> <span style="font-size:16px;color:#aeb4bd">raw power</span></div>
<div v-click class="race-layer chassis" style="display:flex;align-items:center;gap:20px">
<div style="flex:none;width:300px"><div class="ly-name race-cyan">Chassis &amp; Steering</div><div class="ly-part">Global Rules &amp; Conventions</div></div>
<div style="display:flex;flex-wrap:wrap;gap:7px"><span class="race-tool">CLAUDE.md</span><span class="race-tool">.cursor/rules</span><span class="race-tool">AGENTS.md</span><span class="race-tool">copilot-instructions</span><span class="race-tool">system prompt</span><span class="race-tool">JSON Schema / Pydantic</span></div>
</div>
<div v-click class="race-layer trans" style="display:flex;align-items:center;gap:20px">
<div style="flex:none;width:300px"><div class="ly-name race-yellow">Transmission &amp; Tires</div><div class="ly-part">Skills / MCP Servers</div></div>
<div style="display:flex;flex-wrap:wrap;gap:7px"><span class="race-tool">MCP servers</span><span class="race-tool">function calling</span><span class="race-tool">Agent Skills</span><span class="race-tool">LangGraph</span><span class="race-tool">CrewAI</span><span class="race-tool">Composio</span></div>
</div>
<div v-click class="race-layer brakes" style="display:flex;align-items:center;gap:20px">
<div style="flex:none;width:300px"><div class="ly-name race-red">Brakes &amp; Traction</div><div class="ly-part">Security Hooks</div></div>
<div style="display:flex;flex-wrap:wrap;gap:7px"><span class="race-tool">PreToolUse hooks</span><span class="race-tool">sandboxing</span><span class="race-tool">Guardrails AI</span><span class="race-tool">NeMo Guardrails</span><span class="race-tool">OPA</span><span class="race-tool">CI test gates</span></div>
</div>
<div v-click class="race-layer tele" style="display:flex;align-items:center;gap:20px">
<div style="flex:none;width:300px"><div class="ly-name race-green">Telemetry &amp; Dashboard</div><div class="ly-part">Feedback Sensors</div></div>
<div style="display:flex;flex-wrap:wrap;gap:7px"><span class="race-tool">LangSmith</span><span class="race-tool">Langfuse</span><span class="race-tool">promptfoo</span><span class="race-tool">OpenTelemetry</span><span class="race-tool">lint / type / test loop</span></div>
</div>
</div>
</div>

<div v-click class="race-small mt-4" style="color:var(--race-dim)">four systems, bottom to top — we'll take each one, then the exact tools you can reach for</div>

<!--
This is the whole car on one screen — keep it handy. At the core sits the engine, the LLM. Wrapped around it, four systems. Layer one, the chassis and steering: your global rules and conventions — files like CLAUDE.md, Cursor rules, AGENTS.md, plus schema enforcers. Layer two, the transmission and tires: skills and MCP servers — MCP, function calling, agent frameworks. Layer three, the brakes and traction control: security hooks — pre-tool-use hooks, sandboxing, guardrails. Layer four, the telemetry and dashboard: feedback sensors — observability and eval tools, and the lint-type-test loop. We'll take each system in turn, and the exact tools you can reach for.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 1 · Chassis &amp; Steering</div>

<h1>Aim the power. Stay on track.</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">
<div v-click class="flex justify-center">
<div class="race-layer chassis" style="max-width:360px;text-align:center;padding:24px"><div style="font-size:60px;color:var(--race-cyan)"><ph-steering-wheel-fill /></div><div class="ly-name mt-2">Chassis &amp; Steering</div><div class="ly-part">the frame + the steering rack</div></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card">
<div class="hd"><ph-arrows-in-cardinal-fill style="color:var(--race-cyan)" /> the car</div>
<div style="font-size:26px;line-height:1.4">the aero frame points raw power in <b>one direction</b> and keeps the car on the track.</div>
</div>
<div v-click class="el-card">
<div class="hd"><ph-brain-fill style="color:var(--race-cyan)" /> the AI</div>
<div style="font-size:26px;line-height:1.4">global rules &amp; conventions <b>force the output to conform</b> to the shape you need.</div>
</div>
</div>
</div>

<!--
Layer one: the chassis and steering. On a car, the aerodynamic frame and the steering rack take the engine's raw power and point it in one direction — and they keep the car on the track instead of in the wall. In AI, that's your global rules and conventions. They force the model's output to conform to the shape you need: your coding style, your file structure, your tone, your constraints. Without them, the power sprays everywhere.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 1 · what it really is</div>

<h1>Rules are the steering rack</h1>

<div class="mt-6 flex justify-center">
<div class="el-callout" style="max-width:1000px">
<div class="c-ico">!</div>
<div class="c-body">Rules don't make the engine smarter — they decide <b>where the intelligence points</b>. Same model, different rules, completely different car.</div>
</div>
</div>

<div class="grid grid-cols-3 gap-4 mt-7" style="max-width:1100px;margin-left:auto;margin-right:auto">
<div v-click class="el-chip">project conventions</div>
<div v-click class="el-chip">output format / schema</div>
<div v-click class="el-chip">tone &amp; guardrail wording</div>
</div>

<!--
Here's the key insight: rules don't make the engine smarter. They decide where the intelligence points. The same model, with different rules, becomes a completely different car. Rules cover three things: your project conventions — how this codebase does things; the output format or schema you demand back; and the tone and wording that keeps responses on-brand and on-task.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 1 · the tools</div>

<h1>Tools: rules &amp; conventions</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="el-card">
<div class="hd"><ph-wrench-fill style="color:var(--race-cyan)" /> what teams use today</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> <code>CLAUDE.md</code> — Claude Code project rules</li>
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> <code>.cursor/rules</code> · <code>.cursorrules</code> — Cursor</li>
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> <code>copilot-instructions.md</code> — Copilot</li>
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> <code>AGENTS.md</code> — emerging cross-tool standard</li>
</ul>
</div>
<div v-click class="el-card">
<div class="hd"><ph-toolbox-fill style="color:var(--race-yellow)" /> your toolbox</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> spec / "constitution" files</li>
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> <b>schema enforcers</b>: JSON Schema, Pydantic, Instructor, Outlines</li>
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> linters &amp; style guides loaded as rules</li>
</ul>
</div>
</div>

<div v-click class="race-small mt-5" style="color:var(--race-dim)">rule files steer behavior · schema enforcers <b style="color:var(--race-ink)">physically force</b> the output shape</div>

<!--
The tools. What teams use today: rule files. CLAUDE.md for Claude Code. Cursor rules. Copilot instructions. And AGENTS.md, an emerging standard that works across tools. Your wider toolbox: spec or constitution files that define the project; schema enforcers like JSON Schema, Pydantic, Instructor and Outlines, which physically force the output into a shape; and your linters and style guides, loaded in as rules. The difference: rule files steer behavior, while schema enforcers hard-constrain the output shape.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 2 · Transmission &amp; Tires</div>

<h1>Power can't touch the road directly</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">
<div v-click class="flex justify-center">
<div class="race-layer trans" style="max-width:360px;text-align:center;padding:24px"><div style="font-size:60px;color:var(--race-yellow)"><ph-gear-fill /></div><div class="ly-name mt-2">Transmission &amp; Tires</div><div class="ly-part">force → forward motion</div></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card">
<div class="hd"><ph-arrow-bend-double-up-right-fill style="color:var(--race-yellow)" /> the car</div>
<div style="font-size:26px;line-height:1.4">the transmission &amp; tires translate spinning force into <b>real forward momentum</b>.</div>
</div>
<div v-click class="el-card">
<div class="hd"><ph-plugs-connected-fill style="color:var(--race-yellow)" /> the AI</div>
<div style="font-size:26px;line-height:1.4"><b>skills</b> turn raw intelligence into actions — read a DB, run a command, write a file.</div>
</div>
</div>
</div>

<!--
Layer two: the transmission and tires. An engine can't touch the road. The transmission and tires translate that spinning rotational force into actual forward momentum. In AI, that's your skills — also called tools or MCP servers. Skills take the model's raw intelligence and translate it into real actions: reading a database, running a terminal command, writing a file, calling an API. Without skills, the engine just revs — all talk, no traction.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 2 · what it really is</div>

<h1>MCP = a universal tire fitting</h1>

<div class="mt-6 flex justify-center">
<div class="el-callout" style="max-width:1000px">
<div class="c-ico">!</div>
<div class="c-body"><b>MCP (Model Context Protocol)</b> is an open standard so any engine can bolt on any "tire" — one connector for databases, browsers, file systems, SaaS apps.</div>
</div>
</div>

<div class="el-flow mt-7" style="max-width:1100px;margin-left:auto;margin-right:auto">
<div class="el-node"><div class="n-step">1</div><div class="n-title">LLM</div><div class="n-desc">decides an action</div></div>
<div class="el-flow-arrow">→</div>
<div v-click class="el-node"><div class="n-step">2</div><div class="n-title">Skill / MCP</div><div class="n-desc">executes it for real</div></div>
<div class="el-flow-arrow">→</div>
<div v-click class="el-node"><div class="n-step">3</div><div class="n-title">World</div><div class="n-desc">DB, shell, files, APIs</div></div>
</div>

<!--
The key piece here is MCP, the Model Context Protocol — think of it as a universal tire fitting. It's an open standard so any engine can bolt on any tire: one connector for databases, browsers, file systems, and SaaS apps, instead of a custom adapter every time. The flow is simple: the model decides on an action, the skill or MCP server executes it for real, and that reaches out into the world — the database, the shell, the files, the APIs.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 2 · the tools</div>

<h1>Tools: skills &amp; MCP</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="el-card">
<div class="hd"><ph-wrench-fill style="color:var(--race-yellow)" /> what teams use today</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> <b>MCP servers</b> — filesystem, GitHub, Postgres, Slack…</li>
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> function / tool calling · Agent Skills</li>
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> frameworks: LangGraph, CrewAI, AutoGen, Agno</li>
<li><ph-dot-outline-fill style="color:var(--race-yellow)" /> integration hubs: Composio, Zapier</li>
</ul>
</div>
<div v-click class="el-card">
<div class="hd"><ph-toolbox-fill style="color:var(--race-cyan)" /> your toolbox</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> write a <b>custom MCP server</b> for your systems</li>
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> custom tool / function definitions</li>
<li><ph-dot-outline-fill style="color:var(--race-cyan)" /> code-exec sandboxes (E2B) for safe "run-it" tools</li>
</ul>
</div>
</div>

<div v-click class="race-small mt-5" style="color:var(--race-dim)">prebuilt MCP &amp; hubs get you moving fast · custom servers fit <b style="color:var(--race-ink)">your</b> garage</div>

<!--
The tools for skills. What teams use today: MCP servers for common systems — filesystem, GitHub, Postgres, Slack. Plain function or tool calling, and Agent Skills. Orchestration frameworks like LangGraph, CrewAI, AutoGen and Agno. And integration hubs like Composio and Zapier that bundle hundreds of actions. Your toolbox when the prebuilt tires don't fit: write a custom MCP server for your own systems, define your own tools, and use code-execution sandboxes like E2B for safe run-it-yourself tools. Prebuilt gets you moving fast; custom servers fit your specific garage.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 3 · Brakes &amp; Traction Control</div>

<h1>Stop it before it crashes</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">
<div v-click class="flex justify-center">
<div class="race-layer brakes" style="max-width:360px;text-align:center;padding:24px"><div style="font-size:60px;color:var(--race-red)"><ph-shield-warning-fill /></div><div class="ly-name mt-2">Brakes &amp; Traction</div><div class="ly-part">intercept before the wall</div></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card">
<div class="hd"><ph-gauge-fill style="color:var(--race-red)" /> the car</div>
<div style="font-size:26px;line-height:1.4">enter a corner too fast and traction control <b>kicks in automatically</b> to prevent a crash.</div>
</div>
<div v-click class="el-card bad">
<div class="hd"><ph-prohibit-fill style="color:var(--race-red)" /> the AI</div>
<div style="font-size:26px;line-height:1.4">security hooks <b>intercept dangerous commands</b> (drop a DB) or stop the agent if a test fails.</div>
</div>
</div>
</div>

<!--
Layer three: the brakes and traction control. If the car enters a corner too fast, traction control kicks in automatically — you don't even press a button — and it prevents a crash. Security hooks do exactly this for AI. They intercept the model the instant it tries to run a dangerous command — like dropping a production database — or they halt the agent the moment a unit test fails. This is the layer people skip in demos, and it's the layer that lets you actually trust an agent with real systems.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 3 · what it really is</div>

<h1>A hook is an automatic brake</h1>

<div class="el-compare mt-6" style="max-width:1100px;margin-left:auto;margin-right:auto">
<div v-click class="el-compare-card no">
<div class="badge"><span class="mk">X</span>NO BRAKES</div>
<div class="el-body"><b>"rm -rf /"</b> runs. The DB is gone. You find out from the alerts.</div>
</div>
<div v-click class="el-compare-card yes">
<div class="badge"><span class="mk">✓</span>HOOK FIRES</div>
<div class="el-body">PreToolUse hook <b>inspects the command first</b>, blocks it, and hands the reason back to the agent.</div>
</div>
</div>

<div v-click class="race-small mt-6" style="color:var(--race-dim)">a hook runs <b style="color:var(--race-ink)">before</b> (gate the action) or <b style="color:var(--race-ink)">after</b> (gate the result, e.g. tests)</div>

<!--
A hook is an automatic brake. Without one, a destructive command like rm dash r f just runs — the database is gone, and you find out from the alerts. With a hook, a pre-tool-use check inspects the command first, blocks it, and hands the reason back to the agent so it can recover. Hooks fire in two places: before an action, to gate what the agent is about to do, and after an action, to gate the result — for example, refusing to proceed until the tests pass.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 3 · the tools</div>

<h1>Tools: security hooks</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="el-card">
<div class="hd"><ph-wrench-fill style="color:var(--race-red)" /> what teams use today</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-red)" /> <b>Claude Code hooks</b> — PreToolUse / PostToolUse</li>
<li><ph-dot-outline-fill style="color:var(--race-red)" /> permission modes &amp; allowlists</li>
<li><ph-dot-outline-fill style="color:var(--race-red)" /> sandboxing: Docker, devcontainers, gVisor, E2B</li>
<li><ph-dot-outline-fill style="color:var(--race-red)" /> Guardrails AI · NeMo Guardrails · Llama Guard</li>
</ul>
</div>
<div v-click class="el-card">
<div class="hd"><ph-toolbox-fill style="color:var(--race-green)" /> your toolbox</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-green)" /> policy-as-code: <b>OPA</b></li>
<li><ph-dot-outline-fill style="color:var(--race-green)" /> custom hook scripts · secret scanners (gitleaks)</li>
<li><ph-dot-outline-fill style="color:var(--race-green)" /> human-in-the-loop approval · CI test gates · egress limits</li>
</ul>
</div>
</div>

<div v-click class="race-small mt-5" style="color:var(--race-dim)">guardrails catch <b style="color:var(--race-ink)">words</b> · hooks &amp; sandboxes catch <b style="color:var(--race-ink)">actions</b></div>

<!--
The tools for security. What teams use today: Claude Code hooks, which fire before or after a tool call. Permission modes and allowlists. Sandboxing — Docker, devcontainers, gVisor, E2B — so a mistake is contained. And guardrail libraries: Guardrails AI, NeMo Guardrails, Llama Guard. Your toolbox: policy-as-code with OPA; custom hook scripts and secret scanners like gitleaks; human-in-the-loop approval for risky steps, CI test gates, and network egress limits. The mental model: guardrails catch dangerous words, while hooks and sandboxes catch dangerous actions.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 4 · Telemetry &amp; Dashboard</div>

<h1>Read the gauges. Self-correct.</h1>

<div class="grid grid-cols-2 gap-10 mt-6 items-center">
<div v-click class="flex justify-center">
<div class="race-layer tele" style="max-width:360px;text-align:center;padding:24px"><div style="font-size:60px;color:var(--race-green)"><ph-chart-line-up-fill /></div><div class="ly-name mt-2">Telemetry &amp; Dashboard</div><div class="ly-part">hundreds of sensors</div></div>
</div>
<div class="flex flex-col gap-4">
<div v-click class="el-card">
<div class="hd"><ph-thermometer-hot-fill style="color:var(--race-green)" /> the car</div>
<div style="font-size:26px;line-height:1.4">sensors watch tire heat, fuel mix, oil pressure — and the car <b>corrects before you crash</b>.</div>
</div>
<div v-click class="el-card good">
<div class="hd"><ph-arrows-counter-clockwise-fill style="color:var(--race-green)" /> the AI</div>
<div style="font-size:26px;line-height:1.4">the agent <b>reads error messages &amp; test failures</b> and fixes its trajectory before you even see it.</div>
</div>
</div>
</div>

<!--
Layer four — the one I promised separates a demo from a product: telemetry and the dashboard. A modern race car has hundreds of sensors watching tire heat, fuel mix, oil pressure — and when something drifts, the system corrects before the driver crashes. AI feedback sensors let the agent read its own telemetry: terminal error messages, syntax failures, failing tests. So it can autonomously correct its trajectory — fixing the mistake before you ever see it. A demo agent writes code and hopes. A product agent reads the gauges and fixes itself.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 4 · what it really is</div>

<h1>The error message IS the sensor</h1>

<div class="flex justify-center mt-5">
<div style="position:relative;width:1040px;height:200px">
<div class="el-node" style="position:absolute;left:0;top:70px;width:240px"><div class="n-title">Agent acts</div><div class="n-desc">writes code / runs cmd</div></div>
<div class="el-node" style="position:absolute;left:400px;top:70px;width:240px"><div class="n-title">Sensor reads</div><div class="n-desc">test / lint / type error</div></div>
<div class="el-node good" style="position:absolute;left:800px;top:70px;width:240px;border:1px solid rgba(47,208,110,.5);border-radius:14px"><div class="n-title race-green">Auto-correct</div><div class="n-desc">retry, fixed</div></div>
<svg viewBox="0 0 1040 200" style="position:absolute;inset:0;width:100%;height:100%">
<path class="flow-edge" d="M244 96 L396 96" fill="none" stroke="#2fd06e" stroke-width="3" opacity="0.5"/>
<path class="flow-edge" d="M644 96 L796 96" fill="none" stroke="#2fd06e" stroke-width="3" opacity="0.5"/>
<path class="flow-edge" d="M900 150 C900 196 140 196 140 150" fill="none" stroke="#2fd06e" stroke-width="3" opacity="0.4" stroke-dasharray="8 10"/>
</svg>
<div class="flow-packet" style="width:11px;height:11px;offset-path:path('M244 96 L396 96');background:#2fd06e;--flow-dur:1s"></div>
<div class="flow-packet" style="width:11px;height:11px;offset-path:path('M644 96 L796 96');background:#2fd06e;--flow-dur:1s;--flow-delay:.5s"></div>
<div class="flow-packet" style="width:10px;height:10px;offset-path:path('M900 150 C900 196 140 196 140 150');background:#f7c948;--flow-dur:1.6s;--flow-delay:1s"></div>
</div>
</div>

<div v-click class="race-small mt-4" style="color:var(--race-dim)">the loop that closes itself: act → read the gauge → correct → act</div>

<!--
Here's the reframe that makes this click: the error message is the sensor. When the agent acts — writes code, runs a command — the sensor reads the result: a failing test, a lint warning, a type error. That signal feeds straight back, and the agent auto-corrects and retries. That's the loop that closes itself: act, read the gauge, correct, act again — without a human in the middle for every lap.
-->

---
class: race-deck
---

<div class="el-kicker"><span class="dot"></span>Layer 4 · the tools</div>

<h1>Tools: feedback sensors</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
<div class="el-card">
<div class="hd"><ph-wrench-fill style="color:var(--race-green)" /> what teams use today</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-green)" /> observability: <b>LangSmith, Langfuse, Helicone</b>, Phoenix, Weave</li>
<li><ph-dot-outline-fill style="color:var(--race-green)" /> evals: promptfoo, DeepEval, Braintrust</li>
<li><ph-dot-outline-fill style="color:var(--race-green)" /> the agent reads: ruff, ESLint, <code>tsc</code>, mypy, pytest, jest</li>
</ul>
</div>
<div v-click class="el-card">
<div class="hd"><ph-toolbox-fill style="color:var(--race-red)" /> your toolbox</div>
<ul class="sig-list tight">
<li><ph-dot-outline-fill style="color:var(--race-red)" /> pipe compiler / test output <b>back into the loop</b></li>
<li><ph-dot-outline-fill style="color:var(--race-red)" /> a custom eval suite for your task</li>
<li><ph-dot-outline-fill style="color:var(--race-red)" /> OpenTelemetry tracing · retry / Reflexion patterns</li>
</ul>
</div>
</div>

<div v-click class="race-small mt-5" style="color:var(--race-dim)">observability is the <b style="color:var(--race-ink)">pit wall</b> watching · the test loop is the car correcting itself</div>

<!--
The tools for feedback. What teams use today: observability platforms — LangSmith, Langfuse, Helicone, Phoenix, Weave — to watch every lap. Eval frameworks — promptfoo, DeepEval, Braintrust — to score quality. And the everyday sensors the agent reads directly: ruff, ESLint, tsc, mypy, pytest, jest. Your toolbox: pipe compiler and test output straight back into the loop, build a custom eval suite for your specific task, add OpenTelemetry tracing, and use retry or Reflexion patterns. Observability is the pit wall watching; the test loop is the car correcting itself.
-->

---
class: race-deck center
---

<div class="el-kicker"><span class="dot"></span>One full lap</div>

<h1>How the whole car drives</h1>

<div class="flex justify-center mt-4">
<div style="position:relative;width:760px;height:380px">
<svg viewBox="0 0 760 380" style="position:absolute;inset:0;width:100%;height:100%">
<path d="M120 60 H640 a60 60 0 0 1 60 60 V260 a60 60 0 0 1 -60 60 H120 a60 60 0 0 1 -60 -60 V120 a60 60 0 0 1 60 -60 Z" fill="none" stroke="#2a2f36" stroke-width="26"/>
<path class="flow-edge" d="M120 60 H640 a60 60 0 0 1 60 60 V260 a60 60 0 0 1 -60 60 H120 a60 60 0 0 1 -60 -60 V120 a60 60 0 0 1 60 -60 Z" fill="none" stroke="#ff4338" stroke-width="2.5" opacity="0.4"/>
</svg>
<div class="race-engine" style="position:absolute;left:300px;top:160px;width:160px;height:60px;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ff4338">ENGINE</div>
<div style="position:absolute;left:0;top:0;width:34px;height:20px;border-radius:5px;background:#ff4338;box-shadow:0 0 14px rgba(255,67,56,.8);offset-path:path('M120 60 H640 a60 60 0 0 1 60 60 V260 a60 60 0 0 1 -60 60 H120 a60 60 0 0 1 -60 -60 V120 a60 60 0 0 1 60 -60 Z');offset-rotate:auto;animation:flowMove 5.5s linear infinite"></div>
<div style="position:absolute;left:0;top:0;width:10px;height:10px;border-radius:50%;background:#f7c948;offset-path:path('M120 60 H640 a60 60 0 0 1 60 60 V260 a60 60 0 0 1 -60 60 H120 a60 60 0 0 1 -60 -60 V120 a60 60 0 0 1 60 -60 Z');animation:flowMove 5.5s linear infinite;animation-delay:-2.7s"></div>
</div>
</div>

<div v-click class="race-sub mt-4" style="font-size:28px">rules <span class="race-cyan">steer</span> · skills <span class="race-yellow">drive</span> · hooks <span class="race-red">brake</span> · sensors <span class="race-green">correct</span> — every lap</div>

<!--
Put it all together and watch one full lap. The engine sits at the center making power. The chassis and steering — your rules — keep the car pointed down the track. The transmission and tires — your skills — put that power on the road. The brakes and traction control — your hooks — keep it out of the wall on every corner. And the telemetry — your sensors — reads each lap and trims the line. Rules steer, skills drive, hooks brake, sensors correct — lap after lap, faster every time.
-->

---
class: race-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="race-display mt-2" style="font-size:64px">Car <span class="race-red">→</span> Harness <span class="race-red">→</span> Tools</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1180px;margin-left:auto;margin-right:auto">
<div v-click class="race-layer chassis"><div class="ly-name race-cyan">Chassis &amp; Steering</div><div class="ly-part">rules → CLAUDE.md · AGENTS.md · schema</div></div>
<div v-click class="race-layer trans"><div class="ly-name race-yellow">Transmission &amp; Tires</div><div class="ly-part">skills → MCP · function calling · frameworks</div></div>
<div v-click class="race-layer brakes"><div class="ly-name race-red">Brakes &amp; Traction</div><div class="ly-part">hooks → PreToolUse · sandbox · guardrails</div></div>
<div v-click class="race-layer tele"><div class="ly-name race-green">Telemetry &amp; Dashboard</div><div class="ly-part">sensors → LangSmith · evals · test loop</div></div>
</div>

<div v-click class="race-small mt-6" style="color:var(--race-dim)">pause and screenshot — this is the whole field in one frame</div>

<!--
Here's your decoder ring. Chassis and steering are your rules — CLAUDE.md, AGENTS.md, schema enforcers. Transmission and tires are your skills — MCP, function calling, frameworks. Brakes and traction are your hooks — pre-tool-use checks, sandboxes, guardrails. Telemetry and dashboard are your sensors — LangSmith, evals, the test loop. Pause and screenshot this one — it's the whole field in a single frame.
-->

---
class: race-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Where are you?</div>

<h1>Go-kart → street car → F1</h1>

<div class="grid grid-cols-3 gap-6 mt-8" style="max-width:1200px;margin-left:auto;margin-right:auto">
<div class="el-card">
<div class="hd"><ph-flag-checkered-fill style="color:var(--race-dim)" /> Go-kart</div>
<div style="font-size:24px;line-height:1.4">engine + a prompt. No skills, no brakes. <b>A demo.</b></div>
</div>
<div v-click class="el-card warm">
<div class="hd"><ph-car-fill style="color:var(--race-yellow)" /> Street car</div>
<div style="font-size:24px;line-height:1.4">rules + a few skills + basic guardrails. <b>Useful, supervised.</b></div>
</div>
<div v-click class="el-card good">
<div class="hd"><ph-trophy-fill style="color:var(--race-green)" /> F1 car</div>
<div style="font-size:24px;line-height:1.4">all four layers + live telemetry. <b>Autonomous, trusted.</b></div>
</div>
</div>

<div v-click class="race-sub mt-8" style="font-size:28px">most "AI agents" are <span class="race-yellow">go-karts</span> — the harness is the upgrade</div>

<!--
So where's your agent on the grid? A go-kart is an engine plus a prompt — no real skills, no brakes. That's a demo. A street car adds rules, a few skills, and basic guardrails — useful, but you supervise it. An F1 car has all four layers plus live telemetry — autonomous, and trusted with real work. Here's the honest truth: most things people call AI agents today are go-karts. The harness is the upgrade path from go-kart to F1.
-->

---
class: race-deck center
---

<div class="race-sub mt-4">Harness Engineering — Explained Like a Race Car</div>

<div v-click class="mt-6 flex justify-center">
<span class="el-chip hot"><ph-thumbs-up-fill /> if this gave you a clean mental model, hit like — it tells me to make more agent deep-dives</span>
</div>

<div class="el-challenge mt-8" style="max-width:1040px;margin-left:auto;margin-right:auto">
<div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
<div style="font-size:34px;font-family:'Space Grotesk',sans-serif;font-weight:700">Which layer is <span class="race-red">weakest</span> in the agents you've built — steering, drive, brakes, or telemetry?</div>
<div class="race-sub mt-2">Drop it below — most teams are missing the same one.</div>
</div>

<div v-click class="race-sub mt-7">next: building your first MCP "tire" from scratch</div>

<!--
That's the whole car. If this gave you a clean mental model of harness engineering, hit the like button — it tells me to make more agent engineering deep-dives like this. And a challenge: which layer is weakest in the agents you've built — the steering, the drive, the brakes, or the telemetry? Drop it in the comments, because most teams are missing the same one. Next up, we'll build your first MCP tire from scratch. See you in the garage.
-->
