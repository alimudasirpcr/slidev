---
theme: default
title: "Apache Kafka Mastery — From Basics to Production"
info: |
  ## Apache Kafka Mastery — From Basics to Production
  A direct, comprehensive Kafka course for intermediate developers: architecture, producers,
  consumers, delivery guarantees, Kafka Streams, monitoring, and real-world patterns.
  Flows straight from introduction → architecture → … with step-by-step reveals. No module agenda.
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

<div class="text-center">
  <h1 class="sig-display sig-pop" style="margin:0">Apache Kafka Mastery</h1>
  <div class="sig-sub mt-5">from basics to production — architecture, producers, consumers, streams &amp; ops</div>
  <div class="sig-small mt-6" style="color:var(--sig-dim)">no prior Kafka experience needed</div>
</div>

<!--
Kafka sounds complicated, but here's the mental model we'll keep coming back to: a massive post office. Thousands of senders mail letters every second; thousands of receivers want them. The post office doesn't wire each sender to each receiver — that's chaos. Everyone just uses the post office. That's Kafka. In the next couple of hours we'll go from that idea all the way to production patterns. No prior Kafka experience needed. Let's start at the beginning.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 1</div>
<div class="sig-display mt-3">Introduction</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">what Kafka is, the problem it solves, and when to use it</div>

<!--
First, the introduction: what Kafka actually is, the core problem it was built to solve, how it differs from a traditional message queue, and where real companies use it.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>What is Kafka?</div>
<h1>A distributed event streaming platform</h1>

<div class="mt-6 flex flex-col gap-3" style="max-width:1000px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">In one line</b> — a durable, replayable log that lets many systems publish and read streams of events at massive scale.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Origin</b> — built at LinkedIn (2011) to move activity data between systems; open-sourced and now an Apache project.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Adoption</b> — used by 80%+ of the Fortune 100: LinkedIn, Netflix, Uber, Airbnb, and thousands more — trillions of messages a day.</div>
</div>

<!--
So what is Kafka? In one line: it's a distributed event streaming platform — a durable, replayable log that lets many systems publish and read streams of events at massive scale. It was built at LinkedIn around 2011, because they needed to move huge volumes of activity data between systems and nothing off the shelf could keep up. They open-sourced it, and today it's an Apache project used by over eighty percent of the Fortune 100 — LinkedIn, Netflix, Uber, Airbnb — moving literally trillions of messages a day. Keep the word "log" in mind: that simple idea is the whole secret.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The core problem</div>
<h1>Many producers, many consumers</h1>

<div class="mt-6 flex flex-col gap-3" style="max-width:1020px">
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">The pain</b> — wire M producing systems directly to N consuming systems and you get M×N brittle, point-to-point integrations.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">The fix</b> — everyone talks to one hub instead. Producers write to Kafka; consumers read from Kafka. M+N, not M×N.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Analogy</b> — an uncontrolled intersection (everyone negotiating with everyone) vs one coordinated hub everyone routes through.</div>
</div>

<!--
Here's the problem Kafka solves. Imagine you have a bunch of systems producing data — web apps, services, sensors — and a bunch of systems that want that data — databases, analytics, search, machine learning. If you wire each producer directly to each consumer, you get M times N integrations: brittle, point-to-point spaghetti that breaks every time you add a system. Kafka flips that: everyone talks to one hub. Producers write to Kafka, consumers read from Kafka. Now it's M plus N connections, not M times N. The analogy: it's the difference between an uncontrolled intersection where everyone negotiates with everyone, and one coordinated hub that everyone simply routes through.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Kafka vs traditional message queues</div>
<h1>It's a log, not just a queue</h1>

<div v-click class="mt-4">
<table class="sig-table" style="font-size:23px">
  <thead><tr><th></th><th>Traditional MQ</th><th>Kafka</th></tr></thead>
  <tbody>
    <tr><td><b>Messages after read</b></td><td>deleted</td><td style="color:var(--sig-good)">kept (retention)</td></tr>
    <tr><td><b>Replay</b></td><td>no</td><td style="color:var(--sig-good)">yes — re-read from any offset</td></tr>
    <tr><td><b>Scale</b></td><td>limited</td><td style="color:var(--sig-good)">horizontal, huge</td></tr>
    <tr><td><b>Ordering</b></td><td>varies</td><td style="color:var(--sig-good)">per-partition guarantee</td></tr>
    <tr><td><b>Consumers</b></td><td>compete</td><td style="color:var(--sig-good)">many independent readers</td></tr>
  </tbody>
</table>
</div>

<div v-click class="mt-5 flex justify-center gap-4">
  <span class="sig-chip warm">overkill for: a simple task queue, low volume, request/reply</span>
</div>
<div v-click class="mt-3 flex justify-center">
  <span class="sig-chip good">essential for: high throughput, replay, many consumers, event streaming</span>
</div>

<!--
People ask, "isn't this just a message queue?" Not quite — and the table shows why. In a traditional queue, a message is deleted once it's read; in Kafka, messages are kept for a retention period, so they're still there afterward. That unlocks replay: a Kafka consumer can re-read from any past position. Kafka scales horizontally to enormous volumes, guarantees ordering within a partition, and crucially supports many independent consumers reading the same data, instead of consumers competing for messages. So when is Kafka overkill? For a simple background task queue, low volume, or request-reply, it's too much. When is it essential? High throughput, the need to replay, many consumers, or true event streaming — that's Kafka's home turf.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Who uses it, and why</div>
<h1>Real-world use cases</h1>

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">LinkedIn</b> — activity tracking &amp; metrics across services at massive scale (the original use case).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Netflix</b> — real-time stream of viewing/clicks feeding recommendations &amp; monitoring.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Uber</b> — trip events, pricing, and matching in real time across the platform.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Banks</b> — payment &amp; fraud pipelines: every transaction is an event, replayable for audit.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Retail / IoT</b> — inventory, orders, sensor telemetry streamed to many downstream systems.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Common thread</b> — "many systems need the same events, fast, without losing any."</div>
</div>

<!--
Where does this show up in the real world? LinkedIn, the birthplace, uses it for activity tracking and metrics across services. Netflix streams viewing and click events in real time to power recommendations and monitoring. Uber runs trip events, pricing, and driver-rider matching through it. Banks build payment and fraud pipelines where every transaction is an event you can replay for audit. Retailers and IoT platforms stream inventory, orders, and sensor data to many downstream systems at once. The common thread across all of them: many systems need the same events, quickly, without losing any. That's the signature Kafka problem.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 2</div>
<div class="sig-display mt-3">Core Concepts &amp; Architecture</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">topics, partitions, brokers, consumer groups</div>

<!--
Now the heart of it: Kafka's architecture. This section is the foundation for everything else — topics and partitions, brokers and replication, and the concept that makes Kafka click: consumer groups.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The building blocks</div>
<h1>Cluster · Producers · Consumers</h1>

<div class="sig-flow mt-10 gap-6">
  <div v-click class="sig-actor"><div class="e" style="color:var(--sig-orange)"><ph-upload-simple-fill /></div><div class="l"><b>producers</b>write events</div></div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-actor"><div class="e"><ph-stack-fill /></div><div class="l"><b>the cluster</b>stores them (brokers)</div></div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-actor"><div class="e" style="color:var(--sig-good)"><ph-download-simple-fill /></div><div class="l"><b>consumers</b>read events</div></div>
</div>

<div v-click class="sig-sub mt-10" style="color:var(--sig-dim)">post office: senders → the post office → receivers</div>

<!--
Three building blocks. Producers are the senders — they write events into Kafka. The cluster is the post office itself — a set of servers that store those events durably. And consumers are the receivers — they read events out. Producers don't know about consumers and consumers don't know about producers; both only know the cluster in the middle. Senders, the post office, receivers. Hold that picture; now let's open up how the cluster stores things, because that's where the magic is.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The crucial concept</div>
<h1>Topics &amp; Partitions</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Topic</b> — a named category of events (a "folder"), e.g. <code>user-interactions</code>, <code>orders</code>, <code>payments</code>.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Partition</b> — the topic is split into ordered, append-only logs (the "files" in the folder). This is the unit of storage AND parallelism.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Ordering</b> — guaranteed <i>within</i> a partition, never across partitions.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Trade-off</b> — more partitions = more parallelism, but more files, more overhead, more rebalancing.</div>
</div>

