---
theme: default
title: "Availability — Explained With a Hospital"
info: |
  ## Availability — Explained With a Hospital
  Video 3 of System Design Explained series.
  Why 99% uptime is not enough — and every nine you add cuts downtime by 10x.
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

<div class="el-kicker"><span class="dot"></span>System Design · Video 3</div>

<div class="el-display mt-6 sig-rise">99% uptime =</div>
<div v-click class="sig-display sig-orange sig-pop">3.65 days</div>
<div v-click class="el-subtitle mt-4">of closed doors per year.</div>

<div v-click class="mt-10 flex justify-center gap-4">
  <span class="el-chip hot">99.9% = 8.7 h</span>
  <span class="el-chip warm">99.99% = 52 min</span>
  <span class="el-chip">99.999% = 5 min</span>
</div>

<div v-click class="el-subtitle mt-8 sig-dim">Every nine you add cuts downtime by 10x.</div>

<div v-click class="mt-8">
  <div class="sig-display" style="font-size:72px">Availability,<br><span class="sig-orange">Explained With a Hospital.</span></div>
</div>

<div v-click class="el-subtitle mt-6">Video 3 of System Design Explained</div>

<div v-click class="mt-6">
  <span class="el-chip"><ph-graduation-cap-fill class="pi" /> Prerequisite: Client-Server (Video 1)</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-hospital-fill class="pi" /> A hospital that must stay open 24/7</span>
</div>

<!--
Welcome. 99% uptime sounds great, right? That's an A grade. But 99% uptime means your system is down for 3.65 days every single year. For a hospital, that's 3.65 days of doors closed, ambulances turned away, patients untreated. Push it to 99.9% and you're down 8.7 hours. Push it to 99.99% and you're down 52 minutes. Every nine you add cuts downtime by 10x. Today we're explaining availability — using a hospital that never closes, because patients don't schedule emergencies.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Agenda</div>

<div class="el-display mt-6" style="font-size:72px">What we'll <span class="sig-orange">cover</span></div>

<div class="mt-10 flex flex-col gap-5 items-center">
  <div v-click><span class="el-chip hot"><ph-door-fill class="pi" /> What is availability?</span></div>
  <div v-click><span class="el-chip warm"><ph-calculator-fill class="pi" /> The 9s math — downtime per year</span></div>
  <div v-click><span class="el-chip"><ph-lightning-fill class="pi" /> Redundancy & failover</span></div>
  <div v-click><span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-lock-fill class="pi" /> MTTR & downtime recovery</span></div>
  <div v-click><span class="el-chip" style="color:var(--el-dim);border-color:var(--el-dim)"><ph-warning-fill class="pi" /> Myth-bust: five nines</span></div>
  <div v-click><span class="el-chip good"><ph-code-fill class="pi" /> Bonus: calculate downtime from any %</span></div>
</div>

<div v-click class="el-small mt-6 sig-dim">Items 4 and 5 are locked — we'll earn them.</div>

<div v-click class="mt-4 flex justify-center">
  <span class="el-pill accent"><ph-timer-fill class="pi" /> ~9 minutes — let's go</span>
</div>

<!--
Here's the roadmap. We'll start with what availability actually means — in hospital terms. Then we'll do the math: how much downtime each "nine" really buys you. After that, redundancy and failover — the hospital's backup generator and shift handover. Items 4 and 5 are locked because you need the foundation first. MTTR and the myth-bust come after. And the bonus: a dead-simple formula to calculate downtime from any percentage. This will take about nine minutes. Let's go.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1 class="mt-4">Hospital roles <span class="sig-dim">= system concepts</span></h1>

<div class="sig-flow mt-12">
  <div class="sig-actor"><div class="e"><ph-hospital-fill /></div><div class="l"><b>Hospital</b>the system</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-door-fill /></div><div class="l"><b>Doors Open</b>availability</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor good"><div class="e"><ph-shield-check-fill /></div><div class="l"><b>SLA Sign</b>posted guarantee</div></div>
</div>

<div class="sig-flow mt-8">
  <div v-click class="sig-actor"><div class="e"><ph-battery-charging-fill /></div><div class="l"><b>Backup Generator</b>redundancy</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-arrows-clockwise-fill /></div><div class="l"><b>Shift Handover</b>failover</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor"><div class="e"><ph-clock-countdown-fill /></div><div class="l"><b>Doors Reopen</b>MTTR</div></div>
