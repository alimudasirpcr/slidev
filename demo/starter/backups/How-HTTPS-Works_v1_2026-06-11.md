---
theme: default
title: How HTTPS Works — Explained With a Sealed Envelope
info: |
  ## How HTTPS Works — Explained With a Sealed Envelope
  Chalkboard episode of "Explained With a ___": encryption, key exchange,
  certificates and the padlock myth — one postal analogy, hand-drawn slides.
class: chalk-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Patrick Hand'
  serif: 'Gloria Hallelujah'
  mono: 'Fira Code'
---

<div class="text-center">
  <div class="chalk-box mx-auto" style="max-width: 420px">
    <div class="chalk-dim text-sm">your message · plain HTTP</div>
    <div class="mt-1 text-lg">📮 "transfer <b>$500</b> to account <b>4471</b>"</div>
  </div>
  <div v-click class="mt-6 chalk-flow">
    <div class="chalk-actor pink"><div class="e">👀</div><div class="l">the mailman <b>reads it</b></div></div>
  </div>
  <div v-click class="mt-5 chalk-flow gap-3">
    <span class="chalk-chip">☕ café wifi</span>
    <span class="chalk-chip">🏢 your ISP</span>
    <span class="chalk-chip">🕵️ anyone on the route</span>
  </div>
</div>

<div v-click class="mt-8 text-center chalk-pop">
  <h1 class="text-4xl">How <span class="chalk-pink">HTTPS</span> actually works</h1>
  <div class="chalk-dim mt-1">explained with a <span class="chalk-u">sealed envelope</span> ✉️</div>
</div>

<!--
Narration (HOOK — ~40s, standalone): Right now, picture your message crossing the internet: transfer five
hundred dollars to account four-four-seven-one. Written on a postcard. Because that's what plain HTTP is — a
postcard. The mailman reads it. So does the café wifi, your internet provider, and anyone standing along the
route. The fix is one letter: the S in HTTPS. And it works exactly like a sealed envelope.
-->

---
class: chalk-deck
layout: center
---

# The cast ✉️

<div class="chalk-flow mt-10 gap-8">
  <div class="chalk-actor"><div class="e">🙋</div><div class="l"><b>you</b> · the browser</div></div>
  <div v-click class="chalk-actor pink"><div class="e">📬</div><div class="l"><b>the mail</b> · the network</div></div>
  <div v-click class="chalk-actor"><div class="e">🏦</div><div class="l"><b>the bank</b> · the website</div></div>
</div>

<div v-click class="mt-10 text-center chalk-dim">
the mail always delivers — but it <span class="chalk-o">has eyes</span> 👀 <span class="text-sm">(and later, a notary drops by)</span>
</div>

<!--
Narration: Three characters. You — the browser, writing letters. The mail — the network: every wifi router,
cable and server your message passes through. And the bank — the website you're talking to. Here's the thing
about the mail: it's very good at delivering. But it has eyes. Everything you send, it can look at. Oh — and
later in the story, a notary drops by. Remember that.
-->

---
class: chalk-deck
layout: center
---

# Postcard vs envelope

<div class="mt-8 max-w-xl mx-auto">
  <div class="chalk-item green text-lg">📮 postcard (HTTP) → <b>"transfer $500 to account 4471"</b> 😱</div>
  <div v-click class="chalk-item text-lg mt-3">✉️ envelope (HTTPS) → <span class="chalk-dim" style="font-family:'Fira Code',monospace; font-size:.85em">x9#kQ2…&lt;unreadable&gt;…vR7!</span> ✅</div>
</div>

<div v-click class="chalk-box pink mt-10 max-w-xl mx-auto text-center">
same mailman · same route · <span class="chalk-pink">he just can't read it anymore</span>
</div>

<!--
Narration: The fix sounds simple: seal the message. Same words, but scrambled — encrypted — so the postcard
becomes an envelope. The mailman still carries it, same route, same delivery… he just can't read it anymore.
But hold on. To scramble and unscramble a message, both sides need to know the secret code. And that creates
a beautiful puzzle.
-->

---
class: chalk-deck
layout: center
---

