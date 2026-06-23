---
theme: default
title: "Multi-Agent Systems Explained"
info: |
  ## Multi-Agent Systems — How AI Agents & LLMs Work Together
  A beginner-to-practitioner walkthrough of multi-agent LLM systems: what they are,
  why you'd split one agent into many, the anatomy of an agent, the topologies
  (orchestrator-worker, pipeline, fan-out/fan-in, debate, swarm), communication &
  handoffs, shared vs private memory, planning + critic loops, the framework
  landscape (AutoGen / CrewAI / LangGraph / OpenAI Agents SDK / MS Agent Framework /
  Google ADK / CAMEL / MetaGPT), a concrete coding-team walkthrough, when it shines,
  the failure modes, the guardrails, and when NOT to reach for it.
  Teal Trust theme (.teal-trust-deck) — white bg, seafoam-teal dominant, single
  coral accent. One narration frame per v-click reveal, contiguous global indices.
class: teal-trust-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<!-- presenter photo placeholder — bleeds off the right edge (swap svg for <img src="...">) -->
<div class="tt-presenter">
  <svg width="150" height="170" viewBox="0 0 160 180" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="80" cy="56" r="30"/>
    <path d="M28 162 C 28 108 132 108 132 162"/>
  </svg>
  <div style="font-family:'JetBrains Mono',monospace;font-size:.68rem;letter-spacing:.2em;color:#8A91AD">PRESENTER</div>
</div>

<div style="max-width:1120px">
  <div class="el-kicker"><span class="dot"></span>AGENTIC AI · ONE IDEA</div>

  <div class="tt-headline" style="margin-top:.7rem">
    <span class="tt-h-teal">Multi-Agent Systems</span>
    <span class="tt-h-navy">how AI agents &amp; LLMs work together</span>
  </div>

  <div class="tt-hex" style="margin-top:1.7rem">
    <svg width="262" height="236" viewBox="0 0 200 180" fill="none">
      <path d="M60 18 L140 18 L182 90 L140 162 L60 162 L18 90 Z" stroke="#14B8A6" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="100" y1="90" x2="72" y2="72" stroke="#14B8A6" stroke-width="2"/>
      <line x1="100" y1="90" x2="128" y2="72" stroke="#14B8A6" stroke-width="2"/>
      <line x1="100" y1="90" x2="86" y2="120" stroke="#14B8A6" stroke-width="2"/>
      <line x1="100" y1="90" x2="120" y2="120" stroke="#14B8A6" stroke-width="2"/>
      <circle cx="100" cy="90" r="8" fill="#FF7A59"/>
      <circle cx="72" cy="72" r="6" fill="#14B8A6"/>
      <circle cx="128" cy="72" r="6" fill="#14B8A6"/>
      <circle cx="86" cy="120" r="6" fill="#14B8A6"/>
      <circle cx="120" cy="120" r="6" fill="#14B8A6"/>
    </svg>
  </div>

  <div class="tt-concepts" style="margin-top:1.7rem">
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="26" cy="18" r="8"/><circle cx="14" cy="36" r="8"/><circle cx="38" cy="36" r="8"/><line x1="26" y1="26" x2="16" y2="30"/><line x1="26" y1="26" x2="36" y2="30"/></svg></div>
      <div class="lab">Agents</div>
      <div class="sub">specialized LLM workers</div>
    </div>
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26 H40"/><path d="M34 20 L40 26 L34 32"/><path d="M42 26 H12" stroke="#02C39A" stroke-width="2.4"/><path d="M18 32 L12 26 L18 20" stroke="#02C39A" stroke-width="2.4"/></svg></div>
      <div class="lab">Talk</div>
      <div class="sub">handoffs &amp; messages</div>
    </div>
    <div class="tt-concept-card">
      <div class="ico"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="10" width="14" height="14" rx="2"/><rect x="30" y="10" width="14" height="14" rx="2"/><rect x="8" y="30" width="14" height="14" rx="2"/><rect x="30" y="30" width="14" height="14" rx="2"/><line x1="22" y1="17" x2="30" y2="17" stroke="#FF7A59"/><line x1="15" y1="24" x2="15" y2="30"/><line x1="37" y1="24" x2="37" y2="30"/></svg></div>
      <div class="lab">Build</div>
      <div class="sub">coordinated toward a goal</div>
    </div>
  </div>
</div>

<div class="tt-logo" style="position:absolute;left:3rem;bottom:1.5rem">
  <svg class="mark" viewBox="0 0 30 30" fill="none"><path d="M9 3 L21 3 L27 15 L21 27 L9 27 L3 15 Z" stroke="#14B8A6" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="15" r="3" fill="#FF7A59"/></svg>
  <span class="tt-wordmark"><span class="teal">Multi</span><span class="navy">Agent</span></span>
</div>

<div class="tt-duration" style="position:absolute;right:3rem;bottom:1.6rem"><span class="tri"></span>09:50</div>

<!--
Multi-agent systems are how you get a group of AI agents — each powered by an LLM — to collaborate on a job that's too big or too varied for one agent to handle alone. This deck is the full picture: what a multi-agent system is, why you'd split one agent into many, how the agents are built, the topologies they organize into, how they talk to each other, how they remember, how they plan and critique their own work, the frameworks you'd reach for, a concrete worked example, where the approach shines, where it breaks, and when you should just use a single agent instead.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>AGENTIC AI · ONE IDEA</div>

<h1 style="margin-top:.5rem;font-size:2.3rem">One agent is smart — <span class="tt-accent">several, specialized</span>, beat it</h1>

<div class="mt-4" style="max-width:1100px">
  A single LLM agent can reason, call tools, and loop. But ask it to be a researcher,
  a coder, a reviewer, and a project manager <i>at once</i> and it gets scattered:
  long context, mixed instructions, one bloated prompt. The fix isn't a bigger model —
  it's <span class="tt-accent">division of labor</span>. Give each agent a narrow role,
  a small context, and a clear job, then let them hand work to each other.
</div>

<div class="flex gap-6 mt-6" style="max-width:1100px">
  <div class="el-card tt-box" style="flex:1">
    <div class="el-small tt-dim" style="font-family:'JetBrains Mono',monospace;letter-spacing:.12em">ONE AGENT</div>
    <div class="mt-2" style="font-size:1.05rem">one brain · one context · one growing prompt</div>
    <div class="el-small tt-dim" style="margin-top:.6rem">jack of all trades → master of none. Context bloats, attention dilutes, the loop drifts.</div>
  </div>
  <div class="el-card tt-box active" style="flex:1.2">
    <div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.12em;color:#14B8A6">MULTI-AGENT</div>
    <div class="mt-2" style="font-size:1.05rem">many brains · short contexts · clean handoffs</div>
    <div class="el-small tt-dim" style="margin-top:.6rem">each agent owns one slice of the problem. Specialization, parallelism, and a critic that the worker can't ignore.</div>
  </div>
</div>

<div class="mt-5 flex gap-5">
  <span class="tt-chip">one generalist</span>
  <span class="tt-arrow hot"></span>
  <span class="tt-chip solid">a team of specialists</span>
</div>

<!--
Here's the one idea the whole deck hangs on. A single LLM agent is genuinely smart — it can reason, call tools, loop on a problem. But the moment you ask one agent to be a researcher, a coder, a reviewer, and a project manager all at once, it gets scattered: one giant context, mixed instructions, a bloated prompt, and attention that can't focus on anything. The fix is not a bigger model, it's division of labor. Give each agent a narrow role, a small context, and one clear job, and let them hand work to each other. One generalist becomes a team of specialists.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>RECAP · WHAT AN AGENT IS</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">An agent = <span class="tt-accent">LLM brain</span> + <span class="tt-seafoam">tools</span> + <span class="tt-navy">memory</span> + a <span class="tt-coral">loop</span></h1>