</div>

<div v-click class="el-subtitle mt-10">Patients don't schedule emergencies. <span class="sig-orange">The doors must stay open.</span></div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-x-circle-fill class="pi" /> doors closed = downtime</span>
  <span class="el-chip good"><ph-check-circle-fill class="pi" /> doors open = available</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-heart-fill class="pi" /> The analogy: hospital doors = system uptime</span>
</div>

<!--
Here's the cast. The hospital is your system. The doors being open — that's availability. The SLA sign on the wall — that's your posted guarantee to the outside world. The backup generator is redundancy. The shift handover is failover. And how fast the doors reopen after a closure — that's MTTR, Mean Time To Recovery. The one rule: patients don't schedule emergencies. The doors must stay open. Doors closed means downtime. Doors open means available. This is the core analogy that carries us through the whole video: hospital doors equal system uptime.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 <span class="el-badge">1</span></div>

<h1>What is <span class="sig-orange">availability?</span></h1>

<div class="el-subtitle mt-2">The fraction of time your system is up and serving traffic.</div>

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card hot">
  <div class="hd"><ph-hospital-fill style="color:var(--el-accent)" /> Hospital analogy</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Doors open = patients can enter</li>
    <li><ph-check-circle-fill class="i-ok" /> Doors closed = turned away</li>
    <li><ph-check-circle-fill class="i-ok" /> SLA sign on the wall = "We're open 99.9% of the time"</li>
    <li><ph-check-circle-fill class="i-ok" /> Sign is a <b>contract</b> — not a wish</li>
  </ul>
</div>

<div v-click class="el-card">
  <div class="hd"><ph-monitor-fill style="color:var(--el-accent-2)" /> Tech definition</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-be" /> Availability = uptime / (uptime + downtime)</li>
    <li><ph-dot-outline-fill class="i-be" /> Measured as a percentage of total time</li>
    <li><ph-dot-outline-fill class="i-be" /> Usually stated as "nines": 99%, 99.9%, 99.99%</li>
    <li><ph-dot-outline-fill class="i-be" /> Higher nines = exponentially less downtime</li>
  </ul>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:1000px">
    <div class="hd"><ph-info-fill style="color:var(--el-accent-2)" /> Key insight</div>
    <div>Availability is not "does it work?" — it's <b>"what fraction of the time is it <span class="sig-orange">guaranteed</span> to work?"</b></div>
  </div>
</div>

<!--
Concept one: what is availability? In hospital terms, availability is simply whether the doors are open. If the doors are open, patients can enter. If they're closed, patients are turned away. The SLA sign on the wall says "we're open 99.9% of the time" — that sign is a contract, not a wish. In tech terms, availability equals uptime divided by uptime plus downtime, measured as a percentage. We usually state it as "nines" — 99%, 99.9%, 99.99%. Higher nines mean exponentially less downtime. The key insight: availability is not "does it work?" — it's "what fraction of the time is it guaranteed to work?"
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 <span class="el-badge">1</span> — continued</div>

<h1>What is availability? <span class="sig-dim">(continued)</span></h1>

<div class="mt-8 flex justify-center gap-3">
  <span class="el-chip">uptime</span>
  <div class="sig-arrow"></div>
  <span class="el-chip warm">/ (uptime + downtime)</span>
  <div class="sig-arrow"></div>
  <span class="el-chip hot">availability %</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-meter" style="max-width:600px; width:100%">
    <div class="m-head"><span>Hospital doors open</span><span class="v">99.9%</span></div>
    <div class="el-meter-track"><div class="el-meter-fill" style="width:99.9%"></div></div>
  </div>
</div>

<div v-click class="mt-4 el-small sig-dim text-center">That 0.1% gap? That's 8.7 hours of closed doors per year.</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-warning-fill class="pi" /> 99% is NOT "basically 100%"</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">3.65 days of downtime at 99% — that's a <b>long weekend</b> where your hospital doors are shut. Every year.</div>
  </div>
</div>

