---
theme: default
title: How AI Learns — Explained With a Blame Game
info: |
  ## How AI Learns — Explained With a Blame Game
  Paper-theme episode of "Explained With a ___" (Season 2, E3): the forward
  guess, loss, backpropagation as blame passed backwards, tiny trust nudges,
  learning rate, and training as millions of rounds. Standalone hook (committee
  recapped in the cast). Cliffhanger → E4 embeddings (the supermarket).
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

<div class="paper-pipe gap-4">
  <div class="paper-actor"><div class="e"><ph-cat /></div><div class="l">a photo of a <b>cat</b></div></div>
  <div v-click class="paper-pipe gap-4">
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-users-three /></div><div class="l">a <b>brand-new</b> AI</div></div>
  </div>
  <div v-click class="paper-pipe gap-4">
    <div class="paper-arrow"></div>
    <div class="paper-chip hot">"toaster" · 92% confident</div>
  </div>
</div>

<div v-click class="mt-7 text-center">
every AI on earth started <b>this dumb</b> — and nobody programs the fix
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-4xl">How AI <span class="paper-orange">learns</span></h1>
  <div class="paper-dim mt-1">explained with a <b>blame game</b> <ph-target class="pi paper-orange" /> — one analogy, no calculus</div>
</div>

<!--
Narration (HOOK — ~40s, standalone): Here's a photo of a cat. Hand it to a brand-new
AI — fresh, untrained, random. Its answer: toaster. Ninety-two percent confident.
Every AI on earth started exactly this dumb. And nobody — nobody — programs the fix
in. It has to learn. From being wrong. How? A blame game. Possibly the most productive
blame game ever invented.
-->

---
class: paper-deck
layout: center
---

# The players <ph-target class="pi paper-orange" />

<div class="paper-pipe mt-9 gap-6">
  <div class="paper-actor"><div class="e"><ph-users-three /></div><div class="l"><b>the committee</b> · the network</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-faders /></div><div class="l"><b>trust dials</b> · the weights</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-check-circle /></div><div class="l"><b>the answer key</b> · training labels</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-megaphone /></div><div class="l"><b>the blame</b> · the error signal</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
the committee is never taught — <b>it's corrected</b>
</div>

<!--
Narration: The players. A committee — that's the network: members listening to members,
passing opinions forward. If you saw the committee video, welcome back; if not, that
one sentence is all you need. Trust dials — the weights: how much each member listens
to each voice. These dials are the ONLY thing that can ever change. The answer key —
training labels: millions of photos where someone already wrote down the right answer.
And the blame — the error signal. The star of this episode. One rule: the committee is
never taught. It's corrected.
-->

---
class: paper-deck
layout: center
---

# Round one: the guess

<div class="paper-pipe mt-7 gap-4">
  <div class="paper-actor"><div class="e"><ph-cat /></div><div class="l">photo goes in</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-actor"><div class="e"><ph-users-three /></div><div class="l">opinions flow <b>forward</b></div></div>
  <div class="paper-arrow"></div>
  <div class="paper-chip hot">"toaster"</div>
</div>

<div v-click class="paper-pipe mt-6 gap-2">
  <span class="paper-chip">ears guy · 0.2</span>
  <span class="paper-chip">whiskers gal · 0.1</span>
  <span class="paper-chip">shiny-metal guy · <b>0.9</b></span>
  <span class="paper-dim text-sm">← everyone contributed something</span>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip pale"><ph-check-circle class="pi" /> answer key says: <b>CAT</b> — the guess missed</span>
</div>

<div v-click class="mt-5 text-center">
a guess + an answer key = a <b>measurable miss</b> · that number is the <b>loss</b>
</div>

<!--
Narration: Round one: the guess. The photo goes in, opinions flow forward — ears guy
shouts a little, whiskers gal shrugs, shiny-metal guy yells TOASTER — and that's the
answer that comes out. Notice: every member contributed something, each with their own
confidence. Now open the answer key: CAT. The guess missed — and we can measure by
exactly how much. That measurable miss has a name: the loss. A guess plus an answer key
equals a number that says HOW wrong. Hold that number.
-->

---
class: paper-deck
layout: center
---

# Pass the blame backwards

<div class="paper-pipe mt-8 gap-4">
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l">early members</div></div>
  <div v-click="2" class="paper-arrow hot" style="transform: scaleX(-1)"></div>
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l">middle members</div></div>
  <div v-click="1" class="paper-arrow hot" style="transform: scaleX(-1)"></div>
  <div class="paper-actor hot"><div class="e"><ph-megaphone /></div><div class="l">"toaster" guy · <b>blamed first</b></div></div>
</div>

