# Plan: Kubernetes Explained — 14-Episode Video Series (port-deck theme, the sequel to Docker)

## Context

The user runs a Slidev-based YouTube explainer franchise following the playbook in `EXPLAINED-WITH-A-series-plan.md`. Existing series: the "Explained With a ___" franchise (chalk/paper), Math Powers LLMs (glass-deck), System Design Explained (50 eps, glass-deck), and **Docker Explained** (12 eps, `.port-deck` — see `DOCKER-EXPLAINED-series-plan.md`, the structural + visual template this plan copies).

This is the **direct sequel to Docker Explained**: **Kubernetes Explained**, a **beginner, concept-first** arc that takes a viewer from "Docker runs my boxes on one machine — now what?" to "I can read a Deployment + Service YAML and know exactly what the cluster will do." It is deliberately the SAME WORLD as Docker — the **cargo port** — but zoomed out to the thing Docker's finale (DK12) already teased: a **global shipping line** coordinating many ports/ships. It **reuses the existing `.port-deck` ("Cargo Port") theme** (visual + analogy continuity is the whole selling point — no new theme to build). Concept-first means heavy metaphor and mental models, light hands-on; every episode still closes with a short real-terminal `kubectl` bonus (the franchise signature), but the spine is "understand the idea," not "memorize commands."

The cargo port is still the perfect spine: Docker gave us the standardized box (the container). Kubernetes is the **shipping line** that decides which **ship** (machine) each box rides, replaces boxes that fall overboard, and adds ships when the harbor gets busy. Every K8s concept maps onto one coordinated fleet.

This plan defines the complete series spec — format rules, analogy rules, aesthetics, file conventions, and all 14 episode specifications — following the exact playbook used by Docker Explained and System Design Explained.

---

## Format (non-negotiables, from the retention playbook)

### YouTube retention playbook
- **Hook before title** (~40-50s): show the mystery/demo first (a crashed pod silently coming back; one machine buckling under load), THEN kinetic title reveal (`.port-kinetic` — a crane lifting the title container into frame). Tease strongest segments by number.
- **Agenda with locks**: 2 best items dimmed (`.port-dim`) + 🔒, paid off mid-video.
- **Progress indicator** (`.port-badge` — a numbered container-ID stencil) on every numbered slide.
- **Bridge line** entering the weakest segment.
- **Cheat sheet** near the end — "pause and screenshot this" decoder ring = the full analogy-to-term mapping (the fleet manifest).
- **Bonus segment** AFTER the cheat sheet (~45-60s) — a live `kubectl` terminal moment — pushes past 8 min for mid-roll ads.
- **Outro drives comments**: on-screen question + CTA; tease next video by name.
- **2-3 mid-video POE pauses** (Predict-Observe-Explain).
- **Each video trailers the next** (the funnel).
- **Myth-bust slide** (1 per video): common misconception debunked (`el-compare` / `.hazard-red`).

