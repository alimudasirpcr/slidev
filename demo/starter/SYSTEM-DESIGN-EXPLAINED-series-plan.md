# Plan: System Design Explained — 50-Episode Video Series (glass-deck theme)

## Context

The user has a Slidev-based YouTube explainer series following the playbook in `EXPLAINED-WITH-A-series-plan.md`. The Math Powers LLMs series (7 episodes, glass-deck theme) is complete. The user wants a NEW series covering 50 System Design topics across 5 sections, using the same glass-deck theme and playbook format. The topics were provided by the user, organized into:

- **I. Basic Concepts** (10 topics) — fundamentals every system designer needs
- **II. Advanced Concepts** (10 topics) — distributed systems concepts building on Section I
- **III. Database Concepts** (10 topics) — data storage deep-dives
- **IV. Basic Interview Questions** (10 topics) — classic SD interview problems
- **V. Advanced Interview Questions** (10 topics) — complex system design problems

This plan defines the complete series spec — format rules, analogy rules, aesthetics, file conventions, and all 50 episode specifications — following the exact playbook used by Math Powers LLMs.

---

## Format (non-negotiables, from the retention playbook)

### YouTube retention playbook
- **Hook before title** (~40-50s): show the mystery/demo first, THEN kinetic title reveal (`.glass-kinetic`). Tease strongest segments by number.
- **Agenda with locks**: blur 2 best items + `.glass-dim` + 🔒, pay off mid-video ("time to unlock it").
- **Progress indicator** (`.glass-badge`) on every numbered slide.
- **Bridge line** entering the weakest segment.
- **Cheat sheet** near the end — "pause and screenshot this" decoder ring. The cheat sheet IS the full analogy-to-term mapping.
- **Bonus segment** AFTER the cheat sheet (~45-60s) — pushes past 8 min for mid-roll ads.
- **Outro drives comments**: on-screen question + "drop a comment" CTA. Tease next video by name.
- **2-3 mid-video POE pauses** (Predict-Observe-Explain).
- **Each video trailers the next** (the funnel).
- **Myth-bust slide** (1 per video): common misconception debunked with `.neon-pink`.

### Analogy rules
- ONE analogy per video — never mix. Every concept maps to an object in that world.
- Slides carry objects + one-line label max; the **narration JSON does all the explaining**.
- Cheat sheet = the full analogy-to-term mapping on one screen.
- Earlier episodes referenced by analogy callback ("remember the coat check from hashing? Same ring — but now we're placing shards").
- **NO "SD01" / "SD02" / episode number jargon in narration text or on-screen slide content.** Use plain language: "Video 1 of 50", "Episode 1", "the first video", "next video: Latency vs Throughput". Never say "SD01" or "SD number" where the viewer can see or hear it. Internal slugs like `sd-client-server` are fine for filenames and JSON, but the audience-facing content must be human-readable.

### Aesthetics (glass-deck — the series look)
- Base: deep-space `#0B0F1A` + neon glow blobs + blueprint grid overlay + frosted glass panels.
- Primary signal: `.neon-cyan`, secondary: `.neon-violet`, alert: `.neon-pink`, success: `.neon-lime`.
- Frosted panels: `.glass-card` (`.cyan/.violet/.pink`) — ONE neon-edged card per slide.
- Diagrams: `.glass-flow` + `.glass-actor` + `.neon-line` with `<span class="pulse">`. NO mermaid.
- Code: `.glass-win` (`.bar/.dot/.ti/.body`) + syntax tokens `.t-k/.t-f/.t-s/.t-n/.t-c`. Ligatures disabled on `.glass-mono`.
- Stats: `.glass-stat` (hero gradient number), `.glass-badge` (numbered circle).
- Animation: `.glass-rise` (entrance), `.neon-pulse` (breathing glow), `.glass-kinetic` (title reveal — ONE per deck), `.vector-transform`, `.equation-build` (`.term1-.term5`), `.cell-pop`, `.neon-line.rev`.
- Grids: `.matrix-grid` (`--cols`) + `.mtx-cell` (`.sm/.cyan/.lime/.violet/.gold/.dim`) + `.mtx-label`.
- Binary: `.ev-bit` (`.o/.z`) for encoding/bits.
- Break the grid 2-3 times per deck.
- Keep total motion ≤ 3 moving things per slide.

### File conventions
- Deck: `demo/starter/<slug>.md`
- Narration: `demo/starter/<slug>-narration.json`
- Backups: `demo/starter/backups/system-design/System-Design-Explained_<Title>_v1_<date>.md` + `-narration_v1_<date>.json` + `-style_v1_<date>.css` (all 3 same date). Separate subfolder `system-design/` under backups so System Design files don't mix with Math Powers LLMs or Explained-With-A backups.
- Preview: `SLIDEV_ENTRY=./<slug>.md` in `docker-compose.yml`, then `docker compose up -d`.
- Frame validation: `slides + v-clicks = total frames`, verified with node before calling it done.

