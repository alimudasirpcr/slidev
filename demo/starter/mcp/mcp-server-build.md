---
theme: default
title: Make Your Own MCP Server — Explained With a Workbench
info: |
  ## Make Your Own MCP Server — Explained With a Workbench
  Paper-theme sequel to "MCP vs APIs" (same charger world), reworked as a
  practical follow-along: 5 numbered steps to build a real todo MCP server
  (zero API keys) and test it live on Claude. Step 1-2 install + empty
  plug, step 3 label + wire two buttons (docstring = THE LABEL twist),
  step 4 bench test with MCP Inspector (mcp dev), step 5 claude mcp add +
  /mcp + live chat test. Myth-bust: dumb wiring, smart host. Bonus: the
  whole server on one screenshot + swap-the-wires. Outro trailers the
  health inspector (evals).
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
  <span class="paper-stat" style="font-size:3.2rem">5 steps</span>
  <div class="paper-dim mt-1">build one <b>with me, right now</b> — and test it live on Claude</div>
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-4xl">Make your own <span class="paper-orange">MCP server</span></h1>
  <div class="paper-dim mt-1">explained with a <b>workbench</b> <ph-hammer class="pi paper-orange" /> — type along, real code only</div>
</div>

<!--
Narration (HOOK — ~45s): So your AI has plugs now. GitHub — plugged. Slack — plugged.
Your database — plugged. But the tool you ACTUALLY need — your company's internal
wiki, that twenty-year-old inventory system, the cursed Excel export — has no plug.
And here's the hard truth: nobody is coming to build it. Too niche. Too internal. Too
yours. So today we build one together. Five steps, about fifteen lines of code — and
at the end, we plug it into Claude and watch it work, live. This is how you make your
own MCP server — explained with a workbench. Type along.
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
descriptions… stay with this one, it's the twist of the whole build. And the wires —
your code: the ordinary code that connects the plug to the real action. One rule at
this workbench: you never shape the plug yourself. The mold guarantees the standard.
You only write the labels and the wires.
-->

---
class: paper-deck
layout: center
---

# Today's build: a todo plug

<div class="paper-pipe mt-6 gap-3">
  <span class="paper-plug hot"><ph-plus-circle /> add_todo</span>
  <span class="paper-plug hot"><ph-list-checks /> list_todos</span>
  <span class="paper-dim text-sm">← two buttons · zero API keys · runs on any machine</span>
</div>

<div v-click class="mt-7 max-w-md mx-auto flex flex-col gap-2 text-left">
  <div class="paper-item"><span class="paper-badge">1</span><div><div class="tt">Install the mold</div></div></div>
  <div class="paper-item"><span class="paper-badge">2</span><div><div class="tt">Cast an empty plug</div></div></div>
  <div class="paper-item"><span class="paper-badge">3</span><div><div class="tt">Label + wire the buttons</div></div></div>
  <div class="paper-item"><span class="paper-badge">4</span><div><div class="tt">Test it on the bench</div></div></div>
</div>

<div v-click class="mt-3 max-w-md mx-auto text-left">
  <div class="paper-item"><span class="paper-badge"><ph-lock-key /></span><div><div class="tt">Plug it into Claude — <span class="paper-orange">the magic moment</span></div><div class="st">locked until the plug passes the bench</div></div></div>
</div>

<div v-click class="mt-6 text-center">
about <b>fifteen lines</b> — every one of them real · <b>type along</b>
</div>

<!--
Narration: Here's today's build: a todo plug. Two buttons — add a task, list my
tasks. Zero API keys, runs on any machine, and you'll actually use it. Five steps.
One: install the mold. Two: cast an empty plug. Three: label and wire the buttons.
Four: test it on the bench. And step five — plugging it into Claude and watching it
think — that one stays locked until our plug passes the bench. The whole thing is
about fifteen lines, and every one of them is real. Type along.
-->

---
class: paper-deck
layout: center
---

