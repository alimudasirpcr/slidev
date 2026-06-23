---
theme: default
title: "Docker Interview Questions · Part 2 — Images & Builds"
info: |
  ## Docker Interview Questions · Part 2 — Images & Builds
  Docker Explained series — interview special (2 of 5).
  Five most-asked Docker image & build questions, escalating from very easy to very hard.
  One slide per question, one slide per answer. No incremental reveals.
class: port-deck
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

<div class="el-kicker"><span class="dot"></span>Docker Interview · Part 2 of 5</div>

<div class="port-display port-kinetic mt-4">Part 2<br><span class="port-yellow">Images &amp; Builds</span></div>

<div class="port-sub mt-6">5 questions, easy → expert — can you answer all five?</div>

<div class="mt-8 flex flex-wrap justify-center gap-3">
  <span class="el-chip good">1 · very easy</span>
  <span class="el-chip teal">2 · easy</span>
  <span class="el-chip">3 · medium</span>
  <span class="el-chip warm">4 · hard</span>
  <span class="el-chip" style="background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76">5 · very hard</span>
</div>

<!--
Welcome to part two of the Docker interview pack: images and builds. These are five of the most-asked questions about how Docker images are built, and they climb from very easy to genuinely hard. Same rules as before: one slide is the question, the next slide is the answer — so when you see a question, pause the video and answer it out loud before I reveal it. The first three are warm-ups. The last two are where juniors and real Docker engineers split. Let's see how far you get.
-->

---
class: port-deck center
---

<div class="el-chip good" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 1 · VERY EASY</div>

<div class="port-display mt-8">What is a <span class="port-yellow">Dockerfile</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question one, very easy. What is a Dockerfile? It's the most fundamental piece of building images. Pause here and answer it out loud before I show the answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 1</div>

<h1>A recipe of instructions to build an image</h1>

<div class="grid grid-cols-2 gap-8 mt-8">
  <div class="port-card hot">
    <div class="hd"><ph-file-text-fill style="color:var(--port-yellow)" /> a plain-text file</div>
    <div style="font-size:26px; line-height:1.45">each instruction — <code>FROM</code>, <code>RUN</code>, <code>COPY</code>, <code>CMD</code> — is one <b>step</b> in the build</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-hammer-fill style="color:var(--port-teal)" /> docker build</div>
    <div style="font-size:26px; line-height:1.45">runs the instructions <b>top-to-bottom</b> into a <b>reproducible image</b></div>
  </div>
</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-cooking-pot-fill /> the Dockerfile is the <b>recipe</b> · the image is the <b>result</b></span>
</div>

<!--
The answer. A Dockerfile is a plain-text file — a recipe of instructions for building an image. Each instruction, like FROM, RUN, COPY, or CMD, is a single step in the build. When you run docker build, Docker reads those instructions top to bottom and turns them into a reproducible image. The clean one-liner: the Dockerfile is the recipe, and the image is the result you get from following it. Say that and question one is done.
-->

---
class: port-deck center
---

<div class="el-chip teal" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 2 · EASY</div>

<div class="port-display mt-8">What is an <span class="port-yellow">image layer</span>?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question two, easy. What is an image layer? Layers are the heart of how Docker images work and why they're so efficient. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 2</div>

<h1>Each instruction = a cached, shareable layer</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-dim)" /> a stack of read-only layers</div>
    <div style="font-size:24px; line-height:1.4">an image is built up as a <b>stack of read-only layers</b> — one per instruction</div>
  </div>
  <div class="port-card teal">
    <div class="hd"><ph-copy-fill style="color:var(--port-teal)" /> cached &amp; shared</div>
    <div style="font-size:24px; line-height:1.4">layers are <b>cached</b> and <b>shared</b> between images (stored once) → fast pulls, small disk</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <span class="el-chip"><ph-cube-fill /> the <b>container</b> adds a thin <b>writable layer</b> on top</span>
</div>

<!--
The answer. An image is built up as a stack of read-only layers — one layer per instruction in the Dockerfile. Those layers are content-addressed, so they're cached and shared between images: if two images use the same base layer, it's stored only once on disk. That's why pulls are fast and disk usage stays small. And the bonus line: when you run the image, the container adds one thin writable layer on top of those read-only layers — that's where all its runtime changes go. Nail that and question two is done.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px"><ph-smiley-fill /> Question 3 · MEDIUM</div>

<div class="port-display mt-8"><span class="port-yellow">COPY</span> vs <span class="port-yellow">ADD</span> —<br>which and when?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question three, medium. COPY versus ADD — which one do you use, and when? This is where interviews start filtering for people who actually write Dockerfiles. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 3</div>