<div class="flex justify-center mt-6">
  <svg width="780" height="240" viewBox="0 0 780 240" fill="none">
    <rect x="40" y="70" width="150" height="100" rx="14" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
    <text x="115" y="110" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="20" fill="#1B1F3B">LLM</text>
    <text x="115" y="138" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">reason + decide</text>
    <line x1="190" y1="120" x2="250" y2="120" stroke="#8A91AD" stroke-width="2" marker-end="url(#a1)"/>
    <defs><marker id="a1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <rect x="252" y="70" width="150" height="100" rx="14" fill="#FFFFFF" stroke="#02C39A" stroke-width="2"/>
    <text x="327" y="110" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="20" fill="#1B1F3B">Tools</text>
    <text x="327" y="138" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">search · run code · API</text>
    <line x1="402" y1="120" x2="462" y2="120" stroke="#8A91AD" stroke-width="2" marker-end="url(#a2)"/>
    <defs><marker id="a2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <rect x="464" y="70" width="150" height="100" rx="14" fill="#FFFFFF" stroke="#1B1F3B" stroke-width="2"/>
    <text x="539" y="110" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="20" fill="#1B1F3B">Memory</text>
    <text x="539" y="138" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">what happened so far</text>
    <path d="M614 120 q40 0 40 -40 q0 -50 -80 -50 L115 30 q-40 0 -40 40" fill="none" stroke="#FF7A59" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#a3)"/>
    <defs><marker id="a3" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#FF7A59"/></marker></defs>
    <text x="380" y="22" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="13" fill="#FF7A59" font-weight="600">the loop: observe → act → repeat until done</text>
  </svg>
</div>

<div class="mt-4 grid grid-cols-4 gap-4" style="max-width:1100px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="text-align:center"><div class="el-small tt-dim" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em">BRAIN</div><div class="mt-1" style="font-size:.92rem">LLM picks the next move</div></div>
  <div class="el-card tt-box" style="text-align:center"><div class="el-small tt-dim" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em">TOOLS</div><div class="mt-1" style="font-size:.92rem">actions beyond text</div></div>
  <div class="el-card tt-box" style="text-align:center"><div class="el-small tt-dim" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em">MEMORY</div><div class="mt-1" style="font-size:.92rem">scratchpad + history</div></div>
  <div class="el-card tt-box" style="text-align:center"><div class="el-small tt-dim" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em">LOOP</div><div class="mt-1" style="font-size:.92rem">stop when the goal's met</div></div>
</div>

<!--
Before we multiply agents, remember what one agent is. An agent is an LLM brain that reasons and decides, plus tools that let it act beyond generating text — searching, running code, calling APIs — plus memory of what's happened so far, plus a loop that keeps observing, acting, and repeating until the goal is met. That loop is the part that turns a chatbot into an agent. Every agent in a multi-agent system has this same anatomy; the difference is that now there are several of them, each with its own brain, tools, memory, and loop, talking to each other.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>WHY GO MULTI?</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Four reasons to split one agent into <span class="tt-accent">a team</span></h1>

<div class="grid grid-cols-2 gap-5 mt-6" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-card">
    <div class="flex items-center gap-3"><span class="tt-badge">1</span><div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Specialization</div></div>
    <div class="el-small" style="margin-top:.5rem">A coding-only agent gets a tight system prompt, the right tools, no distractions. <b>Narrow role, sharper behavior</b> — the same way a person gets better at one thing by doing only that thing.</div>
  </div>
  <div class="el-card tt-card">
    <div class="flex items-center gap-3"><span class="tt-badge seafoam">2</span><div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Parallelism &amp; scale</div></div>
    <div class="el-small" style="margin-top:.5rem">Independent sub-tasks run at the same time. Three research agents each read a different source — <b>3× the work in the same wall-clock</b>, not 3× the latency.</div>
  </div>
  <div class="el-card tt-card">
    <div class="flex items-center gap-3"><span class="tt-badge">3</span><div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Robustness &amp; control</div></div>
    <div class="el-small" style="margin-top:.5rem">If one agent fails, the others can retry or route around it. Each step is a small, <b>inspectable, testable</b> unit — not a giant opaque blob.</div>
  </div>
  <div class="el-card tt-card">
    <div class="flex items-center gap-3"><span class="tt-badge seafoam">4</span><div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Separation of concerns</div></div>
    <div class="el-small" style="margin-top:.5rem">Planning, doing, and critiquing are different skills. Splitting them means a <b>critic the worker can't ignore</b>, and a planner freed from execution details.</div>
  </div>
</div>

<div class="mt-4 flex justify-center"><span class="tt-chip">one big prompt</span><span class="tt-arrow hot" style="margin:0 .8rem"></span><span class="tt-chip solid">roles + handoffs</span></div>

<!--
So why split one agent into a team? Four reasons. First, specialization: a coding-only agent gets a tight system prompt and the right tools with no distractions, and a narrow role makes behavior sharper — the same way a person improves by focusing on one thing. Second, parallelism and scale: independent sub-tasks run at the same time, so three research agents reading three different sources do three times the work in the same wall-clock, not three times the latency. Third, robustness and control: if one agent fails the others can retry or route around it, and each step is a small, inspectable, testable unit instead of one giant opaque blob. Fourth, separation of concerns: planning, doing, and critiquing are different skills, and splitting them gives you a critic the worker can't ignore and a planner freed from execution details.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>THE CAST</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Common <span class="tt-accent">roles</span> you'll hand out</h1>

<div class="mt-5 grid grid-cols-3 gap-4" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round"><circle cx="26" cy="26" r="9"/><circle cx="26" cy="26" r="17" stroke-dasharray="3 4"/><line x1="26" y1="9" x2="26" y2="5"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Orchestrator</div>
    <div class="el-small tt-dim">breaks the goal, routes work, decides done</div>
  </div>
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 40 L26 12 L42 40"/><line x1="16" y1="32" x2="36" y2="32"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Researcher</div>
    <div class="el-small tt-dim">gathers sources, summarizes findings</div>
  </div>
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14 H36 L30 26 V40 L22 36 V26 Z"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Coder</div>
    <div class="el-small tt-dim">writes &amp; edits code, runs tests</div>
  </div>
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="26" cy="26" r="16"/><path d="M18 26 L24 32 L34 20"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Critic / Reviewer</div>
    <div class="el-small tt-dim">checks output, finds gaps, sends back</div>
  </div>
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="14" width="28" height="24" rx="3"/><line x1="12" y1="22" x2="40" y2="22"/><line x1="20" y1="30" x2="32" y2="30"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Planner</div>
    <div class="el-small tt-dim">turns a goal into an ordered task list</div>
  </div>
  <div class="el-card tt-box" style="text-align:center">
    <div class="flex justify-center"><svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="#FF7A59" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M26 8 L42 16 V30 C42 38 34 44 26 46 C18 44 10 38 10 30 V16 Z"/></svg></div>
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin-top:.4rem">Guard / Validator</div>
    <div class="el-small tt-dim">enforces rules, blocks unsafe actions</div>
  </div>
</div>

<div class="mt-3 text-center el-small tt-dim">roles aren't fixed — an agent can wear several hats, or a hat can be a whole sub-team.</div>

<!--
These are the roles you'll hand out. The orchestrator breaks the goal into pieces, routes work, and decides when you're done. The researcher gathers sources and summarizes them. The coder writes and edits code and runs tests. The critic checks the output, finds the gaps, and sends work back. The planner turns a goal into an ordered task list. And the guard or validator enforces rules and blocks unsafe actions — that's the one coral-marked card, because it's the one you don't skip. None of these roles are fixed: an agent can wear several hats, or a single hat can be a whole sub-team.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>HOW THEY TALK</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Agents communicate by <span class="tt-accent">messages</span> &amp; <span class="tt-seafoam">shared state</span></h1>

