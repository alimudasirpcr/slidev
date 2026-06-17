---
theme: default
title: Neon Glass — Theme Sampler
info: |
  ## Neon Glass — Theme Sampler
  Design sampler for the `.glass-deck` theme: neomorphic dark-UI
  glassmorphism — deep-space background with neon glow blobs and a faint
  blueprint grid, frosted translucent panels, neon circuit lines with
  travelling pulses, gradient display text, premium IDE window mock.
  Feels native to developers: looks like the IDE they live in.
  Reference deck — steal these pieces.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
---

<div class="text-center">
  <h1 style="font-size: 3rem">Neon <span class="gradient-text">Glass</span></h1>
  <div class="glass-dim mt-1">frosted layers · neon circuits · gradient type — the IDE made cinematic</div>

  <div v-click class="mt-8 flex justify-center">
    <div class="glass-card cyan glass-rise" style="max-width: 360px">
      <div class="neon-cyan font-bold">THEME SAMPLER</div>
      <div class="glass-dim text-sm mt-1">every object on the board, ready to steal</div>
    </div>
  </div>

  <div v-click class="mt-7">
    <span class="glass-chip">class: glass-deck</span>
    <span class="glass-chip cyan">fonts: Inter + JetBrains Mono</span>
  </div>
</div>

<!--
Sampler: title pattern. H1 with ONE .gradient-text word, a frosted .glass-card.cyan
rising in (.glass-rise), .glass-chip pills for metadata. Glow blobs + blueprint grid
are automatic on every slide.
-->

---
class: glass-deck
layout: center
---

# Three neons and a gradient

<div class="mt-7 text-center" style="font-size: 1.15rem">
primary signal is <span class="neon-cyan">cyan</span> ·
secondary is <span class="neon-violet">violet</span> ·
the alert voice is <span class="neon-pink">pink</span> ·
success is <span class="neon-lime">lime</span> ·
asides go <span class="glass-dim">dim slate</span>
</div>

<div v-click class="mt-7 text-center" style="font-size: 1.15rem">
inline <code>code tokens</code> get a cyan glass chip — and <b>bold</b> just goes bright white
</div>

<div v-click class="mt-8 text-center">
  <span class="glass-stat">2,400×</span>
  <div class="glass-dim mt-1">the hero stat — gradient fill + soft neon drop-shadow</div>
</div>

<!--
Sampler: .neon-cyan/.neon-violet/.neon-pink/.neon-lime glowing text, .glass-dim,
auto-styled inline code, and .glass-stat for the huge gradient number moment.
-->

---
class: glass-deck
layout: center
---

# Frosted layers

<div class="flex justify-center gap-6 mt-8">
  <div class="glass-card" style="max-width: 230px">
    <div class="font-bold">plain glass</div>
    <div class="glass-dim text-sm mt-1">neutral panel — backdrop blur + frosted shadow</div>
  </div>
  <div v-click class="glass-card cyan" style="max-width: 230px">
    <div class="neon-cyan font-bold">cyan edge</div>
    <div class="glass-dim text-sm mt-1">the active layer — one per slide</div>
  </div>
  <div v-click class="glass-card violet" style="max-width: 230px">
    <div class="neon-violet font-bold">violet edge</div>
    <div class="glass-dim text-sm mt-1">the secondary layer</div>
  </div>
</div>

<div v-click class="mt-8 text-center glass-dim">
glass stacks read as <b>depth</b> — neutral behind, ONE neon edge in front
</div>

<!--
Sampler: .glass-card + .cyan/.violet/.pink neon-edge variants. Rule: one glowing
edge per slide marks the active layer.
-->

---
class: glass-deck
layout: center
---

# The IDE window

<div class="glass-win mx-auto mt-6" style="max-width: 560px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">server.ts — premium mock</span></div>
  <div class="body">
    <div><span class="t-c">// tokens: t-k t-f t-s t-n t-c</span></div>
    <div><span class="t-k">const</span> app = <span class="t-f">serve</span>({ port: <span class="t-n">3000</span> })</div>
    <div v-click><span class="t-k">app</span>.<span class="t-f">get</span>(<span class="t-s">"/api/users"</span>, () => db.<span class="t-f">query</span>(<span class="t-s">"…"</span>))</div>
    <div v-click><span class="t-c">// ship it</span> <span class="neon-pulse neon-cyan">▌</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center glass-dim">
ligatures are off · reveal code line-by-line with <b>v-click</b> · cursor pulses with <code>.neon-pulse</code>
</div>

<!--
Sampler: .glass-win (bar with dots + ti title, body) and the five syntax tokens
t-k (keyword/violet) t-f (function/cyan) t-s (string/lime) t-n (number/pink)
t-c (comment/dim). Pair line reveals with v-click.
-->

---
class: glass-deck
layout: center
---

