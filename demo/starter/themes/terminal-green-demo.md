---
theme: default
title: "Terminal Green — theme demo"
info: |
  ## Terminal Green theme
  GitHub-dark #0D1117 bg, terminal/matrix green #39D353 primary, GitHub-blue #58A6FF
  secondary, gray #8B949E muted. Monospace everywhere — slides framed as terminal
  windows with three-dot top bars and right-angle connectors.
class: terminal-green-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'JetBrains Mono'
  serif: 'Inter'
  mono: 'JetBrains Mono'
---

<div style="max-width:1080px;margin-top:.4rem">
  <div class="el-kicker"><span class="dot"></span>GIT · ONE COMMAND</div>

  <div class="tg-term" style="margin-top:1rem">
    <div class="tg-bar">
      <span class="dot r"></span><span class="dot a"></span><span class="dot g"></span>
      <span class="tg-title">~/project — zsh</span>
    </div>
    <div class="tg-body">
      <div class="tg-cmt"># rewrite your branch on top of main</div>
      <div class="tg-prompt">git rebase main</div>
      <div class="tg-out">Successfully rebased and updated refs/heads/feature.</div>
    </div>
  </div>

  <h1 style="margin-top:1.3rem;font-size:2.4rem">$ git rebase <span class="tg-green">main</span></h1>
  <div class="el-body" style="margin-top:.2rem;max-width:920px">
    Replay your branch's commits <b>on top of</b> the latest main — linear history,
    no merge commits.
  </div>

  <div class="mt-5 flex items-center gap-4" style="max-width:980px;flex-wrap:wrap">
    <span class="tg-node"><span class="step">A</span> feature</span>
    <span class="tg-edge"></span>
    <span class="tg-node"><span class="step">B</span> feature</span>
    <span class="tg-edge"></span>
    <span class="tg-node"><span class="step">M</span> main</span>
    <span class="tg-chip solid">rebased</span>
  </div>
</div>

<!--
Slide 1 — title inside a .tg-term terminal window: three-dot top bar
(red/amber/green) + mono caption, a comment line, a green prompt
("$ git rebase main"), and green command output. Headline echoes the
command in monospace green. Below: a right-angle .tg-edge flow of
.tg-node boxes (feature A → feature B → main M) ending in a solid
green "rebased" chip. Green is the single hot accent; red appears
only on the window close dot. No v-clicks.
-->

---
class: terminal-green-deck
---

<div class="el-kicker"><span class="dot"></span>GIT · REBASE IN ONE TERMINAL</div>
<h1 style="margin-top:.4rem;font-size:2rem">Replay your commits, <span class="tg-green">linearly</span></h1>

<div class="flex gap-6 mt-4" style="max-width:1080px;align-items:flex-start">
  <div class="tg-term" style="flex:1.25">
    <div class="tg-bar">
      <span class="dot r"></span><span class="dot a"></span><span class="dot g"></span>
      <span class="tg-title">rebase — zsh</span>
    </div>
    <div class="tg-body">
      <div class="tg-prompt">git checkout feature</div>
      <div class="tg-cmt"># hop onto your branch</div>
      <div class="tg-prompt" style="margin-top:.3rem">git rebase main</div>
      <div class="tg-out">Rebasing (1/2)...</div>
      <div class="tg-out">Rebasing (2/2)...</div>
      <div class="tg-cmt"># if a conflict pops up:</div>
      <div class="tg-prompt">git rebase --continue</div>
    </div>
  </div>

  <div class="el-col" style="flex:1;gap:1rem">
    <div class="el-card" style="background:#161B22;border-color:#30363D">
      <div class="el-stat tg-stat" style="font-size:2.6rem">2/2</div>
      <div class="el-small" style="margin-top:.3rem">commits replayed on main, no merge commit</div>
    </div>
    <div class="el-callout" style="background:#161B22;border-color:#30363D">
      <div class="c-ico" style="background:rgba(57,211,83,.14);color:#39D353">!</div>
      <div class="c-body" style="color:#E6EDF3"><b style="color:#39D353">Never</b> rebase a branch others pull from — it rewrites history.</div>
    </div>
  </div>
</div>

<div class="mt-4 flex gap-4" style="flex-wrap:wrap">
  <span class="tg-chip">checkout</span>
  <span class="tg-edge"></span>
  <span class="tg-chip">rebase main</span>
  <span class="tg-edge"></span>
  <span class="tg-chip solid">linear history</span>
</div>

<!--
Slide 2 — content. A .tg-term window shows the rebase workflow as
typed commands: checkout, rebase main, two green output lines
(Rebasing 1/2, 2/2), a gray comment, and "git rebase --continue".
Right column reuses shared .el-card + .el-stat (themed green via
.tg-stat) for a 2/2 commits-replayed figure, and .el-callout for
the "never rebase shared branches" warning. A right-angle .tg-edge
flow below threads checkout → rebase main → linear history chips.
One screen, no overflow.
-->

---
class: terminal-green-deck
---

<div class="text-center" style="margin-top:1.2rem">
  <div class="el-kicker" style="justify-content:center"><span class="dot"></span>OVER TO YOU</div>
  <h1 style="margin-top:.4rem;font-size:2rem">Your <span class="tg-green">turn</span> in the terminal</h1>

  <div class="flex justify-center mt-4">
    <div class="el-challenge" style="max-width:720px;text-align:left;background:linear-gradient(180deg,rgba(57,211,83,.14),rgba(57,211,83,.05));border-color:rgba(57,211,83,.45)">
      <div class="tag" style="color:#39D353"><span class="arrow" style="background:#39D353;color:#0D1117">?</span>COMMENT CHALLENGE</div>
      <div class="el-small" style="color:#E6EDF3">You have 3 commits on feature and main moved twice.
      Type the rebase, resolve a conflict, and post the final <span class="tg-green">git log --oneline</span>.</div>
    </div>
  </div>

  <div class="mt-4 flex justify-center gap-4">
    <span class="tg-chip solid">▶ subscribe for more git</span>
    <span class="tg-chip blue">next: git reflog — the undo button</span>
  </div>
</div>

<!--
Slide 3 — compact outro. Small headline + .el-challenge (tinted
green to match the palette) + solid green subscribe chip + a blue
"next: git reflog" tease chip. Mono throughout. No mascots, small
vertical footprint so nothing is cut off (the outro-overflow lesson).
-->