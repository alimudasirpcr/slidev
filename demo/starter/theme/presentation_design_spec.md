# Presentation Design Specification — "How LLMs Generate Text" Style

A complete design system extracted from reference slides. Hand this to any agent/tool (pptxgenjs, Figma, etc.) to reproduce the visual style exactly.

---

## 1. Overall Aesthetic

Warm, minimal, "notebook-paper" educational style. Single cream background, one dominant accent color (orange), dark brown instead of pure black, generous whitespace, flat design (no gradients, no 3D, no drop shadows except a soft glow on the "active" element). Everything uses rounded corners. Icon-supported, low text density — one idea per slide.

---

## 2. Color Palette

| Role | Hex (approx.) | Usage |
|---|---|---|
| Background (canvas) | `#FBF6E0` / `#FDF6E3` | Every slide, full bleed, no borders or frames |
| Primary accent (orange) | `#E8861B` (range `#E07B10`–`#F08A1E`) | Active boxes' borders, numbered badges, big stat numbers, highlighted tokens, emphasis words, arrows on active path |
| Accent fill (light orange) | `#F9DFB5` / `#FAE3C0` | Fill of active/highlighted rounded rectangles |
| Accent fill (pale orange) | `#FCEFD8` | Secondary highlighted chips (e.g., "Selected: the", "is" token) |
| Text primary (dark brown) | `#3E3226` / `#46362A` | Headings, active labels — NEVER pure black |
| Text secondary (warm gray) | `#8E8A80` / `#9A958A` | Subtitles, captions, inactive labels |
| Inactive box fill (beige) | `#F0E9D6` | Token chips, sampling box, neutral cards |
| Inactive box border | `#D9D1BC` | 1.5–2px border on beige boxes |
| Muted lavender (inactive stage) | fill `#EFE5E5`, border `#C5B4BC`, text `#A39AA8` | "TRANSFORMER" box when not the focus stage |
| Muted sage green (inactive stage) | fill `#E4EAD6`, border `#B8C4A4`, text `#8E9A85` | "PROBABILITIES" box when not the focus stage |
| White | `#FFFFFF` | Number inside orange badges, text inside solid-orange chips, card backgrounds for stat callouts |

**Color logic:** Orange = "you are here / pay attention." Everything not in focus is desaturated to beige/gray/pastel. Each pipeline stage can own a subtle pastel hue (orange, lavender, green, beige) but stays muted until it becomes the active stage.

---

## 3. Typography

| Element | Font | Weight | Size (16:9, 1920×1080 basis) | Color |
|---|---|---|---|---|
| Slide title (H1, e.g. "How does this work?") | Inter / Plus Jakarta Sans / SF Pro Display (geometric humanist sans) | Bold (700) | 40–48 pt | Dark brown |
| Hero stat (e.g. "99,999+") | Same sans | ExtraBold (800) | 110–130 pt | Orange |
| Hero stat in mono (e.g. "118,400") | JetBrains Mono / Roboto Mono | Bold | 60–72 pt | Orange |
| Stat subtitle ("possible tokens to choose from") | Sans | Regular (400) | 28–32 pt | Dark brown |
| Pipeline box labels (TOKENIZATION…) | Sans | Bold (700), ALL CAPS, slight letter-spacing (+2%) | 22–26 pt | Dark brown (active) / stage muted color (inactive) |
| Section label next to badge ("EMBEDDINGS") | Sans | Bold, ALL CAPS | 32–36 pt | Dark brown |
| Section sub-label ("Pieces → Vectors") | Sans | Regular | 20–22 pt | Warm gray |
| Numbered list item title ("Trained on text data") | Sans | Bold | 24–26 pt | Dark brown |
| Numbered list item subtitle ("Before the model ever sees input") | Sans | Regular | 18–20 pt | Warm gray |
| Token / code text ("the", "Selected:") | Monospace (JetBrains Mono / SF Mono) | Bold | 18–24 pt | White on orange chip; orange on pale chip |
| Body sentence with emphasis | Sans | Regular; emphasis words Bold + orange | 24–28 pt | Dark brown + orange |
| Caption / footnote ("Llama 3 has 128,000 tokens…") | Sans | Regular | 16–18 pt | Warm gray |

Rules: max 2 font families (1 sans + 1 mono). No italics anywhere. Emphasis = bold + orange, never underline.

---

## 4. Shapes & Components

### 4.1 Rounded rectangle (the core shape)
- Corner radius: large — roughly 16–20 px on standard boxes, 10–12 px on small chips (≈ `rectRadius: 0.12–0.18` in pptxgenjs terms).
- Border: 2 px (inactive) to 3 px (active), solid, no dashes.
- Fill: always a tint of the border color (light fill + saturated border).
- Active state: orange border + light-orange fill + soft outer glow (orange at ~25% opacity, blur ~20px). This glow is the ONLY shadow in the deck.

### 4.2 Pipeline diagram (5-stage flow)
- 5 rounded rectangles in a horizontal row, equal size (~280×150 px each), evenly spaced.
- Each box: small line icon (24–36 px) centered above an ALL-CAPS label, both inside the box.
- Icons used: scissors (Tokenization), 2×2 grid of squares (Embeddings), connected-nodes/network (Transformer), bar chart (Probabilities), dice (Sampling). Style: 2px stroke line icons (Lucide/Feather style), color matches the box's text color.
- Connectors: short simple arrows "→" between boxes (line + triangle head, 2px). Arrow is **orange** between completed/active stages, **gray** (`#9A958A`) between inactive stages.
- Current stage: orange active styling + slightly larger (≈108% scale) + glow. Past stages: light orange fill, normal size. Future stages: their muted pastel.
- Below the pipeline: numbered badge + stage name + one-line summary (centered).

