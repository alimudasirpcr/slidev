---
theme: default
title: "Scaling Laws: Why Bigger Models Are Better"
info: |
  ## Scaling Laws: Why Bigger Models Are Better
  V7 (finale) of "Math Powers LLMs" series. Glass-deck theme, zero-to-master.
  Behavior-first hook: same data + architecture, bigger model = lower loss,
  predictably. The power law (Loss ≈ a·C^-α, ~5% lower per compute doubling). The
  Chinchilla catch: you must grow DATA with params (~20 tokens/param); the 70B
  Chinchilla beat the 280B Gopher. Compute-optimal split (C ≈ 6·N·D), why
  bigger = capacity + coverage, diminishing returns, the speed/cost tradeoff
  (callback to matrices/inference). Trace-along: spend a compute budget.
  Myth-bust, cheat sheet, bonus (emergent abilities), series-closing outro.
  HTML/CSS visuals only. 90 frames = 19 slides + 71 v-clicks.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 17min
---

<div class="text-center">
  <div class="text-lg">Same data. Same architecture. Only the <b>size</b> changes:</div>
  <div class="mt-5 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
    <div class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:3.5rem">1B</span><div style="width:160px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:90%;height:100%;background:#F472B6;border-radius:5px"></div></div><span class="neon-pink">loss 4.2</span></div>
    <div v-click="1" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:3.5rem">7B</span><div style="width:160px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:66%;height:100%;background:#A78BFA;border-radius:5px"></div></div><span class="neon-violet">loss 3.0</span></div>
    <div v-click="1" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:3.5rem">70B</span><div style="width:160px;height:9px;background:rgba(226,232,240,.12);border-radius:5px"><div style="width:45%;height:100%;background:#22D3EE;border-radius:5px"></div></div><span class="neon-cyan">loss 2.1</span></div>
  </div>
  <div v-click="2" class="mt-5 text-lg">bigger always reaches <b>lower loss</b> — why? and <b>how much</b> bigger do you need?</div>
  <div v-click="3" class="mt-3 neon-cyan text-lg">the answer is a clean rule: <b class="glass-kinetic">Scaling Laws</b>.</div>
</div>

<!--
NARRATION FRAME 0 (base): "A one-billion-parameter model trains on this data and gets stuck at a loss of four-point-two — its error."
FRAME 1 (v1): "Bump it to seven billion: loss drops to three. Seventy billion: two-point-one. Same data, same architecture — only the size changed."
FRAME 2 (v2): "Bigger always reaches lower loss. The questions are: why does this happen so reliably — and exactly how much bigger do you need?"
FRAME 3 (v3): "The answer isn't guesswork. It's a startlingly clean rule called a scaling law. That's the finale."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-8">
  <div class="text-lg">Loss doesn't drop randomly as you scale — it follows a <b class="neon-cyan">power law</b>.</div>
  <div v-click class="mt-6 text-lg">predictable enough to <b>forecast a model's loss before you train it</b>.</div>
  <div v-click class="mt-5"><span class="glass-chip violet">but bigger isn't the whole story</span> <span class="glass-dim">— you also have to feed it more data</span></div>
</div>

<!--
FRAME 4 (base): "Here's the surprise that reshaped the whole field. Loss doesn't fall randomly as you scale up — it falls along a smooth, predictable curve called a power law."
FRAME 5 (v1): "It's so predictable that labs can forecast a model's final loss before spending a dollar training it — just from its size and data."
FRAME 6 (v2): "But there's a twist that took years to figure out: bigger alone isn't enough. You have to grow the training data right alongside the parameters."
-->

---
class: glass-deck
layout: center
---

# The picture: a straight line in disguise

