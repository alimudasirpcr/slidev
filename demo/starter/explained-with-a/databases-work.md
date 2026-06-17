---
theme: default
title: How Databases & Indexes Work — Explained With a Library
info: |
  ## How Databases & Indexes Work — Explained With a Library
  Paper-theme episode of "Explained With a ___": full table scans, indexes,
  the query engine, locks & transactions, replicas — one library analogy,
  warm notebook-paper slides.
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
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l">"find me <b>one book</b>"</div></div>
  <div v-click class="paper-arrow hot"></div>
  <div v-click class="paper-actor"><div class="e"><ph-books /></div><div class="l"><b>5,000,000</b> books</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-lightning /></div><div class="l">found in <b>0.002s</b></div></div>
</div>

<div v-click class="mt-10 text-center">
  <h1 class="text-4xl">How <span class="paper-orange">databases</span> actually work</h1>
  <div class="paper-dim mt-1">explained with a <b>library</b> <ph-books class="pi paper-orange" /> — one analogy, no jargon</div>
</div>

<!--
Narration (HOOK — ~45s, standalone): Imagine you walk up to a desk and ask for one
specific book… in a library holding five million. And the answer comes back in two
milliseconds. That's not luck — databases pull this trick off billions of times a day.
How? A database is just a very organized library — with the world's most efficient
librarian. Let's meet her.
-->

---
class: paper-deck
layout: center
---

# The cast <ph-books class="pi paper-orange" />

<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l"><b>you</b> · the app asking</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-chalkboard-teacher /></div><div class="l"><b>librarian</b> · query engine</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-books /></div><div class="l"><b>shelves</b> · tables &amp; rows</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-cards /></div><div class="l"><b>card catalog</b> · the index</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
you never search the shelves yourself — <b>you ask the librarian</b> · every single time
</div>

<!--
Narration: Four characters. You — or really, your app — you only ask questions. The
librarian — that's the query engine; she does all the finding. The shelves — the data
itself: tables are sections, rows are books. And the card catalog — the index. Remember
that one; it's the hero of this video. The rule: you never search the shelves yourself.
You ask the librarian. Every single time.
-->

---
class: paper-deck
layout: center
---

# No catalog? Walk every shelf

<div class="mt-4 text-center">
  <span class="paper-chip pale text-base">"any books by Tolkien?"</span>
</div>

<div class="paper-pipe mt-7 gap-2">
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> A</div>
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> B</div>
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> C</div>
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> D</div>
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> E</div>
  <div class="paper-box px-4 py-2"><ph-books class="pi" /> F</div>
</div>

<div v-click class="mt-6 text-center paper-dim">
<ph-person-simple-walk class="pi paper-orange" /> aisle 1… aisle 2… aisle 3… — checking <b>every single book</b>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-stat" style="font-size:2.7rem">5,000,000</span>
  <div class="mt-1">books checked — to find <b>12</b></div>
</div>

<div v-click class="mt-6 text-center">
that's a <b>full table scan</b> — fine for 50 books · death for 5 million
</div>

<!--
Narration: First question: any books by Tolkien? Imagine the library has NO catalog.
The librarian has exactly one option — start at aisle one and check every… single…
book. Five million books checked, to find twelve. And she does it all again for the
next question. That's a full table scan. For fifty books, fine. For five million, it's
death — and it's exactly what your database does on any column without an index.
-->

---
class: paper-deck
layout: center
---

# The catalog card <ph-cards class="pi paper-orange" />

<div class="mt-6 flex justify-center">
  <div class="paper-card text-left paper-mono text-sm">
    <div class="paper-dim text-xs">CARD CATALOG · AUTHORS · A→Z</div>
    <div class="mt-1 font-bold">TOLKIEN, J.R.R.</div>
    <div>→ Aisle <b>12</b> · Shelf <b>3</b></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-stat" style="font-size:3.4rem">23</span>
  <div class="mt-1">card flips — instead of <b>5,000,000</b> books</div>
</div>

<div v-click class="mt-4 text-center paper-dim text-sm">
the cards are sorted — every flip cuts the stack in half · 23 halvings beat 5 million
</div>

<div v-click class="mt-5 text-center">
an index is a <b>sorted shortcut</b> straight to the shelf
</div>

<!--
Narration: Now give her a card catalog, sorted by author. One card: Tolkien — aisle
twelve, shelf three. She walks straight there. Here's the magic number: twenty-three.
Not five million — twenty-three card flips. Because the cards are sorted, every flip
cuts the remaining stack in half. Half of five million, half again… twenty-three
halvings and you're done — that's binary search. And that's all an index is: a sorted
shortcut straight to the shelf. The single biggest speed lever a database has.
-->