### 4.3 Numbered badge
- Solid orange circle, 52–64 px diameter, white bold number (24–28 pt), no border. Used for step numbers in lists and under diagrams.

### 4.4 Numbered list (2×2 grid layout)
- Centered H1 title on top.
- 4 items arranged in 2 columns × 2 rows, left-aligned within each cell.
- Each item: orange badge circle on the left; to its right a bold dark title line and a gray subtitle line directly beneath.
- Generous gutters: ~80 px between columns, ~60 px between rows.

### 4.5 Token chips
- Small rounded rectangles (~95×45 px), beige fill, beige border, gray "..." text, arranged in 2–3 offset rows like a keyboard.
- The "chosen" token: solid orange fill, white mono text, slight scale-up + glow — pops out of the grid.
- Result line below: label in sans ("Selected:") + a pale-orange chip with orange mono text in quotes (`"the"`).

### 4.6 Vector cards
- Tall vertical rounded rectangles (~75×200 px) representing embedding vectors, shown in groups of 3 slightly overlapping.
- Inside each: 4–6 short horizontal rounded bars (lines) of varying widths, stacked, representing numbers.
- Gray version = raw input vectors (gray border, beige fill, gray bars). Orange version = enriched output vectors (orange border, light orange fill, orange bars, glow).
- Used as before/after around a central process box: `[gray vectors] → [TRANSFORMER box] → [orange vectors]`, with labels above each group ("Input Vectors" gray, "Enriched Vectors" orange).

### 4.7 Pill / callout banner
- Wide rounded rectangle, pale orange fill, 2px orange border, centered bold orange text (e.g. "Now enriched with full context"). Placed under the diagram as a status banner.

### 4.8 Stat card
- White rounded rectangle card with very soft shadow; inside: huge orange mono number on top, gray label below ("scores"). Used as the output of a flow.

### 4.9 Comparison / branching list ("One Path Through Many Possibilities")
- Title centered top.
- A solid-orange chip with white bold quoted prompt text on the left + gray question text beside it.
- 3 stacked candidate rows: base sentence in dark text, candidate next-word as a chip (winner = pale orange chip with orange text; losers = beige chip with gray text), continuation text in gray, and the winner gets a solid-orange percentage badge ("23%") at the end of its row.
- Losing rows are entirely gray/faded — only the winning row carries color.
- Closing takeaway sentence centered at the bottom: dark text with the key phrase in bold orange.

### 4.10 Arrows
- Style: thin (2–2.5 px) straight line with small solid triangular head, never curved, never block arrows.
- Color: orange when on the "active/important" path, warm gray otherwise.
- Always horizontal, vertically centered between elements.

---

## 5. Layout System

- Aspect ratio 16:9, full-bleed cream background, **no slide frames, headers, footers, logos, or page numbers** visible.
- Safe margins: ~80 px all sides.
- Almost everything is **horizontally centered**; diagrams sit in the upper/middle band, explanatory text in the lower band.
- Visual hierarchy per slide: 1 diagram OR 1 big stat OR 1 list — never combined.
- Bottom takeaway sentence pattern: one centered sentence, dark brown, with 1–2 emphasis words in bold orange. Appears on concept slides as the "so what."
- Vertical rhythm: title → 60–80 px gap → main visual → 50 px gap → caption/badge line.

---

## 6. Slide Archetypes (templates to reuse)

1. **Pipeline progress slide** — 5-stage flow with one stage lit up + numbered badge & stage name below. Reused as a recurring "you are here" navigator between sections.
2. **Big number slide** — giant orange stat, plain subtitle, supporting micro-visual (token grid) below, result chip at bottom.
3. **Numbered explainer slide** — H1 question title ("How does this work?") + 2×2 badge list.
4. **Transformation slide** — input visual → process box → output visual, with status pill and takeaway line beneath.
5. **Output/result slide** — single vector → OUTPUT LAYER box → white stat card, then a centered explanation sentence with orange bold emphasis + small gray footnote.
6. **Possibilities slide** — prompt chip + 3 candidate rows with one highlighted winner + probability badge + takeaway sentence.

---

## 7. Rules Summary (give these verbatim to the generating agent)

1. Background `#FBF6E0` on every slide; never white, never gradients.
2. Text is dark brown `#3E3226`, secondary text warm gray `#8E8A80`; never pure black.
3. One accent: orange `#E8861B`. Highlight = orange border + `#F9DFB5` fill + soft orange glow. Solid orange fill only for badges, chosen tokens, and percentage tags (white text on them).
4. Inactive/contextual items are desaturated beige (`#F0E9D6` fill / `#D9D1BC` border / gray text); optional pastel lavender & sage for distinct pipeline stages.
5. All shapes are rounded rectangles (radius 12–20 px) with 2–3 px solid borders; circles only for numbered badges.
6. Fonts: Inter (or Plus Jakarta Sans) for everything; JetBrains Mono for tokens/numbers/code; bold caps for box labels with slight letter-spacing.
7. Arrows: thin straight lines with small triangle heads; orange on active paths, gray elsewhere.
8. Layout: centered, airy, ~80 px margins, one concept per slide, takeaway sentence at the bottom with bold-orange key words.
9. Icons: 2px-stroke line icons (Lucide style), colored to match their container's text color.
10. No shadows except the orange glow on the single highlighted element per slide; no italics, no underlines, no clip-art, no photos.