<div class="flex gap-6 mt-5" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="flex:1">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem">Direct messages</div>
    <div class="el-small" style="margin-top:.5rem">Agent A sends a structured message to Agent B — a task, a question, a result. Like function calls with an LLM in between.</div>
    <div class="mt-3"><span class="mas-tok">handoff(task, context)</span></div>
    <div class="el-small tt-dim mt-2">explicit sender → receiver. Easy to trace, easy to over-couple.</div>
  </div>
  <div class="el-card tt-box" style="flex:1">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem">Shared state / blackboard</div>
    <div class="el-small" style="margin-top:.5rem">All agents read &amp; write a common <b>scratchpad</b> (a shared memory). Anyone can pick up where another left off — no point-to-point wiring.</div>
    <div class="mt-3"><span class="mas-tok">shared_state["draft"] = …</span></div>
    <div class="el-small tt-dim mt-2">loosely coupled, but race conditions &amp; schema drift to watch.</div>
  </div>
</div>

<div class="flex justify-center mt-5">
  <svg width="520" height="160" viewBox="0 0 520 160" fill="none">
    <circle cx="80" cy="80" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="80" y="86" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#1B1F3B">A</text>
    <line x1="108" y1="74" x2="240" y2="74" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#m1)"/>
    <defs><marker id="m1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <line x1="240" y1="86" x2="108" y2="86" stroke="#02C39A" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#m2)"/>
    <defs><marker id="m2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#02C39A"/></marker></defs>
    <text x="170" y="64" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#14B8A6">message</text>
    <text x="170" y="104" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#02C39A">reply</text>
    <rect x="250" y="50" width="120" height="60" rx="12" fill="#EAF4F2" stroke="#14B8A6" stroke-width="2"/>
    <text x="310" y="78" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">shared</text>
    <text x="310" y="96" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">state</text>
    <line x1="370" y1="80" x2="430" y2="80" stroke="#8A91AD" stroke-width="2" marker-end="url(#m3)"/>
    <defs><marker id="m3" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <circle cx="460" cy="80" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="460" y="86" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#1B1F3B">B</text>
  </svg>
</div>

<div class="text-center el-small tt-dim">two patterns, often combined: agents talk to each other <i>and</i> leave notes in a common space.</div>

<!--
Agents communicate two ways, and you usually combine them. The first is direct messages: agent A sends a structured message to agent B — a task, a question, a result — like function calls with an LLM in between. It's explicit sender to receiver, easy to trace, but easy to over-couple. The second is shared state, or a blackboard: all agents read and write a common scratchpad, so anyone can pick up where another left off with no point-to-point wiring. It's loosely coupled, but you have to watch for race conditions and schema drift. In practice agents both talk to each other and leave notes in a common space.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOPOLOGY · 1 / 5</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Orchestrator–worker <span class="tt-dim" style="font-weight:500">(hierarchical)</span></h1>

<div class="flex justify-center mt-5">
  <svg width="560" height="300" viewBox="0 0 560 300" fill="none">
    <circle cx="280" cy="60" r="32" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="280" y="67" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="18" fill="#FFFFFF">M</text>
    <text x="280" y="22" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#1B1F3B">orchestrator</text>
    <line x1="280" y1="92" x2="120" y2="180" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#t1)"/>
    <line x1="280" y1="92" x2="280" y2="180" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#t1)"/>
    <line x1="280" y1="92" x2="440" y2="180" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#t1)"/>
    <defs><marker id="t1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <circle cx="120" cy="210" r="28" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="120" y="217" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">W₁</text>
    <circle cx="280" cy="210" r="28" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="280" y="217" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">W₂</text>
    <circle cx="440" cy="210" r="28" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="440" y="217" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">W₃</text>
    <text x="120" y="258" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">research</text>
    <text x="280" y="258" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">code</text>
    <text x="440" y="258" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">test</text>
    <line x1="140" y1="210" x2="252" y2="210" stroke="#8A91AD" stroke-width="1.4" stroke-dasharray="3 4" opacity=".5"/>
    <line x1="308" y1="210" x2="412" y2="210" stroke="#8A91AD" stroke-width="1.4" stroke-dasharray="3 4" opacity=".5"/>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-3" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">SHAPE</div><div class="mt-1" style="font-size:.95rem">one manager plans &amp; delegates; workers do one job each, return results.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">GOOD FOR</div><div class="mt-1" style="font-size:.95rem">most tasks — clear control flow, easy to add a worker, easy to reason about.</div></div>
</div>

<!--
Topology one of five: the orchestrator-worker pattern, also called hierarchical. One manager agent plans and delegates, and each worker does one job and returns its result. The manager sends tasks down, the workers send results back up. It's the default for most tasks because the control flow is clear, it's easy to add another worker, and it's easy to reason about who did what. If you're not sure which topology to pick, start here.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOPOLOGY · 2 / 5</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Sequential pipeline <span class="tt-dim" style="font-weight:500">(a DAG)</span></h1>

<div class="flex justify-center mt-6">
  <svg width="760" height="150" viewBox="0 0 760 150" fill="none">
    <circle cx="70" cy="75" r="30" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="70" y="82" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">P</text>
    <text x="70" y="125" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">plan</text>
    <line x1="100" y1="75" x2="200" y2="75" stroke="#14B8A6" stroke-width="2.4" marker-end="url(#p1)"/>
    <defs><marker id="p1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <circle cx="230" cy="75" r="30" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="230" y="82" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">R</text>
    <text x="230" y="125" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">research</text>
    <line x1="260" y1="75" x2="360" y2="75" stroke="#14B8A6" stroke-width="2.4" marker-end="url(#p1)"/>
    <circle cx="390" cy="75" r="30" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="390" y="82" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">C</text>
    <text x="390" y="125" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">code</text>
    <line x1="420" y1="75" x2="520" y2="75" stroke="#14B8A6" stroke-width="2.4" marker-end="url(#p1)"/>
    <circle cx="550" cy="75" r="30" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="550" y="82" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">T</text>
    <text x="550" y="125" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">test</text>
    <line x1="580" y1="75" x2="680" y2="75" stroke="#FF7A59" stroke-width="2.4" marker-end="url(#p2)"/>
    <defs><marker id="p2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#FF7A59"/></marker></defs>
    <circle cx="710" cy="75" r="30" fill="#FFFFFF" stroke="#FF7A59" stroke-width="2.4"/>
    <text x="710" y="82" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#FF7A59">✓</text>
    <text x="710" y="125" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">done</text>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-4" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">SHAPE</div><div class="mt-1" style="font-size:.95rem">a directed acyclic graph — each agent's output feeds the next, in order.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">GOOD FOR</div><div class="mt-1" style="font-size:.95rem">predictable, repeatable workflows — content pipelines, ETL-ish transforms, report generation.</div></div>
</div>

<div class="text-center mt-3 el-small tt-dim">the most "engineering-y" topology — deterministic, cacheable, easy to test stage-by-stage.</div>

<!--
Topology two: the sequential pipeline, a directed acyclic graph. Each agent's output feeds the next, in order — plan, research, code, test, done. There's no looping back, just a straight chain of dependencies. This is the most engineering-y topology: deterministic, cacheable, and easy to test stage by stage. It suits predictable, repeatable workflows like content pipelines, report generation, or transform-style jobs where you know the steps in advance.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOPOLOGY · 3 / 5</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Parallel fan-out / fan-in <span class="tt-dim" style="font-weight:500">(map–reduce)</span></h1>