<div class="mt-4 flex justify-center">
  <div style="position:relative; width:340px; height:180px; border:1px solid rgba(226,232,240,.14); border-radius:12px; background:rgba(148,163,184,.05)">
    <div style="position:absolute; left:46px; top:36px; width:268px; height:2px; background:rgba(34,211,238,.4); transform:rotate(21deg); transform-origin:left center"></div>
    <div style="position:absolute; left:46px; top:32px; display:flex; align-items:center; gap:3px"><span style="width:8px;height:8px;border-radius:50%;background:#F472B6"></span><span style="font-size:.55rem;color:#F472B6">1B</span></div>
    <div style="position:absolute; left:128px; top:70px; display:flex; align-items:center; gap:3px"><span style="width:8px;height:8px;border-radius:50%;background:#A78BFA"></span><span style="font-size:.55rem;color:#A78BFA">7B</span></div>
    <div style="position:absolute; left:208px; top:104px; display:flex; align-items:center; gap:3px"><span style="width:8px;height:8px;border-radius:50%;background:#22D3EE"></span><span style="font-size:.55rem;color:#22D3EE">70B</span></div>
    <div style="position:absolute; left:286px; top:138px; display:flex; align-items:center; gap:3px"><span style="width:8px;height:8px;border-radius:50%;background:#FBBF24"></span><span style="font-size:.55rem;color:#FBBF24">400B</span></div>
    <span style="position:absolute; left:8px; top:6px; font-size:.5rem; color:#7C8CA6">loss ↓</span>
    <span style="position:absolute; right:8px; bottom:5px; font-size:.5rem; color:#7C8CA6">model size (log) →</span>
  </div>
</div>

<div v-click class="mt-3 text-center text-sm">plot loss vs size on a <b>log-log</b> scale and the dots fall on a <b>straight line</b></div>
<div v-click class="mt-2 text-center text-sm">a straight line on log-log = a <b class="neon-cyan">power law</b></div>
<div v-click class="mt-2 text-center glass-dim text-sm">straight means <b>predictable</b> — extend the line to forecast the next, bigger model</div>

<!--
FRAME 7 (base): "Here's the picture that started it all. Each dot is a model — one billion, seven, seventy, four hundred — plotted by its size against its loss."
FRAME 8 (v1): "Plot it on a log-log scale — log of size, log of loss — and something beautiful happens: the dots fall almost perfectly on a straight line."
FRAME 9 (v2): "A straight line on a log-log plot has a name: a power law. It means loss and size are linked by a simple exponent."
FRAME 10 (v3): "And straight means predictable. You can extend that line to the right and read off the loss of a model nobody's built yet. That's how frontier labs plan."
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <h1 style="font-size:2.2rem">In the next <span class="gradient-text">15 minutes</span></h1>
  <div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
    <div class="glass-card cyan flex items-center gap-3"><span class="glass-badge">1</span><div class="text-sm text-left"><b>The power law</b> — <span class="glass-dim">one formula, ~5% lower loss per doubling</span></div></div>
    <div v-click class="glass-card violet flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>The Chinchilla catch</b> — <span class="glass-dim">why a smaller model can beat a bigger one (unlocked later)</span></div></div>
    <div v-click class="glass-card pink flex items-center gap-3"><span class="glass-badge">3</span><div class="text-sm text-left"><b>The tradeoff</b> — <span class="glass-dim">bigger = smarter, but slower and pricier</span></div></div>
    <div v-click class="glass-card flex items-center gap-3" style="opacity:.6"><span class="glass-badge">🔒</span><div class="text-sm text-left"><b>Bonus</b> — <span class="glass-dim">emergent abilities: skills that appear out of nowhere</span></div></div>
  </div>
  <div v-click class="mt-4 glass-dim text-sm">the finale — and it pays off everything from the last six videos</div>
</div>

<!--
FRAME 11 (base): "Here's the plan. First: the power law itself — one little formula that says loss drops about five percent every time you double the size."
FRAME 12 (v1): "Second — and stick around for this — the Chinchilla catch: the reason a smaller model can actually beat a bigger one."
FRAME 13 (v2): "Third: the real-world tradeoff — bigger means smarter, but also slower and far more expensive."
FRAME 14 (v3): "And a bonus: emergent abilities — skills that seem to appear out of nowhere as models grow."
FRAME 15 (v4): "This is the finale, and it pays off everything from the last six videos."
-->

---
class: glass-deck
layout: center
---