<div v-click="3" class="mt-7 text-center paper-dim">
"I trusted the wrong people" — and each of <b>them</b> says it again, one layer back
</div>

<div v-click="4" class="mt-5 text-center">
blame flowing <b>backwards</b> through the committee = <b>backpropagation</b>
</div>

<!--
Narration: Now the game. The final member made the bad call — but was it really his
fault? He looks at who he listened to: "I trusted the wrong people." He passes blame
backwards. And each of THEM looks at who they trusted — and passes it back again, layer
by layer. By the end, every single member knows exactly how much THEY contributed to
the miss. Not roughly — mathematically. Blame flowing backwards through the committee,
member by member: that's backpropagation. The most important algorithm you've never
heard of.
-->

---
class: paper-deck
layout: center
---

# Nudge — don't overhaul

<div class="mt-7 text-center">
  <span class="paper-chip paper-mono">trust in whiskers gal: 0.30 <span class="paper-orange font-bold">→</span> 0.32</span>
  <span class="paper-dim text-sm ml-2">she was helpful — trust her a bit more</span>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-chip paper-mono">trust in shiny-metal guy: 0.90 <span class="paper-orange font-bold">→</span> 0.85</span>
  <span class="paper-dim text-sm ml-2">he caused the toaster — a bit less</span>
</div>

<div v-click class="mt-7 text-center paper-dim">
why tiny? overreact to <b>one cat photo</b> and you wreck everything the committee already knew
</div>

<div v-click class="mt-5 text-center">
the size of the nudge = the <b>learning rate</b> — remember the name
</div>

<!--
Narration: So everyone's been blamed. Now what? Each member adjusts their trust —
slightly. Whiskers gal was actually helpful? Trust her a bit more: zero-point-three-oh
becomes zero-point-three-two. Shiny-metal guy caused the toaster? A bit less. And it's
always slight. Why tiny? Because if you overreact to ONE cat photo, you wreck
everything the committee already knew — one bad meeting shouldn't rewrite the whole org
chart. The size of that nudge is the learning rate. Remember the name — it's about to
matter.
-->

---
class: paper-deck
layout: center
---

# Now do it a million times

<div class="paper-pipe mt-7 gap-3">
  <span class="paper-chip">guess</span>
  <div class="paper-arrow"></div>
  <span class="paper-chip">miss</span>
  <div class="paper-arrow"></div>
  <span class="paper-chip hot">blame</span>
  <div class="paper-arrow"></div>
  <span class="paper-chip">nudge</span>
  <span class="paper-orange ml-1"><ph-arrows-clockwise class="pi" /></span>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-stat" style="font-size:2.8rem">1,000,000+</span>
  <div class="mt-1">rounds — photo after photo after photo</div>
</div>

<div v-click class="paper-pipe mt-5 gap-2">
  <span class="paper-chip">"toaster"</span>
  <div class="paper-arrow"></div>
  <span class="paper-chip">"furry thing"</span>
  <div class="paper-arrow"></div>
  <span class="paper-chip">"animal?"</span>
  <div class="paper-arrow hot"></div>
  <span class="paper-chip hot">"cat"</span>
</div>

<div v-click class="mt-6 text-center">
<b>training</b> is nothing but this loop — repeated until the guesses stop missing
</div>

<!--
Narration: And… that's the whole loop. Guess. Miss. Blame. Nudge. Now run it again —
new photo. And again. Millions of rounds — that's not a metaphor, it's literally
millions. Watch the answers drift: toaster… furry thing… some kind of animal… cat.
Nobody inserted the right answer anywhere. The blame carved it in. That's training:
nothing but this loop, repeated until the guesses stop missing.
-->

---
class: paper-deck
layout: center
---

# How hard should the nudge be? <ph-gauge class="pi paper-orange" />

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-fire /></span>
    <div class="text-left"><b>Too hard — panic</b> · <span class="paper-dim">every photo rewrites everything · overshoots, forgets, oscillates</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-hourglass /></span>
    <div class="text-left"><b>Too soft — glacial</b> · <span class="paper-dim">a million rounds and it's barely moved</span></div>
  </div>
  <div v-click class="paper-box active flex items-center gap-4">
    <span class="paper-badge"><ph-check /></span>
    <div class="text-left"><b>Just right — steady</b> · <span class="paper-dim">finding this setting is half of an AI engineer's job</span></div>
  </div>
</div>

<!--
Narration: About that nudge size — it's a real dial, and it's treacherous. Too hard,
and the committee panics: every photo rewrites everything, it overshoots, forgets,
oscillates. Chaos. Too soft, and learning is glacial — a million rounds and it's barely
moved. Just right: steady, stable improvement. And finding that setting? Honestly —
that's half of an AI engineer's job.
-->