<div class="flex justify-center mt-5">
  <svg width="620" height="280" viewBox="0 0 620 280" fill="none">
    <circle cx="60" cy="140" r="30" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="60" y="147" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#FFFFFF">F</text>
    <text x="60" y="190" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">fan-out</text>
    <line x1="90" y1="140" x2="240" y2="60" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#f1)"/>
    <line x1="90" y1="140" x2="240" y2="140" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#f1)"/>
    <line x1="90" y1="140" x2="240" y2="220" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#f1)"/>
    <defs><marker id="f1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <circle cx="270" cy="60" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="270" y="66" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">W₁</text>
    <circle cx="270" cy="140" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="270" y="146" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">W₂</text>
    <circle cx="270" cy="220" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="270" y="226" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">W₃</text>
    <line x1="296" y1="60" x2="446" y2="140" stroke="#02C39A" stroke-width="2.2" marker-end="url(#f2)"/>
    <line x1="296" y1="140" x2="446" y2="140" stroke="#02C39A" stroke-width="2.2" marker-end="url(#f2)"/>
    <line x1="296" y1="220" x2="446" y2="140" stroke="#02C39A" stroke-width="2.2" marker-end="url(#f2)"/>
    <defs><marker id="f2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#02C39A"/></marker></defs>
    <circle cx="480" cy="140" r="30" fill="#02C39A" stroke="#02C39A" stroke-width="2.4"/>
    <text x="480" y="147" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">G</text>
    <text x="480" y="190" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">fan-in</text>
    <line x1="510" y1="140" x2="580" y2="140" stroke="#8A91AD" stroke-width="2" marker-end="url(#f3)"/>
    <defs><marker id="f3" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <text x="595" y="145" font-family="'JetBrains Mono',monospace" font-size="13" fill="#1B1F3B">⟶</text>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-3" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">SHAPE</div><div class="mt-1" style="font-size:.95rem">split the task, run parts <b>concurrently</b>, then merge the results.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">GOOD FOR</div><div class="mt-1" style="font-size:.95rem">embarrassingly parallel work — multi-source research, batch summarization, test suites.</div></div>
</div>

<!--
Topology three: parallel fan-out and fan-in, the map-reduce pattern. You split the task, run the parts concurrently across several worker agents, then merge their results back together. Fan-out, parallel workers, fan-in. It's made for embarrassingly parallel work: research across many sources at once, batch summarization, or running a whole test suite where each worker handles a chunk. The win is latency — three workers run in the time of one, not three times the time.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOPOLOGY · 4 / 5</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Debate / voting <span class="tt-dim" style="font-weight:500">(adversarial)</span></h1>

<div class="flex justify-center mt-5">
  <svg width="620" height="280" viewBox="0 0 620 280" fill="none">
    <circle cx="170" cy="70" r="30" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="170" y="77" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">A</text>
    <text x="170" y="120" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">propose</text>
    <circle cx="450" cy="70" r="30" fill="#FFFFFF" stroke="#FF7A59" stroke-width="2.4"/>
    <text x="450" y="77" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#FF7A59">B</text>
    <text x="450" y="120" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">critique</text>
    <line x1="200" y1="60" x2="420" y2="60" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#d1)"/>
    <line x1="420" y1="80" x2="200" y2="80" stroke="#FF7A59" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#d2)"/>
    <defs><marker id="d1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <defs><marker id="d2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#FF7A59"/></marker></defs>
    <text x="310" y="50" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#14B8A6">claim</text>
    <text x="310" y="98" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#FF7A59">rebut</text>
    <line x1="170" y1="100" x2="290" y2="200" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#d3)"/>
    <line x1="450" y1="100" x2="330" y2="200" stroke="#FF7A59" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#d3)"/>
    <defs><marker id="d3" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <circle cx="310" cy="230" r="32" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="310" y="237" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#FFFFFF">J</text>
    <text x="310" y="280" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">judge / vote</text>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-2" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">SHAPE</div><div class="mt-1" style="font-size:.95rem">agents take <b>opposing</b> views, argue, then a judge (or vote) picks the answer.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">GOOD FOR</div><div class="mt-1" style="font-size:.95rem">high-stakes answers — math, factual QA, code review. The disagreement <i>surfaces</i> errors.</div></div>
</div>

<!--
Topology four: debate or voting, the adversarial pattern. Agents take opposing views — one proposes, another critiques — they argue back and forth, and then a judge agent or a vote picks the answer. The point isn't the argument, it's that the disagreement surfaces errors you'd never catch if one agent just answered. This is the pattern you reach for when the answer matters: hard math, factual question-answering, code review. A confident wrong answer is the failure mode this topology fights.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOPOLOGY · 5 / 5</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Peer-to-peer / swarm <span class="tt-dim" style="font-weight:500">(emergent)</span></h1>

<div class="flex justify-center mt-5">
  <svg width="520" height="260" viewBox="0 0 520 260" fill="none">
    <g stroke="#14B8A6" stroke-width="1.6" opacity=".55">
      <line x1="120" y1="70" x2="260" y2="50"/><line x1="260" y1="50" x2="400" y2="70"/>
      <line x1="120" y1="70" x2="180" y2="180"/><line x1="400" y1="70" x2="340" y2="180"/>
      <line x1="180" y1="180" x2="260" y2="210"/><line x1="340" y1="180" x2="260" y2="210"/>
      <line x1="120" y1="70" x2="340" y2="180" stroke-dasharray="3 4"/>
      <line x1="400" y1="70" x2="180" y2="180" stroke-dasharray="3 4"/>
      <line x1="260" y1="50" x2="260" y2="210" stroke-dasharray="3 4"/>
    </g>
    <circle cx="120" cy="70" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="120" y="76" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">A</text>
    <circle cx="260" cy="50" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="260" y="56" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">B</text>
    <circle cx="400" cy="70" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="400" y="76" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">C</text>
    <circle cx="180" cy="180" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="180" y="186" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">D</text>
    <circle cx="340" cy="180" r="26" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="340" y="186" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">E</text>
    <circle cx="260" cy="210" r="26" fill="#FFFFFF" stroke="#FF7A59" stroke-width="2.4"/>
    <text x="260" y="216" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#FF7A59">?</text>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-2" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">SHAPE</div><div class="mt-1" style="font-size:.95rem">no central boss — agents talk to whoever's relevant; behavior <b>emerges</b> from local rules.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">GOOD FOR</div><div class="mt-1" style="font-size:.95rem">open-ended, exploratory tasks — game worlds, simulations, large role-play. <span class="tt-coral">Hardest to control.</span></div></div>
</div>

<!--
Topology five: peer-to-peer or swarm, the emergent pattern. There's no central boss. Agents talk to whoever is relevant at the moment, and the group's behavior emerges from local rules rather than a plan handed down from above. This is the right shape for open-ended, exploratory tasks — game worlds, simulations, large role-play scenarios like CAMEL's two-agent role-play. It's also the hardest to control: with no orchestrator, you give up a lot of predictability, so you reach for it only when the exploration itself is the point.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>THE HANDOFF</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Passing control = passing <span class="tt-accent">context</span></h1>

<div class="flex justify-center mt-5">
  <svg width="640" height="220" viewBox="0 0 640 220" fill="none">
    <circle cx="120" cy="110" r="34" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="120" y="117" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#1B1F3B">A</text>
    <text x="120" y="165" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">researcher</text>
    <circle cx="520" cy="110" r="34" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="520" y="117" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#1B1F3B">B</text>
    <text x="520" y="165" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">coder</text>
    <line x1="156" y1="110" x2="482" y2="110" stroke="#14B8A6" stroke-width="2.6" marker-end="url(#h1)"/>
    <defs><marker id="h1" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <text x="320" y="100" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="13" fill="#14B8A6" font-weight="600">handoff</text>
    <rect x="250" y="125" width="140" height="46" rx="10" fill="#EAF4F2" stroke="#14B8A6" stroke-width="1.6"/>
    <text x="320" y="145" text-anchor="middle" font-family="'Inter',sans-serif" font-size="11" fill="#1B1F3B">findings + instructions</text>
    <text x="320" y="162" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#4A5275">to_agent = "coder"</text>
  </svg>
</div>