<!--
This is the most important slide in the course, so slow down here. A topic is a named category of events — think of it as a folder — like user-interactions, orders, or payments. Each topic is split into partitions: ordered, append-only logs, the files inside that folder. Partitions are the key to everything, because they're both the unit of storage and the unit of parallelism — Kafka scales by spreading partitions across machines and consumers. Ordering is guaranteed within a single partition, but never across partitions — remember that, it drives a lot of design decisions. And the trade-off: more partitions give you more parallelism, but also more files to manage, more overhead, and slower rebalancing. More is not always better.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Topics &amp; Partitions · example</div>
<h1>One topic, 5 partitions</h1>

<div v-click class="sig-flow mt-6 gap-3" style="flex-wrap:wrap;justify-content:center">
  <div class="sig-card deep" style="padding:12px 16px">P0 → <span class="sig-mono">m m m</span></div>
  <div class="sig-card deep" style="padding:12px 16px">P1 → <span class="sig-mono">m m m</span></div>
  <div class="sig-card deep" style="padding:12px 16px">P2 → <span class="sig-mono">m m m</span></div>
  <div class="sig-card deep" style="padding:12px 16px">P3 → <span class="sig-mono">m m m</span></div>
  <div class="sig-card deep" style="padding:12px 16px">P4 → <span class="sig-mono">m m m</span></div>
</div>

<div v-click class="mt-6 flex justify-center"><span class="sig-chip"><ph-key-fill /> the message <b>key</b> decides the partition — <code>hash(key) % partitions</code></span></div>
<div v-click class="mt-3 flex justify-center"><span class="sig-chip good"><ph-arrows-split-fill /> 5 consumers can each read one partition → 5× parallel</span></div>
<div v-click class="mt-3 flex justify-center"><span class="sig-chip"><ph-user-fill /> <code>user-123</code> always hashes to the same partition → that user's events stay ordered</span></div>

<!--
Let's make it concrete with a user-interactions topic split into five partitions. Each partition holds its own ordered stream of messages. How does a message land in a particular partition? By its key: Kafka hashes the key and mods by the partition count, so the same key always goes to the same partition. That has two big payoffs. First, parallelism: with five partitions, five consumers can each take one and process in parallel — five times the throughput. Second, ordering where it matters: because user-123 always hashes to the same partition, all of that one user's events stay in order, even though the topic as a whole is spread across five partitions. Key-based partitioning is how you get scale and per-entity ordering at the same time.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Durability</div>
<h1>Brokers &amp; Replication</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Broker</b> — one Kafka server. A <b>cluster</b> is many brokers; partitions are spread across them.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Replication factor</b> — how many copies of each partition. Each partition has one <b>leader</b> and N−1 <b>followers</b>.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Reads &amp; writes</b> go to the leader; followers stay in sync (the <b>in-sync replicas</b>, ISR).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Leader dies?</b> — an in-sync follower is promoted automatically. With replication factor 3, you tolerate 2 broker failures with no data loss.</div>
</div>

<!--
Now durability. A broker is a single Kafka server, and a cluster is just many brokers, with partitions spread across them. Replication is how Kafka survives machine failure: the replication factor is how many copies of each partition exist. For each partition, one broker holds the leader copy and the others hold follower copies. All reads and writes go to the leader, and the followers continuously copy from it — the ones that are caught up are called the in-sync replicas, the ISR. So what happens when a leader's broker dies? Kafka automatically promotes an in-sync follower to be the new leader, and clients reconnect, usually within seconds. With a replication factor of three, you can lose two brokers and still not lose a single message. That's the guarantee that lets you trust Kafka with critical data.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Producers, consumers &amp; offsets</div>
<h1>Push to write, pull to read</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Producers push</b> events to a topic; Kafka appends them to a partition.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Consumers pull</b> — they ask for messages at their own pace. Pull means a slow consumer can't be overwhelmed; it just reads slower.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Offset</b> — each message's position in its partition, like a line number. A consumer tracks its offset = a bookmark of how far it has read.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Because offsets are just bookmarks</b>, a consumer can rewind and re-read history at any time.</div>
</div>

<!--
How do messages move? Producers push events to a topic and Kafka appends them to a partition. Consumers, on the other hand, pull — they ask Kafka for messages at their own pace. That pull model matters: a slow consumer can never be overwhelmed by a fast producer; it simply reads more slowly and catches up later. The key bookkeeping concept is the offset — every message has a position in its partition, like a line number in a file. Each consumer keeps track of its offset, which is just a bookmark of how far it has read. And because the offset is only a bookmark and the data is still on disk, a consumer can rewind and re-read history whenever it wants — for reprocessing, debugging, or a new use case.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The concept that makes Kafka click</div>
<h1>Consumer Groups</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">A group</b> = consumers sharing a <code>group.id</code> that cooperate to read a topic together.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Rule</b> — each partition is handled by <b>at most one</b> consumer in the group. Add consumers → split the work.</div>
</div>

<div v-click class="mt-5">
<table class="sig-table" style="font-size:23px">
  <thead><tr><th>topic <code>orders</code> (3 partitions)</th><th>group <code>order-processors</code></th></tr></thead>
  <tbody>
    <tr><td>partition 0</td><td style="color:var(--sig-good)">→ Consumer 1</td></tr>
    <tr><td>partition 1</td><td style="color:var(--sig-good)">→ Consumer 2</td></tr>
    <tr><td>partition 2</td><td style="color:var(--sig-good)">→ Consumer 3</td></tr>
  </tbody>
</table>
</div>

<!--
This is the concept that makes Kafka finally click: consumer groups. A consumer group is a set of consumers that share a group ID and cooperate to read a topic together. The rule that governs everything: each partition is handled by at most one consumer within a group. So if your orders topic has three partitions and your group "order-processors" has three consumers, Kafka assigns partition zero to consumer one, partition one to consumer two, and partition two to consumer three. Each works fully in parallel and independently. Want more throughput? Add consumers, up to the number of partitions, and Kafka splits the work for you. Fewer consumers than partitions? Some consumers just handle more than one partition.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Consumer groups · the superpower</div>
<h1>Many groups read the same topic independently</h1>

<div class="grid grid-cols-3 gap-3 mt-6" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Group: analytics</b> — builds reports from <code>orders</code>.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Group: fulfillment</b> — triggers shipping from the same <code>orders</code>.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Group: recommendations</b> — feeds ML from the same <code>orders</code>.</div>
</div>

<div v-click class="mt-7 flex justify-center"><span class="sig-chip good"><ph-check-circle-fill /> each group keeps its own offsets — zero interference</span></div>
<div v-click class="mt-3 flex justify-center"><span class="sig-chip"><ph-info-fill /> one within a group = sharing work · across groups = independent copies of the stream</span></div>

<!--
And here's the superpower that point-to-point queues can't match. Multiple consumer groups can read the very same topic completely independently. Take that one orders topic: an "analytics" group reads it to build reports, a "fulfillment" group reads the same events to trigger shipping, and a "recommendations" group reads them to feed machine learning. They don't compete or interfere, because each group maintains its own offsets — its own bookmark into the stream. So consumers within a group share the work, but consumers across different groups each get their own complete copy of the stream. That combination — sharing inside a group, independence across groups — is exactly the M-plus-N decoupling we promised at the start.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Coordination</div>
<h1>ZooKeeper → KRaft</h1>

<div class="mt-5 grid grid-cols-2 gap-6" style="max-width:1040px">
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">ZooKeeper (old)</b> — a separate service Kafka used to coordinate brokers &amp; metadata. Extra system, extra failure point, slower metadata.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">KRaft (new)</b> — Kafka manages its own coordination internally. Simpler, faster, one fewer thing to run.</div>
</div>

<div v-click class="mt-6 flex justify-center"><span class="sig-chip good"><ph-check-circle-fill /> new deployments: use KRaft · old ones run ZooKeeper and are migrating</span></div>

