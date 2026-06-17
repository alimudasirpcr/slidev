---
theme: default
title: "Proxies (Forward and Reverse) — Explained With a Concierge"
info: |
  ## Proxies (Forward and Reverse) — Explained With a Concierge
  Video 7 of System Design Explained series.
  Forward proxy hides you from the server; reverse proxy hides the server from you.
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

<div class="el-kicker"><span class="dot"></span>System Design · Proxies</div>

<div class="el-subtitle mt-6 sig-rise">Every time you use a VPN at work<span class="sig-orange">,</span></div>
<div v-click class="el-display" style="font-size:72px">you're using a <span class="sig-orange">forward proxy.</span></div>
<div v-click class="el-subtitle mt-6">Every time you hit a website<span class="sig-orange">,</span></div>
<div v-click class="el-display" style="font-size:72px">you're hitting a <span class="sig-orange">reverse proxy.</span></div>
<div v-click class="el-subtitle mt-8">They sound identical. They are <b>opposites.</b></div>
<div v-click class="mt-10">
  <div class="sig-kicker">Video 7 of System Design Explained</div>
  <div class="el-display mt-2">Proxies — Explained<br>With a <span class="sig-orange">Concierge</span></div>
</div>
<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip hot"><ph-user-switch-fill class="pi" /> forward proxy</span>
  <span class="el-chip warm"><ph-buildings-fill class="pi" /> reverse proxy</span>
  <span class="el-chip"><ph-key-fill class="pi" /> anonymity</span>
</div>
<div v-click class="mt-4 flex justify-center gap-4">
  <span class="el-chip good"><ph-shield-check-fill class="pi" /> SSL termination</span>
  <span class="el-chip warm"><ph-database-fill class="pi" /> caching</span>
  <span class="el-chip hot"><ph-scales-fill class="pi" /> load balancing</span>
</div>

<!--
You use a forward proxy every single day at work — it's called a VPN. And every
single website you visit is served through a reverse proxy — Nginx, Cloudflare,
HAProxy. They sound like the same thing. They are complete opposites. One hides
you from the server. The other hides the server from you. Today we're going to
untangle this with a single analogy: a hotel concierge. By the end, you'll never
mix them up again.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Agenda</div>

<div class="mt-10 flex flex-col gap-5 items-center" style="max-width:900px; margin-left:auto; margin-right:auto">
  <div v-click class="el-chip hot" style="width:100%; justify-content:center"><ph-user-switch-fill class="pi" /> The concierge analogy — forward vs reverse</div>
  <div v-click class="el-chip warm" style="width:100%; justify-content:center"><ph-eye-slash-fill class="pi" /> Anonymity — who's hiding whom?</div>
  <div v-click class="el-chip good" style="width:100%; justify-content:center"><ph-shield-check-fill class="pi" /> SSL termination, caching, load balancing</div>
  <div v-click class="el-chip" style="width:100%; justify-content:center; color:var(--el-dim); border-color:var(--el-dim)"><ph-lock-simple-fill class="pi" /> Myth-bust: they are NOT the same thing</div>
  <div v-click class="el-chip" style="width:100%; justify-content:center; color:var(--el-dim); border-color:var(--el-dim)"><ph-lock-simple-fill class="pi" /> Bonus: curl through both proxies</div>
  <div v-click class="el-chip" style="width:100%; justify-content:center; color:var(--el-dim); border-color:var(--el-dim)"><ph-lock-simple-fill class="pi" /> Cheat sheet + next video tease</div>
</div>

<div v-click class="sig-sub mt-10">Items 4 through 6 are locked until we earn them.</div>

<!--
Here's what we're covering today. The concierge analogy that makes forward and
reverse proxy click. Anonymity — who's hiding whom. SSL termination, caching,
and load balancing through the same lens. Items four, five, and six are locked
right now — we have to earn them. And trust me, by the time we unlock them,
you'll be the person in the room who actually knows the difference.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>The cast</div>

# Who plays who in the hotel

<div class="sig-flow mt-14">
  <div v-click class="sig-actor sig-rise"><div class="e"><div class="el-badge">1</div></div><div class="l"><b>Guest</b>the client making requests</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor warm sig-rise"><div class="e"><div class="el-badge">2</div></div><div class="l"><b>Concierge</b>forward proxy — goes out for you</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor good sig-rise"><div class="e"><div class="el-badge">3</div></div><div class="l"><b>Front Desk</b>reverse proxy — manages who comes in</div></div>
  <div class="sig-arrow"></div>
  <div v-click class="sig-actor sig-rise"><div class="e"><div class="el-badge">4</div></div><div class="l"><b>Kitchen</b>the origin server</div></div>
