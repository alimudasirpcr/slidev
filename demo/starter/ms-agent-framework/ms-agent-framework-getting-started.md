---
theme: default
title: "Microsoft Agent Framework — Getting Started"
info: |
  ## Microsoft Agent Framework — Getting Started
  A detailed walkthrough of the official 6-step get-started path: First Agent → Tools →
  Multi-Turn → Memory → Workflows → Hosting. Python + .NET side by side.
  Source: learn.microsoft.com/en-us/agent-framework/get-started/
class: wb-deck
canvasWidth: 1920
layout: center
transition: fade
mdc: true
drawings:
  persist: false
fonts:
  sans: Inter
  serif: Space Grotesk
  mono: JetBrains Mono
  weights: '400,500,600,700'
---

<div class="wb-pill">Microsoft Learn · Agent Framework</div>

<div class="wb-display mt-5" style="font-size:72px">Microsoft <span class="wb-pink">Agent Framework</span></div>

<div class="wb-lead mt-3">the official get-started path — build an agent, then add tools, memory, workflows &amp; hosting</div>

<div v-click class="wb-flow mt-8">
<div class="wb-chip purple">Python</div>
<div class="wb-chip">C# / .NET</div>
<div class="wb-chip pink">Microsoft Foundry · Azure OpenAI</div>
</div>

<div v-click class="wb-small mt-7" style="color:var(--wb-dim)">6 steps, each building on the last · code shown in both languages</div>

<!--
This is a detailed walkthrough of Microsoft's official Agent Framework getting-started path. It's a build-one-concept-at-a-time tutorial: you start with a single agent, then progressively add tools, multi-turn conversations, memory, workflows, and hosting. Everything works in two languages — Python and C# on .NET — and the default backend in the docs is Microsoft Foundry on Azure OpenAI. Six steps, each building on the last. Let's walk through all of them.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>The path</div>

<h1>Six steps</h1>

<div class="grid grid-cols-2 gap-3 mt-6" style="max-width:1180px">
<div class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">1</span><div><b>Your First Agent</b><div class="wb-small wb-dim">create, run, stream</div></div></div>
<div v-click class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">2</span><div><b>Add Tools</b><div class="wb-small wb-dim">function calling</div></div></div>
<div v-click class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">3</span><div><b>Multi-Turn</b><div class="wb-small wb-dim">sessions / state</div></div></div>
<div v-click class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">4</span><div><b>Memory &amp; Persistence</b><div class="wb-small wb-dim">context providers</div></div></div>
<div v-click class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">5</span><div><b>Workflows</b><div class="wb-small wb-dim">executors + edges</div></div></div>
<div v-click class="wb-flow" style="justify-content:flex-start;gap:12px"><span class="wb-step">6</span><div><b>Host Your Agent</b><div class="wb-small wb-dim">A2A, OpenAI, durable, AG-UI</div></div></div>
</div>

<!--
Here's the whole path on one screen. Step one, your first agent — create it, run it, stream the response. Step two, add tools — give it function calling. Step three, multi-turn — maintain conversation state with sessions. Step four, memory and persistence — inject context with providers. Step five, workflows — chain steps with executors and edges. And step six, hosting — expose the agent over protocols like A2A and OpenAI-compatible endpoints. Each step adds exactly one new idea, so it never feels overwhelming.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Setup</div>

<h1>Install &amp; configure</h1>

<div class="grid grid-cols-2 gap-6 mt-5">
<div>
<div class="wb-chip purple mb-2">Python</div>
<div class="wb-code"><div>pip install agent-framework</div></div>
</div>
<div>
<div class="wb-chip mb-2">C# / .NET</div>
<div class="wb-code" style="font-size:18px"><div>dotnet add package Azure.AI.Projects --prerelease</div><div>dotnet add package Azure.Identity</div><div>dotnet add package Microsoft.Agents.AI.Foundry --prerelease</div></div>
</div>
</div>

