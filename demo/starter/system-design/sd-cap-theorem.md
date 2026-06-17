---
theme: default
title: "CAP Theorem — Explained With a Group Chat"
info: |
  ## CAP Theorem — Explained With a Group Chat
  Video 9 of System Design Explained series.
  Group chat analogy: consistency, availability, partition tolerance — you can't have all three.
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

<div class="el-kicker"><span class="dot"></span>System Design Explained</div>

<div v-click class="el-display mt-6">Group chat.<br>Network <span class="el-hl-accent">splits.</span></div>

<div v-click class="el-subtitle mt-6">WhatsApp processes <span class="el-hl-accent">100 billion</span> messages per day.<br>When the network splits, every message has to choose.</div>

<div v-click class="el-subtitle mt-4">Group A keeps posting. Group B keeps posting.<br>Network comes back — whose messages win?</div>

<div v-click class="mt-12">
<div class="sig-kicker mt-2">Video 9 of 50</div>
<div class="el-display mt-4" style="font-size:76px">CAP Theorem — <span class="el-hl-accent">Explained</span></div>
</div>

<!--
Group chat. Network splits. WhatsApp processes 100 billion messages per day. When the network splits, every message has to choose. Group A keeps posting. Group B keeps posting. Network comes back — whose messages win? You cannot have all three. Welcome to the CAP theorem, explained with a group chat. Video nine of System Design Explained.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Today's agenda</div>

<div class="mt-8 flex flex-wrap justify-center gap-4">
  <span class="el-chip hot">1 — The group chat analogy</span>
  <span class="el-chip warm">2 — C, A, and P defined</span>
  <span class="el-chip">3 — The partition hits</span>
  <span v-click class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-simple-fill class="pi" /> 4 — CP vs AP paths</span>
  <span v-click class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-simple-fill class="pi" /> 5 — Cheat sheet + bonus</span>
  <span v-click class="el-chip good">6 — Myth-bust & outro</span>
</div>

<div v-click class="el-small mt-8" style="color:var(--el-dim)">Items 4 and 5 are locked — predict them before we get there.</div>

<!--
Here's the roadmap. The group chat analogy, C A and P defined, then the partition hits. Items four and five are locked — CP versus AP paths, and the cheat sheet with bonus. Try to predict them before we reveal them. We finish with the myth-bust and outro.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# Who's in the group chat

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e"><ph-chat-circle-dots-fill /></div><div class="l"><b>Group Chat</b>the distributed system</div></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-users-three-fill /></div><div class="l"><b>Group A</b>left partition</div></div>
  <div v-click class="sig-actor"><div class="e"><ph-users-fill /></div><div class="l"><b>Group B</b>right partition</div></div>
  <div v-click class="sig-actor good"><div class="e"><ph-wifi-slash-fill /></div><div class="l"><b>Network Split</b>the partition</div></div>
  <div v-click class="sig-actor dim"><div class="e"><ph-arrows-clockwise-fill /></div><div class="l"><b>Sync</b>eventual consistency</div></div>
</div>

<div v-click class="el-subtitle mt-12">One group chat. Two sub-groups. One broken link. <span class="el-hl-accent">That's CAP.</span></div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-lightbulb-fill class="pi" /> Prerequisites: Availability (Video 3), Caching (Video 6)</span>
</div>

<!--
Here's our cast. The group chat itself is the distributed system. Group A and Group B are the two partitions after the network splits. The network split IS the partition. And sync is what happens when the network heals — eventual consistency. One group chat, two sub-groups, one broken link. That's CAP.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The analogy · step 1</div>
<div class="sig-badge mt-2">1</div>

# Consistency — everyone sees the same messages

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> In the group chat</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Alice posts "Friday 7pm" — everyone sees it instantly</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> If Bob's phone is slow, the chat WAITS for him</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Every screen shows the same message history</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-code-fill style="color:var(--el-accent)" /> In distributed systems</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-do" /> Every read returns the most recent write</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> All replicas agree before responding</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> Slow nodes block the response</li>
  </ul>
</div>

</div>

<div v-click class="el-callout mt-8" style="max-width:1400px">
  <div class="c-ico">C</div>
  <div class="c-body"><b>Consistency</b> = everyone in the chat sees the same conversation at the same time. No surprises, no stale reads.</div>
</div>

