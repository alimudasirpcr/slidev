# Math Powers LLMs: A Complete Series Plan

**Series Goal:** Explain how mathematical concepts (vectors, matrices, softmax, attention, embeddings) directly control LLM behavior. For ML engineers, platform architects, and AI product leads.

**Audience:** Developers who interact with LLMs daily (prompt engineering, fine-tuning, deployment) but don't have a deep math background.

**Format:** 7 videos, ~12–15 min each. Each follows **Behavior First, Math Second** hook structure.

**Theme:** Built on `.glass-deck` (the `math-deck` chalkboard proposal below was deferred — glass became the series look).

**Key Constraint:** Every video MUST open with a real-world LLM behavior developers see, promise to explain it with math, deliver the math, then show a trace-along of the full pipeline.

**📦 STATUS (2026-06-14):** All 7 core videos are **BUILT and UPLOADED** to YouTube. The series is live. Focus has shifted from *building* to *positioning + filling gaps* — see the Post-Launch Strategy below.

---

## 📤 Post-Launch Strategy — Turning 7 Videos into a Complete "What Is an LLM & How It Works" Course

**The honest scope of the 7 uploaded videos:** they cover **how a *trained* LLM runs at inference** — the math that turns a prompt into the next token. That's a complete, coherent arc. What they do **not** cover (the gaps a viewer expecting "what is an LLM and how it works" would feel):

| Gap | Where it should live | Severity |
|---|---|---|
| **What an LLM fundamentally *is*** (a next-token predictor) — never stated head-on | new **Episode 0** | 🔴 high — it's the on-ramp |
| **How it *learns*** (loss → backprop → gradient descent; pretrain → fine-tune → RLHF) | new **Training** video | 🔴 high — biggest content hole |
| **Tokenization** (raw text → tokens) | `tokenization.md` exists, ~half-built | 🟡 medium — nearly free |
| **Sampling beyond temperature** (top-k / top-p / greedy) | could fold into a re-cut or short | 🟢 low |

### The strategy: extend + re-sequence around the live videos (do NOT re-upload the 7)

YouTube playback order is controlled by the **playlist**, not upload date — so new foundational videos can sit *first* even though they're uploaded *last*.

**Phase 1 — Reframe (metadata only, zero new video):**
- Rename the playlist + descriptions to the honest claim: **"How LLMs Work (The Math): from a word to the next token."** With that framing there is no "gap" — you never promised training. Fixes the "is it complete?" problem immediately.

**Phase 2 — Fill the two real holes (new videos, framed as the series *growing*, not *fixing*):**
- **Episode 0 — "What Is an LLM, Really?"** → the next-token-predictor mental model. Goes **first** in the playlist; ends by trailering V1 (Vectors). Highest ROI.
- **"How an LLM Learns" (Training)** → loss, backprop, gradient descent, pretrain→fine-tune→RLHF. Goes **after V6 Forward Pass** (training needs the forward pass) and pairs with V7 Scaling Laws (which already discusses loss).
- *(Optional)* **Tokenization** → finish `tokenization.md`; slot between Episode 0 and V1.

**Phase 3 — Stitch (so playlist order ≠ upload order):**
- One **playlist** in pedagogical order: `0 → tokenization → V1 … V7 → training`.
- **End screens + cards** on new videos pointing into the existing 7.
- **Pinned comment + description link** on each existing video: "New here? Start with Episode 0 →".

### Recommended pedagogical (playlist) order — final course
`Episode 0 (What is an LLM)` → `Tokenization` → `V1 Vectors` → `V2 Matrices` → `V3 Softmax` → `V4 Attention` → `V5 Embeddings & Position` → `V6 Forward Pass` → `How an LLM Learns (Training)` → `V7 Scaling Laws`

### New decks to build (same glass-deck + frame-accurate narration JSON convention)
| File | Working title | Status |
|---|---|---|
| `what-is-an-llm.md` | Episode 0 — What Is an LLM, Really? | ⏳ planned (build first) |
| `tokenization.md` | Tokenization — Text → Tokens | 🚧 ~half-built (finish) |
| `how-llms-learn.md` | How an LLM Learns (Training) | ⏳ planned |

---

## 60-Second Hook Blueprint (Every Video)

```
0:00–0:15  [The Hook]        Show a real LLM behavior or problem.
0:15–0:30  [The Reveal]      "This is actually controlled by one math concept."
0:30–0:45  [Visual Aha!]     Flash a simple diagram/animation.
0:45–1:00  [The Promise]     State what they'll understand by video end.
```

---

## Video 1: Vectors & Dot Products — The Language LLMs Speak ✅ BUILT 2026-06-13