<div v-click class="el-card warn mt-6" style="max-width:1180px"><div style="font-size:23px"><ph-warning-fill class="wb-amber" /> <b>Credentials:</b> samples use <code>DefaultAzureCredential</code> for dev. In production prefer a specific credential (e.g. <code>ManagedIdentityCredential</code>) to avoid latency &amp; security risks.</div></div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)">Python tip: the framework does <b style="color:var(--wb-ink)">not</b> auto-load <code>.env</code> — call <code>load_dotenv()</code> yourself</div>

<!--
First, setup. In Python it's a single package: pip install agent-framework. In .NET you add a few NuGet packages — Azure dot AI dot Projects, Azure dot Identity, and Microsoft dot Agents dot AI dot Foundry. One important warning the docs repeat on every page: the samples use DefaultAzureCredential because it's convenient for development, but in production you should use a specific credential like ManagedIdentityCredential, to avoid latency and security risks from its fallback probing. And a Python gotcha: the framework does not automatically load a dot-env file — you have to call load_dotenv yourself.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 1 · concept</div>

<h1>① Your first agent</h1>

<div class="wb-lead mt-3" style="font-size:30px">An <b style="color:var(--wb-ink)">agent</b> = a client (the model) + a name + <b style="color:var(--wb-ink)">instructions</b>. Then you <code>run</code> it.</div>

<div class="wb-flow mt-9">
<div class="wb-node ai"><div class="ico"><ph-plug-fill /></div><div><div class="nm">Chat Client</div><div class="sub">the model</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ai"><div class="ico"><ph-robot-fill /></div><div><div class="nm">Agent</div><div class="sub">name + instructions</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-chat-text-fill /></div><div><div class="nm">run()</div><div class="sub">response</div></div></div>
</div>

<div v-click class="wb-small mt-9" style="color:var(--wb-dim)">two ways to get output: <b style="color:var(--wb-ink)">non-streaming</b> (full answer) or <b style="color:var(--wb-ink)">streaming</b> (token by token)</div>

<!--
Step one: your first agent. The recipe is simple — an agent is a chat client, which is the model connection, plus a name and a set of instructions, its system prompt. Once you've built it, you call run. And there are two ways to get the output: non-streaming, where you wait for the full answer, or streaming, where you receive tokens as they're generated, which feels much more responsive in a UI.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 1 · code</div>

<h1>Create &amp; run</h1>

<div class="grid grid-cols-2 gap-6 mt-4">
<div>
<div class="wb-chip purple mb-2">Python</div>
<div class="wb-code" style="font-size:16px">
<div>client = FoundryChatClient(</div>
<div>&nbsp;&nbsp;project_endpoint=<span class="s">"https://…ai.azure.com"</span>,</div>
<div>&nbsp;&nbsp;model=<span class="s">"gpt-4o"</span>, credential=AzureCliCredential())</div>
<div>agent = Agent(client=client, name=<span class="s">"HelloAgent"</span>,</div>
<div>&nbsp;&nbsp;instructions=<span class="s">"You are friendly. Be brief."</span>)</div>
<div class="c mt-2"># non-streaming</div>
<div>result = <span class="k">await</span> agent.run(<span class="s">"Capital of France?"</span>)</div>
<div class="c mt-2"># streaming</div>
<div><span class="k">async for</span> chunk <span class="k">in</span> agent.run(q, stream=<span class="k">True</span>):</div>
<div>&nbsp;&nbsp;print(chunk.text, end=<span class="s">""</span>)</div>
</div>
</div>
<div>
<div class="wb-chip mb-2">C# / .NET</div>
<div class="wb-code" style="font-size:16px">
<div>AIAgent agent = <span class="k">new</span> AIProjectClient(</div>
<div>&nbsp;&nbsp;<span class="k">new</span> Uri(endpoint), <span class="k">new</span> DefaultAzureCredential())</div>
<div>&nbsp;&nbsp;.AsAIAgent(model: deploymentName,</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;instructions: <span class="s">"You are friendly. Be brief."</span>,</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;name: <span class="s">"HelloAgent"</span>);</div>
<div class="c mt-2">// non-streaming</div>
<div>Console.WriteLine(<span class="k">await</span> agent.RunAsync(q));</div>
<div class="c mt-2">// streaming</div>
<div><span class="k">await foreach</span> (<span class="k">var</span> u <span class="k">in</span> agent.RunStreamingAsync(q))</div>
<div>&nbsp;&nbsp;Console.Write(u);</div>
</div>
</div>
</div>