</div>

<div v-click class="el-subtitle mt-12">The <span class="sig-orange">concierge goes out</span> for you — you stay hidden.<br>The <span class="sig-good">front desk directs in</span> — the kitchen stays hidden.</div>

<div v-click class="mt-8 flex justify-center gap-4" style="opacity:0.25">
  <span class="el-chip warm"><ph-eye-slash-fill class="pi" /> anonymity</span>
  <span class="el-chip good"><ph-database-fill class="pi" /> caching</span>
  <span class="el-chip hot"><ph-shield-check-fill class="pi" /> SSL termination</span>
  <span class="el-chip hot"><ph-scales-fill class="pi" /> load balancing</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Same building. Two different desks. Two different jobs.</div>
</div>

<!--
Here's our cast of characters. The guest is you — the client making a request.
The concierge is the forward proxy — you send them out to fetch things and you
stay hidden in your room. The front desk is the reverse proxy — it directs
incoming guests to the right floor and the kitchen stays hidden behind the
lobby. The kitchen is the origin server doing the real work. Notice both the
concierge and the front desk sit between you and the kitchen — but they face
opposite directions. One faces outward on your behalf. The other faces inward
on the server's behalf. Same building, two different desks, two completely
different jobs.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 01 <span class="el-badge" style="vertical-align:middle; margin-left:10px">1</span></div>

# Forward proxy — the concierge you send out

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card warm">
  <div class="hd"><ph-user-switch-fill style="color:var(--el-accent-2)" /> What happens</div>
  <ul class="sig-list tight">
    <li v-click><ph-arrow-right-fill class="i-do" /> You want something from the store across the street</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> You don't go yourself — you send the concierge</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> The store sees the <b>concierge</b>, not you — and the concierge brings it back to your room</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--el-accent)" /> What it maps to</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Client sends request to the <b>forward proxy</b></li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Forward proxy opens connection to the origin server</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Server sees the proxy's IP — <b>not yours</b> — proxy forwards the response back</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip warm"><ph-eye-slash-fill class="pi" /> The server never knows who <b>really</b> made the request</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1100px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Key direction:</b> the forward proxy sits <b>closer to the client.</b> The client configures it. The client chooses it. The server has no idea it exists.</div>
  </div>
</div>

<!--
Forward proxy. You're in your hotel room. You want something from the store
across the street. You don't go yourself — you call the concierge and send
them. The store sees the concierge walk in, not you. The concierge brings it
back to your room. That's a forward proxy. Your browser sends the request to
the proxy. The proxy opens a brand-new connection to the server. The server
sees the proxy's IP address — not yours. The proxy forwards the response back
to you. The key direction: a forward proxy sits closer to the client. The
client configures it. The client chooses it. The server has no idea it even
exists. That's why your corporate VPN is a forward proxy — your company chose
it, configured it on your laptop, and the websites you visit have no clue it's
you behind that proxy.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 02 <span class="el-badge" style="vertical-align:middle; margin-left:10px">2</span></div>

# Reverse proxy — the front desk that manages who comes in

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card good">
  <div class="hd"><ph-buildings-fill style="color:var(--el-good)" /> What happens</div>
  <ul class="sig-list tight">
    <li v-click><ph-arrow-right-fill class="i-do" /> A guest arrives at the hotel entrance</li>
    <li v-click><ph-arrow-right-fill class="i-do" /> The front desk greets them, checks them in, and sends them to the <b>right floor</b></li>
    <li v-click><ph-arrow-right-fill class="i-do" /> The guest never sees the kitchen behind the desk</li>
  </ul>
</div>

<div class="el-card">
  <div class="hd"><ph-globe-hemisphere-west-fill style="color:var(--el-accent)" /> What it maps to</div>
  <ul class="sig-list tight">
    <li v-click><ph-check-circle-fill class="i-ok" /> Client connects to the <b>reverse proxy</b> IP</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Reverse proxy terminates the connection and opens a new one to the right origin server</li>
    <li v-click><ph-check-circle-fill class="i-ok" /> Client never sees the real server IP</li>
  </ul>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip good"><ph-eye-slash-fill class="pi" /> The client never knows which <b>real server</b> answered</span>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1100px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Key direction:</b> the reverse proxy sits <b>closer to the server.</b> The server deploys it. The server owns it. The client has no idea it exists.</div>
  </div>
