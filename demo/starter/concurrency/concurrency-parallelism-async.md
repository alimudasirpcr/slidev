---
theme: default
title: "Concurrency, Parallelism & Async — Three Ideas That Sound the Same"
info: |
  ## Concurrency, Parallelism & Async
  A paper-theme explainer based on Alina Kovtun's article (code.likeagirl.io), expanded
  with threads-vs-processes, the event loop internals, Python/Node/Go runtimes, and a
  real-world layering example. Chef analogy, Rob Pike, Amdahl's Law, Ruby GVL/Ractors.
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 16min
---

<div class="paper-pill">Concurrency · Parallelism · Async</div>

<div class="mt-6">
<h1 class="text-4xl">Three ideas that <span class="paper-orange">sound the same</span> — but aren't</h1>
<div class="paper-dim mt-2 text-lg">how modern software handles more than one thing — with zero hand-waving</div>
</div>

<div class="paper-pipe mt-8 gap-4">
<span class="paper-chip">concurrency</span>
<span v-click class="paper-chip">parallelism</span>
<span v-click class="paper-chip">async</span>
</div>

<div v-click class="paper-dim mt-7">most developers use these interchangeably — and that's where the bugs come from</div>

<!--
Every developer has heard these three words, and most use them in the same sentence — often interchangeably. But concurrency, parallelism, and asynchronous programming are three distinct ideas, and confusing them leads to real bugs, bad architecture decisions, and interviews gone wrong. In this deck we take each one apart, rebuild it from scratch, and show exactly when and why you'd reach for one over another.
-->

---
class: paper-deck
layout: center
---

# Why the confusion exists <ph-question class="pi paper-orange" />

<div class="paper-card mt-6" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="text-lg">All three answer the <b>same surface question</b>:<br>"How do I make my program handle <b>more than one thing</b>?"</div>
</div>

<div v-click class="mt-7 text-lg">…but the <b>answers</b> they give are <b>fundamentally different</b>.</div>

<div v-click class="paper-dim mt-6">so we need one mental model that keeps them straight — let's use a kitchen</div>

<!--
The root of the confusion: all three deal with the same surface-level question — how do I make my program handle more than one thing? But the answers they give are fundamentally different. To keep them straight, we'll use one running mental model: a kitchen.
-->

---
class: paper-deck
layout: center
---

# One kitchen, three strategies <ph-cooking-pot class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-5">
<div class="paper-actor hot"><div class="e"><ph-user /></div><div class="l"><b>concurrency</b><br>one chef juggles — boils pasta, chops veg while it heats</div></div>
<div v-click class="paper-actor"><div class="e"><ph-users-three /></div><div class="l"><b>parallelism</b><br>a second chef works the salad at the same time</div></div>
<div v-click class="paper-actor"><div class="e"><ph-timer /></div><div class="l"><b>async</b><br>set the oven timer, go serve another table</div></div>
</div>

<div v-click class="paper-dim mt-8">same kitchen — very different strategies. Hold this picture for the whole deck.</div>

<!--
Picture a chef making a three-course dinner alone. She starts boiling the pasta, then chops vegetables while the water heats — that's concurrency: one worker juggling tasks. If the restaurant hires a second chef who works the salad at the same time — that's parallelism. And when she puts a timer on the oven and goes to serve another table instead of standing there watching — that's the essence of async. Same kitchen, very different strategies. Keep this picture in mind the whole way through.
-->

---
class: paper-deck
layout: center
---

# Concurrency: juggling, not doing two things at once <ph-shuffle class="pi paper-orange" />

<div class="paper-card mt-5" style="max-width:860px;margin-left:auto;margin-right:auto">
<div class="text-lg">Multiple tasks are <b>in progress</b> at the same time — but <b>not necessarily executing</b> at the same time.</div>
</div>

<div class="paper-pipe mt-7 gap-2">
<div class="paper-stage active"><div class="t">TASK A</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">TASK B</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">TASK A</div></div>
<div class="paper-arrow hot"></div>
<div v-click class="paper-stage active"><div class="t">TASK B</div></div>
</div>