<!--
Consistency in the group chat means everyone sees the same messages. Alice posts "Friday 7pm" and every single person sees it instantly. If Bob's phone is slow, the chat WAITS for him before confirming the message. Every screen shows the same message history. In distributed systems, every read returns the most recent write. All replicas must agree before the system responds. Slow nodes block the response. Consistency equals everyone in the chat sees the same conversation at the same time. No surprises, no stale reads.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>The analogy · step 2</div>
<div class="sig-badge mt-2">2</div>

# Availability — the chat always accepts new messages

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card warm">
  <div class="hd"><ph-chat-circle-fill style="color:var(--el-accent-2)" /> In the group chat</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Carol types "I'm in!" — the chat ACCEPTS it immediately</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Every message gets a response — even if not everyone sees it yet</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> The chat never says "try again later"</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-code-fill style="color:var(--el-accent)" /> In distributed systems</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-do" /> Every request gets a non-error response</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> No waiting for replica agreement</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> A node replies with what it knows — even if stale</li>
  </ul>
</div>

</div>

<div v-click class="el-callout mt-8" style="max-width:1400px">
  <div class="c-ico">A</div>
  <div class="c-body"><b>Availability</b> = the group chat always says "message sent." It never blocks you, even if some friends can't see it yet.</div>
</div>

<!--
Availability means the chat always accepts new messages. Carol types "I'm in!" and the chat confirms it immediately. Every message gets a response, even if not everyone sees it yet. In distributed systems, every request gets a non-error response. No waiting for replica agreement. A node replies with what it knows, even if that data is stale. Availability equals the group chat always says "message sent." It never blocks you, even if some friends can't see it yet.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The analogy · step 3</div>
<div class="sig-badge mt-2">3</div>

# Partition tolerance — the chat still works when the network splits

<div class="mt-8 flex justify-center">
  <div class="el-card hot" style="max-width:1000px;border-color:rgba(255,92,56,.6)">
    <div class="hd" style="text-align:center;justify-content:center"><ph-wifi-slash-fill style="color:var(--el-accent)" /> P is not a choice — it's a <span class="el-hl-accent">requirement</span></div>
    <ul class="sig-list tight" style="max-width:800px;margin:0 auto">
      <li><ph-warning-fill class="i-be" /> The network between Group A and Group B <b>WILL</b> go down</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Each group keeps chatting internally — the app doesn't crash</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Messages can't cross the gap — but the chat keeps running</li>
      <li v-click><ph-arrow-right-fill class="i-do" /> In distributed systems, network links fail — the system must keep operating</li>
      <li v-click><ph-warning-fill class="i-be" /> <b>P is not a choice — it's a requirement</b></li>
    </ul>
  </div>
</div>

<div v-click class="el-callout mt-8" style="max-width:1400px">
  <div class="c-ico">P</div>
  <div class="c-body"><b>Partition tolerance</b> = the group chat doesn't die when the network splits. Each side keeps working. This is NOT optional.</div>
</div>

<!--
Partition tolerance means the chat still works when the network splits. Unlike C and A, P is not a choice — it's a requirement. The network between Group A and Group B WILL go down. Each group keeps chatting internally — the app doesn't crash. Messages can't cross the gap, but the chat keeps running. In distributed systems, network links fail — the system must keep operating. P is not a choice — it's a requirement. Partition tolerance equals the group chat doesn't die when the network splits. Each side keeps working. This is NOT optional.
-->

---
class: signal-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause and predict — when the network splits, can you have BOTH consistency and availability?</div>

<div v-click class="mt-10">
<div class="el-display" style="font-size:76px">You must <span class="el-hl-accent">pick one.</span></div>
</div>

<div v-click class="el-subtitle mt-6">If Group A and Group B can't talk... either you wait for agreement (lose availability) or you accept stale data (lose consistency).</div>

<!--
Pause and predict. When the network splits, can you have both consistency and availability? Think about it. You must pick one. If Group A and Group B can't talk to each other, either you wait for agreement — which means you lose availability because the chat blocks — or you accept stale data — which means you lose consistency because the two groups have diverged. There is no third option.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The partition hits</div>
<div class="sig-badge ghost mt-2">4</div>

# What happens when the network splits

<div class="mt-8">
<div class="sig-flow" style="justify-content:center; gap:40px">

  <div class="sig-actor warm">
    <div class="e" style="width:180px;height:180px;font-size:72px;border-color:rgba(255,200,87,.45)">
      <ph-users-three-fill />
    </div>
    <div class="l"><b>Group A</b><span class="sig-amber">3 friends</span></div>
  </div>

  <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
    <div v-click class="sig-mono sig-orange" style="font-size:52px">— X —</div>
    <div v-click class="el-pill accent" style="font-size:22px"><ph-wifi-slash-fill class="pi" /> NETWORK SPLIT</div>
  </div>

  <div class="sig-actor">
    <div class="e" style="width:180px;height:180px;font-size:72px;border-color:rgba(255,92,56,.35)">
      <ph-users-fill />
    </div>
    <div class="l"><b>Group B</b><span class="sig-orange">3 friends</span></div>
  </div>

