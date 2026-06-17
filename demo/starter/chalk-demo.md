---
theme: default
title: Chalkboard Theme — Design Preview
info: |
  ## Chalkboard theme preview
  Full-black board, hand-drawn chalk shapes in light green & pink.
  Sample content from the upcoming HTTPS episode to judge the look.
class: chalk-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Gloria Hallelujah'
  mono: 'Fira Code'
---

<div class="text-center">
  <h1 class="text-4xl">How <span class="chalk-pink">HTTPS</span> actually works</h1>
  <div class="chalk-dim mt-3">explained with a <span class="chalk-u">sealed envelope</span> ✉️</div>
  <div class="mt-10 chalk-flow">
    <div class="chalk-actor"><div class="e">📮</div><div class="l">postcard · <b>HTTP</b></div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor pink"><div class="e">✉️</div><div class="l">sealed envelope · <b>HTTPS</b></div></div>
  </div>
</div>

<!--
DESIGN PREVIEW — title slide: Gloria Hallelujah heading with chalk glow, pink underline accent,
two chalk-circle actors with a hand-drawn dashed arrow.
-->

---
class: chalk-deck
layout: center
---

# The cast ✉️

<div class="chalk-flow mt-10 gap-8">
  <div class="chalk-actor"><div class="e">🙋</div><div class="l"><b>you</b> · the sender</div></div>
  <div v-click class="chalk-actor pink"><div class="e">📬</div><div class="l"><b>the mail</b> · the network</div></div>
  <div v-click class="chalk-actor"><div class="e">🏦</div><div class="l"><b>the bank</b> · the website</div></div>
</div>

<div v-click class="mt-10 text-center chalk-dim">
the mailman <span class="chalk-o">reads every postcard</span> — that's plain HTTP
</div>

<!--
DESIGN PREVIEW — cast slide: alternating green/pink actor circles, the "teacher's circle"
emphasis (.chalk-o) on the scary phrase.
-->

---
class: chalk-deck
layout: center
---

# Two keys, one lock 🔑

<div class="chalk-flow mt-8">
  <div class="chalk-box" style="max-width: 270px">
    <div class="chalk-green">🔓 public key</div>
    <div class="chalk-dim text-sm mt-1">handed out to anyone —<br/>it can only <b>lock</b> the box</div>
  </div>
  <div v-click class="chalk-box pink" style="max-width: 270px">
    <div class="chalk-pink">🔐 private key</div>
    <div class="chalk-dim text-sm mt-1">never leaves the bank —<br/>the only thing that <b>unlocks</b> it</div>
  </div>
</div>

<div v-click class="mt-8 text-center">
  <span class="chalk-chip">lock with one 🔓</span>
  <span class="chalk-dim mx-2">→</span>
  <span class="chalk-chip">only the other opens it 🔐</span>
</div>

<!--
DESIGN PREVIEW — concept slide: wobbly hand-drawn boxes in both chalk colors, dashed chips.
-->

---
class: chalk-deck
layout: center
---

# What the mailman sees

<div class="mt-8 max-w-xl mx-auto">
  <div class="chalk-item green text-lg">postcard (HTTP) → <b>"transfer $500 to account 4471"</b> 😱</div>
  <div v-click class="chalk-item text-lg mt-3">envelope (HTTPS) → <span class="chalk-dim">"x9#kQ2…&lt;unreadable&gt;…vR7!"</span> ✅</div>
</div>

<div v-click class="chalk-box pink mt-10 max-w-xl mx-auto text-center">
same mailman · same route · <span class="chalk-pink">he just can't read it anymore</span>
</div>

<!--
DESIGN PREVIEW — comparison slide: chalk-dash list items, payoff in a pink wobbly box.
-->

---
class: chalk-deck
layout: center
---

# The decoder ring

<div class="chalk-box mt-6 max-w-2xl mx-auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2">
    <div>📮 <span class="chalk-green">postcard</span> <span class="chalk-dim">= HTTP</span></div>
    <div>✉️ <span class="chalk-pink">sealed envelope</span> <span class="chalk-dim">= HTTPS</span></div>
    <div>🔓 <span class="chalk-green">lock anyone can click</span> <span class="chalk-dim">= public key</span></div>
    <div>🔐 <span class="chalk-pink">the only opener</span> <span class="chalk-dim">= private key</span></div>
    <div>🪪 <span class="chalk-green">ID check at the door</span> <span class="chalk-dim">= certificate</span></div>
    <div>🥸 <span class="chalk-pink">forged ID</span> <span class="chalk-dim">= man-in-the-middle</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center chalk-dim">
📸 pause & screenshot — <span class="chalk-u green">the whole video on one board</span>
</div>

<!--
DESIGN PREVIEW — cheat sheet: one big chalk box, two-column decoder ring, sketchy underline CTA.
-->

---
class: chalk-deck
layout: center
---

<div class="text-center">
  <h1>That's the board ✏️</h1>
  <div class="chalk-dim mt-2">if you like this look, the HTTPS video gets built in it</div>
  <div class="mt-8 chalk-flow">
    <span v-click class="chalk-chip chalk-pop">wobbly boxes ✓</span>
    <span v-click class="chalk-chip chalk-pop">chalk circles ✓</span>
    <span v-click class="chalk-chip chalk-pop">dashed arrows ✓</span>
    <span v-click class="chalk-chip chalk-pop">teacher's circle ✓</span>
  </div>
</div>

<!--
DESIGN PREVIEW — closing: chalk-pop entrance animation on the chips (the "being written" effect).
-->