</div>

<!--
Reverse proxy. Now flip it. A guest walks into the hotel lobby. The front desk
greets them, checks them in, and sends them to the right floor. The guest never
sees the kitchen behind the desk. That's a reverse proxy. Your browser connects
to the proxy's IP address — that's the only address you know. The proxy
terminates your connection, opens a brand-new one to the right origin server,
and sends the response back. You never see the real server's IP. The key
direction: a reverse proxy sits closer to the server. The server deploys it.
The server owns it. The client has no idea it exists. That's why when you hit
google.com, you're actually hitting a reverse proxy — Google chose it, deploys
it, and you have zero say in the matter.
-->

---
class: signal-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Pause and predict</div>

<div v-click class="el-display mt-6" style="font-size:96px">If the concierge goes out<br>and the front desk manages in<span class="sig-orange">,</span></div>

<div v-click class="el-display mt-2" style="font-size:96px">which one is <span class="sig-orange">your VPN</span>?</div>

<div v-click class="mt-14 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Pause — think before the next slide. Which direction does a VPN face?</div>
</div>

<!--
Pause here. Before I tell you, think about it. The concierge goes out on your
behalf. The front desk manages who comes in on the server's behalf. Your VPN
— which direction does it face? Does it hide you from the website, or does it
hide the website from you? Take a second. The answer is the concierge. A VPN
faces outward on your behalf. The websites you visit see the VPN server's IP,
not yours. That's a forward proxy. If you said "forward proxy," you've already
got it.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust</div>

# Forward proxy and reverse proxy are NOT the same thing

<div class="el-compare mt-8">
  <div class="el-compare-card no">
    <div class="badge"><span class="mk">X</span>MYTH</div>
    <div v-click>
      <div style="font-size:36px; font-weight:600; line-height:1.2">"Forward proxy and reverse proxy are basically the same thing — they both sit in the middle."</div>
      <div class="el-small mt-4" style="color:var(--el-bad)">This is what gets people into trouble in interviews.</div>
    </div>
  </div>
  <div class="el-compare-card yes">
    <div class="badge"><span class="mk">R</span>REALITY</div>
    <div v-click>
      <div style="font-size:36px; font-weight:600; line-height:1.2">One hides <span class="sig-orange">YOU</span> from the server. The other hides the <span class="sig-good">SERVER</span> from you.</div>
      <div class="el-small mt-4" style="color:var(--el-good)">Same position. Opposite direction. Opposite owner.</div>
    </div>
  </div>
</div>

<!--
This is the myth that catches people. They sound the same. They are opposites.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Myth-bust — The Breakdown</div>

# Same seat, opposite direction

<div v-click class="mt-8 grid grid-cols-3 gap-6">
  <div class="el-card warm">
    <div class="hd"><ph-arrow-up-fill style="color:var(--el-accent-2)" /> Forward proxy</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-be" /> Client configures it</li>
      <li><ph-dot-outline-fill class="i-be" /> Faces outward from the client</li>
      <li><ph-dot-outline-fill class="i-be" /> Hides the client's identity</li>
    </ul>
  </div>
  <div class="el-card good">
    <div class="hd"><ph-arrow-down-fill style="color:var(--el-good)" /> Reverse proxy</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-ok" /> Server deploys it</li>
      <li><ph-dot-outline-fill class="i-ok" /> Faces inward toward the servers</li>
      <li><ph-dot-outline-fill class="i-ok" /> Hides the server's identity</li>
    </ul>
  </div>
  <div class="el-card deep">
    <div class="hd"><ph-arrows-left-right-fill style="color:var(--el-dim)" /> What they share</div>
    <ul class="sig-list tight">
      <li><ph-dot-outline-fill class="i-do" /> Both sit between client and server</li>
      <li><ph-dot-outline-fill class="i-do" /> Both can cache, log, filter</li>
      <li><ph-dot-outline-fill class="i-do" /> Both terminate a connection</li>
    </ul>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <span class="el-chip hot"><ph-lightning-fill class="pi" /> Same seat. Opposite direction. That's the entire difference.</span>
</div>