# Circuits — data you can see moving

<div class="glass-flow mt-9">
  <div class="glass-actor"><div class="e"><ph-globe /></div><div class="l"><b>browser</b> · the client</div></div>
  <div v-click class="neon-line"><span class="pulse"></span></div>
  <div v-click class="glass-actor violet"><div class="e"><ph-cpu /></div><div class="l"><b>server</b> · the API</div></div>
  <div v-click class="neon-line violet"><span class="pulse"></span></div>
  <div v-click class="glass-actor pink"><div class="e"><ph-database /></div><div class="l"><b>database</b> · the truth</div></div>
</div>

<div v-click class="mt-9 text-center">
frosted actors for <b>who</b> · neon lines with a <b>travelling pulse</b> for what flows between them
</div>

<!--
Sampler: .glass-flow row, .glass-actor (+ .violet/.pink) frosted icon squares,
.neon-line (+ .violet/.pink) with inner <span class="pulse"> = the moving packet.
The pulse animates forever — the slide feels alive while you narrate.
-->

---
class: glass-deck
layout: center
---

# A real lesson, composed

<div class="text-center" style="font-size: 1.1rem">
what happens when you hit <span class="neon-cyan">enter</span> on a URL?
</div>

<div class="glass-flow mt-6">
  <div class="glass-actor"><div class="e"><ph-globe /></div><div class="l"><b>you</b></div></div>
  <div v-click class="neon-line"><span class="pulse"></span></div>
  <div v-click class="glass-actor violet"><div class="e"><ph-lightning /></div><div class="l"><b>edge</b> · CDN</div></div>
  <div v-click class="neon-line violet"><span class="pulse"></span></div>
  <div v-click class="glass-actor pink"><div class="e"><ph-stack /></div><div class="l"><b>origin</b> · app</div></div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="glass-card cyan glass-rise" style="max-width: 420px">
    <div class="flex items-center gap-3">
      <span class="glass-badge">1</span>
      <div class="text-sm text-left"><b>cache hit at the edge</b> — <span class="glass-dim">the origin never wakes up · that's the whole trick</span></div>
    </div>
  </div>
</div>

<!--
Sampler: how a teaching slide composes — question in neon, circuit flow for the
cast, then the takeaway in a .glass-card.cyan with a .glass-badge number, rising
in last. Same hook → flow → takeaway rhythm as the other themes.
-->

---
class: glass-deck
layout: center
---

# Motion — two moves only

<div class="flex justify-center gap-8 mt-8">
  <div v-click class="glass-card violet glass-rise" style="max-width: 260px">
    <div class="neon-violet font-bold">.glass-rise</div>
    <div class="glass-dim text-sm mt-1">rises out of frost: fade + lift + blur-to-sharp</div>
  </div>
  <div v-click class="glass-card cyan" style="max-width: 260px">
    <div class="neon-cyan font-bold neon-pulse">.neon-pulse</div>
    <div class="glass-dim text-sm mt-1">infinite breathing glow — for THE element on the slide</div>
  </div>
</div>

<div v-click class="mt-8 text-center glass-dim">
plus the travelling <b>pulse</b> on every circuit line — already moving, no class needed
</div>

<!--
Sampler: .glass-rise entrance (pair with v-click) and .neon-pulse breathing glow.
The neon-line pulse runs automatically. Keep total motion ≤ 3 moving things per slide.
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1>Steal this <span class="gradient-text">glass</span></h1>
</div>

<div class="flex justify-center gap-6 mt-6">
  <div class="glass-card text-left" style="max-width: 280px; font-size: .82rem">
    <div class="neon-cyan font-bold glass-mono">SURFACES + TEXT</div>
    <div class="glass-dim mt-1 glass-mono" style="line-height: 1.9">
      .glass-card (.cyan .violet .pink)<br>
      .glass-chip (.cyan .violet .pink)<br>
      .neon-cyan/violet/pink/lime · .glass-dim<br>
      .gradient-text · .glass-stat · .glass-badge
    </div>
  </div>
  <div class="glass-card text-left" style="max-width: 280px; font-size: .82rem">
    <div class="neon-violet font-bold glass-mono">DIAGRAMS + MOTION</div>
    <div class="glass-dim mt-1 glass-mono" style="line-height: 1.9">
      .glass-actor (.violet .pink)<br>
      .glass-flow · .neon-line + .pulse<br>
      .glass-win · t-k t-f t-s t-n t-c<br>
      .glass-rise · .neon-pulse
    </div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="glass-chip">demo/starter/theme/THEME-REFERENCE.md</span>
  <span class="glass-chip cyan">style.css → .glass-deck</span>
</div>

<!--
Sampler: the cheat sheet — every class on two glass cards, plus where the docs live.
Screenshot this slide.
-->