<!--
Here's the code, side by side. In Python: build a FoundryChatClient with your project endpoint, model, and credential, then wrap it in an Agent with a name and instructions. Call await agent dot run for the full answer, or loop over agent dot run with stream equals true and print each chunk's text. In .NET it's the same shape: new AIProjectClient, call AsAIAgent with the model, instructions, and name, then await RunAsync for the full answer, or await foreach over RunStreamingAsync for streaming. Notice how closely the two languages mirror each other — that's true across the whole framework.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 2 · concept</div>

<h1>② Add tools</h1>

<div class="wb-lead mt-3" style="font-size:29px">A <b style="color:var(--wb-ink)">tool</b> is just a typed function with a <b style="color:var(--wb-ink)">description</b>. The model calls it automatically when relevant.</div>

<div class="grid grid-cols-2 gap-6 mt-6">
<div v-click class="el-card"><div class="hd"><ph-tag-fill class="wb-pink" /> the description matters</div><div style="font-size:23px">the model decides <b>when</b> to call a tool from its description &amp; parameter docs — write them well.</div></div>
<div v-click class="el-card"><div class="hd"><ph-shield-check-fill class="wb-amber" /> approval mode</div><div style="font-size:23px">Python <code>@tool(approval_mode=…)</code> — use <code>"always_require"</code> in prod to confirm before running.</div></div>
</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> CONCEPT · this is <b style="color:var(--wb-purple)">function calling</b> — the model emits a structured call, the framework runs your code</div>

<!--
Step two: add tools. A tool is just a typed function with a description — and the model calls it automatically whenever it's relevant to the user's request. Two things to know. First, the description matters enormously: the model decides when to call a tool purely from its description and its parameter docs, so write them clearly. Second, approval mode: in Python the at-tool decorator takes an approval mode, and in production you'll often set it to always-require, so a human confirms before a tool actually runs. Conceptually, this is function calling — the model emits a structured call, and the framework runs your code and feeds the result back.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 2 · code</div>

<h1>Define &amp; register a tool</h1>

<div class="grid grid-cols-2 gap-6 mt-4">
<div>
<div class="wb-chip purple mb-2">Python · @tool</div>
<div class="wb-code" style="font-size:16px">
<div><span class="k">@tool</span>(approval_mode=<span class="s">"never_require"</span>)</div>
<div><span class="k">def</span> get_weather(</div>
<div>&nbsp;&nbsp;location: Annotated[str, Field(</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;description=<span class="s">"The location."</span>)]) -&gt; str:</div>
<div>&nbsp;&nbsp;<span class="s">"""Get the weather for a location."""</span></div>
<div>&nbsp;&nbsp;<span class="k">return</span> <span class="s">f"… {location} …"</span></div>
<div class="mt-2">agent = Agent(client=client,</div>
<div>&nbsp;&nbsp;tools=[get_weather], …)</div>
</div>
</div>
<div>
<div class="wb-chip mb-2">C# · [Description]</div>
<div class="wb-code" style="font-size:16px">
<div>[Description(<span class="s">"Get the weather…"</span>)]</div>
<div><span class="k">static</span> string GetWeather(</div>
<div>&nbsp;&nbsp;[Description(<span class="s">"The location."</span>)] string location)</div>
<div>&nbsp;&nbsp;=&gt; <span class="s">$"… {location} …"</span>;</div>
<div class="mt-2">agent = …AsAIAgent(model,</div>
<div>&nbsp;&nbsp;instructions,</div>
<div>&nbsp;&nbsp;tools: [AIFunctionFactory.Create(GetWeather)]);</div>
</div>
</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)">then just ask — "What's the weather in Amsterdam?" — and the agent calls the tool itself</div>

