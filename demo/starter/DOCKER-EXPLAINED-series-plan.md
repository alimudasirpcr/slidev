# Plan: Docker Explained — 12-Episode Video Series (port-deck theme)

## Context

The user has a Slidev-based YouTube explainer series following the playbook in `EXPLAINED-WITH-A-series-plan.md`. Existing series: the "Explained With a ___" franchise (chalk/paper themes), Math Powers LLMs (glass-deck), and System Design Explained (50 episodes, glass-deck — see `SYSTEM-DESIGN-EXPLAINED-series-plan.md`, the structural template this plan copies).

This is a NEW, self-contained series: **Docker Explained**, a **beginner, concept-first** arc that takes a viewer from "what even is a container?" to "I can read a Compose file and know what's happening." It uses ONE world for all 12 episodes — a **shipping port / freight terminal** — carried by a brand-new dedicated visual theme, **`.port-deck` ("Cargo Port")**, NOT glass/chalk/paper/slate. Concept-first means: heavy metaphor and mental models, light hands-on; every episode still ends with a short real-terminal bonus (the franchise signature), but the spine is "understand the idea," not "follow these commands."

The shipping container is the perfect spine: it's literally where Docker's name and whale-stacking-boxes logo come from. Standardized steel boxes revolutionized global trade by making cargo portable across any ship, crane, and port — exactly Docker's pitch for software. The whole 12-episode arc maps cleanly onto one port.

This plan defines the complete series spec — format rules, analogy rules, aesthetics, file conventions, and all 12 episode specifications — following the exact playbook used by System Design Explained.

---

## Format (non-negotiables, from the retention playbook)

### YouTube retention playbook
- **Hook before title** (~40-50s): show the mystery/demo first, THEN kinetic title reveal (`.port-kinetic` — a crane lifting the title container into frame). Tease strongest segments by number.
- **Agenda with locks**: blur 2 best items + `.port-dim` + 🔒, pay off mid-video ("time to crack open this crate").
- **Progress indicator** (`.port-badge` — a numbered container ID stencil) on every numbered slide.
- **Bridge line** entering the weakest segment.
- **Cheat sheet** near the end — "pause and screenshot this" decoder ring. The cheat sheet IS the full analogy-to-term mapping (the port manifest).
- **Bonus segment** AFTER the cheat sheet (~45-60s) — a live `docker` terminal moment — pushes past 8 min for mid-roll ads.
- **Outro drives comments**: on-screen question + "drop a comment" CTA. Tease next video by name.
- **2-3 mid-video POE pauses** (Predict-Observe-Explain).
- **Each video trailers the next** (the funnel).
- **Myth-bust slide** (1 per video): common misconception debunked with `.hazard-red`.

### Analogy rules
- ONE analogy for the whole SERIES — the shipping port — never mix in another world. Every Docker concept maps to an object at the port.
- Slides carry objects + one-line label max; the **narration JSON does all the explaining**.
- Cheat sheet = the full port-to-Docker mapping on one screen.
- Earlier episodes referenced by analogy callback ("remember the mold from images? Each line in the manifest stamps one more pallet onto it").
- **NO "DK01" / "DK02" / episode-number jargon in narration text or on-screen slide content.** Use plain language: "Video 1 of 12", "Episode 1", "the first video", "next video: Images vs Containers". Internal slugs like `docker-why-containers` are fine for filenames and JSON, but audience-facing content must be human-readable.
- **Beginner discipline:** every Docker term is defined the first time it appears, in port language, before the real word is used. No assumed knowledge from prior episodes beyond what the cheat sheets recap.

