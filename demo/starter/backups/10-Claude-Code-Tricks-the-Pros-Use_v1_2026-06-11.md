---
theme: default
title: 10 Claude Code Tricks the Pros Use
info: |
  ## 10 Claude Code Tricks the Pros Use
  A terminal-styled deck of real, practical tips for getting the most out of Claude Code — plus a bonus segment.
class: cc-deck
layout: center
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  mono: 'Fira Code'
  sans: 'Inter'
duration: 8min
---

<div class="cc-term max-w-2xl mx-auto text-left">
  <div class="cc-bar">
    <span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span>
    <span class="cc-title">claude — ~/your-project</span>
  </div>
  <div class="cc-body">
    <div class="cc-user">build a login page — with tests</div>
    <div v-click class="cc-tool mt-2">⏺ Created 8 files · form · validation · auth</div>
    <div v-click class="cc-tool">⏺ Tests: 14 passed ✓ <span class="cc-muted">in 38s</span></div>
    <div v-click class="cc-asst mt-3"><span class="cc-coral">…and that was the easy part.</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <div class="text-3xl font-600"><span class="cc-coral">10</span> Claude Code tricks the pros use</div>
  <div class="cc-muted text-sm mt-2">most people use 10% of it — let's fix that</div>
</div>

<!--
Narration (HOOK — first ~50s): In plain English I ask Claude to build a login page with tests. Seconds later:
8 files written, 14 tests passing — none written by me. And that was the easy part. Most people use only 10%
of this tool. Here are 10 tricks the pros use to unlock the rest — stick around for #4 and #10.
-->

---
class: cc-deck
layout: center
---

# What we'll cover

<div class="cc-term max-w-2xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — agenda</span></div>
  <div class="cc-body grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
    <div><span class="cc-coral">01</span> <span class="cc-muted">/init &amp; CLAUDE.md</span></div>
    <div><span class="cc-coral">06</span> <span class="cc-muted">Subagents</span></div>
    <div><span class="cc-coral">02</span> <span class="cc-muted"># quick memory</span></div>
    <div><span class="cc-coral">07</span> <span class="cc-muted">Custom commands</span></div>
    <div><span class="cc-coral">03</span> <span class="cc-muted">/clear the context</span></div>
    <div><span class="cc-coral">08</span> <span class="cc-muted">MCP &amp; hooks</span></div>
    <div><span class="cc-coral">04</span> <span class="cc-muted"><span class="cc-redact">Plan</span> Mode <span class="cc-lock">🔒</span></span></div>
    <div><span class="cc-coral">09</span> <span class="cc-muted">Resume sessions</span></div>
    <div><span class="cc-coral">05</span> <span class="cc-muted">Extended thinking</span></div>
    <div><span class="cc-coral">10</span> <span class="cc-muted">Git <span class="cc-redact">worktrees</span> <span class="cc-lock">🔒</span></span></div>
  </div>
</div>

<!--
Narration: Here's the map. Onboarding, memory, context, planning, thinking, parallelism, customisation, and
running things side by side. Each one is a single screen — easy to follow along.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>01</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:10%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 01 · ONBOARDING</div>

# `/init` your repo

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — ~/your-project</span></div>
  <div class="cc-body">
    <div class="cc-user">/init</div>
    <div v-click class="cc-asst mt-2">Scanning your codebase to write a <span class="cc-coral">CLAUDE.md</span>…</div>
    <div v-click class="cc-tool mt-2">Analyzed 142 files · package.json · src/ · tests/</div>
    <div v-click class="cc-tree">Created CLAUDE.md — build commands, structure &amp; conventions</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 Run <b class="cc-coral">/init</b> once per repo. <b>CLAUDE.md</b> is auto-loaded every session — your project's living memory, so you stop re-explaining the basics.
</div>

<!--
Narration: First thing in a new repo — run slash init. Claude reads the whole project and writes a CLAUDE.md
with your build commands, structure and conventions. It loads automatically every session, so you never
re-explain the basics again.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>02</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:20%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 02 · MEMORY</div>

