---
theme: default
title: "Client-Server Architecture — Explained With a Post Office"
info: |
  ## Client-Server Architecture — Explained With a Post Office
  Video 1 of System Design Explained series.
  Your computer sends a letter to a sorting facility that answers back — that's client-server.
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

<div class="el-card deep mx-auto" style="max-width:640px; text-align:left">
  <div class="hd"><ph-terminal-fill style="color:var(--sig-orange)" /> terminal — your laptop</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.6">
    <div><span class="sig-dim">$</span> <span class="sig-orange">curl</span> <span style="color:var(--sig-good)">https://example.com</span></div>
    <div v-click><span class="sig-dim">→</span> <span style="color:var(--sig-good)">GET</span> <span style="color:var(--sig-amber)">/</span> <span style="color:var(--sig-good)">HTTP/1.1</span></div>
    <div v-click><span class="sig-dim">←</span> <span class="sig-orange">200</span> <span style="color:var(--sig-good)">OK</span> <span class="sig-dim">|</span> <span class="sig-amber">1256</span><span class="sig-dim"> bytes</span> <span class="sig-dim">|</span> <span class="sig-amber">48</span><span class="sig-dim">ms</span></div>
  </div>
</div>

<div v-click class="sig-display mt-8">Client-Server Architecture,<br><span class="sig-orange">Explained With a Post Office</span></div>

<div v-click class="sig-sub mt-6">Video 1 of System Design Explained</div>

<div v-click class="sig-small mt-4" style="color:var(--sig-dim)">You type a URL and a video appears. But your computer never talked to YouTube — it talked to a sorting facility that answered back.</div>

<!--
You type a URL. You press enter. A web page appears. That feels instant — but what actually happened? Your computer sent a letter to a sorting facility across the world, and that facility sent a letter back. That letter traveled through undersea cables, through routers, through data centers — and your computer never spoke to "the website." It spoke to a sorting facility that answered back. That's client-server architecture, and by the end of this video, you'll understand every piece of it. Welcome to the System Design Explained series — Video 1. Every term gets explained the moment it appears. Stick around, because item four on the agenda is the one that surprises most people.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The journey</div>

<h1>8 terms, one post office</h1>

<div class="mt-8 flex flex-col items-center gap-3">
  <span class="el-chip"><span class="el-badge">1</span> the model: client, server, request, response</span>
  <span class="el-chip"><span class="el-badge">2</span> the network: IP address, port, DNS</span>
  <div v-click><span class="el-chip warm"><span class="el-badge">3</span> the myth: "servers push data to you"</span></div>
  <div v-click><span class="el-chip warm" style="opacity:.45"><span class="el-badge ghost">4</span> the real answer: servers sit idle until a letter arrives</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">5</span> cheat sheet: post office to protocol</span></div>
  <div v-click><span class="el-chip"><span class="el-badge">6</span> bonus: curl -v a real URL, live</span></div>
</div>

<div v-click class="sig-sub mt-8">one analogy, one post office — every concept maps to an object in that world</div>

<div v-click class="sig-small mt-3" style="color:var(--sig-dim)">item 4 is locked — it's the one that surprises most people</div>

<!--
Here's the journey. Two foundational concepts — the model and the network. Then the myth that most people get wrong. Item four is locked — it's the one that surprises most people. Then the cheat sheet, and a live bonus where we watch a real request travel across the internet. One analogy, one post office — every concept maps to an object in that world.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1>Who's in the post office</h1>

<div class="sig-flow mt-10">
  <div v-click class="sig-actor"><div class="e"><ph-user /></div><div class="l"><b>sender</b>you, writing a letter</div></div>
  <div v-click><div class="sig-arrow"></div></div>
  <div v-click class="sig-actor warm"><div class="e"><ph-envelope-simple /></div><div class="l"><b>request</b>the outgoing letter</div></div>
  <div v-click><div class="sig-arrow"></div></div>
  <div v-click class="sig-actor"><div class="e"><ph-buildings /></div><div class="l"><b>server</b>sorting facility</div></div>
</div>

<div v-click class="sig-sub mt-10">the <span class="sig-orange">sender starts every conversation</span> — the sorting facility just answers</div>

