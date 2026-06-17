---
theme: default
title: How APIs Actually Work — The Restaurant That Explains Everything
info: |
  ## How APIs Actually Work — The Restaurant That Explains Everything
  A visual-first explainer: requests, responses, methods, status codes, keys and
  webhooks — all through one restaurant analogy. Minimal text, maximum objects.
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
  <div class="api-actor"><div class="e">📱</div><div class="l">your app</div></div>
  <div v-click class="api-arrow"><span class="dot"></span></div>
  <div v-click class="api-actor"><div class="e">❓</div><div class="l">???</div></div>
  <div v-click class="api-arrow"><span class="dot"></span></div>
  <div v-click class="api-actor"><div class="e">🖥️</div><div class="l">a server, somewhere</div></div>
</div>

<div v-click class="mt-10 text-center cc-kinetic">
  <div class="text-3xl font-600">How <span class="cc-coral cc-glow">APIs</span> actually work</div>
  <div class="cc-muted text-sm mt-2">explained with a restaurant 🍽️ — no jargon, one analogy</div>
</div>

<!--
Narration (HOOK — ~40s): Every time you check the weather, order food, or scroll a feed — your phone talks to
a server somewhere on earth. But between them sits a mystery box. That box is an API. In the next few minutes
you'll understand exactly what happens inside it — using nothing but a restaurant. No jargon, I promise.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The cast 🍽️

<div class="api-flow mt-10">
  <div class="api-actor"><div class="e">🙋</div><div class="l"><b>you</b> · the app</div></div>
  <div v-click class="api-actor"><div class="e">🤵</div><div class="l"><b>waiter</b> · the API</div></div>
  <div v-click class="api-actor"><div class="e">👨‍🍳</div><div class="l"><b>kitchen</b> · the server</div></div>
</div>

<div v-click class="mt-10 text-center cc-muted text-sm">
you never walk into the kitchen — <span class="cc-coral">the waiter is the only way in</span>
</div>

<!--
Narration: Three characters. You at the table — that's the app. The kitchen in the back — that's the server,
where the real work happens. And between you: the waiter. That's the API. Here's the rule the whole internet
runs on: you never, ever walk into the kitchen. Everything goes through the waiter.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The menu = the docs

<div class="mt-8 flex justify-center">
  <div class="api-ticket" style="transform: rotate(1deg); min-width: 300px">
    <div class="h">☰ MENU</div>
    <div><span class="api-method get" style="padding:.1rem .5rem"><span class="tag">GET</span></span> /weather <span class="cc-muted">· today's sky</span></div>
    <div class="mt-1"><span class="api-method get" style="padding:.1rem .5rem"><span class="tag">GET</span></span> /forecast <span class="cc-muted">· next 7 days</span></div>
    <div class="mt-1"><span class="api-method post" style="padding:.1rem .5rem"><span class="tag">POST</span></span> /alerts <span class="cc-muted">· subscribe me</span></div>
  </div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
the menu tells you <span class="cc-coral">what you can ask for</span> — and nothing else exists
</div>

<!--
Narration: Every restaurant hands you a menu. For an API, the menu is the documentation — a list of exactly what
you're allowed to ask for. Each line is called an endpoint. Today's weather. The week's forecast. Sign me up for
alerts. And here's the thing: if it's not on the menu, you can't order it. The menu is the entire deal.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The order = the request

<div class="api-flow mt-8">
  <div class="api-ticket">
    <div class="h">🧾 ORDER №42</div>
    <div><span class="k">GET</span> /weather</div>
    <div>city: <span class="k">Lahore</span></div>
  </div>
  <div v-click class="api-arrow"><span class="dot"></span></div>
  <div v-click class="api-actor"><div class="e">🤵</div><div class="l">carries it to the kitchen</div></div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
a request is just <span class="cc-coral">a structured order ticket</span> — what you want, written precisely
</div>

