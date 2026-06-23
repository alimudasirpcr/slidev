---
theme: default
title: "How Load Balancing Works — Animated"
info: |
  ## How Load Balancing Works — Animated (demo)
  Animated diagram: clients to a load balancer to servers, request packets flowing through
  (round-robin) + a failover slide. Gray bg, green + white. CSS motion-path (robust in Slidev).
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  mono: JetBrains Mono
---

<div style="position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 85% 75% at 50% 42%, #353b42, #2b3036 74%)"></div>

<div style="position:relative;z-index:1" class="text-center">
<div style="color:#ffffff;font-size:40px;font-weight:700">How Load Balancing Works</div>
<div style="color:#9aa3ac;font-size:24px;margin-bottom:10px">one entry point spreads requests across many servers</div>
<div style="position:relative;width:1600px;height:680px;margin:0 auto">
<svg viewBox="0 0 1600 680" style="position:absolute;inset:0;width:100%;height:100%">
<defs><marker id="ah" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#34d399"/></marker></defs>
<path class="flow-edge" d="M300 170 C480 170 560 340 690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<path class="flow-edge" d="M300 340 L690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<path class="flow-edge" d="M300 510 C480 510 560 340 690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<path class="flow-edge" d="M970 340 C1130 340 1180 170 1300 170" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<path class="flow-edge" d="M970 340 L1300 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<path class="flow-edge" d="M970 340 C1130 340 1180 510 1300 510" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah)"/>
<rect x="80" y="120" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="178" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="80" y="290" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="348" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="80" y="460" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="518" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="690" y="270" width="280" height="140" rx="20" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="3"/><text x="830" y="338" text-anchor="middle" fill="#34d399" font-size="28" font-weight="700" font-family="Archivo">LOAD BALANCER</text><text x="830" y="372" text-anchor="middle" fill="#c7cdd4" font-size="19" font-family="Archivo">distributes requests</text>
<rect x="1300" y="120" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><circle cx="1495" cy="145" r="7" fill="#34d399"/><text x="1410" y="178" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Server 1</text>
<rect x="1300" y="290" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><circle cx="1495" cy="315" r="7" fill="#34d399"/><text x="1410" y="348" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Server 2</text>
<rect x="1300" y="460" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><circle cx="1495" cy="485" r="7" fill="#34d399"/><text x="1410" y="518" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Server 3</text>
</svg>
<div class="flow-packet" style="offset-path:path('M300 170 C480 170 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6)"></div>
<div class="flow-packet" style="offset-path:path('M300 170 C480 170 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:1s"></div>
<div class="flow-packet" style="offset-path:path('M300 340 L690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:0.5s"></div>
<div class="flow-packet" style="offset-path:path('M300 340 L690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:1.4s"></div>
<div class="flow-packet" style="offset-path:path('M300 510 C480 510 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:0.2s"></div>
<div class="flow-packet" style="offset-path:path('M300 510 C480 510 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:1.2s"></div>
<div class="flow-packet" style="offset-path:path('M970 340 C1130 340 1180 170 1300 170');background:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.7);--flow-delay:0.3s"></div>
<div class="flow-packet" style="offset-path:path('M970 340 L1300 340');background:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.7);--flow-delay:0.95s"></div>
<div class="flow-packet" style="offset-path:path('M970 340 C1130 340 1180 510 1300 510');background:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.7);--flow-delay:1.6s"></div>
</div>
<div v-click style="color:#c7cdd4;font-size:25px;margin-top:6px">requests come in &nbsp;→&nbsp; the balancer sends each to the next server &nbsp;(<span style="color:#34d399">round-robin</span>)</div>
</div>

<!--
This is how load balancing works. On the left, three clients are sending requests — the white packets — and they all flow into one place: the load balancer in the middle. The balancer's whole job is to take that incoming traffic and spread it across the pool of servers on the right. Watch the green packets leave and rotate — server one, two, three, and back around. That's round-robin: each request goes to the next server, so none gets overloaded. One entry point in, evenly spread across many servers out.
-->

---