**Status:** Complete deck (`vectors-dot-products.md`) + narration JSON (`vectors-dot-products-narration.json`)
- **Frames:** 65 (13 slides + 52 v-clicks) | **Duration:** ~12 min
- **Theme:** `.glass-deck` + new `.vector-transform` and `.equation-build` animation classes
- **Hook:** "How does an LLM know 'cat' and 'feline' mean the same thing?" → dot product measures vector similarity
- **Content:** What vectors are (lists of numbers), embeddings (learned spaces), dot product formula (multiply and sum), semantic clustering, trace-along (word → embedding lookup), real-world demo (semantic search by dot product), why it matters (foundation of all embeddings/search)
- **Key visual:** 2D vector space with 'cat', 'feline', 'kitten' clustering together; distance line showing high dot product; counter-example 'carburetor' far away

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Open text editor. Type side-by-side: "cat" | "feline"
- **Script:** "How does an LLM instantly know these two words mean almost the same thing, even though they share zero letters? It doesn't use a dictionary. To an AI, these words are just points floating in a 1,536-dimensional space."

**0:15–0:30 [The Reveal]**
- **Script:** "That magical 'understanding' is actually just ONE mathematical operation: the dot product. It measures how similar two vectors are. And this single operation is why embeddings work."

**0:30–0:45 [Visual Aha!]**
- Show two arrows in 2D space, slowly rotating toward each other.
- Color them: word "cat" = blue vector, "feline" = green vector.
- The angle between them shrinks, dot product value grows (overlay a number: 0.89).
- **Insight delivered:** "The closer the angle, the higher the dot product. Closer angle = more similar meaning."

**0:45–1:00 [The Promise]**
- **Script:** "In the next 10 minutes, you'll see why dot products are the heartbeat of every embedding-based search, why distance in vector space = semantic meaning, and why a model can compare 'cat' to a million other words in milliseconds."

### Content Flow (after hook)

1. **What is a vector?** — not an arrow (wrong), but a list of numbers. A word as coordinates in high-dimensional space.
2. **The dot product formula** — show it once, animate it once, then never show it again. Focus on intuition: "sum of products = how much two vectors point the same direction."
3. **Why embeddings work** — words with similar meanings land near each other. This is learned, not hand-coded.
4. **Trace-Along: "cat" → embedding vector** — visual animation showing a single word becoming a 1536-dimensional point (represented as a colored line/glow in abstract space).
5. **Real-world demo** — run a semantic search query in real time. Show the dot products between query and 5 documents. Highest score wins.

### Visual Strategy

- **Color coding:** Query vector = blue, Key vectors = green, Result scores = purple.
- **No static formulas.** Every equation animates in and animates out.
- **Animated 2D sphere:** Show how words cluster in embedding space. Rotate the view to emphasize high-dimensional geometry.
- **Live computation:** Show a real OpenAI embedding call, get the vector back, compute dot products with other vectors on screen.

### Estimated Frames
- Hook + intro: 6 frames
- What is a vector (3 slides, ~8 frames)
- Dot product intuition (2 slides, ~6 frames)
- Why embeddings (2 slides, ~8 frames)
- Trace-along demo (2 slides, ~10 frames)
- Real-world demo (1 slide, ~5 frames)
- Outro (1 frame)
- **Total: ~44 frames, ~12 min**

---

## Video 2: Matrices & Matrix Multiplication — The Bottleneck of Inference ✅ BUILT & UPLOADED

> Final: `matrices-matrix-multiplication.md` — 101 frames. Reworked to computational matmul, real dims (W_Q 4096², FF 4096×11008), memory-bandwidth myth-bust, trace-along.

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Side-by-side screen recording: 7B model streaming tokens at high speed (left), 70B model streaming slower (right).
- **Script:** "A 70B model takes 10× longer to answer than a 7B model. It's not because the logic is harder. Every single token it generates requires thousands of massive matrix multiplications. Today we look at the math that explains why size = slowness."

**0:15–0:30 [The Reveal]**
- **Script:** "Inside an LLM, there are no loops, no if-statements, no complex logic. Just matrices hitting matrices, over and over. The entire output is shaped by one fundamental operation: matrix multiplication."

**0:30–0:45 [Visual Aha!]**
- Show two small matrices (3×3 and 3×2) side-by-side.
- Animate their multiplication. Highlight one row × column combo in color, show the result pop up.
- Then ZOOM OUT to show massive matrices (10,000 × 10,000) and show the same animation at scale. Text: "×1000s of times per token."

**0:45–1:00 [The Promise]**
- **Script:** "By the end of this video, you'll understand why a 70B model is ~10× slower: it's 10× more matrix multiplications. You'll see what a matrix actually represents in a neural network, and why your GPU is screaming when you run inference."

