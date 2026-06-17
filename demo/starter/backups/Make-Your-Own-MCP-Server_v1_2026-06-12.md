---
theme: default
title: Make Your Own MCP Server — Explained With a Workbench
info: |
  ## Make Your Own MCP Server — Explained With a Workbench
  Paper-theme sequel to "MCP vs APIs" (same charger world): your tool has
  no plug and nobody is coming to build it — so you mold one at the
  workbench. The mold = the SDK, the label maker = tool descriptions
  (the AI reads the label, never the code), the wires = your handler
  code. Tools/resources/prompts = buttons/windows/preset modes; stdio
  vs HTTP = cable vs over-the-air. Myth-bust: an MCP server is dumb
  wiring — all intelligence stays in the host. Bonus: a complete
  FastMCP server in ~15 real lines. Outro trailers the health
  inspector (evals).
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

<div class="paper-pipe gap-3">
  <span class="paper-plug hot"><ph-github-logo /> GitHub</span>
  <span class="paper-plug hot"><ph-slack-logo /> Slack</span>
  <span class="paper-plug hot"><ph-database /> Postgres</span>
  <span class="paper-dim text-sm">← your AI, plugged into everything</span>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip"><ph-notebook class="pi" /> your company wiki · <b>NO PLUG</b></span>
  <span class="paper-chip"><ph-archive class="pi" /> the 20-year-old inventory system · <b>NO PLUG</b></span>
</div>

<div v-click class="mt-5 text-center">
nobody is coming to build it — <b>too niche, too internal, too yours</b>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-stat" style="font-size:3.2rem">~15</span>
  <div class="paper-dim mt-1">lines of code to <b>mold one yourself</b> — tonight</div>
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-4xl">Make your own <span class="paper-orange">MCP server</span></h1>
  <div class="paper-dim mt-1">explained with a <b>workbench</b> <ph-hammer class="pi paper-orange" /> — one analogy, real code at the end</div>
</div>

<!--
Narration (HOOK — ~45s): So your AI has plugs now. GitHub — plugged. Slack — plugged.
Your database — plugged. But the tool you ACTUALLY need — your company's internal
wiki, that twenty-year-old inventory system, the cursed Excel export — has no plug.
And here's the hard truth: nobody is coming to build it. Too niche. Too internal. Too
yours. Good news: you can mold one yourself. Tonight. In about fifteen lines of code —
and I'll show you every single one. This is how you make your own MCP server —
explained with a workbench.
-->

---
class: paper-deck
layout: center
---

# The workbench <ph-hammer class="pi paper-orange" />

<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-cube /></div><div class="l"><b>your tool</b> · the thing with no plug</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-stamp /></div><div class="l"><b>the mold</b> · the MCP SDK</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-tag /></div><div class="l"><b>the label maker</b> · tool descriptions</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-plugs /></div><div class="l"><b>the wires</b> · your code</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
you never carve the plug shape yourself — <b>the mold guarantees the standard</b>
</div>

<!--
Narration: Four things on the bench. Your tool — the thing with no plug: an internal
API, a database, a folder of files. The mold — that's the MCP SDK; it casts the
standard plug shape FOR you, so you never carve it by hand. The label maker — tool
descriptions… stay with this one, it's the twist of the whole episode. And the wires —
your code: the ordinary code that connects the plug to the real action. One rule at
this workbench: you never shape the plug yourself. The mold guarantees the standard.
You only write the labels and the wires.
-->

---
class: paper-deck
layout: center
---

# A plug has exactly two jobs

<div v-click class="paper-pipe mt-8 gap-8 items-stretch">
  <div class="paper-box text-center px-5" style="max-width: 290px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em">JOB 1 · "WHAT CAN YOU DO?"</div>
    <div class="text-sm">answer with a list of tools<div class="paper-dim mt-1">each one: a name · a description · its inputs</div></div>
  </div>
  <div class="paper-box active text-center px-5" style="max-width: 290px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em">JOB 2 · "OKAY — DO IT"</div>
    <div class="text-sm">a tool gets called<div class="paper-dim mt-1">do the work · hand back the result</div></div>
  </div>
</div>

<div v-click class="mt-8 text-center">
introduce yourself, then do the work — <b>that's the entire job</b>
</div>

<div v-click class="mt-4 text-center paper-dim">
everything else — handshakes, formats, protocol — is <b>the mold's problem</b>
</div>

<!--
Narration: So what does a plug actually have to do? Two things. Just two. Job one —
"what can you do?" Your plug answers with a list of tools: each one a name, a
description, and what inputs it takes. Job two — "okay, do it." A tool gets called,
your plug does the work, hands back the result. That's the entire job. Introduce
yourself, then do the work. Everything else — the handshakes, the formats, the
protocol — is the mold's problem, not yours.
-->

---
class: paper-deck
layout: center
---