# Teach it with `#`

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — memory</span></div>
  <div class="cc-body">
    <div class="cc-user"># always run tests with pnpm, never npm</div>
    <div v-click class="cc-asst mt-2">Saved to <span class="cc-coral">CLAUDE.md</span>. I'll remember that from now on.</div>
    <div v-click class="cc-muted mt-3">— next session —</div>
    <div v-click class="cc-user mt-1">run the tests</div>
    <div v-click class="cc-tool mt-1">pnpm test  <span class="cc-muted">✓ remembered your preference</span></div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Start any message with <b class="cc-coral">#</b> to save a preference or fact instantly — no file editing. Great for conventions, gotchas, and "don't ever do X."
</div>

<!--
Narration: When you correct Claude, make it stick. Start a message with a hash and it's saved to memory
permanently. Conventions, gotchas, the "never do this" rules — capture them once and they carry across
every future session.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>03</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:30%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 03 · CONTEXT</div>

# `/clear` between tasks

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — context window</span></div>
  <div class="cc-body">
    <div class="cc-muted">context: <span class="cc-yellow">█████████░ 86% full</span> — old task still loaded</div>
    <div v-click class="cc-user mt-2">/clear</div>
    <div v-click class="cc-tool mt-1">Context reset.</div>
    <div v-click class="cc-muted">context: <span class="cc-green">█░░░░░░░░░ 4%</span> — fresh &amp; focused</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Finished a task and starting an unrelated one? <b class="cc-coral">/clear</b> wipes the conversation so stale context doesn't confuse Claude or burn tokens. Use <b class="cc-coral">/compact</b> to summarize instead of wiping.
</div>

<!--
Narration: Context is precious. When you switch to an unrelated task, the old conversation just gets in the
way and costs tokens. Slash clear gives you a clean slate. If you want to keep the thread but trim it,
slash compact summarises instead of wiping.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>04</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:40%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 04 · PLAN MODE</div>

# Plan before it touches code

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — plan mode</span></div>
  <div class="cc-body">
    <div class="cc-muted">press <span class="cc-kbd">Shift</span> + <span class="cc-kbd">Tab</span> to cycle modes → <span class="cc-coral">⏸ plan mode on</span></div>
    <div v-click class="cc-user mt-2">add rate limiting to the API</div>
    <div v-click class="cc-asst mt-2">Here's my plan <span class="cc-muted">(read-only — no edits yet)</span>:</div>
    <div v-click class="cc-tree">1. Add middleware  2. Redis token bucket  3. Tests  4. Docs</div>
    <div v-click class="cc-muted mt-1">Approve to proceed, or refine the plan ↑</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 <b class="cc-coral">Plan Mode</b> lets Claude research and propose a plan <b>without changing files</b>. You review, then approve. Perfect for anything bigger than a one-liner.
</div>

<!--
Narration: For anything non-trivial, don't let Claude dive straight in. Hit shift-tab to enter Plan Mode.
It explores the code and writes a plan, but makes zero edits until you approve. You catch wrong assumptions
before any code is written.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>05</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:50%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 05 · REASONING</div>

# Dial up the thinking

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — extended thinking</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">why is this race condition happening? <span class="cc-coral">think hard</span></div>
    <div v-click class="cc-muted mt-2">✻ Thinking… <span class="cc-yellow">(more budget allocated)</span></div>
    <div v-click class="cc-asst mt-2">Two requests mutate the cache before the lock is acquired…</div>
    <div v-click class="mt-3 cc-muted">budget ramps with the phrase:</div>
    <div v-click class="cc-tree">"think" → "think hard" → "think harder" → "ultrathink"</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 For tricky bugs, architecture, or trade-offs, add <b class="cc-coral">"think"</b> (or up to <b class="cc-coral">"ultrathink"</b>). More reasoning budget = better answers on hard problems.
</div>

<!--
Narration: Hard problem? Tell Claude to think. The words "think", "think hard", "think harder", and
"ultrathink" each unlock more reasoning budget before it answers. Use it for gnarly bugs, architecture
decisions, anything with real trade-offs. Skip it for trivial edits.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>06</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:60%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 06 · PARALLELISM</div>