<!--
The code. In Python, you decorate a function with at-tool, type its parameters with Annotated and a Field description, and write a docstring — that docstring becomes the tool's description. Then pass tools equals a list containing your function. In .NET, you put Description attributes on the method and its parameters, and register it with AIFunctionFactory dot Create inside the tools array. That's it. Now you just ask a natural question — what's the weather in Amsterdam — and the agent decides on its own to call your tool, runs it, and uses the result in its answer.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 3 · concept + code</div>

<h1>③ Multi-turn conversations</h1>

<div class="wb-lead mt-2" style="font-size:28px">A <b style="color:var(--wb-ink)">session</b> carries history across calls — so the agent remembers earlier turns.</div>

<div class="grid grid-cols-2 gap-6 mt-5">
<div>
<div class="wb-chip purple mb-2">Python</div>
<div class="wb-code" style="font-size:17px">
<div>session = agent.create_session()</div>
<div><span class="k">await</span> agent.run(<span class="s">"I'm Alice, I love hiking."</span>,</div>
<div>&nbsp;&nbsp;session=session)</div>
<div><span class="k">await</span> agent.run(<span class="s">"What do you know about me?"</span>,</div>
<div>&nbsp;&nbsp;session=session)</div>
</div>
</div>
<div>
<div class="wb-chip mb-2">C# / .NET</div>
<div class="wb-code" style="font-size:17px">
<div>AgentSession session =</div>
<div>&nbsp;&nbsp;<span class="k">await</span> agent.CreateSessionAsync();</div>
<div><span class="k">await</span> agent.RunAsync(<span class="s">"I'm Alice…"</span>, session);</div>
<div><span class="k">await</span> agent.RunAsync(</div>
<div>&nbsp;&nbsp;<span class="s">"What do you know about me?"</span>, session);</div>
</div>
</div>
</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> CONCEPT · without a session each <code>run</code> is amnesiac — the session is the conversation's <b style="color:var(--wb-purple)">short-term memory</b></div>

<!--
Step three: multi-turn conversations. The key object is a session, which carries the conversation history across calls so the agent remembers what was said earlier. In Python you create one with agent dot create-session, then pass session equals session to each run. In .NET it's await agent dot CreateSessionAsync, then pass the session as an argument to RunAsync. Now the agent remembers that Alice loves hiking on the second turn. Concept: without a session, every run is amnesiac — it has no idea about previous messages. The session is the conversation's short-term memory.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 4 · concept</div>

<h1>④ Memory &amp; persistence</h1>

<div class="wb-lead mt-3" style="font-size:28px">Two layers: <b style="color:var(--wb-ink)">history providers</b> store the messages · <b style="color:var(--wb-ink)">context providers</b> inject extra context each run.</div>

<div class="grid grid-cols-2 gap-6 mt-6">
<div v-click class="el-card"><div class="hd"><ph-archive-fill class="wb-blue" /> history provider</div><div style="font-size:23px">stores chat history. Default is in-memory or service-side; swap in your own (DB) for durability.</div></div>
<div v-click class="el-card"><div class="hd"><ph-brain-fill class="wb-purple" /> context provider</div><div style="font-size:23px">runs <code>before_run</code> / <code>after_run</code> to inject instructions &amp; remember facts.</div></div>
</div>

<div v-click class="wb-theory mt-6"><ph-graduation-cap-fill /> CONCEPT · session = <b>short-term</b> (this conversation) · providers = <b>long-term</b> (across sessions)</div>

<!--
Step four: memory and persistence — the deepest step. There are two layers. History providers store the actual messages — the default is in memory, or in the AI service itself, but you can swap in your own database-backed one for durability. Context providers are richer: they run hooks before and after each run, letting you inject extra instructions into the prompt and extract facts to remember afterward. The mental model: the session from step three is short-term memory for one conversation, while providers give you long-term memory that persists across sessions.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 4 · Python context provider</div>

<h1>A custom memory provider</h1>