# One plug, three sockets

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
  <div v-click class="paper-box active flex items-center gap-4">
    <span class="paper-badge"><ph-hand-pointing /></span>
    <div class="text-left"><b>Tools</b> — buttons the AI can press · <span class="paper-dim">actions: search the wiki, create the ticket, send the email</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-eye /></span>
    <div class="text-left"><b>Resources</b> — windows the AI can look through · <span class="paper-dim">read-only: a file, a record, a report</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-sliders /></span>
    <div class="text-left"><b>Prompts</b> — preset modes · <span class="paper-dim">canned recipes: "summarize this week", ready to run</span></div>
  </div>
</div>

<div v-click class="mt-7 text-center paper-dim">
most plugs start with <b>tools only</b> — and that's fine
</div>

<!--
Narration: Now look closer at the plug face — there are three kinds of sockets. Tools:
buttons the AI can press. Actions — search the wiki, create the ticket, send the
email. Resources: windows the AI can look through. Read-only views — a file, a record,
a report. And prompts: preset modes. Canned recipes you hand the user — "summarize
this week," ready to run. Most plugs start with tools only — and that's completely
fine. Buttons first. Windows and modes later.
-->

---
class: paper-deck
layout: center
---

# What does the AI actually read?

<div class="mt-6 flex justify-center">
  <div class="paper-card text-center" style="max-width: 540px">
    <ph-warning class="pi paper-orange" /> <b>when the AI picks a tool to press — what does it read?</b>
    <div class="paper-dim text-sm mt-1">your code? your function names? — pause, actually guess</div>
  </div>
</div>

<div v-click class="mt-6 text-center">
neither — it reads <b>the description string</b> · one human sentence is ALL the AI sees
</div>

<div v-click class="paper-pipe mt-6 gap-6">
  <div class="text-center">
    <span class="paper-tape dead">does stuff</span>
    <div class="paper-dim text-xs mt-2">a dead plug</div>
  </div>
  <div class="text-center">
    <span class="paper-tape hot">Get tomorrow's forecast for a city</span>
    <div class="paper-dim text-xs mt-2">a great plug — <b>same wires</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
write the label <b>for the AI, not for you</b> — it's not a comment, it's the manual the AI reads
</div>

<!--
Narration: Here's the question that decides whether your plug is great or useless —
and actually pause and guess: when the AI decides WHICH button to press… what does it
read? Your code? Your function names? … Neither. It reads the description string. That
one human sentence is ALL the AI sees. Which means this label — "does stuff" — is a
dead plug. And this one — "Get tomorrow's forecast for a city" — is a great one. Same
wires. Different label. So write the label for the AI, not for yourself. It's not a
comment. It's the user manual the AI actually reads.
-->

---
class: paper-deck
layout: center
---

# Behind the face: ordinary wires

<div class="paper-pipe mt-8 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-plug /></div><div class="l"><b>the plug face</b> · labels + sockets</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-actor"><div class="e"><ph-plugs /></div><div class="l"><b>your wires</b> · ordinary code</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-actor"><div class="e"><ph-database /></div><div class="l"><b>the real action</b> · API · DB · files</div></div>
</div>

<div v-click class="mt-7 text-center">
inside the handler: <b>fetch, query, read a file</b> — code you already know how to write
</div>

<div v-click class="mt-4 text-center paper-dim">
the AI never sees your code — only the plug face · <b>the wiring stays yours</b>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-pill">an MCP server is NOT an AI — it's dumb wiring · <b>all the intelligence stays in the host</b></span>
</div>

<!--
Narration: Now the wires. Behind the plug face, you write completely ordinary code.
Fetch from your API. Query your database. Read the file. Nothing exotic — code you
already know how to write. And the AI never sees any of it. It sees the plug face: the
labels, the sockets. The wiring stays yours. Which busts the big myth: an MCP server
is not an AI. It's dumb wiring — proudly dumb. ALL the intelligence stays in the host.
Your plug just does what it's told, and does it well.
-->

---
class: paper-deck
layout: center
---

# Cable, or over the air?

<div class="paper-pipe mt-8 gap-8 items-stretch">
  <div class="paper-box active text-center px-5" style="max-width: 290px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em"><ph-plugs-connected class="pi" /> THE CABLE · stdio</div>
    <div class="text-sm">runs on <b>your machine</b><div class="paper-dim mt-1">plugged straight into the laptop · just you</div></div>
  </div>
  <div v-click class="paper-box text-center px-5" style="max-width: 290px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em"><ph-wifi-high class="pi" /> OVER THE AIR · HTTP</div>
    <div class="text-sm">runs <b>anywhere</b><div class="paper-dim mt-1">the whole team shares one plug</div></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
start with the <b>cable</b> — go wireless when the team asks
</div>

<div v-click class="mt-4 text-center">
  <span class="paper-pill"><ph-chat-circle class="pi" /> most cursed internal tool at YOUR job that deserves a plug? — comments</span>
</div>

<!--
Narration: Last decision at the bench: how does the plug connect? Option one — the
cable. Stdio: your plug runs on your own machine, plugged straight into the laptop.
Just you. Option two — over the air. HTTP: your plug runs on a server somewhere, and
the whole team shares it. The advice is simple: start with the cable. Go wireless when
the team asks. And while we're here — comments: what's the most cursed internal tool
at YOUR job that deserves a plug? I read every one.
-->