# Two dials, both lower the loss

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card violet flex items-center gap-3"><span class="glass-badge">N</span><div class="text-sm text-left"><b>more parameters</b> → more capacity to store patterns → lower loss</div></div>
  <div v-click class="glass-card lime flex items-center gap-3"><span class="glass-badge">D</span><div class="text-sm text-left"><b>more training tokens</b> → more of the world seen → lower loss</div></div>
</div>

<div v-click class="mt-4 text-center text-sm">each follows its <b>own power law</b> — and they only pay off <b>together</b></div>
<div v-click class="mt-2 text-center glass-dim text-sm">a huge brain that's barely read anything stays dumb · so does a tiny brain that's read everything</div>

<!--
FRAME 16 (base): "Scaling has two dials, not one. The first is N — the number of parameters. More parameters means more capacity to store patterns, which lowers loss."
FRAME 17 (v1): "The second is D — the number of training tokens. More tokens means the model has seen more of the world, which also lowers loss."
FRAME 18 (v2): "Each dial follows its own power law. But here's the catch we'll keep coming back to: they only pay off together."
FRAME 19 (v3): "A huge brain that's barely read anything stays dumb. And a tiny brain that's read the whole internet still can't hold it all. You need both, in balance."
-->

---
class: glass-deck
layout: center
---

# The power law (shown once)

<div class="mt-6 text-center">
  <div style="font-size:1.5rem; font-family:'JetBrains Mono'">
    Loss ≈ <span class="glass-dim">a ·</span> <span class="neon-lime">C</span><sup>−α</sup>
  </div>

  <div v-click class="mt-5 max-w-xl mx-auto glass-card text-sm text-left" style="display:inline-block">
    <span class="neon-lime">C</span> = compute (model size <b>×</b> data, grown together) &nbsp;·&nbsp; <b>a</b> = a constant &nbsp;·&nbsp; <b>α</b> ≈ <b>0.07</b> (the slope of that line)
  </div>

  <div v-click class="mt-4 text-sm">the whole story is in <b>α</b>: a small, fixed exponent that sets how fast loss falls</div>
  <div v-click class="mt-2 glass-dim">don't memorize it — remember: <b>loss drops a fixed percentage every time you double the compute</b></div>
</div>

<!--
FRAME 20 (base): "Here's the formula — shown once. Loss is roughly a constant 'a' times compute, C, to the negative alpha — where compute means the model size and its data scaled up together."
FRAME 21 (v1): "Decode it: C is total compute — parameters times tokens, grown in step. 'a' is just a constant, and alpha — about zero-point-zero-seven — is the slope of that straight line we saw."
FRAME 22 (v2): "The entire story lives in that one tiny exponent, alpha. It sets how fast the loss falls as you pour in more compute."
FRAME 23 (v3): "Don't memorize the symbols. Hold onto the meaning: loss drops a fixed percentage every time you double the compute. Let's make that concrete."
-->

---
class: glass-deck
layout: center
---

# What ~5% per doubling really means

<div class="mt-3 text-center glass-mono text-sm">double the compute (model + data) → loss × 2<sup>−0.07</sup> ≈ × <b class="neon-cyan">0.95</b> &nbsp;<span class="glass-dim">(~5% lower per doubling)</span></div>

<div class="mt-3 max-w-md mx-auto flex flex-col gap-1 text-sm glass-mono">
  <div v-click="1" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4rem">1× compute</span><span class="neon-violet">loss 3.00</span></div>
  <div v-click="2" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4rem">2×</span><span class="neon-violet">3.00 × .95 = 2.85</span></div>
  <div v-click="3" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4rem">4×</span><span class="neon-violet">2.85 × .95 = 2.71</span></div>
  <div v-click="4" class="glass-flow" style="justify-content:flex-start;gap:.6rem"><span style="width:4rem">…1024×</span><span style="color:#FBBF24">3.00 × .95<sup>10</sup> ≈ 1.80</span></div>
</div>

<div v-click="5" class="mt-3 text-center text-sm">10 doublings of compute → loss nearly <b>halves</b> · like compound interest, in reverse</div>

