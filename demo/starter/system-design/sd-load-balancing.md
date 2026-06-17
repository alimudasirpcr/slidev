---
theme: default
title: "Load Balancing — Explained With a Hotel Front Desk"
info: |
  ## Load Balancing — Explained With a Hotel Front Desk
  Video 5 of System Design Explained series.
  Five clerks, one manager directing guests — that is load balancing.
  Covers: load balancer, round-robin, least-connections, health check,
  sticky session, server pool, failover, weighted routing.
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

<div class="el-kicker"><span class="dot"></span>System Design · Video 5</div>

<div class="sig-display mt-6 sig-rise">10,000 guests.</div>
<div v-click class="sig-display sig-orange sig-pop">5 clerks.</div>
<div v-click class="el-subtitle mt-4">One manager decides who goes where. That manager is the load balancer.</div>

<div v-click class="mt-10 flex justify-center gap-4">
  <span class="el-chip hot">round-robin</span>
  <span class="el-chip warm">least-connections</span>
  <span class="el-chip good">weighted routing</span>
</div>

<div v-click class="sig-sub mt-8">Video 5 of System Design Explained — every term explained the moment it appears</div>

<!--
Narration (HOOK): Ten thousand guests walk into a hotel. Five clerks stand at the front desk. One manager decides who goes to which clerk. That manager is the load balancer — and the algorithm it uses decides whether your ten thousand users get served in milliseconds or stuck in line forever. Welcome to Video 5 of System Design Explained. Today: Load Balancing — Explained With a Hotel Front Desk.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The journey</div>

<h1>8 terms, one front desk</h1>

<div class="mt-6 text-center">
  <span class="el-badge">1</span> <span class="el-chip hot">the model: load balancer, server pool, failover</span>
</div>
<div class="mt-2 text-center">
  <span class="el-badge">2</span> <span class="el-chip warm">the algorithms: round-robin, least-connections, weighted</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="el-badge">3</span> <span class="el-chip">health check + sticky session</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="el-badge">4</span> <span class="el-chip sig-dim">🔒 the myth: round-robin is good enough</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="el-badge">5</span> <span class="el-chip good">cheat sheet: front desk → load balancer</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="el-badge">6</span> <span class="el-chip">bonus: nginx config, live distribution</span>
</div>

<div v-click class="mt-8 sig-dim">one analogy, one hotel — every concept maps to an object in that world</div>

<!--
Narration: Here's the journey. The model — what a load balancer is and why you need one. The algorithms — how it decides who goes where. Then health check and sticky session. Item four is locked — it's the one that surprises most people. Then the cheat sheet, and a live bonus where we look at a real nginx config. One analogy, one hotel — every concept maps to an object in that world.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1>Who is in the hotel</h1>

<div class="sig-flow mt-10">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l"><b>guest</b> · the request</div></div>
  <div class="sig-actor warm"><div class="e"><ph-call-bell-fill /></div><div class="l"><b>manager</b> · load balancer</div></div>
  <div class="sig-actor good"><div class="e"><ph-desktop /></div><div class="l"><b>clerk</b> · server</div></div>
  <div class="sig-actor dim"><div class="e"><ph-users-three /></div><div class="l"><b>all clerks</b> · server pool</div></div>
</div>

<div v-click class="sig-sub mt-10">The guest never picks a clerk. <span class="sig-orange">The manager does.</span> That decision — and the rules behind it — is the entire video.</div>

<!--
Narration: Here are the actors. The guest walks in — that's the incoming request. The manager at the front desk — that's the load balancer. The clerks behind the desk — those are your servers. And all the clerks on duty — that's the server pool. The guest never picks a clerk. The manager does. That decision, and the rules behind it, is what we're here to understand.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The model</div>

# Why you need a manager

<div class="sig-card bad mt-6">
  <div class="hd"><ph-x-circle-fill class="sig-bad" /> Without a load balancer</div>
  <ul class="sig-list tight">
    <li><ph-x-circle-fill class="i-no" /> Guest picks a clerk at random — some get swamped</li>
    <li><ph-x-circle-fill class="i-no" /> One clerk has 40 guests, another has 2</li>
    <li><ph-x-circle-fill class="i-no" /> A clerk goes on break — guests still line up at their desk</li>
    <li><ph-x-circle-fill class="i-no" /> VIP guests wait behind a tour group</li>
  </ul>
