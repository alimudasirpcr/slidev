---
theme: default
title: "Latency vs Throughput — Explained With a Highway"
info: |
  ## Latency vs Throughput — Explained With a Highway
  Video 2 of System Design Explained series.
  Why one car's speed tells you nothing about total cars per hour.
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

<div class="mt-6">
  <span class="sig-stat" style="font-size:60px;color:var(--sig-dim)">10 min</span>
  <span class="sig-small" style="color:var(--sig-dim);margin-left:12px">per car</span>
  <span class="sig-stat" style="font-size:60px;color:var(--sig-dim);margin-left:40px">10</span>
  <span class="sig-small" style="color:var(--sig-dim);margin-left:12px">cars / hour</span>
</div>

<div v-click class="mt-4">
  <span class="sig-stat" style="font-size:60px;color:var(--sig-dim)">60 min</span>
  <span class="sig-small" style="color:var(--sig-dim);margin-left:12px">per car</span>
  <span class="sig-stat" style="font-size:60px;color:var(--sig-amber);margin-left:40px">10,000</span>
  <span class="sig-small" style="color:var(--sig-amber);margin-left:12px">cars / hour</span>
</div>

<div v-click class="mt-8">
  <div class="el-display" style="font-size:72px">Which one is <span class="sig-orange">fast</span>?</div>
</div>

<div v-click class="mt-6">
  <div class="sig-display">Latency vs Throughput</div>
</div>

<div v-click class="sig-sub mt-4">Explained With a Highway</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-timer-fill /> latency</span>
  <span class="el-chip warm"><ph-arrows-out-line-horizontal-fill /> throughput</span>
  <span class="el-chip good"><ph-road-horizon-fill /> highway</span>
</div>

<div v-click class="sig-small mt-6" style="color:var(--sig-dim)">Video 2 of System Design Explained</div>

<!--
Frame 0: You're looking at two scenarios. One car takes 10 minutes to get there, but only 10 cars make it per hour. Another car takes a whole hour, but 10,000 cars per hour get through. Which one would you call fast? That's the trap. You can't answer that question with one number.
Frame 1: Here's the second scenario. One car takes 60 minutes. But ten thousand cars per hour make it. These two numbers — travel time and cars per hour — are measuring completely different things.
Frame 2: So which one is fast? The 10-minute car feels fast for you. The 10,000-cars-per-hour highway is fast for the system. They're both right. They're just answering different questions.
Frame 3: Latency versus throughput. Two words people treat like synonyms. They are not.
Frame 4: Explained with a highway — because a highway is the most intuitive place to see the difference.
Frame 5: Three key ideas today: latency, throughput, and the highway that ties them together.
Frame 6: This is Video 2 of System Design Explained. Let's get into it.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Today's roadmap</div>

<div class="mt-8 flex flex-wrap justify-center gap-4">
  <span class="el-chip hot">1 · Latency — one car's trip</span>
  <span class="el-chip warm">2 · Throughput — cars per hour</span>
  <span v-click class="el-chip good">3 · Bandwidth & Congestion</span>
</div>

<div v-click class="mt-4 flex flex-wrap justify-center gap-4">
  <span class="el-chip">4 · Carpool Lane vs More Lanes</span>
  <span class="el-chip">5 · Pipelining — even spacing</span>
</div>

<div v-click class="mt-4 flex flex-wrap justify-center gap-4">
  <span class="el-chip" style="border-color:var(--el-bad);color:var(--el-bad)">6 · Myth: Low Latency = High Throughput?</span>
</div>

<div v-click class="mt-6 flex flex-wrap justify-center gap-4">
  <span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill /> Bonus: p50 vs p95 vs p99</span>
  <span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill /> Cheat Sheet</span>
</div>

<div v-click class="mt-8 flex justify-center">
  <span class="sig-badge ghost">7</span>
</div>

<div v-click class="el-small mt-2" style="color:var(--sig-dim)">Item 7 is locked — the cheat sheet unlocks at the end.</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip"><ph-link-fill /> Prerequisite: Client-Server (Video 1)</span>
</div>

<!--
Frame 7: Here's the roadmap. Six topics, plus a locked bonus and a cheat sheet at the end. Items 1 through 3 are the foundation.
Frame 8: Item 3 — bandwidth and congestion. This is where we connect the highway structure to both metrics.
Frame 9: Items 4 and 5 are the optimization plays: carpool lane versus more lanes, and pipelining — spacing cars evenly instead of in bursts.
Frame 10: Item 6 is the myth-bust. We're going to kill the idea that low latency means high throughput once and for all.
Frame 11: The bonus and the cheat sheet are locked for now. They unlock at the end. That's your reward for sticking around.
Frame 12: Item 7 — the cheat sheet — is locked. It's the full analogy-to-term mapping on one card. You'll want to screenshot it.
Frame 13: And yes, this builds on Client-Server from Video 1. If you haven't seen it, the client is the car entering the highway and the server is the destination. Go watch that first.
Frame 14: Let's meet the cast.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# Who's on the highway