<!--
FRAME 24 (base): "Here's what that exponent means in practice. Doubling the compute — scaling the model and its data together — multiplies the loss by two to the negative zero-point-zero-seven, about zero-point-nine-five. Roughly five percent lower every time you double."
FRAME 25 (v1): "Start with some baseline compute and a loss of three."
FRAME 26 (v2): "Double the compute: three times point-nine-five is two-point-eight-five."
FRAME 27 (v3): "Double again: two-point-seven-one. Each doubling, another five percent off."
FRAME 28 (v4): "Ten doublings later — a thousand times the compute — it's three times point-nine-five to the tenth, roughly one-point-eight."
FRAME 29 (v5): "Ten doublings nearly halves the loss — steady, smooth, predictable, like compound interest running in reverse. And it never hits zero; there's always a little more to squeeze."
-->

---
class: glass-deck
layout: center
---

# The catch: bigger needs more data 🔓

<div class="text-center glass-dim text-sm">predict first: just crank up parameters, same data — does loss keep falling?</div>

<div class="mt-3 glass-flow gap-6 items-start">
  <div class="glass-card" style="max-width:240px;border-color:rgba(248,113,113,.5)"><div class="text-left text-sm"><b>just grow N?</b><div class="mt-2 glass-dim">a 280B model fed only 300B tokens…</div><div v-click="1" class="mt-1" style="color:#F87171">→ undertrained, wastes its size ✗</div></div></div>
  <div class="glass-card cyan" style="max-width:240px"><div class="text-left text-sm"><b>grow N <i>and</i> D</b><div class="mt-2 glass-dim">match data to parameters…</div><div v-click="2" class="mt-1" style="color:#FBBF24">→ compute-optimal ✓</div></div></div>
</div>

<div v-click="3" class="mt-4 text-center text-sm">this is the <b>Chinchilla</b> finding — most early giants were <b>starved for data</b></div>
<div v-click="4" class="mt-2 text-center glass-dim text-sm">they spent their whole budget on parameters and skimped on tokens</div>

<!--
FRAME 30 (base): "Now the catch — unlocked. Quick, predict it: if you just crank up parameters and leave the data fixed, does loss keep falling? Watch what actually happens."
FRAME 31 (v1): "A one-hundred-seventy-five-billion-parameter model — GPT-3 sized — trained on only three hundred billion tokens is undertrained. It literally wastes its own size; most of those parameters never get properly used."
FRAME 32 (v2): "Grow N and D together — match the data to the parameters — and you get a compute-optimal model that uses every parameter well."
FRAME 33 (v3): "This is the famous Chinchilla finding from DeepMind. It showed that most of the early giant models were quietly starved for data."
FRAME 34 (v4): "They blew their whole compute budget on parameters and skimped on training tokens — leaving performance on the table."
-->

---
class: glass-deck
layout: center
---

# The Chinchilla rule of thumb

<div class="mt-6 text-center text-lg">for a compute-optimal model: <span class="neon-lime">tokens ≈ <b>20 ×</b> parameters</span></div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left">a <b>7B</b> model wants ~<b>140B</b> tokens · a <b>70B</b> model wants ~<b>1.4T</b></div>
  <div v-click class="glass-card cyan text-left">the proof: <b>Chinchilla (70B)</b> trained this way <b>beat Gopher (280B)</b> — a model <b>4× its size</b></div>
  <div v-click class="glass-card text-left">smaller, better-fed, <b>and cheaper to run</b> — a triple win</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">"how big?" was the wrong question · the right one is "how big, <b>fed how much</b>?"</div>

<!--
FRAME 35 (base): "So what's the right balance? Chinchilla gave a beautifully simple rule of thumb: for a compute-optimal model, use about twenty training tokens for every parameter."
FRAME 36 (v1): "A seven-billion model wants around a hundred forty billion tokens. A seventy-billion model wants about one-point-four trillion."
FRAME 37 (v2): "And the proof was dramatic. Chinchilla, at seventy billion parameters trained the right way, beat Gopher — a model four times its size — across the board."
FRAME 38 (v3): "Smaller, better-fed, and far cheaper to run. A triple win that rewrote how everyone trains."
FRAME 39 (v4): "So 'how big should the model be?' was the wrong question all along. The right one is: how big, and fed how much?"
-->

---
class: glass-deck
layout: center
---

# The compute budget rules it all