</div>

<div v-click class="sig-dim sig-small mt-6">No coordination = chaos. Some clerks idle, others drowning.</div>

<!--
Narration: Without a load balancer, guests pick a clerk at random. One clerk gets forty guests while another sits idle. A clerk goes on break and guests still line up at their empty desk. VIPs wait behind a tour group. No coordination means chaos — some clerks idle, others drowning.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The model (continued)</div>

# With a load balancer — the manager

<div class="sig-card good mt-6">
  <div class="hd"><ph-check-circle-fill class="sig-good" /> With a load balancer</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Manager distributes guests evenly</li>
    <li><ph-check-circle-fill class="i-ok" /> No single clerk gets overwhelmed</li>
    <li><ph-check-circle-fill class="i-ok" /> Clerk goes on break? Manager redirects instantly</li>
    <li><ph-check-circle-fill class="i-ok" /> VIP guests get routed to senior clerks</li>
  </ul>
</div>

<div v-click class="mt-6 sig-dim sig-small">The load balancer sits between the client and the server pool — it is the single entry point.</div>

<!--
Narration: With a load balancer — the manager — every guest is distributed evenly. No single clerk is overwhelmed. A clerk goes on break? The manager redirects instantly. VIPs get the senior clerk. The load balancer sits between the client and the server pool. It is the single entry point.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithm 01</div>

# Round-robin — next guest, next clerk

<div class="sig-flow mt-8">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l">guest 1</div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor good"><div class="e"><ph-desktop /></div><div class="l"><b>clerk A</b></div></div>
</div>
<div v-click class="sig-flow mt-4">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l">guest 2</div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor warm"><div class="e"><ph-desktop /></div><div class="l"><b>clerk B</b></div></div>
</div>
<div v-click class="sig-flow mt-4">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l">guest 3</div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor"><div class="e"><ph-desktop /></div><div class="l"><b>clerk C</b></div></div>
</div>
<div v-click class="sig-flow mt-4">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l">guest 4</div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor good"><div class="e"><ph-desktop /></div><div class="l"><b>clerk A again</b></div></div>
</div>

<!--
Narration: Round-robin is the simplest algorithm. Guest one goes to clerk A. Guest two goes to clerk B. Guest three goes to clerk C. Guest four wraps around — back to clerk A. Simple, fair, predictable.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithm 01 (continued)</div>

# Round-robin — the problem

<div class="sig-card warm mt-8">
  <div class="hd"><ph-warning-fill class="sig-amber" /> The problem</div>
  <p class="sig-small">Guest 1 is asking for a room change — takes 2 minutes. Guest 4 just needs a key — takes 10 seconds. But clerk A is still busy with guest 1 when guest 4 arrives. <span class="sig-bad">Round-robin ignores how busy each clerk is.</span></p>
</div>

<div v-click class="mt-6 sig-dim sig-small">It distributes <em>position</em> evenly — not <em>load</em>.</div>

<!--
Narration: But here's the problem. Guest one is asking for a room change — that takes two minutes. Guest four just needs a new key — ten seconds. But clerk A is still busy with guest one when guest four arrives. Round-robin ignores how busy each clerk is. It distributes position, not load.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithm 02</div>

# Least-connections — shortest line wins

<div class="mt-8 flex justify-center gap-6">
  <div class="sig-card deep" style="min-width: 200px">
    <div class="hd">Clerk A</div>
    <div class="sig-stat sig-bad">7</div>
    <div class="sig-dim sig-small">guests in line</div>
  </div>
  <div class="sig-card deep" style="min-width: 200px">
    <div class="hd">Clerk B</div>
    <div class="sig-stat sig-amber">3</div>
    <div class="sig-dim sig-small">guests in line</div>
  </div>
  <div v-click class="sig-card hot" style="min-width: 200px">
    <div class="hd">Clerk C <span class="sig-good">← shortest</span></div>
    <div class="sig-stat sig-good">1</div>
    <div class="sig-dim sig-small">guests in line</div>
  </div>
