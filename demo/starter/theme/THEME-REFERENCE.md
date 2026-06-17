# Theme Reference — "Explained With a ___" Presentation System

Complete catalogue of the custom Slidev themes in `demo/starter/style.css`,
every CSS object they ship, and the conventions that hold the series together.
Use this file to build any future deck without reverse-engineering old ones.

> All themes are **namespaced**: a slide only picks up a theme's styles when its
> frontmatter includes the deck class. Themes do not leak into each other.

> **CSS is split per theme.** `style.css` is now just an import hub; each theme
> lives in `styles/<name>.css` (`terminal`, `chalk`, `paper`, `slate`, `glass`,
> `signal`) plus `elements.css` for the shared `.el-*` library. Slidev auto-loads
> `style.css`; Vite inlines the `@import`s so the final cascade is identical.
> To add a theme: drop `styles/<name>.css`, add `--el-*` variable mappings, and
> add one `@import` line to `style.css`.

| Theme | Class | Look | Used by |
|---|---|---|---|
| **Terminal** | `cc-deck` (+ `mcp-deck`, `api-deck` overlays) | Dark warm terminal, Fira Code, coral accent | `my-slides.md`, `mcp-moves.md`, `api-works.md` |
| **Chalkboard** | `chalk-deck` | Black board, hand-drawn chalk, green/pink | `https-works.md`, `dns-works.md` (v3), `graphs-work.md`, sampler `chalk-demo.md` |
| **Paper** | `paper-deck` | Warm cream notebook, orange accent, Phosphor icons | `tokenization.md`, `databases-work.md`, `git-works.md`, `embeddings-work.md`, `semantic-search-works.md`, `training-works.md`, `agentic-orchestration-works.md`, `mcp-vs-api.md`, `mcp-server-build.md` |
| **Vintage Slate** | `slate-deck` | Slate-green board in a wooden frame, warm chalk + kraft note cards taped/pinned on | sampler `slate-demo.md` |
| **Neon Glass** | `glass-deck` | Dark-UI glassmorphism: frosted panels, neon circuits, gradient type | sampler `glass-demo.md` |
| **Signal** | `signal-deck` | Bold near-black product deck, signal-orange accent, editorial layout | `pr-approval-tool.md` |
| **Element Library** | `.el-*` (any theme) | Theme-agnostic components using `--el-*` variables | Works on every theme above |

---

## 1. TERMINAL THEME (`.cc-deck`)

The original "Technical Mono" look: warm near-black background, monospace
everything, coral `#d97757` as the only accent.

### Frontmatter template

```yaml
---
theme: default
class: cc-deck            # add `mcp-deck` for grain/vignette, `api-deck` for objects
layout: center
transition: slide-left
mdc: true
fonts:
  mono: 'Fira Code'
  sans: 'Inter'
---
```

### Palette

| Token | Hex | Role |
|---|---|---|
| Background | `#1b1a18` | slide bg |
| Surface | `#211f1d` / `#262320` / `#2a2825` | terminal, boxes, bars |
| Border | `#3a3733` / `#4a463f` | all hairlines |
| Text | `#e9e6df` (body) · `#f1eee7` (bright) · `#cfccc4` (soft) | |
| Muted | `#8c887f` | labels, hints |
| **Coral** | `#d97757` | THE accent — headings code, arrows, locks |
| Green | `#8bb58b` · Blue `#7fb4d6` · Yellow `#d8b25c` · Red `#ff5f56` | semantic only |

Helper color classes: `.cc-coral .cc-muted .cc-green .cc-blue .cc-yellow`

### Typography behaviors (automatic)

- `h1` — 1.85rem/600, `code` inside headings turns coral with no bg
- inline `code` — coral-tinted chip (`#e2a98c` on translucent coral)
- `b` — brightens to `#f1eee7`
- **Ligatures are killed inside `.cc-term`** so `--flags` and `../paths` render
  char-for-char. Never undo this.

### Objects