</div>
</div>

<!--
Now the partition hits. Group A on the left, Group B on the right, and the network link between them is dead. That's the X. It's a network split.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The partition hits · the conflict</div>

# Two groups, two plans, zero agreement

<div v-click class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card warm">
  <div class="hd"><ph-chat-circle-fill style="color:var(--el-accent-2)" /> Group A keeps posting</div>
  <ul class="sig-list tight">
    <li><ph-chat-text-fill class="i-be" /> "Friday 7pm at Joe's"</li>
    <li><ph-chat-text-fill class="i-be" /> "I'll bring snacks"</li>
    <li><ph-chat-text-fill class="i-be" /> Group B never sees these</li>
  </ul>
</div>

<div class="el-card hot">
  <div class="hd"><ph-chat-circle-fill style="color:var(--el-accent)" /> Group B keeps posting</div>
  <ul class="sig-list tight">
    <li><ph-chat-text-fill class="i-do" /> "Saturday 8pm at Lisa's"</li>
    <li><ph-chat-text-fill class="i-do" /> "I'll bring drinks"</li>
    <li><ph-chat-text-fill class="i-do" /> Group A never sees these</li>
  </ul>
</div>

</div>

<div v-click class="el-callout mt-8" style="max-width:1400px">
  <div class="c-ico">!</div>
  <div class="c-body"><b>The conflict:</b> Two groups, two plans, zero agreement. When the network heals — whose messages are "right"?</div>
</div>

<!--
Group A keeps posting: Friday 7pm at Joe's, I'll bring snacks. Group B keeps posting: Saturday 8pm at Lisa's, I'll bring drinks. Neither group sees the other's messages. Two groups, two plans, zero agreement. When the network heals — whose messages are right?
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The CP path</div>
<div class="sig-badge mt-2">5</div>

# CP — block writes, keep consistency

<div class="el-subtitle mt-2">When the partition hits, the system refuses writes that can't be replicated. You wait for everyone to agree.</div>

<div class="mt-8">
<div class="el-flow">
  <div class="el-node">
    <div class="n-step">01</div>
    <div class="n-title">Carol posts "I'm in!"</div>
    <div class="n-desc">Message sent to the group chat</div>
  </div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node" style="border-color:rgba(248,113,113,.4)">
    <div class="n-step" style="color:var(--el-bad)">02</div>
    <div class="n-title">System checks replicas</div>
    <div class="n-desc">Can Group B confirm? No — partition!</div>
  </div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node" style="border-color:rgba(255,200,87,.45)">
    <div class="n-step" style="color:var(--el-accent-2)">03</div>
    <div class="n-title"><span class="el-hl-accent">BLOCK</span> the write</div>
    <div class="n-desc">"Error — can't reach all nodes"</div>
  </div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> You get</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Consistency — no stale data, ever</li>
    <li><ph-check-circle-fill class="i-ok" /> When the network heals, everything is already correct</li>
  </ul>
</div>

<div class="el-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> You lose</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Availability — some writes are rejected</li>
    <li><ph-x-circle-fill class="i-no" /> Users see errors during the partition</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-shield-check-fill class="pi" /> CP system = <b>wait for agreement</b>. Example: MongoDB (with majority write concern), HBase, ZooKeeper</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-lightbulb-fill class="pi" /> Remember the cache invalidation problem from Video 6? That's a CP choice — you chose consistency over availability for cached data.</span>
</div>

<!--
The CP path. When the partition hits, the system blocks writes that can't be replicated. Carol posts "I'm in!" — the message goes to the group chat. The system checks replicas: can Group B confirm? No, there's a partition! So it BLOCKS the write and returns an error. What you get: consistency — no stale data, ever. When the network heals, everything is already correct. What you lose: availability — some writes are rejected. Users see errors during the partition. CP system equals wait for agreement. Examples: MongoDB with majority write concern, HBase, and ZooKeeper. Remember the cache invalidation problem from Video 6? That's a CP choice — you chose consistency over availability for cached data.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>The AP path</div>
<div class="sig-badge ghost mt-2">6</div>