<div class="wb-code mt-4" style="max-width:1180px;font-size:17px">
<div><span class="k">class</span> UserMemoryProvider(ContextProvider):</div>
<div>&nbsp;&nbsp;<span class="k">async def</span> before_run(self, *, context, state, **kw):</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;name = state.get(<span class="s">"user_name"</span>)</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;context.extend_instructions(self.source_id,</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="s">f"The user's name is {name}. Address them by it."</span>)</div>
<div>&nbsp;&nbsp;<span class="k">async def</span> after_run(self, *, context, state, **kw):</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="c"># parse "my name is …" from messages → state["user_name"]</span></div>
<div class="mt-2">agent = Agent(client, context_providers=[UserMemoryProvider()], …)</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)"><code>before_run</code> shapes the prompt from stored state · <code>after_run</code> writes new facts back to <code>state</code></div>

<!--
Here's a custom memory provider in Python. You subclass ContextProvider and implement two hooks. Before-run reads the stored state — say the user's name — and calls context dot extend-instructions to inject a personalization line into the prompt, like "the user's name is Alice, address them by it." After-run looks at the messages and writes new facts back into state — for example, parsing out a name when the user says "my name is." Then you attach it with context-providers equals a list. So before-run shapes the prompt from memory, and after-run updates that memory. That's a complete, self-contained memory loop in about ten lines.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 4 · providers in practice</div>

<h1>Built-in &amp; third-party stores</h1>

<div class="grid grid-cols-2 gap-6 mt-5">
<div class="flex flex-col gap-3">
<div v-click class="wb-chip purple"><ph-database-fill /> InMemoryHistoryProvider — local persistence</div>
<div v-click class="wb-chip purple"><ph-cloud-fill /> Mem0ContextProvider — agent memory service</div>
<div v-click class="wb-chip purple"><ph-clipboard-text-fill /> audit store — store_context_messages=True</div>
</div>
<div v-click class="el-card warn"><div style="font-size:22px;line-height:1.45"><b>Two rules:</b><br>• only <b>one</b> history provider with <code>load_messages=True</code><br>• put the <b>audit</b> store <b>last</b> in the list</div></div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">.NET equivalent: default <code>InMemoryChatHistoryProvider</code>, or a custom one via <code>ChatClientAgentOptions.ChatHistoryProvider</code></div>

<!--
In practice you compose providers. Python ships an InMemoryHistoryProvider for local persistence across sessions, a Mem0 context provider that connects to a dedicated agent-memory service, and you can add an audit store by setting store-context-messages to true. Two rules to avoid bugs: only one history provider should have load-messages set to true, so you don't replay the same messages twice; and put the audit store last in the list, so it captures context added by the others. On the .NET side, the equivalent is the default InMemoryChatHistoryProvider, or you supply a custom one through ChatClientAgentOptions dot ChatHistoryProvider.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 5 · concept</div>

<h1>⑤ Workflows</h1>

<div class="wb-lead mt-3" style="font-size:29px">Chain steps as <b style="color:var(--wb-ink)">executors</b> connected by <b style="color:var(--wb-ink)">edges</b> — each step transforms data and passes it on.</div>

<div class="wb-flow mt-9">
<div class="wb-node"><div class="ico"><ph-text-aa-fill /></div><div><div class="nm">Executor A</div><div class="sub">uppercase</div></div></div>
<div class="wb-wire">edge</div>
<div class="wb-node"><div class="ico"><ph-arrow-u-up-left-fill /></div><div><div class="nm">Executor B</div><div class="sub">reverse</div></div></div>
<div class="wb-wire short"></div>
<div class="wb-node ok"><div class="ico"><ph-flag-fill /></div><div><div class="nm">output</div></div></div>
</div>

<div v-click class="wb-theory mt-9"><ph-graduation-cap-fill /> CONCEPT · a workflow is a <b style="color:var(--wb-purple)">graph</b> — nodes are executors (functions or agents), edges define the data flow</div>

<!--
Step five: workflows. This is how you chain multiple steps together. Each step is an executor — a unit that transforms data — and you connect executors with edges that define how data flows from one to the next. In the docs' example, executor A uppercases the text, an edge passes it to executor B which reverses it, and the result is the output. Concept: a workflow is just a graph. The nodes are executors — which can be plain functions or even whole agents — and the edges define the data flow between them. This is the same mental model as the n8n canvas, but expressed in code.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 5 · code (.NET)</div>

<h1>Build &amp; run a workflow</h1>