| Class | What it draws | Notes |
|---|---|---|
| `.cc-term` > `.cc-bar` (`.cc-dot.r/.y/.g`, `.cc-title`) > `.cc-body` | macOS-style terminal window | the signature container |
| `.cc-user` | `> ` prompt line (coral chevron) | Claude-chat styling — reserve for Claude videos |
| `.cc-asst` | `⏺ ` assistant line (coral dot) | " |
| `.cc-tool` | `⏺ ` tool line (green dot) | " |
| `.cc-tree` | `⎿  ` indented result line | " |
| `.sh-cmd` | `$ ` shell command (green $) | generic shell — use in explainer decks |
| `.sh-out` / `.sh-note` / `.sh-item` | output / coral note / `▸` bullet | inside `.cc-term` |
| `.cc-box` (+`.coral`) | bordered callout | coral variant = highlighted |
| `.cc-input` | fake input bar with `›` prompt | outro question bar |
| `.cc-cursor` | blinking coral block cursor | pair with `.cc-input` |
| `.cc-node` | glowing coral diagram node | architecture diagrams |
| `.cc-chip` | small bordered chip | diagram labels |
| `.cc-link-line` | 1px vertical fading connector | stack diagrams |
| `.cc-kbd` | keycap (works on any theme) | keyboard shortcuts |

### Retention machinery (terminal styling, reusable concepts)

| Class | Purpose |
|---|---|
| `.cc-redact` | blur an agenda item (the "locked" tease) — pair with `.cc-lock` 🔒 |
| `.cc-progress` > `.cc-prog-track` > `.cc-prog-fill` | top-right "tip 4/10" badge with progress bar — set fill `style="width: 40%"` |

### `.mcp-deck` overlay (add to `class:` alongside `cc-deck`)

2026 film treatment on top of the terminal:

- **Film grain** (SVG turbulence, `opacity .05`, overlay blend) + **vignette**
  (radial darkening) — automatic on every slide via `::before`/`::after`
- `h1` gets a warm **CRT glow**; `.cc-glow` adds stronger glow to any coral text
- `.cc-kinetic` — the ONE kinetic type moment per deck: rises 26px, settles,
  letter-spacing tightens (`cc-rise`, .7s). Use on the title reveal only.