<div v-click class="paper-dim mt-7">on one core the CPU <b>switches so fast</b> it feels simultaneous — but only one instruction runs per clock cycle</div>

<!--
Concurrency means multiple tasks are in progress at the same time, but not necessarily executing at the same time. On a single CPU core, the processor switches between tasks so rapidly that it feels simultaneous — but only one instruction actually runs at any given clock cycle. The tasks take turns; from the outside it looks parallel, under the hood it's extremely fast turn-taking.
-->

---
class: paper-deck
layout: center
---

# Concurrency = time-slicing <ph-clock class="pi paper-orange" />

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:940px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold"><ph-arrows-clockwise class="pi" /> context switching</div>
<div class="mt-2">the OS gives each task a slice, <b>saves its state</b>, pauses it, and switches to the next</div>
</div>
<div v-click class="paper-box active">
<div class="font-bold"><ph-hourglass class="pi" /> best for I/O-bound work</div>
<div class="mt-2">files, DB queries, network — the CPU sits <b>idle while waiting</b>; concurrency fills that idle time</div>
</div>
</div>

<div v-click class="paper-dim mt-7">wall-clock time isn't reduced — but the system <b>feels responsive</b>: no task waits in line for the other to fully finish</div>

<!--
This is called time-slicing, or context switching: the operating system assigns small time slots to each task, saves its state, pauses it, and switches to the next. Concurrency is ideal for I/O-bound tasks — reading files, querying a database, waiting on the network — because the CPU sits idle during those waits, and concurrency lets you use that idle time productively. Total wall-clock time isn't reduced, but the system feels far more responsive, because neither task waits in line while the other finishes completely.
-->

---
class: paper-deck
layout: center
---

# Parallelism: truly doing things at once <ph-arrows-out class="pi paper-orange" />

<div class="paper-card mt-5" style="max-width:860px;margin-left:auto;margin-right:auto">
<div class="text-lg">Multiple tasks execute at the <b>exact same moment</b> — each on its <b>own CPU core</b>. No turn-taking.</div>
</div>

<div class="paper-pipe mt-7 gap-8">
<div class="paper-stage active" style="width:150px"><div class="i"><ph-cpu /></div><div class="t">CORE 1 · TASK A</div></div>
<div v-click class="paper-stage active" style="width:150px"><div class="i"><ph-cpu /></div><div class="t">CORE 2 · TASK B</div></div>
</div>

<div v-click class="mt-7 text-lg">the real speedup people imagine when they say <i>"I'll just make it multi-threaded"</i></div>

<div v-click class="paper-dim mt-5">condition: you need <b>more than one core</b>, and the tasks must be <b>independent</b></div>

<!--
Parallelism is when multiple tasks execute at the exact same moment, each on its own CPU core. There's no turn-taking — two cores mean two instructions per clock cycle. This is the actual speedup people imagine when they say "I'll just make it multi-threaded." But there's a crucial condition: you must have more than one physical core, and the tasks must not depend on each other — otherwise they still have to wait.
-->

---
class: paper-deck
layout: center
---

# Parallelism shines for CPU-bound work <ph-gauge class="pi paper-orange" />

<div class="paper-pipe mt-6 gap-3 flex-wrap">
<span class="paper-chip"><ph-image class="pi" /> image processing</span>
<span v-click class="paper-chip"><ph-film-strip class="pi" /> video encoding</span>
<span v-click class="paper-chip"><ph-grid-nine class="pi" /> matrix multiply</span>
<span v-click class="paper-chip"><ph-brain class="pi" /> ML inference</span>
</div>

<div v-click class="paper-card mt-7" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="text-lg">divide the problem into <b>independent chunks</b> → process them simultaneously → <b>near-linear speedup</b></div>
</div>

<!--
Parallelism shines for CPU-bound tasks: image processing, video encoding, matrix multiplication, machine-learning inference. These problems can be divided into independent chunks and processed simultaneously, giving you linear or near-linear speed gains as you add cores.
-->