<!--
Think of it like a post office. You — the sender — write a letter and drop it in the mailbox. That letter is the request. It travels to a sorting facility that processes it and sends a return letter back. The sender is the client. The sorting facility is the server. The key pattern: the sender starts every conversation — the sorting facility just answers.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The model <span class="el-badge ghost">01</span></div>

<h1>Client sends, server responds</h1>

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card good">
  <div class="hd"><ph-arrow-up-fill style="color:var(--sig-good)" /> Request — outgoing letter</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-ok" /> Method: GET, POST, PUT, DELETE</li>
    <li><ph-dot-outline-fill class="i-ok" /> Path: /index.html — which shelf to look at</li>
    <li><ph-dot-outline-fill class="i-ok" /> Host: example.com — which facility</li>
  </ul>
</div>

<div v-click class="sig-card warm">
  <div class="hd"><ph-arrow-down-fill style="color:var(--sig-amber)" /> Response — return letter</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-be" /> Status: 200 OK, 404 Not Found, 500 Error</li>
    <li><ph-dot-outline-fill class="i-be" /> Headers: Content-Type, Content-Length</li>
    <li><ph-dot-outline-fill class="i-be" /> Body: the actual content you asked for</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="sig-chip"><span class="sig-badge">3</span> every request must have a method, a path, and a host</span>
</div>

<div v-click class="mt-3 flex justify-center">
  <span class="sig-chip"><span class="sig-badge">4</span> every response must have a status code and a body</span>
</div>

<!--
What actually travels in these letters? The request letter has three things: the method — GET, POST, PUT, DELETE — which tells the sorting facility what to do. The path — which shelf to look at. And the host — which facility to deliver to. The response letter has a status code, headers, and the body — the actual content you asked for. Every request must have a method, a path, and a host. Every response must have a status code and a body.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The model <span class="el-badge ghost">01</span> (continued)</div>

<h1>The contract</h1>

<div class="mt-8 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>The contract:</b> the request says "I want this." The response says "here it is" or "here's why I can't." That's the entire deal.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-info-fill /> No request = no response. The server doesn't talk until spoken to.</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="sig-chip good"><span class="sig-badge ghost">5</span> request and response = outgoing letter and return letter</span>
</div>

<!--
The contract is simple: the request says "I want this," the response says "here it is" or "here's why I can't." And no request means no response. The server doesn't talk until spoken to. Request and response — outgoing letter and return letter. That's the entire deal.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>What travels in the letter <span class="el-badge ghost">02</span></div>

<h1>Inside the envelope</h1>

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card">
  <div class="hd"><ph-envelope-simple style="color:var(--sig-orange)" /> Request letter</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.7">
    <div><span class="sig-good">GET</span> <span class="sig-amber">/index.html</span> <span class="sig-dim">HTTP/1.1</span></div>
    <div><span class="sig-good">Host:</span> <span class="sig-amber">example.com</span></div>
    <div><span class="sig-good">Accept:</span> <span class="sig-amber">text/html</span></div>
  </div>
  <div class="sig-small mt-2" style="color:var(--sig-dim)">what you want</div>
</div>

<div v-click class="sig-card">
  <div class="hd"><ph-envelope-simple style="color:var(--sig-amber)" /> Response letter</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.7">
    <div><span class="sig-orange">200</span> <span class="sig-good">OK</span></div>
    <div><span class="sig-good">Content-Type:</span> <span class="sig-amber">text/html</span></div>
    <div><span class="sig-good">Content-Length:</span> <span class="sig-amber">1256</span></div>
  </div>
  <div class="sig-small mt-2" style="color:var(--sig-dim)">what you get back</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center gap-6">
  <span class="sig-chip good"><ph-check-circle-fill class="sig-good" /> method + path + host</span>
  <span class="sig-chip warm"><ph-check-circle-fill class="sig-amber" /> status + headers + body</span>
</div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip"><span class="el-badge">3</span> that's the entire client-server contract — everything else is logistics</span>
</div>

<!--
What's inside these envelopes? The request carries the method, the path, and the host. The response carries the status code, headers, and the body. Method plus path plus host, status plus headers plus body — that's the entire client-server contract. Everything else is logistics.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>What travels in the letter <span class="el-badge ghost">02</span> (continued)</div>

<h1>Status codes decoded</h1>