---
class: paper-deck
layout: center
---

# Plug it in

<div class="paper-card mx-auto mt-6 text-left paper-mono text-sm" style="max-width: 520px">
  <div class="paper-orange font-bold">$ claude mcp add wiki ./my-plug</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="paper-say paper-mono text-sm">
    "hi — I'm <b>wiki-search</b>. I can:<br>
    <span class="paper-orange">search_wiki · get_page</span>"
  </div>
</div>

<div v-click class="mt-6 text-center">
built <b>once</b> — works in <b>every AI app that speaks MCP</b> · that's what the standard buys you
</div>

<!--
Narration: Done molding? Plug it in. One line: claude mcp add, and the path to your
plug. And there it is — your own tool, introducing itself: "hi — I'm wiki-search. I
can: search the wiki, get a page." Capability discovery — except now it's YOURS doing
the talking. And because the plug is standard, it doesn't just work with one AI. Every
app that speaks MCP can use it. You built it once. Everyone plugs it in.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-hammer class="pi paper-orange" /> the workbench <span class="paper-dim">= building an MCP server</span></div>
    <div><ph-stamp class="pi paper-orange" /> the mold <span class="paper-dim">= the MCP SDK</span></div>
    <div><ph-tag class="pi paper-orange" /> the label maker <span class="paper-dim">= tool descriptions</span></div>
    <div><ph-plugs class="pi paper-orange" /> the wires <span class="paper-dim">= your handler code</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-hand-pointing class="pi paper-orange" /> buttons <span class="paper-dim">= tools</span></div>
    <div><ph-eye class="pi paper-orange" /> windows <span class="paper-dim">= resources</span></div>
    <div><ph-sliders class="pi paper-orange" /> preset modes <span class="paper-dim">= prompts</span></div>
    <div><ph-wifi-high class="pi paper-orange" /> cable vs over-the-air <span class="paper-dim">= stdio vs HTTP</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-brain class="pi paper-orange" /> dumb wiring, smart host <span class="paper-dim">= where intelligence lives</span></div>
      <div><ph-terminal-window class="pi paper-orange" /> plug it in <span class="paper-dim">= claude mcp add</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. The workbench is building an MCP
server, the mold is the SDK, the label maker is your tool descriptions, and the wires
are your handler code. (click) Buttons are tools, windows are resources, preset modes
are prompts, and cable-versus-over-the-air is stdio versus HTTP. (click) And the rule
that ties it all together: dumb wiring, smart host. Plug it in with claude mcp add.
The bonus is the actual code — all fifteen lines of it. Stay.
-->

---
class: paper-deck
layout: center
---

# The whole thing — for real

<div class="paper-card mx-auto mt-4 text-left paper-mono text-xs" style="max-width: 600px; line-height: 1.7">
  <div><span class="paper-dim"># the mold</span></div>
  <div>from mcp.server.fastmcp import FastMCP</div>
  <div>mcp = FastMCP(<span class="paper-orange">"weather"</span>)</div>
  <div v-click class="mt-2">
    <div>@mcp.tool()</div>
    <div>def get_forecast(city: str) -> str:</div>
    <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="paper-orange">"""Get tomorrow's forecast for a city."""</span> <span class="paper-dim">← THE LABEL</span></div>
  </div>
  <div v-click class="mt-2">
    <div>&nbsp;&nbsp;&nbsp;&nbsp;return fetch_weather(city) <span class="paper-dim">← the wires</span></div>
    <div class="mt-2">mcp.run() <span class="paper-dim">← plug it in</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-pill">fifteen lines — your AI just learned a skill <b>nobody ships, nobody sells, nobody else has</b></span>
</div>

<!--
Narration (BONUS — ~50s): Here it is — a real, complete MCP server. Python, the
official SDK. Three lines of setup: import the mold, name your plug — "weather". One
decorator: at-mcp-dot-tool. And the docstring — "Get tomorrow's forecast for a city."
Recognize it? That's the LABEL. The exact sentence the AI reads when it decides which
button to press. Then the body: ordinary wires — call the weather API, return the
result. And mcp-dot-run. That is… the entire program. Fifteen lines. Your AI just
learned a skill that nobody ships, nobody sells, and nobody else has. That's the
workbench.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-cube /></div><div class="l">your tool</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-plug /></div><div class="l">a molded plug</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-laptop /></div><div class="l">every AI can use it</div></div>
  </div>
  <h1 class="mt-8">Don't wait for the plug. <span class="paper-orange">Mold it.</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> what's the first plug YOU are going to mold?</span>
    <div class="paper-dim text-sm mt-3">next: your AI does all this work — but who checks it's any GOOD? <b>the health inspector</b> <ph-clipboard-text class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's the whole move. Your tool, a molded plug — and suddenly every AI
can use the thing only YOU had. Don't wait for the plug. Mold it. Drop a comment with
the first plug you're going to mold — I read every one. And next time: your AI is
doing all this work… but who checks the work is any GOOD? The health inspector. See
you there.
-->
