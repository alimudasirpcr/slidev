---
theme: default
title: Why AI Finds What You MEAN — Explained With a Librarian
info: |
  ## Why AI Finds What You MEAN — Explained With a Librarian
  Paper-theme episode of "Explained With a ___" (Season 2, E5): keyword vs
  semantic search, chunking, vector search and RAG — the librarian who shops
  E4's supermarket of meaning. The most practical episode: this is every
  "chat with your docs" product. Cliffhanger → E6 (the sentence-finisher).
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

<div class="mt-2 text-center">
  <span class="paper-chip pale text-base">"how do I get reimbursed for travel?"</span>
</div>

<div v-click class="paper-pipe mt-6 gap-4">
  <div class="paper-actor"><div class="e"><ph-magnifying-glass /></div><div class="l">keyword search · <b>0 results</b></div></div>
  <div class="paper-chip paper-mono">"reimbursed" — not found</div>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-chip hot"><ph-file-text class="pi" /> Expense_Policy.pdf</span>
  <span class="paper-dim text-sm"> ← the answer existed the whole time</span>
</div>

<div v-click class="mt-5 text-center">
the <b>words</b> didn't match — the <b>meaning</b> did
</div>

<div v-click class="mt-7 text-center">
  <h1 class="text-4xl">Why AI finds what you <span class="paper-orange">MEAN</span></h1>
  <div class="paper-dim mt-1">explained with a <b>librarian</b> <ph-chalkboard-teacher class="pi paper-orange" /> — one analogy, no jargon</div>
</div>

<!--
Narration (HOOK — ~45s, standalone): You search your company wiki: "how do I get
reimbursed for travel?" Zero results. You scroll, you rephrase, you give up — and ask
a colleague. Who sends you… a document that was there the whole time: the Expense
Policy. Search failed because the doc never contains the word "reimbursed." The words
didn't match. The MEANING did. Today: how AI search finds meaning instead of words —
and it comes down to one very good librarian.
-->

---
class: paper-deck
layout: center
---

# Two librarians, one library

<div class="paper-pipe mt-9 gap-6">
  <div class="paper-actor"><div class="e"><ph-chat-circle /></div><div class="l"><b>your question</b> · in your words</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-magnifying-glass /></div><div class="l"><b>old librarian</b> · matches exact words</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-chalkboard-teacher /></div><div class="l"><b>new librarian</b> · understands meaning</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-books /></div><div class="l"><b>the library</b> · your documents</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
same library, same books — <b>two very different librarians</b>
</div>

<!--
Narration: The cast. Your question — asked in YOUR words, not the document's. The old
librarian — she matches exact words, nothing more; you know her as Ctrl+F. The new
librarian — she actually understands what you're asking. And the library — your
documents: wikis, PDFs, meeting notes, contracts. Same library, same books. Two very
different librarians. Watch them take the same question.
-->

---
class: paper-deck
layout: center
---

# The old librarian <ph-magnifying-glass class="pi paper-orange" />

<div class="mt-5 text-center">
  <span class="paper-chip pale">"reimbursed?"</span>
</div>

<div v-click class="mt-6 text-center">
  <div class="paper-card text-left paper-mono text-sm mx-auto" style="max-width: 420px">
    <div class="paper-dim">scanning for the exact letters r-e-i-m-b-u-r-s-e-d…</div>
    <div class="mt-1 font-bold">matches found: <span class="paper-orange">0</span></div>
  </div>
</div>

<div v-click class="paper-pipe mt-6 gap-2">
  <span class="paper-chip">expense ≠ reimburse</span>
  <span class="paper-chip">travel ≠ trip</span>
  <span class="paper-chip">policy ≠ rules</span>
  <span class="paper-dim text-sm">← synonyms break her</span>
</div>

<div v-click class="mt-6 text-center">
keyword search matches <b>letters, not meaning</b> — great for exact IDs · terrible for questions
</div>

<!--
Narration: The old librarian first. You ask about being reimbursed. She doesn't think —
she scans. R-E-I-M-B-U-R-S-E-D, letter by letter, through every page. Zero matches.
Because the document says "expense," not "reimburse." Says "trip," not "travel."
Synonyms break her completely. That's keyword search: it matches letters, not meaning.
Brilliant when you know the exact string — an order number, an error code. Terrible
for questions asked like a human.
-->

---
class: paper-deck
layout: center
---

# The new librarian shops the supermarket <ph-storefront class="pi paper-orange" />

<div class="mt-5 text-center paper-dim">
remember the store? every document already has a <b>shelf address</b> — an embedding
</div>

<div v-click class="mt-6 text-center">
  <span class="paper-chip pale">"how do I get reimbursed?"</span>
  <span class="paper-orange font-bold mx-2">→</span>
  <span class="paper-chip paper-mono">[0.42, −0.81, 0.17, …]</span>
  <div class="paper-dim text-sm mt-2">your question gets an address too — <b>same store</b></div>
</div>

