---
theme: default
title: What Is Git, Really — Explained With a Time Machine
info: |
  ## What Is Git, Really — Explained With a Time Machine
  Paper-theme episode of "Explained With a ___": commits as photographs,
  branches as parallel universes, merge conflicts, remotes/push/pull —
  one time-machine analogy, opens with the 2 a.m. lost-work horror story,
  paid off by a `git reflog` rescue in the bonus.
class: paper-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: 8min
---

<div class="paper-pipe gap-4">
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l"><b>11:58 PM</b> · it worked an hour ago</div></div>
  <div v-click class="paper-pipe paper-wobble gap-2">
    <span class="paper-chip">final.js</span>
    <span class="paper-chip">final_v2.js</span>
    <span class="paper-chip">final_OLD.js</span>
    <span class="paper-chip">final_REAL(2).js</span>
  </div>
</div>

<div v-click class="mt-7 text-center">
none of them work — and you <b>can't remember what you changed</b>
</div>

<div v-click class="mt-4 text-center paper-dim">
what if you could jump back to <b>any moment</b> your project ever worked?
</div>

<div v-click class="mt-8 text-center">
  <h1 class="text-4xl">What <span class="paper-orange">Git</span> really is</h1>
  <div class="paper-dim mt-1">explained with a <b>time machine</b> <ph-clock-counter-clockwise class="pi paper-orange" /> — one analogy, no jargon</div>
</div>

<!--
Narration (HOOK — ~50s, the horror story): 11:58 PM. Deadline at nine. Your code worked
an hour ago — and now it doesn't. So you do what we've all done: final dot js…
final underscore v2… final underscore REAL underscore final. None of them work, and you
can't remember what you changed. There's no way back. But what if there was? What if you
could jump back to ANY moment your project ever worked? That machine exists. It's on
your computer right now. It's called Git — and it's a time machine.
-->

---
class: paper-deck
layout: center
---

# The cast <ph-clock-counter-clockwise class="pi paper-orange" />

<div class="paper-pipe mt-10 gap-6">
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l"><b>you</b> · living in the present</div></div>
  <div v-click class="paper-actor hot"><div class="e"><ph-clock-counter-clockwise /></div><div class="l"><b>time machine</b> · git</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-images /></div><div class="l"><b>photo album</b> · the history</div></div>
  <div v-click class="paper-actor"><div class="e"><ph-cloud /></div><div class="l"><b>shared album</b> · the remote</div></div>
</div>

<div v-click class="mt-10 text-center paper-dim">
git never saves "versions of files" — it <b>photographs your whole project</b>
</div>

<!--
Narration: Four pieces. You — the author, living in the present. The time machine — Git,
a little program watching your project folder. The photo album — your project's entire
history, every moment worth keeping. And the shared album in the cloud — where the whole
team's photos meet; that part goes by GitHub. One rule changes everything: Git doesn't
save versions of files. It photographs your WHOLE project. Quick prediction before we
move on — drop it in the comments: when you photograph a second time, does Git save the
whole project again… or just what changed? Lock in your answer. It's coming in thirty
seconds.
-->

---
class: paper-deck
layout: center
---

# Every commit is a photograph <ph-camera class="pi paper-orange" />

<div class="mt-5 text-center paper-dim">
reach a moment worth keeping? <b>photograph it</b>
</div>

<div v-click class="paper-pipe paper-snapline mt-7 gap-3">
  <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">10:02<br>login works</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">11:15<br>paywall added</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-photo hot"><div class="ph"><ph-bug /></div><div class="cap">11:58<br>everything broke</div></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-chip pale">git commit -m "login works"</span>
  <div class="paper-dim text-sm mt-2">pressing the shutter — the message is the caption</div>
</div>

<div v-click class="mt-5 text-center">
each photo captures the <b>whole project</b> at that moment — not just what changed
</div>

<!--
Narration: Here's the heart of it. Whenever your project reaches a moment worth keeping —
you photograph it. Ten-oh-two: login works — click. Eleven-fifteen: paywall added —
click. Each photo goes in the album, in order. Pressing the shutter has a name: git
commit — and the message is the caption on the photo. And here's the answer to the
prediction: each photo captures your WHOLE project at that moment. Every file, exactly
as it was. Not just what changed. If you guessed "whole project" — you already think
like Git.
-->