<div class="grid grid-cols-3 gap-4 mt-3" style="max-width:1080px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">WHAT</div><div class="mt-1" style="font-size:.92rem">a structured payload: results so far + a task + the next agent's name.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">WHY</div><div class="mt-1" style="font-size:.92rem">the receiver gets a <b>fresh, scoped context</b> — not A's whole history.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">WATCH</div><div class="mt-1" style="font-size:.92rem">pass <b>too much</b> and you recreate the context bloat you split to escape.</div></div>
</div>

<!--
The handoff is the unit of cooperation. When agent A finishes and hands off to agent B, it doesn't dump its entire history. It passes a structured payload: the results so far, a clear task, and the name of the agent that should pick it up next. The receiver starts with a fresh, scoped context — the researcher's findings and instructions for the coder, not the researcher's whole chain of thought. The thing to watch is the trap you just escaped: pass too much context in the handoff and you recreate the bloat you split into agents to avoid.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>MEMORY</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Shared vs <span class="tt-accent">private</span> memory</h1>

<div class="flex gap-6 mt-5" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="flex:1">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem">Private (per-agent)</div>
    <div class="el-small" style="margin-top:.5rem">Each agent's own scratchpad — its reasoning, tool calls, intermediate notes. <b>Scoped</b>, so one agent's mess doesn't leak into another's context.</div>
    <div class="el-small tt-dim" style="margin-top:.6rem">keeps contexts small &amp; focused → better behavior per agent.</div>
  </div>
  <div class="el-card tt-box active" style="flex:1">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;color:#14B8A6">Shared (blackboard)</div>
    <div class="el-small" style="margin-top:.5rem">A common store agents read/write — the running draft, the spec, the task board. The <b>coordination surface</b> the team gathers around.</div>
    <div class="el-small tt-dim" style="margin-top:.6rem">the spec lives once; no agent carries a stale copy.</div>
  </div>
</div>

<div class="flex justify-center mt-5">
  <svg width="560" height="170" viewBox="0 0 560 170" fill="none">
    <rect x="220" y="40" width="120" height="90" rx="12" fill="#EAF4F2" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="280" y="74" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">SHARED</text>
    <text x="280" y="98" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">spec · draft · tasks</text>
    <line x1="160" y1="85" x2="218" y2="85" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#s1)"/>
    <line x1="400" y1="85" x2="342" y2="85" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#s1)"/>
    <defs><marker id="s1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <line x1="218" y1="108" x2="160" y2="108" stroke="#02C39A" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#s2)"/>
    <line x1="342" y1="108" x2="400" y2="108" stroke="#02C39A" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#s2)"/>
    <defs><marker id="s2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#02C39A"/></marker></defs>
    <circle cx="120" cy="96" r="28" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="120" y="103" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">A</text>
    <circle cx="440" cy="96" r="28" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.2"/>
    <text x="440" y="103" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#1B1F3B">B</text>
    <circle cx="80" cy="150" r="3" fill="#8A91AD"/><circle cx="120" cy="150" r="3" fill="#8A91AD"/><circle cx="160" cy="150" r="3" fill="#8A91AD"/>
    <text x="120" y="40" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="10" fill="#8A91AD">private notes</text>
  </svg>
</div>

<div class="text-center el-small tt-dim">rule of thumb: reasoning stays private; artifacts the team needs go in shared.</div>

<!--
Memory comes in two kinds and you use both. Private, per-agent memory is each agent's own scratchpad — its reasoning, tool calls, intermediate notes — scoped so one agent's mess doesn't leak into another's context, which keeps contexts small and behavior sharp. Shared memory, the blackboard, is a common store agents read and write: the running draft, the spec, the task board — the coordination surface the team gathers around. The rule of thumb is that reasoning stays private, but the artifacts the team needs — the spec, the draft, the plan — go in shared, so the spec lives once and no agent carries a stale copy.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>PLANNING</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">The manager <span class="tt-accent">plans</span>, the workers <span class="tt-seafoam">execute</span></h1>

<div class="flex justify-center mt-5">
  <svg width="700" height="240" viewBox="0 0 700 240" fill="none">
    <circle cx="350" cy="45" r="30" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="350" y="52" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#FFFFFF">M</text>
    <text x="350" y="18" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">"build a web scraper"</text>
    <line x1="320" y1="68" x2="140" y2="140" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#pl1)"/>
    <line x1="350" y1="75" x2="350" y2="140" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#pl1)"/>
    <line x1="380" y1="68" x2="560" y2="140" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#pl1)"/>
    <defs><marker id="pl1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <rect x="60" y="140" width="160" height="50" rx="10" fill="#FFFFFF" stroke="#02C39A" stroke-width="2"/>
    <text x="140" y="160" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">pick libraries</text>
    <text x="140" y="178" text-anchor="middle" font-family="'Inter',sans-serif" font-size="11" fill="#4A5275">→ researcher</text>
    <rect x="270" y="140" width="160" height="50" rx="10" fill="#FFFFFF" stroke="#02C39A" stroke-width="2"/>
    <text x="350" y="160" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">write code</text>
    <text x="350" y="178" text-anchor="middle" font-family="'Inter',sans-serif" font-size="11" fill="#4A5275">→ coder</text>
    <rect x="480" y="140" width="160" height="50" rx="10" fill="#FFFFFF" stroke="#02C39A" stroke-width="2"/>
    <text x="560" y="160" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">write tests</text>
    <text x="560" y="178" text-anchor="middle" font-family="'Inter',sans-serif" font-size="11" fill="#4A5275">→ tester</text>
    <line x1="220" y1="165" x2="270" y2="165" stroke="#8A91AD" stroke-width="1.6" marker-end="url(#pl2)"/>
    <line x1="430" y1="165" x2="480" y2="165" stroke="#8A91AD" stroke-width="1.6" marker-end="url(#pl2)"/>
    <defs><marker id="pl2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
  </svg>
</div>

<div class="grid grid-cols-2 gap-5 mt-3" style="max-width:1000px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">PLAN</div><div class="mt-1" style="font-size:.95rem">decompose the goal into ordered, delegable sub-tasks — before touching tools.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">EXECUTE</div><div class="mt-1" style="font-size:.95rem">each worker owns one sub-task end-to-end; the manager tracks &amp; re-plans on failure.</div></div>
</div>

<!--
Planning is what makes a team feel organized rather than chaotic. The manager agent decomposes the goal into ordered, delegable sub-tasks before anyone touches a tool — build a web scraper becomes pick libraries, write code, write tests — and assigns each to a specialist. Then each worker owns its sub-task end to end while the manager tracks progress and re-plans when something fails. Separating planning from execution is the whole point of having a manager: it thinks about the shape of the work so the workers can think only about their piece.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>THE CRITIC LOOP</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Build → <span class="tt-accent">critique</span> → revise → repeat</h1>

<div class="flex justify-center mt-5">
  <svg width="640" height="260" viewBox="0 0 640 260" fill="none">
    <circle cx="120" cy="130" r="34" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="120" y="137" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#1B1F3B">W</text>
    <text x="120" y="185" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">worker</text>
    <line x1="156" y1="130" x2="280" y2="130" stroke="#14B8A6" stroke-width="2.4" marker-end="url(#c1)"/>
    <defs><marker id="c1" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <text x="218" y="120" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#14B8A6">draft</text>
    <circle cx="320" cy="130" r="34" fill="#FFFFFF" stroke="#FF7A59" stroke-width="2.4"/>
    <text x="320" y="137" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="16" fill="#FF7A59">C</text>
    <text x="320" y="185" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">critic</text>
    <path d="M356 130 q90 0 90 -60 q0 -70 -160 -70 L156 70 q-30 0 -30 50" fill="none" stroke="#FF7A59" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#c2)"/>
    <defs><marker id="c2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#FF7A59"/></marker></defs>
    <text x="440" y="60" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#FF7A59">"fix X, redo Y"</text>
    <line x1="356" y1="150" x2="500" y2="150" stroke="#02C39A" stroke-width="2.4" marker-end="url(#c3)"/>
    <defs><marker id="c3" markerWidth="11" markerHeight="11" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#02C39A"/></marker></defs>
    <circle cx="540" cy="150" r="34" fill="#02C39A" stroke="#02C39A" stroke-width="2.4"/>
    <text x="540" y="158" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="18" fill="#1B1F3B">✓</text>
    <text x="540" y="205" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">accepted</text>
    <text x="430" y="140" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#02C39A">pass</text>
  </svg>