# Cast an empty plug <span class="paper-chip pale text-sm ml-2">STEP 1–2 / 5</span>

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 540px">
  <div class="paper-orange font-bold">$ pip install "mcp[cli]"</div>
  <div class="paper-dim mt-1">→ the mold, delivered</div>
</div>

<div v-click class="paper-card mx-auto mt-4 text-left paper-mono text-sm" style="max-width: 540px">
  <div class="paper-dim"># server.py</div>
  <div>from mcp.server.fastmcp import FastMCP</div>
  <div>mcp = FastMCP(<span class="paper-orange">"todo"</span>)</div>
  <div class="mt-1">mcp.run()</div>
</div>

<div v-click class="mt-6 text-center">
three lines — and it <b>already runs</b> · an empty plug: perfect shape, <b>no buttons yet</b>
</div>

<!--
Narration: Step one — install the mold. pip install mcp, with the CLI extras. One
line, done. Step two — cast the empty plug. New file, server.py: import FastMCP from
the SDK, create the plug, name it "todo", and run it. Three lines of code — and this
already runs. It's an empty plug: perfect standard shape, speaks the protocol
fluently… and has no buttons yet. Let's add them.
-->

---
class: paper-deck
layout: center
---

# Wire the first button <span class="paper-chip pale text-sm ml-2">STEP 3 / 5</span>

<div class="paper-card mx-auto mt-4 text-left paper-mono text-xs" style="max-width: 580px; line-height: 1.7">
  <div>@mcp.tool()</div>
  <div>def add_todo(task: str) -> str:</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="paper-orange">"""Add a task to my todo list."""</span></div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;with open("todos.txt", "a") as f:</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;f.write(task + "\n")</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;return "added: " + task</div>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="paper-card text-center" style="max-width: 520px">
    <ph-warning class="pi paper-orange" /> <b>Claude will pick this button on its own — which line does it READ to decide?</b>
    <div class="paper-dim text-sm mt-1">pause, actually guess</div>
  </div>
</div>

<div v-click class="paper-pipe mt-5 gap-6">
  <div class="text-center">
    <span class="paper-tape dead">does stuff</span>
    <div class="paper-dim text-xs mt-2">a dead plug</div>
  </div>
  <div class="text-center">
    <span class="paper-tape hot">Add a task to my todo list.</span>
    <div class="paper-dim text-xs mt-2">the docstring — <b>the only line Claude reads</b></div>
  </div>
</div>

<div v-click class="mt-5 text-center">
the docstring isn't a comment — it's <b>the manual Claude reads</b> · write it for the AI
</div>

<!--
Narration: Step three — the first button. One decorator: at-mcp-dot-tool. A function:
add_todo, takes a task. The body is plain Python — open a file, append the task, done.
But before we move on — here's the question that decides whether your plug is great or
useless, and actually pause and guess: Claude will pick this button on its own. Which
line does it READ to decide? … The docstring. That one sentence — "Add a task to my
todo list" — is the ONLY thing Claude sees. Label it "does stuff" and you've built a
dead plug. Same wires, different label. The docstring isn't a comment. It's the manual
Claude reads. Write it for the AI.
-->

---
class: paper-deck
layout: center
---

# The second button — just wires <span class="paper-chip pale text-sm ml-2">STEP 3 / 5</span>

<div class="paper-card mx-auto mt-4 text-left paper-mono text-xs" style="max-width: 580px; line-height: 1.7">
  <div>@mcp.tool()</div>
  <div>def list_todos() -> str:</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="paper-orange">"""Show everything on my todo list."""</span></div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;return open("todos.txt").read()</div>
</div>

<div v-click class="mt-6 text-center">
the wires are <b>ordinary code</b> — open a file, read it · swap in a database or an API later, <b>same plug</b>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-pill">an MCP server is NOT an AI — it's dumb wiring · <b>all the intelligence stays in Claude</b></span>
</div>