---
class: paper-deck
layout: center
---

# But the catalog isn't free

<div class="mt-9 grid grid-cols-2 gap-x-14 gap-y-7 max-w-3xl mx-auto">
  <div v-click class="paper-item">
    <span class="paper-badge">1</span>
    <div>
      <div class="tt">Every new book = filing work</div>
      <div class="st">each write updates every catalog — inserts get slower</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">2</span>
    <div>
      <div class="tt">Cabinets take floor space</div>
      <div class="st">indexes are real structures on real disk</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">3</span>
    <div>
      <div class="tt">One catalog per question</div>
      <div class="st">the author catalog can't find "all red covers"</div>
    </div>
  </div>
  <div v-click class="paper-item">
    <span class="paper-badge">4</span>
    <div>
      <div class="tt">Too many catalogs = slow library</div>
      <div class="st">she spends all day filing instead of fetching</div>
    </div>
  </div>
</div>

<div v-click class="mt-9 text-center">
index what you <b>search often</b> — not everything
</div>

<!--
Narration: So why not index everything? Because the catalog isn't free. One: every new
book means filing work — every write has to update every catalog, so inserts get slower
with each index you add. Two: cabinets take floor space — indexes live on real disk.
Three: one catalog answers one kind of question — the author catalog is useless for
"all books with red covers." And four: too many catalogs and the librarian spends her
whole day filing cards instead of fetching books. The rule: index what you search
often. Not everything.
-->

---
class: paper-deck
layout: center
---

# You say WHAT — she decides HOW

<div class="mt-5 text-center">
  <span class="paper-chip pale">SELECT * FROM books WHERE author = 'Tolkien'</span>
  <div class="paper-dim text-sm mt-2">a query is a request slip <ph-receipt class="pi" /> — it never says how to find anything</div>
</div>

<div v-click class="paper-pipe mt-7 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-chalkboard-teacher /></div><div class="l">the librarian <b>weighs her options</b></div></div>
  <div class="paper-arrow"></div>
  <div class="flex flex-col gap-2 text-left">
    <div class="paper-box text-sm px-4 py-2"><ph-person-simple-walk class="pi" /> walk every shelf · <span class="paper-dim">5,000,000 checks</span></div>
    <div class="paper-box active text-sm px-4 py-2"><ph-cards class="pi paper-orange" /> use the catalog · <span class="paper-dim">23 flips</span></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">her route choice = the query plan</span>
</div>

<div v-click class="mt-5 text-center">
when she picks the slow path — missing catalog, stale notes — <b>that's why your app crawls</b>
</div>

<!--
Narration: Notice what your question looks like. SELECT star FROM books WHERE author
equals Tolkien. It's a request slip — it says WHAT you want, never HOW to find it. The
HOW is the librarian's job: for every slip she weighs her options — walk the shelves,
five million checks, or use the catalog, twenty-three flips. Her chosen route is the
query plan. Usually she's brilliant. But when the catalog is missing — or her notes
about the shelves are stale — she picks the slow path. And that is why your app crawls.
-->

---
class: paper-deck
layout: center
---

# Two hands, one book

<div class="paper-pipe mt-8 gap-6">
  <div class="paper-actor"><div class="e"><ph-hand-grabbing /></div><div class="l">reader #1 · "I need it!"</div></div>
  <div class="paper-actor hot"><div class="e"><ph-book /></div><div class="l">the <b>last copy</b></div></div>
  <div class="paper-actor"><div class="e"><ph-hand-grabbing style="transform: scaleX(-1)" /></div><div class="l">reader #2 · "no, I do!"</div></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-chip pale"><ph-lock class="pi" /> checked out to #1 — #2 waits</span>
  <div class="paper-dim text-sm mt-2">she hands it to ONE person at a time — that's a lock</div>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="paper-box text-sm text-left px-5">
    <span class="paper-mono font-bold"><ph-clipboard-text class="pi paper-orange" /> CHECKOUT SLIP</span> · 3 books<br>
    <span class="paper-dim">all three together — or none at all</span>
  </div>
</div>

<div v-click class="mt-6 text-center">
<b>locks</b> stop the fights · <b>transactions</b> keep the all-or-nothing promise
</div>

<!--
Narration: New problem: two readers, one last copy — both grab at once. Who wins? The
librarian's rule: one at a time. She checks it out to reader one; reader two waits.
That's a lock — it's how two people never overwrite each other's changes. And for
bigger promises there's the checkout slip: three books, all together or none at all.
If book two is missing, the whole checkout is cancelled — never half. Locks stop the
fights. Transactions keep the all-or-nothing promise — banks move money on exactly this.
-->