# The puzzle 🤔

<div class="chalk-flow mt-8">
  <div class="chalk-actor"><div class="e">🙋</div><div class="l">you</div></div>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor pink"><div class="e">🔑</div><div class="l">"here's our secret code!"</div></div>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor"><div class="e">🏦</div><div class="l">the bank</div></div>
</div>

<div v-click class="mt-8 text-center chalk-item text-lg">…but the key travels <b>by mail too</b> — the mailman just copied it 😈</div>

<div v-click class="mt-6 text-center">
  <span class="chalk-o text-lg">how do you share a secret through someone who reads everything?</span>
</div>

<!--
Narration: Obvious idea: mail the bank your secret code first, then write in code. Except… the code travels by
mail too. The mailman copies it on the way past — and now he reads every "sealed" letter you send. So here's
the puzzle that stumped the world for centuries: how do you share a secret… through someone who reads
everything? The answer is genuinely one of the cleverest ideas humans ever had.
-->

---
class: chalk-deck
layout: center
---

# Two keys, one lock 🔑

<div class="chalk-flow mt-8">
  <div class="chalk-box" style="max-width: 270px">
    <div class="chalk-green">🔓 public key</div>
    <div class="chalk-dim text-sm mt-1">an <b>open padlock</b> the bank hands out to anyone — it can only <b>lock</b></div>
  </div>
  <div v-click class="chalk-box pink" style="max-width: 270px">
    <div class="chalk-pink">🔐 private key</div>
    <div class="chalk-dim text-sm mt-1">never leaves the bank —<br/>the only thing that <b>unlocks</b></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="chalk-chip">snap it shut — no secret needed 🔓</span>
  <span class="chalk-dim mx-2">→</span>
  <span class="chalk-chip">only the bank can open it 🔐</span>
</div>

<div v-click class="mt-6 text-center chalk-dim">
the mailman can copy the <b>open padlock</b> all he wants — <span class="chalk-green">it only locks, never opens</span>
</div>

<!--
Narration: The trick: a padlock with two keys. The bank makes thousands of OPEN padlocks — that's the public
key — and hands them to anyone who asks. Anyone can snap one shut. But once it clicks… only the bank's private
key opens it, and that key never, ever leaves the bank. Now watch what this does to our mailman: he can copy
the open padlock all day long. Doesn't matter. It only locks. It never opens.
-->

---
class: chalk-deck
layout: center
---

# The handshake 🤝

<div class="mt-8 max-w-xl mx-auto">
  <div class="chalk-item green text-lg">1 · you put <b>your own secret recipe</b> in a box — and snap the bank's padlock on it 🔒</div>
  <div v-click class="chalk-item text-lg mt-3">2 · the mailman carries it… and can't open it 😤</div>
  <div v-click class="chalk-item green text-lg mt-3">3 · the bank unlocks it — <b>now you both know the recipe</b> 🤝</div>
</div>

<div v-click class="chalk-box mt-8 max-w-xl mx-auto text-center">
from here on, every envelope is sealed with the shared recipe — fast &amp; private.<br/>
<span class="chalk-dim text-sm">that whole dance is the <span class="chalk-pink">TLS handshake</span> — it happens in ~1 blink, before every site loads</span>
</div>

<!--
Narration: So here's the dance. Step one: you invent your own secret recipe, put it in a box, and snap the
bank's padlock onto it. Step two: the mailman carries it — and for the first time in history, he's furious.
Can't open it. Step three: the bank unlocks the box with its private key. And now you BOTH know a secret the
mailman never saw. From here on, every envelope is sealed with that shared recipe — fast, simple, private.
That whole dance is called the TLS handshake, and it happens in about a blink, before every secure site loads.
-->

---
class: chalk-deck
layout: center
---

# The wax seal 🪪

<div class="text-center mt-4 chalk-dim text-lg">wait — that open padlock arrived <b>by mail</b> too… 🥸<br/>who says it's really the <b>bank's</b>?</div>