<!--
One last architectural piece you'll hear about: coordination. For years, Kafka used a separate service called ZooKeeper to coordinate brokers and store metadata — which partition's leader is where, who's in the cluster, and so on. ZooKeeper worked, but it was an extra system to run, an extra thing to fail, and metadata operations got slow at large scale. The modern answer is KRaft, where Kafka manages its own coordination internally using a built-in consensus protocol. It's simpler, faster, and one fewer moving part. The guidance is straightforward: for new deployments, use KRaft; older clusters still run ZooKeeper and are being migrated over.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 3</div>
<div class="sig-display mt-3">Getting Started</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">install, create a topic, send your first messages</div>

<!--
Enough theory for a moment — let's get hands-on. How to run Kafka, create a topic, and push your first messages through it from the command line.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Installation</div>
<h1>The fastest path: Docker</h1>

<div class="grid grid-cols-3 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Docker ✓</b> — quick, isolated, easy cleanup. Best for learning.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Local binaries</b> — closer to a real deployment, but more setup.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Cloud (Confluent / MSK)</b> — managed &amp; production-ready, but paid &amp; overkill to learn.</div>
</div>

<div v-click class="el-card deep mt-6" style="max-width:820px;margin-left:auto;margin-right:auto">
  <div class="hd"><ph-file-code-fill style="color:var(--sig-orange)" /> docker-compose.yml (KRaft, single broker)</div>
  <div class="sig-mono" style="font-size:19px;line-height:1.6">
    <div>services:</div>
    <div>&nbsp; kafka:</div>
    <div>&nbsp;&nbsp;&nbsp; image: apache/kafka:latest</div>
    <div>&nbsp;&nbsp;&nbsp; ports: ["9092:9092"]</div>
  </div>
</div>

<!--
You've got three ways to run Kafka. Docker is the recommended path for learning — it's quick, isolated, and you can throw it away cleanly when you're done. Local binaries get you closer to the feel of a real deployment, but there's more setup. And managed cloud — Confluent Cloud or AWS MSK — is production-ready but costs money and is overkill just to learn. For this course, Docker. And the modern Apache Kafka image runs in KRaft mode out of the box, so a single-broker dev cluster is just a few lines of docker-compose, exposing port 9092. One command — docker compose up — and you have Kafka running.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Your first topic</div>
<h1>Create, describe, list</h1>

<div class="el-card deep mt-4" style="max-width:980px;margin-left:auto;margin-right:auto">
  <div class="hd"><ph-terminal-fill style="color:var(--sig-orange)" /> terminal</div>
  <div class="sig-mono" style="font-size:19px;line-height:1.7">
    <div v-click><span class="sig-dim">$</span> kafka-topics.sh --create --topic orders \</div>
    <div v-click>&nbsp;&nbsp;&nbsp; --partitions 3 --replication-factor 1 --bootstrap-server localhost:9092</div>
    <div v-click><span class="sig-good">Created topic orders.</span></div>
    <div v-click class="mt-2"><span class="sig-dim">$</span> kafka-topics.sh --describe --topic orders --bootstrap-server localhost:9092</div>
    <div v-click><span class="sig-dim">Topic: orders  PartitionCount: 3  ReplicationFactor: 1</span></div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip warm"><ph-warning-fill /> learning: partitions 1–10, replication 1 · production: replication 3</span></div>

<!--
Now create your first topic. The command is kafka-topics dot sh, create, topic orders, partitions three, replication-factor one, pointing at your broker. Kafka confirms "Created topic orders." You can then describe it to see exactly what you made — three partitions, replication factor one — and list to see all your topics. The parameters matter: for learning, one to ten partitions and replication factor one is fine. But never ship replication factor one to production — you'd lose data the moment a broker dies. In production, replication factor three. A classic beginner mistake is picking the wrong partition count or shipping replication factor one, so be deliberate here.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Test the flow with console tools</div>
<h1>Producer in one terminal, consumer in another</h1>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="el-card deep">
    <div class="hd"><ph-terminal-fill style="color:var(--sig-orange)" /> terminal 1 — produce</div>
    <div class="sig-mono" style="font-size:18px;line-height:1.6">
      <div v-click><span class="sig-dim">$</span> kafka-console-producer.sh \</div>
      <div v-click>&nbsp; --topic orders --bootstrap-server :9092</div>
      <div v-click><span class="sig-good">&gt;</span> hello kafka</div>
    </div>
  </div>
  <div class="el-card deep">
    <div class="hd"><ph-terminal-fill style="color:var(--sig-good)" /> terminal 2 — consume</div>
    <div class="sig-mono" style="font-size:18px;line-height:1.6">
      <div v-click><span class="sig-dim">$</span> kafka-console-consumer.sh \</div>
      <div v-click>&nbsp; --topic orders --from-beginning --bootstrap-server :9092</div>
      <div v-click><span class="sig-good">hello kafka</span></div>
    </div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip good"><ph-check-circle-fill /> type in terminal 1 → it appears in terminal 2. That's the whole pipeline.</span></div>

<!--
Before writing any code, prove the pipeline with the built-in console tools. In terminal one, start kafka-console-producer pointed at the orders topic, and just type messages — "hello kafka", enter. In terminal two, start kafka-console-consumer on the same topic, with from-beginning so it reads from the start, and watch your messages appear as you type them. That from-beginning flag is your friend — it shows the replay we talked about. This little two-terminal exercise is the entire Kafka concept in miniature: produce on one side, consume on the other, fully decoupled. Once you've seen messages flow, the rest is just doing it from real code.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Topic configuration essentials</div>
<h1>The settings you'll actually touch</h1>

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">retention.ms</b> — how long to keep messages (default 7 days). The "replay window."</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">compression.type</b> — gzip / snappy / lz4 / zstd. Saves network &amp; disk.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">cleanup.policy</b> — <code>delete</code> (default) vs <code>compact</code> (keep latest per key).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">min.insync.replicas</b> — minimum replicas that must ack with <code>acks=all</code> (durability floor).</div>
</div>

<!--
A handful of topic settings come up constantly. Retention dot ms is how long Kafka keeps messages — default seven days — and it's effectively your replay window; set it longer if you need to reprocess history. Compression dot type lets the broker store batches compressed — snappy or lz4 are good defaults that save network and disk. Cleanup dot policy is either delete, the default time-based cleanup, or compact, which keeps only the latest value per key — we'll come back to compaction later. And min dot insync dot replicas sets the durability floor: the minimum number of replicas that must acknowledge a write when a producer uses acks=all. Those four are the ones you'll actually reach for.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 4</div>
<div class="sig-display mt-3">Producing Messages</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">keys, serialization, acks, batching, reliability</div>

<!--
Now let's write data in properly. Producing looks simple, but the choices you make here — keys, acknowledgments, batching, idempotence — decide your throughput and your data-safety guarantees.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Producer fundamentals</div>
<h1>Configure once, send many · 3 send modes</h1>

<div class="grid grid-cols-3 gap-3 mt-4" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Synchronous</b> — wait for the ack. Confirms delivery, but slow.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Async (fire-and-forget)</b> — fastest, but you never learn if it failed.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Async + callback ✓</b> — fast AND you're notified of success/failure. Best of both.</div>
</div>

<div v-click class="el-card deep mt-5" style="max-width:920px;margin-left:auto;margin-right:auto">
  <div class="hd"><ph-file-code-fill style="color:var(--sig-orange)" /> Java — callback send</div>
  <div class="sig-mono" style="font-size:18px;line-height:1.6">
    <div>producer.send(new ProducerRecord&lt;&gt;("orders", key, value),</div>
    <div>&nbsp; (meta, ex) -&gt; { if (ex != null) log.error("send failed", ex); });</div>
  </div>
</div>

<!--
A producer is configured once — you give it the bootstrap servers and how to serialize keys and values — and then you reuse it for every message. When you send, you pick one of three modes. Synchronous: you wait for the broker's acknowledgment, which confirms delivery but is slow because every message is a round trip. Asynchronous fire-and-forget: fastest, but you never find out if a message failed. And the sweet spot — asynchronous with a callback: you send without blocking, and Kafka calls you back with the result, so you get throughput and you still handle failures. In the Java example, we send a record and pass a callback that logs any exception. That callback is where reliable producers live.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Message anatomy</div>
<h1>The key is the most important field</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">A record</b> = key (optional) · value (the data) · headers (metadata) · timestamp · target partition.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Same key → same partition</b> — so <code>key="user-123"</code> always lands on the same partition → that user's events stay ordered.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">null key</b> — round-robins across partitions. Great for spread, but no per-key ordering.</div>
</div>

