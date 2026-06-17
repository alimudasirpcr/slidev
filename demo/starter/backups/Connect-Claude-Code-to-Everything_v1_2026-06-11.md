---
theme: default
title: Connect Claude Code to Everything — 10 MCP Moves That Kill Copy-Paste
info: |
  ## Connect Claude Code to Everything — 10 MCP Moves That Kill Copy-Paste
  A terminal-styled deck on the Model Context Protocol: real workflows that replace
  copy-paste with live connections. Video #2 in the Claude Code series.
class: cc-deck mcp-deck
layout: center
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  mono: 'Fira Code'
  sans: 'Inter'
duration: 9min
---

<div class="cc-term max-w-2xl mx-auto text-left">
  <div class="cc-bar">
    <span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span>
    <span class="cc-title">claude — ~/your-project</span>
  </div>
  <div class="cc-body">
    <div class="cc-user">production is throwing errors — find it, fix it</div>
    <div v-click class="cc-tool mt-2">⏺ Sentry → TypeError in checkout.ts · 1.2k events today</div>
    <div v-click class="cc-tool">⏺ GitHub → issue #1287 reports the same crash</div>
    <div v-click class="cc-tool">⏺ Postgres → 214 users hit it this week</div>
    <div v-click class="cc-asst mt-3">Here's the fix. <span class="cc-coral cc-glow">…and I never opened a single browser tab.</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center cc-kinetic">
  <div class="text-3xl font-600"><span class="cc-coral cc-glow">10</span> MCP moves that kill copy-paste</div>
  <div class="cc-muted text-sm mt-2">connect Claude Code to everything — #9 lets you build your own</div>
</div>

<!--
Narration (HOOK — first ~50s): One prompt. Claude checks Sentry, finds the matching GitHub issue, queries the
database for impact — and proposes the fix. No browser tabs, no copy-paste. That's MCP. Here are 10 moves to
wire Claude Code into your whole stack — and number nine lets you build your own.
-->

---
class: cc-deck mcp-deck
layout: center
---

# What we'll cover

<div class="cc-term max-w-2xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — agenda</span></div>
  <div class="cc-body grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
    <div><span class="cc-coral">01</span> <span class="cc-muted">What MCP actually is</span></div>
    <div><span class="cc-coral">06</span> <span class="cc-muted">Browser control</span></div>
    <div><span class="cc-coral">02</span> <span class="cc-muted">One-command setup</span></div>
    <div><span class="cc-coral">07</span> <span class="cc-muted">Specs &amp; docs</span></div>
    <div><span class="cc-coral">03</span> <span class="cc-muted">GitHub in-terminal</span></div>
    <div><span class="cc-coral">08</span> <span class="cc-muted">Team scopes</span></div>
    <div><span class="cc-coral">04</span> <span class="cc-muted">Your <span class="cc-redact">database</span>, in English <span class="cc-lock">🔒</span></span></div>
    <div><span class="cc-coral">09</span> <span class="cc-muted">Build your <span class="cc-redact">own server</span> <span class="cc-lock">🔒</span></span></div>
    <div><span class="cc-coral">05</span> <span class="cc-muted">Production errors</span></div>
    <div><span class="cc-coral">10</span> <span class="cc-muted">Security rules</span></div>
  </div>
</div>

<!--
Narration: Ten moves, one screen each — and two I'm keeping locked until we get there. Let's go.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>01</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:10%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 01 · THE IDEA</div>

# MCP in 30 seconds

<div class="text-center mt-8">
  <div class="cc-node text-lg">Claude Code</div>
  <div class="cc-link-line mt-1"></div>
  <div class="cc-chip mt-1">Model Context Protocol — one open standard</div>
  <div v-click>
    <div class="cc-link-line mt-1"></div>
    <div class="flex justify-center gap-3 mt-1 flex-wrap">
      <span class="cc-chip">🐙 GitHub</span>
      <span class="cc-chip">🗄️ Postgres</span>
      <span class="cc-chip">🚨 Sentry</span>
      <span class="cc-chip">🌐 Browser</span>
      <span class="cc-chip">📝 Notion</span>
    </div>
  </div>
  <div v-click class="cc-muted text-sm mt-4">one protocol · hundreds of servers · zero copy-paste</div>
</div>

<div v-click class="mt-6 cc-box coral text-sm max-w-2xl mx-auto">
💡 An <b class="cc-coral">MCP server</b> gives Claude live access to a tool — read issues, query data, click your app. If you're pasting from a dashboard into chat, there's probably a server for it.
</div>