### Aesthetics (port-deck — the series look)
- Base: harbor-night navy `#0E1722` + gunmetal panels + a faint manifest/blueprint grid overlay + warm dock-light glow blobs.
- Container palette (the iconic stacked-box colors): rust-red `#B5462F`, harbor-teal `#2E8B8B`, signal-blue `#2D5DA8`, weathered-steel `#8A94A0`.
- Signal colors: `.safety-yellow` `#F2B807` (primary signal / CTA), `.harbor-teal` (secondary), `.hazard-red` `#D7402B` (alert / myth-bust), `.go-green` `#3FA34D` (success / "it works").
- Object library to BUILD (new theme — none of these exist yet):
  - `.port-container` — corrugated steel box, color variants, stencilled ID + tag label on the side (the core object; an image/container).
  - `.port-pallet` — a sealed pallet that stacks; multiple stacked = `.port-stack` (image layers).
  - `.port-mold` — the master stamp/blueprint a container is cast from (image vs container).
  - `.port-manifest` — clipboard/manifest card with line items (Dockerfile, Compose file, cheat sheet).
  - `.port-crane` — gantry crane that lifts containers (kinetic title + lifecycle motion).
  - `.port-ship` — cargo ship / the host (VMs vs containers).
  - `.port-warehouse` — the registry / Docker Hub.
  - `.port-gate` / `.port-gangway` — published-port gate connecting ship to shore (networking).
  - `.port-road` — internal port road with a travelling-dot (container networking links; the pulse element).
  - `.port-tape` — hazard-stripe divider to break the grid.
  - `.port-win` — themed terminal window (`.bar/.dot/.ti/.body`) + syntax tokens `.t-k/.t-f/.t-s/.t-n/.t-c`. Ligatures disabled on `.port-mono`.
  - `.port-stat` — hero stencil number; `.port-badge` — numbered container-ID progress chip.
- Animation: `.port-rise` (entrance), `.port-pulse` (breathing dock light), `.port-kinetic` (crane lifts the title container — ONE per deck), `.crane-lift` (container snaps onto a ship/stack), `.gangway-extend`, `.road-pulse` (travelling dot along a road/conveyor). Keep total motion ≤ 3 moving things per slide.
- Diagrams are styled divs only. NO mermaid. Break the grid 2-3 times per deck with `.port-tape`.

### File conventions
- Deck: `demo/starter/<slug>.md`
- Narration: `demo/starter/<slug>-narration.json`
- Backups: `demo/starter/backups/docker/Docker-Explained_<Title>_v1_<date>.md` + `-narration_v1_<date>.json` + `-style_v1_<date>.css` (all 3 same date). Separate subfolder `docker/` under backups so Docker files don't mix with System Design / Math Powers / Explained-With-A backups.
- Preview: `SLIDEV_ENTRY=./<slug>.md` in `docker-compose.yml`, then `docker compose up -d`.
- Frame validation: `slides + v-clicks = total frames`, verified with node before calling it done.

### Narration JSON format
```json
{
  "title": "Episode Title — Explained With a <Port Object>",
  "subtitle": "Video <XX> of Docker Explained series",
  "note": "Frame-accurate narration. N frames total = X slides + Y v-clicks.",
  "timing_guide": {
    "total_frames": N,
    "per_slide": "S1:4 S2:2 ...",
    "hook_frames": "0-14 (...)",
    "pause_points": "frame 11 (question?), ...",
    "estimated_duration_minutes": X
  },
  "slides": [
    { "index": 0, "label": "S1 base -- Hook: ...", "narration_text": "..." }
  ]
}
```

### Per-episode frontmatter template
```yaml
---
theme: default
title: "<Title> — Explained With a <Port Object>"
class: port-deck
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: 'Inter'
  mono: 'JetBrains Mono'
duration: <X>min
---
```

---

## Section I — The Container Idea (DK01-DK05)

### DK01. Why Containers Exist — Explained With Cargo Before the Box
- **Slug:** `docker-why-containers`
- **Analogy:** A 1950s dock loading loose crates, barrels, and sacks by hand — every shipment packed differently, every port a fresh nightmare — until the standardized steel box arrived.
- **Mapping:** loose mixed cargo=app + its dependencies tangled with the host, dockworkers loading by hand=manual "install these 14 things in this exact order", "this barrel leaks on that ship"="works on my machine", the standardized box=the container (pack once, runs anywhere), any ship/crane/port=any laptop/server/cloud, intermodal=portable across environments
- **Hook:** "Before 1956, shipping a crate across the ocean cost more in dockworker labor than the cargo itself. One standardized steel box cut that cost 25x and rewired global trade. Software just had its 1956 moment — and it's called Docker."
- **Myth-bust:** "Docker did NOT invent containers — Linux had the pieces for years. Docker invented the standardized BOX and the workflow around it. Same as the shipping container: the genius wasn't steel, it was the standard."
- **Cheat sheet:** Old Dock to New Dock — the cost of "no standard"
- **Bonus:** `docker run hello-world` — pull one box, open it, watch it print and vanish.
- **Prerequisites:** None (foundation episode)
- **Frames:** 63 (16 slides + 47 v-clicks), ~8 min — BUILT 2026-06-16 (first port-deck episode)