</div>

<div class="grid grid-cols-3 gap-4 mt-3" style="max-width:1080px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#14B8A6">WORKER</div><div class="mt-1" style="font-size:.92rem">produces a draft — code, answer, doc.</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#FF7A59">CRITIC</div><div class="mt-1" style="font-size:.92rem">reviews against a checklist; returns specific fixes — not "try again".</div></div>
  <div class="el-card tt-box"><div class="el-small" style="font-family:'JetBrains Mono',monospace;letter-spacing:.1em;color:#02C39A">LOOP</div><div class="mt-1" style="font-size:.92rem">bounded retries; accept when criteria pass (or budget runs out).</div></div>
</div>

<!--
The critic loop is the single biggest quality lever in multi-agent systems. A worker produces a draft — code, an answer, a document. A separate critic agent reviews it against an explicit checklist and returns specific fixes, not a vague "try again." The worker revises, and they loop, with bounded retries, until the criteria pass or the budget runs out. The reason this works is separation: a worker can't easily spot its own mistakes, and an LLM that both writes and grades itself tends to rubber-stamp. A separate critic with a checklist breaks that. Notice the critic is the one coral node — it's where you set the bar.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>TOOLS &amp; DELEGATION</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">An agent's "tool" can be <span class="tt-accent">another agent</span></h1>

<div class="mt-5 grid grid-cols-2 gap-6" style="max-width:1100px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem">Flat tools</div>
    <div class="el-small" style="margin-top:.5rem">Functions the agent calls directly: <span class="mas-tok">search()</span>, <span class="mas-tok">run_code()</span>, <span class="mas-tok">http_get()</span>. Deterministic, fast, cheap.</div>
    <div class="el-small tt-dim" style="margin-top:.5rem">the agent is the only LLM in the call.</div>
  </div>
  <div class="el-card tt-box active">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;color:#14B8A6">Agent-as-tool (delegation)</div>
    <div class="el-small" style="margin-top:.5rem">The orchestrator treats a sub-agent <i>like</i> a tool: <span class="mas-tok">delegate("researcher", q)</span> returns a synthesized answer, not raw data.</div>
    <div class="el-small tt-dim" style="margin-top:.5rem">a mini multi-agent system nested inside a tool call.</div>
  </div>
</div>

<div class="flex justify-center mt-5">
  <svg width="600" height="200" viewBox="0 0 600 200" fill="none">
    <circle cx="80" cy="100" r="32" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="80" y="107" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#FFFFFF">M</text>
    <text x="80" y="150" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">orchestrator</text>
    <line x1="114" y1="100" x2="220" y2="60" stroke="#8A91AD" stroke-width="1.8" marker-end="url(#tg1)"/>
    <line x1="114" y1="100" x2="220" y2="100" stroke="#8A91AD" stroke-width="1.8" marker-end="url(#tg1)"/>
    <line x1="114" y1="100" x2="220" y2="140" stroke="#8A91AD" stroke-width="1.8" marker-end="url(#tg1)"/>
    <defs><marker id="tg1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8A91AD"/></marker></defs>
    <rect x="222" y="46" width="120" height="32" rx="8" fill="#EAF4F2" stroke="#14B8A6" stroke-width="1.8"/>
    <text x="282" y="67" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="12" fill="#14B8A6">search()</text>
    <rect x="222" y="86" width="120" height="32" rx="8" fill="#EAF4F2" stroke="#14B8A6" stroke-width="1.8"/>
    <text x="282" y="107" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="12" fill="#14B8A6">run_code()</text>
    <rect x="222" y="126" width="120" height="32" rx="8" fill="#EAF4F2" stroke="#14B8A6" stroke-width="1.8"/>
    <text x="282" y="147" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="12" fill="#14B8A6">http_get()</text>
    <line x1="342" y1="100" x2="440" y2="100" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#tg2)"/>
    <defs><marker id="tg2" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <circle cx="480" cy="100" r="32" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="480" y="107" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="15" fill="#1B1F3B">R</text>
    <text x="480" y="150" text-anchor="middle" font-family="'Inter',sans-serif" font-size="12" fill="#4A5275">sub-agent</text>
    <text x="412" y="92" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="10" fill="#14B8A6">delegate</text>
  </svg>
</div>

<div class="text-center el-small tt-dim">delegation is recursion: teams can nest — a worker that is itself a small team.</div>

<!--
A tool isn't always a function. There are two kinds. Flat tools are functions the agent calls directly — search, run code, an HTTP get — deterministic, fast, cheap, and the agent is the only LLM in the call. The second kind is agent-as-tool, or delegation: the orchestrator treats a sub-agent like a tool, calling delegate-researcher with a question and getting back a synthesized answer instead of raw data. That's a mini multi-agent system nested inside a tool call. And delegation is recursive — a worker can itself be a small team, so the whole structure can nest. This is how you scale without one agent's context growing forever.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>FRAMEWORKS</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">The <span class="tt-accent">landscape</span> — what you'd reach for</h1>

<div class="grid grid-cols-2 gap-4 mt-5" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box">
    <div class="mas-prop"><div class="k">AutoGen</div><div class="v">Microsoft. Conversational group chat; agents talk in rounds, you pick a speaker-selection strategy.</div></div>
    <div class="mas-prop"><div class="k">CrewAI</div><div class="v">Role-first &amp; ergonomic. Define a <b>crew</b> of agents with roles/goals/backstory, give them <b>tasks</b>, pick a process (sequential / hierarchical).</div></div>
    <div class="mas-prop"><div class="k">LangGraph</div><div class="v">Graph-as-code. State machine with nodes = agents/tools, edges = routing. Most control over flow &amp; state.</div></div>
    <div class="mas-prop"><div class="k">OpenAI Agents SDK</div><div class="v">Successor to Swarm. Agents + <b>handoffs</b> + guardrails, first-class.</div></div>
  </div>
  <div class="el-card tt-box">
    <div class="mas-prop"><div class="k">MS Agent Framework</div><div class="v">.NET + Python, unified. Threads, tools, workflows, hosted endpoints — see the MSAF deck.</div></div>
    <div class="mas-prop"><div class="k">Google ADK</div><div class="v">Agent Development Kit. Multi-agent + sessions + built-in A2A protocol.</div></div>
    <div class="mas-prop"><div class="k">CAMEL</div><div class="v">Role-play-first. Two agents (user / assistant roles) converse to solve tasks autonomously.</div></div>
    <div class="mas-prop"><div class="k">MetaGPT</div><div class="v">Software-engineering <i>SOPs</i> encoded as a multi-agent team (PM / arch / eng / QA).</div></div>
  </div>
</div>

<div class="mt-4 flex justify-center gap-3">
  <span class="tt-chip">ergonomic → CrewAI</span>
  <span class="tt-chip solid">control → LangGraph</span>
  <span class="tt-chip seafoam">conversational → AutoGen</span>
</div>

<!--
Here's the framework landscape. AutoGen, from Microsoft, is conversational: agents talk in group-chat rounds and you pick a speaker-selection strategy. CrewAI is role-first and ergonomic — you define a crew of agents, each with a role, goal, and backstory, give them tasks, and pick a process like sequential or hierarchical. LangGraph is graph-as-code: a state machine where nodes are agents or tools and edges are routing, giving you the most control over flow and state. The OpenAI Agents SDK, the successor to Swarm, makes agents, handoffs, and guardrails first-class. Microsoft Agent Framework targets .NET and Python with threads, tools, workflows, and hosted endpoints. Google's ADK adds multi-agent plus sessions plus a built-in agent-to-agent protocol. CAMEL is role-play-first — two agents in user and assistant roles converse to solve tasks. And MetaGPT encodes software-engineering standard operating procedures as a multi-agent team. The shorthand: ergonomic leans CrewAI, fine control leans LangGraph, conversational leans AutoGen.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>WORKED EXAMPLE</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">A coding team, end to end</h1>