<div v-click class="paper-pipe mt-6 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-map-pin /></div><div class="l">she walks to <b>your question's shelf</b></div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-box active text-sm px-4 py-2">the <b>neighbors</b> are the answers</div>
</div>

<div v-click class="mt-7 text-center">
<b>semantic search</b> = find the shelves nearest to your question
</div>

<!--
Narration: Now the new librarian — and if you saw the supermarket video, you already
know her secret. Every document has a shelf address in the store of meaning: an
embedding. Her trick? Your QUESTION gets an address too. Same store, same coordinates.
Then she simply walks to your question's shelf — and looks at the neighbors. "Expense
policy" sits centimeters from "how do I get reimbursed," because they MEAN the same
thing. That's semantic search: find the shelves nearest to your question. No words
compared. Ever.
-->

---
class: paper-deck
layout: center
---

# Tear the books first <ph-scissors class="pi paper-orange" />

<div class="paper-pipe mt-7 gap-4">
  <div class="paper-actor"><div class="e"><ph-book /></div><div class="l">80-page handbook · <b>one address?</b></div></div>
  <div class="paper-chip">too blurry — it's about <b>everything</b></div>
</div>

<div v-click class="paper-pipe mt-6 gap-3">
  <div class="paper-arrow hot"></div>
  <span class="paper-chip">¶ vacation days</span>
  <span class="paper-chip hot">¶ expense policy</span>
  <span class="paper-chip">¶ remote work</span>
  <span class="paper-chip">¶ security rules</span>
</div>

<div v-click class="mt-6 text-center paper-dim">
each torn-out piece gets its <b>own shelf address</b> — now page 12 is findable on its own
</div>

<div v-click class="mt-4 text-center text-sm paper-dim">
<span class="paper-chip pale">chapters work · paragraphs work · size matters</span>
</div>

<div v-click class="mt-5 text-center">
that's <b>chunking</b> — tearing books into findable pieces
</div>

<!--
Narration: One problem before she can shelve anything. An eighty-page employee handbook
with ONE address? Where would it even go — it's about vacation AND expenses AND
security. One address for a whole book is too blurry to find anything. So the librarian
does something that sounds barbaric: she tears the book apart. Chapters, sections,
paragraphs — each piece gets its OWN shelf address. Now page twelve — the expense
policy — is findable all by itself. That's chunking: tearing books into findable
pieces. Every chat-with-your-docs product does this before anything else.
-->

---
class: paper-deck
layout: center
---

# The full walk

<div class="mt-6 text-center">
  <span class="paper-chip pale">"how do I get reimbursed for travel?"</span>
</div>

<div v-click class="paper-pipe mt-6 gap-3">
  <div class="paper-actor hot"><div class="e"><ph-chalkboard-teacher /></div><div class="l">walks the aisles</div></div>
  <div class="paper-arrow hot"></div>
  <div class="flex flex-col gap-2 text-left">
    <span class="paper-chip hot paper-mono">¶ expense policy · 0.89</span>
    <span class="paper-chip paper-mono">¶ travel request form · 0.81</span>
    <span class="paper-chip paper-mono">¶ per-diem rates · 0.77</span>
  </div>
</div>

<div v-click class="mt-6 text-center paper-dim">
the <b>nearest shelves</b> to your question — ranked by distance
</div>

<div v-click class="mt-4 text-center text-xs paper-dim">
<span class="paper-chip pale">above 0.75: reliable · below: check if the docs have the answer</span>
</div>

<div v-click class="mt-5 text-center">
found by <b>meaning</b> — with <b>zero shared words</b>
</div>

<!--
Narration: Put it together — the full walk. Your question gets its address. The
librarian walks the aisles to that exact spot and pulls the three nearest shelves:
the expense policy, distance zero-point-eight-nine. The travel request form. The
per-diem table. Ranked by closeness — that's the similarity score from the supermarket
video doing its job. Look at what just happened: the right documents, found by meaning,
with ZERO shared words between your question and the answer.
-->

---
class: paper-deck
layout: center
---

# She answers FROM the books

<div class="mt-5 text-center paper-dim">
she could dump 3 chunks on your desk… <b>that's homework, not an answer</b>
</div>

<div v-click class="paper-pipe mt-6 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-book-open /></div><div class="l">books open <b>on the desk</b></div></div>
  <div class="paper-arrow hot"></div>
  <div class="paper-actor"><div class="e"><ph-quotes /></div><div class="l">she writes the answer <b>from them</b></div></div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="paper-card text-left text-sm" style="max-width: 480px">
    "File form <b>T-4</b> within 30 days, attach receipts over $25."
    <div class="paper-dim paper-mono text-xs mt-2">[source: Expense_Policy.pdf · page 12]</div>
  </div>
</div>

<div v-click class="mt-6 text-center">
retrieve first, <b>then</b> generate from what was retrieved — that's <b>RAG</b>
</div>

