---
theme: default
title: "System Design Interview · Part 2 — Data & Storage"
info: |
  ## System Design Interview · Part 2 — Data & Storage
  System Design Explained — interview special (2 of 5).
  Five most-asked data & storage interview questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
class: signal-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="el-kicker"><span class="dot"></span>System Design Interview · Part 2 of 5</div>

<div class="sig-display sig-pop mt-4">Part 2<br><span class="sig-orange">Data &amp; Storage</span></div>

<div class="sig-sub mt-6">the 5 most-asked system-design questions — easy → expert. can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="sig-chip good">1 · very easy</span>
  <span class="sig-chip">2 · easy</span>
  <span class="sig-chip warm">3 · medium</span>
  <span class="sig-chip hot">4 · hard</span>
  <span class="sig-chip" style="border-color:var(--sig-bad);color:var(--sig-bad)">5 · very hard</span>
</div>

<!--
Welcome to Part two of the System Design interview pack: data and storage. Same rules as before — these are five of the most-asked questions about how systems actually store and manage data, climbing from very easy to genuinely hard. One slide is the question, the next is the answer — so when you see a question, pause and answer it out loud before I reveal it. The first three are warm-ups most candidates can handle. The last two are where mid-level and senior split. Let's go.
-->

---
class: signal-deck center
---

<div class="sig-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="sig-display mt-8"><span class="sig-orange">SQL</span> vs <span class="sig-orange">NoSQL</span> —<br>when do you use which?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy — and one of the most common opening questions in any data interview. SQL versus NoSQL: when do you use which? Pause here and answer it out loud before I show the answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>SQL = structured + relations · NoSQL = flexible + scale</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="sig-card hot">
    <div class="hd"><ph-table-fill style="color:var(--sig-orange)" /> SQL / relational</div>
    <div style="font-size:26px; line-height:1.45">fixed schema, JOINs, ACID — best for <b>structured data &amp; transactions</b> (orders, payments)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><ph-stack-fill style="color:var(--sig-good)" /> NoSQL</div>
    <div style="font-size:26px; line-height:1.45">document / key-value / wide-column / graph — flexible schema, <b>scales horizontally</b> — best for huge scale &amp; varied data</div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> it's about access patterns, not "which is better" — many systems use both</span>
</div>

<!--
The answer. SQL — relational databases — have a fixed schema, support JOINs across tables, and give you ACID transactions. They're the best choice for structured data and anything transactional: orders, payments, anything where correctness matters. NoSQL is a family — document stores, key-value stores, wide-column, graph databases. They have a flexible schema and are built to scale horizontally across many machines, which makes them best for huge scale and varied or loosely-structured data. The point that earns the mark: it's not about which is better — it's about your access patterns. And in practice, most real systems use both: SQL for the transactional core, NoSQL where they need scale or flexibility.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="sig-display mt-8">What is a database <span class="sig-orange">index</span>,<br>and why does it speed up reads?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What is a database index, and why does it speed up reads? This one comes up in almost every backend interview. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>A sorted lookup structure — fast reads, slower writes</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="sig-card good">
    <div class="hd"><ph-magnifying-glass-fill style="color:var(--sig-good)" /> why reads get fast</div>
    <div style="font-size:24px; line-height:1.4">an index (usually a <b>B-tree</b>) finds rows without scanning the whole table — roughly <b>O(log n)</b> vs <b>O(n)</b></div>
  </div>
  <div class="sig-card warm">
    <div class="hd"><ph-pencil-simple-fill style="color:var(--sig-amber)" /> the cost</div>
    <div style="font-size:24px; line-height:1.4">every <b>write</b> must also update the index — and indexes take up <b>space</b></div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="sig-chip"><ph-info-fill /> index the columns you filter / sort / join on — not every column</span>
</div>

<!--
The answer. A database index is a sorted lookup structure — usually a B-tree — that lets the database find the rows you want without scanning the entire table. That's the whole win: it turns a full table scan, which is order-n, into a roughly order-log-n lookup. On a million-row table that's the difference between checking a million rows and checking about twenty. But it isn't free. Every write — every insert, update, delete — now has to update the index too, so writes get a little slower, and the index itself takes up disk space. The one-liner interviewers want: index the columns you actually filter, sort, or join on — not every column, because over-indexing just slows your writes down.
-->