<div class="sig-flow mt-10">
  <div v-click class="sig-actor sig-rise"><div class="e"><ph-car-fill /></div><div class="l"><b>Car</b>a single request</div></div>
  <div v-click class="sig-actor warm sig-rise"><div class="e"><ph-timer-fill /></div><div class="l"><b>Timer</b>latency</div></div>
  <div v-click class="sig-actor good sig-rise"><div class="e"><ph-arrows-out-line-horizontal-fill /></div><div class="l"><b>Counter</b>throughput</div></div>
</div>

<div class="sig-flow mt-8">
  <div v-click class="sig-actor sig-rise"><div class="e"><ph-road-horizon-fill /></div><div class="l"><b>Highway</b>the network</div></div>
  <div v-click class="sig-actor dim sig-rise"><div class="e"><ph-traffic-cone-fill /></div><div class="l"><b>Jam</b>congestion</div></div>
  <div v-click class="sig-actor sig-rise"><div class="e"><ph-columns-fill /></div><div class="l"><b>Lanes</b>bandwidth</div></div>
</div>

<div v-click class="el-subtitle mt-10">One car's speed tells you <span class="sig-orange">nothing</span> about how many cars the highway can handle.</div>

<!--
Frame 15: Here are our actors. First up: the car. Every single request your system processes — every HTTP call, every database query, every cache lookup — is one car on the highway.
Frame 16: The timer. This measures how long one car takes to go from the on-ramp to the off-ramp. That's latency. Door to door. One car. One trip.
Frame 17: The counter. This counts how many cars exit the highway per hour. That's throughput. It doesn't care about any individual car. It counts total volume.
Frame 18: The highway itself. That's your network — the wires, the switches, the connections. Everything the cars travel on.
Frame 19: The traffic jam. Congestion. Too many cars, not enough space. Every car slows down. Latency spikes. Throughput drops. We've all been there.
Frame 20: The lanes. Bandwidth. More lanes means more cars can travel side by side. But here's the twist — more lanes doesn't make any one car faster. It just fits more cars at once.
Frame 21: And here's the one rule of this analogy: one car's speed tells you absolutely nothing about how many cars the highway can handle. That's why latency and throughput are separate metrics.
Frame 22: The cast is set. Now let's define the first metric.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 1</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Latency — one car's trip</h1>
  <span class="sig-badge">1</span>
</div>

<div class="el-subtitle mt-2">How long one car takes from on-ramp to off-ramp. Measured in <span class="sig-orange">time</span>.</div>

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card hot">
  <div class="hd"><ph-timer-fill style="color:var(--el-accent)" /> The definition</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-do" /> One request. One response. Round-trip time.</li>
    <li><ph-arrow-right-fill class="i-do" /> Units: milliseconds (ms) or seconds</li>
    <li><ph-arrow-right-fill class="i-do" /> User experience is driven by latency</li>
    <li><ph-arrow-right-fill class="i-do" /> Low latency = feels instant</li>
  </ul>
</div>

<div v-click class="el-card warm">
  <div class="hd"><ph-car-fill style="color:var(--el-accent-2)" /> Highway analogy</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-be" /> Car enters at mile 0</li>
    <li><ph-arrow-right-fill class="i-be" /> Car exits at mile 50</li>
    <li><ph-arrow-right-fill class="i-be" /> Travel time = 30 minutes</li>
    <li><ph-arrow-right-fill class="i-be" /> That 30 min IS the latency</li>
  </ul>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card" style="max-width:1000px">
    <div class="flex items-center gap-6">
      <div class="sig-badge">1</div>
      <div><b>Latency = the time for ONE car to go door-to-door.</b> It says nothing about traffic volume.</div>
    </div>
  </div>
</div>

