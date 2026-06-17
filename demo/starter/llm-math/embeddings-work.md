---
theme: default
title: What Vector Embeddings Are — Explained With a Supermarket
info: |
  ## What Vector Embeddings Are — Explained With a Supermarket
  Paper-theme episode of "Explained With a ___" (Season 2, E4): embeddings as
  shelf addresses, distance as similarity, king − man + woman = queen as
  walking the aisles, training as the shelver — cliffhanger into semantic
  search (the librarian who shops the store for you).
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
  <div class="paper-actor"><div class="e"><ph-text-aa /></div><div class="l">a word you know: <b>"cat"</b></div></div>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="paper-chip paper-mono">[0.21, −1.30, 0.84, …]</div>
</div>

<div v-click class="mt-7 text-center">
that's not gibberish — it's an <b>address</b>
</div>

<div v-click class="mt-4 text-center paper-dim">
every word you know has a <b>shelf address</b> in the AI's supermarket
</div>

<div v-click class="mt-8 text-center">
  <h1 class="text-4xl">What vector <span class="paper-orange">embeddings</span> are</h1>
  <div class="paper-dim mt-1">explained with a <b>supermarket</b> <ph-shopping-cart class="pi paper-orange" /> — one analogy, no math degree</div>
</div>

<!--
Narration (HOOK — ~45s, standalone): Take a word you know. "Cat." Hand it to an AI, and
this is what it becomes: a long list of numbers. Most people see gibberish. But it's not
gibberish — it's an ADDRESS. Every word you know — every word — has a shelf address in
the AI's supermarket. And once you see the store, half of modern AI suddenly makes
sense. This is what vector embeddings are — explained with a supermarket.
-->

---
class: paper-deck
layout: center
---

# The cast <ph-shopping-cart class="pi paper-orange" />

<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-text-aa /></div><div class="l"><b>words</b> · the products</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-storefront /></div><div class="l"><b>the supermarket</b> · embedding space</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-map-pin /></div><div class="l"><b>shelf address</b> · the embedding</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-footprints /></div><div class="l"><b>walking the aisles</b> · vector math</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
in this store, <b>meaning decides the layout</b> — not the alphabet
</div>

<!--
Narration: Four pieces. Words — the products on the shelves. The supermarket itself —
that's embedding space, the AI's map of meaning. The shelf address — that list of
numbers, the embedding. And walking the aisles — doing math with meaning; you'll see
why that's not crazy in a minute. One rule for the whole store: meaning decides the
layout. Not the alphabet. Not categories someone invented. Meaning.
-->

---
class: paper-deck
layout: center
---

# The address is just numbers

<div class="mt-6 flex justify-center">
  <div class="paper-card text-left paper-mono text-sm">
    <div class="paper-dim text-xs">SHELF ADDRESS · "milk"</div>
    <div class="mt-1">aisle <b>4</b> · shelf <b>2</b> · slot <b>17</b></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip pale paper-mono">"cat" → [0.21, −1.30, 0.84, 0.07, −0.55, …]</span>
  <div class="paper-dim text-sm mt-2">same idea — just a much, much bigger store</div>
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-stat" style="font-size:3.2rem">1,536</span>
  <div class="mt-1">numbers in one address — your supermarket has 3 directions · <b>typical models range from ~500 to ~3,000</b></div>
</div>

<div v-click class="mt-5 text-center">
an embedding is a <b>shelf address written as numbers</b> — nothing more
</div>

<!--
Narration: Think about how a supermarket address works: aisle four, shelf two, slot
seventeen. Three numbers — and you can walk straight to the milk. An embedding is the
same idea, just a bigger store. "Cat" becomes a list of coordinates. How many? Depends
on the model — anywhere from around five hundred to three thousand. This one has fifteen
hundred thirty-six. Your supermarket has three directions — along the aisle, across, and
up. These stores have hundreds to thousands of directions of meaning. You can't picture
it — nobody can — but the math doesn't care. An embedding is a shelf address written as
numbers. Nothing more.
-->

---
class: paper-deck
layout: center
---

# Similar things, same aisle

<div class="paper-pipe mt-8 gap-10 items-start">
  <div class="paper-box active text-center px-5">
    <div class="text-xs font-bold mb-2" style="letter-spacing:.05em">PETS AISLE</div>
    <div class="flex gap-1.5"><span class="paper-chip hot">cat</span><span class="paper-chip">kitten</span><span class="paper-chip">puppy</span></div>
  </div>
  <div v-click class="paper-box text-center px-5">
    <div class="text-xs font-bold mb-2 paper-dim" style="letter-spacing:.05em">OFFICE AISLE · far away</div>
    <div class="flex gap-1.5"><span class="paper-chip">stapler</span><span class="paper-chip">tax form</span></div>
  </div>
</div>

<div v-click class="mt-8 text-center">
  <span class="paper-chip pale"><ph-ruler class="pi" /> close = similar meaning · far = unrelated</span>
</div>

