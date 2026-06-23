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

<div class="flex justify-center mt-6">
<div style="position:relative;width:1000px;height:170px">
<svg viewBox="0 0 1000 170" style="position:absolute;inset:0;width:100%;height:100%">
<defs><marker id="sd1req" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ff5c38"/></marker><marker id="sd1res" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#ffc857"/></marker></defs>
<path class="flow-edge" d="M230 78 C440 40 560 40 770 78" fill="none" stroke="#ff5c38" stroke-width="2.5" opacity="0.5" marker-end="url(#sd1req)"/>
<path class="flow-edge" d="M770 114 C560 152 440 152 230 114" fill="none" stroke="#ffc857" stroke-width="2.5" opacity="0.5" marker-end="url(#sd1res)"/>
<text x="500" y="30" text-anchor="middle" fill="#ff5c38" font-size="11" font-weight="700">request →</text>
<text x="500" y="166" text-anchor="middle" fill="#ffc857" font-size="11" font-weight="700">← response</text>
<rect x="30" y="54" width="200" height="84" rx="13" fill="rgba(255,92,56,0.12)" stroke="#ff5c38" stroke-width="2.5"/>
<text x="130" y="92" text-anchor="middle" fill="#f4f1ec" font-size="13" font-weight="700">Client</text>
<text x="130" y="116" text-anchor="middle" fill="#8a8a93" font-size="8">you, the sender</text>
<rect x="770" y="54" width="200" height="84" rx="13" fill="rgba(255,200,87,0.12)" stroke="#ffc857" stroke-width="2.5"/>
<text x="870" y="92" text-anchor="middle" fill="#f4f1ec" font-size="13" font-weight="700">Server</text>
<text x="870" y="116" text-anchor="middle" fill="#8a8a93" font-size="8">sorting facility</text>
</svg>
<div class="letter letter-out" style="offset-path:path('M230 78 C440 40 560 40 770 78');background:#ff5c38;box-shadow:0 0 10px rgba(255,92,56,0.6)"></div>
<div class="letter letter-back" style="offset-path:path('M770 114 C560 152 440 152 230 114');background:#ffc857;box-shadow:0 0 10px rgba(255,200,87,0.6)"></div>
</div>
</div>

<div v-click class="sig-display mt-6">Client-Server Architecture,<br><span class="sig-orange">Explained With a Post Office</span></div>

<div v-click class="sig-small mt-4" style="color:var(--sig-dim)">You type a URL and a page appears. But your computer never talked to the website — it talked to something else that answered back.</div>

<div v-click class="sig-small mt-4" style="color:var(--sig-dim); opacity:.65">System Design Explained · Episode 1</div>

<!--
You type a URL. You hit enter. A page appears. Feels instant — but what actually happened in those few milliseconds? Your computer fired a message off across the world… and something answered back. Two hundred OK. Twelve hundred and fifty-six bytes. Forty-eight milliseconds. But here's the strange part — your computer never actually talked to that website. It talked to something else entirely — and we're going to explain exactly what, with a post office. By the end, you'll see every piece of that trip. And one thing about how servers really work surprises almost everyone — so stick around for it. This is System Design Explained, episode one. Let's open the post office.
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

<!--
Here's the journey — eight terms, one post office. Two are always on screen: the model — client, server, request, response — and the network — IP address, port, and DNS. Item three, the myth: the one thing most people get wrong about how servers actually work. Item four is locked. It's the payoff of this whole video, and it's the one that surprises most people. We'll earn it together. Item five, the cheat sheet — your decoder ring. And item six, the bonus: we watch a real request travel live in the terminal. One analogy, one post office — every single concept maps to an object in that world. Nothing outside it.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

<h1>Who's in the post office</h1>