<h1>Use COPY; reach for ADD only for tar auto-extract</h1>

<div class="grid grid-cols-2 gap-8 mt-6">
  <div class="port-card teal">
    <div class="hd"><ph-copy-fill style="color:var(--port-teal)" /> COPY</div>
    <div style="font-size:24px; line-height:1.4">copies <b>local files &amp; dirs</b> into the image — predictable, and the <b>preferred</b> choice</div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-archive-fill style="color:var(--port-yellow)" /> ADD</div>
    <div style="font-size:24px; line-height:1.4">also <b>auto-extracts</b> local tar archives — and can <b>fetch URLs</b> (the surprising, riskier bits)</div>
  </div>
</div>

<div class="mt-6 flex justify-center">
  <div class="port-card good" style="max-width:880px">
    <div class="hd"><span class="mk port-good">✓</span> best practice</div>
    <div style="font-size:25px; line-height:1.4">use <b>COPY</b> for everything · don't <b>ADD</b> a URL — use <code>RUN curl</code>/<code>wget</code> so it's explicit</div>
  </div>
</div>

<!--
The answer. Both bring files into the image, but they're not equal. COPY just copies local files and directories in — it's predictable, it does exactly one thing, and it's the preferred choice. ADD does that too, but it also auto-extracts local tar archives and can fetch files from remote URLs — those magic behaviors are exactly what make it surprising and a little risky. So the best-practice answer: use COPY for everything, and only reach for ADD when you genuinely want a local tar archive auto-extracted. And never ADD a URL — use RUN with curl or wget instead, so the download is explicit and you control caching. Say that and you've cleared the warm-ups.
-->

---
class: port-deck center
---

<div class="el-kicker amber"><span class="dot"></span>Checkpoint</div>

<div class="port-display mt-4">That was the easy half.</div>

<div class="port-sub mt-8" style="max-width:1000px;margin-left:auto;margin-right:auto">If you call yourself a <b style="color:var(--port-ink)">Docker engineer</b>, you should be able to answer the <span class="port-yellow">last two</span> — this is where juniors and pros split.</div>

<div class="mt-8 flex justify-center">
  <span class="el-chip warm"><ph-warning-fill class="port-rust" /> difficulty rising — Q4 hard · Q5 very hard</span>
</div>

<!--
Quick checkpoint. If you answered the first three, nice — but those were the easy half, the questions almost anyone using Docker can handle. Here's the honest line: if you call yourself a Docker engineer, you should be able to answer the last two. This is exactly where juniors and pros split. The difficulty is about to jump — question four is hard, question five is genuinely tough. Keep going.
-->

---
class: port-deck center
---

<div class="el-chip warm" style="font-size:24px;padding:8px 20px"><ph-fire-fill class="port-rust" /> Question 4 · HARD</div>

<div class="port-display mt-8">What is a <span class="port-yellow">multi-stage build</span>,<br>and why use it?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — answer out loud before the next slide</div>

<!--
Question four, hard. What is a multi-stage build, and why would you use one? This is a real engineer's question — it's the difference between a bloated image and a lean one. Pause and answer.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 4</div>

<h1>Build in a heavy stage, ship only the artifact</h1>

<div class="grid grid-cols-1 gap-3 mt-5" style="max-width:940px;margin-left:auto;margin-right:auto">
  <div class="port-card">
    <div class="hd"><ph-stack-fill style="color:var(--port-teal)" /> multiple FROM stages in one Dockerfile</div>
    <div style="font-size:23px; line-height:1.4">compile in a heavy <code>builder</code> stage, then <code>COPY --from</code> the output into a <b>clean, minimal runtime</b> stage</div>
  </div>
  <div class="port-card good">
    <div class="hd"><span class="mk port-good">✓</span> why it wins</div>
    <div style="font-size:23px; line-height:1.4">final image is <b>tiny</b> — no build tools, no source · <b>smaller attack surface</b> · faster pulls</div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-code-fill style="color:var(--port-rust)" /> the line that proves it</div>
    <div style="font-size:23px; line-height:1.4"><code>COPY --from=builder /app/bin .</code></div>
  </div>
</div>

<!--
The answer. A multi-stage build uses multiple FROM statements in a single Dockerfile, each one a separate stage. You compile in a heavy builder stage that has all your compilers and dev dependencies — then you start a fresh, clean, minimal runtime stage and COPY just the built artifact across with COPY --from. Why it wins: the final image is tiny because it carries none of the build tools and none of the source code, only the binary you actually run. That means a smaller attack surface and faster pulls. The line that proves you've done it: COPY --from=builder, slash app slash bin, dot — pulling the artifact from the builder stage into the final image. Explain that and you've answered like a pro.
-->