---
class: paper-deck
layout: center
---

# Time travel

<div class="paper-pipe mt-8 gap-3">
  <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">10:02<br>login works</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">11:15<br>paywall added</div></div>
  <div class="paper-arrow"></div>
  <div class="paper-photo hot"><div class="ph"><ph-bug /></div><div class="cap">11:58<br>you are here</div></div>
</div>

<div v-click class="mt-7 text-center paper-rewind">
  <span class="paper-chip pale"><ph-arrow-counter-clockwise class="pi" /> git checkout 11:15</span>
  <div class="paper-dim text-sm mt-2">flip the album back to the photo that worked</div>
</div>

<div v-click class="mt-5 text-center">
  <span class="paper-pill">your folder instantly becomes that moment</span>
</div>

<div v-click class="mt-5 text-center">
once a moment is photographed, <b>nothing good is ever lost</b>
</div>

<!--
Narration: Back to the 2 a.m. disaster — except now the album exists. The current photo
is the broken one. One command: git checkout, and the photo's name. Flip back to
eleven-fifteen… and your folder — the real files on your disk — instantly becomes that
moment. Open your editor: it's all there, working. That's the core promise: once a
moment is photographed, you can always come back to it. Nothing good is ever lost.
Now, before the next part — think about this for a second: how would YOU design a way
to try a wild, risky idea… without ever touching the version that works? Hold that
thought. Here's Git's answer.
-->

---
class: paper-deck
layout: center
---

# Parallel universes <ph-git-branch class="pi paper-orange" />

<div class="mt-7 flex flex-col items-center gap-2">
  <div class="paper-pipe gap-3">
    <span class="paper-chip">main</span>
    <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">login</div></div>
    <div class="paper-arrow"></div>
    <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">paywall</div></div>
    <div class="paper-arrow"></div>
    <div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">bugfix</div></div>
  </div>
  <div v-click class="paper-pipe gap-3 mt-2 ml-24">
    <div class="paper-arrow hot" style="transform: rotate(24deg); width: 40px"></div>
    <span class="paper-chip hot">redesign</span>
    <div class="paper-photo hot"><div class="ph"><ph-paint-brush /></div><div class="cap">wild idea #1</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-photo hot"><div class="ph"><ph-paint-brush /></div><div class="cap">wild idea #2</div></div>
  </div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-chip pale">git checkout main</span><span class="paper-dim text-sm"> · </span><span class="paper-chip pale">git checkout redesign</span>
  <div class="paper-dim text-sm mt-2">switch universes in one second — the folder reshapes itself</div>
</div>

<div v-click class="mt-5 text-center">
a branch is a <b>parallel universe</b> — experiment wildly, main never feels a thing
</div>

<!--
Narration: Now the feature nobody else has: parallel universes. Say you want to try a
risky redesign. Instead of risking the main universe, you split off a copy of reality —
same history up to this photo, then the universes go their own ways. The boring universe
is usually called main; your experiment gets its own name. And you switch between them
in one second — the folder reshapes itself each time. That's a branch: a parallel
universe for your project. Experiment as wildly as you want. Main never feels a thing.
-->

---
class: paper-deck
layout: center
---

# The universes rejoin <ph-git-merge class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-4">
  <div class="flex flex-col gap-2 items-end">
    <div class="paper-pipe gap-2"><span class="paper-chip">main</span><div class="paper-photo"><div class="ph"><ph-check /></div><div class="cap">bugfix</div></div></div>
    <div class="paper-pipe gap-2"><span class="paper-chip hot">redesign</span><div class="paper-photo hot"><div class="ph"><ph-paint-brush /></div><div class="cap">it works!</div></div></div>
  </div>
  <div v-click class="paper-pipe gap-4">
    <div class="paper-arrow hot" style="width: 46px"></div>
    <div class="paper-photo hot"><div class="ph"><ph-git-merge /></div><div class="cap">one history</div></div>
    <span class="paper-chip pale">git merge redesign</span>
  </div>
</div>

<div v-click class="mt-9 text-center">
both stories become <b>one history</b> — branch · work · merge, thousands of times a day
</div>

