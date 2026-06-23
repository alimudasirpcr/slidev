---
theme: default
title: "SubQ — 12M Tokens, 1000× Less Compute: Breakthrough or Hype?"
info: |
  ## SubQ — Breakthrough or Hype?
  A balanced explainer on Subquadratic's SubQ: the first LLM claiming a fully sub-quadratic
  architecture (SSA), a 12M-token context window, and ~1000× less attention compute. Covers
  the claims, the architecture, the benchmarks, and — crucially — the verification gaps.
  Glass-deck theme. Sources: subq.ai, DataCamp, The New Stack, et al. (as of June 2026).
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
<h1 class="glass-kinetic" style="font-size:72px;line-height:1.05;margin:0">SubQ: 12M tokens,<br><span style="color:var(--el-accent)">1000× less compute</span></h1>
<div class="glass-dim mt-6" style="font-size:30px">a real LLM breakthrough — or launch-week hype? Let's separate the two.</div>
</div>

<div v-click class="mt-8 flex justify-center gap-3">
<span class="el-chip">12M context</span>
<span class="el-chip">sub-quadratic attention</span>
<span class="el-chip warm">claims unverified</span>
</div>

<!--
SubQ. The headline numbers are wild: a twelve-million-token context window, and roughly a thousand times less attention compute. The internet called it the first real LLM breakthrough of the year. So is it a genuine architectural leap, or launch-week hype? In this deck we separate the two — the claims, the architecture behind them, the benchmarks, and crucially, what has and hasn't been independently verified.
-->

---
class: glass-deck center
---

<div class="el-kicker"><span class="dot"></span>The claim that broke the internet</div>

<h1>The headline numbers</h1>

<div class="flex justify-center gap-10 mt-8">
<div><div class="glass-stat" style="font-size:64px;color:var(--el-accent)">12M</div><div class="glass-dim">token context</div></div>
<div v-click><div class="glass-stat" style="font-size:64px;color:var(--el-accent)">~1000×</div><div class="glass-dim">less compute @ 12M</div></div>
<div v-click><div class="glass-stat" style="font-size:64px;color:var(--el-accent)">~52×</div><div class="glass-dim">faster than FlashAttention @ 1M</div></div>
</div>

<div v-click class="glass-dim mt-9" style="font-size:26px">plus: roughly <b style="color:var(--el-ink)">1/5th the cost</b> of Claude Opus / GPT-5.5 on comparable jobs</div>

<!--
Here are the headline numbers. A twelve-million-token context window — the largest ever claimed by an LLM. Around a thousand times less attention compute at that twelve-million length. And about fifty-two times faster than FlashAttention at one million tokens. On top of that, the company claims it runs at roughly one-fifth the cost of Claude Opus or GPT-5.5 on comparable workloads. If true, these are enormous numbers. Hold the word "if" — we'll come back to it.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>Who's behind it</div>

<h1>Subquadratic, the startup</h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">The company</b> — <b>Subquadratic</b> (subq.ai), a Miami startup that came out of stealth around <b>May 2026</b>.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">The money</b> — a <b>$29M seed</b> round; backers reportedly include early investors in Anthropic, OpenAI, Stripe &amp; Brex.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">The team</b> — founders Justin Dangel (CEO) &amp; Alex Whedon (ex-Meta, CTO), plus ~11 PhD researchers from Meta, Google, Oxford, ByteDance &amp; more.</div>
<div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)">The pitch</b> — "the first frontier LLM that doesn't rely on quadratic attention."</div>
</div>

<!--
Who's behind it? A startup literally named Subquadratic, at subq.ai, which came out of stealth around May 2026. They raised a twenty-nine-million-dollar seed round, with backers reportedly including early investors in Anthropic, OpenAI, Stripe, and Brex. The founders are Justin Dangel as CEO and Alex Whedon, formerly of Meta, as CTO, plus around eleven PhD researchers from Meta, Google, Oxford, ByteDance and others. Their one-line pitch: the first frontier LLM that doesn't rely on quadratic attention. To see why that matters, you need to know what's wrong with quadratic attention.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>The problem</div>

