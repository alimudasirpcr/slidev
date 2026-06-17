---
theme: default
title: "Client-Server Architecture — Explained With a Post Office"
info: |
  ## Client-Server Architecture — Explained With a Post Office
  Video 1 of System Design Explained series.
  your computer sends a letter to a sorting facility that answers back —
  that's client-server. The post office analogy covers: client, server,
  request, response, network, IP address, port, and DNS. Includes hook
  (terminal demo showing a real HTTP request), agenda with locks,
  myth-bust (servers don't push — they sit idle until a letter arrives),
  cheat-sheet decoder ring, bonus (curl -v a real URL), and outro CTA.
  11 slides / 48 frames (11 slides + 37 v-clicks), ~10 min.
class: glass-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 10min
---

<div class="glass-win mx-auto" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">terminal — your laptop</span></div>
  <div class="body">
    <div><span class="t-c">$</span> <span class="t-k">curl</span> <span class="t-s">https://example.com</span></div>
    <div v-click><span class="t-c">→</span> <span class="t-f">GET</span> <span class="t-s">/</span> <span class="t-f">HTTP/1.1</span></div>
    <div v-click><span class="t-c">←</span> <span class="t-n">200</span> <span class="t-f">OK</span> <span class="t-c">|</span> <span class="t-n">1256</span> <span class="t-c">bytes</span> <span class="t-c">|</span> <span class="t-n">48</span><span class="t-c">ms</span></div>
    <div v-click class="mt-2"><span class="neon-pink">now watch what actually traveled:</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center">
  <h1 style="font-size: 2.4rem">Client-Server Architecture <span class="gradient-text">Explained With a Post Office</span></h1>
</div>

<div v-click class="text-center">
  <div class="glass-dim mt-1">Video 1 of System Design Explained — every term explained the moment it appears</div>
</div>

<!--
Narration (HOOK): You type a URL. You press enter. A web page appears. That feels
instant — but what actually happened? Your computer sent a letter to a sorting facility
across the world, and that facility sent a letter back. That letter traveled through
undersea cables, through routers, through data centers — and your computer never spoke
to "the website." It spoke to a sorting facility that answered back. That's
client-server architecture, and by the end of this video, you'll understand every piece
of it. (beat) Welcome to the System Design Explained series — episode one. Every term
gets explained the moment it appears. Stick around, because item four on the agenda is
the one that surprises most people. Let's start with the model.
-->

---
class: glass-deck
layout: center
---

# The journey — 8 terms, one post office

<div class="mt-6 text-center">
  <span class="glass-badge">1</span> <span class="glass-chip cyan">the model: client, server, request, response</span>
</div>
<div class="mt-2 text-center">
  <span class="glass-badge">2</span> <span class="glass-chip cyan">the network: IP address, port, DNS</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="glass-badge">3</span> <span class="glass-chip violet">the myth: "servers push data to you"</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="glass-badge">4</span> <span class="glass-chip violet glass-dim">🔒 the real answer: servers sit idle until a letter arrives</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="glass-badge">5</span> <span class="glass-chip pink">cheat sheet: post office → protocol</span>
</div>
<div v-click class="mt-2 text-center">
  <span class="glass-badge">6</span> <span class="glass-chip pink">bonus: curl -v a real URL, live</span>
</div>

<div v-click class="mt-7 text-center glass-dim">
one analogy, one post office — every concept maps to an object in that world
</div>

<!--
Narration: Here's the journey. Two foundational concepts — the model and the network.
Then the myth that most people get wrong. Item four is locked — it's the one that
surprises most people. Then the cheat sheet, and a live bonus where we watch a real
request travel across the internet. One analogy, one post office — every concept maps to
an object in that world.
-->

---
class: glass-deck
layout: center
---

# The post office model

<div class="glass-flow mt-6">
  <div class="glass-actor"><div class="e"><ph-user /></div><div class="l"><b>sender</b> · you, writing a letter</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-envelope-simple /></div><div class="l"><b>request</b> · the outgoing letter</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-buildings /></div><div class="l"><b>sorting facility</b> · processes and responds</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-envelope-simple /></div><div class="l"><b>response</b> · the return letter</div></div>
</div>

<div v-click class="mt-6 text-center">
  <span class="glass-badge">1</span> <span class="neon-cyan">client = sender</span> · initiates the request
</div>

<div v-click class="mt-2 text-center">
  <span class="glass-badge">2</span> <span class="neon-violet">server = sorting facility</span> · sits there until a letter arrives
</div>

<div v-click class="mt-4 text-center glass-dim">
<b>the client always writes first</b> — the server never starts a conversation
</div>

<!--
Narration: Think of it like a post office. You — the sender — write a letter and
drop it in the mailbox. That letter is the request. It travels to a sorting facility
that processes it and sends a return letter back. That return letter is the response.
The sender is the client. The sorting facility is the server. Two critical things
about this model. One: the client always writes first. The server never starts a
conversation. Two: the server sits there doing absolutely nothing until a letter
arrives. It doesn't push. It doesn't broadcast. It waits. Let's make this concrete.
-->

---
class: glass-deck
layout: center
---

# What travels in the letter

<div class="mt-6 flex justify-center gap-6">
  <div class="glass-card cyan" style="max-width: 280px">
    <div class="text-center"><b class="neon-cyan">Request letter</b></div>
    <div class="mt-3 text-left text-sm">
      <div><span class="t-k">GET</span> <span class="t-s">/index.html</span></div>
      <div><span class="t-f">Host:</span> <span class="t-s">example.com</span></div>
      <div><span class="t-f">Accept:</span> <span class="t-s">text/html</span></div>
      <div class="glass-dim mt-1">↑ what you want</div>
    </div>
  </div>

  <div class="glass-card violet" style="max-width: 280px">
    <div class="text-center"><b class="neon-violet">Response letter</b></div>
    <div class="mt-3 text-left text-sm">
      <div><span class="t-n">200</span> <span class="t-f">OK</span></div>
      <div><span class="t-f">Content-Type:</span> <span class="t-s">text/html</span></div>
      <div><span class="t-f">Content-Length:</span> <span class="t-n">1256</span></div>
      <div class="glass-dim mt-1">↑ what you get back</div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-badge">3</span> every request <b>must</b> have a method, a path, and a host
</div>

<div v-click class="mt-3 text-center">
  <span class="glass-badge">4</span> every response <b>must</b> have a status code and a body
</div>

<!--
Narration: What actually travels in these letters? The request letter has three
things: the method — GET, POST, PUT, DELETE — which tells the sorting facility what
to do. The path — /index.html — which tells it which shelf to look at. And the host —
example.com — which tells it which facility to deliver to. The response letter has
a status code — 200 means "here's your letter, everything's fine," 404 means "I
couldn't find that shelf," 500 means "my sorting machine caught fire." And a body —
the actual content you asked for. Every request must have a method, path, and host.
Every response must have a status code and a body. That's the entire contract.
-->

---
class: glass-deck
layout: center
---

# The network: how letters find their way

<div class="mt-5 text-center">
  <span class="glass-badge">5</span> <b class="neon-cyan">IP address = mailing address</b>
</div>

<div v-click class="mt-4 text-center">
  <div class="glass-card cyan mx-auto" style="max-width: 400px">
    <div class="text-sm">
      <div><b>example.com</b> → <span class="neon-cyan glass-mono">93.184.216.34</span></div>
      <div class="glass-dim mt-1">the name you type → the address the network needs</div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-badge">6</span> <b class="neon-violet">port = department number</b>
</div>

<div v-click class="mt-4 text-center">
  <div class="glass-card violet mx-auto" style="max-width: 400px">
    <div class="text-sm">
      <div><span class="neon-violet glass-mono">93.184.216.34:443</span></div>
      <div class="glass-dim mt-1">the address tells you which building · the port tells you which department</div>
    </div>
  </div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-badge">7</span> <b class="neon-pink">DNS = the address book</b>
</div>

<div v-click class="mt-4 text-center">
  <div class="glass-card pink mx-auto" style="max-width: 400px">
    <div class="text-sm">
      <div>you don't memorize <span class="neon-cyan glass-mono">93.184.216.34</span></div>
      <div>you remember <b>example.com</b> · DNS translates names → addresses</div>
    </div>
  </div>
</div>

<!--
Narration: So the letter is written. How does it find the sorting facility? Three
more pieces. Five: the IP address — the mailing address. Every server on the
internet has a unique number: 93.184.216.34. That's the address the network needs.
But you don't type numbers. You type "example.com." That brings us to six: the port —
the department number. A building can have many departments. Port 443 is the HTTPS
department. Port 80 is the HTTP department. The address tells you which building, the
port tells you which department inside. And seven: DNS — the address book. You
remember names, not numbers. DNS is the phone book that translates "example.com"
into 93.184.216.34. Your computer does a DNS lookup before it even writes the letter.
-->

---
class: glass-deck
layout: center
---

<div class="text-center mt-4">
  <div class="glass-dim text-sm">PAUSE — predict before the reveal</div>
  <h1 class="mt-4">When you open a website,<br/>who initiates the conversation?</h1>
  <div class="mt-6">
    <div v-click class="glass-card cyan mx-auto" style="max-width: 500px">
      <div class="text-sm">
        <b class="neon-pink">✗ the server pushes the page to you</b>
        <div v-click class="mt-2"><b class="neon-lime">✓ your computer (the client) sends a request first</b></div>
      </div>
    </div>
  </div>
  <div v-click class="mt-4 glass-dim">
    the server sits idle until your letter arrives — <b>it never starts the conversation</b>
  </div>
</div>

<!--
Narration (PAUSE POINT 1): Time for your first prediction. When you open a website,
who initiates the conversation? (beat) Think about it. (beat) The most common answer
is: the server pushes the page to you. That's wrong. Your computer — the client —
sends a request letter first. The server sits idle until that letter arrives. It
never starts the conversation. This is the single most important thing to understand
about client-server: the client always initiates. The server responds. That's why
it's called a "server" — it serves. It doesn't push.
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <div class="glass-card pink" style="max-width: 600px">
    <h2 class="neon-pink">Myth: "Servers push data to you"</h2>
    <div class="mt-4 text-sm text-left">
      <div>"The website sends me the page."</div>
      <div>"My phone gets pushed notifications from the app."</div>
      <div>"The server streams video to my computer."</div>
    </div>
  </div>

  <div v-click class="mt-6">
    <b class="neon-cyan">Reality:</b> the server never initiates. <span class="neon-lime">Every byte you receive</span> was <b>requested by your client first</b>.
  </div>

  <div v-click class="mt-4">
    <div class="glass-card violet mx-auto" style="max-width: 500px">
      <div class="text-sm text-left">
        <div>Even "push" notifications work this way:</div>
        <div class="mt-1"><b>Your phone</b> opens a long-lived connection to the server</div>
        <div><b>Your phone</b> keeps asking: "anything for me?"</div>
        <div>The server says: "yes, here's a notification" — <b>as a response</b></div>
      </div>
    </div>
  </div>
</div>

<!--
Narration: This is the myth I hear most often. "Servers push data to you." The
website sends me the page. My phone gets pushed notifications. The server streams
video to my computer. None of these are push. Every single byte you receive was
requested by your client first. Even push notifications work this way: your phone
opens a long-lived connection to the server and keeps asking "anything for me?"
The server says "yes, here's a notification" — as a response to your phone's
question. The client initiates. Always. This is the locked item from the agenda —
servers sit idle until a letter arrives. Time to unlock it properly.
-->

---
class: glass-deck
layout: center
---

# The full post office — end to end

<div class="glass-flow mt-4">
  <div class="glass-actor"><div class="e"><ph-user /></div><div class="l"><b>client</b> · you write a letter</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-address-book /></div><div class="l"><b>DNS</b> · address book lookup</div></div>
  <div class="neon-line cyan"><span class="pulse"></span></div>
  <div class="glass-actor violet"><div class="e"><ph-envelope-simple /></div><div class="l"><b>request</b> · letter with address + port</div></div>
  <div class="neon-line violet"><span class="pulse"></span></div>
  <div class="glass-actor"><div class="e"><ph-buildings /></div><div class="l"><b>server</b> · sorting facility processes it</div></div>
  <div class="neon-line"><span class="pulse"></span></div>
  <div class="glass-actor cyan"><div class="e"><ph-envelope-simple /></div><div class="l"><b>response</b> · return letter with the page</div></div>
</div>

<div v-click class="mt-5 text-center">
  <span class="glass-badge">1</span> client <span class="glass-dim">→</span> <span class="glass-badge">5</span> IP address <span class="glass-dim">→</span> <span class="glass-badge">6</span> port <span class="glass-dim">→</span> <span class="glass-badge">7</span> DNS <span class="glass-dim">→</span> <span class="glass-badge">2</span> server <span class="glass-dim">→</span> <span class="glass-badge">4</span> response <span class="glass-dim">→</span> <span class="glass-badge">3</span> request
</div>

<div v-click class="mt-3 text-center glass-dim">
every number maps to an object in the post office — that's the cheat sheet
</div>

<!--
Narration: Here's the full journey, end to end. You write a letter. DNS looks up the
address. The request letter carries the address and the port number. The server — the
sorting facility — processes it and sends a response letter back. Every number in
your badge list maps to an object in the post office. That's the cheat sheet. Let's
see it.
-->

---
class: glass-deck
layout: center
---

# 🔑 Cheat sheet — Post Office → Protocol

<div class="mt-4 max-w-3xl mx-auto grid grid-cols-2 gap-2">
  <div class="glass-card cyan flex items-center gap-3">
    <span class="glass-badge">1</span>
    <div class="text-left"><b class="neon-cyan">client</b> → <b>letter sender</b></div>
  </div>
  <div class="glass-card violet flex items-center gap-3">
    <span class="glass-badge">2</span>
    <div class="text-left"><b class="neon-violet">server</b> → <b>sorting facility</b></div>
  </div>
  <div class="glass-card cyan flex items-center gap-3">
    <span class="glass-badge">3</span>
    <div class="text-left"><b class="neon-cyan">request</b> → <b>outgoing letter</b></div>
  </div>
  <div class="glass-card violet flex items-center gap-3">
    <span class="glass-badge">4</span>
    <div class="text-left"><b class="neon-violet">response</b> → <b>return letter</b></div>
  </div>
  <div class="glass-card cyan flex items-center gap-3">
    <span class="glass-badge">5</span>
    <div class="text-left"><b class="neon-cyan">IP address</b> → <b>mailing address</b></div>
  </div>
  <div class="glass-card violet flex items-center gap-3">
    <span class="glass-badge">6</span>
    <div class="text-left"><b class="neon-violet">port</b> → <b>department number</b></div>
  </div>
  <div class="glass-card pink flex items-center gap-3">
    <span class="glass-badge">7</span>
    <div class="text-left"><b class="neon-pink">DNS</b> → <b>address book</b></div>
  </div>
  <div class="glass-card cyan flex items-center gap-3">
    <span class="glass-badge">8</span>
    <div class="text-left"><b class="neon-cyan">network</b> → <b>mail routes</b></div>
  </div>
</div>

<div v-click class="mt-4 text-center glass-dim text-sm">
pause and screenshot this — your decoder ring for client-server architecture
</div>

<!--
Narration: And here it is — your decoder ring. Pause and screenshot this. Every
concept maps to an object in the post office. Client: letter sender, initiates the
request. Server: sorting facility, processes and responds. Request: outgoing letter,
carries the question. Response: return letter, carries the answer. IP address:
mailing address, unique location. Port: department number, which desk at the address.
DNS: the address book, name to address lookup. Network: mail routes, roads between
offices. Eight terms, one analogy, every concept accounted for. Now let's see this
in action.
-->

---
class: glass-deck
layout: center
---

# 🔓 Bonus — watch a real request travel

<div class="glass-win mx-auto" style="max-width: 620px">
  <div class="bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="ti">terminal</span></div>
  <div class="body">
    <div><span class="t-c">$</span> <span class="t-k">curl</span> <span class="t-s">-v</span> <span class="t-s">https://example.com</span></div>
    <div v-click class="mt-2"><span class="t-c">*</span> <span class="t-f">DNS</span> resolved <span class="t-s">example.com</span> → <span class="neon-cyan">93.184.216.34</span>:<span class="neon-violet">443</span></div>
    <div v-click><span class="t-c">*</span> <span class="t-f">Connected</span> to <span class="neon-cyan">93.184.216.34</span> port <span class="neon-violet">443</span></div>
    <div v-click class="mt-2"><span class="t-c">></span> <span class="t-k">GET</span> <span class="t-s">/</span> <span class="t-f">HTTP/2</span></div>
    <div v-click><span class="t-c">></span> <span class="t-f">Host:</span> <span class="t-s">example.com</span></div>
    <div v-click class="mt-2"><span class="t-c"><</span> <span class="t-n">200</span></div>
    <div v-click><span class="t-c"><</span> <span class="t-f">Content-Type:</span> <span class="t-s">text/html</span></div>
    <div v-click><span class="t-c"><</span> <span class="t-f">Content-Length:</span> <span class="t-n">1256</span></div>
    <div v-click class="mt-1"><span class="neon-lime">✓ letter sent, response received — <span class="neon-cyan">client initiated</span>, server answered</span></div>
  </div>
</div>

<div v-click class="mt-4 text-center glass-dim text-sm">
DNS lookup → connection → request letter → response letter · <b>the client always writes first</b>
</div>

<!--
Narration: Let's watch a real request travel across the internet. We type curl -v
https example.com. First: DNS resolves the name to an IP address. The address book
just told us the mailing address. Second: we connect to that IP address on port 443.
The letter is headed to the HTTPS department. Third: we send the request — GET /
HTTP/2, Host: example.com. That's the outgoing letter. Fourth: the server responds —
200 OK, Content-Type text/html, Content-Length 1256 bytes. That's the return letter.
Every step matches the post office: address book lookup, department number, outgoing
letter, return letter. And the client always wrote first. That's not an implementation
detail — it's the fundamental model.
-->

---
class: glass-deck
layout: center
---

<div class="text-center">
  <div class="glass-flow">
    <div class="glass-actor"><div class="e"><ph-user /></div><div class="l">sender</div></div>
    <div class="neon-line"><span class="pulse"></span></div>
    <div class="glass-actor cyan"><div class="e"><ph-address-book /></div><div class="l">address book</div></div>
    <div class="neon-line cyan"><span class="pulse"></span></div>
    <div class="glass-actor violet"><div class="e"><ph-envelope-simple /></div><div class="l">letters</div></div>
    <div class="neon-line violet"><span class="pulse"></span></div>
    <div class="glass-actor"><div class="e"><ph-buildings /></div><div class="l">sorting facility</div></div>
  </div>
  <h1 class="mt-8">The server never starts the conversation. <span class="gradient-text">The client does.</span></h1>
  <div class="glass-dim mt-2">Video 1 · Client-Server Architecture — Explained With a Post Office</div>
  <div v-click class="mt-6">
    <span class="glass-chip cyan"><ph-chat-circle class="pi" /> what's one system where the server DOES seem to push data? — comments</span>
    <div class="glass-dim text-sm mt-3">next video: Latency vs Throughput — Explained With a Highway · the post office letters had a travel time</div>
  </div>
</div>

<!--
Narration: Sender, address book, letters, sorting facility — the post office model
covers everything about client-server architecture. The server never starts the
conversation. The client does. That's the single most important thing to take away
from this episode. Drop a comment: what's one system where the server DOES seem to
push data? Think about it — and I'll see why that's still client-server in the next
video. Next up: Latency vs Throughput — Explained With a Highway. Those post office
letters had a travel time, and that's where things get interesting. See you there.
-->