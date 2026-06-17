---
theme: default
title: How DNS Works — Explained With a Phonebook
info: |
  ## How DNS Works — Explained With a Phonebook
  Chalkboard episode of "Explained With a ___": resolvers, recursive lookups, TTL,
  propagation and troubleshooting — one phonebook analogy, hand-drawn slides.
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
duration: 8min
---

<div class="chalk-flow mt-2">
  <div class="chalk-actor"><div class="e">📱</div><div class="l">you type <b>google.com</b></div></div>
  <div v-click class="chalk-arrow"></div>
  <div v-click class="chalk-actor pink"><div class="e">❓</div><div class="l">???</div></div>
  <div v-click class="chalk-actor"><div class="e">🖥️</div><div class="l">only answers to <b>142.250.181.46</b></div></div>
</div>

<div v-click class="mt-10 text-center chalk-pop">
  <h1 class="text-4xl">How <span class="chalk-pink">DNS</span> actually works</h1>
  <div class="chalk-dim mt-1">explained with a <span class="chalk-u">phonebook</span> 📒 — no jargon, one analogy</div>
</div>

<!--
Narration (HOOK — ~40s, standalone — no dependency on previous videos): You type google dot com. A name —
easy for you. But no server on earth has a name; they only have numbers. Every name you type has to become
a number first, billions of times a day, in milliseconds. The thing that does it is DNS — and it works
exactly like a phonebook.
-->

---
class: chalk-deck
layout: center
---

# The cast 📒

<div class="chalk-flow mt-10 gap-8">
  <div class="chalk-actor"><div class="e">📱</div><div class="l"><b>you</b> · the browser</div></div>
  <div v-click class="chalk-actor pink"><div class="e">📒</div><div class="l"><b>your contacts app</b> · the resolver</div></div>
  <div v-click class="chalk-actor"><div class="e">🏢</div><div class="l"><b>phonebook publishers</b> · nameservers</div></div>
</div>

<div v-click class="mt-10 text-center chalk-dim">
you never memorize numbers — <span class="chalk-o">you ask the book</span> · every single time
</div>

<!--
Narration: Three characters. You — the browser, who only knows names. Your contacts app — that's the resolver,
and it has two jobs: it keeps the numbers you've already found, and when it doesn't have one, it goes asking.
And the phonebook publishers — the nameservers, where numbers officially live. They're a whole supply chain,
and you'll meet them in a minute. The rule: you never memorize numbers. You ask the book. Every single time.
-->

---
class: chalk-deck
layout: center
---

# Saved contacts = the cache

<div class="chalk-box mx-auto mt-6" style="max-width: 330px">
  <div class="chalk-green">📒 CONTACTS</div>
  <div class="mt-1">🌐 Google → <b>142.250.181.46</b></div>
  <div>🐙 GitHub → <b>140.82.121.4</b></div>
  <div class="chalk-dim text-sm mt-1">already saved ✓</div>
</div>

<div v-click class="mt-6 text-center"><span class="chalk-green text-xl">⚡ instant — no lookup needed</span></div>

<div v-click class="mt-3 text-center chalk-dim">
the cache: <span class="chalk-pink">numbers you already know</span> — most lookups never leave your device
</div>

<!--
Narration: When you call your mom, you don't look her up — she's saved. Same here. Sites you visit often are
already in the contacts. That's the cache — and your browser has one, your laptop has one, your resolver has one.
A cached answer is instant. No lookup at all. And that's most of your lookups. The interesting part is what
happens when the name is NOT in the book.
-->

---
class: chalk-deck
layout: center
---

# Unknown name? Ask around

<div class="text-center mt-2">
  <span class="chalk-chip text-lg">"anyone know <b>newsite.com</b>?"</span>
</div>

<div class="chalk-flow mt-7">
  <div v-click class="chalk-actor pink"><div class="e">📒</div><div class="l">resolver · "not in my book — I'll ask"</div></div>
  <div v-click class="chalk-actor"><div class="e">🏛️</div><div class="l">root · "try the <b>.com</b> people"</div></div>
  <div v-click class="chalk-actor pink"><div class="e">🏢</div><div class="l">.com · "try their publisher"</div></div>
  <div v-click class="chalk-actor"><div class="e">🗂️</div><div class="l">publisher · "<b>76.21.9.4</b> — got it"</div></div>
</div>

<div v-click class="mt-8 text-center chalk-dim">
<span class="chalk-u green">recursive lookup</span> — friends asking friends, each one closer to the answer
</div>

<!--
Narration: You ask for a site nobody's heard of. Your resolver checks its book — nothing. So it does its second
job: it asks around. This is that supply chain I promised. First, the root — the friend who knows everybody's
area code: "dot com? Talk to the dot-com people." The dot-com directory points to the site's own publisher. And
the publisher — the authoritative nameserver — has the actual number. Three hops, friends asking friends, each
one closer. That's a recursive lookup — and it's how every name on the internet gets found.
-->

---
class: chalk-deck
layout: center
---

# Write it on your hand = TTL