<h1>Why attention scales <span style="color:var(--el-accent)">quadratically</span></h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">Every token sees every token</b> — standard transformer attention compares each token with all the others. That's <b>O(n²)</b>.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Double the context → 4× the work</b> — 1M tokens means ~1 trillion pairwise comparisons. Cost &amp; memory explode.</div>
<div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> a meeting where everyone must shake hands with everyone — add a few people and the handshakes balloon.</div>
</div>

<!--
Standard transformer attention has a built-in scaling problem. Every token attends to every other token — each one compared with all the others. That's order n-squared. So when you double the context length, you roughly quadruple the work. At a million tokens, that's on the order of a trillion pairwise comparisons, and both compute and memory explode. The analogy: it's a meeting where everyone has to shake hands with everyone else — add a few more people and the number of handshakes balloons. This quadratic wall is exactly why long context has been so expensive.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>The idea</div>

<h1>SSA — Subquadratic Sparse Attention</h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">Don't compare everything</b> — for each token, <b>select only the most relevant</b> tokens and attend to just that subset.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Content-dependent routing</b> — relevance is learned, not fixed: local windows + clustering of similar tokens.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">The payoff</b> — scaling drops from <b>O(n²)</b> toward <b>~O(n·k)</b>, with k small → roughly <b>linear</b> in context length.</div>
<div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)"><ph-lightbulb-fill /> Like…</b> you don't talk to everyone at the party — you find the few people who matter to this conversation.</div>
</div>

<!--
Their answer is SSA — Subquadratic Sparse Attention. The core move: don't compare everything. For each token, the model selects only the most relevant tokens and computes relationships within just that subset. The selection is content-dependent routing — relevance is learned, not a fixed pattern — combined with local attention for nearby tokens and clustering of similar ones. The payoff is the scaling: from order n-squared down toward order n-times-k, where k stays small, which is roughly linear in context length. The analogy: at a big party you don't talk to everyone — you find the handful of people who actually matter to the conversation you're having.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>Not the first to try</div>

<h1>How it differs from prior work</h1>

<div class="mt-6 flex flex-col gap-3" style="max-width:1040px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">Longformer / BigBird</b> — sparse attention with <b>fixed</b> patterns (sliding windows + a few global tokens). SSA's selection is <b>learned &amp; content-dependent</b>.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Mamba / SSMs</b> — drop attention entirely for a recurrent state-space scan. SSA <b>keeps attention</b>, just makes it sparse.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">The bet</b> — content-dependent sparsity keeps transformer-style <b>retrieval quality</b> while getting near-linear cost.</div>
</div>

<div v-click class="glass-dim mt-6" style="font-size:24px">sub-quadratic attention is a <b style="color:var(--el-ink)">legitimate, active research direction</b> — SubQ isn't inventing it from nothing</div>

<!--
SubQ isn't the first to attack this. Longformer and BigBird also used sparse attention, but with fixed patterns — sliding windows plus a few global tokens. SSA's selection is learned and content-dependent instead of fixed. Mamba and other state-space models go further and drop attention entirely, replacing it with a recurrent scan; SSA keeps attention, it just makes it sparse. Their bet is that content-dependent sparsity preserves transformer-style retrieval quality while getting near-linear cost. The important context: sub-quadratic attention is a legitimate, active area of research — SubQ is making a strong claim within a real field, not inventing physics.
-->

---
class: glass-deck center
---

<div class="el-kicker"><span class="dot"></span>The efficiency claims</div>

<h1>How much does it save?</h1>