<!--
Narration: Second button, same recipe. Decorator, function, label — "Show everything
on my todo list" — and the wires: open the file, read it, hand it back. Notice what
the wires are: completely ordinary code. Today it's a text file — tomorrow you swap in
a database query or an API call, and the plug doesn't change at all. Which busts the
big myth before anyone asks: an MCP server is not an AI. It's dumb wiring — proudly
dumb. All the intelligence stays in Claude. Your plug just does what it's told.
-->

---
class: paper-deck
layout: center
---

# Test it on the bench <span class="paper-chip pale text-sm ml-2">STEP 4 / 5</span>

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 540px">
  <div class="paper-orange font-bold">$ mcp dev server.py</div>
  <div class="paper-dim mt-1">→ MCP Inspector running at http://localhost:5173</div>
</div>

<div v-click class="mt-6 text-center">
a browser pops up — the <b>MCP Inspector</b> · press your buttons <b>yourself</b>, see every answer
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-pill">never hand anyone an untested plug — <b>bench first, Claude second</b></span>
</div>

<!--
Narration: Step four — test it on the bench, BEFORE it goes anywhere near Claude. One
command: mcp dev server.py. A browser pops up — the MCP Inspector. Think of it as the
test rig on the workbench: you see your plug exactly the way an AI will see it — the
buttons, the labels — and you can press them yourself. Call add_todo, type "buy milk",
watch the answer come back. If something's broken, you find out here, in ten seconds.
Never hand anyone an untested plug. Bench first. Claude second.
-->

---
class: paper-deck
layout: center
---

# Plug it into Claude <span class="paper-chip pale text-sm ml-2">STEP 5 / 5 · unlocked</span>

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange font-bold">$ claude mcp add todo -- python server.py</div>
</div>

<div v-click class="paper-card mx-auto mt-4 text-left paper-mono text-sm" style="max-width: 560px">
  <div>&gt; /mcp</div>
  <div class="mt-1">todo <span class="paper-orange">✓ connected</span> · 2 tools</div>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="paper-say paper-mono text-sm">
    "hi — I'm <b>todo</b>. I can:<br>
    <span class="paper-orange">add_todo · list_todos</span>"
  </div>
</div>

<!--
Narration: The bench says it works — time to unlock step five. One line: claude mcp
add, a name, then the command that runs your plug — python server.py. That's it,
it's registered. Open Claude Code and type slash-m-c-p: there it is — todo, connected,
two tools. And look at what just happened: your plug introduced itself. "Hi — I'm
todo. I can add a task, and list your tasks." Capability discovery — and this time,
it's YOUR plug doing the talking. On Claude Desktop? Same plug — run "mcp install
server.py" instead. Now… the magic moment.
-->

---
class: paper-deck
layout: center
---

# The magic moment

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div><span class="paper-dim">you:</span> add "buy milk" to my list</div>
</div>

<div v-click class="paper-card mx-auto mt-3 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange">⏺ add_todo("buy milk")</div>
  <div class="paper-dim">→ added: buy milk</div>
</div>

<div v-click class="paper-card mx-auto mt-3 text-left paper-mono text-sm" style="max-width: 560px">
  <div><span class="paper-dim">you:</span> what's on my list?</div>
  <div class="paper-orange mt-1">⏺ list_todos()</div>
  <div class="paper-dim">→ 1. buy milk</div>
</div>

<div v-click class="mt-6 text-center">
you never named the tool — <b>Claude read your labels and CHOSE</b> · that's the whole trick
</div>