---
class: paper-deck
layout: center
---

# So where is "cat" stored?

<div class="mt-6 text-center">
  <span class="paper-chip pale">after a million rounds… where does it keep the knowledge?</span>
</div>

<div v-click class="paper-pipe mt-6 gap-2">
  <span class="paper-chip">no rules file</span>
  <span class="paper-chip">no "cat definition"</span>
  <span class="paper-chip">nothing you could read</span>
</div>

<div v-click class="paper-pipe mt-5 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-faders /></div><div class="l">millions of <b>trust dials</b> — frozen where the blame left them</div></div>
</div>

<div v-click class="mt-6 text-center">
the <b>weights ARE the knowledge</b> — a model is the final position of every dial
</div>

<!--
Narration: One last question — and it's the deep one. After all those rounds… WHERE is
the knowledge? Where does it keep "cat"? Look inside: no rules file. No cat definition.
Nothing you could read. Just millions of trust dials, each frozen at the exact position
the blame game left it. The weights ARE the knowledge. That's what an AI model actually
IS: the final position of every dial. A few gigabytes of trust settings — and somehow,
"cat" lives in there.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-users-three class="pi paper-orange" /> the committee <span class="paper-dim">= the network</span></div>
    <div><ph-faders class="pi paper-orange" /> trust dials <span class="paper-dim">= weights</span></div>
    <div><ph-check-circle class="pi paper-orange" /> the answer key <span class="paper-dim">= training labels</span></div>
    <div><ph-target class="pi paper-orange" /> the measurable miss <span class="paper-dim">= loss</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-megaphone class="pi paper-orange" /> blame passed backwards <span class="paper-dim">= backpropagation</span></div>
    <div><ph-arrows-clockwise class="pi paper-orange" /> the tiny adjustment <span class="paper-dim">= gradient step</span></div>
    <div><ph-gauge class="pi paper-orange" /> the nudge size <span class="paper-dim">= learning rate</span></div>
    <div><ph-trend-down class="pi paper-orange" /> millions of rounds <span class="paper-dim">= training</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-faders class="pi paper-orange" /> final dial positions <span class="paper-dim">= the model</span></div>
      <div><ph-storefront class="pi paper-orange" /> how it understands words <span class="paper-dim">= next video</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. The committee is the network,
trust dials are the weights, the answer key is the training data, and the measurable
miss is the loss. (click) Blame passed backwards is backpropagation, the tiny
adjustment is a gradient step, the nudge size is the learning rate, and millions of
rounds is training. (click) The final dial positions — that's the model itself. And
one mystery left on the card: how it ever understands WORDS. That's next. Bonus first.
-->

---
class: paper-deck
layout: center
---

# Watch the blame shrink

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange font-bold">$ train(model, photos)</div>
  <div class="paper-dim mt-1">round 1&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; loss: 2.31&nbsp;&nbsp; guess: "toaster"</div>
  <div v-click class="paper-dim">round 10,000&nbsp;&nbsp; loss: 0.84&nbsp;&nbsp; guess: "animal?"</div>
  <div v-click class="mt-1">round 1,000,000 loss: <span class="font-bold paper-orange">0.03</span>&nbsp;&nbsp; guess: <span class="font-bold">"cat"</span> ✓</div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill"><ph-trend-down class="pi" /> loss falling = blame shrinking — that's all "training" means</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — you can watch the blame
shrink, live. Train any model and it prints this. Round one: loss two-point-three-one,
guess: toaster. Round ten thousand: loss zero-point-eight-four, guess: animal… question
mark. It's getting warmer. Round one million: loss zero-point-zero-three. Cat. The
number that measured the miss has almost nothing left to measure. When AI people stare
at "loss curves" all day, this is what they're watching: blame, shrinking. That's all
training a model means.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-users-three /></div><div class="l">guess</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-megaphone /></div><div class="l">blame</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-faders /></div><div class="l">nudge</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-arrows-clockwise /></div><div class="l">repeat</div></div>
  </div>
  <h1 class="mt-8">AI doesn't learn by being right — it learns by being <span class="paper-orange">blamed</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which AI mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">the committee can learn… but it eats <b>numbers</b> — so how does it understand <b>WORDS</b>? <ph-storefront class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So AI doesn't learn by being right. It learns by being blamed — precisely,
mathematically, millions of times. Drop a comment with the AI mystery I should explain
next — I read every one. And the cliffhanger: the committee can now learn almost
anything… but it eats NUMBERS. So how does it ever understand WORDS? Turns out every
word you know has a shelf address in the AI's supermarket. That's the next video. See
you there.
-->