<div class="mt-8 flex justify-center">
  <div class="sig-card deep" style="max-width:800px">
    <div class="hd"><ph-lightbulb style="color:var(--sig-amber)" /> 200 vs 404 vs 500</div>
    <ul class="sig-list tight">
      <li><ph-check-circle-fill class="i-ok" /> <b>200</b> — "here's your letter, everything's fine"</li>
      <li><ph-x-circle-fill class="i-no" /> <b>404</b> — "I couldn't find that shelf"</li>
      <li><ph-warning-fill class="i-be" /> <b>500</b> — "my sorting machine caught fire"</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="sig-chip"><span class="sig-badge ghost">4</span> status codes = the sorting facility's stamp on the return envelope</span>
</div>

<!--
And those status codes? Think of them as the sorting facility's stamp on the return envelope. 200 means "here's your letter, everything's fine." 404 means "I couldn't find that shelf." 500 means "my sorting machine caught fire." Status codes are the sorting facility's stamp on the return envelope.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The network <span class="el-badge ghost">03</span></div>

<h1>How letters find their way</h1>

<div class="mt-6 flex items-center gap-4">
  <span class="sig-badge">5</span>
  <b style="font-size:36px">IP address = mailing address</b>
</div>

<div v-click class="sig-card hot mt-4" style="max-width:700px">
  <div class="sig-mono" style="font-size:28px">
    <div><b>example.com</b> → <span class="sig-orange">93.184.216.34</span></div>
    <div class="sig-small mt-1" style="color:var(--sig-dim)">the name you type → the address the network needs</div>
  </div>
</div>

<div v-click class="mt-8 flex items-center gap-4">
  <span class="sig-badge">6</span>
  <b style="font-size:36px">Port = department number</b>
</div>

<div v-click class="sig-card warm mt-4" style="max-width:700px">
  <div class="sig-mono" style="font-size:28px">
    <div><span class="sig-orange">93.184.216.34</span><span class="sig-dim">:</span><span class="sig-amber">443</span></div>
    <div class="sig-small mt-1" style="color:var(--sig-dim)">the address tells you which building · the port tells you which department</div>
  </div>
</div>

<div v-click class="mt-4">
  <table class="sig-table" style="max-width:500px">
    <thead><tr><th>Port</th><th>Department</th></tr></thead>
    <tbody>
      <tr><td class="band">80</td><td class="who">HTTP — the front desk</td></tr>
      <tr><td class="band">443</td><td class="who">HTTPS — the secure desk</td></tr>
      <tr><td class="band">22</td><td class="who">SSH — the back entrance</td></tr>
    </tbody>
  </table>
</div>

<!--
So the letter is written. How does it find the sorting facility? The IP address is the mailing address. Every server on the internet has a unique number. That's the address the network needs. But you don't type numbers — you type "example.com." The port is the department number. A building can have many departments. Port 443 is the HTTPS department. Port 80 is the HTTP department. Port 22 is the SSH back entrance. The address tells you which building, the port tells you which department inside.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The network <span class="el-badge ghost">03</span> (continued)</div>

<h1>The address book</h1>

<div class="mt-6 flex items-center gap-4">
  <span class="sig-badge">7</span>
  <b style="font-size:36px">DNS = the address book</b>
</div>

<div class="sig-card mt-4" style="max-width:700px">
  <div style="font-size:28px">
    <div>you don't memorize <span class="sig-mono sig-orange">93.184.216.34</span></div>
    <div>you remember <b>example.com</b> · DNS translates names → addresses</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:800px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Before your computer writes the letter,</b> it does a DNS lookup. The address book tells it where to send it. No DNS = no letter.</div>
  </div>
</div>

<div v-click class="mt-5 flex justify-center">
  <span class="sig-chip"><span class="sig-badge ghost">8</span> network = mail routes — the roads and flights between post offices</span>
</div>

<!--
Seven: DNS — the address book. You remember names, not numbers. DNS is the phone book that translates "example.com" into an IP address. Before your computer even writes the letter, it does a DNS lookup. No DNS means no letter. And eight: the network is the mail routes — the roads and flights between post offices.
-->

---
class: signal-deck center
---

<div class="el-cue accent"><span class="ico"></span>Pause — predict before the reveal</div>

<div v-click class="sig-display mt-6">When you open a website,<br><span class="sig-orange">who initiates</span> the conversation?</div>