<div class="flex justify-center mt-4">
  <svg width="720" height="250" viewBox="0 0 720 250" fill="none">
    <circle cx="360" cy="40" r="30" fill="#14B8A6" stroke="#14B8A6" stroke-width="2.4"/>
    <text x="360" y="47" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="14" fill="#FFFFFF">PM</text>
    <text x="360" y="14" text-anchor="middle" font-family="'Inter',sans-serif" font-size="11" fill="#4A5275">"ship a CLI timer app"</text>
    <line x1="330" y1="62" x2="150" y2="120" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#we1)"/>
    <line x1="360" y1="70" x2="360" y2="120" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#we1)"/>
    <line x1="390" y1="62" x2="570" y2="120" stroke="#14B8A6" stroke-width="2.2" marker-end="url(#we1)"/>
    <defs><marker id="we1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <rect x="80" y="120" width="140" height="44" rx="10" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
    <text x="150" y="140" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">Architect</text>
    <text x="150" y="156" text-anchor="middle" font-family="'Inter',sans-serif" font-size="10" fill="#4A5275">design + spec</text>
    <rect x="290" y="120" width="140" height="44" rx="10" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
    <text x="360" y="140" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#1B1F3B">Engineer</text>
    <text x="360" y="156" text-anchor="middle" font-family="'Inter',sans-serif" font-size="10" fill="#4A5275">write code</text>
    <rect x="500" y="120" width="140" height="44" rx="10" fill="#FFFFFF" stroke="#FF7A59" stroke-width="2"/>
    <text x="570" y="140" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#FF7A59">QA / Critic</text>
    <text x="570" y="156" text-anchor="middle" font-family="'Inter',sans-serif" font-size="10" fill="#4A5275">test + review</text>
    <line x1="220" y1="142" x2="288" y2="142" stroke="#14B8A6" stroke-width="1.8" marker-end="url(#we2)"/>
    <line x1="430" y1="142" x2="498" y2="142" stroke="#14B8A6" stroke-width="1.8" marker-end="url(#we2)"/>
    <defs><marker id="we2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#14B8A6"/></marker></defs>
    <path d="M570 166 q0 40 -210 40 q-210 0 -210 -24" fill="none" stroke="#FF7A59" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#we3)"/>
    <defs><marker id="we3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#FF7A59"/></marker></defs>
    <text x="360" y="222" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="11" fill="#FF7A59">fail → back to engineer</text>
  </svg>
</div>

<div class="grid grid-cols-4 gap-3 mt-3" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="text-align:center"><span class="tt-badge">1</span><div class="el-small" style="margin-top:.3rem">PM writes a brief</div></div>
  <div class="el-card tt-box" style="text-align:center"><span class="tt-badge seafoam">2</span><div class="el-small" style="margin-top:.3rem">Architect designs + spec</div></div>
  <div class="el-card tt-box" style="text-align:center"><span class="tt-badge">3</span><div class="el-small" style="margin-top:.3rem">Engineer implements</div></div>
  <div class="el-card tt-box" style="text-align:center"><span class="tt-badge seafoam">4</span><div class="el-small" style="margin-top:.3rem">QA tests + loops fixes</div></div>
</div>

<!--
A concrete worked example: a small software team that ships a CLI timer app. A project-manager agent writes a brief from the goal. An architect agent designs the modules and writes a spec. An engineer agent implements the code from the spec. A QA critic agent writes and runs tests and reviews the result — and if a test fails, it routes the work back to the engineer with specific fixes, looping until the tests pass. This is essentially the MetaGPT and ChatDev shape: standard software-engineering roles encoded as agents, with a critic that closes the loop. The coral QA node is the one that decides the work is actually done.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>WHERE IT SHINES</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Use cases where <span class="tt-accent">a team</span> wins</h1>

<div class="grid grid-cols-2 gap-5 mt-5" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-card">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Software development</div>
    <div class="el-small" style="margin-top:.4rem">Devin, Cursor agents, ChatDev, MetaGPT — plan / code / test / review as distinct roles. The critic loop is the whole game.</div>
  </div>
  <div class="el-card tt-card">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Research &amp; analysis</div>
    <div class="el-small" style="margin-top:.4rem">Fan out researchers across sources, a synthesizer merges, a critic fact-checks citations. Faster + more thorough than one agent.</div>
  </div>
  <div class="el-card tt-card">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Customer-support triage</div>
    <div class="el-small" style="margin-top:.4rem">Router classifies the ticket; specialist agents handle billing, tech, account-recovery; an escalation agent catches the edge cases.</div>
  </div>
  <div class="el-card tt-card">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem">Content &amp; data pipelines</div>
    <div class="el-small" style="margin-top:.4rem">Outline → draft → fact-check → edit → format. Each stage a specialist; the DAG makes it cacheable and resumable.</div>
  </div>
</div>

<div class="mt-4 flex justify-center"><span class="tt-chip">common thread</span><span class="tt-arrow hot" style="margin:0 .8rem"></span><span class="tt-chip solid">a job with separable steps &amp; a real critic</span></div>

<!--
Where does a team actually win? Software development is the poster child — Devin, Cursor's agents, ChatDev, MetaGPT all split plan, code, test, and review into distinct roles, and the critic loop is the whole game. Research and analysis: fan researchers out across sources, a synthesizer merges, a critic fact-checks the citations — faster and more thorough than one agent. Customer-support triage: a router classifies the ticket, specialists handle billing, technical, and account recovery, and an escalation agent catches the edge cases. Content and data pipelines: outline, draft, fact-check, edit, format, each stage a specialist, and the DAG makes it cacheable and resumable. The common thread: a job with separable steps and a real critic.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>FAILURE MODES</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Where it <span class="tt-coral">goes wrong</span></h1>

<div class="grid grid-cols-2 gap-5 mt-5" style="max-width:1120px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box" style="border-color:rgba(255,122,89,.45)">
    <div class="flex items-start gap-3"><span class="mas-haz">!</span><div><div style="font-family:'Space Grotesk',sans-serif;font-weight:700">Cascading errors</div><div class="el-small" style="margin-top:.3rem">One agent's bad output is another's input. Errors <b>compound</b> down the chain unless a critic catches them early.</div></div></div>
  </div>
  <div class="el-card tt-box" style="border-color:rgba(255,122,89,.45)">
    <div class="flex items-start gap-3"><span class="mas-haz">!</span><div><div style="font-family:'Space Grotesk',sans-serif;font-weight:700">Cost &amp; latency explosion</div><div class="el-small" style="margin-top:.3rem">N agents × M turns × tokens. Unbounded loops &amp; chatty group chat can cost <b>10–100×</b> a single agent for the same job.</div></div></div>
  </div>
  <div class="el-card tt-box" style="border-color:rgba(255,122,89,.45)">
    <div class="flex items-start gap-3"><span class="mas-haz">!</span><div><div style="font-family:'Space Grotesk',sans-serif;font-weight:700">Groupthink &amp; deadlocks</div><div class="el-small" style="margin-top:.3rem">Agents converge on the same plausible-but-wrong answer, or ping-pong forever without resolving. Adversarial roles <b>break</b> the echo.</div></div></div>
  </div>
  <div class="el-card tt-box" style="border-color:rgba(255,122,89,.45)">
    <div class="flex items-start gap-3"><span class="mas-haz">!</span><div><div style="font-family:'Space Grotesk',sans-serif;font-weight:700">Hallucination amplification</div><div class="el-small" style="margin-top:.3rem">A confident fabrication gets cited as "fact" by the next agent. Validators &amp; tool-grounding are the antidote.</div></div></div>
  </div>