# Send in subagents

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — subagents</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">explore how auth, billing &amp; email modules connect — use subagents</div>
    <div v-click class="cc-tool mt-2">⏺ Agent 1 → mapping auth/</div>
    <div v-click class="cc-tool">⏺ Agent 2 → mapping billing/</div>
    <div v-click class="cc-tool">⏺ Agent 3 → mapping email/</div>
    <div v-click class="cc-tree">3 reports merged — main context stayed clean</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Ask Claude to <b class="cc-coral">use subagents</b> (or <b class="cc-coral">/agents</b>) to fan out searches in parallel. Each works in its own context and reports back — faster, and your main thread stays uncluttered.
</div>

<!--
Narration: For broad exploration, parallelise. Ask Claude to use subagents and it spins up helpers that each
search a slice of the codebase in their own context, then report back a summary. You get answers faster and
your main conversation doesn't fill up with file dumps.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>07</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:70%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 07 · CUSTOMISE</div>

# Build your own commands

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — .claude/commands/</span></div>
  <div class="cc-body text-sm">
    <div class="cc-muted">📄 .claude/commands/<span class="cc-coral">review.md</span></div>
    <div class="cc-tree">"Review the diff for bugs, naming &amp; missing tests."</div>
    <div v-click class="cc-user mt-3">/review</div>
    <div v-click class="cc-asst mt-1">Running your saved review checklist on the current diff…</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Drop a markdown file in <b class="cc-coral">.claude/commands/</b> and it becomes a <b>/slash command</b> for the whole team. Turn any repeated prompt into one word.
</div>

<!--
Narration: Got a prompt you type all the time? Save it as a markdown file under dot-claude slash commands,
and it becomes a slash command. Commit it and the whole team gets it. Your repeated workflows become one word.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>08</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:80%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 08 · EXTEND &amp; AUTOMATE</div>

# Connect tools · automate steps

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="cc-term">
    <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">MCP</span></div>
    <div class="cc-body text-sm">
      <div class="cc-user">claude mcp add</div>
      <div v-click class="cc-tool mt-2">⏺ GitHub · Postgres · Sentry…</div>
      <div v-click class="cc-tree">Claude can now read issues &amp; query data</div>
    </div>
  </div>
  <div class="cc-term">
    <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">Hooks</span></div>
    <div class="cc-body text-sm">
      <div class="cc-muted">on <span class="cc-coral">PostToolUse</span> → run:</div>
      <div v-click class="cc-tree">prettier --write</div>
      <div v-click class="cc-tool mt-2">⏺ auto-formats every edit</div>
    </div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 <b class="cc-coral">MCP</b> servers give Claude live access to your tools &amp; data. <b class="cc-coral">Hooks</b> run your own shell commands on events (lint, format, notify) — fully automatic.
</div>

<!--
Narration: Two ways to extend Claude. MCP servers plug it into external tools and data — GitHub, your database,
Sentry, whatever speaks the protocol. Hooks run your own shell commands on events: auto-format after every
edit, run a linter, send a notification. One connects, one automates.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>09</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:90%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 09 · CONTINUITY</div>

# Pick up where you left off

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">~/your-project — zsh</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">claude --continue</div>
    <div v-click class="cc-tool mt-1">Resumed your last session — full history intact ✓</div>
    <div v-click class="cc-user mt-3">claude --resume</div>
    <div v-click class="cc-tree">↑ pick any past conversation from the list</div>
  </div>
</div>

<div v-click class="mt-4 cc-box text-sm">
💡 Closed the terminal? <b class="cc-coral">claude --continue</b> reopens your most recent session; <b class="cc-coral">claude --resume</b> lets you choose from history. Your work never disappears.
</div>

<!--
Narration: You don't lose your place. Claude dash dash continue reopens your most recent session with full
history. Claude dash dash resume lets you pick any past conversation from a list. Close the laptop, come back
tomorrow, keep going.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">TIP <b>10</b>/10 <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">TIP 10 · SCALE</div>

# Run sessions in parallel

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">git worktrees</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">git worktree add ../feature-a</div>
    <div v-click class="cc-tree">../feature-a  → Claude #1 builds the feature</div>
    <div v-click class="cc-user mt-2">git worktree add ../bugfix-b</div>
    <div v-click class="cc-tree">../bugfix-b   → Claude #2 fixes the bug</div>
    <div v-click class="cc-tool mt-2">⏺ two agents, two branches, zero conflicts</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 Use <b class="cc-coral">git worktree</b> to give each Claude session its own folder &amp; branch. Run several in parallel without them stepping on each other.