<!--
Continued: That 0.1% gap at 99.9%? That's 8.7 hours of closed doors per year. 99% is not basically 100%. 3.65 days of downtime at 99% — that's a long weekend where your hospital doors are shut. Every year.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 <span class="el-badge">2</span></div>

<h1>The <span class="sig-orange">9s</span> — downtime math</h1>

<div class="el-subtitle mt-2">Every nine you add cuts downtime by 10x.</div>

<div class="mt-8 grid grid-cols-2 gap-8">

<div>
  <table class="sig-table">
    <thead><tr><th>Nines</th><th>Uptime</th><th>Downtime / year</th></tr></thead>
    <tbody>
      <tr><td class="band">2 nines</td><td>99%</td><td style="color:var(--el-bad)">3d 15h 39m</td></tr>
      <tr><td class="band">3 nines</td><td>99.9%</td><td style="color:var(--el-accent)">8h 45m 36s</td></tr>
      <tr><td class="band">4 nines</td><td>99.99%</td><td style="color:var(--el-accent-2)">52m 33s</td></tr>
      <tr><td class="band">5 nines</td><td>99.999%</td><td style="color:var(--el-good)">5m 15s</td></tr>
    </tbody>
  </table>
</div>

<div v-click>
  <div class="el-card hot">
    <div class="hd"><ph-calculator-fill style="color:var(--el-accent)" /> The formula</div>
    <div class="sig-mono mt-2" style="font-size:28px">downtime = (1 - availability) x time</div>
    <div class="el-small mt-4 sig-dim">For 1 year: (1 - 0.999) x 525,600 min = 525.6 min = 8h 45m</div>
    <div class="el-small mt-2 sig-dim">For 1 month: (1 - 0.999) x 43,200 min = 43.2 min</div>
  </div>
</div>

</div>

<!--
Concept two: the 9s math. Here's the table. Two nines — 99% — means 3 days, 15 hours, 39 minutes of downtime per year. Three nines — 99.9% — is 8 hours 45 minutes. Four nines — 52 minutes. Five nines — just 5 minutes. The formula is dead simple: downtime equals one minus availability, times the period. For a year at 99.9%, that's 0.001 times 525,600 minutes, which is 525.6 minutes, about 8 hours 45 minutes.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 <span class="el-badge">2</span> — continued</div>

<h1>The 9s — <span class="sig-orange">downtime chart</span></h1>

<div class="el-subtitle mt-1">Visualizing how each nine slashes downtime.</div>

<div class="mt-4 grid grid-cols-2 gap-6">

<div>
  <div class="el-chart" style="height:180px">
    <div class="col-item"><div class="col-bar" style="height:95%"><div class="val">3.65d</div></div></div>
    <div class="col-item"><div class="col-bar amber" style="height:24%"><div class="val">8.7h</div></div></div>
    <div class="col-item"><div class="col-bar" style="height:4%"><div class="val">52m</div></div></div>
    <div class="col-item"><div class="col-bar" style="height:0.5%"><div class="val">5m</div></div></div>
  </div>
  <div class="el-chart-x">
    <span>99%</span><span>99.9%</span><span>99.99%</span><span>99.999%</span>
  </div>

  <div v-click class="mt-4">
    <div class="el-callout">
      <div class="c-ico">!</div>
      <div class="c-body" style="font-size:14px">Going from 99% to 99.9% is <b>not +0.9%</b>. It's cutting downtime by <b>10x</b>. Every nine is an order of magnitude.</div>
    </div>
  </div>
</div>

<div>
  <div v-click class="flex flex-col gap-2 items-center">
    <span class="el-chip hot">2 nines → hospital closed 3.65 days</span>
    <span class="el-chip warm">3 nines → closed 8.7 hours</span>
    <span class="el-chip">4 nines → closed 52 min</span>
    <span class="el-chip good">5 nines → closed 5 min</span>
  </div>

  <div v-click class="mt-4 flex justify-center">
    <span class="el-pill accent"><ph-arrow-down-fill class="pi" /> Each nine = 10x less downtime</span>
  </div>

  <div v-click class="mt-3 flex justify-center">
    <div class="el-stat-strip" style="max-width:500px">
      <div class="el-stat-cell" style="padding-left:0"><div class="fig" style="color:var(--el-bad); font-size:50px">3.65d</div><div class="cap">99%</div></div>
      <div class="el-stat-cell"><div class="fig" style="color:var(--el-accent); font-size:50px">8.7h</div><div class="cap">99.9%</div></div>
      <div class="el-stat-cell"><div class="fig" style="color:var(--el-accent-2); font-size:50px">52m</div><div class="cap">99.99%</div></div>
      <div class="el-stat-cell"><div class="fig" style="color:var(--el-good); font-size:50px">5m</div><div class="cap">99.999%</div></div>
    </div>
  </div>