---
class: signal-deck center
---

<div class="sig-chip warm" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="sig-display mt-8">What is <span class="sig-orange">replication</span>, and sync<br>vs async — what's the difference?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. What is replication, and what's the difference between synchronous and asynchronous replication? This is where data interviews start filtering. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Copy data to other nodes — leader / follower</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-copy-fill style="color:var(--sig-orange)" /> what it is</div>
    <div style="font-size:23px; line-height:1.4">keep copies on multiple nodes — a <b>leader</b> takes writes, <b>followers</b> serve reads (read scaling + redundancy)</div>
  </div>
  <div class="sig-card">
    <div class="hd"><ph-arrows-left-right-fill style="color:var(--sig-amber)" /> sync vs async</div>
    <div style="font-size:23px; line-height:1.4"><b>synchronous</b> waits for replicas (safe, slower) · <b>asynchronous</b> doesn't wait (fast, but you can lose recent writes on failover)</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the bonus point</div>
    <div style="font-size:23px; line-height:1.4">read replicas <b>scale reads</b> · failover <b>promotes a follower</b> to leader</div>
  </div>
</div>

<!--
The answer. Replication means keeping copies of your data on multiple nodes. The classic pattern is leader-follower: one leader takes all the writes, and the followers replicate from it and serve reads. That buys you two things — read scaling, because you can spread reads across many followers, and redundancy, because if a node dies you still have copies. Now the sync-versus-async distinction. Synchronous replication means the leader waits for the replicas to confirm before acknowledging a write — it's safe, you won't lose data, but it's slower. Asynchronous means the leader acknowledges immediately and replicates in the background — it's fast, but if the leader dies before a write propagates, you can lose those recent writes on failover. The bonus point: read replicas are how you scale reads, and failover is when you promote a follower to become the new leader.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="sig-display mt-4">That was the easy half.</div>

<div class="sig-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you're interviewing for a <b style="color:var(--sig-ink)">senior role</b>, you should be able to answer the <span class="sig-orange">last two</span> — this is where mid-level and senior split.</div>

<div class="mt-8 flex justify-center">
  <span class="sig-chip warm"><ph-warning-fill /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!--
Quick checkpoint. If you answered the first three, nice — but those were the easy half, the questions almost any developer can handle. Here's the honest line: if you're interviewing for a senior role, you should be able to answer the last two. This is exactly where mid-level and senior candidates split. The difficulty is about to jump — question four is hard, question five is genuinely tough. Keep going.
-->

---
class: signal-deck center
---

<div class="sig-chip hot" style="font-size:24px;padding:8px 20px"><ph-fire-fill /> Question 4 · HARD</div>

<div class="sig-display mt-8">What is <span class="sig-orange">sharding</span> / partitioning,<br>and what goes wrong with it?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What is sharding, also called partitioning, and what goes wrong with it? This is a real architecture question. Pause and answer.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Split data across nodes by a shard key</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-squares-four-fill style="color:var(--sig-orange)" /> what it is</div>
    <div style="font-size:23px; line-height:1.4">partition a huge dataset across machines so <b>no node holds all of it</b> — choose a <b>shard key</b> (range / hash / consistent hashing)</div>
  </div>
  <div class="sig-card bad">
    <div class="hd"><ph-warning-octagon-fill style="color:var(--sig-bad)" /> what goes wrong</div>
    <div style="font-size:23px; line-height:1.4"><b>hot shards</b> from a bad key (uneven load) · cross-shard <b>queries and joins</b> are painful · <b>resharding</b> is hard</div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the bonus point</div>
    <div style="font-size:23px; line-height:1.4">pick a shard key with <b>high cardinality</b> &amp; even access — <b>consistent hashing</b> minimizes reshuffles</div>
  </div>
</div>

