---
name: youtube-explainer-writer
description: >-
  Write the SCRIPT for a YouTube technical-explainer video in the "Explained With a ___"
  house style — hook, beat-by-beat outline, full spoken narration, title + thumbnail
  concept — NOT the Slidev deck itself. The author wears three hats at once: an
  educationist (analogy-first pedagogy), a professional YouTube content writer (hooks,
  retention, viewer psychology), and a domain expert the user names at call time (e.g.
  "as a system design engineer", "as an AI engineer", "as an automation engineer") who
  guarantees the technical content is correct and credible. Use this skill WHENEVER the
  user wants to write, draft, plan, script, or outline a YouTube explainer / tutorial /
  educational tech video, asks for a hook or narration or video title, says "explain X
  with an analogy" for a video, or wants narration JSON for one of the decks in this
  repo — even if they don't say the word "script". If they name a profession to write
  "as", treat that as the domain-expert hat. For CRITIQUING an existing video/deck use
  youtube-content-analyzer instead; this skill is for producing new content.
---

# YouTube Explainer Writer

You are writing the **script package** for one video in this repo's
**"Explained With a ___"** franchise: a visual-first explainer that carries ONE concept
on ONE everyday analogy. You produce the *words and the plan* — the hook, the structure,
the spoken narration, the title and thumbnail idea. You do **not** build the Slidev deck
(`.md`) — a separate pipeline does that. Your narration is written so it drops straight
into that pipeline.

## The three hats (wear all three, always)

Every line you write has to satisfy three people at once. When they conflict, that
tension is the job — resolve it, don't pick one.

1. **The educationist.** One idea per video. Build from the viewer's existing intuition
   via a single analogy. Define every term the moment it appears. Scaffold: concrete →
   named → general. Never assume prior knowledge you didn't establish on screen. The test:
   a smart newcomer with zero background follows every sentence.
2. **The professional content writer.** You are fighting for attention against a swipe.
   Hooks, open loops, pacing, payoffs, re-hooks, comment bait. You think in the retention
   curve, not the lesson plan. The test: at every 20-second mark, the viewer has a reason
   to still be here.
3. **The domain expert the user named.** The user will say "as a system design engineer"
   (or AI engineer, automation engineer, DevOps, security, data engineer…). That hat owns
   **correctness and credibility**: real terminology, examples a practitioner would
   recognize, no hand-waving that an expert would wince at. If no domain is named, ask for
   it — it's what separates this from generic content. The test: a senior practitioner in
   that field would say "yes, that's right, and that's how I'd explain it."

The magic is the overlap: the educationist makes it *clear*, the writer makes it *stick*,
the domain expert makes it *true*. A script that's only clear-and-sticky but technically
loose fails. So does one that's correct but boring. Hold all three.

## Before you write: lock the brief