</div>

</div>

<!--
Continued: Look at the bar chart — the drop from 99% to 99.9% is not a small improvement. It's a 10x reduction. Going from 99% to 99.9% is not adding 0.9%. It's cutting downtime by 10x. Every single nine is an order of magnitude. And the stat strip at the bottom drives it home: from 3.65 days to 8.7 hours to 52 minutes to 5 minutes. Each nine is 10x less downtime.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge">3</span></div>

<h1>Redundancy & <span class="sig-orange">failover</span></h1>

<div class="el-subtitle mt-2">How the hospital stays open when things break.</div>

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card warm">
  <div class="hd"><ph-battery-charging-fill style="color:var(--el-accent-2)" /> Backup generator = Redundancy</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Power goes out → generator kicks in</li>
    <li><ph-check-circle-fill class="i-ok" /> Hospital doesn't go dark</li>
    <li><ph-check-circle-fill class="i-ok" /> In tech: run duplicate servers, databases, networks</li>
    <li><ph-check-circle-fill class="i-ok" /> If one fails, another takes over instantly</li>
  </ul>
</div>

<div v-click class="el-card">
  <div class="hd"><ph-arrows-clockwise-fill style="color:var(--el-accent)" /> Shift handover = Failover</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-be" /> Day shift ends → night shift takes over</li>
    <li><ph-dot-outline-fill class="i-be" /> No gap in patient care</li>
    <li><ph-dot-outline-fill class="i-be" /> In tech: active server fails → standby takes over</li>
    <li><ph-dot-outline-fill class="i-be" /> Goal: zero or near-zero downtime during switch</li>
  </ul>
</div>

</div>

<div v-click class="mt-8">
  <div class="el-flow">
    <div class="el-node"><div class="n-step">01</div><div class="n-title">Primary</div><div class="n-desc">Serving patients (active)</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">02</div><div class="n-title">Failure</div><div class="n-desc">Power out / server crash</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">03</div><div class="n-title">Detection</div><div class="n-desc">Health check fails</div></div>
    <div class="el-flow-arrow">→</div>
    <div class="el-node"><div class="n-step">04</div><div class="n-title">Failover</div><div class="n-desc">Backup takes over</div></div>
  </div>
</div>

<!--
Concept three: redundancy and failover. This is how the hospital stays open when things break. The backup generator is redundancy — when the power goes out, the generator kicks in. The hospital doesn't go dark. In tech, that means running duplicate servers, databases, networks. If one fails, another takes over. Shift handover is failover — the day shift ends, the night shift takes over, and there's no gap in patient care. In tech, when the active server fails, the standby takes over with zero or near-zero downtime. The flow shows the sequence: primary serving, failure happens, health check detects it, backup takes over.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge">3</span> — continued</div>

<h1>Redundancy & failover <span class="sig-dim">(continued)</span></h1>

<div class="mt-8 flex justify-center gap-4">
  <span class="el-chip warm"><ph-battery-charging-fill class="pi" /> redundancy = having a backup</span>
  <span class="el-chip hot"><ph-arrows-clockwise-fill class="pi" /> failover = switching to it</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-card deep" style="max-width:900px">
    <div class="hd"><ph-lightbulb-fill style="color:var(--el-accent-2)" /> Without redundancy</div>
    <div>One server dies → <span class="sig-bad">doors closed</span> until it's fixed. The hospital goes dark. No backup, no failover, no availability.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-card good" style="max-width:900px">
    <div class="hd"><ph-lightbulb-fill style="color:var(--el-good)" /> With redundancy</div>
    <div>One server dies → <span class="sig-good">doors stay open</span>. The backup takes over in seconds. Patients never notice.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-shield-check-fill class="pi" /> Redundancy + failover = high availability</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">Redundancy without failover = a backup that nobody switches to. <b>Both must work together.</b></div>
  </div>