<div v-click class="mt-8 flex justify-center">
  <div class="el-compare" style="max-width:800px">
    <div class="el-compare-card no">
      <div class="badge"><span class="mk">X</span>MYTH</div>
      <div>The server pushes the page to you</div>
    </div>
  </div>
</div>

<!--
Time for your first prediction. When you open a website, who initiates the conversation? Think about it. The most common answer is: the server pushes the page to you. That's wrong.
-->

---
class: signal-deck center
---

<div class="el-cue accent"><span class="ico"></span>The answer</div>

<div class="sig-display mt-6">The client <span class="sig-orange">initiates</span></div>

<div class="mt-8 flex justify-center">
  <div class="el-compare" style="max-width:800px">
    <div class="el-compare-card yes">
      <div class="badge"><span class="mk">✓</span>REALITY</div>
      <div>Your computer — the client — sends a request first</div>
    </div>
  </div>
</div>

<div v-click class="sig-sub mt-6">the server sits idle until your letter arrives — <b style="color:var(--sig-ink)">it never starts the conversation</b></div>

<div v-click class="sig-small mt-3" style="color:var(--sig-dim)">this is the single most important thing to understand about client-server</div>

<!--
Your computer — the client — sends a request letter first. The server sits idle until that letter arrives. It never starts the conversation. This is the single most important thing to understand about client-server: the client always initiates. The server responds.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>"The server pushes data to you"</h1>

<div class="el-compare mt-6">
  <div v-click class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div class="el-body"><b>"The website sends me the page."</b></div>
    <div class="el-body"><b>"My phone gets push notifications from the app."</b></div>
    <div class="el-body"><b>"The server streams video to my computer."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body"><b>The server never initiates.</b> Every byte you receive was <span class="sig-orange">requested by your client first</span> <span class="sig-dim">(in the classic request-response model)</span>.</div>
  </div>
</div>

<!--
This is the myth I hear most often. "Servers push data to you." The website sends me the page. My phone gets push notifications. The server streams video. None of these are push. In the classic request-response model, every single byte you receive was requested by your client first.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust (continued)</div>

<h1>Even "push" notifications work this way</h1>

<div class="sig-card warm" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-device-mobile-fill style="color:var(--sig-amber)" /> Even "push" notifications work this way</div>
  <ul class="sig-list tight">
    <li><ph-arrow-bend-up-right-fill class="i-be" /> <b>Your phone</b> opens a long-lived connection to the server</li>
    <li><ph-arrow-bend-up-right-fill class="i-be" /> <b>Your phone</b> keeps asking: "anything for me?"</li>
    <li><ph-arrow-bend-up-right-fill class="i-be" /> The server says "yes, here's a notification" — <b>as a response</b></li>
  </ul>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill /> The client initiates. Always. That's why it's called a "server" — it serves.</span>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="sig-chip good"><span class="sig-badge ghost">4</span> unlocked: servers sit idle until a letter arrives</span>
</div>

<!--
Even push notifications work this way: your phone opens a long-lived connection and keeps asking "anything for me?" The server says "yes, here's a notification" — as a response. The client initiates. Always. That's why it's called a "server" — it serves. And that unlocks item four from the agenda: servers sit idle until a letter arrives.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The full journey <span class="el-badge ghost">04</span></div>

<h1>End to end, one letter at a time</h1>

<div class="el-flow mt-6">
  <div class="el-node"><div class="n-step">1</div><div class="n-title">Client</div><div class="n-desc">you write a letter</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">2</div><div class="n-title">DNS</div><div class="n-desc">address book lookup</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">3</div><div class="n-title">Request</div><div class="n-desc">letter with address + port</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">4</div><div class="n-title">Server</div><div class="n-desc">sorting facility processes it</div></div>
  <div class="el-flow-arrow">→</div>
  <div v-click class="el-node"><div class="n-step">5</div><div class="n-title">Response</div><div class="n-desc">return letter with the page</div></div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="sig-small" style="color:var(--sig-dim)">every step matches an object in the post office — here's the cheat sheet</span>
</div>

<!--
Here's the full journey, end to end. Step one: you — the client — write a letter. Step two: DNS looks up the address. Step three: the request letter carries the address and the port number. Step four: the server — the sorting facility — processes it. Step five: the response letter comes back with the page. Every step matches an object in the post office.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The full journey <span class="el-badge ghost">04</span> (continued)</div>