### Content Flow

1. **What is a matrix?** — a grid of numbers. In an LLM, it's a "transformation" (takes input, outputs something new).
2. **Matrix multiplication visualized** — NOT doing manual row-by-column math. Show it as: "take one row, dot it with each column, fill the grid."
3. **Matrices inside an LLM** — weight matrices, embedding matrices, attention output matrices. Each one transforms the previous output.
4. **Why size = slowness** — 7B has ~7 billion parameters (matrix entries). 70B has 70 billion. More entries = more multiplications = more GPU cycles.
5. **Scaling laws insight** — bigger models need more compute. Show the power law: loss vs. parameters.
6. **Trace-Along: "Hello" → through weight matrix** — a single token becomes an embedding vector, gets multiplied by a weight matrix, produces a new vector. Animated step-by-step.

### Visual Strategy

- **Avoid manual math.** When you show matrix multiplication, use color overlays. Row = one color, matching column = another, result = third color.
- **Scale demonstration:** Start with 3×3, then 100×100, then 4096×4096, then 10,000×10,000. Show them getting harder to compute in real time.
- **GPU utilization graph:** Show how matrix size affects GPU memory and compute time (a curve, not a formula).
- **Side-by-side inference timing:** 7B vs 70B, showing token-by-token latency.

### Estimated Frames
- Hook + intro: 6 frames
- What is a matrix (2 slides, ~6 frames)
- Matrix multiplication (3 slides, ~12 frames)
- Matrices in LLMs (2 slides, ~8 frames)
- Scaling laws (2 slides, ~8 frames)
- Trace-along (2 slides, ~10 frames)
- Outro (1 frame)
- **Total: ~51 frames, ~13 min**

---

## Video 3: Softmax & Temperature — How LLMs Pick the Next Word ✅ BUILT & UPLOADED

> Final: `softmax-temperature.md` — 109 frames (22 slides + 87 v-clicks).

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Open Anthropic Claude console or OpenAI playground. Type a prompt.
- Show the **Temperature slider** at 0. Generate: boring, predictable output. "The best response is..."
- Move slider to 1.5. Regenerate: wild, chaotic, creative. "Let's build a sentient robot that..."
- **Script:** "When you change the temperature slider, what actually happens? The LLM doesn't get smarter or crazier. It is just running a single mathematical function called Softmax."

**0:15–0:30 [The Reveal]**
- **Script:** "Softmax takes raw neural network scores (which can be negative, huge, anything) and converts them into clean probabilities that sum to 1. Temperature is just a knob that warps those probabilities."

**0:30–0:45 [Visual Aha!]**
- Show a bar chart of raw scores: [2.1, 0.8, -1.3, 4.2, 1.1] (vocabulary predictions for next token).
- Animate softmax transformation: bars shrink/stretch, normalize, become probabilities: [0.12, 0.08, 0.01, 0.68, 0.11].
- Then show TEMPERATURE effect: at T=0, probabilities collapse to [0, 0, 0, 1, 0] (always pick highest). At T=2, they flatten: [0.25, 0.23, 0.15, 0.28, 0.20] (much more random).

**0:45–1:00 [The Promise]**
- **Script:** "In the next 8 minutes, you'll see the softmax equation (yes, just once), understand why raw scores need to be probabilities, and know exactly why temperature controls the 'creativity' of your model outputs."

### Content Flow

1. **The problem softmax solves** — neural networks output raw scores (unbounded, negative, huge). We need probabilities (0–1, sum to 1).
2. **The softmax formula** — show ONCE. Animate it on a real example. Then retire it.
3. **Why it's called softmax** — "soft" because it's differentiable (useful for training), "max" because it emphasizes the largest values.
4. **Temperature as a scaling factor** — dividing the scores by temperature before softmax. Low T = sharp (confident). High T = flat (uncertain).
5. **Real-world trace:** A prompt "Write a poem" → neural network outputs raw logits → softmax converts → sample a token based on probabilities → next iteration.
6. **Demo:** Generate text at T=0 (repetitive), T=0.7 (balanced), T=1.5 (chaotic). Show the softmax distribution changing each time.

### Visual Strategy

- **Animated bar charts:** Raw scores → softmax probabilities. Use gradient color to show which tokens are "winning."
- **Temperature slider visual:** Show the same probability distribution at 3 different temperatures simultaneously. As slider moves, distributions morph in real time.
- **Cumulative selection:** Show how temperature affects token choices over a sequence. T=0: "The best way to make money is to work hard." T=1.5: "The best way to make money is to befriend a sentient cheese wheel."
- **No formula on screen for more than 10 seconds.**