</div>

<!--
Continued: Without redundancy, one server dies and the doors are closed until it's fixed. With redundancy, one server dies and the doors stay open. The backup takes over in seconds. Patients never notice. Redundancy plus failover equals high availability. And the callout: redundancy without failover is a backup that nobody switches to. Both must work together.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Pause & predict</div>

<div class="el-display mt-10" style="font-size:72px">If your SLA is 99.95%,<br>how much <span class="sig-orange">downtime</span> per year?</div>

<div v-click class="mt-8">
  <span class="el-cue accent"><span class="ico"></span>Pause — actually calculate it before we reveal the answer.</span>
</div>

<div v-click class="mt-10">
  <div class="el-card deep" style="max-width:800px; margin-left:auto; margin-right:auto">
    <div class="hd"><ph-calculator-fill style="color:var(--el-accent)" /> Answer</div>
    <div class="sig-mono" style="font-size:32px">(1 - 0.9995) x 525,600 min = 262.8 min</div>
    <div class="el-small mt-3 sig-dim">That's <b style="color:var(--el-ink)">4 hours 22 minutes</b> of downtime per year. Between 3 nines and 4 nines — exactly where you'd expect.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-lightbulb-fill class="pi" /> You can interpolate between nines — the formula works for any percentage</span>
</div>

<!--
Here's your first pause-and-predict point. If your SLA is 99.95%, how much downtime per year? Pause and actually calculate it before we reveal the answer. The formula: one minus 0.9995 times 525,600 minutes equals 262.8 minutes. That's 4 hours and 22 minutes. Right between 3 nines and 4 nines — exactly where you'd expect. You can interpolate between nines — the formula works for any percentage, not just the round numbers.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04 <span class="el-badge">4</span></div>

<h1>MTTR — how fast <span class="sig-orange">doors reopen</span></h1>

<div class="el-subtitle mt-2">Mean Time To Recovery: the other half of the availability equation.</div>

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="el-card">
  <div class="hd"><ph-clock-countdown-fill style="color:var(--el-accent)" /> Hospital analogy</div>
  <ul class="sig-list tight">
    <li><ph-check-circle-fill class="i-ok" /> Generator fails at 2 AM</li>
    <li><ph-check-circle-fill class="i-ok" /> How fast can staff get it running again?</li>
    <li><ph-check-circle-fill class="i-ok" /> 5 minutes? Acceptable.</li>
    <li><ph-check-circle-fill class="i-ok" /> 5 hours? Patients at risk.</li>
  </ul>
  <div class="el-small mt-4 sig-dim">MTTR = time from doors closed → doors open</div>
</div>

<div v-click class="el-card warm">
  <div class="hd"><ph-chart-bar-fill style="color:var(--el-accent-2)" /> The math</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-be" /> Availability = MTBF / (MTBF + MTTR)</li>
    <li><ph-dot-outline-fill class="i-be" /> MTBF = Mean Time Between Failures</li>
    <li><ph-dot-outline-fill class="i-be" /> MTTR = Mean Time To Recovery</li>
    <li><ph-dot-outline-fill class="i-be" /> Lower MTTR → higher availability</li>
  </ul>
  <div class="el-small mt-4 sig-dim">Two levers: fail less often (MTBF) or recover faster (MTTR).</div>
</div>

</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:1100px">
    <div class="hd"><ph-arrow-bend-down-right-fill style="color:var(--el-accent)" /> The practical truth</div>
    <div>You can't prevent every failure. <b>What you <span class="sig-orange">can</span> control is how fast you recover.</b></div>
    <div class="el-small mt-3 sig-dim">Most teams focus on preventing failures. The best teams focus equally on recovering fast. A system that breaks but recovers in seconds has higher availability than one that rarely breaks but takes hours to fix.</div>
  </div>
</div>