<!--
Narration: First, the idea. MCP — the Model Context Protocol — is one open standard that connects Claude Code
to the outside world. GitHub, your database, your error tracker, a real browser, your docs. Hundreds of servers
already exist. The rule of thumb: if you're copy-pasting from a dashboard into chat, there's a server for that.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>02</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:20%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 02 · SETUP</div>

# One command to connect

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">~/your-project — zsh</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">claude mcp add --transport http stripe https://mcp.stripe.com</div>
    <div v-click class="cc-tool mt-1">⏺ Added · browser opens once for OAuth — done</div>
    <div v-click class="cc-user mt-3">claude mcp list</div>
    <div v-click class="cc-tree">stripe ✓ connected</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 <b class="cc-coral">claude mcp add</b> connects a server in one line; <b class="cc-coral">--transport http</b> for hosted servers, <b class="cc-coral">stdio</b> for local ones. Inside a session, type <b class="cc-coral">/mcp</b> to check status and authenticate.
</div>

<!--
Narration: Setup is one line. Claude mcp add, the transport type, a name, and the URL. Hosted servers walk you
through OAuth in the browser exactly once. Claude mcp list shows what's connected, and inside a session, slash
mcp shows status and handles authentication. That's the whole setup story.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>03</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:30%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 03 · GITHUB</div>

# GitHub without the tab

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — github mcp</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">claude mcp add --transport http github https://api.githubcopilot.com/mcp/</div>
    <div v-click class="cc-user mt-3">summarize the open PRs that touch auth</div>
    <div v-click class="cc-tool mt-1">⏺ Read 7 PRs · 2 waiting on your review</div>
    <div v-click class="cc-tree">issue #1287 describes the same bug as PR #1290 — linked them</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Issues, PRs, reviews, CI status — all readable and actionable from the terminal. "Fix the bug in issue #1287 and open a PR" becomes a single prompt.
</div>

<!--
Narration: Move three — GitHub. Once connected, Claude reads your issues, your pull requests, your reviews,
right from the terminal. Ask it to summarize open PRs, and it doesn't guess — it reads them. The killer prompt:
fix the bug in issue twelve-eighty-seven and open a PR. One sentence, end to end.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>04</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:40%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 04 · DATABASE 🔓</div>

# Talk to your database in English

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — postgres mcp</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">claude mcp add --transport stdio db -- npx -y @bytebase/dbhub --dsn "postgres://…"</div>
    <div v-click class="cc-user mt-3">how many users hit the checkout bug this week?</div>
    <div v-click class="cc-tool mt-1">⏺ SELECT count(*) FROM errors WHERE … → <span class="cc-coral">214 users</span></div>
    <div v-click class="cc-asst mt-1">214 users this week — 80% on mobile. Want the list?</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 This was the locked one. Plain English in, real SQL out, answers from <b>your live data</b>. Use a <b class="cc-coral">read-only connection string</b> — Claude gets answers, not write access.
</div>

<!--
Narration: Move four — time to unlock it. Connect a database server, and you talk to your data in plain English.
How many users hit the checkout bug this week? Claude writes the SQL, runs it, and answers: two hundred fourteen,
mostly on mobile. One rule: hand it a read-only connection string. Answers, not write access.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>05</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:50%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 05 · PRODUCTION</div>

# Debug production from the chat

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — sentry mcp</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">claude mcp add --transport http sentry https://mcp.sentry.dev/mcp</div>
    <div v-click class="cc-user mt-3">what's our top error today?</div>
    <div v-click class="cc-tool mt-1">⏺ TypeError in checkout.ts:142 · 1.2k events · started 09:14</div>
    <div v-click class="cc-tree">stack trace points at yesterday's currency PR — here's the fix ↓</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Claude reads the <b>actual stack trace</b> from Sentry, correlates it with your recent commits, and lands on the fix — while you'd still be logging into the dashboard.
</div>

<!--
Narration: Move five pays off the intro. Connect Sentry, and Claude reads production errors directly. Ask for
the top error today — it pulls the real stack trace, correlates it with your recent commits, and points at the
exact line that broke. You'd still be typing your dashboard password.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>06</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:60%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 06 · BROWSER</div>