<!--
Every message Kafka stores is a record with a few fields: an optional key, the value which is your actual data, optional headers for metadata, a timestamp, and the partition it lands in. Of these, the key is the field you most need to get right, because the key determines the partition. Set the key to something logical, like user-123, and every event for that user goes to the same partition, which means that user's events stay perfectly ordered. Leave the key null and Kafka round-robins messages across partitions — that spreads load evenly, but you give up per-key ordering. So: use a key when ordering-per-entity matters, leave it null when it doesn't and you just want even distribution.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Serialization</div>
<h1>Objects in, bytes out</h1>

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">String / JSON</b> — easy to start; JSON is readable but verbose and unchecked.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Avro / Protobuf + Schema Registry ✓</b> — compact, typed, and schema-checked. The production choice.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Bytes / custom</b> — for pre-serialized or special formats.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Pitfall</b> — producer and consumer serializers must match, or the consumer reads garbage.</div>
</div>

<!--
Kafka stores bytes, so you need to turn your objects into bytes — that's serialization. The simplest is String, or JSON for objects: easy to start with, human-readable, but verbose and with no schema enforcement, so a typo in a field name slips right through. The production-grade choice is Avro or Protobuf paired with a Schema Registry — compact on the wire, strongly typed, and schema-checked so producers and consumers stay compatible. There's also raw bytes or custom serializers for special cases. And the classic pitfall: the producer's serializer and the consumer's deserializer have to match. Serialize as JSON and try to read as Avro and your consumer just gets garbage.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Acknowledgments — the durability dial</div>
<h1>acks = 0 · 1 · all</h1>

<div v-click class="mt-3">
<table class="sig-table" style="font-size:22px">
  <thead><tr><th>acks</th><th>waits for</th><th>speed / safety</th><th>use for</th></tr></thead>
  <tbody>
    <tr><td><b>0</b></td><td>nothing</td><td>fastest / can lose data</td><td>metrics, logs</td></tr>
    <tr><td><b>1</b></td><td>leader</td><td>medium / lost if leader dies pre-replication</td><td>most business data</td></tr>
    <tr><td><b style="color:var(--sig-good)">all</b></td><td style="color:var(--sig-good)">all in-sync replicas</td><td style="color:var(--sig-good)">slowest / safest</td><td style="color:var(--sig-good)">payments, critical</td></tr>
  </tbody>
</table>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip"><ph-scales-fill /> the single biggest latency-vs-safety knob you'll set</span></div>

<!--
This is the single most important producer setting: acks, the durability dial. With acks equals zero, the producer doesn't wait for anything — fastest possible, but a message can simply vanish. Use it only where loss is acceptable, like page-view metrics or logs. With acks equals one, the producer waits for the leader to confirm — medium speed, reasonably safe, but if the leader crashes before its followers copy the message, it's lost. That's fine for most business data where a rare loss is tolerable. With acks equals all, the producer waits until all in-sync replicas have the message — the slowest, but nothing is acknowledged until it's safely replicated. That's what you use for payments, financial transactions, anything you absolutely cannot lose. Pick the acks level from your use case, and know you're trading latency against safety.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Throughput</div>
<h1>Batching &amp; compression</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Batching</b> — the producer groups messages and sends them together. <code>batch.size</code> (≈16KB) + <code>linger.ms</code> (≈10ms) = wait a moment to fill a batch.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Compression</b> — <code>compression.type=snappy</code> shrinks each batch; trade a little CPU for big network/disk savings.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Good defaults</b> — batch.size 16KB · linger.ms 10ms · compression snappy. Tune only if you have a throughput problem.</div>
</div>

<!--
Sending one message at a time, each its own network call, is slow. So Kafka producers batch: they collect messages and send them together. Two settings control this — batch dot size, around sixteen kilobytes, is how much to accumulate, and linger dot ms, around ten milliseconds, is how long to wait for a batch to fill before sending anyway. You're trading a tiny bit of latency for a lot of throughput. On top of that, compression — snappy is a great default — shrinks each batch, trading a little CPU for big savings on network and storage. Sensible defaults are sixteen-kilobyte batches, ten-millisecond linger, snappy compression. Don't tune these blindly; reach for them when you actually measure a throughput problem.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Reliability &amp; best practices</div>
<h1>Retries, idempotence, reuse</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Retries</b> — networks fail; producers retry automatically (<code>retries</code>, <code>retry.backoff.ms</code>). But a retry can create a duplicate.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">enable.idempotence=true</b> — Kafka de-dupes retries automatically. Safe to turn on everywhere — make it a default.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Reuse the producer</b> — create it once and share it across threads; never per-message.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Anti-pattern</b> — new producer per request, or no error callback. Both bite in production.</div>
</div>

<!--
Three things make a producer production-ready. First, retries: networks and brokers fail, so producers retry automatically. But a naive retry can create a duplicate — the broker got the first one, the ack was lost, you send again. The fix is the second thing: enable dot idempotence equals true. Kafka tags messages so it can drop duplicates from retries automatically. It's nearly free and safe to turn on everywhere — make it your default. Third, reuse the producer: create one instance and share it across threads; it's thread-safe and connection-pooled. The anti-patterns that bite people in production are creating a brand-new producer per request — expensive and leaky — and sending with no error callback, so failures vanish silently. Reuse, idempotence, and always handle errors.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 5</div>
<div class="sig-display mt-3">Consuming Messages</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">the poll loop, groups, offsets, duplicates &amp; order</div>

<!--
Reading data back out is where most of the subtle bugs live — offset handling, duplicates, rebalancing. Let's get it right.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Consumer fundamentals</div>
<h1>Subscribe, then poll in a loop</h1>

<div v-click class="el-card deep mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="hd"><ph-file-code-fill style="color:var(--sig-orange)" /> the consumer loop</div>
  <div class="sig-mono" style="font-size:18px;line-height:1.6">
    <div>consumer.subscribe(["orders"]);</div>
    <div>while (running) {</div>
    <div>&nbsp; var records = consumer.poll(Duration.ofMillis(100));</div>
    <div>&nbsp; for (var r : records) process(r);</div>
    <div>&nbsp; consumer.commitSync();   <span class="sig-dim">// after processing</span></div>
    <div>}</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center"><span class="sig-chip"><ph-info-fill /> required config: <code>bootstrap.servers</code>, <code>group.id</code>, key/value deserializers</span></div>

<!--
A consumer needs three things in its config: the bootstrap servers, a group dot id, and deserializers for keys and values. Then the pattern is always the same: subscribe to one or more topics, and run a poll loop. You call poll, which returns a batch of records; you process each one; and then you commit your offset to record your progress. Repeat forever. That's the entire shape of every Kafka consumer. Notice the order in the example — we process the records first, then commit. That ordering is deliberate, and in a few slides you'll see exactly why getting it backwards loses data.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Consumer groups in motion</div>
<h1>Rebalancing splits the work</h1>

<div v-click class="mt-4">
<table class="sig-table" style="font-size:22px">
  <thead><tr><th>topic (4 partitions)</th><th>2 consumers</th><th>add a 3rd</th></tr></thead>
  <tbody>
    <tr><td>P0, P1</td><td>Consumer A</td><td style="color:var(--sig-good)">A: P0, P1</td></tr>
    <tr><td>P2, P3</td><td>Consumer B</td><td style="color:var(--sig-good)">B: P2 · C: P3</td></tr>
  </tbody>
</table>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip"><ph-arrows-clockwise-fill /> consumer joins/leaves → <b>rebalance</b> reassigns partitions automatically</span></div>
<div v-click class="mt-3 flex justify-center"><span class="sig-chip warm"><ph-warning-fill /> rebalances pause consumption — use static membership to reduce churn</span></div>