</div>

<div v-click class="mt-8">
  <div class="sig-flow">
    <div class="sig-actor"><div class="e"><ph-user /></div><div class="l">new guest</div></div>
    <div class="sig-arrow"></div>
    <div class="sig-actor good"><div class="e"><ph-desktop /></div><div class="l"><b>Clerk C</b> · 1 guest</div></div>
  </div>
</div>

<div v-click class="mt-6 sig-dim sig-small">Instead of rotating blindly, the manager checks who has the fewest guests right now.</div>

<!--
Narration: Least-connections fixes this. Instead of rotating blindly, the manager checks: how many guests does each clerk have right now? Clerk A has seven. Clerk B has three. Clerk C has one. The new guest goes to clerk C — the shortest line.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithm 02 (continued)</div>

# Why least-connections wins

<div class="mt-8 sig-card good">
  <div class="hd"><ph-check-circle-fill class="sig-good" /> Why it wins</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Tracks active connections per server</li>
    <li><ph-check-circle-fill class="i-ok" /> New request → server with fewest active connections</li>
    <li><ph-check-circle-fill class="i-ok" /> Handles slow requests naturally — busy servers get fewer new guests</li>
  </ul>
</div>

<div v-click class="mt-6 sig-card deep">
  <div class="hd"><ph-lightning-fill class="sig-amber" /> Key insight</div>
  <p class="sig-small">A slow server naturally gets fewer new guests because its connection count stays high. The algorithm self-corrects without any manual tuning.</p>
</div>

<!--
Narration: Why it wins: it tracks active connections per server. New request goes to the server with the fewest active connections. Slow requests? No problem — a busy server naturally gets fewer new guests. A slow server's connection count stays high, so the algorithm self-corrects without any manual tuning. This is why least-connections almost always beats round-robin in real traffic.
-->

---
class: signal-deck center
---

<div class="el-cue mt-20"><span class="ico"></span>Pause — predict: A hotel has 3 clerks. Clerk A finishes requests in 50ms, B in 100ms, C in 200ms. Round-robin sends equal traffic to all three. Which clerk becomes the bottleneck?</div>

<div v-click class="mt-8 sig-card" style="max-width: 600px; margin: 0 auto">
  <div class="hd"><ph-lightbulb-fill class="sig-amber" /> Think about it</div>
  <p class="sig-small">C is four times slower. In round-robin, C gets the same number of guests as A — but each guest ties C up four times longer. <span class="sig-orange">C's line grows while A sits idle between guests.</span> Least-connections would fix this automatically.</p>
</div>

<!--
Narration (POE PAUSE 1): Time for a prediction. Three clerks. A finishes in 50 milliseconds, B in 100, C in 200. Round-robin sends equal traffic to all three. Which clerk becomes the bottleneck? Think about it. C is four times slower. In round-robin, C gets the same number of guests as A — but each guest ties C up four times longer. C's line grows while A sits idle between guests. Least-connections would fix this automatically by sending fewer new guests to C.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithm 03</div>

# Weighted routing — senior clerk handles VIPs

<div class="mt-6">
  <table class="sig-table">
    <thead><tr><th>Clerk</th><th>Weight</th><th>Share of guests</th><th>Profile</th></tr></thead>
    <tbody>
      <tr><td class="who">Clerk A</td><td class="band">1</td><td>20%</td><td class="sig-dim">Junior — standard requests</td></tr>
      <tr v-click><td class="who">Clerk B</td><td class="band">2</td><td>40%</td><td class="sig-dim">Senior — handles complex requests</td></tr>
      <tr v-click><td class="who">Clerk C</td><td class="band">2</td><td>40%</td><td class="sig-dim">Senior — handles complex requests</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="mt-8 sig-card warm">
  <div class="hd"><ph-star-fill class="sig-amber" /> Weighted round-robin</div>
  <p class="sig-small">A:1 B:2 C:2 → A gets every 5th guest, B gets 2 out of 5, C gets 2 out of 5. <span class="sig-amber">More capable servers handle more traffic.</span></p>