<!--
This is the myth that catches people. "They're basically the same thing — they
both sit in the middle." No. One hides you from the server. The other hides the
server from you. Same position, opposite direction, opposite owner. The forward
proxy: the client configures it, it faces outward, it hides the client. The
reverse proxy: the server deploys it, it faces inward, it hides the server. What
they share: both sit between client and server, both can cache and log and
filter, both terminate connections. But the direction and the owner are what
make them opposites. Same seat. Opposite direction. That's the entire
difference.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge" style="vertical-align:middle; margin-left:10px">3</span></div>

# What else they do — Anonymity

<div v-click class="el-card warm sig-rise mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-eye-slash-fill style="color:var(--el-accent-2)" /> Anonymity</div>
  <div class="el-small mt-1"><b>Concierge:</b> doesn't tell the store who sent them. The store only sees the concierge.</div>
  <div class="el-small mt-3" style="color:var(--el-accent-2)"><ph-arrow-right-bold class="pi" /> Forward proxy adds <code>X-Forwarded-For</code> header — <span style="color:var(--el-bad)">reveals client IP, breaking anonymity.</span></div>
  <div class="el-small mt-3"><b>Front desk:</b> doesn't tell the guest which kitchen is cooking. The guest only sees the lobby.</div>
  <div class="el-small mt-3" style="color:var(--el-good)"><ph-arrow-right-bold class="pi" /> Reverse proxy adds <code>Via</code> header — but hides the real server.</div>
</div>

<!--
Anonymity. The concierge doesn't tell the store who sent them — the store only
sees the concierge. That maps to the X-Forwarded-For header on a forward proxy —
but here's the catch: X-Forwarded-For actually reveals the client IP, which
breaks the anonymity the proxy provides. The front desk doesn't tell the guest
which kitchen is cooking — the guest only sees the lobby. That maps to the Via
header on a reverse proxy.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge" style="vertical-align:middle; margin-left:10px">3</span></div>

# What else they do — Caching

<div v-click class="el-card good sig-rise mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-database-fill style="color:var(--el-good)" /> Caching</div>
  <div class="el-small mt-1"><b>Concierge:</b> remembers what the store had last time. Doesn't go back if they already have it.</div>
  <div class="el-small mt-3" style="color:var(--el-accent-2)"><ph-arrow-right-bold class="pi" /> Forward proxy caches responses — saves bandwidth for the client side.</div>
  <div class="el-small mt-3"><b>Front desk:</b> keeps extra towels at the desk so they don't have to page the laundry each time.</div>
  <div class="el-small mt-3" style="color:var(--el-good)"><ph-arrow-right-bold class="pi" /> Reverse proxy caches responses — saves load on the origin server.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Remember Video 6?</b> The cache in your desk drawer kept hot data close so you didn't walk to the basement. A reverse proxy does the same thing — it keeps responses close so the origin server doesn't have to re-cook them.</div>
  </div>
</div>

<!--
Caching: the concierge remembers what the store had last time and doesn't go
back if they already have it — forward proxy caches responses to save
client-side bandwidth. The front desk keeps extra towels at the desk so they
don't page the laundry each time — reverse proxy caches to save load on the
origin. Remember Video 6? The cache in your desk drawer kept hot data close so
you didn't walk to the basement. A reverse proxy does the same thing — it
keeps responses close so the origin server doesn't have to re-cook them.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge" style="vertical-align:middle; margin-left:10px">3</span></div>

# What else they do — SSL Termination (Concierge)

<div v-click class="el-card warm sig-rise mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-accent-2)" /> SSL termination — the concierge side</div>
  <div class="el-small mt-1"><b>Concierge:</b> handles the encrypted conversation with the store so you don't have to speak the language.</div>
  <div class="el-small mt-3" style="color:var(--el-accent-2)"><ph-arrow-right-bold class="pi" /> <b>Intercepting</b> proxy terminates TLS — client-to-proxy encrypted, proxy-to-server may not be. Proxy can inspect traffic.</div>
  <div class="el-small mt-3" style="color:var(--el-accent-2)"><ph-arrow-right-bold class="pi" /> <b>VPN</b> proxy tunnels TLS — client-to-server stays end-to-end encrypted. Proxy just relays.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Two kinds of forward proxy, two TLS behaviors.</b> Intercepting proxy <em>terminates</em> TLS — it decrypts your traffic and can inspect it. VPN proxy <em>tunnels</em> TLS — it relays the encrypted bytes without ever seeing inside.</div>
  </div>