### Narration JSON format
```json
{
  "title": "Episode Title — Explained With a <Analogy>",
  "subtitle": "SD<XX> of System Design Explained series",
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
title: "<Title> — Explained With a <Analogy>"
class: glass-deck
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

## Section I — Basic Concepts (SD01-SD10)

### SD01. Client-Server Architecture — Explained With a Post Office
- **Slug:** `sd-client-server`
- **Analogy:** A post office where senders and receivers never meet directly.
- **Mapping:** client=letter sender, server=sorting facility, request=outgoing letter, response=return letter, network=mail routes, IP address=mailing address, port=department number, DNS=address book
- **Hook:** "You type a URL and a video appears. But your computer never talked to 'YouTube' — it talked to a sorting facility that answered back."
- **Myth-bust:** "The server doesn't push data to you — it sits there doing nothing until a letter arrives."
- **Cheat sheet:** Post Office to Protocol mapping
- **Bonus:** `curl -v` a real URL, watch request/response in `.glass-win`
- **Prerequisites:** None (foundation episode)
- **Frames:** 85 (12 slides + 73 v-clicks), ~10 min

### SD02. Latency vs Throughput — Explained With a Highway
- **Slug:** `sd-latency-throughput`
- **Analogy:** A highway where one car's travel time tells you nothing about total cars per hour.
- **Mapping:** latency=one car's door-to-door time, throughput=cars per hour, bandwidth=number of lanes, congestion=traffic jam, optimization=carpool lane vs more lanes, pipelining=cars spaced evenly, tail latency=slowest 1% (p99)
- **Hook:** "A highway where every car arrives in 10 min, but only 10 cars/hour. Or cars take an hour, but 10,000/hour make it. Which is 'fast'?"
- **Myth-bust:** "Low latency does NOT mean high throughput. A Ferrari is low-latency; a freight train is high-throughput."
- **Cheat sheet:** Highway to System Metrics mapping
- **Bonus:** p50 vs p95 vs p99 latency on `.matrix-grid` with `.cell-pop`
- **Prerequisites:** SD01
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD03. Availability — Explained With a Hospital
- **Slug:** `sd-availability`
- **Analogy:** A hospital that must stay open 24/7 because patients don't schedule emergencies.
- **Mapping:** availability=hospital doors staying open, SLA=posted guarantee, 99.9%=8.7h downtime/yr, 99.99%=52 min, redundancy=backup generator, failover=shift handover, downtime=doors closed, MTTR=how fast doors reopen
- **Hook:** "99% uptime = 3.6 days of closed doors per year. 99.9%? 8.7 hours. 99.99%? 52 minutes. Every nine you add cuts downtime by 10x."
- **Myth-bust:** "Five nines (99.999%) costs 100x more than four nines. Nobody runs five nines on everything."
- **Cheat sheet:** Hospital to Uptime mapping
- **Bonus:** Calculate downtime from any percentage in `.glass-win`
- **Prerequisites:** SD01
- **Frames:** 80 (11 slides + 69 v-clicks), ~9 min

### SD04. Scalability (Horizontal vs Vertical) — Explained With a Call Center
- **Slug:** `sd-scalability`
- **Analogy:** A call center handling Black Friday — scale up or scale out?
- **Mapping:** vertical=giving one agent a better desk, horizontal=hire more agents, stateless=agents who don't need personal notes, stateful=agents with client history, bottleneck=the one supervisor, load=call volume, capacity=max calls before hold times spike
- **Hook:** "Black Friday. 10 agents. Give each a faster computer, or hire 10 more agents? One scales forever. The other hits a ceiling."
- **Myth-bust:** "Horizontal scaling is NOT always better. Some databases cannot be split across machines."
- **Cheat sheet:** Call Center to Scaling mapping
- **Bonus:** `.glass-flow` of vertical (single server growing) vs horizontal (multiple servers appearing)
- **Prerequisites:** SD01, SD02
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD05. Load Balancing — Explained With a Hotel Front Desk
- **Slug:** `sd-load-balancing`
- **Analogy:** A hotel front desk manager directing guests to available clerks.
- **Mapping:** load balancer=front desk manager, round-robin=next guest to next clerk, least-connections=shortest line, health check=checking if clerk is at station, sticky session=returning guest to same clerk, server pool=all clerks on duty, failover=redirect when clerk leaves, weighted routing=senior clerk handles VIPs
- **Hook:** "Five clerks, one manager directing you. You never choose — the manager does. That manager is the load balancer, and the algorithm decides if your 10,000 users get served or stuck."
- **Myth-bust:** "Round-robin is the simplest algorithm — and the worst for real traffic. Least-connections almost always wins."
- **Cheat sheet:** Front Desk to Load Balancing mapping
- **Bonus:** Live nginx upstream config in `.glass-win`, `curl` to see distribution
- **Prerequisites:** SD01, SD04
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD06. Caching — Explained With a Desk Drawer
- **Slug:** `sd-caching`
- **Analogy:** Your desk drawer, backpack, and basement archive — three levels of closeness.
- **Mapping:** L1=pocket (instant), L2=desk drawer (one reach), L3=filing cabinet (walk), main storage=basement archive, cache hit=found in drawer (`.neon-lime`), cache miss=trip to basement (`.neon-pink`), eviction policy=drawer full—remove what? (LRU), TTL=expiration date, write-through=update drawer AND basement simultaneously
- **Hook:** "Your processor: 1 billion ops/sec. Your memory: 100M feeds/sec. Without caching, your billion-dollar processor starves 90% of the time."
- **Myth-bust:** "'There are only two hard problems in computer science: cache invalidation and naming things.' — Phil Karlton. Stale cache causes more production incidents than almost anything else."
- **Cheat sheet:** Desk Drawer to Cache Hierarchy mapping
- **Bonus:** L1/L2/L3/DRAM access times in `.matrix-grid` with `.cell-pop`
- **Prerequisites:** SD01, SD02
- **Frames:** 95 (13 slides + 82 v-clicks), ~12 min

### SD07. Proxies (Forward & Reverse) — Explained With a Concierge
- **Slug:** `sd-proxies`
- **Analogy:** A hotel concierge who either goes out for you (forward) or manages who comes in (reverse).
- **Mapping:** forward proxy=concierge you send to fetch things (you stay hidden), reverse proxy=front desk directing guests to the right floor, client=guest making request, origin server=actual kitchen behind the desk, anonymity=concierge doesn't tell the store who sent them, caching=concierge remembers what the store had, SSL termination=concierge handles encrypted conversation, load balancing=concierge spreads guests across floors (callback to SD05)
- **Hook:** "Every time you use a VPN at work, you're using a forward proxy. Every time you hit a website, you're hitting a reverse proxy. They sound identical. They're opposites."
- **Myth-bust:** "Forward proxy and reverse proxy are NOT the same thing. One hides YOU from the server. The other hides the SERVER from you."
- **Cheat sheet:** Concierge to Proxy mapping
- **Bonus:** `curl -v` through forward proxy (show `X-Forwarded-For`) and reverse proxy (show `Via`)
- **Prerequisites:** SD01, SD05
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD08. Hashing & Consistent Hashing — Explained With a Coat Check
- **Slug:** `sd-hashing-consistent`
- **Analogy:** A coat check room where the numbering system decides which hook every coat lands on.
- **Mapping:** hash function=coat-check number generator (deterministic), hash table=coat room with numbered hooks, collision=two coats same hook, modulo="hook number = hash % total hooks", rehashing problem=adding hooks means EVERY coat gets a new number, consistent hashing=coats stay at nearby hooks, ring=circular coat rack, virtual nodes=one hook pretending to be multiple
- **Hook:** "100 hooks, perfect system. Add one hook. In naive hashing, EVERY coat moves. In consistent hashing, only ~1/N of the data moves."
- **Myth-bust:** "Consistent hashing does NOT mean 'no data moves.' It means MINIMAL data moves — about 1/N. Naive hashing moves 100%."
- **Cheat sheet:** Coat Check to Hash Ring mapping
- **Bonus:** Hash ring on screen, add 5th node, watch ~25% remap (vs 100% with modulo) in `.matrix-grid`
- **Prerequisites:** SD06, SD04
- **Frames:** 95 (13 slides + 82 v-clicks), ~12 min

### SD09. CAP Theorem — Explained With a Group Chat
- **Slug:** `sd-cap-theorem`
- **Analogy:** A group chat where the network splits and some friends can't reach each other.
- **Mapping:** consistency=everyone sees same messages, availability=group chat always accepts new messages, partition tolerance=chat still works when network splits, CP system=wait for everyone to agree, AP system=post anyway, reconcile later, partition=network split, eventual consistency=groups sync when network heals
- **Hook:** "Group chat. Network splits. Group A keeps posting. Group B keeps posting. Network comes back — whose messages win? You can't have all three."
- **Myth-bust:** "CAP does NOT mean 'pick two and turn off the third.' In real systems, partition tolerance is mandatory. The real choice is: when the network splits, block writes (CP) or accept stale reads (AP)?"
- **Cheat sheet:** Group Chat to CAP mapping
- **Bonus:** 3-node system in `.glass-flow`, partition splits it, show CP vs AP path
- **Prerequisites:** SD03, SD06
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD10. Microservices — Explained With a Food Truck Festival
- **Slug:** `sd-microservices`
- **Analogy:** A food truck festival where each truck does one cuisine, vs one restaurant with a 50-page menu.
- **Mapping:** monolith=one restaurant with 50-page menu, microservice=one truck per cuisine, independence=each truck has its own kitchen, communication=order pass between trucks, service mesh=festival organizer routing, scaling=add more taco trucks not more restaurant, complexity=20 trucks harder to coordinate, data isolation=each truck has own ingredients
- **Hook:** "Amazon's retail site is hundreds of microservices: cart, checkout, search, recommendations, shipping. A taco truck does tacos. It doesn't also make sushi. That's the idea — and the problem."
- **Myth-bust:** "Microservices are NOT always better. A 50-page menu is only a problem when 20 chefs keep bumping into each other. Team of 3? Monolith is faster to build, easier to debug."
- **Cheat sheet:** Food Truck Festival to Microservices mapping
- **Bonus:** Monolith splitting into service mesh in `.glass-flow` with `.glass-actor` nodes and `.neon-line`
- **Prerequisites:** SD01, SD04, SD05, SD06, SD07, SD09
- **Frames:** 95 (13 slides + 82 v-clicks), ~12 min

---

## Section II — Advanced Concepts (SD11-SD20)

### SD11. Rate Limiting — Explained With a Turnstile
- **Slug:** `sd-rate-limiting`
- **Analogy:** A stadium turnstile controlling how many fans enter per minute.
- **Mapping:** rate=fans per minute, token bucket=hand stamps that refill on timer, leaky bucket=water draining at constant rate, fixed window=counting entries this hour only, sliding window=counting entries in last 60s rolling, 429="gate closed come back later", throttling=slowing line down vs rejecting, distributed=multiple gates one counter
- **Hook:** "An API handles 100 req/s. A bot sends 10,000. Without rate limiting, your server is down."
- **Myth-bust:** "Token bucket and leaky bucket are NOT the same. Token bucket allows bursts. Leaky bucket smooths to constant rate."
- **Cheat sheet:** Turnstile to Rate Limiter mapping
- **Prerequisites:** SD05, SD07
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD12. API Gateway — Explained With an Air Traffic Controller
- **Slug:** `sd-api-gateway`
- **Analogy:** An air traffic control tower that every plane talks to before landing.
- **Mapping:** API gateway=control tower, routing=directing each plane to the right runway, rate limiting=holding patterns (callback to SD11), authentication=verifying flight plans, load balancing=distributing landings across runways (callback to SD05), request transformation=translating between aircraft protocols, response caching=remembering recent clearances, circuit breaking=closing a runway for safety (callback to SD14)
- **Hook:** "No pilot lands without talking to the tower. No request hits your microservices without going through the gateway."
- **Myth-bust:** "An API gateway is NOT just a reverse proxy. It's the entire front door: routing, auth, rate limiting, transformation, monitoring, circuit breaking."
- **Cheat sheet:** Control Tower to API Gateway mapping
- **Prerequisites:** SD05, SD07, SD11
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD13. Service Discovery — Explained With a Phone Directory
- **Slug:** `sd-service-discovery`
- **Analogy:** A phone directory that updates itself when businesses move, open, or close.
- **Mapping:** service registry=phone directory, heartbeat=business calling "still open", client-side discovery=each person keeps their own directory, server-side discovery=calling the operator every time, DNS-based=published phone book (eventually consistent), service mesh=operator connecting your call automatically, registration=business listing itself, deregistration=business closing and being removed
- **Hook:** "In a food truck festival (callback to SD10), how do you find the taco truck when it moves every hour? You need a directory that updates in real-time."
- **Myth-bust:** "DNS-based discovery is NOT enough for microservices. DNS caches can be minutes to hours old. Your service moved 30 seconds ago."
- **Cheat sheet:** Phone Directory to Service Discovery mapping
- **Prerequisites:** SD10, SD05
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD14. Circuit Breaker — Explained With an Electrical Panel
- **Slug:** `sd-circuit-breaker`
- **Analogy:** An electrical panel that trips when a circuit overloads, protecting the house from fire.
- **Mapping:** circuit breaker=the switch that trips, closed state=power flowing normally, open state=all requests blocked (fail fast), half-open state=testing if service recovered, failure threshold=too many surges trip the breaker, timeout=waiting before trying again, fallback=emergency generator, cascading failure=one breaker trips overloading the next
- **Hook:** "Payment service goes down. Without a breaker, every order waits 30s and times out. WITH a breaker, the first 5 failures trip the switch, and every request after fails instantly in 2ms."
- **Myth-bust:** "A circuit breaker is NOT retry logic. Retries say 'try again.' Breakers say 'stop trying.' Retrying a down service makes things WORSE."
- **Cheat sheet:** Electrical Panel to Circuit Breaker mapping
- **Prerequisites:** SD10, SD03
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD15. Message Queues — Explained With a Deli Ticket System
- **Slug:** `sd-message-queues`
- **Analogy:** A deli where you take a number and shop while waiting — the worker calls you when ready.
- **Mapping:** producer=customer taking a number, queue=ticket line, consumer=deli worker calling numbers, FIFO=first ticket first served, async=you shop while waiting, durability=ticket doesn't blow away, dead letter queue=tickets that never get called, acknowledgment="number served, cross it off"
- **Hook:** "You take a number at a busy deli. You don't stare at the worker. The worker doesn't wait for you either. That decoupling is a message queue."
- **Myth-bust:** "A message queue is NOT a database. A database stores data forever and you query it. A queue holds work temporarily and each message is consumed once."
- **Cheat sheet:** Deli Ticket to Message Queue mapping
- **Prerequisites:** SD10, SD02
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD16. Pub/Sub — Explained With a Newspaper Delivery
- **Slug:** `sd-pub-sub`
- **Analogy:** A newspaper that prints once and delivers to every subscriber's doorstep.
- **Mapping:** publisher=newspaper, topic=edition type, subscriber=reader who subscribed, fan-out=one printing press many doorsteps, filtering=only the sports section, decoupling=writer doesn't know readers, durability=paper doesn't disappear if you weren't home, ordering=morning edition before evening
- **Hook:** "A newspaper prints one edition. 10,000 doorsteps receive it. The press doesn't know who's reading. That's publish-subscribe."
- **Myth-bust:** "Pub/Sub is NOT a message queue. A queue: one message, one consumer, consumed and gone. Pub/Sub: one message, every subscriber gets a copy."
- **Cheat sheet:** Newspaper Delivery to Pub/Sub mapping
- **Prerequisites:** SD15
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD17. Idempotency — Explained With a Vending Machine
- **Slug:** `sd-idempotency`
- **Analogy:** A vending machine where pressing the button twice gives you one soda, not two.
- **Mapping:** idempotent=pressing twice gives same soda, non-idempotent=credit card charged twice, idempotency key=button ID preventing double-press, safe retry=pressing again if soda doesn't come, deduplication=checking "was this already dispensed?", at-least-once delivery=soda might arrive twice, exactly-once semantics=guaranteed one soda
- **Hook:** "You click 'Buy' on Amazon. Wi-Fi drops. You click again. Did you buy it twice? If the endpoint is idempotent, the second click is harmless. If not, you're charged twice."
- **Myth-bust:** "GET requests are NOT automatically idempotent. If your GET endpoint deletes data, it's not idempotent regardless of the method."
- **Cheat sheet:** Vending Machine to Idempotency mapping
- **Prerequisites:** SD15
- **Frames:** 80 (11 slides + 69 v-clicks), ~9 min

### SD18. Eventual Consistency — Explained With a Whiteboard in Multiple Classrooms
- **Slug:** `sd-eventual-consistency`
- **Analogy:** Multiple classrooms where the teacher writes on each whiteboard, and they sync periodically.
- **Mapping:** strong consistency=one whiteboard everyone sees, eventual consistency=whiteboards that sync periodically, replication lag=delay before boards match, read-after-write=you might see old notes, conflict resolution=merging different versions (last-write-wins), vector clock=tracking which teacher wrote what when, convergence=given enough time all boards will match
- **Hook:** "You update your profile picture on Instagram. Your friend in another country sees the old one for 30 seconds. The system isn't broken — it's working as designed."
- **Myth-bust:** "Eventual consistency does NOT mean 'inconsistent forever.' It means 'consistent, eventually.' The guarantee: if no new writes happen, ALL replicas converge."
- **Cheat sheet:** Classroom Whiteboards to Eventual Consistency mapping
- **Prerequisites:** SD09, SD15
- **Frames:** 90 (12 slides + 78 v-clicks), ~11 min

### SD19. Bloom Filters — Explained With a Sieve
- **Slug:** `sd-bloom-filters`
- **Analogy:** A sieve that catches everything that MIGHT be in the mix and lets everything DEFINITELY NOT in the mix pass through.
- **Mapping:** bloom filter=the sieve, "definitely not present"=passes through (true negative, `.neon-lime`), "possibly present"=caught (might be false positive, `.neon-violet`), hash functions=different mesh sizes, bit array=holes in the sieve, false positive=non-match caught (acceptable), no false negatives=if it says no it's really no, space efficiency=sieve is tiny vs full inventory
- **Hook:** "Chrome checks every URL against millions of malicious URLs in milliseconds. It doesn't download that list. It uses a data structure 100x smaller that says 'definitely safe' or 'maybe dangerous — let me check for real.'"
- **Myth-bust:** "A Bloom filter can NOT tell you something IS in the set. It can only tell you something IS NOT, or MIGHT be. If it says 'no,' you're done. If it says 'maybe,' you check the real database."
- **Cheat sheet:** Sieve to Bloom Filter mapping
- **Prerequisites:** SD08, SD06
- **Frames:** 85 (11 slides + 74 v-clicks), ~10 min

### SD20. Reverse Index — Explained With a Book's Index
- **Slug:** `sd-reverse-index`
- **Analogy:** The index at the back of a book that lets you find every page containing a word without reading every page.
- **Mapping:** forward index=reading every page to find a word (table scan), reverse/inverted index=look up the word get page numbers, posting list=all pages containing "distributed", term dictionary=alphabetical index, tokenization=breaking "running" into "run", relevance scoring=TF-IDF, compression=index is smaller than the book
- **Hook:** "Google doesn't read every web page when you search. It looks up two words and intersects two lists. That's why search feels instant — it's not searching, it's looking up."
- **Myth-bust:** "An inverted index is NOT the same as a database index. Database index finds rows by column value. Inverted index finds documents by ANY word in them."
- **Cheat sheet:** Book Index to Inverted Index mapping
- **Prerequisites:** SD08
- **Frames:** 80 (11 slides + 69 v-clicks), ~9 min

---

## Section III — Database Concepts (SD21-SD30)

### SD21. Relational Model — Explained With a Spreadsheet
- **Slug:** `sd-relational-model`
- **Mapping:** table=sheet, row=record, column=field with type, primary key=row number that never repeats, foreign key=cell referencing another sheet, join=vlookup on steroids, normalization=no duplicate data, schema=column headers and types
- **Hook:** "Every relational database is a spreadsheet with rules. Those rules make SQL powerful. They also make it rigid."
- **Myth-bust:** "Relational databases are NOT slow. A well-indexed Postgres handles millions of queries per second."
- **Prerequisites:** SD01
- **Frames:** 85 (11+74), ~10 min

### SD22. SQL vs NoSQL — Explained With a Filing Cabinet vs a Junk Drawer
- **Slug:** `sd-sql-vs-nosql`
- **Mapping:** SQL=filing cabinet (structured, labeled tabs), NoSQL=junk drawer (flexible, toss anything in), schema=labeled tabs, flexible schema=no tabs, ACID=every file in exact place, BASE=close enough, key-value=junk drawer by label, document=junk drawer with envelopes, column-family=junk drawer with categories
- **Hook:** "Room A: filing cabinet with strict tabs. Room B: junk drawer where you throw anything in. Neither is better. They solve different problems."
- **Myth-bust:** "NoSQL does NOT mean 'no SQL.' It originally meant 'not only SQL.'"
- **Prerequisites:** SD21, SD09
- **Frames:** 90 (12+78), ~11 min

### SD23. Database Indexing — Explained With a Book's Index Pages
- **Slug:** `sd-database-indexing`
- **Mapping:** table scan=reading every page, index=back-of-book index (B-tree), clustered index=book IS sorted by this field, non-clustered=separate index pointing to pages, covering index=index has everything you need, composite index=by last name THEN first name, index overhead=maintaining index slows writes, B-tree=alphabetical structure with shortcuts
- **Hook:** "100M rows. Without an index, finding one means reading all 100M. With an index: ~27 steps. That's not 2x faster — it's 3.7 million times faster."
- **Myth-bust:** "Adding an index does NOT always make queries faster. Every index slows down writes. A table with 10 indexes writes 11 things per insert."
- **Prerequisites:** SD21, SD20
- **Frames:** 95 (13+82), ~12 min

### SD24. ACID Transactions — Explained With a Bank Transfer
- **Slug:** `sd-acid-transactions`
- **Mapping:** atomicity=all-or-nothing transfer, consistency=account rules maintained, isolation=transfers don't interfere, durability=once confirmed it's permanent, rollback=undo everything if anything fails, commit=the receipt is printed, transaction=entire transfer as one unit, dirty read=seeing a half-completed transfer
- **Hook:** "You transfer $500. The system deducts from A, then crashes. B never receives it. $500 vanished. Without ACID, this is a daily risk."
- **Myth-bust:** "ACID does NOT mean slow. Modern databases use MVCC — thousands of transactions concurrently without blocking."
- **Prerequisites:** SD21, SD09
- **Frames:** 90 (12+78), ~11 min

### SD25. WAL (Write-Ahead Logging) — Explained With a Ship's Log
- **Slug:** `sd-wal`
- **Mapping:** WAL=captain's log written before sailing, log entry=notebook record, commit=setting sail only AFTER the log is written, crash recovery=reading the log to know where you were, checkpoint=docking and saving progress, redo=following the log to rebuild state, undo=crossing out abandoned voyages, LSN=log sequence number
- **Hook:** "A database processes 10K txns/sec. Power goes out. Every committed transaction is intact. How? It wrote down what it was ABOUT to do before it did it."
- **Myth-bust:** "WAL does NOT make writes slower. Writing to the log is sequential (appending), which is extremely fast. Random I/O to data pages is slower."
- **Prerequisites:** SD24
- **Frames:** 80 (11+69), ~9 min

### SD26. Database Replication — Explained With Photocopies
- **Slug:** `sd-database-replication`
- **Mapping:** primary=the original document, replica=the photocopies, synchronous replication=wait for all copies before proceeding, asynchronous=hand out copies later, read replica=photocopy for reading only, replication lag=copy machine delay, leader-follower=master and distributed copies, multi-leader=multiple originals that sync
- **Hook:** "Your database handles 10K reads/sec but only 1K writes. Make photocopies for reading. Only the original accepts writes."
- **Myth-bust:** "Replication is NOT a backup. If you DROP TABLE, replication faithfully copies the DROP to every replica. Your data is gone everywhere."
- **Prerequisites:** SD09, SD18
- **Frames:** 85 (11+74), ~10 min

### SD27. Database Partitioning — Explained With a Filing Room
- **Slug:** `sd-database-partitioning`
- **Mapping:** partitioning=splitting files across cabinets, horizontal=same columns different rows in different cabinets, vertical=different columns in different cabinets, range partitioning=2023 in cabinet A 2024 in B, hash partitioning=last digit of ID determines cabinet, partition key=label on the cabinet, partition pruning=only opening relevant cabinet, cross-partition query=checking every cabinet
- **Hook:** "500M rows. A query for 'last month' scans all 500M. Partition by month? Only scans 15M. That's 33x faster and you didn't add a single index."
- **Myth-bust:** "Partitioning is NOT sharding. Partitioning splits one database into logical pieces. Sharding distributes across multiple MACHINES."
- **Prerequisites:** SD21, SD04
- **Frames:** 80 (11+69), ~9 min

### SD28. Database Sharding — Explained With a Chain of Post Offices
- **Slug:** `sd-database-sharding`
- **Mapping:** shard=one post office in the chain, shard key=zip code determines which office, cross-shard query=letter going to multiple offices, resharding=opening a new office and redistributing (callback to SD08), hot shard=one office overwhelmed, consistent hashing ring=zip-to-office mapping, shard router=sorting center that directs mail, co-location=related mail in same office
- **Hook:** "One database can't handle 10B rows. 10 databases each handling 1B? That's sharding. The trick isn't splitting the data — it's knowing WHERE to find it."
- **Myth-bust:** "Sharding is NOT a magic scaling button. You lose cross-shard JOINs, cross-shard transactions, and referential integrity."
- **Prerequisites:** SD27, SD08
- **Frames:** 90 (12+78), ~11 min

### SD29. Graph Databases — Explained With a Detective's String Board
- **Slug:** `sd-graph-databases`
- **Mapping:** node=person pin, edge=string connecting pins, property=note attached to a pin, relationship type=label on the string, traversal=following strings pin to pin, index=directory of pin positions, vs relational=joining tables vs following strings, vs document=nested data vs connected data
- **Hook:** "Find everyone who works at a company where your friend's friend is the CEO. In SQL: three JOINs across four tables. In a graph: one traversal."
- **Myth-bust:** "Graph databases are NOT just 'SQL with relationships.' They store edges as first-class data and traverse in O(1)."
- **Prerequisites:** SD21, SD20
- **Frames:** 85 (11+74), ~10 min

### SD30. Time-Series Databases — Explained With a Seismograph
- **Slug:** `sd-time-series-db`
- **Mapping:** time-series=continuous line of measurements, timestamp=exact time of each reading, metric=thing being measured, downsampling=summarizing old readings, retention policy=how long to keep the paper, rollup=pre-computed aggregates, compression=seismograph's compact notation (delta encoding), tags=labels on the line
- **Hook:** "10M data points per minute. CPU, memory, disk, network — every second, from every server. A relational database chokes on this. A time-series database was built for it."
- **Myth-bust:** "Time-series databases are NOT just relational databases with a timestamp column. The workload is fundamentally different: 95% writes, append-only, time-range queries."
- **Prerequisites:** SD22, SD27
- **Frames:** 80 (11+69), ~9 min

---

## Section IV — Basic Interview Questions (SD31-SD40)

### SD31. Design a URL Shortener — Explained With a Phone Extension
- **Slug:** `sd-url-shortener`
- **Mapping:** long URL=full phone number, short code=4-digit extension, hash=generating the extension, base62=using digits AND letters (0-9 a-z A-Z = 62 chars), collision=two people same extension, redirect=operator forwarding the call (301/302), analytics=tracking who called which extension, cache=remembering last 100 extensions
- **Hook:** "bit.ly takes 200 chars and turns it into 7. How? Hash, database, redirect. But the interview question is: handle 100M URLs, no collisions, <10ms redirects."
- **Myth-bust:** "You do NOT need to hash on every request. Pre-generate short codes in batches, store in a pool, assign when needed. Avoids hash collisions entirely."
- **Prerequisites:** SD08, SD06
- **Frames:** 95 (13+82), ~12 min

### SD32. Design Pastebin — Explained With a Locker Room
- **Slug:** `sd-pastebin`
- **Mapping:** paste=note you put in a locker, URL=locker number, expiration=locker rental period, read=anyone with the number can open, write=putting a new note in, storage=locker wall (object storage S3), rate limiting=max lockers per person, read-heavy=most people read few write
- **Hook:** "Pastebin is read-heavy. Write is simple: store text, return URL. The read path is where it gets interesting: serve millions of reads without melting your database."
- **Myth-bust:** "Pastebin is NOT just a database with a URL. Database for metadata, S3 for content, CDN for reads."
- **Prerequisites:** SD06, SD31
- **Frames:** 85 (11+74), ~10 min

### SD33. Design a Key-Value Store — Explained With Valet Parking
- **Slug:** `sd-key-value-store`
- **Mapping:** key=ticket number, value=your car, put=handing over car getting ticket, get=presenting ticket getting car back, consistency=your car is always where they parked it, partitioning=different valet stations handle different ticket ranges, replication=photocopy of ticket at another stand, TTL=parking expires after 24 hours
- **Hook:** "Redis, DynamoDB, Cassandra — all key-value stores. Put, get, delete. That's the API. But making it work at billions of keys across multiple machines with consistency guarantees is one of the hardest problems in systems."
- **Myth-bust:** "A key-value store is NOT just a hash map. A hash map lives in one process. A KV store spans machines, handles partitions, replicates data, and guarantees consistency levels."
- **Prerequisites:** SD08, SD09, SD26
- **Frames:** 100 (14+86), ~13 min

### SD34. Design a Web Crawler — Explained With a Library Explorer
- **Slug:** `sd-web-crawler`
- **Mapping:** seed URLs=starting shelf, frontier=reading list of shelves to visit, worker=explorer visiting shelves, visited set="already been here" stamp, politeness=not visiting same shelf too often, duplicate detection=skipping shelves already cataloged (Bloom filter), depth=how many aisles deep to go, storage=card catalog being built
- **Hook:** "Google's crawler visits 20B pages. It can't visit them all at once. It prioritizes, schedules, deduplicates, and stores. Every step has a distributed systems problem inside."
- **Myth-bust:** "A web crawler is NOT a simple for-loop. It needs: URL frontier with priority, politeness policies, deduplication via Bloom filters, distributed workers, and fault tolerance."
- **Prerequisites:** SD19, SD20, SD11
- **Frames:** 95 (13+82), ~12 min

### SD35. Design a Rate Limiter — Explained With a Nightclub Door
- **Slug:** `sd-rate-limiter`
- **Mapping:** rate=people per minute through the door, token bucket=hand stamps that refill on timer, leaky bucket=drip at constant rate, fixed window=counting entries this hour, sliding window=counting entries in last 60s rolling, distributed=multiple doors one guest list, 429="come back later", X-RateLimit-Remaining=stamps left on your hand
- **Hook:** "GitHub: 5K req/hr. Stripe: 100/sec. Google Maps: 25K/day. How do they enforce this? And how does it work when there are 100 doors and 100K people?"
- **Myth-bust:** "Fixed-window rate limiting is NOT sufficient. The boundary burst: 100/min means 200 requests in 2 seconds at the :59/:01 boundary."
- **Prerequisites:** SD11, SD12
- **Frames:** 90 (12+78), ~11 min

### SD36. Design a Leaderboard — Explained With a Scoreboard
- **Slug:** `sd-leaderboard`
- **Mapping:** score=points on the board, ranking=position (1st 2nd 3rd), sorted set=board auto-sorts (ZSET in Redis), pagination=viewing top 10 then next 10, update=new score scrolls into place, tie-breaking=same points earlier time wins, time window=this week's scores only, read-heavy=millions view thousands update
- **Hook:** "A leaderboard looks simple: sort some numbers. But at 10M players, real-time updates, sub-millisecond reads? You need a sorted set that maintains order on every insert."
- **Myth-bust:** "You do NOT need a database query for every leaderboard read. Redis ZSET: O(log n) update, O(log n + k) range. SQL ORDER BY on 10M rows is 1000x slower."
- **Prerequisites:** SD06, SD23
- **Frames:** 85 (11+74), ~10 min

### SD37. Design a Unique ID Generator — Explained With a Factory Serial Number
- **Slug:** `sd-unique-id-generator`
- **Mapping:** UUID=globally unique serial (128-bit random), timestamp=date code, machine ID=factory floor number, sequence=counter within that second, Snowflake=date+factory+sequence, collision=two items same serial, sortability=serials are chronological, distributed=multiple factories no coordination
- **Hook:** "Twitter needs 10K IDs/sec across hundreds of servers, no coordination. You can't use AUTO_INCREMENT (single point of failure). You can't use UUID (not sortable). Snowflake IDs: 64 bits, time-ordered, globally unique, no coordination."
- **Myth-bust:** "UUID v4 is NOT suitable for database primary keys. 128 bits (double index size), random (destroys B-tree locality), not time-ordered. Use Snowflake IDs or ULIDs."
- **Prerequisites:** SD08, SD04
- **Frames:** 80 (11+69), ~9 min

### SD38. Design a Chat System — Explained With a Walkie-Talkie Network
- **Slug:** `sd-chat-system`
- **Mapping:** message=the transmission, WebSocket=open channel, HTTP polling=walkie-talkie press-and-release, push notification=channel always open, offline=other person not reachable, group chat=conference channel, message queue=buffer when channel busy, presence=seeing who's on channel, read receipts="message received" confirmation
- **Hook:** "WhatsApp delivers messages in <100ms. Your phone doesn't poll every 100ms. There's an open WebSocket channel. The server pushes the message to you."
- **Myth-bust:** "WebSockets are NOT always better than HTTP. For chat: yes. For most APIs: no. HTTP with REST is simpler, more cacheable, easier to debug."
- **Prerequisites:** SD15, SD02
- **Frames:** 95 (13+82), ~12 min

### SD39. Design an Email System — Explained With a Physical Mail Room
- **Slug:** `sd-email-system`
- **Mapping:** SMTP=the mail truck, IMAP=the mailbox you check, POP3=picking up mail and taking it home, spam filter=security screener, attachment=package inside envelope, delivery receipt=return receipt requested, folder=labeled inbox trays, threading=stapling related letters together
- **Hook:** "Email from Gmail to Yahoo. Travels through at least two mail servers, filtered for spam, scanned for viruses, routed by DNS, queued for delivery — all in under 5 seconds."
- **Myth-bust:** "Email is NOT instant. SMTP is store-and-forward. Your message sits in a queue, gets relayed, and delivery can take seconds to hours."
- **Prerequisites:** SD15, SD01
- **Frames:** 90 (12+78), ~11 min

### SD40. Design a Notification System — Explained With a Town Crier
- **Slug:** `sd-notification-system`
- **Mapping:** notification=the announcement, push=crier goes to your door, pull=you check the town square, priority=emergency bell vs daily bulletin, channel=SMS/push/email = different criers, template=announcement template, deduplication=not announcing same thing twice, batching=morning digest vs instant alert, rate limiting=max announcements per person per day
- **Hook:** "Push from Slack. SMS from your bank. Email digest from GitHub. Three channels, three urgencies, one system. The hardest part isn't sending — it's NOT sending the same notification three times."
- **Myth-bust:** "A notification system is NOT just 'call an API.' At scale: deduplication, priority queues, rate limiting, templates, and channel fallback."
- **Prerequisites:** SD11, SD15, SD16, SD17
- **Frames:** 90 (12+78), ~11 min

---

## Section V — Advanced Interview Questions (SD41-SD50)

### SD41. Design a Distributed Cache — Explained With a Library Reserve Shelf
- **Slug:** `sd-distributed-cache`
- **Mapping:** cache=reserve shelf, eviction=removing old reserves when shelf is full (LRU/LFU), sharding=multiple shelves by genre, TTL=reserve expires after 7 days, cache aside=check shelf first then go to stacks, write-through=update shelf AND stacks simultaneously, write-back=update shelf now stacks later, thundering herd=100 people arrive for same missing book
- **Hook:** "Your database handles 1K qps. Your app gets 100K. The 99K that hit the cache never touch the database. But when a popular item expires, 1K simultaneous requests all miss and thunder toward the database."
- **Myth-bust:** "Caching is NOT always the answer. If data changes every second and every read needs the latest version, caching makes things WORSE."
- **Prerequisites:** SD06, SD08, SD28, SD18
- **Frames:** 105 (14+91), ~14 min

### SD42. Design Google Drive — Explained With a Shared Office Binder
- **Slug:** `sd-google-drive`
- **Mapping:** file=document in the binder, folder=tab divider, sync=everyone's copy updates automatically, version=document v1 v2 v3, conflict=two people editing same page, locking="I'm editing this" sticky note, quota=binder has limited pages, metadata=table of contents, chunking=splitting large documents into sections
- **Hook:** "Google Drive stores 2 trillion files. When you edit a Google Doc, changes appear on your collaborator's screen in <100ms. When you upload a 5GB video, it splits into chunks, uploads in parallel, and resumes if the connection drops."
- **Myth-bust:** "Google Drive does NOT send the entire file on every edit. It sends operational transforms — the CHANGE, not the document. 'Inserted hello at position 5' is 30 bytes vs megabytes."
- **Prerequisites:** SD06, SD27, SD24
- **Frames:** 110 (15+95), ~14 min

### SD43. Design Twitter/Social Feed — Explained With a Newspaper Bulletin Board
- **Slug:** `sd-social-feed`
- **Mapping:** tweet=pinned note, timeline=the board you see, fan-out=pinning copies to every subscriber's board, feed generation=selecting which notes to show you, ranking=sorting by recency and relevance, following=subscribing to a columnist, retweet=reposting someone else's note, fan-out on write=pre-computing every follower's timeline, fan-out on read=computing timeline at read time
- **Hook:** "Katy Perry has 100M followers. When she tweets, it needs to appear on 100M timelines. Write 100M copies at tweet time, or compute each timeline on read? Twitter uses both — fan-out on write for most, fan-out on read for celebrities."
- **Myth-bust:** "Fan-out on write is NOT always right. For 100M followers, writing 100M timeline entries per tweet is a firehose. Twitter falls back to fan-out on read for celebrities."
- **Prerequisites:** SD06, SD05, SD16, SD29
- **Frames:** 110 (15+95), ~14 min

### SD44. Design WhatsApp/Messenger at Scale — Explained With a Switchboard
- **Slug:** `sd-messenger-scale`
- **Mapping:** message=the call, connection=open line (WebSocket), offline delivery=taking a message, read receipt="they picked up", delivery receipt="call connected", group chat=conference call, end-to-end encryption=scrambled line, message ordering=calls in sequence, at scale=millions of simultaneous calls
- **Hook:** "WhatsApp handles 100B messages/day with 50 engineers. 1B open WebSocket connections simultaneously. Custom protocol smaller than a single HTTP header."
- **Myth-bust:** "WhatsApp does NOT store every message on servers forever. Messages are stored only until delivery, then deleted. Your chat history lives on YOUR device."
- **Prerequisites:** SD15, SD38, SD02
- **Frames:** 110 (15+95), ~14 min

### SD45. Design YouTube/Netflix — Explained With a Video Rental Shelf
- **Slug:** `sd-video-streaming`
- **Mapping:** video=the tape, CDN=copy shops in every neighborhood, transcoding=same movie in VHS DVD Blu-ray, adaptive bitrate=choosing quality based on your TV, recommendation="you might also like" shelf, upload=new tape arrives, metadata=label on the box, hot content=new release rack (edge-cached)
- **Hook:** "Netflix serves 250M hours/day. Video starts in <2 seconds. It doesn't stream from Netflix's servers — it streams from a CDN node 50 miles from your house."
- **Myth-bust:** "Netflix does NOT stream from a single data center. Over 95% of traffic comes from ISP-level CDN nodes physically inside your ISP's network. The video travels 50 miles, not 5,000."
- **Prerequisites:** SD06, SD07, SD27
- **Frames:** 110 (15+95), ~14 min

### SD46. Design Uber/Lyft — Explained With a Dispatch Radio
- **Slug:** `sd-ride-hailing`
- **Mapping:** rider=the caller, driver=the responder, matching=dispatcher pairing them, geolocation=knowing where both are, surge=more callers than responders, ETA=estimated arrival, trip=the journey, rating=feedback after trip, availability=driver is on duty, proximity=closest responder gets the call
- **Hook:** "You open Uber. In 500ms, it finds 5 nearest drivers, calculates ETAs, shows a price, and one accepts. Every second after, it tracks both locations. That's not one system — it's eight systems running simultaneously."
- **Myth-bust:** "Uber does NOT assign the nearest driver by straight-line distance. It assigns by ETA — accounting for one-way streets, traffic, and road closures."
- **Prerequisites:** SD05, SD08, SD02, SD14
- **Frames:** 110 (15+95), ~14 min

### SD47. Design Amazon/Shopping Cart — Explained With a Grocery Store
- **Slug:** `sd-shopping-cart`
- **Mapping:** product=item on the shelf, cart=the basket, checkout=the register, inventory=shelf count, reservation=holding item at register, payment=paying, order=the receipt, recommendation="customers also bought", cart abandonment=leaving the basket at register, flash sale=everyone grabbing same item
- **Hook:** "Black Friday. 100K people add the same TV to cart. Warehouse has 10K TVs. Who gets one? Reserve at add-to-cart? You hold inventory for browsers. Reserve at checkout? Two people check out the same TV."
- **Myth-bust:** "You do NOT need to lock inventory when adding to cart. Reserve at CHECKOUT, not add-to-cart. Most carts are abandoned. Reserve at checkout, expire in 10 minutes."
- **Prerequisites:** SD24, SD17, SD14, SD15
- **Frames:** 105 (14+91), ~14 min

### SD48. Design Tinder — Explained With a Dance Card
- **Slug:** `sd-dating-app`
- **Mapping:** profile=name on the card, swipe right="I'd dance with them", swipe left="no thanks", match=both said yes, geolocation=dances near you, ranking=best dancers shown first, like limit=max dances per night (rate limiting), recommendation="you might enjoy this dancer"
- **Hook:** "Tinder makes 1.5B swipes/day. Every swipe updates a recommendation model, a geospatial index, and a potential match table. Let's design a system that makes 1.5B decisions per day."
- **Myth-bust:** "Tinder does NOT compute a match in real-time when you swipe. It pre-computes potential matches. When you swipe right, it checks if the other person already swiped right. If yes: match. If no: store and wait."
- **Prerequisites:** SD05, SD08, SD11
- **Frames:** 100 (13+87), ~13 min

### SD49. Design Ticketmaster — Explained With a Box Office
- **Slug:** `sd-ticketing-system`
- **Mapping:** event=the show, seat=the chair, inventory=total seats available, hold=temporary reservation (5 min), purchase=confirmed seat, high concurrency=everyone at box office at once, pricing tier=orchestra vs balcony, queue=the line outside (virtual waiting room), sellout=no seats left, scalper prevention=ID check at door
- **Hook:** "Taylor Swift tickets. 14M people hit refresh simultaneously. 60K seats. 233 people per seat. Two people CANNOT get the same seat. The system MUST NOT oversell."
- **Myth-bust:** "You CANNOT solve ticketing with database transactions alone. A 5-minute lock per seat under high concurrency locks millions of rows. The solution: optimistic locking with a short hold timer."
- **Prerequisites:** SD24, SD14, SD11, SD17
- **Frames:** 105 (14+91), ~14 min

### SD50. Design Google Maps — Explained With a City Guide
- **Slug:** `sd-google-maps`
- **Mapping:** map data=guidebook's pages (tile-based rendering), routing="how to get there" (shortest path, Dijkstra's/A*), ETA=estimated walk time (historical + real-time traffic), traffic=real-time "construction ahead", geocoding=address to page number, POI="interesting stops along the way", tiles=guidebook chapters (map tiles at zoom levels), caching=memorizing your regular route, real-time=updated guidebook
- **Hook:** "Google Maps serves 1B directions/day. 'Coffee near me' geocodes your query, finds nearby POIs in a spatial index, calculates ETAs using live traffic, renders map tiles, and returns results in <200ms. Each of those is a different system."
- **Myth-bust:** "Google Maps does NOT calculate the shortest path on every request. It pre-computes road network graphs, uses hierarchical routing, and caches frequent routes."
- **Prerequisites:** SD27, SD06, SD05, SD23
- **Frames:** 110 (15+95), ~14 min

---

## Series branding

- **Umbrella:** **"System Design Explained"** — consistent thumbnail format (one neon object on deep-space background with cyan gradient accent), recognizable franchise.
- **Episode numbering:** SD01 through SD50, referenced in `.glass-badge` on every numbered slide.
- **Cross-link:** every outro seeds the next episode's comments. Earlier episodes referenced by analogy callback.
- **Thread callbacks:**
  - SD05 → SD12 ("the hotel front desk now also checks your ID and limits your requests")
  - SD06 → SD41 ("the desk drawer just became a whole wall of drawers")
  - SD08 → SD28 ("same ring, but now we're placing entire databases on it")
  - SD09 → SD18 ("the group chat when the network splits — this IS the AP choice")
  - SD11 → SD35 ("same turnstile, but now for a million concurrent fans")
  - SD15 → SD38 ("the deli ticket is now holding millions of messages")
  - SD24 → SD47 ("the bank transfer guarantee, now protecting every checkout")
  - SD19 → SD34 ("the sieve is now catching duplicate URLs across billions of pages")

## Dependency graph (recommended watch order)

```
SD01 Client-Server
  ├─ SD02 Latency/Throughput
  ├─ SD03 Availability
  ├─ SD04 Scalability
  │   ├─ SD05 Load Balancing
  │   │   ├─ SD12 API Gateway
  │   │   └─ SD13 Service Discovery
  │   └─ SD10 Microservices
  │       ├─ SD14 Circuit Breaker
  │       ├─ SD15 Message Queues
  │       │   ├─ SD16 Pub/Sub
  │       │   ├─ SD38 Chat System
  │       │   ├─ SD39 Email System
  │       │   └─ SD40 Notification System
  │       ├─ SD17 Idempotency
  │       └─ SD13 Service Discovery
  ├─ SD06 Caching
  │   ├─ SD41 Distributed Cache
  │   ├─ SD43 Social Feed
  │   └─ SD45 YouTube/Netflix
  ├─ SD07 Proxies → SD12 API Gateway
  ├─ SD08 Hashing/Consistent Hashing
  │   ├─ SD28 Sharding
  │   ├─ SD33 Key-Value Store
  │   └─ SD37 Unique ID Generator
  └─ SD09 CAP Theorem
      ├─ SD18 Eventual Consistency
      ├─ SD26 Replication
      └─ SD33 Key-Value Store

