---
theme: default
title: MCP vs APIs — Explained With a Drawer Full of Chargers
info: |
  ## MCP vs APIs — Explained With a Drawer Full of Chargers
  Paper-theme episode of "Explained With a ___": APIs as charging ports
  (every app chose its own plug shape), custom integrations as one-off
  cables, the N×M junk-drawer problem, MCP as the USB-C standard,
  MCP servers as adapters wrapped over old ports, capability discovery
  as "the tool introduces itself." Myth-bust: MCP wraps APIs, never
  replaces them. Bonus: live `claude mcp add`. Funnels into the existing
  "10 MCP Moves" video.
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
  <span class="paper-chip text-base"><ph-robot class="pi" /> 10 AI apps</span>
  <span class="paper-orange text-xl font-bold">×</span>
  <span class="paper-chip text-base"><ph-wrench class="pi" /> 50 tools</span>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-stat" style="font-size:3.2rem">500</span>
  <div class="paper-dim mt-1">custom connections — every single one <b>hand-built</b></div>
</div>

<div v-click class="paper-tangle paper-wobble mt-6">
  <span class="paper-plug shape-a"><ph-lightning /> Nokia pin</span>
  <span class="paper-plug shape-b"><ph-plug /> mini-USB</span>
  <span class="paper-plug shape-c"><ph-plug /> micro-USB</span>
  <span class="paper-plug shape-d"><ph-lightning /> Lightning</span>
  <span class="paper-plug shape-b"><ph-plug /> barrel plug</span>
</div>

<div v-click class="mt-5 text-center">
every charger <b>works</b> — every charger fits exactly <b>ONE</b> device
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-4xl">MCP vs <span class="paper-orange">APIs</span></h1>
  <div class="paper-dim mt-1">explained with a <b>drawer full of chargers</b> <ph-plug class="pi paper-orange" /> — one analogy, no jargon</div>
</div>

<!--
Narration (HOOK — ~50s, AI problem first, then the drawer): Right now, AI developers
are building a massive mess. If you want ten AI apps to talk to fifty software tools…
that's five hundred custom connections. Five hundred — every single one hand-built.
It's exhausting. And it's exactly like something in your house. THIS drawer. Nokia
pin… mini-USB… micro-USB… Lightning. Every one of these chargers works. And every one
fits exactly ONE device. Welcome to the internet's new junk-drawer problem: MCP versus
APIs — explained with a drawer full of chargers.
-->

---
class: paper-deck
layout: center
---

# The cast <ph-plug class="pi paper-orange" />

<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-device-mobile /></div><div class="l"><b>device + its port</b> · an app + its API</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-plugs-connected /></div><div class="l"><b>one-off cable</b> · custom integration</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-plug /></div><div class="l"><b>the standard plug</b> · MCP</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-laptop /></div><div class="l"><b>the laptop</b> · the host (your AI)</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
the problem was never bad chargers — it's that <b>nothing is shared</b>
</div>

<!--
Narration: Four pieces. A device and its port — that's an app and its API; the port is
the way in. The one-off cable — a custom integration, hand-built to fit exactly one
port. The standard plug — that's MCP; hold that thought. And the laptop — the host:
the AI that wants to use all these tools. Today, that's Claude. One thing to notice
before we start: the problem was never bad chargers. Every charger worked. The problem
is that nothing is SHARED.
-->

---
class: paper-deck
layout: center
---

# Every app has a port

<div class="mt-6 text-center">
  <span class="paper-chip pale"><ph-github-logo class="pi" /> GitHub has a way in · so does Slack · so does your database</span>
</div>

<div v-click class="paper-pipe mt-7 gap-5">
  <span class="paper-plug shape-a"><ph-github-logo /> GitHub</span>
  <span class="paper-plug shape-b"><ph-slack-logo /> Slack</span>
  <span class="paper-plug shape-c"><ph-database /> Postgres</span>
  <span class="paper-dim text-sm">← three apps · three shapes · zero compatibility</span>
</div>

<div v-click class="mt-7 text-center">
an API is the <b>shape of the plug</b> — the rules for talking to ONE specific app
</div>

<div v-click class="mt-4 text-center paper-dim">
remember the restaurant? every waiter was trained for exactly <b>one kitchen</b>
</div>

<!--
Narration: Start with the port. Every app on the internet has one — a way in. GitHub
has a port. So does Slack. So does your database, your calendar, your CRM. But look at
the shapes. GitHub chose one shape. Slack chose another. Postgres — another. Three
apps, three shapes, zero compatibility. That's all an API is: the shape of the plug.
The rules for talking to ONE specific app. And if you saw the restaurant video, you've
met this idea before — every waiter was trained for exactly one kitchen. Same thing.
Different shapes.
-->

---
class: paper-deck
layout: center
---

# The drawer fills up