# Claude sees your app

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — playwright mcp</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">claude mcp add --transport stdio playwright -- npx -y @playwright/mcp@latest</div>
    <div v-click class="cc-user mt-3">open the app and test the signup flow</div>
    <div v-click class="cc-tool mt-1">⏺ Launched browser · filled the form · clicked submit</div>
    <div v-click class="cc-tree">screenshot captured — console error spotted on step 2 ✗</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 A real browser Claude can <b>see and click</b>. It tests flows, reads console errors, takes screenshots — and then fixes what it found. Frontend QA in a prompt.
</div>

<!--
Narration: Move six — give Claude eyes. The Playwright server hands it a real browser. Tell it to test the
signup flow: it opens the app, fills the form, clicks through, screenshots each step — and catches the console
error a unit test would never see. Then it goes and fixes it.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>07</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:70%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 07 · SPECS &amp; DOCS</div>

# Build straight from the spec

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — notion mcp</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">claude mcp add --transport http notion https://mcp.notion.com/mcp</div>
    <div v-click class="cc-user mt-3">build the feature from the "Q3 Checkout" spec</div>
    <div v-click class="cc-tool mt-1">⏺ Read the spec · 14 requirements · 2 edge cases flagged</div>
    <div v-click class="cc-tree">implementing from the doc — no summary lost in translation</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Claude reads the <b>source document</b>, not your summary of it. Works the same for Asana, Linear &amp; other trackers — point it at the ticket and say "build this."
</div>

<!--
Narration: Move seven — stop summarizing your own specs. Connect Notion and Claude reads the actual document:
every requirement, every edge case, nothing lost in translation. Same pattern works for Asana, Linear, your
issue tracker of choice. Point at the ticket. Say: build this.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>08</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:80%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 08 · TEAM</div>

# Share servers with your team

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — .mcp.json</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">claude mcp add --transport http sentry --scope project https://mcp.sentry.dev/mcp</div>
    <div v-click class="cc-tree">wrote .mcp.json in the repo root</div>
    <div v-click class="cc-muted mt-2">git commit → every teammate gets the same tools</div>
    <div v-click class="cc-tree">teammates approve once on first run — then it just works</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 <b class="cc-coral">--scope project</b> writes a shareable <b class="cc-coral">.mcp.json</b> you commit to the repo. Keep secrets out with <b class="cc-coral">${API_KEY}</b> env expansion. Scopes: <b>local</b> (you, this repo) · <b>project</b> (the team) · <b>user</b> (you, everywhere).
</div>

<!--
Narration: Move eight is quick — and it sets up the one you've been waiting for. Add dash dash scope project,
and the config lands in a dot-mcp-json file you commit to the repo. Your whole team gets the same connected
tools on their next pull; they approve once and it just works. Use env-var expansion so secrets never touch
the file. Now — let's unlock number nine.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>09</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:90%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 09 · BUILD YOUR OWN 🔓</div>

# Your internal API → a Claude tool

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">deploy-status/server.mjs — ~20 lines total</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";</div>
    <div class="cc-muted">const server = new McpServer({ name: "deploy-status" });</div>
    <div class="cc-muted">server.tool("get_status", async () => fetchOurDeployApi());</div>
    <div v-click class="cc-user mt-3">claude mcp add --transport stdio deploys -- node server.mjs</div>
    <div v-click class="cc-user mt-2">is staging healthy?</div>
    <div v-click class="cc-tool mt-1">⏺ deploy-status → staging ✓ v2.41 · deployed 14:02</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 The second lock. With the <b class="cc-coral">MCP SDK</b>, any internal API becomes a tool Claude can call — deploy status, feature flags, your admin panel. ~20 lines, and your stack is part of Claude's brain.
</div>

<!--
Narration: Move nine — the second lock, and the pro move. With the MCP SDK, you write your own server in about
twenty lines. Wrap your deploy API, your feature flags, your internal admin tools — and now "is staging healthy"
is a question Claude can actually answer, from your own infrastructure. This is the move that separates using
Claude from building with it.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">MOVE <b>10</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">MOVE 10 · SECURITY</div>

# Connect safely

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — security checklist</span></div>
  <div class="cc-body text-sm">
    <div v-click class="cc-tool">⏺ databases → <b>read-only</b> connection strings, always</div>
    <div v-click class="cc-tool">⏺ project servers → Claude asks approval before first run</div>
    <div v-click class="cc-tool">⏺ secrets → <span class="cc-coral">${API_KEY}</span> env expansion, never hardcoded</div>
    <div v-click class="cc-tool">⏺ third-party servers → treat output as <b>untrusted input</b></div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 An MCP server is code with access to your stuff. <b>Only connect servers you trust</b>, scope credentials to the minimum, and remember: a malicious server can prompt-inject. Trust like you'd trust a dependency.