<div v-click class="chalk-flow mt-7">
  <div class="chalk-box" style="max-width: 330px">
    <div class="chalk-green">🪪 the padlock arrives stamped</div>
    <div class="chalk-dim text-sm mt-1">a <b>wax seal</b> from a notary — "I checked. this padlock belongs to the bank." that's the <span class="chalk-green">certificate</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center chalk-item">your browser ships with a list of <b>notaries it trusts</b> — the certificate authorities</div>

<div v-click class="mt-4 text-center chalk-dim">seal checks out → talk · seal wrong → <span class="chalk-pink">scream</span></div>

<!--
Narration: One hole left — and it's the sneaky one. That open padlock arrived by mail too. What if an impostor
swapped it for THEIR padlock, while claiming to be the bank? Enter the notary I promised. Every padlock arrives
stamped with a wax seal — a certificate — from a notary who verified: I checked, this padlock really belongs to
the bank. Your browser ships with a short list of notaries it trusts — the certificate authorities. Seal checks
out: you talk. Seal wrong: your browser screams.
-->

---
class: chalk-deck
layout: center
---

# The scream ⚠️

<div class="chalk-box pink mx-auto mt-4 text-center" style="max-width: 480px">
  <div class="text-xl chalk-pink">⚠️ "Your connection is not private"</div>
  <div class="chalk-dim text-sm mt-1">you've seen this. now you can read it.</div>
</div>

<div class="mt-7 max-w-xl mx-auto">
  <div v-click class="chalk-item text-lg">the wax seal didn't check out — <b>expired</b>, <b>wrong name</b>, or <b>forged</b></div>
  <div v-click class="chalk-item green text-lg mt-3">maybe innocent (the site forgot to renew) — maybe an <b>impostor between you</b> 🥸</div>
</div>

<div v-click class="chalk-box mt-7 max-w-xl mx-auto text-center">
that warning is the system <span class="chalk-green">working</span> — <b>don't click past it</b> on wifi you don't own
</div>

<!--
Narration: And you have heard that scream. "Your connection is not private." Now you can actually read it: the
wax seal didn't check out. Maybe it expired — someone forgot to renew. Maybe the name doesn't match. Or maybe —
the reason the warning exists — someone between you is holding a forged seal, pretending to be the bank. That's
a man-in-the-middle. So that scary page is the system working. Respect it — and never click past it on wifi
you don't own.
-->

---
class: chalk-deck
layout: center
---

# The padlock myth 🔒

<div class="text-center mt-4">
  <span class="chalk-o text-xl">🔒 ≠ "this site is safe"</span>
</div>

<div class="mt-7 max-w-xl mx-auto">
  <div v-click class="chalk-item green text-lg">🔒 means: <b>the conversation is private</b> — nobody on the route can read it</div>
  <div v-click class="chalk-item text-lg mt-3">but a scammer can buy a perfect envelope too — <b>a private chat with a thief</b> 🦹</div>
</div>

<div v-click class="chalk-box pink mt-8 max-w-xl mx-auto text-center">
the padlock answers <span class="chalk-green">"is anyone listening?"</span> — it never answers <span class="chalk-pink">"should I trust them?"</span>
</div>

<!--
Narration: Now the myth — the one fact most people get wrong. The padlock does NOT mean "this site is safe."
It means the conversation is private — nobody on the route can read it. That's all. A scam site can buy a
perfect envelope too — and then you have a beautifully private conversation… with a thief. The padlock answers
exactly one question: is anyone listening in? It never answers: should I trust them? Check the name in the
address bar for that.
-->

---
class: chalk-deck
layout: center
---

# The decoder ring