<div class="paper-pipe mt-6 gap-3">
  <span class="paper-chip text-base"><ph-robot class="pi" /> 10 AI apps</span>
  <span class="paper-orange text-xl font-bold">×</span>
  <span class="paper-chip text-base"><ph-wrench class="pi" /> 50 tools</span>
  <span class="paper-orange text-xl font-bold">=</span>
  <span class="paper-stat" style="font-size:2.4rem">500</span>
</div>

<div v-click class="mt-5 text-center paper-dim">
five hundred cables — each one <b>written, tested and maintained by hand</b>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="paper-card text-center" style="max-width: 520px">
    <ph-warning class="pi paper-orange" /> <b>ONE tool changes its API…</b>
    <div class="paper-dim text-sm mt-1">how many cables do you have to redesign? — pause, actually guess</div>
  </div>
</div>

<div v-click class="mt-6 text-center">
<b>every cable that touched it</b> — ten apps break overnight · the real cost isn't building cables, it's <b>rebuilding them forever</b>
</div>

<!--
Narration: Now scale it. Ten AI apps on one side. Fifty tools on the other. Every AI
needs every tool — ten times fifty: five hundred custom cables. Each one written by
hand, tested by hand, maintained by hand. But here's the question that matters — and
actually pause and guess: ONE tool changes its API. Just one. How many cables do you
have to redesign? … Every cable that touched it. All ten apps connected to that tool
break overnight. THAT's the real cost. Not building the cables — REBUILDING them.
Forever.
-->

---
class: paper-deck
layout: center
---

# Then everyone agrees on ONE plug

<div class="mt-5 text-center paper-dim">
what if every tool — and every AI — shipped the <b>same connector</b>?
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-plug hot text-base" style="font-size:1.05rem"><ph-plug /> MCP · Model Context Protocol</span>
  <div class="paper-dim text-sm mt-2">the <b>USB-C of AI</b></div>
</div>

<div v-click class="paper-pipe mt-6 gap-3">
  <span class="paper-chip">any AI</span>
  <div class="paper-arrow hot"></div>
  <span class="paper-chip hot">same plug</span>
  <div class="paper-arrow hot"></div>
  <span class="paper-chip">any tool</span>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-stat" style="font-size:2.6rem">10 + 50 = 60</span>
  <div class="mt-1">sixty plugs — <b>not five hundred cables</b> · tool #51? one plug, every AI can use it instantly</div>
</div>

<!--
Narration: So the AI world tried the thing the phone world finally did: what if
everyone — every tool, every AI — agreed on ONE plug? That plug is MCP. The Model
Context Protocol — the USB-C of AI. Any AI, any tool, same connector, both directions.
And watch the math collapse: not ten TIMES fifty — ten PLUS fifty. Sixty plugs instead
of five hundred cables. And when tool number fifty-one shows up? It ships one plug —
and every AI in the world can use it instantly.
-->

---
class: paper-deck
layout: center
---

# Old ports aren't going anywhere

<div class="mt-7 text-center">
  <span class="paper-plug shape-b"><ph-github-logo /> GitHub's API · built 2008</span>
  <div class="paper-dim text-sm mt-2">battle-tested for years — <b>nobody is rebuilding this</b></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-wrap-mcp"><span class="paper-plug shape-b"><ph-github-logo /> GitHub's API · built 2008</span></span>
  <div class="paper-dim text-sm mt-3">snap an <b>adapter</b> on top — the wrapper fits over the old port</div>
</div>

<div v-click class="mt-6 text-center">
inside, the same old API does <b>all the work</b> — the wrapper just standardizes the plug
</div>

<div v-click class="mt-4 text-center">
  <span class="paper-pill">MCP doesn't replace APIs — it <b>wraps</b> them</span>
</div>

<!--
Narration: But wait — GitHub's API has existed since two thousand eight. It's
battle-tested. Nobody is rebuilding that — and they don't have to. You snap an adapter
on top: an MCP server. A small wrapper that fits over the old port. Inside, the same
old API still does ALL the work. The wrapper just standardizes the plug on the front.
Which kills the biggest myth in this whole debate: MCP doesn't replace APIs. It WRAPS
them.
-->

---
class: paper-deck
layout: center
---

# Plug it in — it introduces itself

<div class="mt-6 text-center">
  <div class="paper-drop" style="display:inline-block"><span class="paper-plug hot"><ph-github-logo /> GitHub · MCP plug</span></div>
  <div class="mt-2 flex justify-center">
    <div class="paper-host"><div class="slit"></div><div class="hl">the host · your AI</div></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="paper-say paper-mono text-sm">
    "hi — I'm <b>GitHub</b>. I can:<br>
    <span class="paper-orange">list_repos · create_prs · read_issues</span>"
  </div>
</div>

<div v-click class="mt-5 text-center">
no docs hunt, no guessing — the tool <b>describes itself</b> · that's <b>capability discovery</b>
</div>