<div class="mt-4 text-center glass-mono text-sm">training compute ≈ <span class="neon-lime">6 × N × D</span> <span class="glass-dim">(params × tokens)</span></div>

<div class="mt-4 flex justify-center">
  <div style="display:inline-grid; grid-template-columns:auto auto auto; gap:.4rem 1.4rem; font-size:.8rem" class="glass-mono">
    <div class="glass-dim">compute</div><div class="glass-dim">params (N)</div><div class="glass-dim">tokens (D)</div>
    <div v-click="1">~1.2×10²²</div><div v-click="1" class="neon-violet">~10B</div><div v-click="1" class="neon-lime">~200B</div>
    <div v-click="2">~6×10²³</div><div v-click="2" class="neon-violet">~70B</div><div v-click="2" class="neon-lime">~1.4T</div>
    <div v-click="3">~3×10²⁵</div><div v-click="3" class="neon-violet">~500B</div><div v-click="3" class="neon-lime">~10T</div>
  </div>
</div>

<div v-click="4" class="mt-4 text-center text-sm">fix your budget → the laws tell you the <b>best N and D to spend it on</b></div>
<div v-click="5" class="mt-2 text-center glass-dim text-sm">more compute → bigger model <b>and</b> more data, scaled up together</div>

<!--
FRAME 40 (base): "Underneath it all sits one number: compute. To a good approximation, the training compute equals six times N times D — parameters times tokens."
FRAME 41 (v1): "Ten billion parameters on two hundred billion tokens — six times N times D — comes to about one-point-two times ten-to-the-twenty-two operations."
FRAME 42 (v2): "Seventy billion parameters on one-point-four trillion tokens: about six times ten-to-the-twenty-three — that's Chinchilla."
FRAME 43 (v3): "Five hundred billion parameters on ten trillion tokens: roughly three times ten-to-the-twenty-five — frontier territory."
FRAME 44 (v4): "Fix your compute budget, and the scaling laws hand you the best N and D to spend it on. No guessing."
FRAME 45 (v5): "And notice the pattern: every time you get more compute, you scale up the model and the data together, in lockstep."
-->

---
class: glass-deck
layout: center
---

# Why bigger genuinely helps

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card violet flex items-center gap-3"><span class="glass-badge">N</span><div class="text-sm text-left"><b>capacity</b> — more parameters = more patterns it can store (grammar, facts, reasoning shortcuts)</div></div>
  <div v-click class="glass-card lime flex items-center gap-3"><span class="glass-badge">D</span><div class="text-sm text-left"><b>coverage</b> — more tokens = more of the world it has actually seen</div></div>
</div>

<div v-click class="mt-4 text-center text-sm">capacity without coverage <b>overfits</b> · coverage without capacity <b>can't absorb it</b></div>
<div v-click class="mt-2 text-center glass-dim text-sm">scaling both = a model that has seen more <b>and</b> can hold more</div>

<!--
FRAME 46 (base): "Let's make the 'why' intuitive. Parameters give capacity — room to store more patterns: grammar, facts, little reasoning shortcuts."
FRAME 47 (v1): "Tokens give coverage — the model has simply seen more of the world to learn those patterns from."
FRAME 48 (v2): "Capacity without coverage overfits — a huge brain that memorizes a tiny library. Coverage without capacity can't absorb it all — a small brain drowning in books."
FRAME 49 (v3): "Scale both, in balance, and you get a model that has seen more and can hold more. That's why bigger, done right, genuinely wins."
-->

---
class: glass-deck
layout: center
---

# Myth-bust

<div class="mt-6 text-center">
  <div class="glass-card pink" style="max-width:640px;margin:0 auto"><div class="text-left"><span class="neon-pink font-bold">MYTH:</span> "To get a smarter model, just keep adding parameters."</div></div>

  <div v-click class="mt-6 max-w-2xl mx-auto"><div class="glass-card cyan text-left"><span class="neon-cyan font-bold">REALITY:</span> an undertrained giant <b>loses</b> to a smaller, well-fed model. Chinchilla (70B) beat Gopher (280B).</div></div>

  <div v-click class="mt-5 text-sm">parameters are only <b>half</b> the recipe — data is the other half, and most giants were starved</div>