### DK02. VMs vs Containers — Explained With Ships vs Boxes
- **Slug:** `docker-vms-vs-containers`
- **Analogy:** Giving every shipment its own entire cargo ship (engine, crew, fuel) versus packing shipments as standard boxes that all share ONE ship.
- **Mapping:** virtual machine=a whole dedicated ship per cargo (own engine=own guest OS, own crew=own kernel, own fuel=own RAM/CPU reserved), hypervisor=the shipyard that builds those ships, container=a box that shares the ship, the host kernel=the ship's one engine all boxes share, boot time=minutes to launch a ship vs seconds to drop a box, density=a handful of ships vs hundreds of boxes on one deck, isolation=ship hull (strong, heavy) vs box walls (light, good enough)
- **Hook:** "A virtual machine boots a whole second computer to run one app — like commissioning an entire cargo ship to move a single box. Containers asked: why not just share the ship?"
- **Myth-bust:** "A container is NOT a lightweight VM. A VM virtualizes hardware and runs its own kernel. A container shares the host's kernel and virtualizes nothing — that's why it starts in milliseconds, not minutes."
- **Cheat sheet:** Ship vs Box — weight, boot time, isolation, density
- **Bonus:** `docker run` an image and `time` it (seconds), next to a one-liner showing a VM's multi-minute boot.
- **Prerequisites:** DK01
- **Frames:** 62 (17 slides + 45 v-clicks), ~8 min — BUILT 2026-06-16