<div class="flex justify-center mt-4">
<div style="position:relative;width:440px;height:360px">
<div v-click style="position:absolute;left:100px;top:4px;width:240px;text-align:center;padding:8px 10px;border-radius:10px;background:rgba(255,92,56,0.10);border:1.5px solid #ff5c38">
<div style="font-size:16px;font-weight:700;color:#f4f1ec">sender</div>
<div style="font-size:10px;color:#8a8a93">you, writing a letter</div>
</div>
<div v-click style="position:absolute;left:218px;top:64px;height:84px;border-left:2px dashed #8a8a93;opacity:.6"></div>
<div v-click style="position:absolute;left:100px;top:152px;width:240px;text-align:center;padding:8px 10px;border-radius:10px;background:rgba(255,200,87,0.10);border:1.5px solid #ffc857">
<div style="font-size:16px;font-weight:700;color:#f4f1ec">request</div>
<div style="font-size:10px;color:#8a8a93">the outgoing letter</div>
</div>
<div v-click style="position:absolute;left:218px;top:212px;height:84px;border-left:2px dashed #8a8a93;opacity:.6"></div>
<div v-click style="position:absolute;left:100px;top:300px;width:240px;text-align:center;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.04);border:1.5px solid var(--sig-line)">
<div style="font-size:16px;font-weight:700;color:#f4f1ec">server</div>
<div style="font-size:10px;color:#8a8a93">sorting facility</div>
</div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M220 6 L220 354');background:#ffc857;box-shadow:0 0 8px rgba(255,200,87,.7);--flow-dur:1.9s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M220 6 L220 354');background:#ff5c38;box-shadow:0 0 8px rgba(255,92,56,.7);--flow-dur:1.9s;--flow-delay:.48s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M220 6 L220 354');background:#ffc857;box-shadow:0 0 8px rgba(255,200,87,.7);--flow-dur:1.9s;--flow-delay:.95s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M220 6 L220 354');background:#ff5c38;box-shadow:0 0 8px rgba(255,92,56,.7);--flow-dur:1.9s;--flow-delay:1.43s"></div>
</div>
</div>

<div v-click class="sig-sub mt-6" style="font-size:24px">the <span class="sig-orange">sender starts every conversation</span> — the sorting facility just answers</div>

<!--
Think of it like a post office. You — the sender — write a letter and drop it in the mailbox. That letter is the request. It travels to a sorting facility that processes it and sends a return letter back. The sender is the client. The sorting facility is the server. The key pattern: the sender starts every conversation — the sorting facility just answers.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The model <span class="el-badge ghost">01</span></div>

<h1>What's inside the letters</h1>

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="sig-card good">
  <div class="hd"><ph-envelope-simple style="color:var(--sig-orange)" /> Request — outgoing letter</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.7">
    <div><span class="sig-good">GET</span> <span class="sig-amber">/index.html</span> <span class="sig-dim">HTTP/1.1</span></div>
    <div><span class="sig-good">Host:</span> <span class="sig-amber">example.com</span></div>
    <div><span class="sig-good">Accept:</span> <span class="sig-amber">text/html</span></div>
  </div>
  <div class="sig-small mt-2" style="color:var(--sig-dim)">method · path · host</div>
</div>

<div v-click class="sig-card warm">
  <div class="hd"><ph-envelope-simple style="color:var(--sig-amber)" /> Response — return letter</div>
  <div class="sig-mono" style="font-size:26px; line-height:1.7">
    <div><span class="sig-orange">200</span> <span class="sig-good">OK</span></div>
    <div><span class="sig-good">Content-Type:</span> <span class="sig-amber">text/html</span></div>
    <div><span class="sig-good">Content-Length:</span> <span class="sig-amber">1256</span></div>
  </div>
  <div class="sig-small mt-2" style="color:var(--sig-dim)">status · headers · body</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center gap-6">
  <span class="sig-chip good"><ph-check-circle-fill class="sig-good" /> method + path + host</span>
  <span class="sig-chip warm"><ph-check-circle-fill class="sig-amber" /> status + headers + body</span>
</div>

<div v-click class="mt-5 flex justify-center">
  <div class="el-callout" style="max-width:920px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>The contract:</b> the request says "I want this," the response says "here it is." And <b>no request, no response</b> — the server never speaks until spoken to.</div>
  </div>
</div>

<!--
So what actually travels in these letters? The request carries three things: the method — GET, POST, PUT, DELETE — what to do; the path, which shelf to look at; and the host, which facility to deliver to. The return letter carries three things too: a status code, the headers, and the body — the actual content you asked for. Method, path, host going out. Status, headers, body coming back. That's the structure of every single exchange. And the contract is dead simple: the request says "I want this," the response says "here it is," or "here's why I can't." One catch most people miss: no request, no response — the sorting facility never speaks until it's spoken to. Hold onto that — it's the key to the twist coming up.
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
    <div><b>example.com</b> → <span class="sig-orange">23.215.0.136</span></div>
    <div class="sig-small mt-1" style="color:var(--sig-dim)">the name you type → the address the network needs</div>
  </div>
</div>

<div v-click class="mt-8 flex items-center gap-4">
  <span class="sig-badge">6</span>
  <b style="font-size:36px">Port = department number</b>
</div>

<div v-click class="sig-card warm mt-4" style="max-width:700px">
  <div class="sig-mono" style="font-size:28px">
    <div><span class="sig-orange">23.215.0.136</span><span class="sig-dim">:</span><span class="sig-amber">443</span></div>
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
    <div>you don't memorize <span class="sig-mono sig-orange">23.215.0.136</span></div>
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

<div class="el-cue accent"><span class="ico"></span>The twist</div>