<!--
Narration: She could just dump three chunks on your desk — here, read these. That's
homework, not an answer. So the good librarian does one more thing: she opens the books
on the desk and writes your answer FROM them — quoting the page. "File form T-4 within
thirty days, attach receipts over twenty-five dollars. Source: expense policy, page
twelve." That pattern has a name: RAG — retrieval-augmented generation. Retrieve the
right pages first, THEN generate the answer from exactly those pages. Every
chat-with-your-docs product you've ever used is this librarian.
-->

---
class: paper-deck
layout: center
---

# Why the desk matters

<div class="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-files /></span>
    <div class="text-left"><b>Your private docs</b> — <span class="paper-dim">the AI never trained on your contracts · the desk brings them in</span></div>
  </div>
  <div v-click class="paper-box flex items-center gap-4">
    <span class="paper-badge"><ph-clock /></span>
    <div class="text-left"><b>Fresh information</b> — <span class="paper-dim">yesterday's meeting notes work instantly · no retraining</span></div>
  </div>
  <div v-click class="paper-box active flex items-center gap-4">
    <span class="paper-badge"><ph-shield-check /></span>
    <div class="text-left"><b>Receipts</b> — <span class="paper-dim">answers cite their pages · much harder to make things up</span></div>
  </div>
</div>

<!--
Narration: Why is answer-from-the-open-books such a big deal? Three reasons. One: your
private documents. The AI never trained on your contracts or your wiki — the desk
brings them in. Two: freshness. Yesterday's meeting notes are searchable today — no
retraining, just a new book on the shelf. And three — the big one: receipts. When the
answer must come from pages on the desk, with citations, it's much harder for the AI
to make things up. Hold that thought… it's about to matter.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-magnifying-glass class="pi paper-orange" /> matching exact words <span class="paper-dim">= keyword search</span></div>
    <div><ph-chalkboard-teacher class="pi paper-orange" /> the understanding librarian <span class="paper-dim">= semantic search</span></div>
    <div><ph-map-pin class="pi paper-orange" /> shelf address <span class="paper-dim">= embedding</span></div>
    <div><ph-scissors class="pi paper-orange" /> tearing the books <span class="paper-dim">= chunking</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-footprints class="pi paper-orange" /> nearest shelves <span class="paper-dim">= vector search · top-k</span></div>
    <div><ph-books class="pi paper-orange" /> the whole library <span class="paper-dim">= vector database</span></div>
    <div><ph-book-open class="pi paper-orange" /> answering from open books <span class="paper-dim">= RAG</span></div>
    <div><ph-quotes class="pi paper-orange" /> page citations <span class="paper-dim">= grounding</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-storefront class="pi paper-orange" /> the supermarket <span class="paper-dim">= last episode</span></div>
      <div><ph-chats-circle class="pi paper-orange" /> the voice answering <span class="paper-dim">= next episode</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. Matching exact words is keyword
search, the understanding librarian is semantic search, the shelf address is an
embedding, and tearing the books is chunking. (click) The nearest shelves are vector
search — top-k, the whole library is a vector database, answering from open books is
RAG, and page citations are grounding. (click) The supermarket was last episode… and
the voice doing the answering? Next episode. Bonus first.
-->

---
class: paper-deck
layout: center
---

# Build her in four lines

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 590px">
  <div><span class="paper-orange font-bold">$ chunks = split(handbook.pdf)</span> <span class="paper-dim">← tear the book</span></div>
  <div class="mt-1"><span class="paper-orange font-bold">$ store(embed(chunks))</span> <span class="paper-dim">← shelve every piece</span></div>
  <div v-click class="mt-3">$ ask("how do I get reimbursed?")</div>
  <div v-click class="paper-dim mt-1">→ top match: expense-policy ¶12 (0.89)<br>→ "File form T-4 within 30 days…" [p.12]</div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">that's the entire "chat with your docs" industry — four lines</span>
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — you can build this
librarian yourself, and it's shockingly small. Line one: split the handbook into
chunks — tear the book. Line two: embed and store them — shelve every piece. That's
the setup, done once. Then every question: get the question's address, find the
nearest chunks, and answer from them — with the page attached. Billion-dollar
products, four lines of logic. The hard part was never the code — it was the idea of
the store. And you already know the store.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-chat-circle /></div><div class="l">your question</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-map-pin /></div><div class="l">its shelf</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-book-open /></div><div class="l">open books</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-quotes /></div><div class="l">a cited answer</div></div>
  </div>
  <h1 class="mt-8">She doesn't match your words — she <span class="paper-orange">understands</span> them</h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which AI mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">and the voice doing the answering? it only knows <b>ONE game</b>… <ph-chats-circle class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's the librarian: your question gets an address, she walks to its
shelf, opens the right books on the desk, and hands you a cited answer. She doesn't
match your words — she understands them. Drop a comment with the AI mystery I should
explain next — I read every one. And the cliffhanger: the voice that writes that final
answer — the one doing the talking? It only knows ONE game. One. And once you know the
game, you'll never read AI text the same way again. Next time: how LLMs actually work.
See you there.
-->