<!--
Concept four: MTTR — Mean Time To Recovery. This is the other half of the availability equation that most people forget. In hospital terms: the backup generator fails at 2 AM. How fast can staff get it running again? 5 minutes — acceptable. 5 hours — patients at risk. MTTR is the time from doors closed to doors open. The formula: availability equals MTBF divided by MTBF plus MTTR. MTBF is how often things break. MTTR is how fast you fix them. Lower MTTR means higher availability. You have two levers: fail less often, or recover faster. The practical truth: you can't prevent every failure. What you can control is how fast you recover.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 04 <span class="el-badge">4</span> — continued</div>

<h1>MTTR — <span class="sig-orange">fast vs. slow recovery</span></h1>

<div class="el-subtitle mt-2">A system that breaks but recovers fast beats one that rarely breaks but takes hours to fix.</div>

<div class="mt-8">
  <div class="el-meter" style="max-width:700px; margin-left:auto; margin-right:auto">
    <div class="m-head"><span>Fast recovery (MTTR = 30s)</span><span class="v">99.99%</span></div>
    <div class="el-meter-track"><div class="el-meter-fill" style="width:99.9%"></div></div>
  </div>
</div>

<div v-click class="mt-3">
  <div class="el-meter" style="max-width:700px; margin-left:auto; margin-right:auto">
    <div class="m-head"><span>Slow recovery (MTTR = 4h)</span><span class="v" style="color:var(--el-bad)">99.5%</span></div>
    <div class="el-meter-track"><div class="el-meter-fill" style="width:99.5%; background:var(--el-bad)"></div></div>
  </div>
  <div class="el-small sig-dim text-center mt-2">99.99% assumes MTBF ≈ 3.5 days. Fast recovery can achieve 99.99% with reasonable MTBF.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-speedometer-fill class="pi" /> Fast recovery > rare failures</span>
</div>

<!--
Continued: A system that breaks but recovers in seconds has higher availability than one that rarely breaks but takes hours to fix. Fast recovery beats rare failures. The meters show it: fast recovery at 30 seconds gets you 99.99%, while slow recovery at 4 hours drops you to 99.5%.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>Five nines is <span class="sig-bad">not</span> the goal.</h1>

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div style="color:var(--el-ink)"><b>"You should run five nines on everything."</b></div>
    <div class="el-small mt-3" style="color:var(--el-ink-2)">Five nines — 99.999% — means 5 minutes of downtime per year. Sounds perfect. But the cost is staggering.</div>
    <ul class="sig-list tight mt-3">
      <li><ph-x-circle-fill class="i-no" /> 100x more expensive than four nines</li>
      <li><ph-x-circle-fill class="i-no" /> Requires geographic redundancy across data centers</li>
      <li><ph-x-circle-fill class="i-no" /> Automated failover with zero data loss</li>
      <li><ph-x-circle-fill class="i-no" /> 24/7 on-call ops team for every service</li>
    </ul>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div style="color:var(--el-ink)"><b>"Match nines to business impact."</b></div>
    <div class="el-small mt-3" style="color:var(--el-ink-2)">Not every system needs five nines. A blog can survive 99%. A payment gateway needs 99.99%.</div>
    <ul class="sig-list tight mt-3">
      <li><ph-check-circle-fill class="i-ok" /> Internal tools: 99% is fine (3.65 days/year)</li>
      <li><ph-check-circle-fill class="i-ok" /> Public SaaS: 99.9% (8.7h/year) is standard</li>
      <li><ph-check-circle-fill class="i-ok" /> Payments / healthcare: 99.99% (52 min/year)</li>
      <li><ph-check-circle-fill class="i-ok" /> Life-critical: 99.999% — but only if lives depend on it</li>
    </ul>
  </div>
</div>

<!--
Myth-bust time. The myth: you should run five nines on everything. Five nines means 5 minutes of downtime per year — sounds perfect, right? But it costs 100 times more than four nines. You need geographic redundancy across data centers, automated failover with zero data loss, and a 24/7 on-call ops team for every service. The reality: match nines to business impact. Internal tools? 99% is fine. Public SaaS? 99.9% is the standard. Payments and healthcare? 99.99%. Life-critical systems? 99.999% — but only if lives depend on it.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust — continued</div>

<h1>Five nines: <span class="sig-orange">match the stakes</span></h1>

