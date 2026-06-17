---
theme: default
title: Tokenization — How AI Reads Your Words
info: |
  ## Tokenization — How AI Reads Your Words
  Warm "notebook-paper" deck: what tokens are, how the splitter decides,
  text → numbers, and why tokens explain pricing, context limits and
  the strawberry problem. Style: theme/presentation_design_spec.md
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 6min
---

<div class="text-center">
  <h1 class="text-4xl">How does AI <span class="paper-orange">read</span>?</h1>
  <div class="paper-dim mt-1">spoiler: it can't — not the way you do</div>
</div>

<div class="mt-10 flex items-center justify-center gap-3">
  <span class="paper-chip pale text-base">"The cat sat on the mat"</span>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="flex gap-1.5">
    <span class="paper-chip">The</span>
    <span class="paper-chip">·cat</span>
    <span class="paper-chip">·sat</span>
    <span class="paper-chip">·on</span>
    <span class="paper-chip">·the</span>
    <span class="paper-chip hot">·mat</span>
  </div>
</div>

<div v-click class="mt-10 text-center">
before a model can think, your text gets chopped into <b>tokens</b>
</div>

<!--
Narration (HOOK): You type a sentence. The AI never sees it. Before any "thinking"
happens, your words are chopped into little pieces called tokens — and almost
everything weird about AI starts right here.
-->

---
class: paper-deck
layout: center
---

# You are here

<div class="paper-pipe mt-10">
  <div class="paper-stage active"><div class="i"><ph-scissors /></div><div class="t">TOKENIZATION</div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-stage"><div class="i"><ph-squares-four /></div><div class="t">EMBEDDINGS</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-stage lav"><div class="i"><ph-graph /></div><div class="t">TRANSFORMER</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-stage sage"><div class="i"><ph-chart-bar /></div><div class="t">PROBABILITIES</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-stage"><div class="i"><ph-dice-five /></div><div class="t">SAMPLING</div></div>
</div>

<div v-click class="mt-10 flex items-center justify-center gap-3">
  <span class="paper-badge">1</span>
  <div class="text-left">
    <div class="font-bold">TOKENIZATION</div>
    <div class="paper-dim text-sm">Text → Pieces</div>
  </div>
</div>

<!--
Narration: Generating text is a five-stage pipeline — tokenization, embeddings,
the transformer, probabilities, sampling. Today is stage one: the splitter at
the front door. Everything downstream depends on what happens here.
-->

---
class: paper-deck
layout: center
---

# Tokens are not words

<div class="mt-8 flex items-center justify-center gap-3">
  <span class="paper-chip pale text-base">"unbelievable"</span>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="flex gap-1.5">
    <span class="paper-chip hot">un</span>
    <span class="paper-chip hot">believ</span>
    <span class="paper-chip hot">able</span>
  </div>
</div>

<div v-click class="mt-6 flex items-center justify-center gap-3">
  <span class="paper-chip pale text-base">"the"</span>
  <div class="paper-arrow hot"></div>
  <span class="paper-chip hot">the</span>
  <span class="paper-dim text-sm">one common word = one token</span>
</div>

<div v-click class="mt-10 text-center">
a token is a <b>chunk</b> — sometimes a word, sometimes a piece of one
</div>

<!--
Narration: A token is not a word. "Unbelievable" becomes three pieces — un,
believ, able. But "the" is so common it gets a token all to itself. Frequent
things stay whole; rare things get broken up. Why? That's the clever part.
-->

---
class: paper-deck
layout: center
---

# How does the splitter decide?

<div class="mt-10 grid grid-cols-2 gap-x-16 gap-y-8 max-w-3xl mx-auto">
  <div v-click class="paper-item">
    <span class="paper-badge">1</span>
    <div>
      <div class="tt">Trained on mountains of text</div>
      <div class="st">long before the model ever sees your input</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">2</span>
    <div>
      <div class="tt">Counts the most common chunks</div>
      <div class="st">pairs that appear together get merged — again and again</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">3</span>
    <div>
      <div class="tt">Common words → one token</div>
      <div class="st">"the", "and", "hello" earn their own slot</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">4</span>
    <div>
      <div class="tt">Rare words → several pieces</div>
      <div class="st">names, typos and code get stitched from parts</div>
    </div>
  </div>
</div>