<!--
Narration: When you order, you don't wander to the kitchen and describe your hunger. You give the waiter a precise
ticket: GET me the weather, for Lahore. That ticket is the request. The action, the endpoint, and the details —
written so exactly that the kitchen never has to guess what you meant.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The kitchen stays closed

<div class="api-flow mt-8">
  <div class="api-door"><div class="knob"></div>KITCHEN<br/>STAFF ONLY</div>
  <div class="api-actor"><div class="e">🍳</div><div class="l">…sounds of cooking…</div></div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
you don't know the recipe, the chef, or the stove — <span class="cc-coral">and you don't need to</span>
</div>

<div v-click class="mt-3 text-center cc-muted text-sm">
the kitchen can be rebuilt overnight — <span class="cc-coral">as long as the menu stays the same</span>, you never notice
</div>

<!--
Narration: While your order cooks, notice what you can't see: the recipe, the chef, the stove. The kitchen door
stays closed — and that's the genius of the whole design. You don't need to know how it works inside. They could
replace the entire kitchen overnight — new chef, new equipment, new everything — and as long as the menu stays
the same, you'd never even notice. That's why companies can rebuild their servers without breaking your apps.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The dish = the response

<div class="api-flow mt-8">
  <div class="api-actor"><div class="e">🤵</div><div class="l">returns</div></div>
  <div class="api-arrow"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">🍝</div><div class="l">your dish</div></div>
  <div v-click class="api-ticket" style="transform: rotate(2deg)">
    <div class="h">🧾 RECEIPT</div>
    <div>{ "temp": <span class="k">31</span>,</div>
    <div>&nbsp;&nbsp;"sky": <span class="k">"clear"</span> }</div>
  </div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
the response: <span class="cc-coral">what you asked for</span> + a receipt your app can read — that receipt format is <span class="cc-coral">JSON</span>
</div>

<!--
Narration: Minutes later the waiter is back — with your dish. That's the response: exactly what you ordered.
And it comes with a receipt, written in a format every app on earth can read: JSON. Just labeled values —
temperature, thirty-one; sky, clear. Your weather app takes that receipt and paints the sunny icon. That's it.
That's the whole transaction the internet does billions of times a second.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Four ways to talk to the waiter

<div class="flex flex-col items-center gap-3 mt-8">
  <div v-click class="api-method get"><span class="tag">GET</span> 🍽️ "what do you have?" <span class="hint">— just looking, changes nothing</span></div>
  <div v-click class="api-method post"><span class="tag">POST</span> 🆕 "I'd like to order" <span class="hint">— creates something new</span></div>
  <div v-click class="api-method put"><span class="tag">PUT</span> ✏️ "actually, make it spicy" <span class="hint">— changes what exists</span></div>
  <div v-click class="api-method delete"><span class="tag">DELETE</span> ❌ "cancel my order" <span class="hint">— removes it</span></div>
</div>

<!--
Narration: There are really only four things you ever say to a waiter — and four things apps say to APIs. GET:
what do you have? Just looking; nothing changes. POST: I'd like to order — that creates something new. PUT:
actually, make it spicy — that changes something that already exists. And DELETE: cancel my order. Read, create,
update, remove. Every app you've ever used is just these four sentences in a trench coat.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# What the waiter says back

<div class="flex flex-col items-center gap-2.5 mt-6">
  <div v-click class="api-badge ok"><span class="code">200</span> ✅ <span class="say">"here's your dish"</span></div>
  <div v-click class="api-badge warn"><span class="code">404</span> 🤷 <span class="say">"that's not on the menu"</span></div>
  <div v-click class="api-badge warn"><span class="code">401</span> 💂 <span class="say">"members only, sir"</span></div>
  <div v-click class="api-badge warn"><span class="code">429</span> ✋ <span class="say">"slow down — you're ordering too fast"</span></div>
  <div v-click class="api-badge err"><span class="code">500</span> 🔥 <span class="say">"…the kitchen is on fire"</span></div>