<!--
FRAME 50 (base): "Time to bust the most expensive misconception in all of AI. The myth: to get a smarter model, just keep piling on parameters."
FRAME 51 (v1): "The reality: an undertrained giant loses to a smaller, well-fed model. Seventy-billion-parameter Chinchilla beat two-hundred-eighty-billion Gopher — full stop."
FRAME 52 (v2): "Parameters are only half the recipe. Data is the other half — and for years, the biggest models were quietly starved of it. Bigger is not automatically better; balanced is better."
-->
</div>

---
class: glass-deck
layout: center
---

# Diminishing returns are real

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-3">
  <div class="glass-card text-left">the curve never ends — but each doubling buys <b>less in absolute terms</b></div>
  <div v-click class="glass-card violet text-left">3.00 → 2.85 → 2.71 … the <b>steps shrink</b>, even though the percentage holds</div>
  <div v-click class="glass-card pink text-left">and the <b>cost</b> of each doubling keeps <b>rising</b> — 2× the model, 2× the bill</div>
</div>

<div v-click class="mt-3 text-center text-sm">so there's always a point where the <b>next</b> 5% isn't worth the spend</div>
<div v-click class="mt-2 text-center glass-dim text-sm">scaling laws don't say "go infinite" — they say "here's exactly what more buys you"</div>

<!--
FRAME 53 (base): "One honest caveat: diminishing returns are real. The power-law curve never flattens to zero, but each doubling buys less and less in absolute terms."
FRAME 54 (v1): "Three to two-point-eight-five to two-point-seven-one — the percentage drop holds, but the actual steps keep shrinking."
FRAME 55 (v2): "Meanwhile the cost of each doubling keeps climbing: twice the model is twice the training bill, and twice the cost to run."
FRAME 56 (v3): "So there's always a point where the next five percent simply isn't worth the spend."
FRAME 57 (v4): "That's the real gift of scaling laws — they don't say 'scale forever.' They tell you exactly what more compute will, and won't, buy you."
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-12">
  <div class="glass-chip violet" style="font-size:1rem">a quick one for the comments 👇</div>
  <div v-click class="mt-6 text-lg max-w-xl mx-auto">If bigger keeps winning — what <b>stops</b> labs from just going 10× every year?</div>
  <div v-click class="mt-4 glass-dim text-sm">(compute cost, data running out, energy, serving price…) — what's the real ceiling? drop your take.</div>
</div>

<!--
FRAME 58 (base): "Quick one for the comments — and have a real think first."
FRAME 59 (v1): "If bigger keeps winning, what actually stops the labs from just going ten times bigger every single year?"
FRAME 60 (v2): "Compute cost, running out of fresh data, energy, the price of serving it — what do you think the real ceiling is? Drop your take below."
-->

---
class: glass-deck
layout: center
---

# The tradeoff you live with

<div class="mt-4 glass-flow gap-3" style="flex-wrap:wrap">
  <span class="glass-chip cyan">quality ↑</span>
  <span class="glass-chip pink">speed ↓</span>
  <span class="glass-chip pink">cost ↑</span>
</div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left">bigger = lower loss = better answers — the scaling laws guarantee it</div>
  <div v-click class="glass-card text-left">but <b>(matrices video)</b> bigger = more matmuls per token = <b>slower &amp; pricier</b> to run</div>
  <div v-click class="glass-card violet text-left">that's why you pick a model per job — a tiny one for autocomplete, a giant for hard reasoning</div>
</div>

<div v-click class="mt-3 text-center glass-dim text-sm">every model you use is someone's choice on the quality–speed–cost triangle</div>

<!--
FRAME 61 (base): "So here's the tradeoff every team lives with. Three things pull against each other: quality, speed, and cost."
FRAME 62 (v1): "Scaling up reliably raises quality — lower loss, better answers. The laws guarantee it."
FRAME 63 (v2): "But remember the matrices video: a bigger model means more matrix multiplications per token, so it's slower and more expensive to run for every single word."
FRAME 64 (v3): "That's why you match the model to the job — a tiny one for autocomplete, a giant for hard reasoning, and everything in between."
FRAME 65 (v4): "Every model you use is somebody's deliberate choice on that quality, speed, and cost triangle."
-->