<!--
Let's watch a group in motion. A four-partition topic with two consumers: consumer A takes partitions zero and one, consumer B takes two and three. Now a third consumer joins — Kafka rebalances, reassigning partitions so the work is shared more evenly across all three. The same thing happens in reverse when a consumer crashes or leaves: its partitions get reassigned to the survivors, automatically, so processing continues. That automatic reassignment is the rebalance. The catch: a rebalance briefly pauses consumption while partitions move, so frequent rebalances hurt. Static membership and tuned timeouts reduce that churn — we'll see the timeouts shortly.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Offset management — where the bugs hide</div>
<h1>Process, <span class="sig-orange">then</span> commit</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Auto-commit</b> (<code>enable.auto.commit=true</code>) — Kafka commits periodically. Simple, but a crash after processing &amp; before commit = reprocess.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Manual commit</b> — call <code>commitSync()</code> only after processing succeeds. More control, more reliable.</div>
  <div v-click class="sig-card bad"><b style="color:var(--sig-bad)">The classic bug</b> — commit BEFORE processing → crash → message lost forever (offset moved past it).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">offset reset</b> — <code>earliest</code> (from start) · <code>latest</code> (from now) · <code>none</code> (fail if no offset).</div>
</div>

<!--
Offset management is where consumer bugs hide, so listen closely. With auto-commit, Kafka commits your offset on a timer — simple, set and forget — but if you crash after processing some messages and before the timer fires, you'll reprocess them. With manual commit, you call commitSync yourself, only after processing succeeds — more control and more reliable. Now the classic, painful bug: committing BEFORE you process. You commit the offset, then start processing, then crash — and that message is gone forever, because the offset already moved past it and nothing will ever re-deliver it. The rule is simple: process, then commit. Crash in between, and the message is just reprocessed — annoying, not fatal. And the offset reset policy decides where a brand-new consumer starts: earliest from the beginning, latest from now, or none to fail if there's no saved offset.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Deserialization &amp; bad messages</div>
<h1>Don't crash on one poison record</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Deserialize</b> with the matching type — String / JSON / Avro — that the producer used.</div>
  <div v-click class="sig-card bad"><b style="color:var(--sig-bad)">Anti-pattern</b> — let a single un-parseable message throw and kill the whole consumer.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Best</b> — catch it, send the bad record to a <b>dead-letter queue</b>, log it, and keep consuming.</div>
</div>

<!--
On the read side, you deserialize with the matching type the producer used — String, JSON, Avro. The question is what happens when one message can't be parsed — a malformed record, a schema mismatch, a bug upstream. The anti-pattern is letting that single poison record throw an exception that kills your whole consumer, which then stops everyone else's progress too. Better is to catch the failure, set that bad record aside into a dead-letter queue topic, log the details, and keep consuming the good messages. One bad apple shouldn't halt the entire pipeline. We'll detail dead-letter queues in the advanced section.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Consumer tuning</div>
<h1>Four settings worth knowing</h1>

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">fetch.min.bytes</b> — wait for this much data before responding. Higher = fewer calls, more latency.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">max.poll.records</b> — max messages per <code>poll()</code> (default 500). Tune to processing time.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">session.timeout.ms</b> — heartbeat deadline (~3s). Too low = needless rebalances.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">max.poll.interval.ms</b> — max time between polls (~5min). If processing is slow, raise it or you'll be kicked from the group.</div>
</div>

<!--
Four consumer settings are worth knowing. Fetch dot min dot bytes tells the broker to wait until it has at least that much data before answering — higher values mean fewer network calls but a bit more latency. Max dot poll dot records caps how many messages one poll returns, default five hundred; tune it to how long each message takes to process. Session dot timeout dot ms is the heartbeat deadline — if a consumer goes quiet longer than this, it's considered dead and a rebalance kicks off; set it too low and slow processing triggers needless rebalances. And max dot poll dot interval dot ms is the maximum time allowed between poll calls, default five minutes — if your processing per batch takes longer than this, Kafka assumes you're stuck and removes you from the group, so raise it for heavy processing.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Duplicates &amp; ordering</div>
<h1>Default is at-least-once</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Duplicates happen</b> — crash after processing, before commit. So you may see a message twice.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Fix: idempotent processing</b> — design so reprocessing is harmless. Upsert (not insert); dedupe by an ID.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Ordering</b> — guaranteed within a partition only. Want related events ordered? Give them the same key.</div>
</div>

<!--
Two realities to internalize. First, Kafka's default is at-least-once delivery: because you process then commit, a crash in between means you'll see some messages again. Duplicates will happen. The fix isn't to chase perfection — it's idempotent processing: design your handler so that processing the same message twice is harmless. Instead of inserting a row, upsert it; or record a dedupe ID and skip anything you've already seen. Second, ordering: Kafka guarantees order only within a single partition, never across the whole topic. So when a set of events must stay in order — all of one user's actions, all of one order's updates — give them the same key, which lands them on the same partition, in order. Same key for ordering; idempotent handlers for duplicates.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 6</div>
<div class="sig-display mt-3">Advanced Patterns</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">guarantees, transactions, DLQs, exactly-once, schemas</div>

<!--
With the basics solid, let's tackle the patterns that separate a toy setup from a production one: delivery guarantees, transactions, dead-letter queues, exactly-once, and schema evolution.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Delivery guarantees</div>
<h1>At-most · At-least · Exactly-once</h1>

<div v-click class="mt-3">
<table class="sig-table" style="font-size:22px">
  <thead><tr><th>guarantee</th><th>risk</th><th>cost</th><th>use for</th></tr></thead>
  <tbody>
    <tr><td><b>at-most-once</b></td><td>may lose data</td><td>cheap</td><td>metrics, logs</td></tr>
    <tr><td><b>at-least-once</b></td><td>may duplicate</td><td>medium</td><td>most data (+ idempotence)</td></tr>
    <tr><td><b style="color:var(--sig-good)">exactly-once</b></td><td style="color:var(--sig-good)">neither</td><td style="color:var(--sig-bad)">expensive</td><td style="color:var(--sig-good)">payments, critical</td></tr>
  </tbody>
</table>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip"><ph-info-fill /> most systems run <b>at-least-once + idempotent consumers</b> — exactly-once where it truly matters</span></div>

<!--
Three delivery guarantees, and the right one depends on your use case. At-most-once may lose data but is cheap and fast — fine for metrics and logs. At-least-once may duplicate data, costs a bit more, and is the default sweet spot for most business data when you pair it with idempotent consumers. Exactly-once loses nothing and duplicates nothing — perfect — but it's the most expensive, needing idempotent producers and transactions. The honest reality: most production systems run at-least-once with idempotent consumers, which is simpler and gets you the same correctness, and they reserve true exactly-once for the places that genuinely demand it, like payments. Don't pay for exactly-once everywhere out of habit.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Idempotent producers &amp; transactions</div>
<h1>From no-duplicates to all-or-nothing</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Idempotent producer</b> — <code>enable.idempotence=true</code> (needs acks=all). Kafka drops retry duplicates within a producer session. Free win.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Transactions</b> — make multiple writes atomic: set <code>transactional.id</code>, <code>beginTransaction()</code> → send many → <code>commitTransaction()</code>. All land or none do.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Reader side</b> — <code>isolation.level=read_committed</code> hides uncommitted messages.</div>
</div>

<div v-click class="el-card deep mt-4" style="max-width:880px;margin-left:auto;margin-right:auto">
  <div class="sig-mono" style="font-size:18px;line-height:1.55">
    <div>producer.beginTransaction();</div>
    <div>producer.send(order); producer.send(item1); producer.send(item2);</div>
    <div>producer.commitTransaction();  <span class="sig-dim">// all 3, or none</span></div>
  </div>
</div>

<!--
Two building blocks for stronger guarantees. The idempotent producer — enable dot idempotence true, which requires acks=all — makes Kafka drop duplicates caused by retries within a producer session. It's essentially free, so just turn it on. Transactions go further: they make multiple writes atomic. You set a transactional dot id, call beginTransaction, send several messages — say an order plus its line items — and commitTransaction. Either all of them become visible or none do; no partial orders. On the reader side, set isolation dot level to read_committed so consumers never see messages from a transaction that hasn't committed. The code is exactly as simple as it looks: begin, send, send, send, commit.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Poison messages</div>
<h1>Dead-letter queues</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card bad"><b style="color:var(--sig-bad)">Bad options</b> — crash (blocks everyone) or retry forever (infinite loop).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">DLQ pattern</b> — on failure, publish the record to <code>orders.dlq</code> with the error + timestamp, then keep going.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Then</b> — alert on DLQ depth, inspect, fix the cause, and reprocess when ready.</div>
</div>