</div>

<!--
Narration: The waiter always answers with a number — a status code. Two hundred: here's your dish, everything's
fine. Four-oh-four: that's not on the menu — you asked for something that doesn't exist. Four-oh-one: members
only — you're not allowed in. Four-twenty-nine: slow down, you're ordering too fast. And five hundred… the
kitchen is on fire. Not your fault — something broke on their side. Memorize these five and you can read
almost any error an app ever shows you.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The membership card = the API key

<div class="api-flow mt-8">
  <div class="api-ticket" style="min-width: 250px">
    <div class="h">⭐ MEMBER CARD</div>
    <div>key: <span class="k">sk_live_9x…</span></div>
    <div class="cc-muted" style="color:#8a8274">shown with every order</div>
  </div>
  <div v-click class="api-actor"><div class="e">💂</div><div class="l">checked at the door, every time</div></div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
the key says <span class="cc-coral">who you are</span> — share it, and someone eats on <span class="cc-coral">your bill</span>
</div>

<!--
Narration: Most good restaurants aren't open to strangers. You show a membership card — your API key — and you
show it with every single order. The doorman checks it every time: who are you, what are you allowed to order,
and whose bill does this go on. Which is exactly why you never share your key — anyone holding it eats on your
bill, orders in your name, and you get the consequences.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# Don't keep asking — leave your number

<div class="api-flow mt-6 items-end">
  <div class="api-actor wide">
    <div class="flex flex-col gap-1.5 mb-3">
      <span class="api-bubble">is it ready?</span>
      <span class="api-bubble">is it ready??</span>
      <span class="api-bubble">is it ready???</span>
    </div>
    <div class="e">🙋</div><div class="l">polling · asking on repeat</div>
  </div>
  <div v-click class="api-actor wide ml-8">
    <div class="mb-3"><span class="api-bubble">🔔 "dessert's ready — coming to your table"</span></div>
    <div class="e">🤵</div><div class="l"><b>webhook</b> · they call you</div>
  </div>
</div>

<div v-click class="mt-8 text-center cc-muted text-sm">
a webhook flips the direction: <span class="cc-coral">the API calls your app</span> when something happens
</div>

<!--
Narration: One last trick. Imagine asking the waiter every thirty seconds: is it ready? Is it ready? That's
called polling — and it's as annoying for servers as it is for waiters. The elegant move: leave your table
number. When the dessert's ready, the waiter comes to you. That's a webhook — the API calls your app the moment
something happens. It's how you get the payment notification before the receipt email even lands.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-left
---

# The whole trick, start to finish

<div class="api-flow mt-10">
  <div class="api-actor"><div class="e">📱</div><div class="l">asks</div></div>
  <div class="api-arrow"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">🤵</div><div class="l">carries</div></div>
  <div class="api-arrow"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">👨‍🍳</div><div class="l">cooks</div></div>
  <div class="api-arrow back"><span class="dot"></span></div>
  <div class="api-actor"><div class="e">🍝</div><div class="l">answers</div></div>
</div>

<div v-click class="mt-10 text-center">
  <span class="cc-coral cc-glow text-xl">⚡ all of this: ~200 milliseconds</span>
</div>

<div v-click class="mt-3 text-center cc-muted text-sm">
your phone ran this loop <span class="cc-coral">thousands of times</span> today — you just never saw the waiter
</div>

<!--
Narration: So here's the whole magic trick. Your app asks. The API carries the order. The server cooks. The
answer comes back. Round trip: about two hundred milliseconds — faster than a blink. Your phone ran this exact
loop thousands of times today. Checking the weather, loading this video, syncing your messages. You just never
saw the waiter.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: fade
---

# The cheat sheet