<div class="mt-8 flex justify-center">
  <span class="el-chip hot"><ph-warning-fill class="pi" /> Nobody runs five nines on everything. The cost is insane.</span>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-quote" style="font-size:44px; max-width:36ch; text-align:center">
    <span class="mark">"</span>Five nines costs 100x more than four nines. <span class="sig-orange">Pick the nines that match the risk.</span><span class="mark">"</span>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body">The hospital analogy: you don't need a trauma center's uptime for a walk-in clinic. <b>Match the guarantee to the stakes.</b></div>
  </div>
</div>

<!--
Continued: Nobody runs five nines on everything. The cost is insane. Pick the nines that match the risk. What nines does YOUR system need? Think about it. The hospital analogy: you don't need a trauma center's uptime for a walk-in clinic. Match the guarantee to the stakes.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Pause & reflect</div>

<div class="el-display mt-10" style="font-size:72px">What's the <span class="sig-orange">MTTR</span> of a system you depend on?</div>

<div v-click class="mt-10">
  <span class="el-cue accent"><span class="ico"></span>POE pause — think about your own services: when they go down, how fast do they come back?</span>
</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-card deep" style="max-width:900px; margin-left:auto; margin-right:auto">
    <div class="hd"><ph-clock-countdown-fill style="color:var(--el-accent)" /> The MTTR question</div>
    <div>Every system breaks. <b>The question isn't "<span class="sig-orange">will it break?</span>" — it's "<span class="sig-orange">how fast does it recover?</span>"</b></div>
    <div class="el-small mt-3 sig-dim">Think about a service you run or rely on. What's the recovery time? Minutes? Hours? That number is half your availability equation.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill accent"><ph-timer-fill class="pi" /> Recovery speed is a choice you engineer, not luck you hope for.</span>
</div>

<!--
Pause and reflect. What's the MTTR of a system you depend on? Think about your own services: when they go down, how fast do they come back? Every system breaks. The question isn't will it break — it's how fast does it recover. Think about a service you run or rely on. What's the recovery time? Minutes? Hours? That number is half your availability equation. Recovery speed is a choice you engineer, not luck you hope for.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<h1 class="mt-4">Hospital <span class="sig-dim">=</span> System</h1>

<div class="el-subtitle mt-2">The full analogy-to-term mapping.</div>

<div class="mt-10 flex justify-center">
  <div class="el-card deep" style="max-width:1100px; width:100%">
    <div class="grid grid-cols-2 gap-x-12 gap-y-5 text-left">
      <div><ph-door-open-fill class="pi sig-orange" /> Doors open <span class="sig-dim">=</span> <b>Available</b></div>
      <div><ph-door-fill class="pi sig-bad" /> Doors closed <span class="sig-dim">=</span> <b>Down</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-signpost-fill class="pi sig-amber" /> SLA sign on wall <span class="sig-dim">=</span> <b>SLA guarantee</b></div>
      <div><ph-battery-charging-fill class="pi sig-amber" /> Backup generator <span class="sig-dim">=</span> <b>Redundancy</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-arrows-clockwise-fill class="pi sig-orange" /> Shift handover <span class="sig-dim">=</span> <b>Failover</b></div>
      <div><ph-clock-countdown-fill class="pi sig-orange" /> Doors reopen speed <span class="sig-dim">=</span> <b>MTTR</b></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-12 gap-y-5 mt-5 text-left">
      <div><ph-calculator-fill class="pi sig-dim" /> 99% / 99.9% / 99.99% <span class="sig-dim">=</span> <b>The 9s (downtime tiers)</b></div>
      <div><ph-shield-warning-fill class="pi sig-dim" /> Five nines myth <span class="sig-dim">=</span> <b>Cost vs. business impact</b></div>
    </div>
    <div v-click class="mt-6 text-center sig-dim el-small"><ph-camera-fill class="pi" /> Pause and screenshot this — your decoder ring.</div>
    <div v-click class="mt-3 text-center">
      <span class="el-chip warm"><ph-arrow-right-fill class="pi" /> Next video: Scalability — Call Center</span>
    </div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-pill amber"><ph-map-trifold-fill class="pi" /> 8 terms mapped — one analogy, one card</span>
</div>