---
class: paper-deck
layout: center
---

# The price of parallelism <ph-warning class="pi paper-orange" />

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:960px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold"><ph-warning-octagon class="pi" /> race conditions</div>
<div class="mt-2">two cores write the same memory at once → <b>undefined result</b></div>
</div>
<div v-click class="paper-box">
<div class="font-bold"><ph-lock class="pi" /> synchronization</div>
<div class="mt-2"><b>mutexes, semaphores, atomics</b> — and they add complexity</div>
</div>
</div>

<div v-click class="mt-6 text-lg"><b>lock contention</b>: the locks themselves can become the bottleneck</div>

<div v-click class="paper-dim mt-5">this is why parallel code is <b>harder to get right</b> — bugs are subtle and <b>non-deterministic</b></div>

<!--
Parallelism isn't free — it introduces shared-state problems. When two cores write to the same memory location simultaneously, the result is undefined: that's a race condition. Managing it requires synchronization primitives — mutexes, semaphores, atomic operations — which add complexity and can themselves become bottlenecks, a phenomenon called lock contention. This is why parallel code is harder to write correctly than concurrent code, and why so many multi-threaded bugs are subtle and non-deterministic.
-->

---
class: paper-deck
layout: center
---

# Async I/O: waiting without blocking <ph-timer class="pi paper-orange" />

<div class="paper-card mt-4" style="max-width:880px;margin-left:auto;margin-right:auto">
<div class="text-lg">A <b>programming model</b>, not a hardware property. The question it answers:<br><b>how can a single thread handle many tasks by never sitting idle?</b></div>
</div>

<div v-click class="mt-6 text-lg">The core idea is the <b>event loop</b>:</div>

<div v-click class="paper-pipe mt-4 gap-2">
<div class="paper-stage active"><div class="t">START I/O</div></div>
<div class="paper-arrow hot"></div>
<div class="paper-stage lav"><div class="t">REGISTER CALLBACK</div></div>
<div class="paper-arrow hot"></div>
<div class="paper-stage lav"><div class="t">RELEASE THREAD</div></div>
<div class="paper-arrow hot"></div>
<div class="paper-stage active"><div class="t">RESUME ON RESULT</div></div>
</div>

<!--
Asynchronous programming is a programming model, not a hardware property — and it answers a different question: how can a single thread handle many tasks efficiently by never sitting idle? The core idea is the event loop. Instead of blocking a thread while waiting for, say, a database query, an async system registers a callback or a continuation, releases the thread to do other work, and picks up where it left off when the response arrives.
-->

---
class: paper-deck
layout: center
---

# Async: the efficiency is <span class="paper-orange">max</span>, not <span class="paper-orange">sum</span>

<div class="grid grid-cols-2 gap-6 mt-4 items-start" style="max-width:1000px;margin-left:auto;margin-right:auto">
<div class="paper-card" style="text-align:left">
<div style="font-family:'JetBrains Mono',monospace;font-size:.8rem;line-height:1.55">
<div class="paper-dim"># Ruby fibers — cooperative async</div>
<div><span class="paper-orange">require</span> 'fiber'</div>
<div>fetch_user = Fiber.new <span class="paper-orange">do</span></div>
<div>&nbsp;&nbsp;sleep(1) <span class="paper-dim"># DB wait</span></div>
<div>&nbsp;&nbsp;Fiber.yield "User: Alice"</div>
<div><span class="paper-orange">end</span></div>
<div>user = fetch_user.resume</div>
</div>
</div>
<div class="paper-box active" v-click>
<div class="font-bold"><ph-equals class="pi" /> the key win</div>
<div class="mt-2">both queries start almost together on <b>one thread</b> → total wait ≈ <b>max(t_user, t_orders)</b>, not the <b>sum</b></div>
</div>
</div>

<div v-click class="paper-dim mt-5">in Rails, the <b>Async gem</b> / <b>Falcon</b> server use this fiber model — one process, many requests, no thread explosion</div>