<!--
Frame 23: Concept one: latency. How long does one car take to go from the on-ramp to the off-ramp? That's it. Measured in time — milliseconds or seconds. If latency is low, the user feels like the system is instant.
Frame 24: On the highway: a car enters at mile zero and exits at mile fifty. The travel time is thirty minutes. That thirty minutes IS the latency. It's a property of one car, one trip.
Frame 25: Latency equals the time for one car to go door-to-door. It says absolutely nothing about how many cars are on the road.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 1 (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Latency — real-world numbers</h1>
  <span class="sig-badge">1</span>
</div>

<div class="mt-8 flex justify-center gap-4">
  <div class="sig-stat" style="font-size:80px;color:var(--sig-orange)">50ms</div>
  <div class="sig-small" style="color:var(--sig-dim);align-self:center">typical database query</div>
  <div style="width:2px;height:40px;background:var(--sig-line);margin:0 20px;align-self:center"></div>
  <div class="sig-stat" style="font-size:80px;color:var(--sig-amber)">200ms</div>
  <div class="sig-small" style="color:var(--sig-dim);align-self:center">feels instant to user</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> Below 100ms feels truly instant; below 200ms still feels responsive.</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip bad"><ph-warning-fill /> Above 1 second — users start leaving</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Key insight:</b> A Ferrari completes the trip in 15 minutes. A freight truck takes 90 minutes. Same highway. <span class="sig-orange">Different latency.</span> Neither tells you how many vehicles per hour the highway moves.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Pause — if latency is just one car's time, what metric would a highway operator care about?</div>
</div>

<!--
Frame 26: Some real numbers. A typical database query takes about fifty milliseconds. At two hundred milliseconds, it still feels instant to a human. That's your benchmark.
Frame 27: Below 100ms feels truly instant; below 200ms still feels responsive. That's the gold standard for interactive systems.
Frame 28: Above one second, users start leaving. Amazon's 2006 study found every 100ms of added page load time cost 1% in sales.
Frame 29: Here's the key insight. A Ferrari completes the trip in fifteen minutes. A freight truck takes ninety minutes. Same highway, different latency. Neither tells you how many vehicles per hour the highway moves.
Frame 30: Pause here. If latency is just one car's time, what metric would the highway operator actually care about? Think about it before we move on.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Concept 2</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Throughput — cars per hour</h1>
  <span class="sig-badge">2</span>
</div>

<div class="el-subtitle mt-2">How many cars exit the highway per unit time. Measured in <span class="sig-amber">volume / time</span>.</div>

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card warm">
  <div class="hd"><ph-arrows-out-line-horizontal-fill style="color:var(--el-accent-2)" /> The definition</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-do" /> Total completed requests per time window</li>
    <li><ph-arrow-right-fill class="i-do" /> Units: requests/sec, MB/sec, cars/hour</li>
    <li><ph-arrow-right-fill class="i-do" /> System capacity is driven by throughput</li>
    <li><ph-arrow-right-fill class="i-do" /> High throughput = handles load</li>
  </ul>
</div>

<div v-click class="el-card">
  <div class="hd"><ph-road-horizon-fill style="color:var(--el-accent)" /> Highway analogy</div>
  <ul class="sig-list tight">
    <li><ph-arrow-right-fill class="i-be" /> Count cars exiting at mile 50</li>
    <li><ph-arrow-right-fill class="i-be" /> 600 cars exit per hour</li>
    <li><ph-arrow-right-fill class="i-be" /> That 600 cars/hr IS the throughput</li>
    <li><ph-arrow-right-fill class="i-be" /> Doesn't matter if each car took 30 min or 60</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center gap-12">
  <div style="text-align:center">
    <div class="sig-stat" style="font-size:72px;color:var(--sig-amber)">10</div>
    <div class="sig-small" style="color:var(--sig-dim)">cars/hr<br>1-lane rural road</div>
  </div>
  <div v-click style="text-align:center">
    <div class="sig-stat" style="font-size:72px;color:var(--sig-amber)">600</div>
    <div class="sig-small" style="color:var(--sig-dim)">cars/hr<br>2-lane highway</div>
  </div>
  <div v-click style="text-align:center">
    <div class="sig-stat" style="font-size:72px;color:var(--sig-amber)">10,000</div>
    <div class="sig-small" style="color:var(--sig-dim)">cars/hr<br>8-lane interstate</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-arrows-out-line-horizontal-fill /> Same car speed. Same latency. <b>60x more throughput</b> from rural road to interstate.</span>
</div>

<!--
Frame 31: Concept two: throughput. This is how many cars exit the highway per unit of time. Not how fast one car goes — how many get through. System capacity is all about throughput.
Frame 32: On the highway: count the cars exiting at mile fifty. If six hundred cars exit per hour, that's your throughput. It doesn't matter if each car took thirty minutes or sixty.
Frame 33: Let's make this concrete. A one-lane rural road might handle ten cars per hour. A two-lane highway handles six hundred. And an eight-lane interstate? Ten thousand.
Frame 34: Same car speed. Same latency per car. But sixty times more throughput from the rural road to the interstate. More lanes, more throughput.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Concept 2 (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Throughput — patterns</h1>
  <span class="sig-badge">2</span>
</div>

<div class="mt-6 grid grid-cols-3 gap-6">
  <div class="el-card deep" style="text-align:center">
    <div class="sig-stat" style="font-size:50px;color:var(--sig-good)">1,000</div>
    <div class="sig-small" style="color:var(--sig-dim)">req/s — simple API</div>
  </div>
  <div class="el-card deep" style="text-align:center">
    <div class="sig-stat" style="font-size:50px;color:var(--sig-amber)">50,000</div>
    <div class="sig-small" style="color:var(--sig-dim)">req/s — cached read</div>
  </div>
  <div class="el-card deep" style="text-align:center">
    <div class="sig-stat" style="font-size:50px;color:var(--sig-orange)">500,000</div>
    <div class="sig-small" style="color:var(--sig-dim)">req/s — CDN edge</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Key insight:</b> A freight train carries 10,000 cars per hour. Each car's trip takes 60 minutes. <span class="sig-amber">High throughput, high latency.</span> The train moves volume, not speed.</div>
  </div>
</div>

<!--
Frame 35: Here are real system numbers. A simple API endpoint might handle a thousand requests per second. A cached read hits fifty thousand. And a CDN edge node can serve half a million.
Frame 36: Key insight: a freight train carries ten thousand cars per hour. Each car's trip takes sixty minutes. That's high throughput with high latency. The train moves volume, not speed.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Concept 2 (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Throughput — the four quadrants</h1>
  <span class="sig-badge">2</span>
</div>

<div class="mt-8 grid grid-cols-2 gap-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="el-card">
    <div style="text-align:center">
      <div class="sig-small" style="color:var(--sig-dim)">Ferrari on a one-lane road</div>
      <div class="sig-stat" style="font-size:48px;color:var(--sig-orange)">Low latency<br>Low throughput</div>
    </div>
  </div>
  <div class="el-card warm">
    <div style="text-align:center">
      <div class="sig-small" style="color:var(--sig-dim)">Freight train</div>
      <div class="sig-stat" style="font-size:48px;color:var(--sig-amber)">High latency<br>High throughput</div>
    </div>
  </div>
</div>

<div v-click class="mt-6 grid grid-cols-2 gap-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="el-card bad">
    <div style="text-align:center">
      <div class="sig-small" style="color:var(--sig-dim)">Worst case: traffic jam</div>
      <div class="sig-stat" style="font-size:48px;color:var(--sig-bad)">High latency<br>Low throughput</div>
    </div>
  </div>
  <div class="el-card good">
    <div style="text-align:center">
      <div class="sig-small" style="color:var(--sig-dim)">Holy grail</div>
      <div class="sig-stat" style="font-size:48px;color:var(--sig-good)">Low latency<br>High throughput</div>
    </div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><ph-star-fill /> Low latency AND high throughput — that's what well-designed systems aim for.</span>
</div>

<!--
Frame 37: And here's the pattern you should start seeing. A Ferrari on a one-lane road: low latency, low throughput. A freight train: high latency, high throughput.
Frame 38: The worst case: a traffic jam. High latency and low throughput. Every car is slow and few cars get through. That's congestion.
Frame 39: The holy grail: low latency AND high throughput. Every car is fast AND there are lots of them. This is what well-designed systems aim for.
Frame 40: Low latency and high throughput — that's the target. Now let's see why people get confused between the two.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Pause and predict</div>

<div class="el-display mt-6" style="font-size:96px">If every car<br>slows down <span class="sig-orange">10x</span>...</div>

<div class="el-subtitle mt-8">...does throughput drop by 10x?</div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>Think before I answer. Does slower latency always mean lower throughput?</div>
</div>

<!--
Frame 41: Here's a question to test your intuition. If every car on the highway slows down by ten times — so latency goes from 30 minutes to 300 minutes — does throughput also drop by ten times? Think about it.
Frame 42: The answer might surprise you. And that's exactly what we're about to explore.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>Low latency <span class="sig-bad">does NOT</span> mean high throughput</h1>

<div class="el-compare mt-8">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body" style="color:var(--el-ink)"><b>"Fast response time means the system handles lots of load."</b></div>
    <div class="el-small" style="color:var(--el-bad)">A Ferrari is low-latency. It carries one person. Fast car, terrible throughput.</div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">V</span>REALITY</div>
    <div class="el-body" style="color:var(--el-ink)"><b>"Latency and throughput are independent metrics. You optimize them separately."</b></div>
    <div class="el-small" style="color:var(--el-good)">A freight train is high-throughput. Each car takes an hour. Volume, not speed.</div>
  </div>
</div>

<div v-click class="mt-8 grid grid-cols-2 gap-8">
  <div class="el-card bad">
    <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Common mistakes</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> "Our p99 is 50ms — we can handle anything"</li>
      <li><ph-x-circle-fill class="i-no" /> "Add a cache — throughput will go up"</li>
      <li><ph-x-circle-fill class="i-no" /> "Low latency means we don't need to scale"</li>
      <li><ph-x-circle-fill class="i-no" /> "High throughput means the system is fast"</li>
    </ul>
  </div>
  <div class="el-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> The right thinking</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Measure latency AND throughput separately</li>
      <li><ph-check-circle-fill class="i-ok" /> Optimize for user experience (latency) OR capacity (throughput)</li>
      <li><ph-check-circle-fill class="i-ok" /> A cache helps latency; more servers helps throughput</li>
      <li><ph-check-circle-fill class="i-ok" /> Always ask: are we optimizing speed or volume?</li>
    </ul>
  </div>
</div>

<!--
Frame 43: Myth-bust time. Low latency does NOT mean high throughput. These are the words I hear in every system design interview and they're wrong every time.
Frame 44: The myth says fast response time means the system handles lots of load. Reality: latency and throughput are independent metrics. You optimize them separately. A Ferrari is low-latency and carries one person. A freight train is high-throughput and each car takes an hour.
Frame 45: Here are the common mistakes. "Our p99 is 50ms — we can handle anything." Wrong. "Add a cache — throughput will go up." A cache helps latency. Throughput needs more servers. "Low latency means we don't need to scale." Dangerous. "High throughput means the system is fast." Also wrong.
Frame 46: The right thinking: measure them separately, optimize for user experience or capacity as needed, and always ask which one you're optimizing.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>The takeaway</h1>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:30ch; text-align:center">
    <span class="mark">"</span>A Ferrari is <span class="sig-orange">low-latency.</span> A freight train is <span class="sig-amber">high-throughput.</span> They are not the same vehicle.<span class="mark">"</span>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip bad"><ph-warning-fill /> The #1 mistake in system design interviews: conflating these two metrics.</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Answer to the pause question:</b> If every car slows 10x, throughput <span class="sig-orange">might</span> drop 10x — but not if you add more cars or more lanes. Slower cars + more lanes = same throughput. Latency and throughput are <span class="sig-amber">independent levers</span>.</div>
  </div>
</div>

<!--
Frame 47: A Ferrari is low-latency. A freight train is high-throughput. They are not the same vehicle.
Frame 48: The number one mistake in system design interviews: conflating these two metrics. Don't be that candidate.
Frame 49: And here's the answer to our pause question. If every car slows ten times, throughput might drop ten times — but not if you add more cars or more lanes. Slower cars plus more lanes equals the same throughput. Latency and throughput are independent levers.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Bridge</div>

<div class="el-display mt-6" style="font-size:64px">Now that we know latency and throughput are <span class="sig-orange">independent</span>...</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-quote" style="font-size:40px; max-width:36ch; text-align:center">
    ...let's look at the <span class="sig-amber">three factors</span> that connect them.
  </div>
</div>

<div v-click class="mt-8 flex justify-center gap-4">
  <span class="el-chip hot"><ph-columns-fill /> Bandwidth</span>
  <span class="el-chip warm"><ph-traffic-cone-fill /> Congestion</span>
  <span class="el-chip good"><ph-arrows-clockwise-fill /> Pipelining</span>
</div>

<!--
Frame 50: Now that we know latency and throughput are independent, let's look at the three factors that connect them.
Frame 51: Bandwidth, congestion, and pipelining — the three highway levers that link these two metrics together.
Frame 52: Bandwidth is the number of lanes. Congestion is the traffic jam. Pipelining is even spacing. These are the dials you can turn.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Concept 3</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Bandwidth, Congestion & Pipelining</h1>
  <span class="sig-badge">3</span>
</div>

<div class="el-subtitle mt-2">Three highway factors that connect latency to throughput.</div>

<div class="mt-6">
  <div class="el-card hot">
    <div class="hd"><ph-columns-fill style="color:var(--el-accent)" /> Bandwidth = number of lanes</div>
    <div class="sig-small">More lanes means more cars travel <b>side by side</b>. Each car's speed doesn't change — but total cars per hour goes up.</div>
  </div>
</div>

<div v-click class="mt-4">
  <div class="el-card warm">
    <div class="hd"><ph-traffic-cone-fill style="color:var(--el-accent-2)" /> Congestion = traffic jam</div>
    <div class="sig-small">Too many cars, not enough space. <b>Every car slows down.</b> Latency spikes. Throughput collapses. The highway is overloaded.</div>
  </div>
</div>

<div v-click class="mt-4">
  <div class="el-card good">
    <div class="hd"><ph-arrows-clockwise-fill style="color:var(--el-good)" /> Pipelining = cars spaced evenly</div>
    <div class="sig-small">Instead of bursts of cars with gaps, <b>space them evenly</b>. Same speed, same lanes — but throughput doubles because there are no empty gaps.</div>
  </div>
</div>

<!--
Frame 53: Concept three brings it all together. Bandwidth first — it's the number of lanes. More lanes means more cars travel side by side. Each car's speed doesn't change, but total cars per hour goes up. In system design, that's horizontal scaling.
Frame 54: Congestion — the traffic jam. Too many cars, not enough space. Every car slows down. Latency spikes and throughput collapses. In system design, that's server overload.
Frame 55: Pipelining — cars spaced evenly. Instead of bursts of cars with big gaps, space them evenly. Same speed, same lanes, but throughput doubles because there are no empty gaps. In system design, that's HTTP keep-alive and request batching.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Concept 3 (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Pipelining visualized</h1>
  <span class="sig-badge">3</span>
</div>

<div class="mt-6">
  <div class="grid grid-cols-2 gap-8">
    <div class="el-card bad">
      <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Without pipelining</div>
      <div style="display:flex;gap:4px;align-items:center;margin:12px 0">
        <span style="background:var(--el-bad);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
        <span style="width:80px;border-top:2px dashed var(--el-dim)"></span>
        <span style="width:80px;border-top:2px dashed var(--el-dim)"></span>
        <span style="width:80px;border-top:2px dashed var(--el-dim)"></span>
        <span style="background:var(--el-bad);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
      </div>
      <div class="sig-small" style="color:var(--el-bad)">Gaps = wasted highway. Cars leave empty space behind them.</div>
    </div>
    <div class="el-card good">
      <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> With pipelining</div>
      <div style="display:flex;gap:4px;align-items:center;margin:12px 0">
        <span style="background:var(--el-good);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
        <span style="width:12px"></span>
        <span style="background:var(--el-good);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
        <span style="width:12px"></span>
        <span style="background:var(--el-good);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
        <span style="width:12px"></span>
        <span style="background:var(--el-good);padding:8px 20px;border-radius:8px;font-size:22px;font-weight:600">CAR</span>
      </div>
      <div class="sig-small" style="color:var(--el-good)">No gaps. Same highway, same speed — 4x the throughput.</div>
    </div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> Carpool lane: cuts latency for special cars. Does NOT increase total throughput — it shifts priority.</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip warm"><ph-columns-fill /> More lanes: increases throughput. Does NOT change latency per car.</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><ph-arrows-clockwise-fill /> Pipelining: increases throughput. Keeps latency the same. No extra hardware.</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>System design lesson:</b> Carpool lane = <span class="sig-orange">priority queue</span> (lowers latency for VIPs). More lanes = <span class="sig-amber">horizontal scaling</span> (more servers). Pipelining = <span class="sig-good">request batching / keep-alive</span> (fill the gaps).</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Pause — your API has 50ms latency but only 100 req/s. Which fix: carpool lane, more lanes, or pipelining?</div>
</div>

<!--
Frame 56: Here's the visual. Without pipelining, you get a car, then a huge gap, then another car. With pipelining, cars are evenly spaced — no gaps. Same highway, same speed, four times the throughput.
Frame 57: Carpool lane: cuts latency for special cars. Does NOT increase total throughput — it shifts priority. It's a priority queue.
Frame 58: More lanes: increases throughput. Does NOT change latency per car. It's horizontal scaling.
Frame 59: Pipelining: increases throughput, keeps latency the same, and requires no extra hardware. It's the cheapest win.
Frame 60: System design lesson: carpool lane equals priority queue. More lanes equals horizontal scaling. Pipelining equals request batching and keep-alive. Three different optimizations, three different outcomes.
Frame 61: Pause here. Your API has fifty millisecond latency but only a hundred requests per second. Which fix do you pick? The answer is pipelining — you're leaving gaps. Fill them first.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat Sheet</div>

<div class="el-display mt-4" style="font-size:72px">Highway <span class="sig-orange">Decoder Ring</span></div>

<div class="el-subtitle mt-4">Every analogy term mapped to its system design equivalent.</div>

<div class="el-card hot mt-8" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Highway</th><th>System Design</th><th>What it measures</th></tr></thead>
    <tbody>
      <tr><td class="band">One car's trip time</td><td class="who">Latency</td><td style="color:var(--sig-dim)">Time for one request</td></tr>
      <tr><td class="band">Cars per hour</td><td class="who">Throughput</td><td style="color:var(--sig-dim)">Completed requests / time</td></tr>
      <tr><td class="band">Number of lanes</td><td class="who">Bandwidth</td><td style="color:var(--sig-dim)">Max parallel capacity</td></tr>
      <tr><td class="band">Traffic jam</td><td class="who">Congestion</td><td style="color:var(--sig-dim)">Overload → both metrics suffer</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="el-card mt-4" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Highway</th><th>System Design</th><th>What it measures</th></tr></thead>
    <tbody>
      <tr><td class="band">Carpool lane</td><td class="who">Priority queue</td><td style="color:var(--sig-dim)">Low latency for VIP requests</td></tr>
      <tr><td class="band">More lanes</td><td class="who">Horizontal scaling</td><td style="color:var(--sig-dim)">More servers = more throughput</td></tr>
      <tr><td class="band">Even car spacing</td><td class="who">Pipelining / batching</td><td style="color:var(--sig-dim)">Fill gaps = more throughput free</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-camera-fill /> Pause and screenshot this — your decoder ring for the whole video.</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue accent"><span class="ico"></span>Quick check: can you name all 6 mappings from memory?</div>
</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip" style="color:var(--sig-dim);border-color:var(--sig-dim)">Ferrari = low latency, low throughput</span>
  <span class="el-chip" style="color:var(--sig-dim);border-color:var(--sig-dim)">Freight train = high latency, high throughput</span>
</div>

<!--
Frame 62: This is your cheat sheet — the highway decoder ring. Every analogy term mapped to its system design equivalent.
Frame 63: The second row: carpool lane equals priority queue. More lanes equals horizontal scaling. Even car spacing equals pipelining and batching.
Frame 64: Pause and screenshot this. This is your decoder ring for the whole video.
Frame 65: Quick check — can you name all six mappings from memory? If you can, you've internalized the analogy.
Frame 66: And remember: a Ferrari is low latency, low throughput. A freight train is high latency, high throughput. They're both valid design choices depending on your use case.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>
<div class="flex items-center gap-4 mt-2">
  <h1>p50 vs p95 vs p99 Latency</h1>
  <span class="sig-badge ghost">B</span>
</div>

<div class="el-subtitle mt-2">Why <span class="sig-orange">average latency</span> lies — and what to measure instead.</div>

<div class="grid grid-cols-3 gap-6 mt-8">

<div v-click class="el-card">
  <div class="hd"><ph-percent-fill style="color:var(--el-accent)" /> p50 (median)</div>
  <div class="sig-stat" style="font-size:72px;color:var(--sig-orange)">50ms</div>
  <div class="sig-small" style="color:var(--sig-dim)">Half the requests are faster than this. Half are slower. The "typical" experience.</div>
</div>

<div v-click class="el-card warm">
  <div class="hd"><ph-percent-fill style="color:var(--el-accent-2)" /> p95</div>
  <div class="sig-stat" style="font-size:72px;color:var(--sig-amber)">120ms</div>
  <div class="sig-small" style="color:var(--sig-dim)">95% of requests are faster. 5% are slower. The "most users" experience.</div>
</div>

<div v-click class="el-card bad">
  <div class="hd"><ph-percent-fill style="color:var(--el-bad)" /> p99 (tail)</div>
  <div class="sig-stat" style="font-size:72px;color:var(--sig-bad)">850ms</div>
  <div class="sig-small" style="color:var(--sig-dim)">99% are faster. The slowest 1%. The "unlucky user" experience. This is tail latency.</div>
</div>

</div>

<div v-click class="mt-6">
  <div class="el-card deep">
    <div class="hd"><ph-clipboard-text-fill style="color:var(--el-dim)" /> Real numbers from a production API</div>
    <table class="sig-table">
      <thead><tr><th>Percentile</th><th>Latency</th><th>What it means</th></tr></thead>
      <tbody>
        <tr><td class="band">p50</td><td class="who">45ms</td><td style="color:var(--sig-dim)">Typical — feels instant</td></tr>
        <tr><td class="band">p90</td><td class="who">89ms</td><td style="color:var(--sig-dim)">9 in 10 users see this or better</td></tr>
        <tr><td class="band">p95</td><td class="who">142ms</td><td style="color:var(--sig-dim)">1 in 20 users sees this</td></tr>
        <tr><td class="band">p99</td><td class="who" style="color:var(--sig-bad)">1,240ms</td><td style="color:var(--sig-dim)">1 in 100 users — over a second!</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip bad"><ph-warning-fill /> Average = 78ms. But p99 = 1,240ms. The average hides the tail completely.</span>
</div>

<div v-click class="mt-4 flex justify-center gap-4">
  <span class="el-chip hot"><ph-graph-fill /> Highway analogy: p50 = normal traffic. p99 = the one car stuck behind a crash.</span>
</div>

<!--
Frame 67: Bonus segment: p50 versus p95 versus p99 latency. If you've ever reported average latency, you've been lying. Here's why. P50 is the median — half the requests are faster, half are slower. That's the typical experience.
Frame 68: P95 — 95 percent of requests are faster than this. Five percent are slower. This is the "most users" experience. Already significantly worse than p50.
Frame 69: P99 — the tail. Ninety-nine percent of requests are faster. The slowest one percent. This is the unlucky user experience. P99 is 850ms while p50 is 50ms. That's a seventeen times difference.
Frame 70: Here are real numbers from a production API. P50 is 45 milliseconds. P90 is 89. P95 is 142. And p99? One thousand two hundred and forty milliseconds. Over a second.
Frame 71: The average is 78 milliseconds. But p99 is 1,240 milliseconds. The average hides the tail completely. That's why you never report just the average.
Frame 72: Highway analogy: p50 is normal traffic. P99 is the one car stuck behind a crash on lane one. Same highway, same day — wildly different experience.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>
<div class="flex items-center gap-4 mt-2">
  <h1>Causes & fixes for tail latency</h1>
  <span class="sig-badge ghost">B</span>
</div>

<div class="mt-8 grid grid-cols-2 gap-6" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="el-card bad">
    <div class="hd"><ph-x-circle-fill style="color:var(--el-bad)" /> Causes of tail latency</div>
    <ul class="sig-list tight">
      <li><ph-x-circle-fill class="i-no" /> Garbage collection pauses</li>
      <li><ph-x-circle-fill class="i-no" /> Disk I/O spikes & lock contention</li>
      <li><ph-x-circle-fill class="i-no" /> Network retransmissions</li>
      <li><ph-x-circle-fill class="i-no" /> Cache misses → slow database</li>
    </ul>
  </div>
  <div class="el-card good">
    <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> How to fix it</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> Cache the slow path</li>
      <li><ph-check-circle-fill class="i-ok" /> Pre-warm connections & timeouts</li>
      <li><ph-check-circle-fill class="i-ok" /> Priority queue (carpool lane)</li>
      <li><ph-check-circle-fill class="i-ok" /> Measure p99, not just averages</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Rule of thumb:</b> Always report <span class="sig-orange">p50 AND p99.</span> If p99 is more than 10x p50, you have a tail-latency problem. On the highway, that's a crash on lane 1 that backs up 1% of all cars by 20x.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-chip good"><ph-star-fill /> 1% of 1M req/s = 10,000 users/sec having a terrible experience. Measure p99.</span>
</div>

<!--
Frame 73: What causes tail latency? Garbage collection pauses. Disk I/O spikes and lock contention. Network retransmissions. Cache misses that fall through to a slow database. These are the crashes on lane one — rare but devastating.
Frame 74: How do you fix it? Cache the slow path. Pre-warm connections. Use timeouts and retries. Add a carpool lane — a priority queue for critical requests. And most importantly, measure p99.
Frame 75: Rule of thumb: always report p50 AND p99. If p99 is more than ten times p50, you have a tail-latency problem. On the highway, that's a crash that backs up one percent of all cars by twenty times.
Frame 76: One percent of a million requests per second is ten thousand users per second having a terrible experience. Measure p99.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>In one line</div>

<div class="el-display mt-4" style="font-size:72px">Latency is <span class="sig-orange">one car's trip.</span><br>Throughput is <span class="sig-amber">cars per hour.</span></div>

<div class="el-stat-strip mt-14" style="max-width:1400px; margin-left:auto; margin-right:auto">
  <div class="el-stat-cell" style="padding-left:0"><div class="fig">2</div><div class="cap">independent metrics — optimize each</div></div>
  <div class="el-stat-cell"><div class="fig">3</div><div class="cap">highway levers: bandwidth, congestion, pipelining</div></div>
  <div class="el-stat-cell"><div class="fig" style="color:var(--el-good)">1</div><div class="cap">rule: always measure p50 + p99</div></div>
</div>

<div v-click class="el-subtitle mt-12">A Ferrari is fast for one. A freight train moves volume. <span class="sig-orange">Know which one your system needs.</span></div>

<div v-click class="mt-10 flex justify-center">
  <div class="el-challenge" style="max-width:1200px; margin-left:auto; margin-right:auto">
    <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
    <div class="el-display" style="font-size:52px">Have you optimized for latency<br>when you <span class="sig-orange">needed throughput</span> — or vice versa?</div>
    <div class="el-subtitle mt-4">Tell us in the comments. What happened?</div>
  </div>
</div>

<div v-click class="mt-10 flex justify-center gap-4">
  <span class="el-chip" style="color:var(--sig-dim);border-color:var(--sig-dim)">Next video: Availability — Explained With a Hospital</span>
</div>

<div v-click class="mt-4 sig-small" style="color:var(--sig-dim)">Video 2 of System Design Explained · subscribe for weekly episodes</div>

<!--
Frame 77: In one line: latency is one car's trip. Throughput is cars per hour. Two numbers, two independent metrics, two different optimization targets.
Frame 78: Two independent metrics — optimize each. Three highway levers: bandwidth, congestion, pipelining. One rule: always measure p50 and p99.
Frame 79: A Ferrari is fast for one. A freight train moves volume. Know which one your system needs.
Frame 80: Here's the comment challenge. Have you optimized for latency when you needed throughput — or the other way around? Tell us in the comments. What happened?
Frame 81: Next video: Availability — Explained With a Hospital. Because a highway that's sometimes closed is a very different problem from a slow highway. That's coming up in Video 3.
-->