<div class="chalk-box pink mx-auto mt-6" style="max-width: 340px">
  <div class="chalk-pink">✍️ ON YOUR HAND</div>
  <div class="mt-1">newsite.com → <b>76.21.9.4</b></div>
  <div>valid for: <b>24 hours</b></div>
</div>

<div v-click class="mt-6 text-center chalk-dim">tomorrow the chalk smudges 🫧 — you ask again</div>

<div v-click class="mt-3 text-center chalk-dim">
<span class="chalk-o green">TTL — time to live</span> : how long everyone is allowed to trust the note
</div>

<!--
Narration: After all that asking, you don't want to repeat it — so you write the number on your hand. But this
ink is special. It fades. Every DNS answer comes with an expiry — twenty-four hours, an hour, sometimes sixty
seconds. When it fades, you ask again. That expiry is the TTL — time to live. How long everyone is allowed to
trust the note. Why fade at all? Because numbers change. Which brings us to the classic DNS headache.
-->

---
class: chalk-deck
layout: center
---

# Changing your number = propagation

<div class="chalk-flow mt-8 gap-8">
  <div class="chalk-actor"><div class="e">🏠</div><div class="l">site moves → <b>new number</b></div></div>
  <div v-click class="chalk-actor pink"><div class="e">😬</div><div class="l">old notes still on <b>everyone's hands</b></div></div>
</div>

<div v-click class="mt-8 text-center chalk-dim">
until each note fades (its TTL), some friends keep calling <span class="chalk-pink">the old number</span>
</div>

<div v-click class="chalk-box pink mt-6 max-w-xl mx-auto text-center">
propagation isn't pushing an update — it's <span class="chalk-pink">waiting for old notes to fade</span>
</div>

<!--
Narration: A site moves to a new server — new number. The publisher updates the book immediately. So why does
DNS propagation take hours? Because millions of hands still have the OLD number written on them — and nobody
can erase a note early. Each cache trusts its note until the TTL runs out — so for a while, some visitors keep
calling the old number. Propagation isn't an update being pushed around the world. It's everyone's old ink
slowly fading. That's why pros lower the TTL to sixty seconds before a migration — short notes, fast fades.
-->

---
class: chalk-deck
layout: center
---

# You can switch phonebooks

<div class="chalk-flow mt-10 gap-8">
  <div class="chalk-actor"><div class="e">📒</div><div class="l">your ISP's book · <b>the default</b></div></div>
  <div v-click class="chalk-actor pink"><div class="e">📘</div><div class="l"><b>8.8.8.8</b> · Google's book</div></div>
  <div v-click class="chalk-actor"><div class="e">📙</div><div class="l"><b>1.1.1.1</b> · Cloudflare's book</div></div>
</div>

<div v-click class="mt-10 text-center chalk-dim">
some books are <span class="chalk-green">faster</span> · some <span class="chalk-pink">more private</span> · some even <span class="chalk-u">skip the spam pages</span>
</div>

<!--
Narration: Here's something most people never realize: the phonebook you use is a choice. By default, you get
your internet provider's book. But there are public ones. Google's, at eight-dot-eight-dot-eight-dot-eight…
and Cloudflare's, at one-dot-one-dot-one-dot-one. Some are faster. Some promise more privacy. Some even refuse
to list scam and ad domains — that's how DNS-level ad blocking works. One setting swaps the book for your whole
network.
-->

---
class: chalk-deck
layout: center
---

# The whole trick, start to finish

<div class="chalk-flow mt-10">
  <div class="chalk-actor"><div class="e">📱</div><div class="l">asks a name</div></div>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor pink"><div class="e">📒</div><div class="l">looks it up</div></div>
  <div class="chalk-arrow"></div>
  <div class="chalk-actor"><div class="e">🗂️</div><div class="l">has the number</div></div>
  <div class="chalk-arrow green"></div>
  <div class="chalk-actor pink"><div class="e">🤝</div><div class="l">call connects</div></div>
</div>

<div v-click class="mt-10 text-center">
  <span class="chalk-green text-xl">⚡ all of this: ~30 milliseconds</span>
</div>

<div v-click class="mt-3 text-center chalk-dim">
…and <span class="chalk-pink">only then</span> does the restaurant conversation even begin 🤵
</div>

<!--
Narration: The whole trick. You ask for a name. The book looks it up — from cache, or by asking around. The
number comes back. The call connects. Around thirty milliseconds — before every site, every app, every API call.
And if you saw the restaurant video: before your app could even call the waiter, it needed the restaurant's
number. That was DNS. DNS first — then the waiter. Every single time.
-->

---
class: chalk-deck
layout: center
---

# When the phonebook fails

<div class="text-center chalk-dim mt-1">a site won't load? match the symptom to the page 🔍</div>