<!--
Here's the payoff. Both queries are initiated almost simultaneously, even though there's only one thread. So the total wait time is roughly the max of the two, not their sum — that's the key efficiency gain. This Ruby example uses fibers to simulate it: each fiber runs cooperatively and yields during its wait, so neither blocks the other. In production Ruby on Rails, the Async gem or the Falcon web server use exactly this fiber-based model, letting a single process handle many simultaneous requests without spawning thousands of threads.
-->

---
class: paper-deck
layout: center
---

# Async syntax, by language <ph-code class="pi paper-orange" />

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
<div class="paper-chip"><b>async / await</b> · JS, Python, Rust</div>
<div v-click class="paper-chip"><b>fibers</b> · Ruby</div>
<div v-click class="paper-chip"><b>goroutines</b> · Go</div>
<div v-click class="paper-chip"><b>coroutines</b> · Kotlin, C++20</div>
</div>

<div v-click class="paper-card mt-7" style="max-width:860px;margin-left:auto;margin-right:auto">
<div class="text-lg">the runtime rewrites your linear-looking code into a <b>state machine</b> that <b>pauses &amp; resumes</b> at every <code>await</code> point</div>
</div>

<!--
Async uses special syntax in most languages: async/await in JavaScript, Python, and Rust; fibers in Ruby; goroutines in Go; coroutines in Kotlin and C++20. Whatever the syntax, the runtime does the same thing under the hood — it transforms your linear-looking code into a state machine that pauses and resumes at every await point. You write it like sequential code; the runtime runs it like an interruptible coroutine.
-->

---
class: paper-deck
layout: center
---

# Bonus depth: threads vs processes <ph-stack class="pi paper-orange" />

<div class="grid grid-cols-2 gap-6 mt-6" style="max-width:980px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold"><ph-git-branch class="pi" /> threads</div>
<div class="mt-2"><b>share</b> one memory space · cheap to create · fast to switch · but a race-condition risk</div>
</div>
<div v-click class="paper-box">
<div class="font-bold"><ph-cube class="pi" /> processes</div>
<div class="mt-2"><b>isolated</b> memory · safer · heavier · talk via IPC / message passing</div>
</div>
</div>

<div v-click class="paper-dim mt-7">the <b>actor model</b> (Erlang processes, Ruby Ractors) chooses isolation — <b>no shared state, no races</b></div>

<!--
A bit of extra depth the article touches on but is worth stating plainly: threads versus processes. Threads share one memory space, so they're cheap to create and fast to switch between — but that shared memory is exactly where race conditions live. Processes have isolated memory: safer, but heavier, and they communicate through inter-process communication or message passing. The actor model — Erlang's processes, Ruby's Ractors — deliberately chooses isolation: no shared state means no races.
-->

---
class: paper-deck
layout: center
---

# Bonus depth: inside the event loop <ph-arrows-clockwise class="pi paper-orange" />

<div class="paper-card mt-5" style="max-width:880px;margin-left:auto;margin-right:auto">
<div class="text-lg">One thread spins a loop: run a task to its next <code>await</code> → park it → run the next ready task → when I/O completes, <b>queue it back</b>.</div>
</div>

<div v-click class="paper-box active mt-7" style="max-width:820px;margin-left:auto;margin-right:auto">
<div class="font-bold"><ph-warning class="pi" /> the catch</div>
<div class="mt-2">a <b>CPU-heavy task blocks the whole loop</b> — every other task stalls. Async is for <b>waiting</b>, not for <b>crunching</b>.</div>
</div>

<!--
And a closer look inside that event loop. A single thread spins a loop: it runs a task until its next await, parks it, runs the next ready task, and when some I/O completes, that task is queued back to resume. This is how one thread juggles thousands of connections. But here's the catch every async beginner hits: a CPU-heavy task blocks the entire loop — while it crunches, every other task stalls, because there's only one thread. Async is for waiting efficiently, not for crunching numbers. CPU work belongs on another thread or core.
-->