<div class="flex justify-center gap-9 mt-8">
<div v-click><div class="glass-stat" style="font-size:56px;color:var(--el-accent)">~64×</div><div class="glass-dim">less compute @ 1M tokens</div></div>
<div v-click><div class="glass-stat" style="font-size:56px;color:var(--el-accent)">~1000×</div><div class="glass-dim">less compute @ 12M tokens</div></div>
<div v-click><div class="glass-stat" style="font-size:56px;color:var(--el-accent)">~56×</div><div class="glass-dim">faster than FlashAttention-2</div></div>
</div>

<div v-click class="glass-dim mt-9" style="font-size:24px">the further out you go, the bigger the gap — because dense attention's cost is <b style="color:var(--el-ink)">exploding</b>, not because SSA is getting faster</div>

<!--
So how much does it actually save? The company reports roughly sixty-four times less compute at one million tokens, scaling to around a thousand times less at twelve million, and about fifty-six times faster than FlashAttention-2. Notice the pattern: the gap grows the further out you go. That's the key intuition — it's not that SSA gets faster at long context, it's that dense attention's cost is exploding quadratically, so any near-linear method looks dramatically better the longer the context gets.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>The benchmarks</div>

<h1>Does it actually work?</h1>

<div class="mt-6 flex flex-col gap-3" style="max-width:1040px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">Long-context retrieval</b> — Needle-in-a-Haystack <b>100% at 1M &amp; 2M</b>; RULER ~<b>95–99%</b>; MRCR v2 at 1M <b>65.9</b> vs Claude's 32.2 (a clear lead).</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Reasoning &amp; code</b> — GPQA Diamond ~85%, SWE-Bench ~82% — <b>solid, but trails</b> the latest GPT-5.5 / Claude Opus on coding.</div>
<div v-click class="glass-card" style="border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)">The shape of it</b> — <b>leads on long-context recall</b>, <b>competitive-not-dominant</b> on general reasoning.</div>
</div>

<div v-click class="glass-dim mt-5" style="font-size:22px">numbers vary slightly by source &amp; model version (SubQ 1M-Preview · SubQ 1.1 Small)</div>

<!--
Does it actually work? On long-context retrieval, the numbers are strong: a hundred percent on Needle-in-a-Haystack at one and two million tokens, RULER in the mid-ninety to ninety-nine percent range, and MRCR version two at one million scoring sixty-six versus Claude's thirty-two — a clear lead on remembering things across a huge context. On general reasoning and code, it's solid — GPQA Diamond around eighty-five percent, SWE-Bench around eighty-two — but it trails the very latest GPT-5.5 and Claude Opus on coding. So the shape is: it leads on long-context recall, and it's competitive but not dominant on general reasoning. One caveat — the exact numbers vary by source and by model version, between the 1M-Preview and the 1.1 Small.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>What it's for</div>

<h1>Why 12M tokens matters</h1>

<div class="mt-7 flex justify-center gap-6 flex-wrap">
<div v-click class="glass-actor"><div class="e"><ph-code-fill /></div><div class="l">an <b>entire codebase</b> in context</div></div>
<div v-click class="glass-actor"><div class="e"><ph-scales-fill /></div><div class="l"><b>full legal contracts</b></div></div>
<div v-click class="glass-actor"><div class="e"><ph-chart-bar-fill /></div><div class="l"><b>years of financial filings</b></div></div>
</div>

<div v-click class="glass-card mt-8" style="max-width:980px;margin-left:auto;margin-right:auto;border-color:rgba(167,139,250,.45)"><b style="color:var(--el-accent-2)">The promise</b> — reason over a <b>complete artifact at once</b>, no chunking, no RAG plumbing, no "lost in the middle."</div>

<!--
Why does twelve million tokens even matter? Because it changes what you can put in front of the model at once. An entire codebase. A full set of legal contracts. Years of financial filings. The promise is reasoning over a complete artifact in a single pass — no chunking it into pieces, no retrieval-augmented-generation plumbing to stitch context back together, and no "lost in the middle" problem where models forget the center of a long document. If it holds up, that's a genuinely different way to build with LLMs.
-->