<div class="sig-display mt-4">So who <span class="sig-orange">starts</span> the conversation?</div>

<div class="mt-6 flex justify-center">
  <div class="el-compare" style="max-width:820px">
    <div class="el-compare-card no">
      <div class="badge"><span class="mk">X</span>MYTH</div>
      <div>The server pushes the page to you</div>
    </div>
    <div v-click class="el-compare-card yes">
      <div class="badge"><span class="mk">✓</span>REALITY</div>
      <div>Your computer — the client — sends the first letter. <b>Always.</b></div>
    </div>
  </div>
</div>

<div v-click class="sig-sub mt-6">the server sits idle until your letter arrives — <b style="color:var(--sig-ink)">it never starts the conversation</b></div>

<div v-click class="mt-5 flex justify-center">
  <span class="el-chip"><ph-chat-circle-text-fill /> Did you guess right? Tell me in the comments.</span>
</div>

<!--
So here's the twist. When you open a website, who actually starts the conversation? Most people assume the server pushes the page to you. It doesn't. Your computer — the client — sends the first letter. Always. The sorting facility sits idle until your letter arrives. It never starts the conversation. That's the single most important idea in client-server: the client initiates, the server answers. Quick one before we move on — did you guess right? Tell me in the comments.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

<h1>"But the server pushes data to me…"</h1>

<div class="el-compare mt-6">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>SOUNDS LIKE PUSH</div>
    <div class="el-body"><b>"The website sends me the page."</b></div>
    <div class="el-body"><b>"My phone gets push notifications."</b></div>
    <div class="el-body"><b>"The server streams video to me."</b></div>
  </div>
  <div v-click class="el-compare-card yes">
    <div class="badge"><span class="mk">✓</span>REALITY</div>
    <div class="el-body"><b>Your client opened the connection first.</b> The server can then send data over it — but <span class="sig-orange">your client started the conversation</span>.</div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center gap-6">
  <span class="el-chip hot"><ph-lightning-fill /> That's literally why it's called a "server" — it serves.</span>
  <span class="sig-chip good"><span class="sig-badge ghost">4</span> unlocked: servers sit idle until a letter arrives</span>
</div>

<!--
But what about all the things that look like push? The website "sends" you the page. Your phone gets push notifications. The server streams video. Here's the truth: in every one of those, your client opened the connection first. The server can then send data over that open connection — but your client is the one that started it. That's literally why it's called a server — it serves. And that unlocks item four from our agenda: servers sit idle until a letter arrives.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>The full journey <span class="el-badge ghost">04</span></div>

<h1>End to end, one letter at a time</h1>

<div class="flex justify-center mt-4">
<div style="position:relative;width:460px;height:470px">
<div style="position:absolute;left:228px;top:62px;height:36px;border-left:2px dashed #8a8a93;opacity:.5"></div>
<div style="position:absolute;left:228px;top:160px;height:36px;border-left:2px dashed #8a8a93;opacity:.5"></div>
<div style="position:absolute;left:228px;top:258px;height:36px;border-left:2px dashed #8a8a93;opacity:.5"></div>
<div style="position:absolute;left:228px;top:356px;height:36px;border-left:2px dashed #8a8a93;opacity:.5"></div>
<div style="position:absolute;left:80px;top:2px;width:300px;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1.5px solid var(--sig-line)">
<div style="flex:none;width:22px;height:22px;border-radius:50%;background:#ff5c38;color:#0c0c0e;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">1</div>
<div style="text-align:left"><div style="font-size:15px;font-weight:700;color:#f4f1ec">Client</div><div style="font-size:9px;color:#8a8a93">you write a letter</div></div>
</div>
<div v-click style="position:absolute;left:80px;top:100px;width:300px;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1.5px solid var(--sig-line)">
<div style="flex:none;width:22px;height:22px;border-radius:50%;background:#ffc857;color:#0c0c0e;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">2</div>
<div style="text-align:left"><div style="font-size:15px;font-weight:700;color:#f4f1ec">DNS</div><div style="font-size:9px;color:#8a8a93">address book lookup</div></div>
</div>
<div v-click style="position:absolute;left:80px;top:198px;width:300px;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1.5px solid var(--sig-line)">
<div style="flex:none;width:22px;height:22px;border-radius:50%;background:#ff5c38;color:#0c0c0e;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">3</div>
<div style="text-align:left"><div style="font-size:15px;font-weight:700;color:#f4f1ec">Request</div><div style="font-size:9px;color:#8a8a93">letter with address + port</div></div>
</div>
<div v-click style="position:absolute;left:80px;top:296px;width:300px;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1.5px solid var(--sig-line)">
<div style="flex:none;width:22px;height:22px;border-radius:50%;background:#ffc857;color:#0c0c0e;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">4</div>
<div style="text-align:left"><div style="font-size:15px;font-weight:700;color:#f4f1ec">Server</div><div style="font-size:9px;color:#8a8a93">sorting facility processes it</div></div>
</div>
<div v-click style="position:absolute;left:80px;top:394px;width:300px;display:flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:rgba(52,211,153,0.10);border:1.5px solid #34d399">
<div style="flex:none;width:22px;height:22px;border-radius:50%;background:#34d399;color:#0c0c0e;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">5</div>
<div style="text-align:left"><div style="font-size:15px;font-weight:700;color:#f4f1ec">Response</div><div style="font-size:9px;color:#8a8a93">return letter with the page</div></div>
</div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M230 6 L230 452');background:#ffc857;box-shadow:0 0 8px rgba(255,200,87,.7);--flow-dur:2.4s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M230 6 L230 452');background:#ff5c38;box-shadow:0 0 8px rgba(255,92,56,.7);--flow-dur:2.4s;--flow-delay:.6s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M230 6 L230 452');background:#ffc857;box-shadow:0 0 8px rgba(255,200,87,.7);--flow-dur:2.4s;--flow-delay:1.2s"></div>
<div class="flow-packet" style="width:9px;height:9px;offset-path:path('M230 6 L230 452');background:#ff5c38;box-shadow:0 0 8px rgba(255,92,56,.7);--flow-dur:2.4s;--flow-delay:1.8s"></div>
</div>
</div>