<!--
What do you do with a message that simply cannot be processed — wrong format, corrupt data, a bug? The bad options are crashing, which blocks every other message behind it, or retrying forever, which is an infinite loop on one record. The good option is a dead-letter queue. On failure, you publish the problematic record to a separate topic — orders dot dlq, say — along with the error details and a timestamp, and then you continue processing everything else. Later, you alert when the DLQ has messages, inspect them, fix the root cause, and reprocess them when you're ready. The pipeline stays healthy, and nothing is silently lost.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Organizing topics</div>
<h1>Naming &amp; versioning</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Recommended naming</b> — <code>entity.event</code>: <code>user.created</code>, <code>order.placed</code>, <code>order.paid</code>. Clear, organized, extensible.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Non-breaking change</b> — add an optional field → consumers ignore it. Safe.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Breaking change</b> — remove/retype a field → new topic (<code>order.placed.v2</code>) or schema-registry evolution.</div>
</div>

<!--
As you grow past a handful of topics, naming and versioning save you. A clean, widely-used convention is entity dot event — user dot created, order dot placed, order dot paid. It's clear, organized, and easy to extend with new event types. For change management: a non-breaking change, like adding an optional field, is safe — old consumers simply ignore the new field. A breaking change — removing a field or changing its type — needs care: either spin up a new versioned topic like order dot placed dot v2, or use schema-registry evolution to manage compatibility. Pick a convention, document what each topic carries, and be disciplined about breaking changes.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Compaction</div>
<h1>Keep only the latest value per key</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">cleanup.policy=compact</b> — instead of deleting by time, Kafka keeps the <b>latest</b> message per key forever.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Use for</b> — current-state / reference data: user profiles, config, "latest price per product."</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Payoff</b> — a consumer can rebuild full current state by reading from the beginning. Kafka Streams uses this internally.</div>
</div>

<!--
Compaction is a different way to clean a topic. Normally cleanup is time-based — delete messages older than retention. But set cleanup dot policy to compact and Kafka instead keeps the latest message per key, forever, discarding only superseded older values. That turns the topic into a current-state table: the newest value for each key is always available. It's perfect for reference data that changes over time — user profiles, configuration, the latest price per product. The payoff is that a brand-new consumer can read from the beginning and rebuild the complete current state, key by key. This is exactly how Kafka Streams backs its state stores under the hood, and it's the foundation of the CQRS pattern we'll see shortly.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>End-to-end exactly-once</div>
<h1>Store offset + result together</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card bad"><b style="color:var(--sig-bad)">read → process → commit</b> — crash before commit → reprocess (duplicate work).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Best: atomic</b> — write the processing result AND the offset in one transaction. Both commit, or both roll back.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">In practice</b> — a DB transaction holding result + offset, or Kafka transactions across read/process/write.</div>
</div>

<!--
How do you get exactly-once all the way through, not just on the producer? The naive read-process-commit fails if you crash after processing but before committing — you reprocess and duplicate work. The robust answer is to make the result and the offset atomic: write your processing result and your new offset in a single transaction, so either both commit together or both roll back together. In practice that's either a database transaction that holds the processed row and the consumed offset side by side, or Kafka's own transactions spanning the read, the processing, and the write. Kafka Streams gives you this end-to-end exactly-once with a single config flag — which is one more reason to reach for Streams when correctness matters.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Schema evolution</div>
<h1>The Schema Registry</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Problem</b> — the producer changes the schema; an old consumer can't read the new data (or vice-versa).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Schema Registry</b> — a central store of versioned schemas that enforces compatibility before a producer can publish.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Compatibility</b> — <b>backward</b> (new reads old) · <b>forward</b> (old reads new) · <b>full</b> (both).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Example</b> — add an optional <code>email</code> field: old consumers ignore it, new producers fill it. No breakage.</div>
</div>

<!--
The last advanced piece: schema evolution. The problem is inevitable — a producer evolves its data schema, and now an older consumer can't read the new messages, or a new consumer can't read old ones. The Schema Registry solves it: a central store of versioned schemas that checks compatibility before a producer is even allowed to publish an incompatible change. You choose a compatibility mode: backward, where a new schema can read old data, which lets you add optional fields; forward, where old schemas can read new data; or full, both directions, the strictest. A concrete example: you add an optional email field to your user schema — old consumers simply ignore it, new producers fill it in, and nothing breaks. That's safe, governed evolution instead of coordinated big-bang migrations.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 7</div>
<div class="sig-display mt-3">Kafka Streams</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">real-time processing inside your app</div>

<!--
So far we've moved events around. Kafka Streams lets you process them in real time — transform, aggregate, join — right inside your own application, with no separate cluster to run.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Stream processing concepts</div>
<h1>Continuous, not batch — and it's just a library</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Batch vs stream</b> — batch processes a chunk periodically; a stream processes each event as it arrives, continuously.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Kafka Streams</b> — a Java library that runs <b>inside your app</b> (no extra service like Spark/Flink to deploy).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Topology</b> — your processing is a graph: <b>source</b> → transforms/aggregations → <b>sink</b>.</div>
</div>

<!--
First, the mindset. Batch processing grabs a big chunk of data and processes it on a schedule. Stream processing handles each event the moment it arrives, continuously, with low latency. Kafka Streams is how you do the streaming kind, and its best feature is that it's just a Java library that runs inside your own application — there's no separate processing cluster like Spark or Flink to stand up and operate. You express your logic as a topology: a graph of processing nodes that starts at a source topic, flows through transformations and aggregations, and ends at a sink topic. Source, process, sink. Let's build up the pieces.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Stateless operations</div>
<h1>One message in, transform, out</h1>

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">map</b> — transform each event (extract the user ID).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">filter</b> — keep only matches (orders &gt; $100).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">flatMap</b> — one event → 0, 1, or many (explode a list).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">branch</b> — route to different streams by condition.</div>
</div>

<div v-click class="el-card deep mt-5" style="max-width:860px;margin-left:auto;margin-right:auto">
  <div class="sig-mono" style="font-size:18px;line-height:1.55">
    <div>stream.filter((k,v) -&gt; v.amount &gt; 100)</div>
    <div>&nbsp;&nbsp;&nbsp;&nbsp; .mapValues(v -&gt; v.userId)</div>
    <div>&nbsp;&nbsp;&nbsp;&nbsp; .to("high-value-users");</div>
  </div>
</div>

<!--
The simplest operations are stateless — each event is handled on its own, with no memory of the others. Map transforms each event, like pulling the user ID out of a bigger record. Filter keeps only the events that match a condition, like orders over a hundred dollars. FlatMap turns one event into zero, one, or many — handy for exploding a comma-separated list into individual items. And branch routes events into different streams based on a condition. The code reads like a fluent pipeline: take the stream, filter to high-value orders, map each to its user ID, and write the result to a new topic. Clean and declarative.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Stateful operations</div>
<h1>Combine many messages — aggregations</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">count / reduce / aggregate</b> — combine many events per key into one result (clicks per user, total per account).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">State store</b> — a local, on-disk store Kafka Streams manages for you to hold that running state.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Fault tolerance</b> — the state store is backed by a compacted <b>changelog topic</b>; if the app crashes, state is rebuilt from it.</div>
</div>

<!--
Stateful operations combine many events together. Count tallies occurrences per key — clicks per user. Reduce collapses many values into one — a running total per account. Aggregate is the general form with custom logic — count and sum at once. To do this, Kafka Streams keeps a state store: a local, on-disk store it manages for you, holding the running state for each key. And here's the elegant part for fault tolerance — that state store is continuously backed up to a compacted changelog topic in Kafka. So if your app crashes or moves to another machine, it rebuilds its entire state by replaying that changelog. You get local-speed state with Kafka-level durability, for free.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Windowing</div>
<h1>Aggregate over time, not all time</h1>

<div class="grid grid-cols-3 gap-3 mt-5" style="max-width:1120px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Tumbling</b> — fixed, non-overlapping (hourly totals).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Hopping</b> — fixed, overlapping (5-min total every 30s).</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Session</b> — dynamic, by activity gaps (a user session).</div>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip good"><ph-clock-fill /> prefer <b>event time</b> (when it happened) over processing time (when Kafka saw it)</span></div>