---
class: glass-deck
layout: center
---

# Trace-Along: spend a compute budget

<div class="text-center text-sm">you're a lab with a <b>fixed compute budget</b> — how do you spend it?</div>

<div class="mt-3 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click="1" class="glass-card text-left" style="border-color:rgba(248,113,113,.5)"><b>Option A — go huge (Gopher):</b> 280B params, but only 300B tokens <span style="color:#F87171">(~1.1 tokens/param → starved)</span></div>
  <div v-click="2" class="glass-card cyan text-left"><b>Option B — Chinchilla:</b> 70B params × 1.4T tokens <span class="neon-cyan">(20:1 → well-fed)</span></div>
  <div v-click="3" class="glass-card text-left">same compute (≈ 6·N·D) — but <b>Option B reaches lower loss</b></div>
  <div v-click="4" class="glass-card violet text-left">and B is <b>smaller</b> → cheaper to run <b>forever</b> after training</div>
  <div v-click="5" class="glass-card text-left" style="border-color:rgba(251,191,36,.5)"><b style="color:#FBBF24">→ the 70B beat the 280B.</b> bigger lost to balanced</div>
</div>

<div v-click="6" class="mt-2 text-center glass-dim text-sm">scaling isn't "make it bigger" — it's "spend the budget in the right ratio"</div>

<!--
FRAME 66 (base): "Let's run it as a real decision. You're a lab. You have a fixed pile of compute. How do you spend it?"
FRAME 67 (v1): "Option A, the old instinct — and the real story of Gopher: go huge. Two hundred eighty billion parameters, but only three hundred billion tokens. That's barely one token per parameter: badly starved."
FRAME 68 (v2): "Option B, Chinchilla-style: a smaller seventy-billion model, but fed one-point-four trillion tokens. Twenty to one: well-fed."
FRAME 69 (v3): "Both use the same compute — roughly six times N times D. But Option B reaches a lower loss."
FRAME 70 (v4): "And because B is smaller, it's cheaper to run forever after training — every query, every user."
FRAME 71 (v5): "This isn't hypothetical: the seventy-billion model beat the two-hundred-eighty-billion one. Bigger lost to balanced."
FRAME 72 (v6): "That's the whole lesson of scaling laws in one decision — it's not 'make it bigger,' it's 'spend the budget in the right ratio.'"
-->

---
class: glass-deck
layout: center
---

# Cheat sheet <span class="glass-dim" style="font-size:1rem">— pause &amp; screenshot</span>

<div class="mt-4 glass-flow gap-1" style="flex-wrap:wrap;font-size:.8rem">
  <span class="glass-chip violet">N (params)</span><span class="neon-cyan">+</span>
  <span class="glass-chip lime">D (tokens)</span><span class="neon-cyan">→</span>
  <span class="glass-chip cyan">lower loss</span><span class="neon-cyan">→</span>
  <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">better model</span>
</div>

<div class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left"><b>power law:</b> Loss = a·N<sup>−α</sup> · ~5% lower loss per doubling · straight line on log-log</div>
  <div v-click class="glass-card cyan text-left"><b>Chinchilla:</b> grow data with size — ~<b>20 tokens per parameter</b></div>
  <div v-click class="glass-card lime text-left"><b>compute:</b> ≈ 6·N·D · fix the budget → it picks the best N &amp; D</div>
  <div v-click class="glass-card pink text-left"><b>big idea:</b> not "bigger" — <b>"bigger AND better-fed, in the right ratio"</b></div>
</div>

<!--
FRAME 73 (base): "Pause and screenshot — the whole video on one screen. Parameters plus tokens drive loss down, which gives a better model."
FRAME 74 (v1): "The power law: loss equals a times N to the minus alpha — about five percent lower per doubling, a straight line on a log-log plot."
FRAME 75 (v2): "Chinchilla: grow your data alongside your size — roughly twenty tokens for every parameter."
FRAME 76 (v3): "Compute is about six times N times D — fix the budget and the laws pick the best N and D for you."
FRAME 77 (v4): "And the big idea to carry out: it's never just 'bigger.' It's bigger and better-fed, in the right ratio."
-->