<div class="mt-7 max-w-xl mx-auto">
  <div v-click class="chalk-item text-lg">only <b>you</b> can't reach it → your note went stale — flush it: <span class="chalk-green" style="font-family:'Fira Code',monospace; font-size:.8em">ipconfig /flushdns</span></div>
  <div v-click class="chalk-item green text-lg mt-3"><b>nothing</b> loads, wifi fine → your book stopped answering — switch to <span class="chalk-pink">1.1.1.1</span></div>
  <div v-click class="chalk-item text-lg mt-3">"domain not found" for <b>everyone</b> → the name fell out of the book 🪦 — it expired</div>
</div>

<div v-click class="chalk-box mt-7 max-w-xl mx-auto text-center">
half of "the internet is down" is really <span class="chalk-pink">the phonebook</span> — fix in minutes what others reboot routers over
</div>

<!--
Narration: Before the cheat sheet — let's make this useful. When a site won't load, it's very often the phonebook,
and the symptom tells you which page to blame. Only YOU can't reach it? Your note went stale — flush your DNS
cache, one command. NOTHING loads but wifi says connected? Your book stopped answering — switch to a public one
like one-one-one-one. And "domain not found" for everyone? The name fell out of the book — somebody forgot to
renew it. Half of "the internet is down" is one of these three.
-->

---
class: chalk-deck
layout: center
---

# The decoder ring

<div class="chalk-box mt-4 max-w-2xl mx-auto">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2">
    <div>📒 <span class="chalk-green">contacts app</span> <span class="chalk-dim">= resolver</span></div>
    <div>💾 <span class="chalk-pink">saved contacts</span> <span class="chalk-dim">= cache</span></div>
    <div>🔍 <span class="chalk-green">asking around</span> <span class="chalk-dim">= recursive lookup</span></div>
    <div>🏛️ <span class="chalk-pink">friend with area codes</span> <span class="chalk-dim">= root server</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
    <div>🏢 <span class="chalk-green">.com directory</span> <span class="chalk-dim">= TLD server</span></div>
    <div>🗂️ <span class="chalk-pink">the publisher</span> <span class="chalk-dim">= authoritative NS</span></div>
    <div>✍️ <span class="chalk-green">ink that fades</span> <span class="chalk-dim">= TTL</span></div>
    <div>😬 <span class="chalk-pink">old notes everywhere</span> <span class="chalk-dim">= propagation</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2">
      <div>📘 <span class="chalk-green">8.8.8.8 · 1.1.1.1</span> <span class="chalk-dim">= public resolvers</span></div>
      <div>🤝 <span class="chalk-pink">then the waiter</span> <span class="chalk-dim">= API call begins</span></div>
    </div>
    <div class="text-center chalk-dim mt-3 text-sm">📸 pause &amp; screenshot — <span class="chalk-u green">the whole video on one board</span></div>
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
class: chalk-deck
layout: center
---

# Look up a number in 10 seconds

<div class="chalk-box mx-auto mt-5 text-left" style="max-width: 480px; font-family:'Fira Code',monospace; font-size:.85rem">
  <div class="chalk-green">$ nslookup google.com</div>
  <div v-click class="chalk-dim mt-1">Server:&nbsp;&nbsp;1.1.1.1 <span class="chalk-pink">← the phonebook that answered</span></div>
  <div v-click class="chalk-dim">Address: 142.250.181.46 <span class="chalk-pink">← the number itself</span></div>
</div>

<div v-click class="mt-6 text-center"><span class="chalk-green text-lg">✓ you just read the phonebook yourself — no browser needed</span></div>

<div v-click class="chalk-box pink mt-6 max-w-xl mx-auto text-center">
try it on <b>your own domain</b> — that number is where your site really lives ·
<span class="chalk-pink">next: how nobody listens in on the call — the sealed envelope ✉️</span>
</div>

<!--
Narration (BONUS — ~50s): One more for the people who stayed — let's read the phonebook by hand. Open any
terminal and type: nslookup google dot com. Two things come back. The server — that's WHICH phonebook answered
you… and the address — the actual number. You just read the internet's phonebook yourself — no browser needed.
Try it on your own domain: that number is where your site really lives. And here's the cliffhanger. Now that
your app has the number and the call connects… how does nobody listen in on the line? That's the next video —
the sealed envelope.
-->

---
class: chalk-deck
layout: center
---

<div class="text-center">
  <div class="chalk-flow">
    <div class="chalk-actor"><div class="e">📒</div><div class="l">the book</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor pink"><div class="e">🤵</div><div class="l">the waiter</div></div>
    <div class="chalk-arrow"></div>
    <div class="chalk-actor"><div class="e">✉️</div><div class="l">next: the envelope</div></div>
  </div>
  <h1 class="mt-8">Every name you type, someone looks up. ✏️</h1>
  <div class="chalk-dim mt-2">Thanks for watching 🙌</div>
  <div class="chalk-box pink mx-auto mt-6 text-center" style="max-width: 460px">
    which "how does it work" should I explain next? <span class="chalk-pink">▊</span>
  </div>
</div>

<!--
Narration: And that's DNS — one phonebook, every name on the internet. See that question on the board? Drop a
comment with the next how-does-it-actually-work I should explain — I read every one. Like, subscribe — and the
sealed envelope video is coming next.
-->