---
class: paper-deck
layout: center
---

# How they relate <ph-puzzle-piece class="pi paper-orange" />

<div class="grid grid-cols-3 gap-4 mt-6" style="max-width:1080px;margin-left:auto;margin-right:auto">
<div class="paper-box"><div class="font-bold paper-orange">concurrency</div><div class="mt-1">= <b>structure</b><br>how you design the program to handle many tasks</div></div>
<div v-click class="paper-box"><div class="font-bold paper-orange">parallelism</div><div class="mt-1">= <b>execution</b><br>whether tasks physically run at the same time</div></div>
<div v-click class="paper-box"><div class="font-bold paper-orange">async</div><div class="mt-1">= a <b>technique</b><br>concurrency without multiple threads</div></div>
</div>

<div v-click class="paper-card mt-7" style="max-width:900px;margin-left:auto;margin-right:auto">
<div class="text-lg" style="font-family:'Inter',sans-serif"><ph-quotes class="pi paper-orange" /> "Concurrency is about <b>dealing with</b> lots of things at once. Parallelism is about <b>doing</b> lots of things at once." <span class="paper-dim">— Rob Pike</span></div>
</div>

<!--
So how do they relate? They're not mutually exclusive — real systems combine all three. Concurrency is about structure: how you design the program to handle multiple tasks. Parallelism is about execution: whether those tasks physically run at the same time. And async is a specific technique that achieves concurrency without requiring multiple threads at all. Rob Pike, co-creator of Go, captured it perfectly: concurrency is about dealing with lots of things at once; parallelism is about doing lots of things at once.
-->

---
class: paper-deck
layout: center
---

# A decision framework <ph-list-checks class="pi paper-orange" />

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1040px;margin-left:auto;margin-right:auto">
<div class="paper-item"><span class="paper-badge">1</span><div><div class="tt">CPU or I/O bound?</div><div class="st">profile first — most web apps are I/O-bound (80–95%)</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">2</span><div><div class="tt">How many tasks at once?</div><div class="st">dozens of threads = fine · thousands = async (1–8 MB/thread)</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">3</span><div><div class="tt">Do tasks share state?</div><div class="st">if yes, everything gets harder — a single event loop avoids it</div></div></div>
<div v-click class="paper-item"><span class="paper-badge">4</span><div><div class="tt">What does your runtime do well?</div><div class="st">Node = async · Go = goroutines · Ruby = GVL + Ractors</div></div></div>
</div>

<div v-click class="paper-dim mt-6">adding parallelism to an <b>I/O-bound</b> problem often changes <b>nothing</b></div>

<!--
When you face a performance or scaling problem, ask four questions in order. One: is the bottleneck CPU or I/O? Profile first — most web applications are I/O-bound; the database, cache, and external APIs account for eighty to ninety-five percent of response time, and adding parallelism there often changes nothing. Two: how many tasks run at once? Dozens of threads are fine; thousands are expensive, since each thread costs one to eight megabytes of stack — that's where async wins. Three: do tasks share state? If yes, everything gets harder, and a single event loop naturally avoids it. Four: what does your runtime support well? Node is async by design, Go has cheap goroutines, Ruby has the GVL plus Ractors.
-->

---
class: paper-deck
layout: center
---

# The inconvenient truth: Amdahl's Law <ph-chart-line-down class="pi paper-orange" />

<div class="paper-card mt-4" style="max-width:760px;margin-left:auto;margin-right:auto">
<div style="font-family:'JetBrains Mono',monospace;font-size:1.1rem">S = 1 / ( (1 − p) + p/N )</div>
<div class="paper-dim mt-2 text-sm">p = parallelizable fraction · N = number of processors</div>
</div>

<div v-click class="mt-6 text-lg">If <b>50%</b> of your code is inherently <b>sequential</b>, the max speedup — with <b>infinite cores</b> — is <span class="paper-orange">2×</span>.</div>