### Estimated Frames
- Hook + intro: 6 frames
- What softmax solves (2 slides, ~6 frames)
- Softmax formula + animation (2 slides, ~8 frames)
- Temperature effect (3 slides, ~12 frames)
- Real-world trace (2 slides, ~10 frames)
- Demo comparisons (2 slides, ~8 frames)
- Outro (1 frame)
- **Total: ~51 frames, ~13 min**

---

## Video 4: Attention Explained (QKV) — How Words Look at Each Other ✅ BUILT & UPLOADED

> Final: `attention-qkv.md` — 102 frames. Labelled lower-triangular heatmap (rows sum to 1), HTML bars.

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Write on screen (large):
  ```
  Sentence 1: "I went to the bank to deposit money."
  Sentence 2: "I sat on the river bank."
  ```
- Highlight the word "bank" in both.
- **Script:** "How does a Transformer know that 'bank' means a financial institution in sentence one, but a geographical feature in sentence two? It's not a lookup table. It's the Query-Key-Value mechanism, otherwise known as Attention."

**0:15–0:30 [The Reveal]**
- **Script:** "Attention lets words look at their neighbors and dynamically change their own meaning. The same word 'bank' produces a completely different vector depending on context because of attention."

**0:30–0:45 [Visual Aha!]**
- Show the word "bank" in the center.
- Visualize lines extending from it to every other word in the sentence (Query → Key matching).
- Color code: "went"=dim, "to"=dim, "deposit"=BRIGHT, "money"=BRIGHT. Show the brightness = attention weight.
- The lines thicken for the bright words. Caption: "Attention: bank looks most at 'deposit' and 'money' in sentence 1."
- Then re-show for sentence 2: lines brighten for "river" and "sat."

**0:45–1:00 [The Promise]**
- **Script:** "In the next 9 minutes, you'll strip away the confusing jargon. You'll see exactly how Query, Key, and Value work together, why transformers use multi-head attention, and how context dynamically changes word meanings."

### Content Flow