---
class: glass-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Now the skepticism</div>

<div class="glass-kinetic" style="font-size:52px">Hold on — what's <span style="color:var(--el-accent-2)">verified</span>?</div>

<div class="glass-dim mt-7" style="font-size:28px;max-width:920px;margin-left:auto;margin-right:auto">every number so far is <b style="color:var(--el-ink)">vendor-reported</b>. That doesn't make it false — but it isn't proof.</div>

<!--
Now — and this is the most important slide — hold on. Every impressive number we just covered is vendor-reported. The company ran its own benchmarks and published its own results. That doesn't make them false; plenty of real breakthroughs start exactly this way. But vendor numbers are a claim, not proof. So let's look hard at what is and isn't verified.
-->

---
class: glass-deck
---

<div class="el-kicker amber"><span class="dot"></span>The verification gaps</div>

<h1>Five reasons to stay skeptical</h1>

<div class="mt-5 flex flex-col gap-2" style="max-width:1060px">
<div v-click class="glass-card"><b style="color:var(--el-accent-2)">1 · No paper</b> — the architecture isn't peer-reviewed; the site says "paper coming soon."</div>
<div v-click class="glass-card"><b style="color:var(--el-accent-2)">2 · Not reproduced</b> — the efficiency numbers haven't been independently re-run by outside researchers.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent-2)">3 · Tested at 1M, sold at 12M</b> — most benchmarks run at 1M tokens, while the headline is 12M.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent-2)">4 · Not public</b> — API, SubQ Code &amp; SubQ Search are waitlist-only; pricing isn't transparent, so cost claims can't be checked.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent-2)">5 · We've seen this movie</b> — echoes of Magic.dev (2024): huge-context claims, limited follow-through.</div>
</div>

<!--
Five concrete reasons to stay skeptical. One: there's no paper — the architecture isn't peer-reviewed, and the site just says "paper coming soon." Two: the results haven't been independently reproduced by outside researchers. Three: there's a gap between the demo and the pitch — most benchmarks are run at one million tokens, while the headline sells twelve million. Four: it's not public — the API, the coding agent, and the search tool are all waitlist-only, and pricing isn't transparent, so even the cost claims can't be verified. And five: we've seen this movie before — it echoes Magic.dev back in 2024, which made similar huge-context claims that didn't translate into broad adoption. None of this means SubQ is fake. It means the burden of proof hasn't been met yet.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>The honest trade-offs</div>

<h1>What sparse attention can cost you</h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">It can miss connections</b> — if the router doesn't select the right tokens, the model never sees a relationship dense attention would have caught.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Overhead at short lengths</b> — picking tokens isn't free; below some context size, plain dense attention can be faster.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Recall is the real test</b> — "can it retrieve from anywhere in 12M?" is exactly where sparse methods historically struggle.</div>
</div>

<!--
And there are honest trade-offs to sparse attention in general. First, it can miss connections: if the routing doesn't select the right tokens, the model simply never sees a relationship that dense attention would have caught. Second, there's overhead at short lengths — choosing which tokens to attend to isn't free, so below a certain context size, plain dense attention can actually be faster. And third, recall is the real test: the hard question for any sparse method is "can it reliably retrieve information from anywhere in the full twelve million tokens?" — and that's historically exactly where sparse approaches have struggled. SubQ's strong needle-in-a-haystack scores are encouraging here, if they hold up independently.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>Status &amp; timeline</div>

<h1>When can you actually use it?</h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">Now</b> — private beta / waitlist; deploying with select <b>design partners</b>.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Later in 2026</b> — a broader lineup of models scaling from <b>2M up to 12M</b> tokens.</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">Products</b> — an API, <b>SubQ Code</b> (CLI coding agent), and <b>SubQ Search</b>.</div>
</div>