<div v-click class="paper-dim mt-5">not 100×. not even 10×. <b>Profile before you parallelize.</b></div>

<!--
Before you rush to parallelize everything, one inconvenient truth: Amdahl's Law. If only a fraction p of your program can be parallelized, the maximum theoretical speedup with N processors is one over the quantity one-minus-p plus p-over-N. The punchline: if fifty percent of your code is inherently sequential, the maximum speedup you can ever achieve — even with infinite cores — is just two times. Not a hundred, not even ten. A program that spends ninety percent of its time in a serial bottleneck will never benefit meaningfully from more cores. That's why profiling matters before optimizing.
-->

---
class: paper-deck
layout: center
---

# The Ruby lens: GVL &amp; Ractors <ph-diamond class="pi paper-orange" />

<div class="grid grid-cols-2 gap-5 mt-4" style="max-width:1000px;margin-left:auto;margin-right:auto">
<div class="paper-box">
<div class="font-bold"><ph-lock class="pi" /> the GVL (a.k.a. GIL)</div>
<div class="mt-2">only <b>one Ruby thread</b> runs at a time → threads give you <b>concurrency, not parallelism</b>. But the GVL is <b>released during I/O</b> — so Rails threads do run concurrently on DB waits.</div>
</div>
<div v-click class="paper-box active" style="text-align:left">
<div class="font-bold"><ph-arrows-out class="pi" /> Ractors (Ruby 3.x)</div>
<div style="font-family:'JetBrains Mono',monospace;font-size:.72rem;line-height:1.5;margin-top:.4rem">
<div>r1 = Ractor.new { (1..10_000).reduce(:+) }</div>
<div>r2 = Ractor.new { (10_001..20_000).reduce(:+) }</div>
<div>r1.take + r2.take <span class="paper-dim"># true parallel</span></div>
</div>
</div>
</div>

<div v-click class="paper-dim mt-5">Ractors = actor-model isolation (own heap, message passing) · the <b>async gem</b> adds event-loop concurrency</div>

<!--
Ruby is a great lens, because its evolution mirrors the industry's understanding. Classic Ruby uses a GVL — a Global VM Lock, also called the GIL — so only one Ruby thread runs at a time, even on a multi-core machine. That means Ruby threads give you concurrency, not parallelism. But — and this matters — the GVL is released during I/O, so for I/O-bound Rails apps, threads genuinely do run concurrently during database waits. Ruby 3 then introduced Ractors for true parallelism with actor-model isolation: each Ractor has its own heap and they communicate by message passing, so there's no shared state. And the async gem brings event-loop-style cooperative concurrency that looks synchronous.
-->

---
class: paper-deck
layout: center
---

# Beyond Ruby: other runtimes <ph-globe class="pi paper-orange" />

<div class="grid grid-cols-3 gap-4 mt-6" style="max-width:1100px;margin-left:auto;margin-right:auto">
<div class="paper-box"><div class="font-bold paper-orange">Python</div><div class="mt-1">a <b>GIL</b> too → use <code>asyncio</code> for I/O, <b>multiprocessing</b> for CPU (free-threading is landing in 3.13+)</div></div>
<div v-click class="paper-box"><div class="font-bold paper-orange">Node.js</div><div class="mt-1"><b>single-threaded</b> event loop by design · offload CPU to <b>worker threads</b></div></div>
<div v-click class="paper-box"><div class="font-bold paper-orange">Go</div><div class="mt-1">built for it: cheap <b>goroutines</b> scheduled <b>M:N</b> onto real cores — concurrency <i>and</i> parallelism</div></div>
</div>

<div v-click class="paper-dim mt-7">same three ideas — every runtime just picks <b>different defaults</b></div>

<!--
And the same story plays out beyond Ruby. Python also has a GIL, so you reach for asyncio for I/O-bound work and multiprocessing for CPU-bound work — though free-threaded Python is now landing to lift that limit. Node.js is single-threaded with an async event loop by design, and you offload CPU-heavy work to worker threads. Go was built for this from day one: cheap goroutines scheduled M-to-N onto real OS threads, giving you concurrency and parallelism together. Same three ideas everywhere — each runtime just picks different defaults.
-->