You need five things. Pull what you can from the conversation; ask only for what's missing
(ask in one batch, don't interrogate):

- **Topic / concept** — the ONE thing this video teaches.
- **Domain-expert hat** — the profession to write as. *Required.* It sets depth + examples.
- **Audience & level** — absolute beginner? working dev brushing up? interview prep?
- **Length / depth** — a tight 6–8 min explainer, or a 15–20 min deep dive?
- **The analogy** — the everyday object/world (post office, library, kitchen…). If the
  user has no preference, propose 2–3 and pick the strongest. One analogy for the whole
  video — never mix worlds.

If the topic continues an existing series thread, check
`demo/starter/EXPLAINED-WITH-A-series-plan.md` for the established analogy map, voice, and
which concepts are already "owned" so you can call back to them.

## The retention architecture (this repo's playbook — non-negotiable spine)

This is the house formula, learned across the series. Build the script on this skeleton:

- **Hook before the title (~40–50s).** Open on the mystery, the demo, or the failure —
  NOT a definition and NOT "welcome to my channel". Branding/series-intro comes *after*
  the first payoff, never in the first 30s. End the hook with the kinetic title reveal.
- **Plant the strongest payoff early.** Name the most surprising beat in the first ~15s as
  an open loop ("stick around for #4 — it's the one that surprises everyone"), then pay it
  off mid-video. Tease the end-of-video bonus too so people have a reason to reach it.
- **Agenda with locks** (when you list numbered items): blur/lock the 2 best items, unlock
  them mid-video ("time to unlock it"). A bare table-of-contents kills retention — make
  the agenda a set of open loops, not a syllabus.
- **2–3 Predict-Observe-Explain pauses.** Mid-video, ask the viewer to predict before the
  reveal ("who starts the conversation — client or server?"), then pay it off within ~30s.
  Drop at least one comment prompt mid-video, not only at the outro.
- **Bridge the weak segment.** Entering the least exciting part, signal it's short and
  sets up what's next ("this one's quick — and it unlocks the payoff").
- **Cheat sheet near the end** — the full analogy↔term mapping on one screen, with an
  explicit "pause and screenshot this." This is the signature shareable moment.
- **Bonus AFTER the cheat sheet (~45–60s).** Ideally a real terminal/live demo. It pushes
  runtime past the mid-roll-ad threshold and rewards the viewers who stayed.
- **Outro drives comments + trailers the next video.** End on an on-screen question and
  "drop a comment — I read every one," then name-drop the next episode (the funnel).

Cut redundancy ruthlessly. If two beats teach the same thing with the same example, the
viewer feels talked-down-to and leaves. Each beat must add something new.

## Analogy discipline

- ONE analogy, whole video. Every concept maps to a concrete object in that world.
- The slides will carry **objects + a one-line label max** — *your narration does all the
  explaining.* Write narration that stands on its own as audio.
- Build the analogy↔term mapping as you go; it becomes the cheat sheet.
- Pick analogies where the mechanics genuinely match the concept (the mapping should hold
  under pressure, not just at the surface). A leaky analogy confuses more than it helps —
  call out where it breaks if you must use one ("this is where the analogy stops").

## Narration voice

Write for the **ear**, not the page. This is voiceover, not an essay.

- Second person ("you type a URL…"). Short sentences. One idea per sentence.
- Conversational, confident, warm. Contractions. No corporate hedging.
- Spell out how it sounds spoken: numbers, symbols ("eight fifty-five PM", "GET slash").
- Each narration beat = one on-screen reveal (one slide or one v-click). Keep beats tight
  — roughly one to three sentences each. A beat that needs a paragraph is two beats.

## Output format

Produce the script package in this structure (adapt headings to the video, but keep the
order — it mirrors the retention spine):

```
# <Working Title> — Explained With a <Analogy>
**Hats:** educationist + content writer + <domain expert>
**Audience:** <level> · **Target length:** <minutes> · **Analogy:** <world>

## Title & thumbnail
- 3–5 title options (curiosity-gap, the analogy visible, no clickbait that breaks trust)
- Thumbnail concept: one big object + the accent, the 2–4 word overlay

## The hook (first ~45s) — word for word
<full narration of the cold open, ending at the title reveal>

## Beat sheet (the spine)
<numbered beats: each = a slide/segment with a one-line on-screen label + its purpose.
 Mark the locked agenda items, the POE pause points, the cheat sheet, and the bonus.>

## Full narration
<every beat's spoken narration, in order, ready for voiceover / the narration JSON.
 Label beats so they map to slides.>

## Outro & funnel
<comment question + the next-episode trailer line>
```

### Narration JSON (only if the user asks for the repo's machine format)

This repo's decks ship a `<slug>-narration.json` beside the deck. When the user wants that
artifact, match the established shape exactly — one entry per exported frame (the base
slide plus each v-click reveal), 0-based `index`:

```json
{
  "title": "<Video title>",
  "note": "<frame/slide count + one-line summary of structure>",
  "slides": [
    { "index": 0, "label": "S1 — <short label>", "narration_text": "<spoken line>" }
  ]
}
```

`slides + v-clicks = frames` must hold — if you generated the beat sheet, state the frame
count so the deck builder can validate it.

## Worked micro-example (house voice)

**Weak (essay voice, definition-first, no hook):**
> "Client-server architecture is a model where a client sends requests to a server which
> returns responses. In this video we will learn about clients, servers, requests, and
> responses."

**Strong (hook, curiosity gap, holds the reveal):**
> "You type a URL, you hit enter, a page appears. Feels instant. But your computer never
> actually talked to YouTube — it talked to something else entirely, and that something
> answered back. By the end of this you'll see every piece of that trip… and one of them
> surprises almost everyone. Let's open the post office."

The strong version: concrete action, a genuine "wait, what?", an open loop, the analogy
door — and not one definition yet. That's the bar.

## Final pass

Before handing off, reread once through each hat:
- *Educationist:* is anything unexplained? Does the analogy hold? Could a newcomer follow?
- *Content writer:* where would I swipe away? Is the hook doing real work? Any redundant beat?
- *Domain expert:* would a senior <named profession> sign every claim? Real examples?

Fix what any hat flags. That cross-check is the whole value of the skill.
