---
theme: default
title: The Vintage Slate — Theme Sampler
info: |
  ## The Vintage Slate — Theme Sampler
  Design sampler for the `.slate-deck` theme: vintage schoolhouse
  chalkboard (deep slate-green board, wooden frame, warm chalk in
  white/yellow/rose) + kraft note cards taped or pinned to the board
  with pen-ink handwriting. "A professor at the board, an engineer's
  napkin pinned next to the math." Reference deck — steal these pieces.
class: slate-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Caveat'
---

<div class="text-center">
  <h1 style="font-size: 3.4rem">The <span class="sl-rose">Vintage</span> Slate</h1>
  <div class="sl-dim mt-1">a chalkboard with a wooden frame — and notes taped to it</div>

  <div v-click class="mt-8 flex justify-center gap-8">
    <div class="note-card note-stick" style="max-width: 240px">
      <div class="hd">THEME SAMPLER</div>
      every object on the board,<br>ready to <span class="pen">steal</span>
    </div>
  </div>

  <div v-click class="mt-8">
    <span class="sl-chip">class: slate-deck</span>
    <span class="sl-chip">fonts: Caveat + Patrick Hand</span>
  </div>
</div>

<!--
Sampler: title pattern. Big Caveat h1 (chalk yellow, auto-tilted), one accent word
in rose, a taped note card sticking on with .note-stick, dashed chips for metadata.
The wooden frame and chalk dust are automatic on every slide.
-->

---
class: slate-deck
layout: center
---

# Chalk comes in three colors

<div class="mt-6 text-center" style="font-size: 1.25rem">
  body chalk is <span class="sl-white">warm white</span> ·
  headings are <span class="sl-yellow">vintage yellow</span> ·
  the second voice is <span class="sl-rose">dusty rose</span> ·
  asides go <span class="sl-dim">dim slate</span>
</div>

<div v-click class="mt-7 text-center" style="font-size: 1.2rem">
emphasis is <b>bright chalk with glow</b> — never bold weight, the glow does the work
</div>

<div v-click class="mt-7 text-center" style="font-size: 1.2rem">
underline with a <span class="sl-u">sketchy rose stroke</span> or <span class="sl-u yellow">a yellow one</span> —
and circle the <span class="sl-o">key word</span> like a teacher would
</div>

<!--
Sampler: text styles. .sl-white/.sl-yellow/.sl-rose/.sl-dim colors; <b> = white
chalk glow (weight stays 400); .sl-u sketchy underline (+ .yellow); .sl-o teacher's
circle (+ .rose).
-->

---
class: slate-deck
layout: center
---

# Boxes &amp; lists — drawn by hand

<div class="flex justify-center gap-8 mt-7">
  <div class="sl-box" style="max-width: 280px">
    <div class="sl-yellow" style="font-size: 1.15rem">the yellow box</div>
    <div class="sl-item mt-2">wobbly borders</div>
    <div class="sl-item">asymmetric radii</div>
    <div class="sl-item">faint inner glow</div>
  </div>
  <div v-click class="sl-box rose" style="max-width: 280px">
    <div class="sl-rose" style="font-size: 1.15rem">the rose box</div>
    <div class="sl-item rose mt-2">second voice</div>
    <div class="sl-item rose">contrast &amp; contrast only</div>
  </div>
</div>

<div v-click class="mt-7 text-center sl-dim">
two boxes max per slide — a chalkboard is not a dashboard
</div>

<!--
Sampler: .sl-box (+ .rose) wobbly rectangles; .sl-item (+ .rose) chalk-dash bullets.
-->

---
class: slate-deck
layout: center
---

# Actors &amp; flow

<div class="sl-flow mt-9">
  <div class="sl-actor"><div class="e"><ph-student /></div><div class="l"><b>the student</b> · asks</div></div>
  <div v-click class="sl-arrow"></div>
  <div v-click class="sl-actor rose"><div class="e"><ph-chalkboard-teacher /></div><div class="l"><b>the professor</b> · sketches</div></div>
  <div v-click class="sl-arrow rose"></div>
  <div v-click class="sl-actor"><div class="e"><ph-lightbulb /></div><div class="l"><b>the idea</b> · lands</div></div>
</div>

<div v-click class="mt-9 text-center">
chalk circles for <b>who</b> · dashed chalk arrows for <b>what happens between them</b>
</div>

<!--
Sampler: .sl-flow row, .sl-actor (+ .rose) wobbly-circle actors with Phosphor icons,
.sl-arrow (+ .rose) hand-drawn dashed arrows. Reveal actors one v-click at a time.
-->