- Content is auto-lifted above the overlays (`z-index: 2`); `.cc-progress`
  stays absolutely positioned (special-cased — don't fight it)

### `.api-deck` overlay (add alongside `cc-deck mcp-deck`)

The visual-object library for analogy storytelling (restaurant video):

| Class | Object |
|---|---|
| `.api-actor` > `.e` + `.l` | big emoji actor card with label (`.wide` for long labels) |
| `.api-flow` | horizontal flow row |
| `.api-arrow` (+ `.back`) + inner `<span class="dot">` | dashed arrow with **travelling glowing dot** (1.6s loop); `.back` mirrors it |
| `.api-ticket` > `.h`, `.k` | tilted paper receipt — light card on dark slide |
| `.api-method.get/.post/.put/.delete` > `.tag`, `.hint` | HTTP method chip with colored tag |
| `.api-badge.ok/.warn/.err` > `.code`, `.say` | status-code badge (200/404/500) |
| `.api-bubble` | speech bubble with tail |
| `.api-door` > `.knob` | the closed kitchen door (abstraction visual) |

---

## 2. CHALKBOARD THEME (`.chalk-deck`)

Standalone theme — **never combine with cc-deck/mcp-deck**. Black board,
handwriting fonts, chalk-dust noise overlay (automatic), wobbly hand-drawn
borders via asymmetric border-radius.

### Frontmatter template

```yaml
---
theme: default
class: chalk-deck
layout: center
transition: fade
mdc: true
fonts:
  sans: 'Patrick Hand'        # body
  serif: 'Gloria Hallelujah'  # headings (h1 picks it up via CSS)
---
```

### Palette

| Token | Hex | Role |
|---|---|---|
| Board | `#0c0e0c` (+ faint radial light spots) | bg |
| Chalk white | `#e8e8e3` | body text |
| **Green chalk** | `#b5eaa5` | primary accent, h1 |
| **Pink chalk** | `#f7bcd4` | secondary accent |
| Dim | `#9aa39a` | labels |

Helper classes: `.chalk-green .chalk-pink .chalk-white .chalk-dim`

### Typography behaviors

- `h1` — Gloria Hallelujah, green, tilted `-0.7deg`, soft chalk glow
- `b` — white with chalk glow (weight stays 400; glow does the emphasis)
- Chalk dust noise overlay is automatic (`::after`, screen blend)

### Objects

| Class | Object |
|---|---|
| `.chalk-u` (+`.green`) | sketchy uneven underline |
| `.chalk-o` (+`.green`) | teacher's hand-drawn circle around a word |
| `.chalk-box` (+`.pink`) | wobbly hand-drawn rectangle (asymmetric radii) |
| `.chalk-actor` (+`.pink`) > `.e` + `.l` | emoji in a wobbly chalk circle + label |
| `.chalk-flow` | flow row |
| `.chalk-arrow` (+`.green`) | curved dashed chalk arrow with drawn head |
| `.chalk-item` (+`.green`) | `— ` chalk-dash list bullet |
| `.chalk-chip` | dashed pill chip |
| `.chalk-pop` | "being written" entrance: blur + rotate + scale settle (.45s) — pair with `v-click` |

---

## 3. PAPER THEME (`.paper-deck`) — current default for new episodes

Warm cream "notebook" educational style (full spec:
`theme/presentation_design_spec.md`). Standalone — never combine with other
deck classes. **Icons: Phosphor (`<ph-* />`) only — NEVER emoji.**

### Frontmatter template

```yaml
---
theme: default
title: <Episode Title>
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
```

### Palette

| Token | Hex | Role |
|---|---|---|
| Background | `#FBF6E0` | cream paper |
| Ink | `#3E3226` | dark-brown body text, h1 |
| **Orange** | `#E8861B` | THE accent — bold text, active states, the single glow |
| Active fill | `#F9DFB5` | bg of hot/active elements |
| Pale fill | `#FCEFD8` | result chips, pills |
| Surface | `#F0E9D6` | inactive boxes/chips |
| Border | `#D9D1BC` | inactive borders |
| Muted | `#8E8A80` | labels, dims |
| Pastel lavender | `#EFE5E5`/`#C5B4BC` · sage `#E4EAD6`/`#B8C4A4` | future pipeline stages |

### Core rules (from the design spec)

- Emphasis = **bold + orange** (`b` is auto-orange). Never underline/italic.
- ONE glow per slide — the `.active`/`.hot` element is the focus point.
- Soft shadows only on white `.paper-card`.
- Numbers/tokens/code in JetBrains Mono (`.paper-mono`).
- Icons: `<ph-icon-name />` Phosphor components; inline alignment via `class="pi"`.

### Helper classes

`.paper-orange` (orange bold) · `.paper-dim` (muted) · `.paper-mono` (mono font)
· `.pi` (aligns inline Iconify svg with text)

### Core objects

| Class | Object | Variants |
|---|---|---|
| `.paper-box` | rounded rectangle panel | `.active` = orange border + glow |
| `.paper-chip` | mono token chip | `.hot` = solid orange, scaled; `.pale` = cream/orange outline |
| `.paper-pipe` | centered flex flow row | the workhorse layout row |
| `.paper-stage` > `.i` + `.t` | pipeline stage card | `.active` (orange, scaled), `.lav`, `.sage` |
| `.paper-arrow` | thin arrow with triangle head | `.hot` = orange |
| `.paper-badge` | solid orange circle (number or icon) | |
| `.paper-item` > `.tt` + `.st` | numbered-list row: badge left, title+subtitle right | use in 2×2 grids |
| `.paper-stat` | huge orange mono number (hero stat) | override size via `style` |
| `.paper-pill` | orange-outlined pill banner | CTAs, takeaways |
| `.paper-actor` > `.e` + `.l` | icon-in-rounded-square actor card + label | `.hot` = orange glow |
| `.paper-card` | white card with soft shadow | terminals, code, chat mocks |

### Episode objects (reusable — extend, don't duplicate)

| Class | Object | Born in |
|---|---|---|
| `.paper-photo` > `.ph` + `.cap` | tilted polaroid (auto-alternating tilt; `.hot` glow) | git |
| `.order-ticket` > `.h`, `.k` | kitchen docket receipt (`.hot` glow) | agentic |
| `.paper-plug` | plug/port chip — `shape-a` pill / `shape-b` sharp / `shape-c`,`shape-d` asymmetric = **incompatible APIs**; `.hot` = the standard plug | mcp-vs-api |
| `.paper-tangle` | junk-drawer scatter: children auto-rotated at odd angles (5 slots) | mcp-vs-api |
| `.paper-wrap-mcp` | dashed orange adapter that **slides onto** a legacy plug, "MCP SERVER" tab via `::after` | mcp-vs-api |
| `.paper-host` > `.slit` + `.hl` | laptop with one dark universal slot | mcp-vs-api |
| `.paper-say` | white speech bubble with top tail ("hi — I'm GitHub…") | mcp-vs-api |
| `.paper-tape` | embossed Dymo label strip — `.dead` (grey strikethrough) / `.hot` (orange) | mcp-server-build |

### Kinetic animation classes (pair with `v-click`)

| Class | Motion | Use for |
|---|---|---|
| `.paper-wobble` | children tumble in staggered (5 slots, .35s apart) | desperate/chaotic reveals (failed filenames, junk drawer) |
| `.paper-snapline` | `.paper-photo` children pop in left→right (.9s apart) | timeline building to narration beats |
| `.paper-rewind` | slides in backwards with skew | time-travel / undo moments |
| `.paper-conflict` | child divs reveal line-by-line (.45s apart, 5 slots) | scary blocks that should *build* (conflict markers) |
| `.paper-rescue` | infinite pulsing orange glow on a line | THE line to look at (reflog rescue) |
| `.paper-wrap-on` | (auto on `.paper-wrap-mcp`) slides on from right, settles | adapter snapping on |
| `.paper-drop` | falls in from above, settles | card dropping into the host slot |

### Copy-paste snippets

**Cast slide (4 actors, reveal one by one, rule line last):**
```html
<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-cube /></div><div class="l"><b>thing</b> · meaning</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-star /></div><div class="l"><b>hero</b> · meaning</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-cloud /></div><div class="l"><b>thing</b> · meaning</div></div>
</div>
<div v-click class="mt-10 text-center paper-dim">the one rule of this analogy</div>
```

**Decoder ring (signature cheat-sheet, 3 v-click rows):**
```html
<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-icon class="pi paper-orange" /> object <span class="paper-dim">= term</span></div>
    <!-- 4 cells -->
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left"><!-- 4 cells --></div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left"><!-- last row + next-episode tease --></div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>
```

**Terminal/code card (bonus segment):**
```html
<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange font-bold">$ command here</div>
  <div v-click class="paper-dim mt-1">→ output line <span class="paper-orange">← annotation</span></div>
</div>
```

**POE pause-point card:**
```html
<div v-click class="flex justify-center">
  <div class="paper-card text-center" style="max-width: 520px">
    <ph-warning class="pi paper-orange" /> <b>the prediction question?</b>
    <div class="paper-dim text-sm mt-1">pause — actually guess</div>
  </div>
</div>
```

**Step header (practical/tutorial episodes):**
```html
# Step title <span class="paper-chip pale text-sm ml-2">STEP 3 / 5</span>
```

---

## 4. VINTAGE SLATE THEME (`.slate-deck`)

Vintage schoolhouse hybrid: a deep slate-green board inside a **wooden frame**
(automatic), warm chalk in white/yellow/rose, **plus kraft note cards taped or
pinned onto the board** with pen-ink handwriting. The two voices: chalk = the
professor at the board, note card = the engineer's napkin. Standalone theme —
never combine with other deck classes. Sampler: `slate-demo.md`.

### Frontmatter template

```yaml
---
theme: default
class: slate-deck
layout: center
transition: fade
mdc: true
fonts:
  sans: 'Patrick Hand'   # body chalk + card ink
  serif: 'Caveat'        # headings (h1 picks it up via CSS)
---
```

### Palette

| Token | Hex | Role |
|---|---|---|
| Board | `#2E3C36` (+ faint light spots, auto chalk dust) | bg |
| Wood frame | `#5C4430` | 13px border, automatic |
| Chalk white | `#F2EFE4` | body |
| **Chalk yellow** | `#F5D27A` | h1, primary accent |
| **Dusty rose** | `#E8A98F` | second voice |
| Dim slate | `#9DABA2` | labels |
| Cardstock | `#E9DFC8` (auto ruled lines) | note cards |
| Pen ink | `#2B3A55` · red pen `#B3543F` · graphite `#6E6A5E` | card text |

Helper classes: `.sl-white .sl-yellow .sl-rose .sl-dim`

### Typography behaviors

- `h1` — Caveat 2.6rem, chalk yellow, tilted, soft glow
- `b` — bright white chalk **glow** (weight stays 400 — glow does the emphasis)
- Wooden frame + board depth + chalk-dust noise are automatic on every slide

### Chalk objects (the board)

| Class | Object |
|---|---|
| `.sl-u` (+`.yellow`) | sketchy chalk underline |
| `.sl-o` (+`.rose`) | teacher's circle around a word |
| `.sl-box` (+`.rose`) | wobbly hand-drawn box (asymmetric radii, inner glow) |
| `.sl-actor` (+`.rose`) > `.e` + `.l` | Phosphor icon in a wobbly chalk circle + label |
| `.sl-flow` / `.sl-arrow` (+`.rose`) | flow row / curved dashed chalk arrow |
| `.sl-item` (+`.rose`) | `— ` chalk-dash bullet |
| `.sl-chip` | dashed pill chip |
| `.sl-pop` | chalk-write entrance (blur + rotate settle) — pair with `v-click` |

### Pen objects (the note cards) — the signature

| Class | Object |
|---|---|
| `.note-card` | kraft index card, auto ruled lines, **masking tape** via `::before`, auto-alternating tilt |
| `.note-card.pin` | same card with a **red pushpin** instead of tape — for the note that stays up |
| `.hd` | ruled card header |
| `.pen` / `.pencil` | red-pen accent / graphite aside |
| `.pen-u` | wobbly pen underline |
| `.note-stick` | card drops & sticks (slap-on entrance) — pair with `v-click` |

### Composition rule

Chalk teaches (analogy, cast, flow on the board); the pinned **FIELD NOTE** card
holds the technical takeaway. One chalk write + one card stick per slide —
vintage boards don't animate.

---

## 5. NEON GLASS THEME (`.glass-deck`)

Neomorphic dark-UI glassmorphism (Fireship-adjacent): deep-space background
with neon glow blobs + faint blueprint grid (both automatic), frosted
translucent panels with backdrop blur, neon circuit lines with travelling
pulses, gradient display text, premium IDE window mock. Feels native to
developers — it looks like the editor they live in. Standalone theme.
Sampler: `glass-demo.md`.

### Frontmatter template

```yaml
---
theme: default
class: glass-deck
layout: center
transition: fade
mdc: true
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
---
```

### Palette

| Token | Hex | Role |
|---|---|---|
| Background | `#0B0F1A` (+ violet/cyan/pink glow blobs, blueprint grid — automatic) | bg |
| Text | `#E2E8F0` body · `#F1F5F9` h1 · `#CBD5E1` chips | |
| **Cyan** | `#22D3EE` | primary signal |
| **Violet** | `#A78BFA` | secondary |
| **Pink** | `#F472B6` | alert voice / hot values |
| Lime | `#A3E635` | success / strings |
| Dim | `#7C8CA6` | labels |
| Gradient | cyan → violet → pink | `.gradient-text`, `.glass-stat`, `.glass-badge` |

Helpers: `.neon-cyan .neon-violet .neon-pink .neon-lime` (glowing text) ·
`.glass-dim` · `.glass-mono`

### Typography behaviors

- `h1` — Inter 800, tight tracking, bright white; put ONE word in `.gradient-text`
- `b` — pure white; inline `code` — cyan glass chip, auto-styled
- Glow blobs + blueprint grid render on every slide automatically

### Surfaces & text objects

| Class | Object |
|---|---|
| `.glass-card` (+`.cyan/.violet/.pink`) | frosted panel; neon-edge variant = the active layer (ONE per slide) |
| `.glass-chip` (+`.cyan/.violet/.pink`) | small glass pill chip |
| `.gradient-text` | gradient fill for THE word in a heading |
| `.glass-stat` | huge gradient mono stat with neon drop-shadow |
| `.glass-badge` | gradient numbered circle |

### Diagram objects

| Class | Object |
|---|---|
| `.glass-actor` (+`.violet/.pink`) > `.e` + `.l` | Phosphor icon in a frosted glowing square + label |
| `.glass-flow` | flow row |
| `.neon-line` (+`.violet/.pink`) + inner `<span class="pulse">` | neon circuit line with node dot + **travelling packet** (auto-loops 1.4s) |
| `.glass-win` > `.bar` (`.dot.r/.y/.g`, `.ti`) > `.body` | premium IDE window (ligatures off) |
| `.t-k .t-f .t-s .t-n .t-c` | syntax tokens: keyword/violet, function/cyan, string/lime, number/pink, comment/dim |

### Motion (pair with `v-click`)

| Class | Motion |
|---|---|
| `.glass-rise` | rises out of frost: fade + lift + blur-to-sharp |
| `.neon-pulse` | infinite breathing glow — for THE element on the slide |
| (`.neon-line .pulse`) | travelling packet, automatic — slides feel alive while you narrate |

Restraint rule: ≤ 3 moving things per slide; one neon-edged card per slide.

---

## 6. SIGNAL THEME (`.signal-deck`)

Bold, punchy, YouTube-native **dark product deck** — not an explainer-with-an-analogy.
Near-black base, signal-orange as the single loud accent, editorial left-aligned
layout with generous margins and a hairline floor rule. Built for **`canvasWidth:
1920`** so a px type scale maps 1:1 (display 132 / title 76 / sub 40 / body 32 /
small 25 / kicker 24; pad x120 · top96 · bottom96; floor 24px). Standalone theme —
never combine with other deck classes. Reference deck: `pr-approval-tool.md`.

### Frontmatter template

```yaml
---
theme: default
title: <Deck Title>
class: signal-deck        # add `center` token for hero/centered slides: `class: signal-deck center`
canvasWidth: 1920         # REQUIRED — the px type scale assumes a 1920-wide canvas
layout: center            # only on the title slide; content slides omit it (top-aligned)
transition: fade
mdc: true
fonts:
  sans: Archivo           # body
  serif: Space Grotesk    # display — h1/.sig-display pick it up via CSS
  mono: JetBrains Mono     # labels, tokens, tables
  weights: '400,500,600,700'
---
```

> **Per-slide pattern:** content slides use `class: signal-deck` (left-aligned,
> shows the floor rule). Hero/section/summary slides use `class: signal-deck center`
> (centers text, hides the floor rule). The `center` token is a second class, not
> the `layout: center` layout.

### Palette

| Token | Hex | Role |
|---|---|---|
| Base | `#0c0c0e` (+ faint orange/amber corner glow — automatic) | bg |
| Panel | `#161619` | cards |
| Deep | `#1f1f24` | inset rows, code, chips |
| Ink | `#f4f1ec` | warm-white body, h1 |
| **Signal orange** | `#ff5c38` | THE accent — kicker, badges, arrows, hot edges |
| Amber | `#ffc857` | secondary / "watch this" / behavior bullets |
| Mint | `#34d399` | success / "do" bullets |
| Soft red | `#f87171` | "don't" bullets only (added off-spec for negatives) |
| Dim | `#8a8a93` | labels, captions |

Helpers: `.sig-orange .sig-amber .sig-good .sig-bad .sig-dim .sig-mono`

### Typography behaviors

- `h1` — Space Grotesk 76px/700, tight tracking, warm white; `h2` — 40px/600
- body `p`/`li` — Archivo 32px; `b` brightens to ink; `em` → amber (not italic)
- inline `code` — amber on deep-panel chip, JetBrains Mono
- `.sig-display` (132px), `.sig-sub` (40px dim), `.sig-small` (25px),
  `.sig-kicker` (24px mono, uppercase, orange — the eyebrow above every h1)

### Objects

| Class | Object | Variants |
|---|---|---|
| `.sig-card` | panel | `.deep` darker · `.hot` orange edge+glow · `.warm` amber · `.good` mint · `.bad` red; inner `.hd` = Space Grotesk card header (icon + text) |
| `.sig-chip` | mono pill | `.hot` / `.warm` / `.good` |
| `.sig-badge` | square numbered step (orange) | `.ghost` = outline |
| `.sig-stat` | huge Space Grotesk number (color via helper class) | |
| `.sig-actor` > `.e` + `.l` | Phosphor icon tile + label (`.l b` = name) | `.warm` / `.good` / `.dim` |
| `.sig-flow` + `.sig-arrow` | flow row + orange arrow with head | |
| `.sig-list` (+`.tight`) | checklist; icon bullets colored via `.i-ok` (mint) / `.i-no` (red) / `.i-be` (amber) / `.i-do` (orange) | |
| `.sig-table` (`th`, `td`, `.band`, `.who`) | mono-header table — value-band routing, settings | |
| `.sig-toggle` (+`.on`) > `.track` > `.knob`, `.lbl` | the **Auto ↔ HITL** switch mock | |
| `.sig-set-row` > `.k` (`small`) | settings panel row (label left, control right) | |

### Motion (pair with `v-click`)

| Class | Motion |
|---|---|
| `.sig-rise` | fade + lift in |
| `.sig-pop` | scale-pop (badges, stats) |

### Copy-paste snippets

**Section/hero slide (centered):**
```html
---
class: signal-deck center
---

<div class="sig-kicker">Section label</div>
<div class="sig-display mt-4">Big punchy line,<br><span class="sig-orange">accent word.</span></div>
<div class="sig-sub mt-8">One supporting sentence.</div>
```

**Do / Don't checklist pair (the workhorse content slide):**
```html
<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card good">
    <div class="hd"><ph-check-circle-fill class="sig-good" /> Do</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> verify this before approving</li>
    </ul>
  </div>
  <div class="sig-card bad">
    <div class="hd"><ph-x-circle-fill class="sig-bad" /> Don't</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> the anti-pattern</li>
    </ul>
  </div>
</div>
```

**Auto vs HITL toggle:**
```html
<div class="sig-toggle"><span class="lbl">AUTO</span></div>
<div class="sig-toggle on"><div class="track"><div class="knob"></div></div><span class="lbl">HITL</span></div>
```

> **Note:** this deck is a standalone product/process deck — it does **not** follow
> the "one analogy + narration JSON" explainer conventions below. No narration file,
> no POE/decoder-ring retention beats. It's a reference/spec deck.

---

## 7. ELEMENT LIBRARY (`.el-*`) — theme-agnostic reusable components

A shared set of components that work on **every theme** without modification.
Each `.el-*` class references `--el-*` CSS custom properties that each theme
maps on its root scope. Drop an `.el-*` class on any themed slide and it
picks up the right colors automatically.

Source: `styles/elements.css` (imported last in `style.css`).

### How it works

1. `elements.css` defines all `.el-*` components using `var(--el-*)` colors.
2. Each theme sets `--el-*` variables on its root scope (e.g.
   `.slidev-layout.signal-deck { --el-accent: #ff5c38; }`).
3. The component inherits the active theme's palette — no extra classes needed.

### The `--el-*` variable contract

Every theme MUST define these variables on its root scope:

| Variable | Purpose |
|---|---|
| `--el-bg` | Base slide background |
| `--el-panel` | Card / panel surface |
| `--el-raised` | Inset / raised surface (code blocks, chips) |
| `--el-ink` | Primary text color |
| `--el-ink-2` | Secondary / muted text |
| `--el-ink-3` | Very muted / tertiary text |
| `--el-accent` | Primary accent color |
| `--el-accent-2` | Secondary accent (amber, violet, pink, etc.) |
| `--el-good` | Success / "do" color |
| `--el-bad` | Error / "don't" color |
| `--el-dim` | Dimmed / neutral color |
| `--el-line` | Subtle border color |
| `--el-line-2` | Stronger border color |
| `--el-radius` | Default border-radius |

### Component catalogue

| Category | Classes | Description |
|---|---|---|
| **Typography** | `.el-kicker` (`.amber`), `.el-display`, `.el-title`, `.el-subtitle`, `.el-body`, `.el-small`, `.el-hl`, `.el-hl-accent`, `.el-hl-amber` | Type scale + inline highlights |
| **Tokens** | `.el-token` (`.id` child) | Word-piece chip with vocab ID |
| **Bars** | `.el-bars`, `.el-bar-row`, `.el-bar-word`, `.el-bar-track`, `.el-bar-fill` (`.dim`), `.el-bar-pct` | Probability / value bars |
| **Panels** | `.el-panel`, `.el-card` (`.deep .hot .warm .good .bad`), `.hd` child | Surfaces and cards |
| **Cues** | `.el-cue` (`.accent`), `.el-challenge` | Pause-and-think + comment challenge |
| **Quiz** | `.el-quiz-opt` (`.correct .wrong .locked`), `.key` child | Click-to-reveal quiz |
| **Play** | `.el-play-chip`, `.el-rail`, `.el-tick` (`.done .now`) | Video timer + progress rail |
| **Divider** | `.el-divider`, `.part`, `.idx`, `.d-title`, `.d-rule` | Section / chapter break |
| **Flow** | `.el-flow`, `.el-node` (`.n-step .n-title .n-desc`), `.el-flow-arrow` | Process flow / nodes |
| **Compare** | `.el-compare`, `.el-compare-card` (`.no .yes`), `.badge`, `.mk` | Myth vs reality cards |
| **Stats** | `.el-stat-strip`, `.el-stat-cell` (`.fig .cap`), `.el-stat` | Stat strip + hero number |
| **Meter** | `.el-meter`, `.m-head` (`.v`), `.el-meter-track`, `.el-meter-fill` | Labeled progress bar |
| **Quote** | `.el-quote` (`.mark`), `.el-quote-by` | Pull quote + attribution |
| **Callout** | `.el-callout`, `.c-ico`, `.c-body` | Tip / note callout |
| **Media** | `.el-media`, `.m-ico`, `.m-label` | Image placeholder slot |
| **Lower third** | `.el-lower-third`, `.lt-bar`, `.lt-body`, `.lt-name`, `.lt-role` | YouTube name plate |
| **Pills** | `.el-pill` (`.accent .amber`), `.el-term` (`.t-word .t-def`) | Tag pills + glossary cards |
| **Bar chart** | `.el-chart`, `.col-item`, `.col-bar` (`.amber`), `.val`, `.el-chart-x` | Pure CSS column chart |
| **Area chart** | `.el-area`, `.fill`, `.dot` | Pure CSS area chart |
| **Donut** | `.el-donut`, `.d-center` (`.big .lbl`), `.el-ring`, `.r-center` | Pure CSS donut / gauge |
| **Legend** | `.el-legend` (`.row-legend`), `.lg`, `.sw`, `.el-stack`, `.seg` | Legend + stacked bar |
| **Arch stack** | `.el-arch-stack`, `.el-arch-layer` (`.accent`), `.a-name`, `.a-tag`, `.el-arch-up` | Model layer stack |
| **Arch block** | `.el-arch-block`, `.el-arch-sub` (`.soft`) | Transformer block |
| **Arch pipeline** | `.el-arch-flow`, `.el-arch-box` (`.accent`), `.ab-t`, `.ab-s`, `.el-arch-link` | Inference pipeline |
| **Timeline** | `.el-timeline`, `.el-tl-item`, `.el-tl-dot` (`.now`), `.el-tl-year`, `.el-tl-label` | Pure CSS timeline |
| **Chip** | `.el-chip` (`.hot .warm .good`) | Inline pill chip |
| **Badge** | `.el-badge` (`.ghost`) | Numbered step badge |
| **Swatch** | `.el-swatch`, `.chip`, `.nm`, `.hex` | Color palette display |
| **Catalog** | `.el-cat`, `.el-lib-title`, `.el-spec-label`, `.el-spec-item`, `.el-grid-2/3/4` | Reference-deck scaffolding |
| **Layout** | `.el-frame`, `.el-row`, `.el-col`, `.el-grow`, `.el-between`, `.el-center`, `.el-wrap` | Flex layout helpers |
| **Animation** | `.el-rise`, `.el-rise2`, `.el-pop` | Entrance animations |

### Using alongside theme-specific classes

Theme-specific classes (`.sig-*`, `.paper-*`, `.chalk-*`, etc.) continue to
work as before. The `.el-*` library is **additive** — use it when you need
a component that the theme doesn't natively provide (charts, timelines,
donuts, etc.), or when you want a component that works identically across
themes.