---
class: paper-deck
layout: center
---

# The library gets famous <ph-copy class="pi paper-orange" />

<div class="paper-pipe mt-9 gap-4">
  <div class="paper-actor hot"><div class="e"><ph-bank /></div><div class="l">the <b>original</b> · all new books arrive here</div></div>
  <div v-click class="paper-pipe gap-4">
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-buildings /></div><div class="l">photocopy branch · <b>read here</b></div></div>
    <div class="paper-actor"><div class="e"><ph-buildings /></div><div class="l">photocopy branch · <b>read here</b></div></div>
  </div>
</div>

<div v-click class="mt-8 text-center paper-dim">
the photocopies run a few seconds late — <b>replication lag</b>
</div>

<div v-click class="mt-4 text-center">
writes go to <b>one</b> original · reads spread across <b>many</b> copies
</div>

<!--
Narration: Last problem: the library gets famous — one building can't serve a million
readers. So you photocopy it. New books still arrive at exactly one place — the
original. But branch copies open everywhere, and all the reading happens there. One
catch: the photocopies arrive a few seconds late. Read a branch right after a write
and you might see yesterday's page — that's replication lag. This is read replicas —
and it's how every big site survives its own traffic.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-books class="pi paper-orange" /> shelves <span class="paper-dim">= tables &amp; rows</span></div>
    <div><ph-person-simple-walk class="pi paper-orange" /> walking every shelf <span class="paper-dim">= full table scan</span></div>
    <div><ph-cards class="pi paper-orange" /> catalog card <span class="paper-dim">= index</span></div>
    <div><ph-chalkboard-teacher class="pi paper-orange" /> librarian <span class="paper-dim">= query engine</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-receipt class="pi paper-orange" /> request slip <span class="paper-dim">= SQL query</span></div>
    <div><ph-map-trifold class="pi paper-orange" /> her route choice <span class="paper-dim">= query plan</span></div>
    <div><ph-lock class="pi paper-orange" /> one reader at a time <span class="paper-dim">= lock</span></div>
    <div><ph-clipboard-text class="pi paper-orange" /> all-or-nothing slip <span class="paper-dim">= transaction</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-copy class="pi paper-orange" /> photocopies <span class="paper-dim">= replicas</span></div>
      <div><ph-timer class="pi paper-orange" /> copies running late <span class="paper-dim">= replication lag</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot it as it fills in. The shelves are your tables and
rows, walking them all is a full table scan, the catalog card is the index, and the
librarian is the query engine. (click) Your request slip is the SQL query, her route
choice is the query plan, one-reader-at-a-time is a lock, and the all-or-nothing slip
is a transaction. (click) And the photocopies — replicas, running a few seconds late:
replication lag. One card, the whole video.
-->

---
class: paper-deck
layout: center
---

# Catch her walking the shelves

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 580px">
  <div class="paper-orange font-bold">$ EXPLAIN SELECT * FROM books WHERE author = 'Tolkien';</div>
  <div class="paper-dim mt-1">Seq Scan on books <span class="font-bold">(cost=0.00..93450)</span> <span class="paper-orange">← walking every shelf</span></div>
  <div v-click class="mt-3 font-bold">$ CREATE INDEX ON books (author);</div>
  <div v-click class="paper-dim mt-1">Index Scan using books_author_idx <span class="font-bold">(cost=0.00..8.44)</span> <span class="paper-orange">← the catalog card</span></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">run EXPLAIN on your slowest query — it confesses</span>
</div>

<!--
Narration (BONUS — ~50s): One more for the people who stayed — you can catch your own
database walking the shelves. Put EXPLAIN in front of any query. See "Seq Scan"? That's
her admitting she checked every book — look at that cost. Now build the catalog: CREATE
INDEX on books, author. One line. Run it again: Index Scan — cost down from
ninety-three thousand to eight. Same data, same query, ten thousand times cheaper. Run
EXPLAIN on your slowest query tonight. It will confess exactly where the catalog is missing.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-receipt /></div><div class="l">the slip</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-chalkboard-teacher /></div><div class="l">the librarian</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-cards /></div><div class="l">the card</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-book /></div><div class="l">the book</div></div>
  </div>
  <h1 class="mt-8">Every query is a librarian on a mission <ph-books class="pi paper-orange" /></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which tech mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">next: what is Git, really — <b>the time machine</b> <ph-clock-counter-clockwise class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So that's a database — shelves, a catalog, one brilliant librarian. Now you
know exactly what she's doing in those two milliseconds. Drop a comment with the next
tech mystery I should explain — I read every one. Like, subscribe — and next time: what
Git really is. A time machine. See you there.
-->