---
class: paper-deck
layout: center
---

# Four myths to drop <ph-prohibit class="pi paper-orange" />

<div class="grid grid-cols-2 gap-3 mt-5" style="max-width:1060px;margin-left:auto;margin-right:auto;text-align:left">
<div class="paper-box"><b>"Multi-threading always = faster"</b><div class="paper-dim mt-1 text-sm">only if CPU-bound, independent, and you have spare cores</div></div>
<div v-click class="paper-box"><b>"Async means parallel"</b><div class="paper-dim mt-1 text-sm">no — one thread, interleaved, never simultaneous</div></div>
<div v-click class="paper-box"><b>"Concurrency is dangerous"</b><div class="paper-dim mt-1 text-sm">shared-state threads are; a single event loop / actors are safe</div></div>
<div v-click class="paper-box"><b>"The GVL makes Ruby threads useless"</b><div class="paper-dim mt-1 text-sm">false for I/O — the GVL releases during waits</div></div>
</div>

<!--
Four myths to drop. One: multi-threading always makes things faster — only if the work is CPU-bound, the tasks are independent, and you have spare cores; on a properly configured async server it just adds overhead. Two: async means parallel — no, a Node or Ruby async server uses a single thread; requests are interleaved, never truly simultaneous. Three: concurrency is dangerous — it depends; shared-state multi-threading is where the danger lives, while a single event loop, or actor models like Ractors and Erlang processes, are remarkably safe. Four: the GVL makes Ruby threads useless — false for I/O-bound work, because the GVL is released during waits; the limitation only bites for CPU-bound computation.
-->

---
class: paper-deck
layout: center
---

# Real systems use all three <ph-stack class="pi paper-orange" />

<div class="paper-pipe mt-7 gap-3">
<div class="paper-stage active" style="width:175px"><div class="i"><ph-timer /></div><div class="t">ASYNC I/O · 10K CONNECTIONS</div></div>
<div v-click class="paper-stage lav" style="width:175px"><div class="i"><ph-git-branch /></div><div class="t">THREAD POOL · BLOCKING CALLS</div></div>
<div v-click class="paper-stage sage" style="width:175px"><div class="i"><ph-cpu /></div><div class="t">WORKER POOL · CPU JOBS ON ALL CORES</div></div>
</div>

<div v-click class="paper-card mt-8" style="max-width:900px;margin-left:auto;margin-right:auto">
<div class="text-lg">a web server: <b>async</b> for 10K connections · a <b>thread pool</b> for unavoidable blocking · a <b>worker pool</b> for CPU-heavy jobs across cores</div>
</div>

<!--
In practice, real systems use all three at once. A web server handles ten thousand concurrent connections via async I/O. It keeps a thread pool for blocking operations that can't be made async. And it sends CPU-heavy jobs — image resizing, PDF generation — to a background worker pool that distributes the work across all available cores. Async, concurrency, and parallelism, each in its own layer.
-->

---
class: paper-deck
layout: center
---

# The cheat sheet <ph-bookmark-simple class="pi paper-orange" />

<table style="margin:1.2rem auto 0;border-collapse:collapse;font-size:.95rem;max-width:1100px">
<thead><tr style="color:#8E8A80;font-family:'JetBrains Mono',monospace;font-size:.8rem;text-transform:uppercase">
<th style="text-align:left;padding:.5rem .9rem;border-bottom:2px solid #D9D1BC"></th>
<th style="text-align:left;padding:.5rem .9rem;border-bottom:2px solid #D9D1BC">what</th>
<th style="text-align:left;padding:.5rem .9rem;border-bottom:2px solid #D9D1BC">best for</th>
<th style="text-align:left;padding:.5rem .9rem;border-bottom:2px solid #D9D1BC">cost</th>
</tr></thead>
<tbody>
<tr><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC"><b class="paper-orange">Concurrency</b></td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">tasks interleave (turn-taking)</td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">responsiveness, I/O</td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">design care</td></tr>
<tr v-click><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC"><b class="paper-orange">Parallelism</b></td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">tasks run at once (many cores)</td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">CPU-bound speed</td><td style="padding:.5rem .9rem;border-bottom:1px solid #E7E0CC">races, locks</td></tr>
<tr v-click><td style="padding:.5rem .9rem"><b class="paper-orange">Async</b></td><td style="padding:.5rem .9rem">one thread, never idle</td><td style="padding:.5rem .9rem">many I/O waits</td><td style="padding:.5rem .9rem">CPU work blocks it</td></tr>
</tbody>
</table>