<div v-click class="mt-4 text-center">
  <span class="paper-pill"><ph-chat-circle class="pi" /> what's the FIRST tool you'd plug into your AI? — comments below</span>
</div>

<!--
Narration: Now the part that feels like magic. Slide a tool into the host… and it
introduces itself. "Hi — I'm GitHub. Here's what I can do: list repositories, create
pull requests, read issues." No documentation hunt. No guessing. The tool DESCRIBES
itself the moment you plug it in. That's capability discovery — the single biggest
difference between MCP and a raw API. Quick one for the comments while we're here:
what's the FIRST tool you would plug into your AI? I read every one.
-->

---
class: paper-deck
layout: center
---

# So which one wins?

<div v-click class="paper-pipe mt-8 gap-8 items-stretch">
  <div class="paper-box text-center px-5" style="max-width: 280px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em">API</div>
    <div class="text-sm">how <b>one app</b> exposes itself<div class="paper-dim mt-1">still essential · not going anywhere</div></div>
  </div>
  <div class="paper-box active text-center px-5" style="max-width: 280px">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em">MCP</div>
    <div class="text-sm">how AIs and tools agree to <b>connect</b><div class="paper-dim mt-1">the shared plug on the front</div></div>
  </div>
</div>

<div v-click class="mt-8 text-center">
not rivals — <b>layers</b> · every MCP server has an API doing the real work inside
</div>

<!--
Narration: So… MCP versus API — which one wins? Wrong question. An API is how one app
exposes itself — still essential, not going anywhere. MCP is how AIs and tools agree
to CONNECT — the shared plug on the front. They're not rivals. They're layers. Every
MCP server you'll ever use has an API doing the real work inside.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-plug class="pi paper-orange" /> charging port <span class="paper-dim">= API</span></div>
    <div><ph-plugs-connected class="pi paper-orange" /> one-off cable <span class="paper-dim">= custom integration</span></div>
    <div><ph-package class="pi paper-orange" /> the junk drawer <span class="paper-dim">= the N×M problem</span></div>
    <div><ph-lightning class="pi paper-orange" /> USB-C <span class="paper-dim">= MCP</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-stack class="pi paper-orange" /> adapter on an old plug <span class="paper-dim">= MCP server</span></div>
    <div><ph-hand-waving class="pi paper-orange" /> "hi, I can…" <span class="paper-dim">= capability discovery</span></div>
    <div><ph-laptop class="pi paper-orange" /> the laptop <span class="paper-dim">= the host</span></div>
    <div><ph-arrows-left-right class="pi paper-orange" /> one slot, any tool <span class="paper-dim">= interoperability</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-shield-check class="pi paper-orange" /> wrapper, not replacement <span class="paper-dim">= MCP wraps APIs</span></div>
      <div><ph-play class="pi paper-orange" /> 10 moves to make with it <span class="paper-dim">= already on this channel</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. The charging port is an API, the
one-off cable is a custom integration, the junk drawer is the N-times-M problem, and
USB-C is MCP. (click) The adapter on an old plug is an MCP server, "hi, here's what I
can do" is capability discovery, the laptop is the host, and one-slot-any-tool is
interoperability. (click) Last row: MCP is a wrapper, not a replacement… and the ten
best moves to make with it? That video already exists on this channel. Bonus first.
-->

---
class: paper-deck
layout: center
---

# Plug one in yourself

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange font-bold">$ claude mcp add github</div>
  <div v-click class="paper-dim mt-1">→ connected · discovering capabilities…</div>
  <div v-click class="mt-2">→ tools: <b>list_repos · create_prs · read_issues</b> <span class="paper-orange">← it announced itself</span></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">one command — your AI just grew a new skill</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — because you can do this
today, in one line. claude mcp add github. Connected — and immediately: discovering
capabilities… and there they are. List repos. Create P-Rs. Read issues. Nobody typed
those in. Nobody read a single page of documentation. The tool announced itself. One
command — and your AI just grew a new skill. That's what a standard plug buys you.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-device-mobile /></div><div class="l">every app has a port</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-plug /></div><div class="l">one shared plug</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-laptop /></div><div class="l">any tool, any AI</div></div>
  </div>
  <h1 class="mt-8">Stop building cables. <span class="paper-orange">Agree on the plug.</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> first tool you'd plug into your AI?</span>
    <div class="paper-dim text-sm mt-3">want the plug to do tricks? <b>10 MCP moves</b> — already live on this channel <ph-play class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's the whole story. Every app has a port — APIs are the shapes. And
MCP is everyone finally agreeing on the plug. Stop building cables. Agree on the plug.
Drop a comment with the first tool YOU would plug into your AI — I read every one. And
if you want to see the plug do tricks: ten MCP moves, already live on this channel.
See you there.
-->