<div style="position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 85% 75% at 50% 42%, #353b42, #2b3036 74%)"></div>

<div style="position:relative;z-index:1" class="text-center">
<div style="color:#ffffff;font-size:40px;font-weight:700">When a server fails</div>
<div style="color:#9aa3ac;font-size:24px;margin-bottom:10px">the balancer detects it and reroutes — users never notice</div>
<div style="position:relative;width:1600px;height:680px;margin:0 auto">
<svg viewBox="0 0 1600 680" style="position:absolute;inset:0;width:100%;height:100%">
<defs><marker id="ah2" markerWidth="9" markerHeight="9" refX="6.5" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#34d399"/></marker></defs>
<path class="flow-edge" d="M300 170 C480 170 560 340 690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah2)"/>
<path class="flow-edge" d="M300 340 L690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah2)"/>
<path class="flow-edge" d="M300 510 C480 510 560 340 690 340" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah2)"/>
<path class="flow-edge" d="M970 340 C1130 340 1180 170 1300 170" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah2)"/>
<path d="M970 340 L1300 340" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 12" opacity="0.4"/>
<path class="flow-edge" d="M970 340 C1130 340 1180 510 1300 510" fill="none" stroke="#34d399" stroke-width="3" opacity="0.55" marker-end="url(#ah2)"/>
<rect x="80" y="120" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="178" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="80" y="290" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="348" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="80" y="460" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><text x="190" y="518" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Client</text>
<rect x="690" y="270" width="280" height="140" rx="20" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="3"/><text x="830" y="338" text-anchor="middle" fill="#34d399" font-size="28" font-weight="700" font-family="Archivo">LOAD BALANCER</text><text x="830" y="372" text-anchor="middle" fill="#c7cdd4" font-size="19" font-family="Archivo">health checks ✓</text>
<rect x="1300" y="120" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><circle cx="1495" cy="145" r="7" fill="#34d399"/><text x="1410" y="178" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Server 1</text>
<rect x="1300" y="290" width="220" height="100" rx="14" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="2" stroke-dasharray="8 7"/><circle cx="1495" cy="315" r="7" fill="#ef4444"/><text x="1404" y="343" text-anchor="middle" fill="#ef4444" font-size="26" font-weight="700" font-family="Archivo">Server 2</text><text x="1404" y="370" text-anchor="middle" fill="#ef8a7a" font-size="17" font-family="Archivo">✕ down</text>
<rect x="1300" y="460" width="220" height="100" rx="14" fill="#1c2024" stroke="#fff" stroke-width="2"/><circle cx="1495" cy="485" r="7" fill="#34d399"/><text x="1410" y="518" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="Archivo">Server 3</text>
</svg>
<div class="flow-packet" style="offset-path:path('M300 170 C480 170 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6)"></div>
<div class="flow-packet" style="offset-path:path('M300 340 L690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:0.7s"></div>
<div class="flow-packet" style="offset-path:path('M300 510 C480 510 560 340 690 340');background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.6);--flow-delay:1.3s"></div>
<div class="flow-packet" style="offset-path:path('M970 340 C1130 340 1180 170 1300 170');background:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.7);--flow-dur:1.6s;--flow-delay:0.3s"></div>
<div class="flow-packet" style="offset-path:path('M970 340 C1130 340 1180 510 1300 510');background:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.7);--flow-dur:1.6s;--flow-delay:1.1s"></div>
</div>
<div v-click style="color:#c7cdd4;font-size:25px;margin-top:6px">Server 2 is down → the balancer skips it and routes only to <span style="color:#34d399">healthy</span> servers</div>
</div>

<!--
Now the real superpower. Server 2 has failed — it's gone red and dashed, marked down. How does the balancer know? It runs health checks, quietly pinging each server. The moment Server 2 stops responding, the balancer takes it out of rotation — notice the green packets now flow only to Server 1 and Server 3, and nothing goes to the dead server. To every client, the site keeps working perfectly. That automatic detect-and-reroute is exactly why load balancers are the backbone of high availability.
-->