<!--
Narration: The splitter isn't hand-written — it's learned. Scan a mountain of
text, find the two characters that appear together most, glue them into one
chunk. Repeat thousands of times. Common words earn their own token; rare
words get assembled from spare parts. That's byte-pair encoding — frequency
decides everything.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-stat">~100,000</div>
  <div class="mt-2 text-lg">tokens in the whole vocabulary</div>
</div>

<div v-click class="mt-8 flex flex-col items-center gap-1.5">
  <div class="flex gap-1.5">
    <span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span>
  </div>
  <div class="flex gap-1.5 ml-6">
    <span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip hot">the</span><span class="paper-chip">...</span><span class="paper-chip">...</span>
  </div>
  <div class="flex gap-1.5">
    <span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span><span class="paper-chip">...</span>
  </div>
</div>

<div v-click class="mt-8 text-center paper-dim text-sm">
every text ever written — built from one fixed menu · Llama 3's menu has 128,000 entries
</div>

<!--
Narration: The menu is fixed. Around a hundred thousand chunks — that's it.
Every email, every poem, every line of code the model reads or writes is
assembled from this one fixed menu. Llama 3's has a hundred and twenty-eight
thousand entries. Nothing outside the menu exists.
-->

---
class: paper-deck
layout: center
---

# Then the words disappear

<div class="mt-8 flex items-center justify-center gap-3">
  <div class="flex gap-1.5">
    <span class="paper-chip">The</span>
    <span class="paper-chip">·cat</span>
    <span class="paper-chip">·sat</span>
  </div>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="paper-box active px-5"><span class="paper-mono font-bold">TOKENIZER</span></div>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="flex gap-1.5">
    <span class="paper-chip pale">464</span>
    <span class="paper-chip pale">8415</span>
    <span class="paper-chip pale">7731</span>
  </div>
</div>

<div v-click class="mt-8 text-center">
  <span class="paper-pill">from here on, the model only sees numbers</span>
</div>

<div v-click class="mt-6 text-center">
each chunk swaps for its <b>ID number</b> — your sentence is now a list of integers
</div>

<!--
Narration: Final step — every chunk on the menu has a number. "The" is four
sixty-four. "Cat" is eighty-four fifteen. Your sentence becomes a list of
integers, and the words are gone. The model never sees letters again — only
IDs. Which explains some very strange behavior…
-->

---
class: paper-deck
layout: center
---

# Why you should care

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-coins /></span>
    <div class="text-left"><b>Pricing</b> is per token — <span class="paper-dim">"unbelievable" costs 3× more than "the"</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-ruler /></span>
    <div class="text-left"><b>Context limits</b> are token counts — <span class="paper-dim">128k tokens ≈ 96k words, not characters</span></div>
  </div>
  <div v-click class="paper-box active flex items-center gap-4">
    <span class="paper-badge"><ph-text-aa /></span>
    <div class="text-left">why models miscount the r's in <b>"strawberry"</b> — <span class="paper-dim">it sees chunks like <span class="paper-mono">str·aw·berry</span>, never letters</span></div>
  </div>
</div>

<!--
Narration: Why care? Three reasons. API pricing is per token — wordy prompts
literally cost more. Context windows are measured in tokens, not pages. And
the famous strawberry problem — ask a model to count the r's and it stumbles,
because it never sees letters. It sees chunks. You can't count what you can't
see.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe">
    <div class="paper-stage active"><div class="i">✂️</div><div class="t">TOKENIZATION</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-stage"><div class="i">🔢</div><div class="t">EMBEDDINGS</div></div>
    <div class="paper-arrow"></div>
    <div class="paper-stage lav"><div class="i">🕸️</div><div class="t">TRANSFORMER</div></div>
  </div>
  <h1 class="mt-10">Every word you type gets <span class="paper-orange">chopped</span> first <ph-scissors class="pi paper-orange" /></h1>
  <div class="paper-dim mt-2">tokens in, numbers out — that's stage one</div>
  <div v-click class="mt-8">
    <span class="paper-pill">next: how numbers learn meaning — embeddings <ph-squares-four class="pi" /></span>
  </div>
</div>

<!--
Narration: So that's tokenization — your words chopped into chunks from a fixed
menu, then swapped for numbers. But a list of numbers has no meaning yet. How
does 8415 come to "mean" cat? That's stage two — embeddings — next time.
-->