---
class: glass-deck
layout: center
---

# Bonus: emergent abilities 🔓

<div class="mt-3 text-center glass-dim text-sm">loss falls smoothly — but some <b>skills</b> don't appear smoothly at all</div>

<div class="mt-4 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div v-click class="glass-card text-left">below a size, the model <b>can't</b> do multi-step arithmetic, or follow tricky instructions…</div>
  <div v-click class="glass-card cyan text-left">cross a threshold and the ability <b>switches on</b> — almost like a phase change</div>
  <div v-click class="glass-card violet text-left">these are <b>emergent abilities</b> — capabilities that appear suddenly as scale grows</div>
  <div v-click class="glass-card text-left">it's a big reason labs <b>keep scaling</b>: you don't just get lower loss, you get <b>new skills</b></div>
</div>

<div v-click class="mt-2 text-center glass-dim text-sm">(debated &amp; partly a measurement effect — but the practical jumps are real)</div>

<!--
FRAME 78 (base): "Bonus round — unlocked. The loss curve falls smoothly. But here's the strange part: some abilities don't arrive smoothly at all."
FRAME 79 (v1): "Below a certain size, a model simply cannot do multi-step arithmetic, or follow a tricky chained instruction — it fails completely."
FRAME 80 (v2): "Then you cross a size threshold and the ability switches on, almost like water turning to ice — a phase change."
FRAME 81 (v3): "These are called emergent abilities: capabilities that appear suddenly as scale grows, rather than improving gradually."
FRAME 82 (v4): "And it's a big reason labs keep scaling — you don't only get a lower loss, you sometimes unlock entirely new skills."
FRAME 83 (v5): "It's debated — some of it is a measurement artifact — but the practical jumps in capability are very real, and very useful."
-->

---
class: glass-deck
layout: center
---

# You can read an LLM now

<div class="mt-4 glass-flow gap-1 text-xs" style="flex-wrap:wrap;justify-content:center">
  <span class="glass-chip cyan">vectors</span><span class="neon-violet">→</span>
  <span class="glass-chip">matrices</span><span class="neon-violet">→</span>
  <span class="glass-chip">softmax</span><span class="neon-violet">→</span>
  <span class="glass-chip pink">attention</span><span class="neon-violet">→</span>
  <span class="glass-chip violet">position</span><span class="neon-violet">→</span>
  <span class="glass-chip">forward pass</span><span class="neon-violet">→</span>
  <span class="glass-chip" style="color:#FBBF24;border-color:#FBBF24">scaling laws</span>
</div>

<div v-click class="mt-5 max-w-2xl mx-auto flex flex-col gap-2 text-sm">
  <div class="glass-card cyan text-left">you started not sure what a <b>vector</b> was</div>
  <div v-click class="glass-card text-left">now you can trace a token through an <b>entire LLM</b> — and explain <b>why bigger wins</b></div>
  <div v-click class="glass-card violet text-left">it was never magic · just <b>numbers, multiplied in the right order</b></div>
</div>

<div v-click class="mt-4 text-center"><h1 style="font-size:1.7rem">That's <span class="gradient-text">the math that powers LLMs</span></h1></div>

<div v-click class="mt-3 text-center glass-dim text-sm"><b style="color:#67E8F9">Video 7 of 7 — the finale.</b> which video made it finally click? tell me in the comments — and go build something.</div>

<!--
FRAME 84 (base): "Let's stand back and look at the whole journey. Vectors, matrices, softmax, attention, positional encoding, the forward pass — and now scaling laws."
FRAME 85 (v1): "Seven videos ago, you weren't sure what a vector even was."
FRAME 86 (v2): "Now you can trace a single token through an entire language model, stage by stage — and explain, with real numbers, why bigger models win."
FRAME 87 (v3): "It was never magic. It's just numbers, multiplied together in a very particular order."
FRAME 88 (v4): "That's the math that powers LLMs — the whole series, in your head."
FRAME 89 (v5): "So tell me in the comments: which video made it finally click for you? Then go build something with it. Thanks for watching the whole way through — I'll see you in the next series."
-->