</div>

<div v-click class="mt-4 sig-dim sig-small">Weighted least-connections combines both: weight × active connections determines who gets the next guest.</div>

<!--
Narration: Weighted routing acknowledges that not all clerks are equal. Clerk A is junior — weight one, gets 20 percent of guests. Clerk B is senior — weight two, gets 40 percent. Clerk C is also senior — weight two, another 40 percent. In weighted round-robin: A gets every fifth guest, B and C each get two out of five. More capable servers handle more traffic. Weighted least-connections combines both ideas: the weight multiplied by active connections determines who gets the next guest.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Keeping the system alive</div>

# Health check + sticky session

<div class="grid grid-cols-2 gap-6 mt-6">

<div class="sig-card good">
  <div class="hd"><ph-heartbeat-fill class="sig-good" /> Health check</div>
  <p class="sig-small">Manager pings each clerk every 5 seconds: "Still at your desk?"</p>
  <div v-click class="mt-3 sig-small"><span class="sig-good">Response = alive.</span> <span class="sig-bad">No response = remove from pool.</span></div>
  <div v-click class="mt-2 sig-dim sig-small">Guests never get sent to a clerk who went on break.</div>
</div>

<div v-click class="sig-card warm">
  <div class="hd"><ph-hand-grabbing-fill class="sig-amber" /> Sticky session</div>
  <p class="sig-small">Returning guest goes back to the <b>same clerk</b> who helped them before.</p>
  <div class="mt-3 sig-small"><span class="sig-amber">Why:</span> the clerk remembers their preferences — no need to re-explain.</div>
  <div class="mt-2 sig-dim sig-small">In systems: session state stays on one server. But if that server dies, the session is lost.</div>
</div>

</div>

<!--
Narration: Two pieces that keep the system alive. Health check: the manager pings each clerk every five seconds — still at your desk? Response means alive. No response means remove from pool. Guests never get sent to a broken clerk. Sticky session: a returning guest goes back to the same clerk who helped them before. Why? That clerk remembers their preferences — no need to re-explain. In systems, session state stays on one server. But if that server dies, the session is lost.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Keeping the system alive (continued)</div>

# Failover — when a clerk leaves mid-conversation

<div class="sig-card hot mt-6" style="max-width: 600px; margin: 0 auto">
  <div class="hd"><ph-arrow-u-up-right-fill class="sig-orange" /> Failover</div>
  <p class="sig-small">Clerk leaves mid-conversation. Manager reroutes the guest to the next available clerk.</p>
  <div v-click class="mt-3 sig-small"><span class="sig-orange">In systems:</span> if a server goes down, the load balancer redirects traffic to healthy servers <b>instantly</b>.</div>
  <div v-click class="mt-2 sig-dim sig-small">Health checks detect the failure. Failover acts on it.</div>
</div>

<div v-click class="mt-6 text-center sig-dim sig-small">Together, health checks + sticky sessions + failover keep your hotel running even when clerks go on break.</div>

<!--
Narration: Failover: a clerk leaves mid-conversation. The manager reroutes the guest to the next available clerk. In systems, if a server goes down, the load balancer redirects traffic to healthy servers instantly. Health checks detect the failure. Failover acts on it. Together, these three keep your hotel running even when clerks go on break.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth vs reality</div>

# "Round-robin is good enough"

<div class="el-compare mt-6">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">✗</span>MYTH</div>
    <div class="el-body">"Round-robin distributes traffic evenly — it's simple and fair. That's good enough for most systems."</div>
    <div class="el-small">The assumption: equal rotation = equal load.</div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body">Round-robin distributes <em>position</em> evenly — not <em>load</em>. One slow server creates a bottleneck that round-robin will keep sending traffic to. <span class="sig-good">Least-connections almost always wins in real traffic</span> because it adapts to actual server load.</div>
    <div class="el-small">Fair position ≠ fair load. Use least-connections.</div>
  </div>
</div>