</div>

<!--
SSL termination — but there are two kinds of forward proxy here. An intercepting
proxy terminates TLS — the client-to-proxy link is encrypted, but the
proxy-to-server link may not be, so the proxy can inspect your traffic. A VPN
proxy tunnels TLS without terminating — the client-to-server encryption stays
end-to-end, the proxy just relays bytes. Two kinds of forward proxy, two TLS
behaviors. Intercepting proxy terminates — it decrypts your traffic and can
inspect it. VPN proxy tunnels — it relays the encrypted bytes without ever
seeing inside.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge" style="vertical-align:middle; margin-left:10px">3</span></div>

# What else they do — SSL Termination (Front Desk)

<div v-click class="el-card good sig-rise mt-8" style="max-width:1000px; margin-left:auto; margin-right:auto">
  <div class="hd"><ph-shield-check-fill style="color:var(--el-good)" /> SSL termination — the front desk side</div>
  <div class="el-small mt-1"><b>Front desk:</b> handles the encrypted conversation with every guest so the kitchen doesn't need to.</div>
  <div class="el-small mt-3" style="color:var(--el-good)"><ph-arrow-right-bold class="pi" /> Reverse proxy terminates TLS — offloads crypto from the origin servers.</div>
  <div class="el-small mt-3" style="color:var(--el-good)"><ph-arrow-right-bold class="pi" /> The kitchen (origin) only sees plain HTTP internally — no crypto overhead.</div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1000px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>One direction, one job.</b> The reverse proxy always terminates TLS because it faces the internet — it takes the crypto hit so the origin servers don't have to. This is how Nginx and Cloudflare work: they terminate TLS at the edge.</div>
  </div>
</div>

<!--
And the front desk always terminates TLS — that's the reverse proxy offloading
crypto from the origin servers. The kitchen only sees plain HTTP internally —
no crypto overhead. One direction, one job. The reverse proxy always terminates
TLS because it faces the internet — it takes the crypto hit so the origin
servers don't have to. This is how Nginx and Cloudflare work: they terminate
TLS at the edge.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Concept 03 <span class="el-badge" style="vertical-align:middle; margin-left:10px">3</span></div>

# What else they do — Load Balancing

<div v-click class="mt-8 flex justify-center">
  <div class="el-card hot" style="max-width:1100px">
    <div class="hd"><ph-scales-fill style="color:var(--el-accent)" /> Load balancing — the front desk's signature move</div>
    <div class="el-small mt-1">The front desk doesn't send every guest to the same floor. They <b>spread guests across floors</b> so no single kitchen gets overwhelmed.</div>
    <div class="el-small mt-3" style="color:var(--el-accent)"><ph-arrow-right-bold class="pi" /> Reverse proxy distributes incoming requests across multiple origin servers. <b>Forward proxies don't load balance — they serve one client.</b></div>
  </div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1100px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>Remember Video 5?</b> The front desk manager spreading guests across clerks — that's a load balancer. And that manager <em>is</em> a reverse proxy. Load balancing is a reverse proxy function. That's why Nginx does both.</div>
  </div>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-cue"><span class="ico"></span>Prediction: which proxy type would you deploy to protect against a DDoS attack?</div>
</div>

<div v-click class="mt-4 flex justify-center">
  <div class="el-card deep" style="max-width:800px">
    <div class="hd"><ph-lightbulb-fill style="color:var(--el-accent-2)" /> Answer</div>
    <div><b>Reverse proxy.</b> It faces the internet — it can absorb, filter, and distribute the flood before traffic ever reaches your origin servers.</div>
  </div>
</div>

<!--
And then there's load balancing — the front desk's signature move. They spread
guests across floors so no single kitchen gets overwhelmed. Reverse proxies
distribute incoming requests across multiple origin servers. And here's the
critical distinction: forward proxies don't load balance. They serve one client.
Remember Video 5? The front desk manager spreading guests across clerks —
that's a load balancer. And that manager is a reverse proxy. Load balancing is
a reverse proxy function. That's why Nginx does both. Prediction time: which
proxy type would you deploy to protect against a DDoS attack? The answer is
the reverse proxy. It faces the internet — it can absorb, filter, and
distribute the flood before traffic ever reaches your origin servers.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<div class="el-display mt-4" style="font-size:96px">Concierge <span class="sig-orange">=</span> Forward<span class="sig-dim">.</span> Front Desk <span class="sig-good">=</span> Reverse<span class="sig-dim">.</span></div>