<div v-click class="mt-5 text-center">
<b>distance is similarity</b> — that's the entire trick
</div>

<!--
Narration: Here's the layout rule in action. Cat, kitten, puppy — same aisle, shelved
centimeters apart, because they mean similar things. Stapler and tax form? Other end of
the store. And that gives you something powerful: a measuring tape. Want to know how
similar two words are? Don't ask a linguist. Measure the distance between their shelves.
Close means similar. Far means unrelated. Distance IS similarity — that's the entire
trick, and everything else in this video is built on it.
-->

---
class: paper-deck
layout: center
---

# Directions mean something

<div class="mt-8 paper-pipe gap-3">
  <span class="paper-chip text-base">king</span>
  <span class="paper-orange text-xl font-bold">−</span>
  <span class="paper-chip text-base">man</span>
  <span class="paper-orange text-xl font-bold">+</span>
  <span class="paper-chip text-base">woman</span>
  <div v-click class="paper-pipe gap-3">
    <div class="paper-arrow hot" style="width: 44px"></div>
    <span class="paper-chip hot text-base">queen</span>
  </div>
</div>

<div v-click class="mt-8 text-center paper-dim">
"minus man, plus woman" is a <b>direction in the store</b> — walk it from any shelf
</div>

<div v-click class="mt-5 text-center">
start at <b>Paris</b>, walk the same kind of aisle: − France + Japan → <b>Tokyo</b>
</div>

<div v-click class="mt-5 text-center paper-dim">
the training process bakes meaning into the <b>geometry itself</b> — similar operations produce similar moves, because the aisles learned to line up
</div>

<!--
Narration: Now the famous one — and in the supermarket it finally makes sense. Take the
shelf address of king. Subtract man. Add woman. Where do you land? On the shelf marked
queen. Because "minus man, plus woman" isn't algebra nonsense — it's a DIRECTION in the
store. A gender aisle, if you like. And it works from any shelf. Start at Paris,
subtract France, add Japan — you walk straight to Tokyo. The store didn't memorize
these facts. The training process bakes meaning into the geometry itself — similar
operations on words produce similar shelving moves, because the aisles learned to line
up. That's not magic. That's learned structure.
-->

---
class: paper-deck
layout: center
---

# Who shelves the store?

<div class="mt-9 grid grid-cols-2 gap-x-14 gap-y-7 max-w-3xl mx-auto">
  <div v-click class="paper-item">
    <span class="paper-badge">1</span>
    <div>
      <div class="tt">Reads everything ever written</div>
      <div class="st">before the store opens — that's training data</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">2</span>
    <div>
      <div class="tt">Watches the company words keep</div>
      <div class="st">"milk" keeps showing up near "breakfast", "cow", "cold"</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">3</span>
    <div>
      <div class="tt">Nudges the shelves, millions of times</div>
      <div class="st">neighbors in text slowly become neighbors in the store</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">4</span>
    <div>
      <div class="tt">Nobody hand-places a single word</div>
      <div class="st">the layout is learned, never designed</div>
    </div>
  </div>
</div>

<div v-click class="mt-4 text-center paper-dim text-sm">
every shared sentence nudges the shelves — <b>cat</b> near <b>kitten</b>? inch closer · <b>dog</b> near <b>puppy</b>? inch closer
</div>

<div v-click class="mt-9 text-center">
"you shall know a word by <b>the company it keeps</b>" — the store is built from context
</div>

<!--
Narration: So who decided cat goes next to kitten? Nobody — and that's the beautiful
part. The shelver is a training process. First, it reads everything ever written. Then
it watches the company each word keeps: "milk" keeps appearing near breakfast, cow,
cold. Every time two words share a sentence, their shelves get nudged a little closer.
Cat near kitten? Inch closer. Dog near puppy? Inch closer. Millions and millions of
tiny nudges — neighbors in text slowly become neighbors in the store. No human
hand-places a single word. There's an old linguistics line: "you shall know a word by
the company it keeps." Embeddings are that sentence, turned into a building.
-->

---
class: paper-deck
layout: center
---

# Not just words

<div v-click class="paper-pipe mt-9 gap-6">
  <div class="paper-actor"><div class="e"><ph-article /></div><div class="l">a whole <b>sentence</b></div></div>
  <div class="paper-actor"><div class="e"><ph-image /></div><div class="l">a <b>photo</b></div></div>
  <div class="paper-actor"><div class="e"><ph-music-note /></div><div class="l">a <b>song</b></div></div>
</div>

<div v-click class="mt-8 text-center">
a <b>photo of a cat</b> gets shelved next to the <b>word "cat"</b> — same store
</div>

<div v-click class="mt-4 text-center paper-dim">
anything with meaning can get an address — that's <b>multimodal</b>
</div>

<!--
Narration: And here's where it gets wild: the store doesn't only stock words. A whole
sentence can get one address. A photo. A song. And in the newest models they share the
SAME store — so a photo of a cat gets shelved right next to the word "cat." That's how
you can search your camera roll by typing "beach sunset" — the photo and the phrase are
neighbors. Anything with meaning can get an address. That's what multimodal means.
-->