<!--
So when can you actually use it? Right now, it's private beta and waitlist only, deploying with a handful of select design partners. Later in 2026, the company says it'll release a broader lineup of models scaling from two million up to the full twelve million tokens. And the products are an API, SubQ Code — a command-line coding agent — and SubQ Search. Until that broadens out and the pricing is public, most of us are watching from the outside.
-->

---
class: glass-deck center
---

<div class="el-kicker"><span class="dot"></span>The verdict</div>

<div class="el-compare mt-4" style="max-width:1080px;margin-left:auto;margin-right:auto">
<div v-click class="el-compare-card yes">
<div class="badge"><span class="mk">✓</span>WHAT'S REAL</div>
<div class="el-body">a credible team, real funding, and a <b>legitimate architectural direction</b> (sub-quadratic attention) with <b>strong early retrieval benchmarks</b>.</div>
</div>
<div v-click class="el-compare-card no">
<div class="badge"><span class="mk">?</span>WHAT'S UNPROVEN</div>
<div class="el-body">the <b>1000× / 12M / frontier</b> headline — no paper, no independent reproduction, not yet public.</div>
</div>
</div>

<div v-click class="glass-dim mt-7" style="font-size:26px">verdict: <b style="color:var(--el-ink)">promising, not proven.</b> Treat the big numbers as a hypothesis to be tested.</div>

<!--
So, the verdict. What's real: a credible team, real funding, and a legitimate architectural direction — sub-quadratic attention — backed by genuinely strong early retrieval benchmarks. What's unproven: the headline itself — the thousand-times, twelve-million-token, frontier claim — because there's no paper, no independent reproduction, and no public access yet. Put simply: promising, not proven. Treat the big numbers as a hypothesis to be tested, not a fact to repeat.
-->

---
class: glass-deck
---

<div class="el-kicker"><span class="dot"></span>What to watch for</div>

<h1>How you'll know it's the real deal</h1>

<div class="mt-7 flex flex-col gap-3" style="max-width:1000px">
<div v-click class="glass-card"><b style="color:var(--el-accent)">1.</b> the <b>technical paper</b> drops — and survives scrutiny</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">2.</b> <b>independent labs reproduce</b> the 12M retrieval &amp; efficiency numbers</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">3.</b> <b>public access + real pricing</b> let anyone test the cost claim</div>
<div v-click class="glass-card"><b style="color:var(--el-accent)">4.</b> third-party long-context evals (not the vendor's) confirm recall at <b>full 12M</b></div>
</div>

<!--
So how will you know if it's the real deal? Watch for four things. One: the technical paper actually drops — and survives scrutiny. Two: independent labs reproduce the twelve-million-token retrieval and efficiency numbers. Three: public access and real pricing arrive, so anyone can test the cost claim for themselves. And four: third-party long-context evaluations — not the vendor's own — confirm that recall holds at the full twelve million. Hit those four, and SubQ goes from hype to history. Until then, file it under "watch closely."
-->

---
class: glass-deck center
---

<div class="glass-kinetic" style="font-size:46px">Breakthrough or hype?<br><span style="color:var(--el-accent)">You decide.</span></div>

<div v-click class="glass-card mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div style="font-size:26px"><b style="color:var(--el-accent-2)">Your call 👇</b> Would you trust a 12M-token model with <b>no paper yet</b> — or wait for independent proof? <b>Drop your take in the comments.</b></div>
</div>

<div v-click class="glass-dim mt-7" style="font-size:26px"><ph-thumbs-up-fill style="color:var(--el-accent)" /> if this cut through the hype for you, <b style="color:var(--el-ink)">like &amp; subscribe</b> — I break down every big AI claim like this</div>

<!--
So — breakthrough, or hype? Honestly, you decide. Here's the question for you: would you trust a twelve-million-token model that doesn't even have a paper out yet, or would you wait for independent proof before betting a project on it? Drop your take in the comments — I read them. And if this video cut through the launch-week hype for you, hit like and subscribe, because I break down every big AI claim exactly like this — what's real, and what's just a press release. See you in the next one.
-->