# AP — accept writes, reconcile later

<div class="el-subtitle mt-2">When the partition hits, the system accepts every write. Data may be stale — but you can always post.</div>

<div class="mt-8">
<div class="el-flow">
  <div class="el-node">
    <div class="n-step">01</div>
    <div class="n-title">Carol posts "I'm in!"</div>
    <div class="n-desc">Message sent to the group chat</div>
  </div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node" style="border-color:rgba(52,211,153,.45)">
    <div class="n-step" style="color:var(--el-good)">02</div>
    <div class="n-title">System accepts locally</div>
    <div class="n-desc">No need to check Group B</div>
  </div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node" style="border-color:rgba(52,211,153,.45)">
    <div class="n-step" style="color:var(--el-good)">03</div>
    <div class="n-title"><span class="el-hl-accent">ACCEPT</span> the write</div>
    <div class="n-desc">"Message sent!" — even if Group B can't see it</div>
  </div>
</div>
</div>

<div v-click class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card good">
  <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> You get</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Availability — every write succeeds</li>
    <li><ph-check-circle-fill class="i-ok" /> No errors, no blocking, the chat is always "on"</li>
  </ul>
</div>

<div class="el-card bad">
  <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> You lose</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Consistency — Group A and B see different data</li>
    <li><ph-x-circle-fill class="i-no" /> When the network heals, you must reconcile conflicts</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-arrows-clockwise-fill class="pi" /> AP system = <b>accept now, sync later</b>. Example: Cassandra, DynamoDB, Couchbase</span>
</div>

<!--
The AP path. When the partition hits, the system accepts every write. Carol posts "I'm in!" — the system accepts it locally with no need to check Group B. It says "Message sent!" even if Group B can't see it. What you get: availability — every write succeeds. No errors, no blocking, the chat is always on. What you lose: consistency — Group A and Group B see different data. When the network heals, you must reconcile conflicts. AP system equals accept now, sync later. Examples include Cassandra, DynamoDB, and Couchbase.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>The AP path · continued</div>

# Eventual consistency — when the network heals

<div class="mt-10 flex justify-center">
  <div class="el-pill amber" style="font-size:26px"><ph-clock-clockwise-fill class="pi" /> <b>Eventual consistency:</b> when the network heals, the groups sync up — but some messages may conflict or get overwritten.</div>
</div>

<div v-click class="mt-10">
<div class="el-display" style="font-size:64px">Most chat apps choose <span class="el-hl-accent">AP.</span></div>
</div>

<div v-click class="el-subtitle mt-6">You'd rather have your message go through than wait for everyone to sync. Stale messages? You'll deal with it.</div>

<div v-click class="mt-8 flex justify-center gap-6">
  <span class="el-chip good"><ph-check-circle-fill class="pi" /> WhatsApp — AP</span>
  <span class="el-chip good"><ph-check-circle-fill class="pi" /> Discord — AP</span>
  <span class="el-chip warm"><ph-dot-outline-fill class="pi" /> Slack — mostly AP</span>
</div>

<!--
Eventual consistency: when the network heals, the groups sync up — but some messages may conflict or get overwritten. Most chat apps choose AP. You'd rather have your message go through than wait for everyone to sync. WhatsApp is AP. Discord is AP. Slack is mostly AP.
-->

---
class: signal-deck center
---

<div class="el-cue"><span class="ico"></span>Pause — which would YOU pick for a group chat? CP or AP?</div>

<div v-click class="mt-10">
<div class="el-display" style="font-size:76px">The answer: <span class="el-hl-accent">AP.</span></div>
</div>

<div v-click class="el-subtitle mt-6">When was the last time a chat app told you "message not sent because we can't reach half the servers"? Never.</div>

<!--
Pause — which would YOU pick for a group chat? CP or AP? The answer is AP. When was the last time a chat app told you "message not sent because we can't reach half the servers"? Never.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