---
class: paper-deck
layout: center
---

# This store runs half your apps

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-magnifying-glass /></span>
    <div class="text-left"><b>Search that gets you</b> — <span class="paper-dim">type "sneakers", match "running shoes" · the words differ, the shelves are neighbors</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-headphones /></span>
    <div class="text-left"><b>Music discovery</b> — <span class="paper-dim">love jazz piano? songs shelved nearby pick up artists you've never heard of</span></div>
  </div>
  <div v-click class="paper-box active flex items-center gap-4">
    <span class="paper-badge"><ph-files /></span>
    <div class="text-left"><b>"Chat with your docs"</b> — <span class="paper-dim">your PDFs get shelf addresses too · remember this one</span></div>
  </div>
</div>

<!--
Narration: Why care? Because this one idea — meaning as location — quietly runs half
your apps. Search that finds what you MEAN: type sneakers, match running shoes — the
words don't match, but the shelves are neighbors. Music discovery: love jazz piano? The
songs shelved nearby pick up artists you've never heard of — because their sound
neighbors yours. And every "chat with your documents" tool: your PDFs get shelf addresses
too. Remember that last
one — it's exactly where this series is headed.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-map-pin class="pi paper-orange" /> shelf address <span class="paper-dim">= embedding</span></div>
    <div><ph-storefront class="pi paper-orange" /> the supermarket <span class="paper-dim">= embedding space</span></div>
    <div><ph-list-numbers class="pi paper-orange" /> hundreds to thousands of directions <span class="paper-dim">= dimensions</span></div>
    <div><ph-ruler class="pi paper-orange" /> shelf distance <span class="paper-dim">= similarity</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-footprints class="pi paper-orange" /> walking an aisle <span class="paper-dim">= vector math</span></div>
    <div><ph-crown class="pi paper-orange" /> king − man + woman <span class="paper-dim">= analogy</span></div>
    <div><ph-brain class="pi paper-orange" /> the shelver <span class="paper-dim">= training</span></div>
    <div><ph-image class="pi paper-orange" /> photos &amp; songs too <span class="paper-dim">= multimodal</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-magnifying-glass class="pi paper-orange" /> finding what you mean <span class="paper-dim">= semantic search</span></div>
      <div><ph-chalkboard-teacher class="pi paper-orange" /> who shops it for you <span class="paper-dim">= next episode</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. The shelf address is the embedding,
the supermarket is embedding space, its hundreds to thousands of directions are the
dimensions, and shelf distance is similarity. (click) Walking an aisle is vector math,
king minus man plus woman is an analogy, the shelver is training, and photos-and-songs-
too is multimodal. (click) Finding what you mean — that's semantic search… and the one
who shops the store for you? That's the next episode. Stay for the bonus first.
-->

---
class: paper-deck
layout: center
---

# Get an address yourself

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 580px">
  <div class="paper-orange font-bold">$ embed("cat")</div>
  <div class="paper-dim mt-1">→ [0.0021, −1.3045, 0.8472, … ] <span class="paper-orange">← ~1,536 numbers, one shelf address</span></div>
  <div v-click class="mt-3 font-bold">$ similarity("cat", "kitten") <span class="paper-dim">→</span> 0.92 <span class="paper-orange">← same aisle</span></div>
  <div v-click class="paper-dim mt-1">$ similarity("cat", "tax form") → 0.11 <span class="paper-orange">← other end of the store</span></div>
  <div v-click class="paper-dim text-xs mt-2">below 0.5 → unrelated · above 0.7 → good match · most search apps use ~0.7 as a cutoff</div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">two calls — every modern AI app starts exactly here</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — you can get a shelf
address yourself, today. Every AI provider has an embeddings endpoint: send the word
"cat", get back the address — roughly fifteen hundred numbers, depending on the model.
Then the measuring tape: similarity of cat and kitten? Zero point nine two — same aisle.
That zero point nine two means they're on the same few shelves. Below zero point five,
things start feeling unrelated. Most search apps use around zero point seven as a
cutoff for "good match." Cat and tax form? Zero point one one — other end of the store.
That's it. Two calls. Every semantic search, every recommender, every chat-with-your-docs
app you've ever used starts exactly here.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-text-aa /></div><div class="l">a word</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-map-pin /></div><div class="l">an address</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-storefront /></div><div class="l">a neighborhood</div></div>
  </div>
  <h1 class="mt-8">Meaning has a <span class="paper-orange">geography</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which AI mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">next: what if a <b>librarian</b> could shop this supermarket for you? — semantic search <ph-magnifying-glass class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's an embedding: a word becomes an address, an address sits in a
neighborhood, and suddenly meaning has a geography. Drop a comment with the AI mystery
I should explain next — I read every one. And here's the cliffhanger: the store is
built… but who walks it for you? Next time: a librarian who understands what you MEAN,
shops the supermarket, and brings back exactly the right shelf. Semantic search. See
you there.
-->