---
class: port-deck center
---

<div class="el-chip" style="font-size:24px;padding:8px 20px;background:rgba(215,64,43,.15);border-color:rgba(215,64,43,.5);color:#ff8a76"><ph-skull-fill /> Question 5 · VERY HARD</div>

<div class="port-display mt-8">How do you build a <span class="port-yellow">minimal,<br>secure</span> production image?</div>

<div class="port-small mt-10" style="color:var(--port-dim)">pause — the expert question. answer out loud before the reveal</div>

<!--
Question five, very hard — the expert question. How do you build a minimal, secure production image? This isn't one trick; it's a checklist that proves you've shipped Docker to production. Pause, and give it your best shot.
-->

---
class: port-deck
---

<div class="el-kicker"><span class="dot"></span>Answer 5</div>

<h1>Small base · multi-stage · non-root · no secrets in layers</h1>

<div class="grid grid-cols-1 gap-3 mt-4" style="max-width:960px;margin-left:auto;margin-right:auto">
  <div class="port-card teal">
    <div class="hd"><ph-cube-fill style="color:var(--port-teal)" /> start small &amp; pinned</div>
    <div style="font-size:22px; line-height:1.35">slim / distroless / alpine base + <b>multi-stage</b> to drop build tooling + <b>pin the base by digest</b></div>
  </div>
  <div class="port-card warm">
    <div class="hd"><ph-user-fill style="color:var(--port-rust)" /> run as non-root, keep it lean</div>
    <div style="font-size:22px; line-height:1.35">a non-root <code>USER</code> · minimize packages &amp; layers · use <code>.dockerignore</code></div>
  </div>
  <div class="port-card hot">
    <div class="hd"><ph-key-fill style="color:var(--port-yellow)" /> secrets &amp; surface</div>
    <div style="font-size:22px; line-height:1.35">secrets baked into a layer <b>persist even if later deleted</b> → use <b>build secrets / runtime env</b></div>
  </div>
  <div class="port-card">
    <div class="hd"><ph-shield-check-fill style="color:var(--port-dim)" /> verify &amp; lock down</div>
    <div style="font-size:22px; line-height:1.35"><b>scan</b> the image (trivy / scout) · drop capabilities · <b>read-only filesystem</b></div>
  </div>
</div>

<!--
The expert answer. There's no single trick — it's a layered checklist. Start with a small, pinned base: a slim, distroless, or alpine image, use a multi-stage build to drop all the build tooling, and pin the base by digest so it can't shift under you. Then run as a non-root USER, minimize the packages and layers you install, and add a dot-dockerignore so junk and secrets never enter the build context. Now the one that catches people: any secret baked into a layer persists in the image history even if a later instruction deletes it — so never COPY a secret in; use BuildKit build secrets or inject it at runtime through environment. Finally, verify and lock down: scan the image with something like Trivy or Docker Scout, drop Linux capabilities you don't need, and run with a read-only filesystem. Cover those four areas — small base, multi-stage, non-root, and no secrets in layers — and you're interviewing as a Docker engineer.
-->

---
class: port-deck center
---

<div class="port-display mt-2">How many did you get?</div>

<div class="port-sub mt-6">1–2 = solid start · 3 = good · 4 = strong · <span class="port-yellow">5 = hire this person</span></div>

<div class="el-challenge mt-10" style="max-width:1040px; margin-left:auto; margin-right:auto">
  <div class="tag"><span class="arrow">↓</span>Comment Challenge</div>
  <div style="font-size:34px; font-family:'Space Grotesk',sans-serif; font-weight:700">Drop your score below — and the one question you want explained in full.</div>
</div>

<div class="port-sub mt-8" style="color:var(--port-dim)">every one of these has a full episode in the Docker Explained series</div>

<div class="mt-7 flex justify-center">
  <span class="el-chip"><ph-bell-fill class="port-yellow" /> to learn Docker the easy way — <b>subscribe to the channel</b></span>
</div>

<div class="port-sub mt-5" style="color:var(--port-dim)">next up: Part 3 — Data &amp; Networking</div>

<!--
So — how many did you get? One or two is a solid start. Three is good. Four is strong. And if you nailed all five, including the secure production image — honestly, hire this person. Drop your score in the comments, and tell me which question you'd like explained in full. Every one of these has a complete episode in the Docker Explained series. To learn Docker the easy way, subscribe to the channel. And next up in this pack is Part 3 — Data and Networking.
-->