# "Pick two of three" is WRONG

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body" style="color:var(--el-ink)"><b>CAP means you get to pick two of three and turn off the third.</b> You can choose CA, CP, or AP. Just pick the two you want.</div>
    <div v-click class="el-small" style="color:var(--el-dim)">This is how most people explain CAP — and it's dangerously misleading.</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">R</span>REALITY</div>
    <div class="el-body" style="color:var(--el-ink)"><b>P isn't a choice — it's a fact.</b> Networks WILL fail. The CHOICE is between C and A when P happens: do you <span class="el-hl-accent">block writes</span> (CP) or <span class="el-hl-amber">accept stale reads</span> (AP)?</div>
    <div v-click class="el-small" style="color:var(--el-dim)">CA doesn't exist in distributed systems — it's a single-node database. You can't "turn off" partitions.</div>
  </div>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-chip hot"><ph-warning-fill class="pi" /> "CA" only works on one machine. The moment you have a network, P is non-negotiable.</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:36ch; text-align:center">
    <span class="mark">"</span>P isn't a choice — it's a fact.<br>The CHOICE is between <span class="el-hl-accent">C</span> and <span class="el-hl-amber">A</span> <span class="mark">"</span><span class="sig-dim" style="font-size:25px">when P happens.</span>
  </div>
</div>

<!--
Time to myth-bust. "Pick two of three" is WRONG. The myth says CAP means pick two of three and turn off the third. This is how most people explain CAP — and it's dangerously misleading. The reality: P isn't a choice — it's a fact. Networks WILL fail. The CHOICE is between C and A when P happens: do you block writes — that's CP — or accept stale reads — that's AP? CA doesn't exist in distributed systems — it's a single-node database. You can't "turn off" partitions. CA only works on one machine. The moment you have a network, P is non-negotiable. P isn't a choice — it's a fact. The CHOICE is between C and A when P happens.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="el-display mt-4" style="font-size:76px">The <span class="el-hl-accent">decoder ring</span></div>

<div class="el-subtitle mt-6">Analogy to term — the whole video on one card.</div>

<div class="mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">

<table class="sig-table">
  <thead><tr><th>Group chat</th><th>CAP concept</th><th>What it means</th></tr></thead>
  <tbody>
    <tr v-click><td class="band">Everyone sees same messages</td><td class="who">Consistency</td><td>All replicas agree — no stale reads</td></tr>
    <tr v-click><td class="band">Chat always accepts new messages</td><td class="who">Availability</td><td>Every request gets a response</td></tr>
    <tr v-click><td class="band">Chat works when network splits</td><td class="who">Partition Tolerance</td><td>System runs despite network failures</td></tr>
    <tr v-click><td class="band">Wait for everyone to agree</td><td class="who">CP system</td><td>Block writes until replicas sync</td></tr>
  </tbody>
</table>

</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-pill accent"><ph-camera-fill class="pi" /> Pause and screenshot this — your decoder ring.</span>
</div>

<!--
Cheat sheet time. The decoder ring — the whole video on one card. Everyone sees same messages equals Consistency. Chat always accepts new messages equals Availability. Chat works when network splits equals Partition Tolerance. Wait for everyone to agree equals CP system. Pause and screenshot this part.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet · continued</div>

<div class="el-display mt-4" style="font-size:76px">The <span class="el-hl-accent">decoder ring</span></div>

<div class="mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">

<table class="sig-table">
  <thead><tr><th>Group chat</th><th>CAP concept</th><th>What it means</th></tr></thead>
  <tbody>
    <tr><td class="band">Post anyway, reconcile later</td><td class="who">AP system</td><td>Accept writes, sync when healed</td></tr>
    <tr v-click><td class="band">Network goes down between groups</td><td class="who">Partition</td><td>Network link failure — not optional</td></tr>
    <tr v-click><td class="band">Groups sync when network heals</td><td class="who">Eventual Consistency</td><td>Stale data converges over time</td></tr>
  </tbody>
</table>

</div>

<div v-click class="mt-8 flex justify-center">
  <span class="el-pill accent"><ph-camera-fill class="pi" /> Pause and screenshot — your decoder ring, part two.</span>
</div>

<!--
Post anyway, reconcile later equals AP system. Network goes down between groups equals Partition. Groups sync when network heals equals Eventual Consistency. Pause and screenshot this — your decoder ring, part two.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>
<div class="sig-badge ghost mt-2">+</div>

# 3-node system — CP path

<div class="el-subtitle mt-2">Three database nodes. Network splits them into two groups. The CP path blocks writes on the minority side.</div>