<div class="cc-term max-w-3xl mx-auto text-left mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">api — restaurant decoder ring</span></div>
  <div class="cc-body grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
    <div>🤵 <span class="cc-coral">waiter</span> <span class="cc-muted">= the API</span></div>
    <div>🧾 <span class="cc-coral">order ticket</span> <span class="cc-muted">= request</span></div>
    <div>👨‍🍳 <span class="cc-coral">kitchen</span> <span class="cc-muted">= the server</span></div>
    <div>🍝 <span class="cc-coral">dish + receipt</span> <span class="cc-muted">= response (JSON)</span></div>
    <div>☰ <span class="cc-coral">menu</span> <span class="cc-muted">= docs &amp; endpoints</span></div>
    <div>💬 <span class="cc-coral">200 · 404 · 500</span> <span class="cc-muted">= waiter's replies</span></div>
    <div>⭐ <span class="cc-coral">member card</span> <span class="cc-muted">= API key</span></div>
    <div>✋ <span class="cc-coral">"slow down"</span> <span class="cc-muted">= rate limit (429)</span></div>
    <div>🍽️ <span class="cc-coral">GET · POST · PUT · DELETE</span> <span class="cc-muted">= ask · create · change · remove</span></div>
    <div>🔔 <span class="cc-coral">leave your number</span> <span class="cc-muted">= webhook</span></div>
  </div>
</div>

<!--
Narration: The whole restaurant on one screen — pause and screenshot this. Waiter, API. Kitchen, server. Menu,
docs. Ticket in, dish and receipt out. The member card is your key, "slow down" is the rate limit, and leaving
your number is a webhook. Next time anyone says API, you'll see the waiter.
-->

---
class: cc-deck mcp-deck api-deck
transition: slide-left
---

<div class="cc-progress">BONUS <span class="cc-prog-track"><span class="cc-prog-fill" style="width:100%"></span></span></div>

<div class="text-xs cc-muted tracking-widest mb-2">BONUS · TRY ONE RIGHT NOW</div>

# Call an API in 10 seconds

<div class="cc-term mt-4">
  <div class="cc-bar"><span class="cc-dot r"></span><span class="cc-dot y"></span><span class="cc-dot g"></span><span class="cc-title">~ — zsh</span></div>
  <div class="cc-body text-sm">
    <div class="sh-cmd">curl wttr.in/Lahore?format=3</div>
    <div v-click class="sh-out mt-1">Lahore: ☀️ +31°C</div>
    <div v-click class="sh-note mt-3">✓ no app · no browser · you just talked to a server yourself</div>
  </div>
</div>

<div v-click class="mt-4 cc-box coral text-sm">
💡 You were the app just now: <b class="cc-coral">curl</b> sent the order ticket, the weather kitchen cooked, the receipt came back. Every app you own does exactly this — now you've done it by hand.
</div>

<!--
Narration (BONUS — ~45s): One more for the people who stayed — let's order without the app. Open any terminal
and type: curl, wttr dot in, slash your city. Enter. There's your weather — straight from the kitchen, no app
in between. You just played the role of the app yourself: curl carried your ticket, the server cooked, the
receipt came back. Congratulations — you've officially used an API by hand.
-->

---
class: cc-deck mcp-deck api-deck
layout: center
transition: slide-up
---

<div class="text-center">
  <div class="api-flow">
    <div class="api-actor"><div class="e">🙋</div><div class="l">you, now</div></div>
    <div class="api-arrow"><span class="dot"></span></div>
    <div class="api-actor"><div class="e">🤵</div><div class="l">any API</div></div>
  </div>
  <div class="cc-coral cc-glow text-xl mt-8">✻ The waiter was the internet all along.</div>
  <div class="cc-muted text-sm mt-3">Thanks for watching 🙌</div>
  <div class="cc-input mt-6 max-w-md mx-auto text-left">which API should we build from scratch next?<span class="cc-cursor"></span></div>
</div>

<!--
Narration: And that's APIs — one restaurant, the whole internet. See that question on screen? Drop a comment
with the API I should build from scratch in a future video — I read every one. Like, subscribe — and I'll see
you in the next video.
-->