---
class: slate-deck
layout: center
---

# The signature: notes on the board

<div class="flex justify-center items-start gap-10 mt-7">
  <div class="note-card" style="max-width: 250px">
    <div class="hd">TAPED NOTE</div>
    pen ink on ruled cardstock —<br>
    the <span class="pen">red pen</span> marks what matters<br>
    <span class="pencil">(graphite for asides)</span>
  </div>
  <div v-click class="note-card pin" style="max-width: 250px">
    <div class="hd">PINNED NOTE</div>
    same card, <span class="pen-u">pushpin</span> instead of tape —<br>
    use it for the thing that <span class="pen">stays up</span>
  </div>
</div>

<div v-click class="mt-8 text-center sl-dim">
chalk = the professor's voice · the note card = the engineer's napkin
</div>

<!--
Sampler: .note-card (masking tape via ::before) and .note-card.pin (red pushpin).
Inside: .hd ruled header, .pen red-pen accent, .pencil graphite aside, .pen-u wobbly
pen underline. Cards auto-tilt (even children tilt the other way).
-->

---
class: slate-deck
layout: center
---

# A real lesson, composed

<div class="text-center" style="font-size: 1.2rem">
the cache is just <span class="sl-o">a kitchen counter</span>
</div>

<div class="sl-flow mt-6">
  <div class="sl-actor"><div class="e"><ph-package /></div><div class="l"><b>pantry</b> · the database</div></div>
  <div v-click class="sl-arrow"></div>
  <div v-click class="sl-actor rose"><div class="e"><ph-coffee /></div><div class="l"><b>counter</b> · the cache</div></div>
  <div v-click class="sl-arrow rose"></div>
  <div v-click class="sl-actor"><div class="e"><ph-hand-palm /></div><div class="l"><b>your hand</b> · the request</div></div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="note-card pin note-stick" style="max-width: 300px">
    <div class="hd">FIELD NOTE</div>
    counter hit = <span class="pen">fast</span> · pantry trip = slow<br>
    stale milk on the counter = <span class="pen-u">invalidation</span>
  </div>
</div>

<!--
Sampler: how a full teaching slide composes — chalk circle on the analogy word,
actor flow for the cast, then a pinned FIELD NOTE card slapping on (.note-stick)
to hold the technical takeaway. Board teaches, napkin records.
-->

---
class: slate-deck
layout: center
---

# Motion — two moves only

<div class="flex justify-center gap-10 mt-8">
  <div v-click class="sl-box sl-pop" style="max-width: 260px">
    <div class="sl-yellow" style="font-size: 1.1rem">.sl-pop</div>
    chalk being written: blur in,<br>tiny rotate, settle
  </div>
  <div v-click class="note-card note-stick" style="max-width: 260px">
    <div class="hd">.note-stick</div>
    the card drops &amp; sticks —<br>tape it on a <span class="pen">v-click</span>
  </div>
</div>

<div v-click class="mt-8 text-center sl-dim">
one chalk write + one card stick per slide — vintage boards don't animate
</div>

<!--
Sampler: .sl-pop (chalk-write entrance) and .note-stick (card slap-on), both
designed to pair with v-click. Restraint rule in the dim line.
-->

---
class: slate-deck
layout: center
---

<div class="text-center">
  <h1>Steal this board</h1>
</div>

<div class="flex justify-center gap-8 mt-5">
  <div class="note-card" style="max-width: 270px; font-size: .92rem">
    <div class="hd">CHALK (board)</div>
    .sl-white · .sl-yellow · .sl-rose · .sl-dim<br>
    .sl-u / .sl-o · .sl-box (.rose)<br>
    .sl-actor · .sl-flow · .sl-arrow<br>
    .sl-item · .sl-chip · .sl-pop
  </div>
  <div class="note-card pin" style="max-width: 270px; font-size: .92rem">
    <div class="hd">PEN (cards)</div>
    .note-card (tape) · .note-card.pin<br>
    .hd · .pen · .pencil · .pen-u<br>
    .note-stick<br>
    <span class="pencil">frame &amp; dust: automatic</span>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="sl-chip">demo/starter/theme/THEME-REFERENCE.md</span>
  <span class="sl-chip">style.css → .slate-deck</span>
</div>

<!--
Sampler: the cheat sheet — every class on two note cards (chalk vs pen worlds),
plus where the docs live. This is the slide to screenshot.
-->