<div v-click class="mt-6 sig-card deep">
  <div class="hd"><ph-lightbulb-fill class="sig-amber" /> When round-robin IS fine</div>
  <p class="sig-small">When all servers are identical and all requests take the same time — for example, static content behind a CDN. But for APIs with varying request complexity, round-robin is the <span class="sig-bad">worst</span> choice.</p>
</div>

<!--
Narration (MYTH-BUST): "Round-robin distributes traffic evenly — it's simple and fair. Good enough for most systems." This is the myth. Round-robin distributes position evenly, not load. One slow server creates a bottleneck that round-robin keeps sending traffic to. Least-connections almost always wins in real traffic because it adapts to actual server load. When is round-robin fine? When all servers are identical and all requests take the same time — static content behind a CDN, for example. But for APIs with varying request complexity, round-robin is the worst choice.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Algorithms compared</div>

# How the front desk chooses

<div class="mt-6">
  <table class="sig-table">
    <thead><tr><th>Algorithm</th><th>Logic</th><th>Best for</th><th>Weakness</th></tr></thead>
    <tbody>
      <tr v-click><td class="who">Round-robin</td><td>Next guest → next clerk</td><td class="sig-dim">Identical servers, same-size requests</td><td class="sig-bad">Ignores load</td></tr>
      <tr v-click><td class="who">Least-connections</td><td>Next guest → fewest active guests</td><td class="sig-dim">Varying request sizes</td><td class="sig-good">Best general-purpose</td></tr>
      <tr v-click><td class="who">Weighted</td><td>Weight × connections</td><td class="sig-dim">Mixed server capacities</td><td class="sig-dim">Needs manual weight config</td></tr>
      <tr v-click><td class="who">IP hash (sticky)</td><td>Guest IP → same clerk</td><td class="sig-dim">Stateful sessions</td><td class="sig-bad">Uneven if some IPs send more</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> Least-connections is the default in nginx, HAProxy, and AWS ALB for a reason.</span>
</div>

<!--
Narration: Here's the comparison. Round-robin: next guest to next clerk. Fine for identical servers with same-size requests — but ignores load entirely. Least-connections: next guest to the fewest active guests. Best for varying request sizes — and the best general-purpose choice. Weighted: weight times connections. For mixed server capacities — but needs manual configuration. IP hash: same IP always goes to the same clerk — that's sticky session. Good for stateful sessions, but uneven if some IPs send way more traffic. Least-connections is the default in nginx, HAProxy, and AWS ALB for a reason. It works.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

# Front Desk → Load Balancer

<div class="mt-4 sig-card" style="max-width: 900px; margin: 0 auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-3 text-left">
    <div><ph-call-bell-fill class="pi sig-orange" /> front desk manager <span class="sig-dim">=</span> <b>load balancer</b></div>
    <div><ph-desktop class="pi sig-orange" /> clerk <span class="sig-dim">=</span> <b>server</b></div>
    <div><ph-users-three class="pi sig-orange" /> all clerks on duty <span class="sig-dim">=</span> <b>server pool</b></div>
    <div><ph-arrow-clockwise class="pi sig-amber" /> next guest, next clerk <span class="sig-dim">=</span> <b>round-robin</b></div>
    <div><ph-list-numbers class="pi sig-good" /> shortest line <span class="sig-dim">=</span> <b>least-connections</b></div>
    <div><ph-star class="pi sig-amber" /> senior clerk for VIPs <span class="sig-dim">=</span> <b>weighted routing</b></div>
  </div>
  <div class="text-center sig-dim mt-4 sig-small"><ph-camera class="pi" /> pause & screenshot — part 1 of 2</div>
</div>

<!--
Narration: And here's your decoder ring. Pause and screenshot this. Every concept maps to an object in the hotel. Front desk manager equals load balancer. Clerk equals server. All clerks on duty equals server pool. Next guest, next clerk equals round-robin. Shortest line equals least-connections. Senior clerk for VIPs equals weighted routing.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet (continued)</div>

# Front Desk → Load Balancer