<!--
Narration: So the redesign worked. Now you've got two universes — and you want one.
git merge: the universes rejoin. Photos from both timelines flow into one album, and
history continues as a single stream. Both stories become one history. This is how
software gets built: branch, work, merge — thousands of times a day, all over the world.
-->

---
class: paper-deck
layout: center
---

# Two people, one sentence

<div class="paper-pipe mt-7 gap-6">
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l"><b>you</b> changed it to <span class="paper-mono">blue</span></div></div>
  <div class="paper-actor hot"><div class="e"><ph-warning /></div><div class="l">the <b>same line</b></div></div>
  <div class="paper-actor"><div class="e"><ph-user /></div><div class="l"><b>teammate</b> changed it to <span class="paper-mono">red</span></div></div>
</div>

<div v-click class="mt-6 flex justify-center">
  <div class="paper-card paper-conflict paper-mono text-sm text-left" style="min-width: 340px">
    <div class="paper-dim">&lt;&lt;&lt;&lt;&lt;&lt;&lt; your universe</div>
    <div class="font-bold">color: blue</div>
    <div class="paper-dim">=======</div>
    <div class="font-bold">color: red</div>
    <div class="paper-dim">&gt;&gt;&gt;&gt;&gt;&gt;&gt; teammate's universe</div>
  </div>
</div>

<div v-click class="mt-5 text-center paper-dim">
git doesn't guess — it will <b>never silently throw away work</b> · it asks you to choose
</div>

<div v-click class="mt-4 text-center">
a conflict isn't an error — <b>it's a question</b>
</div>

<!--
Narration: But sometimes the universes disagree. You changed a sentence to blue. In the
other universe, your teammate changed the SAME sentence to red. Merge those, and Git
stops — and shows you this. Both versions, marked. Scary looking? It's just a
fill-in-the-blank. Git doesn't guess. It will never silently throw away someone's work —
it asks YOU to choose. So a merge conflict isn't an error. It's a question: two humans
disagreed — which one is right? And be honest in the comments — were merge conflicts
scary to you before this? Are they still? I read every one.
-->

---
class: paper-deck
layout: center
---

# The shared album <ph-cloud class="pi paper-orange" />

<div class="paper-pipe mt-8 gap-5">
  <div class="paper-actor"><div class="e"><ph-images /></div><div class="l"><b>your album</b> · on your machine</div></div>
  <div class="paper-actor hot"><div class="e"><ph-cloud /></div><div class="l"><b>shared album</b> · the remote</div></div>
  <div class="paper-actor"><div class="e"><ph-images /></div><div class="l"><b>her album</b> · on her machine</div></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-chip pale"><ph-upload-simple class="pi" /> git push · add your photos</span>
  <span class="paper-dim text-sm"> · </span>
  <span class="paper-chip pale"><ph-download-simple class="pi" /> git pull · grab theirs</span>
</div>

<div v-click class="mt-5 text-center paper-dim">
GitHub isn't Git — it's just the <b>bookshelf</b> where shared albums live
</div>

<div v-click class="mt-4 text-center">
every teammate holds the <b>full album</b> — that's why it's called distributed
</div>

<!--
Narration: Last piece: the team. Your album lives on your machine. The shared album
lives in the cloud. git push — paste your new photos into the shared album. git pull —
grab the photos your teammates added. And GitHub? Not the same thing as Git — it's just
the bookshelf where shared albums live. Here's the beautiful part: every teammate holds
a complete copy of the album. That's why it's called distributed — no single machine
can lose the history.
-->

---
class: paper-deck
layout: center
---

# The decoder ring