### Analogy rules
- ONE analogy for the whole SERIES — the **shipping line / coordinated fleet** (an extension of Docker's single port) — never mix in another world. Every Kubernetes concept maps to an object in the fleet.
- Slides carry objects + one-line label max; the **narration JSON does all the explaining**.
- Cheat sheet = the full fleet-to-Kubernetes mapping on one screen.
- Earlier episodes referenced by analogy callback. **Docker callbacks are encouraged** (the box = the container from Docker; the dockside warehouse = volumes from DK09; the harbor address = the networking from DK10) — this series assumes the viewer either watched Docker or is told the one-line recap when a Docker term first reappears.
- **NO "K01"/"DK12"/episode-number jargon in narration text or on-screen slide content.** Use plain language: "Video 1 of 14", "the Docker series", "next video: Pods". Internal slugs like `kubernetes-pods` are fine for filenames/JSON; audience-facing content must be human-readable.
- **Beginner discipline:** every Kubernetes term is defined the first time it appears, in fleet language, before the real word is used. The only assumed knowledge is the container idea, and even that gets a one-line recap.

### Aesthetics (REUSE `.port-deck` — no new theme)
- Same harbor-night base (`#0E1722`), container palette, signal colors, and `--el-*` component mapping as Docker. Decks use `class: port-deck`, the `.el-*` library, and the existing `.port-*` objects.
- **Existing objects reused as-is:** `.port-container` (a pod/box), `.port-actor`, `.port-flow` / `.port-arrow`, `.port-card`, `.port-chip`, `.port-badge`, `.port-stat`, `.port-list`, `.port-table`, `.port-layer` (stacks), `.port-kinetic` (ONE crane-lift title per deck), `.el-card deep` (terminal), `.el-compare` (myth-bust), `.el-challenge` (outro), `.el-cue` (POE pause).
- **New objects to ADD to `styles/port.css` (Step 0 — small additions, not a new theme):**
  - `.port-ship` — a cargo ship = a **node** (worker machine); can carry stacked `.port-container` boxes on deck.
  - `.port-tower` — a harbor control tower = the **control plane / HQ**.
  - `.port-fleet` — a layout for a row/grid of ships (the cluster view).
  - `.port-ledger` — HQ's logbook/manifest card = **etcd / desired state** (can reuse `.port-card` styling with a ledger header).
- Diagrams are styled divs only. NO mermaid. Break the grid 2-3× per deck with `.port-tape`. ≤ 3 moving things per slide.

### File conventions (NEW — per-series foldering, post-reorg)
- Deck: `demo/starter/kubernetes/<slug>.md`
- Narration: `demo/starter/kubernetes/<slug>-narration.json` (Slidev resolves narration from the **same folder**, same basename + `-narration.json`).
- Theme shim: `demo/starter/kubernetes/style.css` containing exactly `@import '../style.css';` (Slidev auto-loads `<deck-folder>/style.css`; the shim re-imports the shared root theme — see [[deck-foldering]]). Create this once when the folder is made.
- Router: the deck router (`/deck-router.mjs`) walks subfolders, so `kubernetes/<slug>` decks appear automatically under a `kubernetes` folder in the UI. **Add K01–K14 to the `EPISODE` map in `deck-router.mjs`** so each gets a `K01`…`K14` badge and the folder sorts in episode order (same as the `DK*`/`SD*` badges).
- Frame validation: `slides + v-clicks = total frames`, verified with node before calling it done.

### Narration JSON format (actual built shape)
```json
{
  "title": "Episode Title — Explained With a <Fleet Object>",
  "note": "One entry per v-click frame. index is 0-based, contiguous 0..N-1. N frames = X slides + Y v-clicks.",
  "slides": [
    { "index": 0, "label": "S1 — Hook: ...", "narration_text": "..." }
  ]
}
```
(One entry per frame: frame 0 = slide base, each `v-click` = next frame. Auto `v-click` only — never mix with named `v-click="N"` or `v-after`. Exactly one `.port-kinetic` per deck. An optional `timing_guide` block may be added but the built Docker/SD files use this minimal title/note/slides shape.)

### Per-episode frontmatter template
```yaml
---
theme: default
title: "<Title> — Explained With a <Fleet Object>"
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
```

---

## Section I — From One Port to a Fleet (K01-K03)

### K01. Why Kubernetes Exists — Explained With Outgrowing One Port
- **Slug:** `kubernetes-why-orchestration`
- **Analogy:** One port (one machine) handles its own boxes fine — until the boxes outnumber the dock. A global shipping LINE coordinates many ports/ships so cargo never stops, even when a ship sinks.
- **Mapping:** one machine running Docker/Compose=a single port (callback Docker finale), the pain=one port can't survive its own machine dying / a traffic 10× / a 3am crash, orchestration=the shipping-line HQ that coordinates many ships, Kubernetes (K8s)=the famous shipping line everyone names, "you've outgrown one port"=when Compose stops being enough.
- **Hook:** "Your app runs perfectly — on one machine. Then that machine reboots at 3am, and everything's down until you wake up. Big companies don't have that problem: a crashed service is replaced in seconds, by nobody. That's not magic — it's orchestration."
- **Myth-bust:** "Kubernetes does NOT replace Docker. Docker still builds and runs the boxes; Kubernetes is the shipping line that decides where they go and what to do when one sinks. You learn Docker first for a reason."
- **Cheat sheet:** One Port vs a Shipping Line (single machine → cluster; you-restart-it → it-self-heals).
- **Bonus:** `kubectl get nodes` on a tiny local cluster (kind/minikube) — "three ships in your fleet, on one laptop."
- **Prerequisites:** Docker series (container concept) — recap given inline.
- **Frames:** 82 (20 slides + 62 v-clicks), ~13 min ✅ BUILT

### K02. The Cluster — Explained With the Shipping-Line HQ & Its Ships
- **Slug:** `kubernetes-cluster-architecture`
- **Analogy:** A shipping line = an HQ (the brains) plus a fleet of ships (the muscle). HQ never carries cargo; ships never make decisions.
- **Mapping:** cluster=the whole shipping line, control plane=HQ (the brains), node=a ship (a worker machine that actually carries boxes), API server=HQ's radio room (every order comes through here), etcd=HQ's logbook/ledger (the single source of truth = desired state), scheduler=the dispatcher (assigns boxes to ships), controller manager=the supervisors that keep reality matching the ledger, kubelet=each ship's first mate (runs/reports the boxes aboard), kube-proxy=the ship's signal flags (routing).
- **Hook:** "Every Kubernetes diagram looks like an airport control panel — boxes, arrows, weird names: etcd, kubelet, scheduler. By the end of this video that whole panel collapses into two things: an HQ, and some ships."
- **Myth-bust:** "The control plane does NOT run your apps. Your containers run on the worker ships. HQ only coordinates — give it nothing to run, and it still hums; lose a worker, and your apps feel it."
- **Cheat sheet:** Shipping Line → Cluster (HQ=control plane: API server / ledger / dispatcher / supervisors; ships=nodes: first mate=kubelet).
- **Bonus:** `kubectl get nodes -o wide` + `kubectl get pods -n kube-system` — "peek inside HQ."
- **Prerequisites:** K01.
- **Frames:** 87 (22 slides + 65 v-clicks), ~14 min ✅ BUILT

### K03. Pods — Explained With a Box That Always Travels Together
- **Slug:** `kubernetes-pods`
- **Analogy:** Kubernetes never ships a lone container — it ships a **box** (a pod). Usually one container per box, but tightly-bound helpers ride in the SAME box, sharing the same pallet and address.
- **Mapping:** pod=the smallest shippable unit (a box), container=the cargo inside (callback Docker), one-container pod=the normal case, multi-container pod=a main cargo + a helper riding along (sidecar), shared network=both share one address inside the box, shared volume=both reach into the same crate, pod is ephemeral=boxes are disposable (callback Docker DK09 scribbles), pod IP changes on restart=a re-stamped box gets a new address (sets up Services).
- **Hook:** "Everyone says Kubernetes runs containers. It doesn't — not directly. The smallest thing it will touch is something called a pod. Get this one word wrong and every tutorial stops making sense."
- **Myth-bust:** "A pod is NOT the same as a container. A pod is a wrapper that can hold one or more containers that share a network and storage. Usually it's one — but the pod is the unit Kubernetes schedules, heals, and scales, never the bare container."
- **Cheat sheet:** Pod = the Box (1+ containers, shared address + storage, disposable).
- **Bonus:** `kubectl run` a pod, `kubectl get pod -o wide` (see its node + IP), delete it, watch the IP vanish.
- **Prerequisites:** K02, Docker container concept.
- **Frames:** 82 (20 slides + 62 v-clicks), ~14 min ✅ BUILT

---

## Section II — Keeping the Fleet Running (K04-K06)

### K04. Deployments — Explained With a Standing Order: "Always Keep N Boxes Afloat"
- **Slug:** `kubernetes-deployments`
- **Analogy:** You don't place boxes by hand. You give HQ a standing order — "always keep 3 of these boxes running" — and HQ makes reality match, forever.
- **Mapping:** Deployment=the standing order ("keep N identical boxes of this kind"), ReplicaSet=the tally that enforces the count, desired state=what the order says (in HQ's ledger), actual state=what's really afloat, reconciliation=HQ constantly closing the gap, declarative=you describe the END STATE not the steps (callback Docker Compose), deleting a pod=throwing one box overboard → a fresh one appears (you can't "just stop" a managed box).
- **Hook:** "Try to kill a Kubernetes app the obvious way — delete the running pod. Watch what happens: a new one instantly takes its place. You can't turn it off by removing it. Here's why that's a feature, not a fight."
- **Myth-bust:** "You do NOT start and stop pods directly. You declare a Deployment — 'I want N' — and Kubernetes owns the pods. Delete one and it's replaced; to actually scale down or stop, you change the desired number, not the pods."
- **Cheat sheet:** Deployment = the Standing Order (desired vs actual; ReplicaSet=the tally; you change the wish, not the boxes).
- **Bonus:** `kubectl create deployment`, `kubectl get pods`, `kubectl delete pod <one>` → a replacement appears in real time.
- **Prerequisites:** K03.
- **Frames:** 82 (19 slides + 63 v-clicks), ~14 min ✅ BUILT

### K05. Self-Healing & Rolling Updates — Explained With Man-Overboard Recovery & Swapping Cargo Without Stopping the Ship
- **Slug:** `kubernetes-self-healing-rollouts`
- **Analogy:** Because HQ always matches the ledger, a box lost overboard is auto-replaced. And to update, HQ floats new-cargo boxes alongside the old, switches traffic, then retires the old — the harbor never closes.
- **Mapping:** self-healing=man-overboard auto-replace (callback Docker finale), liveness probe="is this box still breathing?" → restart if not, readiness probe="is this box ready for customers?" → hold traffic until yes, rolling update=swap cargo gradually with zero downtime, rollback=sail back to the last known-good cargo, failed rollout=HQ pauses/reverts automatically, maxSurge/maxUnavailable=how many boxes you swap at once.
- **Hook:** "Deploying a new version used to mean a maintenance window and crossed fingers. Kubernetes ships a new version to live traffic with zero downtime — and if it's broken, it un-ships it by itself. Two probes make it possible."
- **Myth-bust:** "A rolling update does NOT require downtime — done right it's seamless. And a broken release does NOT require a panicked manual fix: a failed health check auto-pauses the rollout, and one command sails you back to the last good version."
- **Cheat sheet:** Heal & Update (liveness=breathing→restart; readiness=ready→traffic; rolling=swap gradually; rollback=last good).
- **Bonus:** `kubectl set image ...` for a rolling update, then `kubectl rollout undo` — watch pods cycle and revert.
- **Prerequisites:** K04.
- **Frames:** ~92 (est.), ~15 min.

### K06. Scaling — Explained With Adding Ships When the Harbor Gets Busy
- **Slug:** `kubernetes-scaling`
- **Analogy:** Holiday rush? Add more boxes (and more ships to carry them). Quiet again? Send them home. Manually, or automatically when the harbor's load climbs.
- **Mapping:** manual scaling=`kubectl scale` (change the standing order's number), horizontal scaling=more identical boxes (callback Compose `--scale`), HPA (Horizontal Pod Autoscaler)=auto-add boxes when CPU/traffic climbs past a threshold, cluster autoscaler=auto-add SHIPS when there's no room for new boxes, resource requests=how much dock space each box reserves, scaling limits=min/max so it never runs away, cost=more ships = more money.
- **Hook:** "Black Friday hits and traffic 20×'s in a minute. No engineer is awake. Yet the site stays up — because the fleet quietly doubled its boxes, then doubled the ships under them, all on its own. That's autoscaling."
- **Myth-bust:** "Autoscaling is NOT infinite or free. It's bounded by the limits you set and by real machines that cost real money — and it only helps if your app can actually run as many identical copies (stateless). Set a max, or wake up to a huge bill."
- **Cheat sheet:** Scaling (manual `scale`; HPA=more boxes on load; cluster autoscaler=more ships; bounded by min/max + cost).
- **Bonus:** `kubectl scale --replicas=5`, then apply an HPA and hammer it with load — watch replicas climb.
- **Prerequisites:** K04, K05.
- **Frames:** ~85 (est.), ~14 min.

---

## Section III — Connecting & Configuring the Fleet (K07-K10)

### K07. Services — Explained With the Harbor Master's Front Desk
- **Slug:** `kubernetes-services`
- **Analogy:** Boxes come and go and their addresses change constantly. So you never call a box directly — you call the harbor master's front desk, which always knows where the right boxes are right now.
- **Mapping:** the problem=pod IPs are ephemeral (callback K03 + Docker DK10 DNS gotcha), Service=a stable address + name that always points at the live pods, selector=the desk routes to "all boxes tagged blue", load balancing=the desk spreads callers across the matching boxes (callback System Design / Docker), ClusterIP=an internal-only desk (default), NodePort=a numbered side-door on every ship, LoadBalancer=a public pier the cloud provisions, kube-dns/CoreDNS=the fleet's phone book (reach a Service by name).
- **Hook:** "Your frontend needs your backend. But backend pods are born and die every few minutes, each with a new IP. Hard-code one and you're broken by lunch. Kubernetes solves this with one stable thing that never moves."
- **Myth-bust:** "Pods do NOT talk to each other by IP — those change. They talk to a Service's stable name. And a default Service is internal-only: ClusterIP exposes you to the rest of the cluster, NOT to the internet."
- **Cheat sheet:** Service = the Front Desk (stable name → live pods; selector=which boxes; ClusterIP/NodePort/LoadBalancer).
- **Bonus:** `kubectl expose deployment ...`, `kubectl get svc`, `kubectl run tmp --rm -it -- curl http://<service-name>` — reach pods by name.
- **Prerequisites:** K03, K04 (Docker DK10 helpful).
- **Frames:** ~90 (est.), ~15 min.

### K08. Ingress — Explained With the Port's Main Gate & Customs
- **Slug:** `kubernetes-ingress`
- **Analogy:** Internal desks (Services) don't let the outside city in. For that you need the port's one main gate — customs — that reads each visitor's destination and routes them to the right internal desk.
- **Mapping:** Ingress=the main gate + customs (single public entry for HTTP/S), host/path routing=`shop.example.com → shop Service`, `/api → api Service`, Ingress controller=the actual gate staff (nginx/traefik) that enforce the rules, TLS termination=customs handles the encrypted passports (HTTPS) (callback HTTPS explainer), why not many LoadBalancers=one gate is cheaper than a public pier per Service.
- **Hook:** "You've got five services and one domain. Do you buy five public load balancers? No. You build one gate that reads the address on each request and sends it to the right place — and handles HTTPS while it's at it."
- **Myth-bust:** "An Ingress resource does NOTHING on its own — it's just routing rules on paper. You must run an Ingress controller (the gate staff) for the rules to take effect. (Echo of Docker's EXPOSE-vs-publish: a rule that exists vs a gate that's actually open.)"
- **Cheat sheet:** Ingress = the Main Gate (host/path routing → Services; needs a controller; does TLS).
- **Bonus:** apply an Ingress with two host rules, `curl -H "Host: a.test"` vs `b.test` → routed to different apps.
- **Prerequisites:** K07.
- **Frames:** ~88 (est.), ~14 min.

### K09. ConfigMaps & Secrets — Explained With the Ship's Settings Sheet & the Locked Safe
- **Slug:** `kubernetes-config-secrets`
- **Analogy:** Don't bake settings into the cargo. Clip a settings sheet to each box (config), and keep the passwords in a locked safe (secrets) the box opens only when needed.
- **Mapping:** ConfigMap=the settings sheet (non-secret config: URLs, flags, ports), Secret=the locked safe (passwords, API keys, certs), injection as env vars=settings stamped on the box at launch, injection as mounted files=a sheet slipped into the box's crate, why externalize config=same image, many environments (dev/stage/prod) without rebuilding (callback Docker reproducibility), separation of config from code=12-factor.
- **Hook:** "Your database password is sitting in plain text inside your container image — which means it's in your registry, your git history, everywhere. Kubernetes has a place for that. (Spoiler: it's less secure than the name suggests.)"
- **Myth-bust:** "Kubernetes Secrets are NOT encrypted by default — they're just base64-encoded, which is NOT encryption. Anyone with cluster read access can decode them. You must enable encryption-at-rest and lock down RBAC to make 'Secret' actually mean secret."
- **Cheat sheet:** Config vs Secret (ConfigMap=settings sheet; Secret=locked safe but base64≠encrypted; inject as env or file).
- **Bonus:** create a ConfigMap + Secret, mount both into a pod, `kubectl exec ... env | grep` — then `kubectl get secret -o yaml` to reveal the base64 "non-secret."
- **Prerequisites:** K03, K04.
- **Frames:** ~85 (est.), ~14 min.

### K10. Storage & Volumes — Explained With the Dockside Warehouse, Fleet Edition
- **Slug:** `kubernetes-storage-volumes`
- **Analogy:** A box's own storage sinks with the box (callback Docker DK09). For data that must survive, the fleet keeps dockside warehouses that any ship can plug a box into — and they outlive any box, on any ship.
- **Mapping:** pod storage is ephemeral=box scribbles vanish (callback Docker DK09), PersistentVolume (PV)=an actual dockside warehouse on the network, PersistentVolumeClaim (PVC)=a box's request to plug into one ("I need 10GB"), StorageClass=the warehouse rental company (auto-provisions PVs on demand), access modes=who can plug in at once, why this is harder than Docker volumes=the box might move to a different ship, so storage must follow it across the fleet, StatefulSet=numbered boxes with their own sticky warehouses (databases).
- **Hook:** "Run a database in Kubernetes the naive way, let its pod move to another node, and your data is gone — same trap as plain Docker, but now the box can teleport between machines. Persistent storage in a cluster is a genuinely harder problem."
- **Myth-bust:** "A pod does NOT keep its data — pod storage is as disposable as a container's (Docker DK09 all over again). Persistent data needs a PersistentVolume claimed by a PVC, which lives independently of the pod AND follows it across nodes."
- **Cheat sheet:** Fleet Storage (PV=warehouse; PVC=the plug-in request; StorageClass=auto-provision; StatefulSet=sticky warehouses).
- **Bonus:** PVC + pod writes a file, delete the pod, new pod on the same PVC `cat`s the file — data survived (callback the exact Docker DK09 demo, cluster edition).
- **Prerequisites:** K03 (Docker DK09 strongly helpful).
- **Frames:** ~88 (est.), ~14 min.

---

## Section IV — Operating the Fleet (K11-K14)

### K11. Namespaces & Labels — Explained With Separate Docks & Color-Coded Cargo
- **Slug:** `kubernetes-namespaces-labels`
- **Analogy:** One big fleet gets chaotic. Split it into separate docks (namespaces) for teams/environments, and tag every box with colored labels so you can say "show me all the red production boxes."
- **Mapping:** namespace=a separate dock/terminal (a logical partition: dev/stage/prod, or per-team), labels=colored tags stuck on boxes (key=value), selectors=queries over tags ("all `app=web,env=prod`"), annotations=longer notes on a box (non-selectable metadata), how Deployments/Services find pods=by selector, not by name (ties back to K04/K07), resource quotas=dock space limits per namespace.
- **Hook:** "Two teams, one cluster, both with a service called 'api'. Does it collide? And how does a Service know which of 500 pods to send traffic to? Both answers come down to two of the most underrated features in Kubernetes."
- **Myth-bust:** "A namespace is NOT a security boundary. It organizes and scopes names, but by default pods in different namespaces can still reach each other over the network. Real isolation needs NetworkPolicies and RBAC on top."
- **Cheat sheet:** Organize the Fleet (namespace=separate dock; label=tag; selector=query the tags).
- **Bonus:** `kubectl get pods -l app=web --all-namespaces`, create a namespace, show name reuse across two namespaces.
- **Prerequisites:** K04, K07.
- **Frames:** ~84 (est.), ~14 min.

### K12. kubectl & YAML Manifests — Explained With the Dispatcher's Order Forms
- **Slug:** `kubernetes-kubectl-manifests`
- **Analogy:** You don't shout at ships. You radio HQ (kubectl) and, better, you file written order forms (YAML manifests) that describe the fleet you want. HQ files them in the ledger and makes it real.
- **Mapping:** kubectl=your radio to HQ's API server (callback K02), imperative commands (`kubectl run/scale`)=quick verbal orders, declarative `kubectl apply -f`=filing a written order form, YAML manifest=the order form (kind/metadata/spec), `kind:`=what to create (Pod/Deployment/Service), GitOps=keeping all order forms in git as the source of truth, why declarative wins=you describe the end state and re-applying is safe (callback Docker Compose declarative myth), `kubectl get/describe/logs`=asking HQ for status.
- **Hook:** "Every Kubernetes tutorial throws a wall of YAML at you on slide one. But that YAML isn't code you run — it's an order form you file. Once you see the three fields that matter, every manifest reads the same."
- **Myth-bust:** "`kubectl apply` does NOT run your YAML top-to-bottom like a script. It's declarative — you submit the desired end state and Kubernetes figures out the diff. Apply the same file twice and nothing duplicates (just like Docker Compose `up`)."
- **Cheat sheet:** Talking to HQ (kubectl=radio; `apply -f`=file the form; YAML=kind/metadata/spec; declarative).
- **Bonus:** write a 15-line Deployment+Service YAML, `kubectl apply -f`, edit replicas, re-apply — only the diff changes.
- **Prerequisites:** K04, K07 (Docker DK11 Compose helpful).
- **Frames:** ~92 (est.), ~15 min.

### K13. How a Pod Actually Runs — Explained With the Dispatcher Assigning Boxes to Ships
- **Slug:** `kubernetes-scheduling-reconciliation`
- **Analogy:** When you file an order, who actually decides which ship a box rides, and who keeps the count true forever? This is HQ's beating heart: the dispatcher picks a ship; the supervisors never stop checking the ledger against the water.
- **Mapping:** the reconciliation loop=HQ's heartbeat (compare desired vs actual, fix the gap, repeat) — the SINGLE idea behind all of Kubernetes (pays off K02 + K04), scheduler=the dispatcher choosing a node for each new pod, requests/limits=how much dock space a box reserves vs its hard cap, why scheduling can fail=no ship has room → Pending (ties to cluster autoscaler K06), affinity/taints/tolerations=rules about which boxes may ride which ships, kubelet=the first mate that actually launches the box's container via the container runtime (callback Docker = still the thing running the box), controllers=one supervisor per resource type.
- **Hook:** "Here's the question that unlocks everything: when you say 'I want 3 pods,' who makes it 3 — and keeps it 3 at 4am when one dies? It's one loop, running forever, and it's the secret of how Kubernetes thinks."
- **Myth-bust:** "The scheduler does NOT run your container — it only DECIDES which node the pod should go to. The kubelet on that node then tells the container runtime (Docker/containerd) to actually run it. Scheduling = placement; running = the node's job."
- **Cheat sheet:** The Reconciliation Loop (desired vs actual, forever); scheduler=placement; kubelet+runtime=execution; requests/limits=dock space.
- **Bonus:** `kubectl get events`, set a huge resource request → pod stuck `Pending`, `kubectl describe pod` shows "no node available."
- **Prerequisites:** K02, K04.
- **Frames:** ~90 (est.), ~15 min.

### K14. Do You Even Need Kubernetes? — Explained With Knowing When to Hire a Whole Shipping Line (Capstone + Grand Recap)
- **Slug:** `kubernetes-when-to-use`
- **Analogy:** A shipping line is overkill for a rowboat's worth of cargo. The capstone: when one port (or Compose) is plenty, when you've truly outgrown it, and the entire fleet — every concept — in one frame.
- **Mapping:** the grand recap=the whole cluster in one frame (HQ=control plane, ship=node, box=pod, standing order=Deployment, front desk=Service, main gate=Ingress, warehouse=PV, settings sheet/safe=Config/Secret, dock=namespace, order form=manifest, heartbeat=reconciliation), when NOT to use K8s=small/single-server apps (Compose wins), managed Kubernetes (EKS/GKE/AKS)=renting HQ instead of running it, the ecosystem teaser=Helm (pre-filled order-form templates), operators (auto-supervisors for complex apps), service mesh, complexity cost=the honest trade-off.
- **Hook:** "Everyone learns Kubernetes; almost nobody asks if they need it. The most senior engineers spend as much energy deciding NOT to use it. This finale gives you the whole fleet in one picture — and the judgment to know when to leave it in the harbor."
- **Myth-bust:** "You do NOT need Kubernetes to be a real engineer, or for most projects. It earns its enormous complexity only at real scale / multi-machine / high-availability needs. For a side project or a single server, Compose is the right answer — knowing when not to reach for K8s is senior-level judgment."
- **Cheat sheet:** THE GRAND RECAP — the entire cluster in one frame (the full fleet-to-Kubernetes mapping), plus the "do you need it?" decision flow.
- **Bonus:** `helm install` a real app (e.g. a chart) in one command → "the whole order-form bundle, pre-filled" → series-finale CTA.
- **Prerequisites:** K13 (capstone — pulls every prior episode together).
- **Frames:** ~85 (est.), ~14 min.

---

## Series branding

- **Umbrella:** **"Kubernetes Explained"** — the sequel franchise to Docker Explained. Consistent thumbnail (a stencilled shipping container on a ship/HQ-tower, harbor-night background, safety-yellow accent — visibly the same world as Docker, zoomed out to the fleet). Every cheat sheet is a shareable fleet manifest.
- **Episode numbering:** Video 1 through 14, shown as a container-ID stencil in `.port-badge` on every numbered slide (internal slugs `kubernetes-*`; audience-facing = "Video N of 14"). Router badges: K01–K14 (add to the `EPISODE` map in `deck-router.mjs`).
- **Cross-link:** every outro seeds the next episode's comments; earlier episodes referenced by analogy callback within the one fleet world. **Docker callbacks** are a deliberate feature (the box, the warehouse, the harbor address) — the funnel from Docker Explained → Kubernetes Explained.
- **Thread callbacks:**
  - Docker DK12 → K01 ("you saw the shipping line in the distance — now we board it")
  - K02 → K13 ("HQ's ledger + supervisors? That's the reconciliation loop, and it's the whole secret")
  - K03 → K04 ("one box is fragile — so you never ship one, you place a standing order for N")
  - K04 → K05 ("desired-state matching is exactly what heals a crashed box and rolls out a new version")
  - K07 → K08 ("the front desk is internal — the main gate lets the city in")
  - Docker DK09 → K10 ("the dockside warehouse, but now the box can teleport between ships")
  - Docker DK11 → K12 ("Compose was one order form for one port — manifests are order forms for the whole fleet")
  - K06/K13 → K14 ("now that you can scale a fleet — the senior question is whether you should")

## Dependency graph (recommended watch order)

```
K01 Why Kubernetes Exists  (needs Docker container concept)
  └─ K02 The Cluster (HQ + ships)
      └─ K03 Pods
          └─ K04 Deployments (desired state)
              ├─ K05 Self-Healing & Rollouts
              │     └─ K06 Scaling
              ├─ K07 Services
              │     └─ K08 Ingress
              ├─ K09 Config & Secrets
              ├─ K10 Storage & Volumes   (also leans on Docker DK09)
              ├─ K11 Namespaces & Labels
              └─ K12 kubectl & Manifests
                    └─ K13 Scheduling & Reconciliation  (also needs K02)
                          └─ K14 Do You Even Need It? (capstone)

Linear arc: K01 → K14 is the intended binge order; each builds on the last.
Standalone-friendly entry points for search traffic: K03 (Pods), K07 (Services),
and K14 (Do You Even Need Kubernetes?) are the highest-volume queries.
Funnel: Docker Explained finale (DK12) → K01.
```

## Master episode list

| # | Title | Slug | Section | Frames | ~Min |
|---|-------|------|---------|--------|------|
| K01 | Why Kubernetes Exists — Outgrowing One Port ✅ | `kubernetes-why-orchestration` | I | 82 | 13 |
| K02 | The Cluster — Shipping-Line HQ & Ships ✅ | `kubernetes-cluster-architecture` | I | 87 | 14 |
| K03 | Pods — A Box That Travels Together ✅ | `kubernetes-pods` | I | 82 | 14 |
| K04 | Deployments — "Always Keep N Boxes Afloat" ✅ | `kubernetes-deployments` | II | 82 | 14 |
| K05 | Self-Healing & Rollouts — Man-Overboard Recovery | `kubernetes-self-healing-rollouts` | II | ~92 | 15 |
| K06 | Scaling — Adding Ships When the Harbor's Busy | `kubernetes-scaling` | II | ~85 | 14 |
| K07 | Services — The Harbor Master's Front Desk | `kubernetes-services` | III | ~90 | 15 |
| K08 | Ingress — The Port's Main Gate & Customs | `kubernetes-ingress` | III | ~88 | 14 |
| K09 | Config & Secrets — Settings Sheet & Locked Safe | `kubernetes-config-secrets` | III | ~85 | 14 |
| K10 | Storage & Volumes — Dockside Warehouse, Fleet Ed. | `kubernetes-storage-volumes` | III | ~88 | 14 |
| K11 | Namespaces & Labels — Separate Docks, Tagged Cargo | `kubernetes-namespaces-labels` | IV | ~84 | 14 |
| K12 | kubectl & Manifests — The Dispatcher's Order Forms | `kubernetes-kubectl-manifests` | IV | ~92 | 15 |
| K13 | How a Pod Actually Runs — Dispatcher & the Loop | `kubernetes-scheduling-reconciliation` | IV | ~90 | 15 |
| K14 | Do You Even Need Kubernetes? — Capstone & Recap | `kubernetes-when-to-use` | IV | ~85 | 14 |
| | | | **Total (est.)** | **~1,222** | **~199** |

---

## Implementation order

**Step 0 (do FIRST — folder + small theme additions, NOT a new theme):**
1. Create `demo/starter/kubernetes/` and add the shim `style.css` (`@import '../style.css';`).
2. Add the few new objects to `styles/port.css`: `.port-ship`, `.port-tower`, `.port-fleet`, `.port-ledger` (build on existing `.port-*` patterns). Catalogue them in `theme/THEME-REFERENCE.md`.
3. Add K01–K14 to the `EPISODE` map in `deck-router.mjs` (badges + episode-order sort in the `kubernetes` folder).
4. (Optional) extend `port-demo.md` with the new ship/tower objects.

Then build in episode order (K01 → K14). Each episode:
1. Write `demo/starter/kubernetes/<slug>.md` following the format non-negotiables.
2. Validate `slides + v-clicks = total frames` (node script) — auto `v-click` only, exactly one `.port-kinetic`.
3. Write `demo/starter/kubernetes/<slug>-narration.json` matching frame-for-frame (one entry per frame, contiguous indices).
4. Preview live via the deck router (click `kubernetes/<slug>`), or `SLIDEV_ENTRY`.
5. (Optional) export with `--with-clicks`; back up under `backups/kubernetes/`.

### Critical reference files
- `demo/starter/DOCKER-EXPLAINED-series-plan.md` — the structural + visual template this plan copies (and the prequel series to funnel from).
- `demo/starter/EXPLAINED-WITH-A-series-plan.md` — canonical playbook.
- `demo/starter/styles/port.css` — the reused theme (add the 4 new objects here).
- `demo/starter/theme/THEME-REFERENCE.md` — object catalogue.
- `/deck-router.mjs` — add K01–K14 to the `EPISODE` map.

### Lessons carried over (apply to every episode)
1. **No mixed v-clicks**: auto `v-click` only, never with named `v-click="N"` or `v-after`.
2. **Verify every claim**: numbers and behaviors hand-checked before they go on screen.
3. **One real demo per deck**: the post-cheat-sheet bonus is a genuine `kubectl`/`helm` moment (kind/minikube locally), never a mock.
4. **Frame counts**: `slides + v-clicks = total frames`; verify with node; build first, then count (estimates above run high — Docker estimates were ~15-25% over).
5. **Badge numbering**: "Video N of 14" in the outro; K01–K14 router badges.
6. **POE pauses**: 2-3 Predict-Observe-Explain pauses per deck.
7. **Narration JSON**: frame-for-frame; one entry per frame with `index`, `label`, `narration_text`.
8. **Beginner discipline**: define each Kubernetes term in fleet language before the real word; recap any reused Docker term in one line.
9. **Longer-episode era**: target ~80-95 frames per deck (the Docker DK06+ length the user requested), with more concept stops + more line-by-line terminal/manifest reveals.

---

## Verification
- Every deck: `slides + v-clicks == total frames`, narration entries == frames, indices contiguous 0..N-1, 0 named v-clicks, 0 `v-after`, exactly 1 `.port-kinetic` (the series-wide node sweep used for Docker SD reviews).
- No "K0x"/episode-number jargon in narration or audience-facing slide text (plain "Video N of 14").
- Each deck renders with the port theme via the `kubernetes/style.css` shim (click it in the router to confirm).
- Each episode's outro names the next; K14 closes the series with a CTA (no next-video tease).