### Adding a new theme

Add the `--el-*` variable block to your new theme's root scope. Example:

```css
.slidev-layout.my-deck {
  --el-bg:      #1a1a2e;
  --el-panel:   #22223b;
  --el-raised:  #2a2a45;
  --el-ink:     #e0e0e0;
  --el-ink-2:   #a0a0a0;
  --el-ink-3:   #707070;
  --el-accent:  #e94560;
  --el-accent-2:#0f3460;
  --el-good:    #4ecca3;
  --el-bad:     #e94560;
  --el-dim:     #8a8a8a;
  --el-line:    rgba(224,224,224,.10);
  --el-line-2:  rgba(224,224,224,.18);
  --el-radius:  14px;
  /* ... rest of theme ... */
}
```

---

## 8. SERIES CONVENTIONS (apply to every deck)

- **One analogy per video** — every concept maps into that one world.
- Slides carry **objects + one-line labels**; the **narration JSON does the explaining**.
- **Frontmatter pattern** per slide: `class: paper-deck` (or theme) + `layout: center`.
- **Frame math:** exported frames = slides + v-clicks. The narration JSON
  (`<slug>-narration.json`) has one 0-based entry per frame. Validate with node
  before calling a deck done.
- **Retention beats:** hook before title (~45s) → cast → concept slides →
  decoder ring ("pause & screenshot") → bonus AFTER the ring (pushes past 8 min)
  → outro comment question + next-video tease. 2–3 mid-video POE pause
  questions, agenda lock/unlock when there's a numbered list.
- **No mermaid** — all diagrams are styled divs. Break the grid 2–3× per deck.
- **Paper theme: Phosphor icons only, never emoji.** Terminal/chalk themes
  predate this rule and use emoji actors.
- **Backups:** `backups/<Title>_v<N>_<date>.md` + `-narration` + `-style` (all three).
- **Preview:** set `SLIDEV_ENTRY=./<slug>.md` in `docker-compose.yml` →
  `docker compose up -d` → http://localhost:3030 (starter folder hot-reloads).
- **Export:** `slidev export ./<slug>.md --with-clicks` (one PNG per frame,
  matches narration indices).

Full playbook (episode order, per-video process, branding):
`demo/starter/EXPLAINED-WITH-A-series-plan.md`
Paper visual spec (the design rationale): `theme/presentation_design_spec.md`