<div class="paper-box mt-4 max-w-3xl mx-auto text-sm">
  <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-left">
    <div><ph-camera class="pi paper-orange" /> photograph <span class="paper-dim">= commit</span></div>
    <div><ph-images class="pi paper-orange" /> photo album <span class="paper-dim">= repository</span></div>
    <div><ph-arrow-counter-clockwise class="pi paper-orange" /> flipping back <span class="paper-dim">= checkout</span></div>
    <div><ph-git-branch class="pi paper-orange" /> parallel universe <span class="paper-dim">= branch</span></div>
  </div>
  <div v-click class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
    <div><ph-git-merge class="pi paper-orange" /> universes rejoin <span class="paper-dim">= merge</span></div>
    <div><ph-hand class="pi paper-orange" /> same sentence, two edits <span class="paper-dim">= conflict</span></div>
    <div><ph-upload-simple class="pi paper-orange" /> add your photos <span class="paper-dim">= push</span></div>
    <div><ph-download-simple class="pi paper-orange" /> grab their photos <span class="paper-dim">= pull</span></div>
  </div>
  <div v-click>
    <div class="grid grid-cols-2 gap-x-10 gap-y-2 mt-2 text-left">
      <div><ph-cloud class="pi paper-orange" /> shared album <span class="paper-dim">= remote</span></div>
      <div><ph-notebook class="pi paper-orange" /> git's secret diary <span class="paper-dim">= reflog</span></div>
    </div>
    <div class="text-center paper-dim mt-3 text-xs"><ph-camera class="pi" /> pause &amp; screenshot — the whole video on one card</div>
  </div>
</div>

<!--
Narration: Decoder ring — screenshot as it fills in. A photograph is a commit, the album
is your repository, flipping back is checkout, and a parallel universe is a branch.
(click) Universes rejoining is a merge, the same-sentence fight is a conflict, push adds
your photos, pull grabs theirs. (click) The shared album is the remote — and that last
one, reflog, Git's secret diary… that's the bonus. Stay with me.
-->

---
class: paper-deck
layout: center
---

# The rescue command

<div class="paper-card mx-auto mt-5 text-left paper-mono text-sm" style="max-width: 560px">
  <div class="paper-orange font-bold">$ git reflog</div>
  <div class="paper-dim mt-1">a1b2c3 HEAD@{0}: commit: broke everything</div>
  <div class="paper-dim">d4e5f6 HEAD@{1}: commit: tweak styles</div>
  <div class="paper-rescue">789abc HEAD@{2}: commit: <span class="font-bold">paywall works</span> <span class="paper-orange">← the moment it still worked</span></div>
  <div v-click class="mt-3 font-bold">$ git checkout HEAD@{2}</div>
  <div v-click class="paper-dim mt-1">✓ back in time — <span class="paper-orange">even "deleted" commits stay in the album ~90 days</span></div>
</div>

<div v-click class="mt-7 text-center">
  <span class="paper-pill">lost work tonight? git reflog — the 2 a.m. story ends here</span>
</div>

<!--
Narration (BONUS — ~50s): One more for the people who stayed — because here's the
question that haunted the 2 a.m. story: what if you delete a commit? Type git reflog.
Git's secret diary: every single state your project has EVER been in — even ones you
"deleted." Find the moment it still worked… check it out… and you're back, because
deleted commits aren't really deleted — they stay in the album for about ninety days.
Git is the most forgiving software you own. Lost work tonight? git reflog. The 2 a.m.
story ends here.
-->

---
class: paper-deck
layout: center
---

<div class="text-center">
  <div class="paper-pipe gap-3">
    <div class="paper-actor"><div class="e"><ph-camera /></div><div class="l">photograph it</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor hot"><div class="e"><ph-images /></div><div class="l">the album</div></div>
    <div class="paper-arrow hot"></div>
    <div class="paper-actor"><div class="e"><ph-cloud /></div><div class="l">share it</div></div>
  </div>
  <h1 class="mt-8">Stop copying folders. <span class="paper-orange">Photograph time.</span></h1>
  <div class="paper-dim mt-2">Thanks for watching</div>
  <div v-click class="mt-6">
    <span class="paper-pill"><ph-chat-circle class="pi" /> which tech mystery should I explain next?</span>
    <div class="paper-dim text-sm mt-3">next: where your password actually goes — <b>the meat grinder</b> <ph-lock-key class="pi paper-orange" /></div>
  </div>
</div>

<!--
Narration: So stop copying folders. That's what Git really is: a camera, an album,
parallel universes — a time machine for your work. Drop a comment with the tech mystery
I should explain next — I read every one. Like, subscribe — and next time: when you type
a password into a website… where does it actually GO? The meat grinder. See you there.
-->