Section III:
  SD21 Relational Model
  ├─ SD22 SQL vs NoSQL
  ├─ SD23 Indexing
  ├─ SD24 ACID
  │   ├─ SD25 WAL
  │   ├─ SD47 Shopping Cart
  │   └─ SD49 Ticketing
  └─ SD29 Graph Databases
  SD27 Partitioning → SD28 Sharding → SD30 Time-Series DB

Sections IV-V build on all of the above.
```

## Master episode list

| # | Title | Slug | Section | Frames | ~Min |
|---|-------|------|---------|--------|------|
| SD01 | Client-Server — Post Office | `sd-client-server` | I | 85 | 10 |
| SD02 | Latency vs Throughput — Highway | `sd-latency-throughput` | I | 85 | 10 |
| SD03 | Availability — Hospital | `sd-availability` | I | 80 | 9 |
| SD04 | Scalability — Call Center | `sd-scalability` | I | 90 | 11 |
| SD05 | Load Balancing — Hotel Front Desk | `sd-load-balancing` | I | 90 | 11 |
| SD06 | Caching — Desk Drawer | `sd-caching` | I | 95 | 12 |
| SD07 | Proxies — Concierge | `sd-proxies` | I | 85 | 10 |
| SD08 | Hashing & Consistent Hashing — Coat Check | `sd-hashing-consistent` | I | 95 | 12 |
| SD09 | CAP Theorem — Group Chat | `sd-cap-theorem` | I | 90 | 11 |
| SD10 | Microservices — Food Truck Festival | `sd-microservices` | I | 95 | 12 |
| SD11 | Rate Limiting — Turnstile | `sd-rate-limiting` | II | 85 | 10 |
| SD12 | API Gateway — Air Traffic Controller | `sd-api-gateway` | II | 90 | 11 |
| SD13 | Service Discovery — Phone Directory | `sd-service-discovery` | II | 85 | 10 |
| SD14 | Circuit Breaker — Electrical Panel | `sd-circuit-breaker` | II | 85 | 10 |
| SD15 | Message Queues — Deli Ticket | `sd-message-queues` | II | 90 | 11 |
| SD16 | Pub/Sub — Newspaper Delivery | `sd-pub-sub` | II | 85 | 10 |
| SD17 | Idempotency — Vending Machine | `sd-idempotency` | II | 80 | 9 |
| SD18 | Eventual Consistency — Whiteboards | `sd-eventual-consistency` | II | 90 | 11 |
| SD19 | Bloom Filters — Sieve | `sd-bloom-filters` | II | 85 | 10 |
| SD20 | Reverse Index — Book's Index | `sd-reverse-index` | II | 80 | 9 |
| SD21 | Relational Model — Spreadsheet | `sd-relational-model` | III | 85 | 10 |
| SD22 | SQL vs NoSQL — Filing Cabinet vs Junk Drawer | `sd-sql-vs-nosql` | III | 90 | 11 |
| SD23 | Database Indexing — Book's Index Pages | `sd-database-indexing` | III | 95 | 12 |
| SD24 | ACID Transactions — Bank Transfer | `sd-acid-transactions` | III | 90 | 11 |
| SD25 | WAL — Ship's Log | `sd-wal` | III | 80 | 9 |
| SD26 | Replication — Photocopies | `sd-database-replication` | III | 85 | 10 |
| SD27 | Partitioning — Filing Room | `sd-database-partitioning` | III | 80 | 9 |
| SD28 | Sharding — Post Office Chain | `sd-database-sharding` | III | 90 | 11 |
| SD29 | Graph Databases — Detective's String Board | `sd-graph-databases` | III | 85 | 10 |
| SD30 | Time-Series DB — Seismograph | `sd-time-series-db` | III | 80 | 9 |
| SD31 | URL Shortener — Phone Extension | `sd-url-shortener` | IV | 95 | 12 |
| SD32 | Pastebin — Locker Room | `sd-pastebin` | IV | 85 | 10 |
| SD33 | Key-Value Store — Valet Parking | `sd-key-value-store` | IV | 100 | 13 |
| SD34 | Web Crawler — Library Explorer | `sd-web-crawler` | IV | 95 | 12 |
| SD35 | Rate Limiter — Nightclub Door | `sd-rate-limiter` | IV | 90 | 11 |
| SD36 | Leaderboard — Scoreboard | `sd-leaderboard` | IV | 85 | 10 |
| SD37 | Unique ID Generator — Factory Serial Number | `sd-unique-id-generator` | IV | 80 | 9 |
| SD38 | Chat System — Walkie-Talkie Network | `sd-chat-system` | IV | 95 | 12 |
| SD39 | Email System — Mail Room | `sd-email-system` | IV | 90 | 11 |
| SD40 | Notification System — Town Crier | `sd-notification-system` | IV | 90 | 11 |
| SD41 | Distributed Cache — Library Reserve Shelf | `sd-distributed-cache` | V | 105 | 14 |
| SD42 | Google Drive — Shared Office Binder | `sd-google-drive` | V | 110 | 14 |
| SD43 | Social Feed — Bulletin Board | `sd-social-feed` | V | 110 | 14 |
| SD44 | Messenger at Scale — Switchboard | `sd-messenger-scale` | V | 110 | 14 |
| SD45 | YouTube/Netflix — Video Rental Shelf | `sd-video-streaming` | V | 110 | 14 |
| SD46 | Uber/Lyft — Dispatch Radio | `sd-ride-hailing` | V | 110 | 14 |
| SD47 | Shopping Cart — Grocery Store | `sd-shopping-cart` | V | 105 | 14 |
| SD48 | Tinder — Dance Card | `sd-dating-app` | V | 100 | 13 |
| SD49 | Ticketmaster — Box Office | `sd-ticketing-system` | V | 105 | 14 |
| SD50 | Google Maps — City Guide | `sd-google-maps` | V | 110 | 14 |
| | | | **Total** | **4,430** | **~540** |

---

## Implementation order

Build in episode order (SD01 → SD50). Each episode:
1. Write the `.md` deck following the format non-negotiables
2. Validate: `slides + v-clicks = total frames` (node script)
3. Write the `-narration.json` matching frame-for-frame
4. Preview: `SLIDEV_ENTRY=./<slug>.md` in `docker-compose.yml`, `docker compose up -d`
5. Export: `slidev export ./<slug>.md --with-clicks`
6. Backup: `backups/system-design/System-Design-Explained_<Title>_v1_<date>.md` + `-narration_v1_<date>.json` + `-style_v1_<date>.css` (separate `system-design/` subfolder)

### Critical reference files
- `demo/starter/EXPLAINED-WITH-A-series-plan.md` — canonical playbook
- `demo/starter/style.css` — glass-deck CSS implementation
- `demo/starter/selfhealing-infra.md` — best existing glass-deck example (21 slides, 79 frames)

### Lessons from Math Powers LLMs (apply to every episode)
1. **No mixed v-clicks**: Never mix auto `v-click` with named `v-click="1"` on the same slide. Use auto `v-click` only, or named only — never both.
2. **Verify math**: Every numerical claim must be hand-verified. Compute table values, check exponents, verify percentages.
3. **Trace-alongs**: Include at least one step-by-step computation trace per deck where applicable.
4. **Frame counts**: Frontmatter `slides + v-clicks = total frames` must match actual count. Verify with node.
5. **Badge numbering**: Include "Video N of 50" badge in outro.
6. **POE pauses**: 2-3 Predict-Observe-Explain pauses per deck, documented in narration JSON `timing_guide.pause_points`.
7. **Narration JSON**: Must match frame-for-frame. Every frame gets one entry with `index`, `label`, `narration_text`.

---

## Verification

For each episode:
1. Count slides and v-clicks in the `.md` file → must match frontmatter totals
2. Count entries in `-narration.json` → must equal `slides + v-clicks`
3. Verify 2-3 POE pause points in `timing_guide.pause_points`
4. Verify agenda has 2 locked items (`.glass-dim` + 🔒)
5. Verify ONE kinetic type moment (`.glass-kinetic`) on title reveal
6. Verify ONE myth-bust slide (`.neon-pink` emphasis)
7. Verify cheat sheet slide (analogy-to-term mapping)
8. Verify bonus segment AFTER cheat sheet
9. Verify outro drives comments + teases next video
10. Spot-check: no mixed auto/named `v-click` on any slide
11. Verify `.glass-badge` progress indicator on every numbered slide
12. Verify ONE analogy per video (never mixed worlds)