<!--
Narration: The test. I type, in plain English: add "buy milk" to my list. Watch.
Claude presses the button — add_todo, "buy milk" — and the answer comes back: added.
Now: what's on my list? It presses the OTHER button — list_todos — and there it is.
One: buy milk. Now notice the thing that makes this magic: I never named the tool. I
never said "use add_todo." Claude read the labels we wrote in step three — and CHOSE
the right button, both times. That's the whole trick. That's why the label matters
more than the wires.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-hammer class="pi paper-orange" /> the workbench <span class="paper-dim">= building an MCP server</span></div>
    <div><ph-stamp class="pi paper-orange" /> the mold <span class="paper-dim">= the MCP SDK · FastMCP</span></div>
    <div><ph-tag class="pi paper-orange" /> the label <span class="paper-dim">= the docstring</span></div>
    <div><ph-plugs class="pi paper-orange" /> the wires <span class="paper-dim">= your handler code</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-hand-pointing class="pi paper-orange" /> buttons <span class="paper-dim">= tools</span></div>
    <div><ph-magnifying-glass class="pi paper-orange" /> the bench test <span class="paper-dim">= mcp dev · Inspector</span></div>
    <div><ph-terminal-window class="pi paper-orange" /> plug it in <span class="paper-dim">= claude mcp add</span></div>
    <div><ph-hand-waving class="pi paper-orange" /> "hi, I can…" <span class="paper-dim">= capability discovery</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-brain class="pi paper-orange" /> dumb wiring, smart host <span class="paper-dim">= where intelligence lives</span></div>
      <div><ph-swap class="pi paper-orange" /> swap the wires <span class="paper-dim">= your next plug</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole build on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. The workbench is building an MCP
server, the mold is the SDK — FastMCP, the label is the docstring, and the wires are
your handler code. (click) Buttons are tools, the bench test is mcp dev — the
Inspector, plugging it in is claude mcp add, and "hi, here's what I can do" is
capability discovery. (click) The rule: dumb wiring, smart host. And "swap the wires"
— that's your NEXT plug. Which is exactly what the bonus is about. Stay.
-->

---
class: paper-deck
layout: center
---

# The whole server — screenshot it

<div class="paper-card mx-auto mt-4 text-left paper-mono text-xs" style="max-width: 600px; line-height: 1.65">
  <div>from mcp.server.fastmcp import FastMCP</div>
  <div>mcp = FastMCP(<span class="paper-orange">"todo"</span>)</div>
  <div class="mt-1">@mcp.tool()</div>
  <div>def add_todo(task: str) -> str:</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="paper-orange">"""Add a task to my todo list."""</span></div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;with open("todos.txt", "a") as f: f.write(task + "\n")</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;return "added: " + task</div>
  <div class="mt-1">@mcp.tool()</div>
  <div>def list_todos() -> str:</div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="paper-orange">"""Show everything on my todo list."""</span></div>
  <div>&nbsp;&nbsp;&nbsp;&nbsp;return open("todos.txt").read()</div>
  <div class="mt-1">mcp.run()</div>
</div>

<div v-click class="mt-5 text-center">
now <b>swap the wires</b>: point them at your wiki, your database, the cursed Excel export — <b>the plug shape never changes</b>
</div>

<div v-click class="mt-4 text-center">
  <span class="paper-pill">cable (stdio) today · over-the-air (HTTP) when the team asks</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — the entire server, on
one screen. Thirteen lines. Pause and screenshot it; this is your template. And here's
what to do with it: keep the shape, swap the wires. Point add and list at your wiki.
At your database. At the cursed Excel export. The labels change, the wires change —
the plug shape NEVER changes. One last practical note: what you built today plugs in
with a cable — stdio, running on your machine. When your team wants it too, the same
plug can go over the air with HTTP. Cable today. Wireless when they ask.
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
    <div class="paper-actor"><div class="e"><ph-laptop /></div><div class="l">Claude presses the buttons</div></div>
  </div>
  <h1 class="mt-8">Don't wait for the plug. <span class="paper-orange">Mold it.</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> what's the first plug YOU are going to mold?</span>
    <div class="paper-dim text-sm mt-3">next: your AI does all this work — but who checks it's any GOOD? <b>the health inspector</b> <ph-clipboard-text class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's the whole move. Your tool, a molded plug, two honest labels — and
Claude pressing your buttons like it's known them forever. Don't wait for the plug.
Mold it. Drop a comment with the first plug you're going to mold — I read every one.
And next time: your AI is doing all this work… but who checks the work is any GOOD?
The health inspector. See you there.
-->
