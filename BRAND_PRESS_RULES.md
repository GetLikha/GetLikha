# Likha Brand & Press Rules

These rules govern how **Likha**, **Likha Web**, and **Likha Studios** are presented across websites, repositories, social media, press kits, and partner materials.

---

## 1. Brand Naming & Architecture

- **Parent Brand**: **Likha** (`getlikha.com` · `connect@getlikha.com`)
- **Products & Services**:
  - **Likha Web** — Free, open-source visual website builder in the Likha online presence suite.
  - **Likha Studios** — Digital marketing, web design, and client presence agency.
- **Wordmark Formatting**:
  - Always write **Likha** or **Likha Web** in title case.
  - In UI headers and footers, pair `Likha` (regular weight) with **`Web`** (bold weight): `Likha <strong>Web</strong>`.
  - Never write `LIKHA WEB` in all-caps inside prose (all-caps is reserved for `10px–12px` tracked eyebrow labels).

---

## 2. The Likha Mark (Three-Tile Triad)

The Likha mark consists of three overlapping rounded squares (`rx="2.5"` on a `32x32` viewBox) representing craft, clarity, and structure:

- **Top-Left Tile**: `#0038A8` (Royal Blue)
- **Middle Tile**: `#FBD116` (Sun Gold)
- **Top-Right Tile**: `#CE1126` (Crimson)

Canonical SVG (`assets/likha-mark.svg`):

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="64" height="64" role="img" aria-label="Likha mark">
  <rect x="13" y="4" width="17" height="17" rx="2.5" fill="#CE1126"/>
  <rect x="6" y="13" width="17" height="17" rx="2.5" fill="#FBD116"/>
  <rect x="1" y="1" width="17" height="17" rx="2.5" fill="#0038A8"/>
</svg>
```

### Mark Usage Rules
- **Minimum Size**: `20px × 20px` in digital UI; never render smaller than `16px`.
- **Clear Space**: Maintain at least `0.25×` the mark's width around all four sides.
- **Backgrounds**: Works directly on `#050608` (Obsidian), `#ffffff`, or `#f5f5f7` without a heavy box behind it.
- **Never**:
  - Recolor individual tiles, apply drop shadows directly to the tiles, or flatten to a single-color gradient.
  - Stretch, skew, rotate, or separate the three tiles.
  - Place the mark over busy photography without a dark or light scrim.

---

## 3. Voice & Tone

Likha speaks like a thoughtful craftsperson — **clear, confident, and grounded**.

- **Do**:
  - Lead with what the user gains: *"Design the web. Own every line."* / *"Approachable on the surface. Real web engineering beneath."*
  - Be specific and verifiable: *"Export static HTML, CSS, assets, and security headers with zero proprietary runtime."*
  - State limitations plainly (e.g., clearly distinguish Local edition vs. Worker cloud edition vs. in-development features).
- **Don't**:
  - Don't use empty hype (*"revolutionary AI-powered 10x website magic"*).
  - Don't use fake urgency, countdowns, or manipulative upsells.
  - Don't claim "no code" in a way that hides real CSS — celebrate that real HTML & CSS are underneath.

---

## 4. Press & Screenshot Guidelines

When publishing screenshots, demos, or press assets for Likha products:

1. **Product Framing**: Present editor and dashboard screenshots inside a clean dark obsidian frame (`#0f131c` with `1px solid rgba(255,255,255,0.14)` border and `22px` corner radius) or on a `#f5f5f7` light gallery canvas.
2. **Clean Chrome**: Crop out personal browser bookmarks, OS notifications, and unrelated tabs.
3. **Real Content**: Use authentic Likha templates (`Studio`, `Portfolio`, `Launch`, `Blank canvas`) — never `Lorem ipsum` placeholder text.
4. **Open-Source Attribution**: When referencing **Likha Web** in press or technical articles, credit its foundation on **Silex** (by lexoyo and Silex Labs) and **GrapesJS** under the **AGPL-3.0-only** license.

---

## 5. Official Contact & Links

- **Website**: https://getlikha.com
- **Blog**: https://blog.getlikha.com
- **Press & Inquiries**: connect@getlikha.com
- **GitHub Organization**: https://github.com/GetLikha