<!--
Cheat sheet time. Here's the full analogy-to-term mapping on one card. Doors open equals available. Doors closed equals down. The SLA sign on the wall equals your SLA guarantee. The backup generator equals redundancy. Shift handover equals failover. How fast the doors reopen equals MTTR. The 9s — 99%, 99.9%, 99.99% — are the downtime tiers. And the five nines myth equals the cost versus business impact tradeoff. Pause and screenshot this — it's your decoder ring for the whole episode. Eight terms mapped, one analogy, one card. And coming up next: Scalability, explained with a Call Center.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Bonus</div>

<h1 class="mt-4">Calculate <span class="sig-orange">downtime</span> from any %</h1>

<div class="el-subtitle mt-2">One formula. Works for any time period.</div>

<div class="mt-8 flex justify-center">
  <div class="el-card hot" style="max-width:900px; width:100%">
    <div class="hd"><ph-calculator-fill style="color:var(--el-accent)" /> The universal formula</div>
    <div class="sig-mono mt-2" style="font-size:36px; text-align:center">downtime = (1 - availability) x time_period</div>
    <div class="el-small mt-4 sig-dim" style="text-align:center">Where time_period is in whatever unit you want the answer in.</div>
  </div>
</div>

<div v-click class="mt-8">
  <table class="sig-table" style="max-width:900px; margin-left:auto; margin-right:auto">
    <thead><tr><th>Period</th><th>Minutes</th><th>99.9% downtime</th><th>99.99% downtime</th></tr></thead>
    <tbody>
      <tr><td class="band">1 day</td><td>1,440</td><td>1.44 min</td><td>8.6 sec</td></tr>
      <tr><td class="band">1 week</td><td>10,080</td><td>10 min</td><td>1 min</td></tr>
      <tr><td class="band">1 month</td><td>43,200</td><td>43 min</td><td>4.3 min</td></tr>
      <tr><td class="band">1 year</td><td>525,600</td><td>8h 45m</td><td>52 min</td></tr>
    </tbody>
  </table>
</div>

<!--
Bonus segment: calculate downtime from any percentage with one formula. Downtime equals one minus availability times the time period. The time period can be in whatever unit you want the answer in. Here's the table: for one day, one week, one month, one year, at both 99.9% and 99.99%.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Bonus — continued</div>

<h1 class="mt-4">Calculate downtime <span class="sig-dim">(continued)</span></h1>

<div class="mt-8 flex justify-center">
  <div class="el-card good" style="max-width:900px; width:100%">
    <div class="hd"><ph-check-circle-fill style="color:var(--el-good)" /> Quick mental shortcut</div>
    <div class="el-small">For <b>per year</b>: each "9" after the first two = roughly 1/10th of the previous tier's downtime.</div>
    <div class="el-small mt-2 sig-dim">99% = 3.65 days → 99.9% = 8.7h → 99.99% = 52m → 99.999% = 5m</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-cue"><span class="ico"></span>POE pause: what's the cost per minute of downtime for YOUR system?</span>
</div>

<!--
Continued: Quick mental shortcut: for per year, each nine after the first two is roughly one-tenth of the previous tier. POE pause: what's the cost per minute of downtime for your system?
-->

---
class: signal-deck center
---

<div class="el-challenge" style="max-width:1000px; margin-left:auto; margin-right:auto; margin-top:60px">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:56px">What's the <span class="sig-orange">SLA</span> of a system<br>you rely on daily?</div>
  <div class="el-subtitle mt-4">Calculate its downtime — drop the number in the comments.</div>
</div>

<div v-click class="mt-8 flex justify-center gap-3">
  <span class="el-chip"><ph-arrow-right-fill class="pi" /> Next video: Scalability — Explained With a Call Center</span>
</div>

<div v-click class="mt-4 flex justify-center gap-3">
  <span class="el-chip warm"><ph-video-fill class="pi" /> Video 3 of System Design Explained</span>
  <span class="el-chip"><ph-graduation-cap-fill class="pi" /> Prerequisite: Client-Server (Video 1)</span>
</div>

<!--
Comment challenge: what's the SLA of a system you rely on daily? Calculate its downtime and drop the number in the comments. Next video: Scalability — Explained With a Call Center. That's video 4, and it builds directly on this one. See you there.
-->