<div class="chalk-box mt-4 max-w-2xl mx-auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2">
    <div>📮 <span class="chalk-green">postcard</span> <span class="chalk-dim">= HTTP</span></div>
    <div>✉️ <span class="chalk-pink">sealed envelope</span> <span class="chalk-dim">= HTTPS</span></div>
    <div>🔓 <span class="chalk-green">open padlock</span> <span class="chalk-dim">= public key</span></div>
    <div>🔐 <span class="chalk-pink">the only opener</span> <span class="chalk-dim">= private key</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
    <div>🍲 <span class="chalk-green">shared recipe</span> <span class="chalk-dim">= session key</span></div>
    <div>🤝 <span class="chalk-pink">the dance</span> <span class="chalk-dim">= TLS handshake</span></div>
    <div>🪪 <span class="chalk-green">wax seal</span> <span class="chalk-dim">= certificate</span></div>
    <div>🏛️ <span class="chalk-pink">the notary</span> <span class="chalk-dim">= certificate authority</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
    <div>🥸 <span class="chalk-green">forged seal</span> <span class="chalk-dim">= man-in-the-middle</span></div>
    <div>⚠️ <span class="chalk-pink">the scream</span> <span class="chalk-dim">= certificate error</span></div>
  </div>
</div>

<div v-click class="mt-5 text-center chalk-dim">
📸 pause &amp; screenshot — <span class="chalk-u green">the whole video on one board</span> · and remember: 🔒 = private, <b>not</b> trustworthy
</div>

<!--
Narration: Decoder ring time — screenshot it as it builds. The basics: postcard is HTTP, the sealed envelope is
HTTPS, the open padlock is the public key, and its one-and-only opener is the private key. The clever part: the
shared recipe is the session key, agreed in that little dance — the TLS handshake — with every padlock stamped
by a wax seal, the certificate, vouched by a notary your browser trusts. And the dangers: a forged seal is a
man-in-the-middle, and the scream is a certificate error. One last time: the padlock means private — not
trustworthy.
-->

---
class: chalk-deck
layout: center
---

# See it yourself · 10 seconds

<div class="chalk-box mx-auto mt-4" style="max-width: 460px">
  <div class="chalk-dim text-sm">your browser, right now:</div>
  <div class="text-lg mt-1">🔒 https://<b>yourbank.com</b> <span class="chalk-dim">← click the padlock</span></div>
</div>

<div v-click class="chalk-box pink mx-auto mt-5" style="max-width: 460px">
  <div class="chalk-pink">🪪 certificate</div>
  <div class="chalk-dim text-sm mt-1">issued to: <b>yourbank.com</b> · issued by: <b>the notary</b> · valid until: <b>a real date</b></div>
</div>

<div v-click class="chalk-box mx-auto mt-5 text-left" style="max-width: 460px; font-family:'Fira Code',monospace; font-size:.8rem">
  <div class="chalk-green">$ curl -v https://google.com</div>
  <div class="chalk-dim">*  SSL certificate verify ok.</div>
</div>

<div v-click class="mt-6 text-center chalk-dim">
next time: you revisit a site and it loads <b>instantly</b>… who remembered? <span class="chalk-pink">the barista knows</span> ☕
</div>

<!--
Narration (BONUS — ~50s): One more for the people who stayed — go look at a real wax seal. Click the padlock in
your address bar, open the certificate, and there it is: issued to — the site. Issued by — the notary. Valid
until — a real expiry date. Terminal fans: curl dash v, any https address, and watch it say "SSL certificate
verify ok" — that's the seal being checked, in plain text. And here's your cliffhanger: tomorrow you revisit
that site and it loads instantly. Suspiciously instantly. Who remembered you?… The barista knows. Next video.
-->

---
class: chalk-deck
layout: center
---

<div class="text-center">
  <div class="chalk-flow">
    <div class="chalk-actor"><div class="e">📮</div><div class="l">never again</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor pink"><div class="e">✉️</div><div class="l">always</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor"><div class="e">☕</div><div class="l">next: the barista</div></div>
  </div>
  <h1 class="mt-8">Every secret online travels in this envelope. ✏️</h1>
  <div class="chalk-dim mt-2">Thanks for watching 🙌</div>
  <div v-click class="chalk-box pink mx-auto mt-6 text-center chalk-pop" style="max-width: 460px">
    which everyday object should explain the next concept? <span class="chalk-pink">▊</span>
  </div>
</div>

<!--
Narration: And that's HTTPS — one envelope, every secret on the internet. See that question on the board? Drop
a comment with the everyday object I should use to explain the next concept — I read every one. Like, subscribe
— and the barista video is coming next.
-->