<!--
The answer. Sharding — partitioning — means splitting a huge dataset across many machines so that no single node has to hold all of it. The critical decision is your shard key: how you decide which rows live on which node. Common strategies are range-based, hash-based, and consistent hashing. Now what goes wrong — and this is the part that earns the mark. First, hot shards: if you pick a bad key, traffic piles onto one node while others sit idle, and that hot shard becomes your bottleneck. Second, cross-shard queries and joins are painful — anything that has to touch multiple shards is slow and complex. Third, resharding is hard — once your data is split, changing the scheme and moving data around is a major operation. The bonus point interviewers want: choose a shard key with high cardinality and even access patterns, and use consistent hashing so that adding or removing a node reshuffles as little data as possible.
-->

---
class: signal-deck center
---

<div class="sig-chip" style="font-size:24px;padding:8px 20px;border-color:var(--sig-bad);color:var(--sig-bad)"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="sig-display mt-8"><span class="sig-orange">ACID vs BASE</span>, and strong<br>vs eventual consistency?</div>

<div class="sig-small mt-10" style="color:var(--sig-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. ACID versus BASE, and strong versus eventual consistency. Almost everyone can spell out ACID; far fewer can explain BASE and the trade-off it represents. This is the one that proves you understand distributed data. Pause, and give it your best shot.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>ACID = correctness · BASE = availability at scale</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="sig-card">
    <div class="hd"><ph-lock-fill style="color:var(--sig-orange)" /> ACID</div>
    <div style="font-size:22px; line-height:1.35"><b>A</b>tomic · <b>C</b>onsistent · <b>I</b>solated · <b>D</b>urable — strong guarantees, <b>strong consistency</b>, typical of SQL</div>
  </div>
  <div class="sig-card hot">
    <div class="hd"><ph-waves-fill style="color:var(--sig-orange)" /> BASE</div>
    <div style="font-size:22px; line-height:1.35"><b>B</b>asically <b>A</b>vailable · <b>S</b>oft-state · <b>E</b>ventual consistency (many NoSQL) — trade strict correctness for <b>scale &amp; availability</b></div>
  </div>
  <div class="sig-card good">
    <div class="hd"><span class="mk" style="color:var(--sig-good)">✓</span> the nuance that wins it</div>
    <div style="font-size:22px; line-height:1.35">distributed writes can't be cheaply ACID → <b>two-phase commit</b> (slow) or <b>sagas</b> (compensating steps) · choose guarantees <b>per use case</b></div>
  </div>
</div>

<!--
The expert answer. ACID is the classic transactional guarantee, the world of SQL: Atomic — a transaction all happens or none of it does; Consistent — it moves the database from one valid state to another; Isolated — concurrent transactions don't step on each other; Durable — once committed, it survives crashes. That's strong consistency: every read sees the latest write. BASE is the other end of the spectrum, common in NoSQL at scale: Basically Available, Soft-state, Eventual consistency. Instead of insisting on perfect correctness at every moment, BASE accepts that data will converge eventually, trading strict correctness for scale and availability. Now the nuance that wins the interview: across a distributed system, you can't get cheap ACID — a write that spans multiple nodes needs either two-phase commit, which is correct but slow and blocking, or a saga, which breaks the work into steps with compensating actions to undo on failure. So the real skill isn't picking one religion — it's choosing your consistency guarantees per use case. Money and inventory want ACID; a like count or a feed is perfectly happy being eventually consistent.
-->

---
class: signal-deck center
---

<div class="sig-display mt-2">How many did you get?</div>

<div class="sig-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="sig-orange">5 = senior-level</span></div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your score below — and the one concept you want explained in full.</div>
</div>

<div class="mt-7 flex justify-center">
  <span class="sig-chip"><ph-bell-fill style="color:var(--sig-orange)" /> to learn system design the easy way — <b>subscribe to the channel</b></span>
</div>

<div class="sig-sub mt-5" style="color:var(--sig-dim)">next up: Part 3 — Scaling &amp; Performance</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including ACID versus BASE — that's senior-level. Drop your score in the comments, and tell me which concept you'd like explained in full. Every one of these has a complete episode in the System Design Explained series. To learn system design the easy way, subscribe to the channel. And next up in this pack is Part 3 — Scaling and Performance.
-->
