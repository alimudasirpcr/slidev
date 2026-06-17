---
theme: default
title: How DNS Works — Explained With a Phonebook
info: |
  ## How DNS Works — Explained With a Phonebook
  Episode 2 of "Explained With a ___": resolvers, recursive lookups, TTL, propagation
  and records — all through one phonebook analogy. Minimal text, maximum objects.
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  mono: 'Fira Code'
  sans: 'Inter'
duration: 8min
---

<div class="api-flow mt-2">
  <div class="api-actor"><div class="e">📱</div><div class="l">you type <b>google.com</b></div></div>
  <div v-click class="api-arrow"><span class="dot"></span></div>
  <div v-click class="api-actor"><div class="e">❓</div><div class="l">???</div></div>
  <div v-click class="api-actor ml-6"><div class="e">🖥️</div><div class="l">only answers to <b>142.250.181.46</b></div></div>
</div>

<div v-click class="mt-10 text-center cc-kinetic">
  <div class="text-3xl font-600">How <span class="cc-coral cc-glow">DNS</span> actually works</div>
  <div class="cc-muted text-sm mt-2">explained with a phonebook 📒 — no jargon, one analogy</div>
</div>

<!--
Narration (HOOK — ~40s, standalone — no dependency on previous videos): You type google dot com. A name —
easy for you. But no server on earth has a name; they only have numbers. Every name you type has to become
a number first, billions of times a day, in milliseconds. The thing that does it is DNS — and it works
exactly like a phonebook.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The cast 📒

<div class="api-flow mt-10">
  <div class="api-actor"><div class="e">📱</div><div class="l"><b>you</b> · the browser</div></div>
  <div v-click class="api-actor"><div class="e">📒</div><div class="l"><b>your contacts app</b> · the resolver</div></div>
  <div v-click class="api-actor"><div class="e">🏢</div><div class="l"><b>phonebook publishers</b> · nameservers</div></div>
</div>

<div v-click class="mt-10 text-center cc-muted text-sm">
you never memorize numbers — <span class="cc-coral">you ask the book</span>
</div>

<!--
Narration: Three characters. You — the browser, who only knows names. Your contacts app — that's the resolver,
and it has two jobs: it keeps the numbers you've already found, and when it doesn't have one, it goes asking.
And the phonebook publishers — the nameservers, where numbers officially live. They're a whole supply chain,
and you'll meet them in a minute. The rule: you never memorize numbers. You ask the book. Every single time.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Saved contacts = the cache

<div class="mt-8 flex justify-center">
  <div class="api-ticket" style="min-width: 270px">
    <div class="h">📒 CONTACTS</div>
    <div>🌐 Google <span class="k">142.250.181.46</span></div>
    <div>🐙 GitHub <span class="k">140.82.121.4</span></div>
    <div class="cc-muted" style="color:#8a8274">already saved ✓</div>
  </div>
</div>

<div v-click class="mt-6 text-center"><span class="cc-coral cc-glow text-lg">⚡ instant — no lookup needed</span></div>

<div v-click class="mt-3 text-center cc-muted text-sm">
the cache: <span class="cc-coral">numbers you already know</span> — most lookups never leave your device
</div>

<!--
Narration: When you call your mom, you don't look her up — she's saved. Same here. Sites you visit often are
already in the contacts: that's the cache. Your browser has one, your laptop has one, your resolver has one.
A cached answer is instant — and that's most of your lookups. The interesting part is what happens when the
name is NOT in the book.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Unknown name? Ask around

<div class="text-center mt-4">
  <div class="api-bubble">"anyone know <b>newsite.com</b>?"</div>
</div>

<div class="api-flow mt-6">
  <div v-click class="api-actor"><div class="e">📒</div><div class="l">resolver · "not in my book — I'll ask"</div></div>
  <div v-click class="api-actor"><div class="e">🏛️</div><div class="l">root · "try the <b>.com</b> people"</div></div>
  <div v-click class="api-actor"><div class="e">🏢</div><div class="l">.com · "try their publisher"</div></div>
  <div v-click class="api-actor"><div class="e">🗂️</div><div class="l">publisher · "<b>76.21.9.4</b> — got it"</div></div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
<span class="cc-coral">recursive lookup</span> — friends asking friends, each one closer to the answer
</div>

<!--
Narration: You ask for a site nobody's heard of. Your resolver checks its book — nothing. So it asks around.
First, the root — the friend who knows everybody's area code: "dot com? Talk to the dot-com people." The
dot-com directory points to the site's own publisher. And the publisher — the authoritative nameserver — has
the actual number. Three hops, friends asking friends, each one closer. That's a recursive lookup — and it's
how every name on the internet gets found.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Write it on your hand = TTL

<div class="mt-8 flex justify-center">
  <div class="api-ticket" style="transform: rotate(1.5deg); min-width: 280px">
    <div class="h">✍️ ON YOUR HAND</div>
    <div>newsite.com → <span class="k">76.21.9.4</span></div>
    <div>valid for: <span class="k">24 hours</span></div>
  </div>