<div v-click class="paper-pill mt-7">pause &amp; screenshot — the whole topic on one row each</div>

<!--
Here's the cheat sheet — the whole topic on one row each. Concurrency: tasks interleave by turn-taking; best for responsiveness and I/O; the cost is design care. Parallelism: tasks run at once across many cores; best for CPU-bound speed; the cost is race conditions and locks. Async: one thread that's never idle; best for many I/O waits; the cost is that CPU work blocks the loop. Pause and screenshot this one.
-->

---
class: paper-deck
layout: center
---

<div class="paper-pill">the layered mental model</div>

<h1 class="text-3xl mt-5">Async ⊂ Concurrency · Parallelism is the <span class="paper-orange">hardware</span></h1>

<div v-click class="paper-card mt-6" style="max-width:900px;margin-left:auto;margin-right:auto">
<div class="text-lg"><b>Async</b> squeezes I/O efficiency from one thread · <b>Concurrency</b> is the broader design of many tasks in progress · <b>Parallelism</b> is the hardware power to split CPU work across cores.</div>
</div>

<div v-click class="paper-dim mt-6">knowing which tool belongs in which layer is the difference between a system that <b>scales gracefully</b> and one that <b>crushes under load</b></div>

<div v-click class="mt-6 text-lg">👇 which one bites you most in production — <b>races</b>, a <b>blocked event loop</b>, or the <b>GIL</b>? <span class="paper-orange">Tell me in the comments.</span></div>

<!--
So the three concepts form a layered mental model. Async is a programming technique for squeezing maximum I/O efficiency from a single thread. Concurrency is the broader design approach — multiple tasks making progress, whether through async or time-sliced threads. And parallelism is the hardware-level power that lets you break CPU-bound problems into independent pieces and solve them simultaneously. Most real systems use all three. Understanding which tool belongs in which layer — and why — is the difference between a system that scales gracefully and one that crushes under load. Quick question for you: which one bites you most in production — race conditions, a blocked event loop, or the GIL? Tell me in the comments.
-->

---
class: paper-deck
layout: center
---

<div class="paper-pill">one for the comments <ph-chat-circle-dots class="pi" /></div>

<h1 class="text-3xl mt-5">Final question 👇</h1>

<div class="paper-card mt-6" style="max-width:880px;margin-left:auto;margin-right:auto">
<div class="text-lg">You throw <b>8 more CPU cores</b> at a Node.js API doing heavy work on every request — and it's <b>no faster</b>. <span class="paper-orange">Why?</span> And what would actually fix it?</div>
</div>

<div v-click class="mt-7 text-lg">No answer from me — <b class="paper-orange">drop yours in the comments.</b></div>

<div v-click class="paper-pill mt-7"><ph-thumbs-up class="pi" /> if this finally made the three click, <b>like &amp; subscribe</b> — more deep-dives coming</div>

<!--
And one last question for you — this one's for the comments, and I'm not going to answer it. You throw eight more CPU cores at a Node.js API that does heavy work on every request, and it's no faster at all. Why? And what would actually fix it? Think about everything we covered — single-threaded event loop, CPU-bound versus I/O-bound, worker threads. Drop your answer below; the best one gets pinned. And if this video finally made concurrency, parallelism, and async click for you, hit like and subscribe — more deep-dives like this are coming.
-->