</div>

<!--
Narration: Move ten — the one that keeps you out of trouble. Four rules. Databases get read-only credentials,
always. Project-scoped servers need explicit approval before they first run — that's by design. Secrets go in
environment variables, never in the committed file. And treat third-party server output as untrusted input —
a malicious server can try to inject instructions. Trust an MCP server the way you'd trust a dependency.
-->

---
class: cc-deck mcp-deck
layout: center
transition: fade
---

# The cheat sheet

<div class="cc-term max-w-3xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — mcp quick reference</span></div>
  <div class="cc-body grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
    <div><span class="cc-coral">claude mcp add</span> <span class="cc-muted">· connect a server</span></div>
    <div><span class="cc-coral">--scope project</span> <span class="cc-muted">· share via .mcp.json</span></div>
    <div><span class="cc-coral">--transport http|stdio</span> <span class="cc-muted">· hosted / local</span></div>
    <div><span class="cc-coral">${API_KEY}</span> <span class="cc-muted">· secrets via env</span></div>
    <div><span class="cc-coral">claude mcp list</span> <span class="cc-muted">· what's connected</span></div>
    <div><span class="cc-coral">github · sentry · notion</span> <span class="cc-muted">· hosted servers</span></div>
    <div><span class="cc-coral">/mcp</span> <span class="cc-muted">· status &amp; auth in-session</span></div>
    <div><span class="cc-coral">playwright · dbhub</span> <span class="cc-muted">· local via npx</span></div>
    <div><span class="cc-coral">MCP SDK</span> <span class="cc-muted">· build your own (~20 lines)</span></div>
    <div><span class="cc-coral">read-only DSN</span> <span class="cc-muted">· the #1 safety rule</span></div>
  </div>
</div>

<!--
Narration: Everything on one screen — pause and screenshot this. One command to connect, http or stdio transport,
scope project to share with the team, env vars for secrets, slash mcp to check status, the SDK to build your own —
and read-only credentials as the golden rule.
-->

---
class: cc-deck mcp-deck
transition: slide-left
---

<div class="cc-progress">BONUS <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">BONUS · MCP × SUBAGENTS</div>

# Connected tools, parallel agents

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — the combo</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">investigate the checkout bug — use subagents with our MCP tools</div>
    <div v-click class="cc-tool mt-2">⏺ Agent 1 → Sentry: pulling today's stack traces</div>
    <div v-click class="cc-tool">⏺ Agent 2 → Postgres: measuring user impact</div>
    <div v-click class="cc-tool">⏺ Agent 3 → Browser: reproducing the flow live</div>
    <div v-click class="cc-tree">3 reports merged → root cause + fix + affected users, in one pass</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 MCP gives Claude <b>hands</b>; subagents give it <b>teammates</b>. Each agent works a different connected tool in parallel — errors, data, and a live repro converge on one answer. <span class="cc-coral">Full agent-teams breakdown coming in the next video.</span>
</div>

<!--
Narration (BONUS — ~60s): One more for the people who stayed. Combine today's video with the subagents trick
from the last one. One prompt: investigate the checkout bug, use subagents with our MCP tools. Agent one pulls
stack traces from Sentry. Agent two measures impact in the database. Agent three reproduces the bug in a real
browser. Three parallel investigations, merged into one answer: root cause, fix, and who's affected. MCP gives
Claude hands — subagents give it teammates. And building full agent teams? That's the next video.
-->

---
class: cc-deck mcp-deck
layout: center
transition: slide-up
---

<div class="cc-term max-w-2xl mx-auto text-left">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — ~/your-project</span></div>
  <div class="cc-body">
    <div class="cc-coral cc-glow text-lg">✻ Your stack is now Claude's toolkit.</div>
    <div class="cc-muted mt-2">Connect one server today — GitHub takes two minutes.</div>
    <div class="mt-4 cc-asst">Thanks for watching 🙌</div>
    <div class="cc-tree">docs → code.claude.com/docs/en/mcp</div>
    <div class="cc-input mt-4">which tool should Claude connect to next?<span class="cc-cursor"></span></div>
  </div>
</div>

<!--
Narration: That's the toolkit — your whole stack, wired into Claude Code. Start with one server today; GitHub
takes two minutes. And see that question on screen? Drop a comment with the tool I should connect next — I read
every one. Like, subscribe — and the agent-teams video is coming next.
-->