<div v-click class="mt-4 flex justify-center">
  <span class="sig-small" style="color:var(--sig-dim);font-size:18px">every step matches an object in the post office — here's the cheat sheet</span>
</div>

<!--
Here's the full journey, end to end. Step one: you — the client — write a letter. Step two: DNS looks up the address. Step three: the request letter carries the address and the port number. Step four: the server — the sorting facility — processes it. Step five: the response letter comes back with the page. Every step matches an object in the post office.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="sig-display mt-4">Post Office <span class="sig-orange">→</span> Protocol</div>

<div class="sig-sub mt-3">your decoder ring — all eight terms, one post office</div>

<div class="grid grid-cols-2 gap-4 mt-6" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div class="sig-card"><div class="hd"><ph-user-fill style="color:var(--sig-orange)" /> <b>client</b> → letter sender</div></div>
  <div class="sig-card"><div class="hd"><ph-buildings-fill style="color:var(--sig-amber)" /> <b>server</b> → sorting facility</div></div>
  <div class="sig-card"><div class="hd"><ph-envelope-simple style="color:var(--sig-orange)" /> <b>request</b> → outgoing letter</div></div>
  <div class="sig-card"><div class="hd"><ph-envelope-simple style="color:var(--sig-amber)" /> <b>response</b> → return letter</div></div>
</div>

<div v-click class="grid grid-cols-2 gap-4 mt-4" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div class="sig-card"><div class="hd"><ph-map-pin-fill style="color:var(--sig-orange)" /> <b>IP address</b> → mailing address</div></div>
  <div class="sig-card"><div class="hd"><ph-door-fill style="color:var(--sig-amber)" /> <b>port</b> → department number</div></div>
  <div class="sig-card hot"><div class="hd"><ph-address-book-fill style="color:var(--sig-orange)" /> <b>DNS</b> → address book</div></div>
  <div class="sig-card"><div class="hd"><ph-path style="color:var(--sig-dim)" /> <b>network</b> → mail routes</div></div>
</div>

<div v-click class="sig-sub mt-6">pause and screenshot this</div>

<!--
And here it is — your complete decoder ring. The model side: client is the letter sender, server the sorting facility, request the outgoing letter, response the return letter. And the network side: IP address is the mailing address, port the department number, DNS the address book, and network the mail routes. Eight terms, one post office, every concept accounted for. Pause and screenshot this.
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
    <div v-click><span class="sig-dim">*</span> <span class="sig-good">DNS</span> resolved <span class="sig-amber">example.com</span> → <span class="sig-orange">23.215.0.136</span>:<span class="sig-amber">443</span></div>
    <div v-click><span class="sig-dim">*</span> <span class="sig-good">Connected</span> to <span class="sig-orange">23.215.0.136</span> port <span class="sig-amber">443</span></div>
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
  <div class="sig-small mt-4" style="color:var(--sig-dim)">DNS lookup → connection → request letter → response letter · the client always writes first</div>
</div>

<!--
Every step matches the post office: DNS lookup told us the mailing address; the connection headed to the HTTPS department; the request went out; the response came back. The client always writes first — that's not an implementation detail, it's the fundamental model of client-server architecture.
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