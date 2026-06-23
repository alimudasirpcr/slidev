---
theme: default
title: "Chalkdust Orange — theme demo"
info: |
  ## Chalkdust Orange theme
  Near-black workshop board with green chalk — informal hands-on tutorials.
class: chalkdust-orange-deck
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  serif: 'Space Grotesk'
  mono: 'JetBrains Mono'
---

<div class="text-center" style="margin-top:3rem;">

.el-kicker[](WORKSHOP · HANDS-ON)

# Git, in three commands

.el-subtitle[](A 30-second mental model, chalked on the workshop board.)

<div class="flex justify-center gap-6" style="margin-top:1.6rem;">
  <div class="el-swatch">
    <div class="chip" style="background:#191A19"></div>
    <div class="nm">Board</div>
    <div class="hex">#191A19</div>
  </div>
  <div class="el-swatch">
    <div class="chip" style="background:#4E9F3D"></div>
    <div class="nm">Chalk</div>
    <div class="hex">#4E9F3D</div>
  </div>
  <div class="el-swatch">
    <div class="chip" style="background:#9FE07F"></div>
    <div class="nm">Lime</div>
    <div class="hex">#9FE07F</div>
  </div>
  <div class="el-swatch">
    <div class="chip" style="background:#E8861B"></div>
    <div class="nm">Spark</div>
    <div class="hex">#E8861B</div>
  </div>
</div>

<div style="margin-top:1.4rem;">
  .cd-chip.warm[ cd-orange · the one warm highlight ]
</div>

</div>

---
class: chalkdust-orange-deck
---

<div style="max-width:1080px; margin:0 auto;">

.el-kicker[](THE WORKSHOP LOOP · init → add → commit)

# Git, in three commands

.el-body[](Your working folder is the <b>workbench</b>. These three commands move work from the bench into a permanent history snapshot.)

<div class="el-flow" style="margin-top:1.4rem; gap:0;">

.el-node[
  .n-step[01]
  .n-title[git init]
  .n-desc[Turn a plain folder into a git workbench — creates the hidden `.git` ledger. One-time per project.]
]

.el-flow-arrow[→]

.el-node[
  .n-step[02]
  .n-title[git add .]
  .n-desc[Stage every changed file onto the chalk tray — the “about to be saved” shelf.]
]

.el-flow-arrow[→]

.el-node[
  .n-step[03]
  .n-title[git commit]
  .n-desc[Stamp the tray into history with a message. The snapshot is now permanent and undoable.]
]

</div>

<div class="cd-box dashed" style="margin-top:1.3rem;">
  .cd-accent[Loop it.] After every small chunk of work, repeat <b>add</b> → <b>commit</b>. Each commit is a save point you can jump back to — `git init` happens once, the other two happen all day.
</div>

</div>

---
class: chalkdust-orange-deck
---

<div style="max-width:960px; margin:0 auto; text-align:center;">

.el-kicker[](ONE-MINUTE RECAP)

# That's the whole loop

<div style="margin-top:1.3rem;">
.el-challenge[
  .tag[
    .arrow[?]
    Comment Challenge
  ]
  What would your <b>first commit message</b> be on this project? Drop it below — one line, present tense.
]
</div>

<div class="flex justify-center gap-5" style="margin-top:1.3rem;">
.el-chip.warm[ Subscribe for more chalk-dust decks ]
.cd-chip.solid[ next: branches in three commands ]
</div>

</div>