<div class="mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Hotel object</th><th>System term</th><th>Who configures</th><th>Direction</th></tr></thead>
    <tbody>
      <tr v-click><td class="who">Guest making a request</td><td class="band">Client</td><td style="color:var(--el-dim)">—</td><td style="color:var(--el-dim)">—</td></tr>
      <tr v-click><td class="who">Concierge you send to fetch things</td><td class="band">Forward proxy</td><td style="color:var(--el-accent-2)">Client</td><td style="color:var(--el-accent-2)">Outward from client</td></tr>
      <tr v-click><td class="who">Front desk directing guests to floors</td><td class="band">Reverse proxy</td><td style="color:var(--el-good)">Server</td><td style="color:var(--el-good)">Inward toward servers</td></tr>
      <tr v-click><td class="who">Concierge doesn't tell store who sent them</td><td class="band">Anonymity <span style="color:var(--el-bad); font-size:0.75em">(XFF reveals client IP!)</span></td><td style="color:var(--el-accent-2)">Client-side</td><td style="color:var(--el-dim)">Hides client <span style="color:var(--el-bad); font-size:0.75em">unless XFF added</span></td></tr>
      <tr v-click><td class="who">Front desk doesn't tell guest which kitchen</td><td class="band">Anonymity (Via header)</td><td style="color:var(--el-good)">Server-side</td><td style="color:var(--el-dim)">Hides server</td></tr>
    </tbody>
  </table>
</div>

<!--
This is your decoder ring. Every hotel object on the left maps to a system term
on the right. The guest is the client. The concierge is the forward proxy —
configured by the client, facing outward. The front desk is the reverse proxy —
deployed by the server, facing inward. Anonymity, caching, SSL termination —
both can do them, but in opposite directions for opposite reasons.
-->

---
class: signal-deck center
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet (continued)</div>

<div class="el-display mt-4" style="font-size:96px">Concierge <span class="sig-orange">=</span> Forward<span class="sig-dim">.</span> Front Desk <span class="sig-good">=</span> Reverse<span class="sig-dim">.</span></div>

<div class="mt-10" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <table class="sig-table">
    <thead><tr><th>Hotel object</th><th>System term</th><th>Who configures</th><th>Direction</th></tr></thead>
    <tbody>
      <tr v-click><td class="who">Concierge remembers what the store had</td><td class="band">Caching (forward)</td><td style="color:var(--el-accent-2)">Saves client bandwidth</td><td style="color:var(--el-dim)">—</td></tr>
      <tr v-click><td class="who">Front desk keeps extra towels at the desk</td><td class="band">Caching (reverse)</td><td style="color:var(--el-good)">Saves origin load</td><td style="color:var(--el-dim)">—</td></tr>
      <tr v-click><td class="who">Concierge / Front desk handles encrypted conversation</td><td class="band">SSL termination <span style="font-size:0.75em">(intercepting terminates / VPN tunnels)</span></td><td><span style="color:var(--el-accent-2)">Intercept: terminates</span> / <span style="color:var(--el-good)">Reverse: offloads</span></td><td style="color:var(--el-dim)">—</td></tr>
      <tr v-click><td class="who">Front desk spreads guests across floors</td><td class="band">Load balancing (reverse only)</td><td style="color:var(--el-good)">Server deploys</td><td style="color:var(--el-good)">Inbound distribution</td></tr>
    </tbody>
  </table>
</div>

<div v-click class="sig-sub mt-8 sig-dim">Pause and screenshot this — your decoder ring for the whole video.</div>

<!--
And load balancing? That's the reverse proxy's signature move — the front desk
spreading guests across floors. Forward proxies serve one client. They don't
load balance. Pause and screenshot this. You'll want it when someone asks you
the difference in an interview.
-->

---
class: signal-deck
---

<div class="el-kicker"><span class="dot"></span>Bonus</div>

# See it in action — curl through both proxies

<div class="grid grid-cols-2 gap-8 mt-6">