<h1>The cheat sheet, mapped</h1>

<div class="mt-6 flex justify-center gap-4 flex-wrap">
  <span class="sig-chip"><span class="sig-badge">1</span> client</span>
  <span class="sig-arrow"></span>
  <span class="sig-chip"><span class="sig-badge">5</span> IP address</span>
  <span class="sig-arrow"></span>
  <span class="sig-chip"><span class="sig-badge">6</span> port</span>
</div>

<div v-click class="mt-3 flex justify-center gap-4 flex-wrap">
  <span class="sig-chip"><span class="sig-badge">7</span> DNS</span>
  <span class="sig-arrow"></span>
  <span class="sig-chip"><span class="sig-badge">2</span> server</span>
  <span class="sig-arrow"></span>
  <span class="sig-chip"><span class="sig-badge">4</span> response</span>
  <span class="sig-arrow"></span>
  <span class="sig-chip"><span class="sig-badge">3</span> request</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:900px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>The complete journey:</b> DNS lookup → connection (IP + port) → request letter → server processes → response letter → client renders the page.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="sig-small" style="color:var(--sig-dim)">every number maps to an object in the post office — that's the cheat sheet</span>
</div>

<!--
Every number in your badge list maps to an object in the post office. The complete journey: DNS lookup, connection with IP and port, request letter, server processes it, response letter comes back, client renders the page. That's the cheat sheet. Let's see it.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="sig-display mt-4">Post Office <span class="sig-orange">→</span> Protocol</div>

<div class="sig-sub mt-6">your decoder ring for client-server architecture</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div class="sig-card"><div class="hd"><ph-user-fill style="color:var(--sig-orange)" /> <b>client</b> → letter sender</div></div>
  <div class="sig-card"><div class="hd"><ph-buildings-fill style="color:var(--sig-amber)" /> <b>server</b> → sorting facility</div></div>
  <div v-click class="sig-card"><div class="hd"><ph-envelope-simple style="color:var(--sig-orange)" /> <b>request</b> → outgoing letter</div></div>
  <div v-click class="sig-card"><div class="hd"><ph-envelope-simple style="color:var(--sig-amber)" /> <b>response</b> → return letter</div></div>
</div>

<div v-click class="sig-sub mt-6">first four terms — the model</div>

<!--
And here it is — your decoder ring. Client: letter sender. Server: sorting facility. Request: outgoing letter. Response: return letter. These four terms make up the model — the core of client-server architecture.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet (continued)</div>

<div class="sig-display mt-4">Post Office <span class="sig-orange">→</span> Protocol</div>

<div class="grid grid-cols-2 gap-4 mt-8" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div class="sig-card"><div class="hd"><ph-map-pin-fill style="color:var(--sig-orange)" /> <b>IP address</b> → mailing address</div></div>
  <div class="sig-card"><div class="hd"><ph-door-fill style="color:var(--sig-amber)" /> <b>port</b> → department number</div></div>
  <div v-click class="sig-card hot"><div class="hd"><ph-address-book-fill style="color:var(--sig-orange)" /> <b>DNS</b> → address book</div></div>
  <div v-click class="sig-card"><div class="hd"><ph-path style="color:var(--sig-dim)" /> <b>network</b> → mail routes</div></div>
</div>

<div v-click class="sig-sub mt-6">pause and screenshot this — your decoder ring</div>

<!--
IP address: mailing address. Port: department number. DNS: the address book. Network: mail routes. These four terms make up the network — how letters find their way. Eight terms total, one analogy, every concept accounted for. Pause and screenshot this.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus</div>

<h1>Watch a real request travel</h1>