<!--
Often you don't want to aggregate over all of history — you want "per hour" or "per five minutes." That's windowing. A tumbling window is fixed and non-overlapping: zero to five, five to ten, and so on — perfect for hourly sales totals, where each event belongs to exactly one window. A hopping window is fixed-size but overlapping — a five-minute total recomputed every thirty seconds — so events can fall into several windows. A session window is dynamic: it groups bursts of activity separated by gaps of inactivity, which is exactly how you model a user session. One more crucial choice: time semantics. Prefer event time — when the event actually happened — over processing time, when Kafka happened to see it, because event time gives correct results even when data arrives late or out of order.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Joins — enrichment</div>
<h1>Stream-table join (the common one)</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">The setup</b> — an <code>orders</code> stream + a <code>products</code> table (a compacted topic of reference data).</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">The join</b> — each order ("product-456, qty 5") is enriched with the product's name &amp; price → a full order record.</div>
  <div v-click class="sig-card warm"><b style="color:var(--sig-amber)">Co-partitioning</b> — both sides must share partitioning on the join key, or Kafka repartitions first (extra cost).</div>
</div>

<!--
Joins let you enrich one stream with data from another, and the most common form is the stream-table join. Picture an orders stream coming in fast, and a products table — a compacted topic holding reference data, the latest record per product. As each order arrives — say "product-456, quantity 5" — Kafka Streams joins it against the products table to pull in the product's name and price, producing a full, enriched order record downstream. There's also stream-stream joins, which match two live streams within a time window, and table-table joins for two reference datasets. One requirement to remember: the two sides must be co-partitioned — partitioned the same way on the join key — otherwise Kafka has to repartition first, which costs you.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Putting it together</div>
<h1>A real topology</h1>

<div class="sig-flow mt-8 gap-3" style="flex-wrap:wrap;justify-content:center">
  <div v-click class="sig-card deep" style="padding:12px 16px">source: <code>user-events</code></div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-card deep" style="padding:12px 16px">filter: clicks only</div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-card deep" style="padding:12px 16px">aggregate: clicks/user/min</div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-card deep" style="padding:12px 16px">join: + user profile</div>
  <div v-click class="sig-arrow"></div>
  <div v-click class="sig-card deep" style="padding:12px 16px">sink: <code>enriched-clicks</code></div>
</div>

<div v-click class="sig-sub mt-8" style="color:var(--sig-dim)">one continuous, fault-tolerant pipeline — running inside your app</div>

<!--
Let's assemble everything into one real topology: real-time user-engagement tracking. The source is the user-events topic. Step one, filter to keep only clicks, dropping page views. Step two, aggregate — count clicks per user per minute, using a windowed state store. Step three, join each result with that user's profile from a users table to enrich it. Step four, write the enriched output to an enriched-clicks topic. That whole chain — source, filter, aggregate, join, sink — runs continuously and fault-tolerantly inside your application, reprocessing nothing and recovering its state automatically if it restarts. That's Kafka Streams: serious real-time processing with no extra cluster to babysit.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 8</div>
<div class="sig-display mt-3">Monitoring &amp; Operations</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">lag, metrics, performance, capacity, troubleshooting</div>

<!--
A Kafka system you can't see is a system you can't trust. Let's cover what to monitor — above all, consumer lag — plus performance tuning, capacity planning, and the issues you'll actually hit.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The metric that matters most</div>
<h1>Consumer lag</h1>

<div class="mt-5 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Lag</b> = latest offset − consumer's committed offset = how far behind a consumer is.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Healthy</b> — low and stable. <b style="color:var(--sig-amber)">Warning</b> — steadily growing → consumer can't keep up.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Also watch</b> — throughput (msg/s), end-to-end latency, error rate, broker disk/CPU, rebalance frequency.</div>
</div>

<div v-click class="el-card deep mt-4" style="max-width:880px;margin-left:auto;margin-right:auto">
  <div class="sig-mono" style="font-size:18px"><span class="sig-dim">$</span> kafka-consumer-groups.sh --describe --group order-processors --bootstrap-server :9092</div>
</div>

<!--
If you watch one metric, watch consumer lag. Lag is the latest offset in a partition minus the consumer's committed offset — in plain terms, how many messages behind the consumer is. Healthy lag is low and stable. The danger sign is lag that climbs steadily, which means your consumer can't keep up with the producer — it's falling behind and will keep falling. Beyond lag, keep an eye on throughput in messages per second, end-to-end latency, the error rate, broker disk and CPU, and how often consumer groups rebalance. And you can see lag right now with one command: kafka-consumer-groups describe for your group shows the offset and lag per partition.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Watching lag &amp; alerting</div>
<h1>Tools and thresholds</h1>

<div class="grid grid-cols-3 gap-3 mt-5" style="max-width:1120px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">CLI</b> — <code>kafka-consumer-groups --describe</code>: quick, scriptable.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Kafdrop</b> — lightweight free web UI.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Confluent Control Center</b> — full managed dashboard.</div>
</div>

<div v-click class="mt-5">
<table class="sig-table" style="font-size:23px">
  <tbody>
    <tr><td>lag &lt; 10k</td><td style="color:var(--sig-good)">good</td></tr>
    <tr><td>lag 10k–100k</td><td style="color:var(--sig-amber)">monitor</td></tr>
    <tr><td>lag &gt; 100k or growing</td><td style="color:var(--sig-bad)">alert &amp; investigate → scale consumers</td></tr>
  </tbody>
</table>
</div>

<!--
How do you watch lag in practice? The CLI — kafka-consumer-groups describe — is quick and scriptable for ad-hoc checks. Kafdrop is a lightweight, free web UI that's great for a visual view. And Confluent Control Center is a full managed dashboard if you're in that ecosystem. Whatever you use, set alert thresholds. As a rough guide: lag under ten thousand is good, ten thousand to a hundred thousand is worth monitoring, and over a hundred thousand — or lag that's been growing for several minutes — should page someone to investigate and probably scale up consumers. The key signal isn't the absolute number so much as the trend: flat is fine, climbing is trouble.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Performance optimization</div>
<h1>Producer, consumer, partitions</h1>

<div class="grid grid-cols-3 gap-3 mt-5" style="max-width:1120px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Producer</b> — bigger <code>batch.size</code>, more <code>linger.ms</code>, compression → throughput up.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Consumer</b> — higher <code>fetch.min.bytes</code>, more <code>max.poll.records</code>, more instances → throughput up.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Partitions</b> — more = more parallelism, up to your consumer count. Beyond that, just overhead.</div>
</div>

<div v-click class="mt-6 flex justify-center"><span class="sig-chip good"><ph-gauge-fill /> methodology: measure → change one thing → measure. Never tune blind.</span></div>

<!--
Performance tuning has three levers. On the producer, bigger batches, a bit more linger time, and compression all raise throughput at the cost of a little latency. On the consumer, raising fetch dot min dot bytes and max dot poll dot records means fewer, fatter fetches, and adding more consumer instances spreads the load — both lift throughput. And partitions set your ceiling on parallelism: more partitions let more consumers work in parallel, but only up to the number of consumers you actually run; partitions far beyond that are pure overhead. The one rule that matters more than any setting: measure, change exactly one thing, then measure again. Blind tuning without a baseline just moves your problems around.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Capacity planning</div>
<h1>Sizing storage</h1>

<div v-click class="el-card deep mt-5" style="max-width:920px;margin-left:auto;margin-right:auto">
  <div class="hd"><ph-calculator-fill style="color:var(--sig-orange)" /> storage = msg/sec × size × retention × replication</div>
  <div class="sig-mono" style="font-size:19px;line-height:1.7">
    <div>1,000 msg/s × 1 KB × 7 days × 3 replicas</div>
    <div>= 1000 × 1024 × 604,800 × 3</div>
    <div class="sig-good">≈ 1.8 TB</div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center"><span class="sig-chip"><ph-info-fill /> write bandwidth ×replication · read bandwidth ×(number of consumer groups)</span></div>