</div>

<!--
Narration: Want true parallelism? Git worktrees give each Claude session its own checkout and branch in a
separate folder. Run one building a feature while another fixes a bug — different directories, no merge
conflicts, no stepping on each other.
-->

---
class: cc-deck
layout: center
transition: fade
---

# The cheat sheet

<div class="cc-term max-w-3xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — quick reference</span></div>
  <div class="cc-body grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
    <div><span class="cc-coral">/init</span> <span class="cc-muted">· write CLAUDE.md</span></div>
    <div><span class="cc-coral">use subagents</span> <span class="cc-muted">· parallel work</span></div>
    <div><span class="cc-coral"># …</span> <span class="cc-muted">· remember a fact</span></div>
    <div><span class="cc-coral">/agents</span> <span class="cc-muted">· custom roles</span></div>
    <div><span class="cc-coral">/clear · /compact</span> <span class="cc-muted">· manage context</span></div>
    <div><span class="cc-coral">claude mcp add</span> <span class="cc-muted">· connect tools</span></div>
    <div><span class="cc-coral">Shift+Tab</span> <span class="cc-muted">· plan mode</span></div>
    <div><span class="cc-coral">hooks</span> <span class="cc-muted">· automate on events</span></div>
    <div><span class="cc-coral">"ultrathink"</span> <span class="cc-muted">· more reasoning</span></div>
    <div><span class="cc-coral">--continue / --resume</span> <span class="cc-muted">· pick up</span></div>
  </div>
</div>

<!--
Narration: Here's everything on one screen — screenshot this. Init and hash for memory, clear and compact for
context, shift-tab for plan mode, think for reasoning, subagents and worktrees for parallelism, MCP and hooks
to extend, continue and resume to never lose work.
-->

---
class: cc-deck
transition: slide-left
---

<div class="cc-progress">BONUS <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">BONUS · POWER MOVES</div>

# Two shortcuts the pros lean on

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="cc-term">
    <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">pipe context in</span></div>
    <div class="cc-body text-sm">
      <div class="cc-user">cat error.log | claude -p "find the root cause"</div>
      <div v-click class="cc-tool mt-2">⏺ Read 4,000 lines · traced the stack</div>
      <div v-click class="cc-tree">pipe any file, log or command output straight in</div>
    </div>
  </div>
  <div class="cc-term">
    <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">unattended in a container</span></div>
    <div class="cc-body text-sm">
      <div class="cc-user">claude --dangerously-skip-permissions</div>
      <div v-click class="cc-tool mt-2">⏺ Full autonomy — no approval prompts</div>
      <div v-click class="cc-tree">only inside a sandboxed container / CI</div>
    </div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 Pipe context in with <b class="cc-coral">|</b> + <b class="cc-coral">-p</b> for instant one-shot answers. Inside an isolated container, <b class="cc-coral">--dangerously-skip-permissions</b> lets Claude run end-to-end with no prompts — never on your main machine.
</div>

<!--
Narration (BONUS — ~60s): One more for the people who stuck around. First: you can pipe anything into Claude.
Cat a log file, pipe it in with dash-p, and get a one-shot answer — no copy-paste, no opening the file. Works
with any command's output. Second, and handle this one with care: dangerously-skip-permissions runs Claude
fully unattended with zero approval prompts. Inside a throwaway container or a CI job that's a superpower —
it'll churn through a task end to end. On your real machine, don't. Use it where a mistake can't hurt you.
-->

---
class: cc-deck
layout: center
transition: slide-up
---

<div class="cc-term max-w-2xl mx-auto text-left">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">claude — ~/your-project</span></div>
  <div class="cc-body">
    <div class="cc-coral text-lg">✻ That's the toolkit.</div>
    <div class="cc-muted mt-2">Now go ship something.</div>
    <div class="mt-4 cc-asst">Thanks for watching 🙌</div>
    <div class="cc-tree">docs → docs.claude.com/claude-code</div>
    <div class="cc-input mt-4">what should we build next?<span class="cc-cursor"></span></div>
  </div>
</div>

<!--
Narration: That's the toolkit — onboarding, memory, context, planning, thinking, parallelism and automation.
The best way to learn it is to open a repo and start. Thanks for watching. Now go build something.
-->