<div class="el-card deep mt-6" style="max-width:700px">
  <div class="hd"><ph-terminal-fill style="color:var(--sig-orange)" /> terminal</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.7">
    <div><span class="sig-dim">$</span> <span class="sig-orange">curl</span> <span class="sig-good">-v</span> <span class="sig-good">https://example.com</span></div>
    <div v-click><span class="sig-dim">*</span> <span class="sig-good">DNS</span> resolved <span class="sig-amber">example.com</span> → <span class="sig-orange">93.184.216.34</span>:<span class="sig-amber">443</span></div>
    <div v-click><span class="sig-dim">*</span> <span class="sig-good">Connected</span> to <span class="sig-orange">93.184.216.34</span> port <span class="sig-amber">443</span></div>
    <div v-click class="mt-2"><span class="sig-dim">></span> <span class="sig-orange">GET</span> <span class="sig-amber">/</span> <span class="sig-good">HTTP/1.1</span></div>
    <div v-click><span class="sig-dim">></span> <span class="sig-good">Host:</span> <span class="sig-amber">example.com</span></div>
    <div v-click class="mt-2"><span class="sig-dim"><</span> <span class="sig-orange">200</span></div>
    <div v-click><span class="sig-dim"><</span> <span class="sig-good">Content-Type:</span> <span class="sig-amber">text/html</span></div>
    <div v-click><span class="sig-dim"><</span> <span class="sig-good">Content-Length:</span> <span class="sig-amber">1256</span></div>
    <div v-click class="mt-2"><span class="sig-good">✓ letter sent, response received — client initiated, server answered</span></div>
  </div>
</div>

<!--
Let's watch a real request travel across the internet. We type curl -v https example.com. First: DNS resolves the name to an IP address. Second: we connect to that IP address on port 443. Third: we send the request — GET / HTTP/1.1, Host: example.com. Fourth: the server responds — 200 OK, Content-Type text/html, Content-Length 1256 bytes. Letter sent, response received. The client always writes first.
-->

---
class: signal-deck
---

<div class="el-kicker amber"><span class="dot"></span>Bonus (continued)</div>

<h1>The trace in plain English</h1>

<div class="sig-card good mt-6" style="max-width:700px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-check-circle-fill style="color:var(--sig-good)" /> The trace in plain English</div>
  <ul class="sig-list tight">
    <li><ph-dot-outline-fill class="i-ok" /> DNS lookup — the address book just told us the mailing address</li>
    <li><ph-dot-outline-fill class="i-ok" /> Connection — the letter is headed to the HTTPS department</li>
    <li><ph-dot-outline-fill class="i-ok" /> Request sent — that's the outgoing letter</li>
    <li><ph-dot-outline-fill class="i-ok" /> Response received — that's the return letter</li>
  </ul>
</div>

<div v-click class="sig-small mt-6" style="color:var(--sig-dim)">DNS lookup → connection → request letter → response letter · the client always writes first</div>

<!--
Every step matches the post office: DNS lookup — the address book just told us the mailing address. Connection — the letter is headed to the HTTPS department. Request sent — that's the outgoing letter. Response received — that's the return letter. DNS lookup, connection, request letter, response letter. The client always writes first. That's not an implementation detail — it's the fundamental model.
-->

---
class: signal-deck center
---

<div class="sig-flow mt-10">
  <div class="sig-actor"><div class="e"><ph-user /></div><div class="l"><b>sender</b></div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor warm"><div class="e"><ph-address-book /></div><div class="l"><b>address book</b></div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor"><div class="e"><ph-envelope-simple /></div><div class="l"><b>letters</b></div></div>
  <div class="sig-arrow"></div>
  <div class="sig-actor"><div class="e"><ph-buildings /></div><div class="l"><b>sorting facility</b></div></div>
</div>

<div class="sig-display mt-10">The server never starts<br>the conversation. <span class="sig-orange">The client does.</span></div>

<!--
Sender, address book, letters, sorting facility — the post office model covers everything about client-server architecture. The server never starts the conversation. The client does. That's the single most important thing to take away from this episode.
-->

---
class: signal-deck center
---

<div class="sig-sub mt-6">Video 1 · Client-Server Architecture — Explained With a Post Office</div>

<div class="el-challenge mt-10" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:36px; font-family:'Space Grotesk',sans-serif; font-weight:700">What's one system where the server <span class="sig-orange">DOES</span> seem to push data?</div>
  <div class="sig-sub mt-2">Drop it in the comments — and think about why that's still client-server.</div>
</div>

<div v-click class="sig-sub mt-8">next video: Latency vs Throughput — Explained With a Highway</div>

<!--
Drop a comment: what's one system where the server DOES seem to push data? Think about it — and think about why that's still client-server. Next up: Latency vs Throughput — Explained With a Highway. Those post office letters had a travel time, and that's where things get interesting. See you there.
-->