<div class="wb-code mt-4" style="max-width:1220px;font-size:17px">
<div class="c">// executors</div>
<div>Func&lt;string,string&gt; up = s =&gt; s.ToUpperInvariant();</div>
<div><span class="k">var</span> uppercase = up.BindAsExecutor(<span class="s">"Uppercase"</span>);</div>
<div><span class="k">class</span> ReverseTextExecutor() : Executor&lt;string,string&gt;(<span class="s">"Reverse"</span>) {</div>
<div>&nbsp;&nbsp;<span class="k">public override</span> ValueTask&lt;string&gt; HandleAsync(string m, IWorkflowContext c, …)</div>
<div>&nbsp;&nbsp;&nbsp;&nbsp;=&gt; ValueTask.FromResult(string.Concat(m.Reverse())); }</div>
<div class="c mt-2">// build: connect with an edge, mark the output</div>
<div>WorkflowBuilder b = <span class="k">new</span>(uppercase);</div>
<div>b.AddEdge(uppercase, reverse).WithOutputFrom(reverse);</div>
<div><span class="k">await using</span> Run run = <span class="k">await</span> InProcessExecution.RunAsync(b.Build(), <span class="s">"Hello!"</span>);</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)">read results from <code>run.NewEvents</code> (e.g. <code>ExecutorCompletedEvent</code>) · Python uses the same executors-and-edges model</div>

<!--
The .NET code. You define executors two ways: wrap a plain function with BindAsExecutor, or subclass Executor-of-string-string and override HandleAsync — here reversing the string. Then you build: create a WorkflowBuilder seeded with the first executor, call AddEdge to connect uppercase to reverse, and WithOutputFrom to mark which executor produces the final output. Run it with InProcessExecution dot RunAsync, and read results from run dot NewEvents — for instance, ExecutorCompletedEvent tells you what each step produced. Python uses the exact same executors-and-edges model; the getting-started page points to a full runnable sample for it.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 6 · concept</div>

<h1>⑥ Host your agent</h1>

<div class="wb-lead mt-2" style="font-size:27px">Make your agent reachable by users and other agents — pick a protocol for your use case.</div>

<table class="sig-table mt-4" style="max-width:1240px;font-size:24px">
<thead><tr><th>Option</th><th>Best for</th></tr></thead>
<tbody>
<tr><td class="wb-pink"><b>A2A Protocol</b></td><td>multi-agent systems</td></tr>
<tr v-click><td class="wb-pink"><b>OpenAI-compatible endpoints</b></td><td>OpenAI-style clients (Chat Completions / Responses)</td></tr>
<tr v-click><td class="wb-pink"><b>Durable Extension</b></td><td>long-running, reliable workloads (Azure Functions / self-host)</td></tr>
<tr v-click><td class="wb-pink"><b>AG-UI Protocol</b></td><td>web frontends</td></tr>
</tbody>
</table>

<!--
Step six: hosting — making your agent reachable by users and by other agents. The framework gives you four options, and you pick based on your use case. A2A, the agent-to-agent protocol, for multi-agent systems where agents talk to each other. OpenAI-compatible endpoints, exposing Chat Completions or Responses APIs, so any OpenAI-style client can call your agent. The Durable Extension, for long-running, reliable workloads on Azure Functions or self-hosted compute. And the AG-UI protocol, for building web frontends. Same agent underneath — you just bolt on the protocol you need.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 6 · code (.NET)</div>

<h1>Host in ASP.NET Core</h1>

<div class="wb-code mt-4" style="max-width:1240px;font-size:17px">
<div class="c">// 1. register a chat client, then the agent (DI)</div>
<div>builder.Services.AddSingleton(chatClient);</div>
<div><span class="k">var</span> agent = builder.AddAIAgent(<span class="s">"pirate"</span>,</div>
<div>&nbsp;&nbsp;instructions: <span class="s">"You are a pirate. Speak like a pirate"</span>,</div>
<div>&nbsp;&nbsp;chatClientServiceKey: <span class="s">"chat-model"</span>)</div>
<div>&nbsp;&nbsp;.WithAITool(<span class="k">new</span> MyTool()).WithInMemorySessionStore();</div>
<div class="c mt-2">// 2. expose it over a protocol (A2A)</div>
<div>builder.Services.AddA2AServer();</div>
<div><span class="k">var</span> app = builder.Build();</div>
<div>app.MapA2AServer(); app.Run();</div>
</div>