<div class="mt-8" style="max-width:800px;margin-left:auto;margin-right:auto">
<div class="el-card good">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-good)" /> CP path — block writes</div>

  <div class="mt-4" style="text-align:center">
    <div class="sig-flow" style="gap:20px;justify-content:center">
      <div class="sig-actor" style="max-width:140px">
        <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(52,211,153,.45)"><ph-database-fill /></div>
        <div class="l"><b>Node 1</b>leader</div>
      </div>
      <div class="sig-actor" style="max-width:140px">
        <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(52,211,153,.45)"><ph-database-fill /></div>
        <div class="l"><b>Node 2</b>replica</div>
      </div>
    </div>
    <div v-click class="sig-mono sig-bad mt-3" style="font-size:28px"><ph-wifi-slash-fill class="pi" /> SPLIT</div>
    <div v-click class="sig-actor mt-3" style="max-width:140px;margin:0 auto">
      <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(248,113,113,.4);opacity:.5"><ph-database-fill /></div>
      <div class="l"><b>Node 3</b><span class="sig-bad">isolated</span></div>
    </div>
  </div>

  <div class="mt-4">
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Write to Node 3? <b>REJECTED</b> — can't reach majority</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Write to Node 1? <b>ACCEPTED</b> — majority (2 of 3) agrees</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Reads always return latest committed value</li>
    </ul>
  </div>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-shield-check-fill class="pi" /> CP sacrifices writes on the minority side to keep consistency.</span>
</div>

<!--
Bonus time. Three-node system visualization. Three database nodes, the network splits them into two groups. CP path: Nodes 1 and 2 form the majority. Node 3 is isolated. Write to Node 3? REJECTED — can't reach majority. Write to Node 1? ACCEPTED — majority of 2 out of 3 agrees. Reads always return the latest committed value. CP sacrifices writes on the minority side to keep consistency.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus · continued</div>

# 3-node system — AP path

<div class="el-subtitle mt-2">The AP path accepts writes everywhere. Consistency is sacrificed across the split.</div>

<div class="mt-8" style="max-width:800px;margin-left:auto;margin-right:auto">
<div class="el-card warm">
  <div class="hd"><ph-arrows-clockwise-fill style="color:var(--el-accent-2)" /> AP path — accept writes</div>

  <div class="mt-4" style="text-align:center">
    <div class="sig-flow" style="gap:20px;justify-content:center">
      <div class="sig-actor" style="max-width:140px">
        <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(255,200,87,.45)"><ph-database-fill /></div>
        <div class="l"><b>Node 1</b>left</div>
      </div>
      <div class="sig-actor" style="max-width:140px">
        <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(255,200,87,.45)"><ph-database-fill /></div>
        <div class="l"><b>Node 2</b>left</div>
      </div>
    </div>
    <div v-click class="sig-mono sig-bad mt-3" style="font-size:28px"><ph-wifi-slash-fill class="pi" /> SPLIT</div>
    <div v-click class="sig-actor mt-3" style="max-width:140px;margin:0 auto">
      <div class="e" style="width:100px;height:100px;font-size:42px;border-color:rgba(255,200,87,.45)"><ph-database-fill /></div>
      <div class="l"><b>Node 3</b><span class="sig-amber">right</span></div>
    </div>
  </div>

  <div class="mt-4">
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Write to Node 3? <b>ACCEPTED</b> — it's available</li>
      <li v-click><ph-check-circle-fill class="i-ok" /> Write to Node 1? <b>ACCEPTED</b> — it's available</li>
      <li v-click><ph-warning-fill class="i-be" /> But Node 1 and Node 3 now have <b>different data</b></li>
    </ul>
  </div>
</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-info-fill class="pi" /> AP sacrifices consistency across the split. <b>Both</b> paths handle the partition — differently.</span>
</div>

<!--
AP path: Nodes 1 and 2 are on the left. Node 3 is on the right. Write to Node 3? ACCEPTED. Write to Node 1? ACCEPTED. But Node 1 and Node 3 now have different data. AP sacrifices consistency across the split. Both paths handle the partition — differently.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-16" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:64px">Have you picked <span class="el-hl-accent">CP</span> or <span class="el-hl-amber">AP</span> in production?</div>
  <div class="el-subtitle mt-6">Tell us in the comments — what was the system, and what happened during the partition?</div>
</div>

<div v-click class="mt-12">
<div class="el-stat-strip" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">3</div><div class="cap">letters — C, A, P</div></div>
  <div class="el-stat-cell"><div class="fig">2</div><div class="cap">real choices — CP or AP</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--el-good)">0</div><div class="cap">systems that get all three</div></div>
</div>
</div>

<div v-click class="el-subtitle mt-10">Next video: <b>Microservices — Food Truck Festival</b></div>

<!--
Comment challenge: have you picked CP or AP in production? Tell us in the comments — what was the system, and what happened during the partition? Three letters — C, A, P. Two real choices — CP or AP. Zero systems that get all three. Next video: Microservices — Food Truck Festival.
-->