### DK03. What a Container Really Is — Explained With a Sealed Cargo Box
- **Slug:** `docker-what-is-a-container`
- **Analogy:** A sealed, opaque steel box on a shared ship: from inside, it looks like you have the whole ship to yourself; from outside, it's just one labelled box among many, with a stamped weight limit.
- **Mapping:** the running process=the cargo inside, the opaque walls (can't see other boxes)=namespaces (isolated view of processes/network/filesystem), the stamped weight & size limit=cgroups (CPU/memory caps), sharing the ship's one engine=sharing the host kernel, "it thinks it's alone"=PID 1 inside its own namespace, the manifest tag on the side=the container's name/ID
- **Hook:** "Open a running container and look inside: it sees its own process list, its own network, its own filesystem — it's convinced it's a whole computer. It's actually just ONE process on your machine wearing a blindfold."
- **Myth-bust:** "A container is NOT a tiny computer or a mini-VM. It's an ordinary process on your host, fenced off by two Linux features: namespaces (what it can SEE) and cgroups (what it can USE). Nothing is being emulated."
- **Cheat sheet:** Box Walls to Namespaces, Weight Limit to cgroups
- **Bonus:** `docker top` / `ps` on the host showing the "containerized" process is just a normal PID on your machine.
- **Prerequisites:** DK02
- **Frames:** 62 (17 slides + 45 v-clicks), ~9 min — BUILT 2026-06-16

### DK04. Images vs Containers — Explained With a Mold and the Boxes It Stamps
- **Slug:** `docker-images-vs-containers`
- **Analogy:** A factory mold (the master template) versus the actual boxes stamped out of it. The mold never changes; you can scribble all over a stamped box, then throw it away and stamp an identical fresh one.
- **Mapping:** image=the read-only mold/blueprint, container=a box stamped from the mold (a running instance), one mold→many boxes=one image→many containers, scribbling on a box=the container's writable layer (changes live only in that box), throwing a box away=`docker rm` (the mold is untouched), `docker run`=stamp a new box from the mold, the mold sits in storage=images live on disk/registry until you run them
- **Hook:** "You run the same image three times and get three containers. Edit a file in one — the other two don't change. The image is a mold; the containers are stamped boxes. Confusing these two is the #1 beginner trap."
- **Myth-bust:** "Changing files inside a running container does NOT change the image. The mold is frozen. Your edits live in that one box and vanish when it's removed — unless you commit a new mold or use a volume (next-next video)."
- **Cheat sheet:** Mold to Image, Stamped Box to Container
- **Bonus:** `docker run -it <img> sh`, create a file, exit, run again — the file is gone. The mold never changed.
- **Prerequisites:** DK03
- **Frames:** 62 (17 slides + 45 v-clicks), ~9 min — BUILT 2026-06-16

### DK05. Image Layers — Explained With Stacked Pallets
- **Slug:** `docker-image-layers`
- **Analogy:** A mold built by stacking sealed pallets, each pallet adding one set of goods. Pallets are shared between molds and re-used, so restacking only the top pallets is fast.
- **Mapping:** image=a stack of read-only pallets, each layer=one sealed pallet, base layer=the bottom pallet (e.g. a Linux base), shared layers=two molds reusing the same bottom pallets (stored once), cache=unchanged pallets are reused on rebuild, the container's writable layer=a thin scribble-sheet laid on top of the stack (copy-on-write), rebuild speed=only re-stack pallets above the change, image size=total height of the stack
- **Hook:** "Pull a second image and it downloads in 2 seconds — even though it's 800MB. Docker already had most of its pallets from the first image. Images aren't blobs; they're stacks of shareable layers, and that's the whole trick behind their speed."
- **Myth-bust:** "Layers are NOT copies. Ten containers from one image don't make ten copies — they share the same read-only pallets and each gets a thin writable sheet on top. Disk usage is a fraction of what beginners expect."
- **Cheat sheet:** Pallet Stack to Layer Cache (base, shared, writable)
- **Bonus:** `docker history <img>` — read the stack of pallets line by line; `docker image ls` shared size.
- **Prerequisites:** DK04
- **Frames:** 65 (16 slides + 49 v-clicks), ~10 min ✅ BUILT

---

## Section II — Building & Shipping (DK06-DK09)

### DK06. The Dockerfile — Explained With a Packing Manifest
- **Slug:** `docker-the-dockerfile`
- **Analogy:** The step-by-step packing manifest the crane crew follows to build the mold — one instruction per line, each adding a pallet to the stack.
- **Mapping:** Dockerfile=the packing manifest, `FROM`=start from a pre-packed base pallet (callback to layers), `RUN`/`COPY`/`ADD`=each instruction stacks one more pallet (a layer), `WORKDIR`/`ENV`=setup notes on the manifest, `CMD`/`ENTRYPOINT`=the "what to do when the box is opened" instruction, build=the crew following the manifest top to bottom to cast the mold, instruction order=why putting changing steps last keeps the cache warm (callback DK05)
- **Hook:** "A Dockerfile is twelve lines of plain text. Yet those twelve lines can rebuild your entire app — same OS, same libraries, same versions — on any machine on Earth. It's not code. It's a packing manifest a robot follows."
- **Myth-bust:** "Each line in a Dockerfile is NOT free. Every instruction stacks a new pallet (layer). Order matters: put the stuff that rarely changes first, so the cache survives — get it backwards and every build re-stacks everything."
- **Cheat sheet:** Manifest Lines to Dockerfile Instructions (FROM/COPY/RUN/CMD)
- **Bonus:** A real 6-line Dockerfile in `.port-win`, `docker build -t myapp .`, watch each line become a layer.
- **Prerequisites:** DK05
- **Frames:** 96 (21 slides + 75 v-clicks), ~15 min ✅ BUILT

### DK07. Build, Run, Ship — Explained With the Port Workflow
- **Slug:** `docker-build-run-ship`
- **Analogy:** A day at the port: cast the mold from the manifest (build), drop a box onto the ship and open it (run), then send molds off to the central warehouse (ship/push) — with a crane operator doing all the actual lifting on your spoken orders.
- **Mapping:** `docker build`=crew casts the mold from the manifest, `docker run`=crane drops a box on the ship and opens it (image→container, callback DK04), `docker ps`=the manifest of boxes currently on deck, `docker stop`/`rm`=lift a box off and scrap it, `docker push`/`pull`=send/fetch molds to the warehouse (teaser DK08), the Docker daemon=the crane operator who does the lifting, the Docker CLI=you shouting orders from the dock, the client-daemon split=you never touch the crane yourself
- **Hook:** "build, run, push — three words that cover 90% of everything you'll ever do with Docker. The other 10% is just these three with extra flags. Let's walk one box through the entire port, start to finish."
- **Myth-bust:** "When you type `docker run`, YOU don't run anything. The CLI just radios the order to a background daemon — the crane operator — which does the work. That's why Docker can run containers on a remote machine you've never logged into."
- **Cheat sheet:** Port Operations to Docker Commands (build/run/ps/stop/push)
- **Bonus:** Full live loop: `build` → `run` → `ps` → `stop` → `rm`, one box through its whole life.
- **Prerequisites:** DK06
- **Frames:** 93 (19 slides + 74 v-clicks), ~15 min ✅ BUILT

### DK08. Registries & Docker Hub — Explained With a Central Warehouse
- **Slug:** `docker-registries-hub`
- **Analogy:** A giant shared port warehouse where everyone stores and fetches molds. Crates wear stencilled version labels so you grab the exact one you mean.
- **Mapping:** registry=the warehouse that stores images, Docker Hub=the big public warehouse everyone shares, `docker push`=ship your mold to the warehouse, `docker pull`=order a mold down from the warehouse, image name=which shelf (`nginx`, `yourname/app`), tag=the stencilled version label on the crate (`:1.2`, `:latest`), `latest`=just the DEFAULT label, not "newest", private registry=your company's locked warehouse, official images=warehouse-verified crates
- **Hook:** "You write `docker run nginx` and a production-grade web server appears in two seconds. You didn't build it — you ordered it from a warehouse holding millions of pre-packed molds, shared by the whole planet. That warehouse is a registry."
- **Myth-bust:** "`:latest` does NOT mean the newest version. It's just the default label Docker uses when you don't specify one. Pull `:latest` today and tomorrow and you can silently get two different images — always pin a real tag in production."
- **Cheat sheet:** Warehouse to Registry (push/pull/tag/latest)
- **Bonus:** `docker pull nginx:1.27`, `docker tag`, `docker push` to a free Docker Hub repo — watch the crate land on the shelf.
- **Prerequisites:** DK07
- **Frames:** 91 (21 slides + 70 v-clicks), ~15 min ✅ BUILT

### DK09. Volumes & Persistent Data — Explained With a Dockside Warehouse
- **Slug:** `docker-volumes-data`
- **Analogy:** Cargo written on the box itself gets scrapped with the box. To keep cargo, you store it in a separate dockside warehouse the box plugs into — the warehouse outlives any box.
- **Mapping:** container's writable layer=scribbles on the box (gone when the box is scrapped — callback DK04), volume=a dockside warehouse that persists independently, named volume=a labelled warehouse Docker manages, bind mount=a direct conveyor to one of YOUR own buildings (a host folder), `-v`/`--mount`=plugging the box into the warehouse, ephemeral=boxes are disposable by design, why databases need volumes=a database that loses its warehouse on restart is useless
- **Hook:** "Run a database in a container, add a thousand rows, restart the container — and they're all gone. This terrifies every beginner. It's not a bug. Containers are designed to be disposable boxes; your data has to live somewhere the box doesn't."
- **Myth-bust:** "Stopping a container does NOT delete your data — but REMOVING it does, if the data lived inside the box. Persistent data must sit in a volume (the dockside warehouse), which survives the box being scrapped and re-stamped."
- **Cheat sheet:** Box Scribbles vs Dockside Warehouse (ephemeral / volume / bind mount)
- **Bonus:** `docker run -v data:/var/lib/...`, write data, `rm` the container, run a fresh one on the same volume — data's still there.
- **Prerequisites:** DK04, DK07
- **Frames:** 80 (20 slides + 60 v-clicks), ~14 min ✅ BUILT

---

## Section III — Connecting It All (DK10-DK12)

### DK10. Container Networking — Explained With the Port's Road System
- **Slug:** `docker-networking`
- **Analogy:** Boxes on the deck talk to each other over the port's private internal road system, each with its own address; the outside city only reaches a box through an official gate.
- **Mapping:** docker network=the port's private road system, each container's IP=its address on the internal road, container name=DNS (boxes find each other by name, not number), bridge network=the default internal road all boxes share, isolated networks=separate fenced roads (boxes can't reach each other), published port (`-p 8080:80`)=the official gate/gangway connecting a box to the outside city, exposed vs published=a door that exists vs a door the public can use, host networking=parking the box right on the public street
- **Hook:** "Your web container needs to reach your database container. They're on the same laptop — but by default they can't see each other unless they share a road, and the outside world can't reach EITHER until you open a gate. Container networking is just roads and gates."
- **Myth-bust:** "`EXPOSE` in a Dockerfile does NOT open a port to the world — it's just documentation, a door that exists on paper. Only `-p` / publishing actually builds the gangway from the outside city to the box."
- **Cheat sheet:** Roads & Gates to Docker Networking (bridge / name-DNS / -p publish)
- **Bonus:** Two containers on one user-defined network pinging each other by NAME; then `-p` to reach one from your browser.
- **Prerequisites:** DK07, DK03
- **Frames:** 81 (21 slides + 60 v-clicks), ~14 min ✅ BUILT

### DK11. Docker Compose — Explained With a Fleet Manifest
- **Slug:** `docker-compose`
- **Analogy:** One box is rarely enough — a real app is a convoy (web + database + cache). Instead of ordering each box by hand, you write ONE fleet manifest describing the whole convoy and launch it with a single command.
- **Mapping:** `docker-compose.yml`=the fleet manifest, each service=one type of box in the convoy (web/db/cache), `docker compose up`=launch the whole fleet wired together, the shared network=Compose puts the whole fleet on one road automatically (callback DK10), volumes in Compose=each box's dockside warehouse declared in the manifest (callback DK09), `depends_on`=loading order, environment=config stencilled on each box, `docker compose down`=lift the whole fleet off at once, declarative=you describe the END STATE, not the steps
- **Hook:** "A real app isn't one container — it's a web server, a database, and a cache that all have to find each other and start in the right order. Running that by hand is six commands and a headache. Compose turns it into one file and one word: `up`."
- **Myth-bust:** "Docker Compose is NOT a different tool that replaces Docker, and it's NOT for production scaling. It's a convenience layer: one YAML manifest so you stop typing ten `docker run` commands by hand. Real multi-machine scaling is orchestration — the next video."
- **Cheat sheet:** Fleet Manifest to Compose (services / up / down / shared network)
- **Bonus:** A 15-line `docker-compose.yml` (web + db) in `.port-win`, `docker compose up` — a whole stack online in one command.
- **Prerequisites:** DK07, DK09, DK10
- **Frames:** 81 (19 slides + 62 v-clicks), ~14 min ✅ BUILT

### DK12. From One Box to a Fleet — Explained With a Whole Shipping Line (Docker → Kubernetes)
- **Slug:** `docker-to-orchestration`
- **Analogy:** Compose runs one port. A global shipping LINE runs hundreds of ports, reroutes around storms, and auto-replaces boxes that fall overboard — that coordination layer is orchestration (Kubernetes).
- **Mapping:** one host with Compose=a single port, orchestration=the shipping-line HQ coordinating many ports/ships (Kubernetes), scheduling=deciding which ship each box rides, self-healing=auto-replacing a box that goes overboard (a crashed container), scaling=adding more identical boxes when demand spikes, load across ships=spreading boxes over many machines (callback to "ships" DK02), "you've outgrown one port"=when Compose stops being enough, the recap=the whole port mental model in one frame
- **Hook:** "Everything so far runs on ONE machine. But Netflix doesn't run on one machine — it runs thousands of containers across thousands of servers, replacing crashed ones automatically. The port you've learned is real. Now picture a thousand of them, coordinated. That's where Docker hands off to Kubernetes."
- **Myth-bust:** "Kubernetes does NOT replace Docker — it ORCHESTRATES containers across many machines. Docker still packs and runs the boxes; Kubernetes is the shipping line deciding where they go and what to do when one sinks. You learn Docker first for a reason."
- **Cheat sheet:** THE GRAND RECAP — the entire port in one frame (box=container, mold=image, pallets=layers, manifest=Dockerfile, warehouse=registry, dockside warehouse=volume, roads/gates=networking, fleet manifest=Compose, shipping line=orchestration)
- **Bonus:** `docker compose up` scaled (`--scale web=3`) to tease "now imagine this across 100 machines, healing itself" → series-finale CTA.
- **Prerequisites:** DK11 (capstone — pulls every prior episode together)
- **Frames:** 81 (19 slides + 62 v-clicks), ~14 min ✅ BUILT

---

## Series branding

- **Umbrella:** **"Docker Explained"** — consistent thumbnail format (one stencilled shipping container on a harbor-night background with a safety-yellow accent), recognizable franchise, every cheat sheet is a shareable port manifest.
- **Episode numbering:** Video 1 through 12, shown as a container-ID stencil in `.port-badge` on every numbered slide (internal slugs `docker-*`; audience-facing = "Video N of 12").
- **Cross-link:** every outro seeds the next episode's comments. Earlier episodes referenced by analogy callback within the one port world.
- **Thread callbacks:**
  - DK04 → DK05 ("the mold isn't one block — it's a stack of pallets")
  - DK05 → DK06 ("each manifest line stacks one more pallet onto the mold")
  - DK04 → DK09 ("scribbles on the box vanish — the dockside warehouse doesn't")
  - DK07 → DK08 ("the box we built now ships off to the warehouse")
  - DK10 → DK11 ("Compose puts the whole fleet on one road for free")
  - DK02 → DK12 ("remember the ships? Now imagine a thousand of them, coordinated")

## Dependency graph (recommended watch order)

```
DK01 Why Containers Exist
  └─ DK02 VMs vs Containers
      └─ DK03 What a Container Really Is
          └─ DK04 Images vs Containers
              ├─ DK05 Image Layers
              │   └─ DK06 The Dockerfile
              │       └─ DK07 Build, Run, Ship
              │           ├─ DK08 Registries & Docker Hub
              │           ├─ DK09 Volumes & Persistent Data
              │           └─ DK10 Container Networking
              │               └─ DK11 Docker Compose
              │                   └─ DK12 Docker → Orchestration
              └─ DK09 Volumes (also needs DK04)

Linear arc: DK01 → DK12 is the intended binge order; each builds on the last.
Standalone-friendly entry points for search traffic: DK02 (VMs vs Containers)
and DK04 (Images vs Containers) are the highest-volume "I'm confused" queries.
```

## Master episode list

| # | Title | Slug | Section | Frames | ~Min |
|---|-------|------|---------|--------|------|
| DK01 | Why Containers Exist — Cargo Before the Box ✅ | `docker-why-containers` | I | 63 | 8 |
| DK02 | VMs vs Containers — Ships vs Boxes ✅ | `docker-vms-vs-containers` | I | 62 | 8 |
| DK03 | What a Container Really Is — Sealed Cargo Box ✅ | `docker-what-is-a-container` | I | 62 | 9 |
| DK04 | Images vs Containers — Mold and the Boxes ✅ | `docker-images-vs-containers` | I | 62 | 9 |
| DK05 | Image Layers — Stacked Pallets ✅ | `docker-image-layers` | I | 65 | 10 |
| DK06 | The Dockerfile — Packing Manifest ✅ | `docker-the-dockerfile` | II | 96 | 15 |
| DK07 | Build, Run, Ship — The Port Workflow ✅ | `docker-build-run-ship` | II | 93 | 15 |
| DK08 | Registries & Docker Hub — Central Warehouse ✅ | `docker-registries-hub` | II | 91 | 15 |
| DK09 | Volumes & Persistent Data — Dockside Warehouse ✅ | `docker-volumes-data` | II | 80 | 14 |
| DK10 | Container Networking — Port's Road System ✅ | `docker-networking` | III | 81 | 14 |
| DK11 | Docker Compose — Fleet Manifest ✅ | `docker-compose` | III | 81 | 14 |
| DK12 | Docker → Orchestration — Whole Shipping Line ✅ | `docker-to-orchestration` | III | 81 | 14 |
| | | | **Total (ALL 12 BUILT ✅)** | **917** | **~155** |

---

## Implementation order

**Step 0 (do FIRST — new theme):** Build the `.port-deck` theme CSS in `style.css` and a `port-demo.md` sampler (same pattern as `chalk-demo.md` / `glass-demo.md` / `slate-demo.md`). Catalogue every new `.port-*` object in `theme/THEME-REFERENCE.md`. No episode is built until the theme + sampler are reviewed and approved.

Then build in episode order (DK01 → DK12). Each episode:
1. Write the `.md` deck following the format non-negotiables
2. Validate: `slides + v-clicks = total frames` (node script)
3. Write the `-narration.json` matching frame-for-frame
4. Preview: `SLIDEV_ENTRY=./<slug>.md` in `docker-compose.yml`, `docker compose up -d`
5. Export: `slidev export ./<slug>.md --with-clicks`
6. Backup: `backups/docker/Docker-Explained_<Title>_v1_<date>.md` + `-narration_v1_<date>.json` + `-style_v1_<date>.css` (separate `docker/` subfolder)

### Critical reference files
- `demo/starter/EXPLAINED-WITH-A-series-plan.md` — canonical playbook
- `demo/starter/SYSTEM-DESIGN-EXPLAINED-series-plan.md` — structural template this plan copies
- `demo/starter/theme/THEME-REFERENCE.md` — theme + object catalogue (add `.port-*` here)
- `demo/starter/style.css` — where `.port-deck` CSS will live
- `demo/starter/glass-demo.md` — best existing demo-sampler pattern to mirror for `port-demo.md`

### Lessons carried over (apply to every episode)
1. **No mixed v-clicks**: Never mix auto `v-click` with named `v-click="1"` on the same slide. Auto only, or named only.
2. **Verify every claim**: Numbers (image sizes, boot times, the 1956 cost figure) hand-checked before they go on screen.
3. **One real demo per deck**: the post-cheat-sheet bonus is always a genuine `docker` terminal moment, never a mock.
4. **Frame counts**: Frontmatter `slides + v-clicks = total frames` must match actual count. Verify with node.
5. **Badge numbering**: Include "Video N of 12" badge in outro.
6. **POE pauses**: 2-3 Predict-Observe-Explain pauses per deck, documented in narration JSON `timing_guide.pause_points`.
7. **Narration JSON**: Must match frame-for-frame. Every frame gets one entry with `index`, `label`, `narration_text`.
8. **Beginner discipline**: define each Docker term in port language before using the real word — no assumed prior knowledge.

---

## Verification

For each episode:
1. Count slides and v-clicks in the `.md` file → must match frontmatter totals
2. Count entries in `-narration.json` → must equal `slides + v-clicks`
3. Verify 2-3 POE pause points in `timing_guide.pause_points`
4. Verify agenda has 2 locked items (`.port-dim` + 🔒)
5. Verify ONE kinetic type moment (`.port-kinetic` crane lift) on title reveal
6. Verify ONE myth-bust slide (`.hazard-red` emphasis)
7. Verify cheat sheet slide (port-to-Docker mapping manifest)
8. Verify bonus segment AFTER cheat sheet (real `docker` terminal moment)
9. Verify outro drives comments + teases next video
10. Spot-check: no mixed auto/named `v-click` on any slide
11. Verify `.port-badge` progress indicator on every numbered slide
12. Verify ONE analogy — the port — never mixed with another world