<div v-click class="wb-small mt-4" style="color:var(--wb-dim)"><code>AddWorkflow(...)</code> coordinates multiple agents (<code>BuildSequential</code> / <code>BuildConcurrent</code>) · <code>.AddAsAIAgent()</code> exposes a workflow as an agent</div>

<!--
The .NET hosting code uses the Microsoft dot Agents dot AI dot Hosting library and plugs into ASP.NET Core's dependency injection. First, register a chat client as a singleton, then call builder dot AddAIAgent with a name and instructions — that returns a builder you can chain, adding tools with WithAITool and a session store with WithInMemorySessionStore. Then expose it over a protocol: AddA2AServer, build the app, MapA2AServer, and run. There's also AddWorkflow to coordinate multiple agents — BuildSequential or BuildConcurrent — and you call AddAsAIAgent to expose a whole workflow as a single agent so it can use these protocol adapters too.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Step 6 · code (Python)</div>

<h1>Host on Azure Functions</h1>

<div class="grid grid-cols-2 gap-6 mt-4 items-start">
<div class="wb-code" style="font-size:17px">
<div>pip install agent-framework-azurefunctions --pre</div>
<div class="mt-2 c"># wrap your Agent in AgentFunctionApp</div>
<div><span class="k">from</span> agent_framework.azure <span class="k">import</span> AgentFunctionApp</div>
<div>app = AgentFunctionApp(agents=[_create_agent()])</div>
<div class="mt-2 c"># run locally</div>
<div>func start</div>
</div>
<div class="wb-code" style="font-size:16px">
<div class="c"># then invoke over HTTP</div>
<div>curl -X POST \</div>
<div>&nbsp;&nbsp;localhost:7071/api/agents/Joker/run \</div>
<div>&nbsp;&nbsp;-H <span class="s">"Content-Type: text/plain"</span> \</div>
<div>&nbsp;&nbsp;-d <span class="s">"Tell me a joke about the cloud."</span></div>
</div>
</div>

<div v-click class="wb-small mt-5" style="color:var(--wb-dim)">your agent is now a real HTTP endpoint — <code>/api/agents/&lt;Name&gt;/run</code></div>

<!--
On the Python side, hosting goes through Azure Functions. Install the agent-framework-azurefunctions package, wrap your agent in an AgentFunctionApp, and run it locally with func start using the Azure Functions Core Tools. That instantly turns your agent into a real HTTP endpoint — slash api slash agents slash your-agent-name slash run. Then you can invoke it with a simple curl POST, sending the user's message as the body. So in just a few lines, the same agent you built in step one is now a hosted service that anything can call over HTTP.
-->

---
class: wb-deck center
---

<div class="el-kicker"><span class="dot"></span>The mental model</div>

<h1>Each step = one agent concept</h1>

<div class="grid grid-cols-2 gap-x-8 gap-y-2 mt-5" style="max-width:1100px;margin-left:auto;margin-right:auto;text-align:left">
<div><span class="wb-step" style="width:34px;height:34px;font-size:18px">1</span> <b class="wb-pink">the model + a prompt</b></div>
<div v-click><span class="wb-step" style="width:34px;height:34px;font-size:18px">2</span> <b class="wb-pink">tools / function calling</b></div>
<div v-click><span class="wb-step" style="width:34px;height:34px;font-size:18px">3</span> <b class="wb-pink">short-term memory (session)</b></div>
<div v-click><span class="wb-step" style="width:34px;height:34px;font-size:18px">4</span> <b class="wb-pink">long-term memory (providers)</b></div>
<div v-click><span class="wb-step" style="width:34px;height:34px;font-size:18px">5</span> <b class="wb-pink">orchestration (workflows)</b></div>
<div v-click><span class="wb-step" style="width:34px;height:34px;font-size:18px">6</span> <b class="wb-pink">deployment (hosting)</b></div>
</div>