</div>

<div v-click class="mt-6 text-center cc-muted text-sm">tomorrow the ink fades 🫧 — you ask again</div>

<div v-click class="mt-3 text-center cc-muted text-sm">
<span class="cc-coral">TTL</span> — time to live: how long everyone is allowed to trust the note
</div>

<!--
Narration: After all that asking, you don't want to repeat it — so you write the number on your hand. But the
ink is special: it fades. Every DNS answer comes with an expiry — the TTL, time to live. Twenty-four hours,
an hour, sometimes sixty seconds. While the note is fresh, everyone trusts it — instant answers. When it fades,
you ask again. Why fade at all? Because numbers change. Which brings us to the classic DNS headache…
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Changing your number = propagation

<div class="api-flow mt-8">
  <div class="api-actor"><div class="e">🏠</div><div class="l">site moves → <b>new number</b></div></div>
  <div v-click class="api-actor ml-8"><div class="e">😬</div><div class="l">old notes still on everyone's hands</div></div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
until each note fades (its TTL), some friends keep calling <span class="cc-coral">the old number</span>
</div>

<div v-click class="mt-3 text-center cc-muted text-sm">
<span class="cc-coral">propagation</span> isn't pushing the update — it's <span class="cc-coral">waiting for old notes to fade</span>
</div>

<!--
Narration: A site moves to a new server — new number. The publisher updates the book immediately. So why does
"DNS propagation" take hours? Because millions of hands still have the old number written on them — and nobody
can erase a note early. Each cache keeps trusting its note until the TTL runs out. Propagation isn't an update
being pushed around the world. It's everyone's old ink slowly fading. That's why pros lower the TTL to sixty
seconds BEFORE a migration — short notes, fast fades.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# You can switch phonebooks

<div class="api-flow mt-10">
  <div class="api-actor"><div class="e">📒</div><div class="l">your ISP's book · the default</div></div>
  <div v-click class="api-actor"><div class="e">📘</div><div class="l"><b>8.8.8.8</b> · Google's book</div></div>
  <div v-click class="api-actor"><div class="e">📙</div><div class="l"><b>1.1.1.1</b> · Cloudflare's book</div></div>
</div>

<div v-click class="mt-10 text-center cc-muted text-sm">
some books are <span class="cc-coral">faster</span> · some <span class="cc-coral">more private</span> · some even <span class="cc-coral">skip the spam pages</span>
</div>

<!--
Narration: Here's something most people never realize: the phonebook you use is a choice. By default you get
your internet provider's book. But there are public ones — Google's at eight-eight-eight-eight, Cloudflare's
at one-one-one-one. Some are faster. Some promise more privacy. Some even refuse to list scam and ad domains —
that's how DNS-level ad blocking works. Changing one setting swaps the book for your whole network.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The whole trick, start to finish

<div class="api-flow mt-10">
  <div class="api-actor"><div class="e">📱</div><div class="l">asks a name</div></div>
  <div class="api-arrow"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">📒</div><div class="l">looks it up</div></div>
  <div class="api-arrow"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">🗂️</div><div class="l">has the number</div></div>
  <div class="api-arrow back"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">🤝</div><div class="l">call connects</div></div>
</div>

<div v-click class="mt-10 text-center">
  <span class="cc-coral cc-glow text-xl">⚡ all of this: ~30 milliseconds</span>
</div>

<div v-click class="mt-3 text-center cc-muted text-sm">
…and <span class="cc-coral">only then</span> does the restaurant conversation from last video even begin
</div>

<!--
Narration: The whole trick. You ask for a name. The book looks it up — cached, or by asking around. The number
comes back. The call connects. Around thirty milliseconds — before every site, every app, every API call. And
if you saw the restaurant video: before your app could even call the waiter, it needed the restaurant's number.
That was DNS. DNS first — then the waiter. Every single time.
-->

---
class: cc-deck mcp-deck api-deck
transition: slide-left
---

<div class="text-xs cc-muted tracking-widest mb-2">WHEN IT BREAKS · BLAME THE RIGHT PAGE</div>

# When the phonebook fails

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">dns — symptom checker</span></div>
  <div class="cc-body text-sm">
    <div v-click class="cc-tool">⏺ only <b>you</b> can't reach it → your note went stale — flush it: <span class="cc-coral">ipconfig /flushdns</span></div>
    <div v-click class="cc-tool">⏺ <b>nothing</b> loads, wifi fine → your book stopped answering — switch to <span class="cc-coral">1.1.1.1</span></div>
    <div v-click class="cc-tool">⏺ "domain not found" for <b>everyone</b> → the name fell out of the book 🪦 — it expired</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 Half of "the internet is down" is really <b>the phonebook</b>. Match the symptom to the page — stale note, dead book, or vanished name — and you'll fix in minutes what others reboot routers over.
</div>