<!--
Capacity planning starts with a simple storage formula: messages per second, times message size, times retention, times replication factor. Work an example: a thousand messages a second, one kilobyte each, kept for seven days, replicated three times. Multiply it out — that's roughly one point eight terabytes of disk. Bandwidth follows the same logic: your write bandwidth is throughput times replication factor, because every message is copied to replicas; and your read bandwidth is throughput times the number of consumer groups, because each group reads the whole stream independently — so three consumer groups means three times the read traffic. CPU depends on the work: a simple pass-through is light, heavy compression is moderate, and Streams processing is the heaviest. Plug in your numbers before you provision.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Troubleshooting &amp; scaling</div>
<h1>Common issues → fixes</h1>

<div v-click class="mt-3">
<table class="sig-table" style="font-size:21px">
  <thead><tr><th>symptom</th><th>likely cause → fix</th></tr></thead>
  <tbody>
    <tr><td>lag growing</td><td>consumer too slow → scale consumers / optimize processing</td></tr>
    <tr><td>high latency</td><td>broker overloaded → add brokers / partitions / tune batching</td></tr>
    <tr><td>message loss</td><td>acks=0 or low RF → acks=all, replication factor 3</td></tr>
    <tr><td>duplicates</td><td>retries w/o idempotence → enable idempotence / dedupe</td></tr>
    <tr><td>rebalance storms</td><td>timeout too low / slow processing → raise timeouts, speed up</td></tr>
  </tbody>
</table>
</div>

<div v-click class="mt-4 flex justify-center"><span class="sig-chip good"><ph-arrows-out-fill /> scale: rolling broker restarts (no downtime) · add consumers (auto-rebalance, max = partitions)</span></div>

<!--
Here's a troubleshooting cheat sheet for the issues you'll actually hit. Lag growing means the consumer is too slow — scale out consumers or optimize the processing. High latency usually means an overloaded broker — add brokers or partitions, or tune batching. Message loss points at acks=0 or a low replication factor — switch to acks=all and replication factor three. Duplicates come from retries without idempotence — enable the idempotent producer or dedupe in the consumer. And rebalance storms — constant rebalancing — come from timeouts set too low or processing that's too slow, so raise the timeouts and speed up your handler. For scaling: upgrade brokers with a rolling restart, one at a time, with no downtime because replicas cover; and add consumers freely — Kafka auto-rebalances — up to the limit of one consumer per partition.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 9</div>
<div class="sig-display mt-3">Real-World Architectures</div>
<div class="sig-sub mt-5" style="color:var(--sig-dim)">event sourcing, CQRS, and case studies</div>

<!--
Let's zoom out to the architectures Kafka enables — patterns you'll see again and again in real systems.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Pattern: Event Sourcing</div>
<h1>State = replay the log of events</h1>

<div class="mt-4 flex flex-col gap-3" style="max-width:1040px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Idea</b> — don't store current state; store every change as an event. Current state = replay them all.</div>
  <div v-click class="sig-card good"><b style="color:var(--sig-good)">Bank account</b> — opened(0) → +100 → −30 → +50 = balance 120. The events ARE the truth.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Wins</b> — full audit trail, time-travel/replay, and many systems derive their own view from the same log.</div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Kafka's role</b> — the perfect event log: immutable, append-only, replayable, multi-consumer.</div>
</div>

<!--
First, event sourcing. The idea flips normal data storage on its head: instead of storing the current state and overwriting it, you store every change as an immutable event, and the current state is whatever you get by replaying all those events. Take a bank account: opened at zero, deposit a hundred, withdraw thirty, deposit fifty — replay those and you get a balance of one hundred twenty. The events themselves are the source of truth. The wins are huge: a complete audit trail of who did what when, the ability to time-travel and replay history for debugging, and the freedom for many downstream systems to each derive their own view from the same event log. And Kafka is the ideal event log for this — immutable, append-only, replayable, and readable by many consumers at once.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Pattern: CQRS</div>
<h1>Separate the write model from the read model</h1>

<div class="sig-flow mt-7 gap-5">
  <div v-click class="sig-actor"><div class="e" style="color:var(--sig-orange)"><ph-pencil-simple-fill /></div><div class="l"><b>write side</b>validate → emit events</div></div>
  <div v-click class="sig-arrow" style="position:relative"><span style="position:absolute;top:-26px;left:50%;transform:translateX(-50%);font-size:16px;color:var(--sig-orange);font-family:'JetBrains Mono'">Kafka</span></div>
  <div v-click class="sig-actor good"><div class="e"><ph-magnifying-glass-fill /></div><div class="l"><b>read side</b>build fast query views</div></div>
</div>

<div v-click class="sig-sub mt-8" style="color:var(--sig-dim)">e-commerce: order service emits <code>order.placed</code> → search service consumes → builds an Elasticsearch index</div>

<!--
Closely related is CQRS — Command Query Responsibility Segregation — which simply means separating your write model from your read model, with Kafka in between. The write side receives commands, validates them, applies them, and emits events to Kafka — it stays normalized and consistent. The read side consumes those events and builds read-optimized views — denormalized, indexed, fast — purpose-built for queries with no joins needed. You optimize each side independently. A concrete e-commerce example: the order service handles placing an order and emits an order dot placed event; a separate search service consumes that event and updates an Elasticsearch index, so customer searches are lightning fast and never touch the transactional database. Write for correctness, read for speed, Kafka bridging the two.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Case studies</div>
<h1>Two systems you'd actually build</h1>

<div class="grid grid-cols-2 gap-4 mt-5" style="max-width:1100px">
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Real-time recommendations</b><div class="mt-1" style="font-size:22px">click stream + item catalog → joined in Streams → ML scores → Redis cache → served in &lt;100ms. Reflects the user's latest behavior.</div></div>
  <div v-click class="sig-card"><b style="color:var(--sig-orange)">Log aggregation</b><div class="mt-1" style="font-size:22px">1,000 servers → agents → Kafka → fan-out: Elasticsearch (search) + S3 (archive) + alerting. One source, many sinks, no loss.</div></div>
</div>

<!--
Two case studies you could genuinely build. First, real-time recommendations, the Netflix-style problem of serving suggestions in under a hundred milliseconds. The user click stream and the item catalog flow into Kafka; Kafka Streams joins them; machine-learning models consume the joined stream and compute scores; those land in a Redis cache; and a recommendation service serves them instantly. Because it's all near-real-time, recommendations reflect what the user did seconds ago, not yesterday. Second, log aggregation. A thousand servers each run an agent that ships logs into Kafka, and then multiple consumers fan out from that single stream: one indexes into Elasticsearch for search, one archives to S3, one runs pattern-detection for alerts. One source of truth, many destinations, and because Kafka persists, no logs are lost even if a downstream system is briefly down.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Part 10</div>
<div class="sig-display mt-3">Wrap-Up</div>

<div class="grid grid-cols-2 gap-4 mt-7" style="max-width:1120px;text-align:left">
  <div v-click class="sig-card good">
    <div class="hd"><ph-check-circle-fill class="sig-good" /> Key takeaways</div>
    <div style="font-size:21px;line-height:1.5">partitions = scale + ordering · consumer groups = parallel + independent readers · choose your guarantee · Streams for real-time · <b>watch lag above all</b></div>
  </div>
  <div v-click class="sig-card bad">
    <div class="hd"><ph-warning-fill class="port-rust" /> Mistakes to avoid</div>
    <div style="font-size:21px;line-height:1.5">not monitoring lag · wrong <code>acks</code> · no error handling/DLQ · new producer per message · ignoring rebalancing</div>
  </div>
</div>

<div v-click class="sig-sub mt-7">next: Kafka Connect · Schema Registry · multi-cluster replication · security (SASL/SSL/ACLs)</div>

<!--
Let's land it. The takeaways to carry out of here: partitions are what give you both scale and per-key ordering; consumer groups give you parallel processing within a group and fully independent readers across groups; you choose your delivery guarantee based on the use case rather than defaulting to the most expensive; Kafka Streams handles real-time processing right inside your app; and above everything else, watch consumer lag — it's your earliest warning that something's wrong. The mistakes that bite people: not monitoring lag, the wrong acks setting causing loss or needless slowness, no error handling or dead-letter queue so messages vanish silently, creating a producer or consumer per message, and ignoring rebalancing. From here, the natural next steps are Kafka Connect for plugging in databases and data lakes, the Schema Registry for governance, multi-cluster replication, and security with SASL, SSL, and ACLs. Start with Kafka Connect. You now have the full mental model to build production Kafka systems — go build something.
-->