</div>

<div class="mt-4 flex justify-center"><span class="el-chip" style="color:#FF7A59;border-color:rgba(255,122,89,.5)">every failure has a guardrail on the next slide →</span></div>

<!--
Every powerful pattern has a shadow side, and multi-agent systems have four classic failure modes. Cascading errors: one agent's bad output becomes the next agent's input, so errors compound down the chain unless a critic catches them early. Cost and latency explosion: N agents times M turns times tokens — unbounded loops and chatty group chat can cost ten to a hundred times a single agent for the same job. Groupthink and deadlocks: agents converge on the same plausible-but-wrong answer, or ping-pong forever without resolving; adversarial roles break the echo. And hallucination amplification: a confident fabrication gets cited as fact by the next agent. Every one of these has a matching guardrail, which is the next slide.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>GUARDRAILS</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">Keep the team <span class="tt-accent">safe &amp; bounded</span></h1>

<div class="mt-5" style="max-width:1100px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box">
    <div class="mas-prop"><div class="k">Budgets</div><div class="v">Hard caps on tokens, $, turns, and wall-clock per run. The system stops — not your wallet.</div></div>
    <div class="mas-prop"><div class="k">Bounded loops</div><div class="v">Max retries on every critic loop. Accept-on-budget, don't loop forever chasing perfection.</div></div>
    <div class="mas-prop"><div class="k">Validation</div><div class="v">Every handoff passes a schema check. Structured outputs (JSON schemas) beat free-text parsing every time.</div></div>
    <div class="mas-prop"><div class="k">Deterministic routing</div><div class="v">Where the path is knowable, route with code — not an LLM. Reserve LLM routing for genuine ambiguity.</div></div>
    <div class="mas-prop"><div class="k">Human-in-the-loop</div><div class="v">Gate irreversible or high-stakes actions (deploys, payments, sends) behind a human approval step.</div></div>
    <div class="mas-prop"><div class="k">Observability</div><div class="v">Trace every message &amp; tool call. When it goes wrong, you need to see <i>which</i> agent, <i>which</i> turn.</div></div>
  </div>
</div>

<div class="mt-4 flex justify-center gap-3">
  <span class="tt-chip">cheap &amp; safe</span>
  <span class="tt-arrow hot"></span>
  <span class="tt-chip solid">guardrails are not optional</span>
</div>

<!--
The guardrails are not optional — they're what turn a cool demo into something you can ship. Budgets: hard caps on tokens, dollars, turns, and wall-clock per run, so the system stops rather than your wallet. Bounded loops: a max retry on every critic loop, and accept-on-budget instead of looping forever chasing perfection. Validation: every handoff passes a schema check, and structured JSON outputs beat free-text parsing every time. Deterministic routing: where the path is knowable, route with code, not an LLM, and reserve LLM routing for genuine ambiguity. Human-in-the-loop: gate irreversible or high-stakes actions — deploys, payments, sends — behind a human approval step. And observability: trace every message and tool call, because when it goes wrong you need to see which agent and which turn. The cheap-and-safe arrow points one way: guardrails are not optional.
-->

---
class: teal-trust-deck
---

<div class="el-kicker"><span class="dot"></span>WHEN NOT TO</div>

<h1 style="margin-top:.5rem;font-size:2.2rem">When <span class="tt-coral">one agent</span> is enough</h1>

<div class="mt-5 grid grid-cols-2 gap-6" style="max-width:1100px;margin-left:auto;margin-right:auto">
  <div class="el-card tt-box">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem">Reach for multi-agent if…</div>
    <div class="mt-2" style="font-size:.92rem;color:#4A5275">
      <div>✓ the task has <b>separable</b> sub-problems</div>
      <div style="margin-top:.35rem">✓ a <b>critic</b> genuinely improves the output</div>
      <div style="margin-top:.35rem">✓ sub-tasks are <b>parallelizable</b> or need very different tools</div>
      <div style="margin-top:.35rem">✓ the cost of a wrong answer is high</div>
    </div>
  </div>
  <div class="el-card tt-box" style="border-color:rgba(255,122,89,.45)">
    <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;color:#FF7A59">Stay single-agent if…</div>
    <div class="mt-2" style="font-size:.92rem;color:#4A5275">
      <div>✗ one prompt + a few tools <b>solves it</b></div>
      <div style="margin-top:.35rem">✗ the steps can't really be split</div>
      <div style="margin-top:.35rem">✗ latency / cost matter more than a quality edge</div>
      <div style="margin-top:.35rem">✗ you'd spend more glue code than the task is worth</div>
    </div>
  </div>
</div>

<div class="mt-5 flex justify-center">
  <div class="el-card tt-box active" style="max-width:760px;text-align:center">
    <div class="el-small" style="color:#1B1F3B">the strongest smell test: <b>can you name each agent's distinct role &amp; why a critic helps?</b></div>
    <div class="el-small tt-dim" style="margin-top:.4rem">if every agent would do "the same thing, kinda", you've built an expensive single agent.</div>
  </div>
</div>

<!--
The most important slide for beginners: multi-agent is not always the answer. Reach for it if the task has separable sub-problems, if a critic genuinely improves the output, if sub-tasks are parallelizable or need very different tools, or if the cost of a wrong answer is high. Stay single-agent if one prompt and a few tools solves it, if the steps can't really be split, if latency or cost matter more than the quality edge, or if you'd spend more glue code than the task is worth. The strongest smell test is this: can you name each agent's distinct role and why a critic helps? If every agent would just do the same thing, you've built an expensive single agent. Start simple, and only add an agent when you can articulate what it's for.
-->

---
class: teal-trust-deck center
---

<div class="text-center" style="margin-top:1rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2.3rem">A <span class="tt-accent">team</span> of agents, on one card</h1>

  <div class="flex justify-center mt-5">
    <div class="el-card tt-box active" style="max-width:760px;text-align:left">
      <div class="el-small" style="color:#1B1F3B">One agent = <b>LLM + tools + memory + loop</b>. Go multi for <span class="tt-accent">specialization, parallelism, control, a real critic</span>. Pick a topology — <b>orchestrator-worker</b> (default), <b>pipeline</b> (predictable), <b>fan-out/fan-in</b> (parallel), <b>debate</b> (high-stakes), <b>swarm</b> (exploratory). They communicate by <b>messages &amp; shared state</b>; pass scoped context on every <b>handoff</b>; keep reasoning private, artifacts shared. The <span class="tt-coral">critic loop</span> is the quality lever; <b>delegate</b> sub-agents as tools. Watch for <span class="tt-coral">cascading errors, cost, groupthink, hallucination</span> — fight them with <b>budgets, bounded loops, schema validation, deterministic routing, HITL, observability</b>. And use <b>one agent</b> unless you can name each role and why a critic helps.</div>
    </div>
  </div>

  <div class="mt-6 flex justify-center gap-4">
    <span class="tt-chip solid">▶ subscribe for more agentic AI</span>
    <span class="el-chip" style="color:#4A5275">next: building your first crew in CrewAI</span>
  </div>
</div>

<!--
The whole idea on one card. One agent is an LLM plus tools plus memory plus a loop. You go multi-agent for specialization, parallelism, control, and a real critic. Pick a topology: orchestrator-worker as the default, pipeline when the work is predictable, fan-out and fan-in when it's parallel, debate when the stakes are high, swarm when it's exploratory. Agents communicate by messages and shared state, pass scoped context on every handoff, keep reasoning private but artifacts shared. The critic loop is the quality lever, and you can delegate sub-agents as tools. Watch for cascading errors, cost, groupthink, and hallucination, and fight them with budgets, bounded loops, schema validation, deterministic routing, human-in-the-loop, and observability. And use a single agent unless you can name each role and why a critic helps. If that clicked, subscribe for more agentic AI — next up, building your first crew in CrewAI.
-->