<!--
Step back and notice the shape of the whole tutorial — each step maps to one fundamental agent concept. Step one is the model plus a prompt. Step two is tools, or function calling. Step three is short-term memory, the session. Step four is long-term memory, the providers. Step five is orchestration, composing steps into workflows. And step six is deployment, hosting it behind a protocol. Learn these six ideas and you understand not just this framework, but agents in general — every agent platform is some arrangement of these same pieces.
-->

---
class: wb-deck
---

<div class="el-kicker"><span class="dot"></span>Cheat sheet</div>

<h1>Python ↔ .NET quick reference</h1>

<table class="sig-table mt-4" style="max-width:1280px;font-size:22px">
<thead><tr><th>Task</th><th>Python</th><th>C# / .NET</th></tr></thead>
<tbody>
<tr><td>create agent</td><td class="wb-mono wb-amber">Agent(client, …)</td><td class="wb-mono wb-amber">client.AsAIAgent(…)</td></tr>
<tr v-click><td>run / stream</td><td class="wb-mono wb-amber">agent.run(q[, stream=True])</td><td class="wb-mono wb-amber">RunAsync / RunStreamingAsync</td></tr>
<tr v-click><td>tool</td><td class="wb-mono wb-amber">@tool def …</td><td class="wb-mono wb-amber">[Description] + AIFunctionFactory.Create</td></tr>
<tr v-click><td>session</td><td class="wb-mono wb-amber">agent.create_session()</td><td class="wb-mono wb-amber">agent.CreateSessionAsync()</td></tr>
<tr v-click><td>memory</td><td class="wb-mono wb-amber">ContextProvider / HistoryProvider</td><td class="wb-mono wb-amber">ChatHistoryProvider</td></tr>
<tr v-click><td>workflow</td><td class="wb-mono wb-amber">executors + edges</td><td class="wb-mono wb-amber">WorkflowBuilder.AddEdge</td></tr>
<tr v-click><td>host</td><td class="wb-mono wb-amber">AgentFunctionApp</td><td class="wb-mono wb-amber">builder.AddAIAgent + A2A</td></tr>
</tbody>
</table>

<!--
Here's your cheat sheet — the whole API, Python next to .NET. Create an agent: Agent of client in Python, AsAIAgent in .NET. Run or stream: agent dot run with an optional stream flag, versus RunAsync and RunStreamingAsync. Tools: the at-tool decorator versus the Description attribute with AIFunctionFactory. Sessions: create-session versus CreateSessionAsync. Memory: context and history providers versus ChatHistoryProvider. Workflows: executors and edges versus WorkflowBuilder dot AddEdge. And hosting: AgentFunctionApp versus AddAIAgent with a protocol like A2A. Screenshot this — it's the entire framework on one row each.
-->

---
class: wb-deck center
---

<div class="wb-pill">Microsoft Agent Framework</div>

<h1 class="mt-5">From one agent to a <span class="wb-pink">hosted</span> system</h1>

<div v-click class="el-card mt-6" style="max-width:900px;margin-left:auto;margin-right:auto">
<div style="font-size:23px;line-height:1.5"><b>Go deeper:</b> every step has a full runnable sample in <code>github.com/microsoft/agent-framework</code> · the hosting page branches into <b>A2A</b>, <b>OpenAI endpoints</b>, <b>Durable Extension</b> &amp; <b>AG-UI</b> integration guides.</div>
</div>

<div v-click class="wb-small mt-6" style="color:var(--wb-dim)">docs: learn.microsoft.com/en-us/agent-framework/get-started/</div>

<!--
And that's the whole getting-started path — from a single agent in five lines to a hosted, multi-protocol system. To go deeper, every step links to a full runnable sample in the github dot com slash microsoft slash agent-framework repository, with parallel Python and .NET folders. And the hosting page branches into dedicated integration guides for A2A, OpenAI-compatible endpoints, the Durable Extension, and AG-UI. The full docs live at learn dot microsoft dot com slash agent-framework slash get-started. That's the Microsoft Agent Framework, end to end.
-->