<!--
Narration: Before the cheat sheet — let's make this useful. When a site won't load, it's very often the phonebook,
and the symptom tells you which page to blame. Only YOU can't reach it? Your note went stale — flush your DNS
cache, one command. NOTHING loads but wifi says connected? Your book stopped answering — switch to a public one
like one-one-one-one. And "domain not found" for everyone? The name fell out of the book — somebody forgot to
renew it. Half of "the internet is down" is one of these three.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: fade
---

# The cheat sheet

<div class="cc-term max-w-3xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">dns — phonebook decoder ring</span></div>
  <div class="cc-body text-sm">
    <div class="grid grid-cols-2 gap-x-10 gap-y-1">
      <div>📒 <span class="cc-coral">contacts app</span> <span class="cc-muted">= resolver</span></div>
      <div>💾 <span class="cc-coral">saved contacts</span> <span class="cc-muted">= cache</span></div>
      <div>🔍 <span class="cc-coral">asking around</span> <span class="cc-muted">= recursive lookup</span></div>
      <div>🏛️ <span class="cc-coral">friend with area codes</span> <span class="cc-muted">= root server</span></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-10 gap-y-1 mt-1">
      <div>🏢 <span class="cc-coral">.com directory</span> <span class="cc-muted">= TLD server</span></div>
      <div>🗂️ <span class="cc-coral">the publisher</span> <span class="cc-muted">= authoritative NS</span></div>
      <div>✍️ <span class="cc-coral">ink that fades</span> <span class="cc-muted">= TTL</span></div>
      <div>😬 <span class="cc-coral">old notes everywhere</span> <span class="cc-muted">= propagation</span></div>
    </div>
    <div v-click class="grid grid-cols-2 gap-x-10 gap-y-1 mt-1">
      <div>📘 <span class="cc-coral">8.8.8.8 · 1.1.1.1</span> <span class="cc-muted">= public resolvers</span></div>
      <div>🤝 <span class="cc-coral">then the waiter</span> <span class="cc-muted">= API call begins</span></div>
    </div>
  </div>
</div>

<!--
Narration: Decoder ring time — screenshot it as it builds. The lookup: your contacts app is the resolver, saved
contacts are the cache, asking around is a recursive lookup, and the root is the friend with every area code.
(click) The chain and the clock: the dot-com directory is the TLD server, the publisher is the authoritative
nameserver, fading ink is the TTL, and old notes everywhere — that's propagation. (click) And the choices: the
public books, eight-eight-eight-eight and one-one-one-one — and once the number's found, the waiter takes over.
-->

---
class: cc-deck mcp-deck api-deck
transition: slide-left
---

<div class="cc-progress">BONUS <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">BONUS · READ THE PHONEBOOK YOURSELF</div>

# Look up a number in 10 seconds

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">~ — zsh</span></div>
  <div class="cc-body text-sm">
    <div class="cc-user">nslookup google.com</div>
    <div v-click class="cc-tree">Server: 1.1.1.1 <span class="cc-muted">← the phonebook that answered</span></div>
    <div v-click class="cc-tree">Address: 142.250.181.46 <span class="cc-muted">← the number itself</span></div>
    <div v-click class="cc-asst mt-3">you just read the phonebook yourself — no browser needed</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 <b class="cc-coral">nslookup any-site.com</b> shows which resolver answered and what number it returned. Try it on your own domain — that number is where your site actually lives. <span class="cc-coral">Next video: how that connection stays secret — the sealed envelope.</span> 🔒
</div>

<!--
Narration (BONUS — ~50s): One more for the people who stayed — let's read the phonebook by hand. Open any
terminal and type: nslookup google dot com. Two things come back. The server — that's WHICH phonebook answered
you. And the address — the actual number. Try it on your own domain: that number is where your site really
lives. And here's the cliffhanger: now that your app has the number and the call connects… how does nobody
listen in on the line? That's the next video — the sealed envelope.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-up
---

<div class="text-center">
  <div class="api-flow">
    <div class="api-actor"><div class="e">📒</div><div class="l">the book</div></div>
    <div class="api-arrow"><span class="dot"></span></div>
    <div class="api-actor"><div class="e">🤵</div><div class="l">the waiter</div></div>
    <div class="api-arrow"><span class="dot"></span></div>
    <div class="api-actor"><div class="e">✉️</div><div class="l">next: the envelope</div></div>
  </div>
  <div class="cc-coral cc-glow text-xl mt-8">✻ Every name you type, someone looks up.</div>
  <div class="cc-muted text-sm mt-3">Thanks for watching 🙌</div>
  <div class="cc-input mt-6 max-w-md mx-auto text-left">which "how does it work" should I explain next?<span class="cc-cursor"></span></div>
</div>

<!--
Narration: And that's DNS — one phonebook, every name on the internet. See that question on screen? Drop a
comment with the next "how does it actually work" I should explain — I read every one. Like, subscribe — and
the sealed envelope video is coming next.
-->