<div class="el-card warm">
  <div class="hd"><ph-terminal-fill style="color:var(--el-accent-2)" /> Forward proxy</div>
  <div class="el-small mt-1" style="font-family:'JetBrains Mono', monospace; line-height:1.8">
    <div><span style="color:var(--el-accent-2)">$</span> curl -x http://proxy:8080 https://api.example.com -v</div>
    <div v-click class="mt-2" style="color:var(--el-dim)">&gt; GET https://api.example.com HTTP/1.1</div>
    <div v-click style="color:var(--el-dim)">&gt; <span style="color:var(--el-accent-2)">X-Forwarded-For: 10.0.0.42</span></div>
    <div v-click style="color:var(--el-dim)">&gt; Via: 1.1 forward-proxy</div>
    <div v-click class="mt-2" style="color:var(--el-good)">&lt; 200 OK</div>
  </div>
  <div v-click class="el-small mt-4" style="color:var(--el-accent-2)"><ph-arrow-right-bold class="pi" /> The <code>X-Forwarded-For</code> header reveals the <b>real client IP</b> — only if the proxy adds it.</div>
</div>

<div class="el-card good">
  <div class="hd"><ph-terminal-fill style="color:var(--el-good)" /> Reverse proxy</div>
  <div class="el-small mt-1" style="font-family:'JetBrains Mono', monospace; line-height:1.8">
    <div><span style="color:var(--el-good)">$</span> curl https://example.com -v</div>
    <div v-click class="mt-2" style="color:var(--el-dim)">&gt; GET / HTTP/1.1</div>
    <div v-click style="color:var(--el-dim)">&gt; Host: example.com</div>
    <div v-click class="mt-2" style="color:var(--el-dim)">&lt; <span style="color:var(--el-good)">Via: 1.1 nginx</span></div>
    <div v-click style="color:var(--el-dim)">&lt; X-Real-IP: hidden</div>
    <div v-click class="mt-2" style="color:var(--el-good)">&lt; 200 OK</div>
  </div>
  <div v-click class="el-small mt-4" style="color:var(--el-good)"><ph-arrow-right-bold class="pi" /> The <code>Via</code> header reveals the <b>proxy itself</b> — but the origin server is hidden.</div>
</div>

</div>

<div v-click class="mt-6 flex justify-center">
  <div class="el-callout" style="max-width:1100px">
    <div class="c-ico">!</div>
    <div class="c-body"><b>The tell:</b> <code>X-Forwarded-For</code> leaks the client. <code>Via</code> leaks the proxy. Both are informational headers — a proxy can strip or add either one. The direction is what matters.</div>
  </div>
</div>

<!--
Let's see this in action. On the left, a curl request through a forward proxy.
You pass the -x flag with the proxy address. Notice the X-Forwarded-For header
— it reveals the real client IP, but only if the proxy chooses to add it. The
Via header says which proxy forwarded it. On the right, a regular curl to a
site behind a reverse proxy. You don't pass any proxy flag — you're hitting the
reverse proxy's IP directly. The Via header now reveals the reverse proxy
itself — nginx in this case — but the origin server's IP is hidden. The key
insight in the callout: X-Forwarded-For leaks the client. Via leaks the proxy.
Both are informational headers. A proxy can strip or add either one. The
direction is what matters — not the headers themselves.
-->

---
class: signal-deck center
---

<div class="el-challenge mt-20" style="max-width:1200px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div class="el-display" style="font-size:72px">Have you ever used a forward proxy<br>without <span class="sig-orange">realizing it was one?</span></div>
  <div class="el-subtitle mt-6">Tell us in the comments — VPN? Corporate proxy? Pac file? What was it?</div>
</div>

<div v-click class="mt-14 el-subtitle">Next video: <b>Hashing and Consistent Hashing</b> — Explained With a Coat Check</div>

<div v-click class="mt-6 flex justify-center gap-4">
  <span class="el-chip"><ph-video-fill class="pi" /> Video 8 of 50</span>
  <span class="el-chip warm"><ph-hash-fill class="pi" /> consistent hashing</span>
  <span class="el-chip"><ph-coat-hanger-fill class="pi" /> coat check analogy</span>
</div>

<!--
Here's the comment challenge for today: have you ever used a forward proxy
without realizing it was one? Your corporate VPN — that's a forward proxy. That
PAC file your IT department pushed to your browser — that's a forward proxy.
The parental controls on your kid's device — forward proxy. Tell us in the
comments what it was. And next video, we're doing Hashing and Consistent
Hashing — explained with a coat check. Because when you hand your coat to the
attendant and they put it on hook number 47, that's a hash function. And when
the coat rack gets full and they add a new row of hooks, consistent hashing is
how they don't have to move every single coat. That's video 8. See you there.
-->