<div class="mt-4 sig-card" style="max-width: 900px; margin: 0 auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-3 text-left">
    <div><ph-heartbeat class="pi sig-good" /> "still at your desk?" <span class="sig-dim">=</span> <b>health check</b></div>
    <div><ph-hand-grabbing class="pi sig-amber" /> same clerk for returning guest <span class="sig-dim">=</span> <b>sticky session</b></div>
    <div><ph-arrow-u-up-right class="pi sig-orange" /> redirect when clerk leaves <span class="sig-dim">=</span> <b>failover</b></div>
  </div>
  <div v-click class="text-center sig-dim mt-4 sig-small"><ph-camera class="pi" /> pause & screenshot — part 2 of 2 · nine terms, one analogy</div>
</div>

<!--
Narration: Health check — still at your desk? Same clerk for returning guest — sticky session. Redirect when clerk leaves — failover. Nine terms, one analogy, every concept accounted for. Now let's see this in action.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Bonus — nginx config</div>

# A real load balancer in 6 lines

<div class="sig-card deep mt-6" style="max-width: 700px">
  <div class="sig-mono sig-small" style="line-height: 1.8">
    <div><span class="sig-amber">upstream</span> hotel_front_desk {</div>
    <div>&nbsp;&nbsp;<span class="sig-amber">server</span> <span class="sig-good">clerk-a</span>:8080 <span class="sig-dim">weight=1;</span></div>
    <div>&nbsp;&nbsp;<span class="sig-amber">server</span> <span class="sig-good">clerk-b</span>:8080 <span class="sig-dim">weight=2;</span></div>
    <div>&nbsp;&nbsp;<span class="sig-amber">server</span> <span class="sig-good">clerk-c</span>:8080 <span class="sig-dim">weight=2;</span></div>
    <div>}</div>
    <div class="mt-2"><span class="sig-amber">server</span> {</div>
    <div>&nbsp;&nbsp;<span class="sig-amber">location</span> / {</div>
    <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="sig-orange">proxy_pass</span> http://hotel_front_desk;</div>
    <div>&nbsp;&nbsp;}</div>
    <div>}</div>
  </div>
</div>

<div v-click class="mt-6 sig-card warm">
  <div class="hd"><ph-chart-bar-fill class="sig-amber" /> Expected distribution</div>
  <div class="sig-flow mt-4">
    <div class="sig-chip">clerk-a: 20%</div>
    <div class="sig-chip warm">clerk-b: 40%</div>
    <div class="sig-chip warm">clerk-c: 40%</div>
  </div>
  <div class="sig-dim sig-small mt-3">nginx default: least-connections with weights. Health checks built in.</div>
</div>

<div v-click class="mt-4 sig-dim sig-small">That is a production load balancer in 6 lines of config. The hotel is real.</div>

<!--
Narration (BONUS): Let's see a real load balancer. This is nginx — the most widely used load balancer on the internet. Six lines. The upstream block defines your server pool: clerk A with weight one, clerk B with weight two, clerk C with weight two. The server block says: any request that comes in, proxy it to the upstream pool. Expected distribution: clerk A gets 20 percent, B and C each get 40 percent. Nginx defaults to least-connections with weights, and health checks are built in. That's a production load balancer in six lines of config. The hotel is real — and it's running most of the internet behind the scenes.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-20" style="max-width: 900px; margin-left: auto; margin-right: auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size: 64px">What algorithm does your<br /><span class="sig-orange">production load balancer</span> use?</div>
  <div class="sig-sub mt-6">Check your nginx or ALB config — is it round-robin? You might want to change it.</div>
</div>

<div v-click class="sig-sub mt-10">Video 5 · Load Balancing — Explained With a Hotel Front Desk</div>

<div v-click class="mt-6">
  <span class="el-chip good"><ph-chat-circle class="pi" /> next video: Caching — Explained With a Desk Drawer · your processor is starving without it</span>
</div>

<!--
Narration (OUTRO): Here's the comment challenge for this video: what algorithm does your production load balancer actually use? Check your nginx or ALB config — is it round-robin? After what you've learned today, you might want to change it. Next up: Caching — Explained With a Desk Drawer. Your processor does a billion operations per second, but without a cache, it starves 90 percent of the time. The desk drawer fixes that. See you there.
-->