1. **The core idea:** Each word attends to (looks at) every other word. Some get high attention weight, some low. This is computed dynamically.
2. **Query-Key-Value intuition:**
   - **Query:** "What am I looking for?" (the word's question)
   - **Key:** "What do I represent?" (every other word's answer)
   - **Value:** "Here's my information" (every other word's content)
3. **The math (shown once, animated, then gone):** Attention(Q, K, V) = softmax(QK^T / √d_k) V
   - Explain each piece: Q·K^T scores similarity, divide by √d_k (scaling), softmax (probabilities), multiply by V (weighted average).
4. **Multi-head attention:** The same word can attend from multiple "perspectives" (heads) simultaneously. Each head learns different patterns.
5. **Why it's powerful:** Context is DYNAMIC. The same word changes meaning based on what it attends to.
6. **Trace-Along:** "bank" in sentence 1 → Query vector (blue) → compares to all Keys (green) → attention weights → weighted average of Values (red) → output vector for "bank" in context. Then repeat for sentence 2. Show how the output vector changes.

### Visual Strategy

- **Graph visualization:** Words as nodes, attention as directed edges. Edges have thickness (weight). Animate the attention weights updating.
- **Color matching:** Query = blue, Key = green, Value = red, Output = purple. Every operation uses color to show data flow.
- **Multi-head side-by-side:** Show 2–3 attention heads operating on the same input, each focusing on different neighbors.
- **Heatmap:** Show the full attention matrix as a 2D heatmap. Brighter = more attention. Rows = Query positions, columns = Key positions.
- **Animate the trace:** A single word ("bank") shown as it goes through Q projection, gets matched to all K, computes attention weights, gets weighted V, outputs.

### Estimated Frames
- Hook + intro: 6 frames
- Core attention idea (2 slides, ~8 frames)
- Query-Key-Value (3 slides, ~12 frames)
- The math (1 slide, ~5 frames)
- Multi-head attention (2 slides, ~8 frames)
- Dynamic context effect (2 slides, ~8 frames)
- Trace-along (2 slides, ~10 frames)
- Outro (1 frame)
- **Total: ~58 frames, ~14 min**

---

## Video 5: Embeddings & Positional Encoding — Making Position Matter ✅ BUILT & UPLOADED

> Final: `embeddings-positional-encoding.md` — 100 frames. HTML scatter, binary odometer, RoPE split. HTML-only visuals (SVG `<text>` rendered unreliably).

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Write: "A dog chased a cat" | "A cat chased a dog"
- **Script:** "These sentences use the exact same words, but they mean opposite things. The difference? Order. How does a Transformer 'understand' that position matters? It doesn't process sequences like a human reading left-to-right. It processes all words in parallel. So how does it keep track of position?"

**0:15–0:30 [The Reveal]**
- **Script:** "With a clever trick called positional encoding. Words don't just become embeddings. They become embeddings PLUS a position signal. The position is added as part of the vector itself."

**0:30–0:45 [Visual Aha!]**
- Show a 2D embedding space. Plot the word "dog" at position 1 and position 3.
- Each position has a different location on the 2D plane (they're different vectors).
- Caption: "Same word, different positions → different vectors → attention sees them as different things."
- Animate the shift: word vector moves slightly, but stays recognizable.

**0:45–1:00 [The Promise]**
- **Script:** "In the next 10 minutes, you'll see how embeddings are learned vector spaces where distance = meaning, why transformers add sinusoidal positional encodings, and how position gets baked into every word automatically."

### Content Flow

1. **What is an embedding?** — a learned vector representation. Words with similar meanings land near each other. This is trained, not hand-coded.
2. **Embedding space geometry** — show actual 2D projections of embeddings (t-SNE). "dog," "puppy," "canine" close together. "cat," "feline" far away.
3. **Why transformers need position** — they process all tokens in parallel (unlike RNNs which go left-to-right). Without position signals, they can't distinguish order.
4. **Positional encoding (sinusoidal)** — show the formula ONCE. It's elegant: sin/cos waves at different frequencies. Higher frequencies change fast (encode position), lower frequencies change slow.
5. **How it's added** — word embedding (learned) + positional encoding (deterministic) = combined input vector. The model learns to interpret both.
6. **Why it works** — the model automatically learns that low-frequency components = rough position, high-frequency = fine-grained position.
7. **Trace-Along:** The word "dog" at position 1 → embedding vector (say, [0.2, 0.8, -0.3, ...]) + positional encoding at position 1 ([0.0, 1.0, 0.0, ...]) → combined vector → fed into attention. Then show "dog" at position 3 → different combined vector.

### Visual Strategy

- **Embedding space visualization:** Use a 2D t-SNE plot of actual embeddings. Show how semantically similar words cluster.
- **Positional encoding curves:** Plot sin and cos curves at different frequencies. Show how they combine to create a unique pattern per position.
- **Side-by-side vectors:** Show the embedding vector, the positional encoding vector, and their sum (combined input).
- **Animated 2D projection:** Show words moving through 2D space as position changes (to illustrate how position shifts the vector without destroying it).

### Estimated Frames
- Hook + intro: 6 frames
- What is an embedding (2 slides, ~8 frames)
- Embedding space geometry (2 slides, ~8 frames)
- Why position matters (2 slides, ~8 frames)
- Sinusoidal encoding (2 slides, ~8 frames)
- How it's added (2 slides, ~8 frames)
- Trace-along (2 slides, ~10 frames)
- Outro (1 frame)
- **Total: ~57 frames, ~14 min**

---

## Video 6: From Input to Output — A Single Forward Pass Visualized ✅ BUILT & UPLOADED

> Final: `forward-pass-complete.md` — 92 frames. 7-stage pipeline (forward pass = all 7 run once), attention-weight derivation, KV-cache bonus.

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Prompt on screen: "Explain quantum entanglement"
- Show a single word: "Explain"
- **Script:** "When you type 'Explain quantum entanglement' into ChatGPT, it doesn't think about all the words at once. Well, actually it does—but in a very specific way. Let's watch a single token, 'Explain,' take a complete journey through the entire neural network, and see every piece of math we've learned working together."

**0:15–0:30 [The Reveal]**
- **Script:** "One forward pass is: embedding → positional encoding → attention → matrix multiplication → softmax → next token. Then repeat. Every token is the same pipeline, stacked 80 times (for a large model)."

**0:30–0:45 [Visual Aha!]**
- Show a simplified transformer block diagram (input → QKV split → attention → output).
- Animate a single token flowing through it. Color-code every intermediate vector.
- Show the output: a probability distribution over 50,000 tokens.

**0:45–1:00 [The Promise]**
- **Script:** "In the next 8 minutes, you'll trace a single word through the entire architecture. You'll see how a token becomes an embedding, gets position-aware, attends to context, gets transformed by matrices, and emerges as the next word. This is the complete pipeline."

### Content Flow

1. **Recap the pipeline:** Embedding → Position → Self-Attention → Feed-Forward (matrix multiplications) → Output Layer → Softmax → Sample Next Token.
2. **Trace one token:** "Explain" (input) →
   - Becomes embedding vector (1536-d)
   - Adds positional encoding (position 0)
   - Passes through attention (attends to itself mostly)
   - Passes through feed-forward (two big matrix multiplications)
   - Output layer produces logits over 50k vocabulary
   - Softmax → probabilities
   - Sample from distribution → maybe "quantum" with 40% prob, "the" with 10% prob, etc.
3. **Show the path through matrices:** Every matrix has a name and purpose (W_Q, W_K, W_V, W_O, W_FF1, W_FF2, W_output). Each one is learned during training.
4. **Repeat the loop:** Now "quantum" becomes input to the next forward pass. Same pipeline. New token chosen. And so on.
5. **Show the entire architecture at once:** A diagram with all transformer blocks stacked. Data flows down. Show a single token path through all 80 layers.
6. **Demo:** Generate text one token at a time. Show the attention weights changing for each token. Show the logits (pre-softmax) and probabilities (post-softmax).

### Visual Strategy

- **Pipeline animation (the key):** A single token (represented as a colored ball/glow) flows through each stage. At each stage, show the vector shape/size (embedding dimension), color it based on which transformation it went through.
- **Attention heatmap per token:** Show how the token attends to all previous tokens.
- **Logit bar chart:** Before softmax (can be negative, unbounded), then after softmax (0–1, sum to 1).
- **Stacked architecture:** Show 80 transformer blocks compressed vertically. Highlight the path one token takes through all of them.
- **Side-by-side generation:** Show the token sequence building: "Explain" → "quantum" → "entanglement" → "is" → ... Color each token by which softmax distribution it came from (showing the probabilities that led to each choice).

### Estimated Frames
- Hook + intro: 6 frames
- Pipeline recap (1 slide, ~4 frames)
- Trace embedding → position (2 slides, ~8 frames)
- Trace through attention (2 slides, ~8 frames)
- Trace through feed-forward (2 slides, ~8 frames)
- Output logits → softmax → sample (2 slides, ~8 frames)
- Full architecture overview (1 slide, ~4 frames)
- Generation demo (2 slides, ~8 frames)
- Outro (1 frame)
- **Total: ~55 frames, ~13 min**

---

## Video 7: Scaling Laws & Why Bigger Models Are Better ✅ BUILT & UPLOADED

> Final: `scaling-laws.md` — 90 frames (19 slides + 71 v-clicks). Power law reframed to compute (Loss ≈ a·C^−α, α≈0.07); Chinchilla 70B-beat-280B-Gopher trace; compute table at true 6·N·D; finale recap of all 7.

### Hook: Behavior First

**0:00–0:15 [The Hook]**
- Show loss curves (training loss over time) for models of different sizes: 1B, 7B, 70B, 400B.
- **Script:** "A 1-billion-parameter model gets stuck at 4.2 loss. A 70-billion parameter model reaches 2.1 loss. Same training data, same architecture. Just more parameters. Why does bigger always win? And how much bigger do you need?"

**0:15–0:30 [The Reveal]**
- **Script:** "There's a power law hiding in the numbers. Loss decreases predictably as you add more parameters. Chinchilla scaling tells us the optimal ratio of parameters to tokens. The bigger the model you want, the more data it needs."

**0:30–0:45 [Visual Aha!]**
- Show a log-log plot: Model Size (x-axis) vs. Loss (y-axis).
- Plot points for 1B, 7B, 70B, 400B models. They fall on a straight line.
- Draw the line extending both directions. Caption: "Power Law: Loss ∝ Size^(-α), where α ≈ 0.07"
- Show the curve's slope visually shift as you change the exponent.

**0:45–1:00 [The Promise]**
- **Script:** "In the next 7 minutes, you'll see the Chinchilla scaling law (the formula that governs optimal model size), understand why bigger models are (almost always) better, and learn the compute-optimal allocation: how many parameters vs. how many training tokens you need."

### Content Flow

1. **Empirical scaling laws:** Loss decreases with both model size and training tokens. Both follow power laws.
2. **The Chinchilla paper insight:** The sweet spot is when compute spent on parameters ≈ compute spent on data. (You can't just scale parameters without more data.)
3. **The power law formula:** Loss(N) = a·N^(-α) where N = number of parameters, α ≈ 0.07. Show the actual numbers.
4. **Compute-optimal models:** Given a compute budget (e.g., 10^21 FLOPs), what's the optimal model size and training tokens?
   - Example: 10^21 FLOP budget → ~13B parameters, ~260B tokens (GPT-3 scale).
   - Example: 10^24 FLOP budget → ~130B parameters, ~2.6T tokens (GPT-4 scale).
5. **Why bigger is better (usually):** More parameters = more "capacity to learn." More tokens = better "coverage" of knowledge space.
6. **The diminishing returns:** After a certain point, you get less loss improvement per parameter added. But you still get improvement.
7. **Real-world implications:** 
   - Latency = proportional to size (bigger = slower)
   - Cost = proportional to size (bigger = more expensive)
   - Quality = scales with size (bigger = better)
   - Tradeoff: accuracy vs. speed vs. cost.

### Visual Strategy

- **Log-log plots:** Show loss vs. size, loss vs. tokens, compute budget vs. optimal size. All should be straight lines on log scale (power laws).
- **Animated curve fitting:** Start with scattered data points, then fit the curve, then extend the line to show predictions for larger models.
- **Compute budget table:** Given different budgets (10^19, 10^21, 10^23, 10^25 FLOPs), show the optimal parameter count and training tokens.
- **Latency vs. quality tradeoff:** Show a 2D plot with model size on x-axis, quality on y-axis, and draw the tradeoff frontier. Highlight where different models (GPT-3, GPT-3.5, GPT-4) land.
- **Real-world costs:** Show a table: model size, latency per token, inference cost per 1M tokens, training cost.

### Estimated Frames
- Hook + intro: 6 frames
- Empirical scaling laws (2 slides, ~8 frames)
- Chinchilla paper insight (2 slides, ~8 frames)
- Power law formula (1 slide, ~4 frames)
- Compute-optimal allocation (2 slides, ~8 frames)
- Why bigger is better (1 slide, ~4 frames)
- Real-world implications (2 slides, ~8 frames)
- Tradeoff curves (2 slides, ~8 frames)
- Outro (1 frame)
- **Total: ~57 frames, ~14 min**

---

## Theme Recommendation: `.math-deck`

**Proposal:** Create a NEW `math-deck` theme with:
- **Background:** Dark chalkboard (slate gray #2C3E50) with faint grid overlay (chalk grid, not blueprint).
- **Accent colors:** Pastel chalk (white, light blue, light green, light pink, light orange) that pop against the board.
- **Typography:** "JetBrains Mono" for code/formulas, "Inter" for narrative.
- **LaTeX support:** Formulas render cleanly (not as images, but as rendered equations).
- **Color-coding variables:** Inline styling like `<span class="var-q">Q</span>` (blue), `<span class="var-k">K</span>` (green), `<span class="var-v">V</span>` (red).
- **Animation library:** Existing `.glass-rise`, plus new `.equation-build` (formula appears term-by-term), `.vector-transform` (vector morphs), `.heatmap-bloom` (heatmap ignites).
- **Objects:** 
  - `.math-board` (slide container, chalkboard look)
  - `.equation` (rendered LaTeX, pops with chalk glow)
  - `.vector` (visual arrow/glow representation)
  - `.matrix-viz` (colored grid, with highlight overlays)
  - `.attention-graph` (nodes + edges, edges have thickness/color for weight)
  - `.heatmap` (2D grid with color intensity)

**Alternative:** Reuse `.glass-deck` and add math-specific classes (like you did with `.glass-win` for the IDE mock). Pros: Faster to build. Cons: Less thematically cohesive with the "chalkboard" feel math videos deserve.

---

## File Structure & Delivery

For each video (1–7), I will create:
1. **`{video-name}.md`** — Slidev deck (slides, v-clicks, animations)
2. **`{video-name}-narration.json`** — frame-accurate narration with the 60-second hook embedded in the first frames
3. **`{video-name}-script.md`** (optional) — Full script transcript for reference
4. **Backups** — Versioned in `demo/starter/backups/`

### ⭐ Narration JSON — CANONICAL SCHEMA (match V1 & V2 exactly)

**Every video's `-narration.json` MUST use this exact shape** (established by V1 `vectors-dot-products-narration.json`, V2 `matrices-matrix-multiplication-narration.json` conformed to it 2026-06-13). Do NOT invent a different shape (no `frames[]`, no `frame:` key):

```json
{
  "title": "...",
  "subtitle": "V{n} of Math Powers LLMs series",
  "note": "Frame-accurate narration. {N} frames total = {S} slides + {C} v-clicks. Index is 0-based and matches the exported reveal order. {one-line content summary}",
  "timing_guide": {
    "total_frames": N,
    "per_slide": "S1:4 S2:2 S3:6 …   (v-click count per slide)",
    "hook_frames": "0-XX (the ~60-second behavior-first hook spans slides 1-4)",
    "pause_points": "frame N (question?), …",
    "estimated_duration_minutes": 14
  },
  "slides": [
    { "index": 0, "label": "S1 base — Hook: <short desc>", "narration_text": "…" },
    { "index": 1, "label": "S1 v1 — <short desc>", "narration_text": "…" }
  ]
}
```

Rules:
- Top-level keys, in order: **`title, subtitle, note, timing_guide, slides`**.
- Array key is **`slides`** (not `frames`). Entry keys, in order: **`index, label, narration_text`**.
- **`label`** is a curated human hint: `"S{slideNum} {base|vN} — <short description>"`.
- `index` is 0-based and contiguous; one entry per exported frame (`slides + v-clicks = total`).
- Build the JSON **by parsing the deck's `<!-- NARRATION FRAME N (...): "…" -->` comments** (single source of truth), then zip with an authored `labels[]` array — this guarantees deck↔JSON sync. Validate `deck frames == slides.length` and contiguity before calling it done.

**Master video list:**

*Core 7 — built & uploaded:*
- `vectors-dot-products.md` (V1) — ✅ uploaded
- `matrices-matrix-multiplication.md` (V2) — ✅ uploaded
- `softmax-temperature.md` (V3) — ✅ uploaded
- `attention-qkv.md` (V4) — ✅ uploaded
- `embeddings-positional-encoding.md` (V5) — ✅ uploaded
- `forward-pass-complete.md` (V6) — ✅ uploaded
- `scaling-laws.md` (V7) — ✅ uploaded

*Expansion — to make it a complete "what is an LLM & how it works" course (see Post-Launch Strategy):*
- `what-is-an-llm.md` (Episode 0) — ⏳ planned, build first
- `tokenization.md` (Tokenization) — 🚧 half-built, finish
- `how-llms-learn.md` (Training) — ⏳ planned

**Next step in plan:**
- Phase 1 (metadata): reframe playlist title/descriptions to "How LLMs Work (The Math)."
- Phase 2 (build): Episode 0 first, then finish Tokenization, then the Training video — same glass-deck + frame-accurate narration JSON convention as the core 7.
- Phase 3 (stitch): build the playlist in pedagogical order; add end screens, cards, pinned-comment cross-links.

---

## Why This Order?

**Dependency chain:**
1. **V1** (vectors) must come first — everything is vectors.
2. **V2** (matrices) comes next — vectors get transformed by matrices.
3. **V3** (softmax) and **V4** (attention) can be parallel, but softmax is simpler so goes first.
4. **V5** (embeddings + position) builds on V1 and bridges to the full pipeline.
5. **V6** (forward pass) is the "capstone" — it uses everything from V1–V5.
6. **V7** (scaling) is "advanced optional" — cool, but not a blocker if someone skips.

**Recommended watch order (original, math-only):** V1 → V2 → V3 → V4 → V5 → V6. V7 is a bonus (useful for ops/product, not critical for understanding architecture).

**Updated course order (with expansion — see Post-Launch Strategy):**
`Episode 0 (What is an LLM)` → `Tokenization` → `V1 Vectors` → `V2 Matrices` → `V3 Softmax` → `V4 Attention` → `V5 Embeddings & Position` → `V6 Forward Pass` → `How an LLM Learns (Training)` → `V7 Scaling Laws`

> Episode 0 is the on-ramp; Training slots after the Forward Pass (it needs the forward pass) and feeds naturally into Scaling Laws (which already talks loss).

---

## Key Success Criteria

✅ **Every hook opens with LLM behavior, not math definition.**
✅ **Every video promises what viewers will understand by the end.**
✅ **Animations dominate; static formulas appear once, max 10 seconds each.**
✅ **Trace-alongs (single token through the pipeline) are the centerpiece of each video.**
✅ **Color coding is consistent across all 7 videos:** Q=blue, K=green, V=red, scores=purple, output=gold.**
✅ **Narration JSON is exact frame-count matching (no more than ±2 frames off).**
✅ **Outro of each video trailers the next ("Next: Attention dynamically changes word meanings...").**

---

## Production Notes

- **Voice & tone:** Authoritative, clear, conversational. No hand-waving ("this is kind of how it works"). Every claim should be accurate.
- **Retention target:** 75%+ at 50% of video (hook + first concept should hold viewers).
- **Accessibility:** Assume viewers are engineers, not mathematicians. Intuition before rigor.
- **Real data:** Use actual embeddings, attention weights, loss curves from public models (if possible, show actual GPT-3 / Claude data).

---

## Questions for User Before Build

1. **Theme:** Should I create `.math-deck` (new, chalkboard) or extend `.glass-deck` (faster)?
2. **Animation library:** Do you want me to add new animation classes (`.equation-build`, `.vector-transform`) or work with existing ones?
3. **Which video first?** Start with **V1 (Vectors & Dot Products)** or prefer a different one?
4. **Narration voice:** Should I assume professional TTS (ElevenLabs) or just write the script clean (no [pause] tags, no expression markers)?
5. **Real data or schematic?** For visualizations, should I generate actual OpenAI embeddings or use stylized/schematic diagrams?
