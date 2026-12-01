# Likha Design Language & UI/UX Rulebook

> **Approachable on the surface. Real engineering beneath.**

This rulebook defines the official visual design language, interaction physics, and UI/UX standards for all **Likha** products, marketing pages, web apps, and client experiences (`GetLikha`).

---

## 1. Design Philosophy

Likha's interface language draws inspiration from flagship hardware product pages (clarity, restraint, tactile depth) paired with honest, open-web craftsmanship:

1. **High-Contrast Editorial Rhythm** — Alternate between **Obsidian Stage** sections (`#050608`) for dramatic product showcases, storytelling, and calls-to-action, and **Light Gallery** sections (`#f5f5f7` / `#ffffff`) for scannable capabilities, Bento grids, and template galleries.
2. **Tactile Depth & Physicality** — Interfaces should feel responsive to presence. Use subtle perspective, specular glass sheens, spring-damped 3D tilt (mouse & phone gyroscope), and layered Z-depth chips instead of static flat screenshots.
3. **Interactive Proof Over Static Claims** — Whenever a feature can be demonstrated live (such as responsive breakpoints, state toggles, or chapter transitions), build a lightweight interactive playground right on the page.
4. **Zero Bloat, Strict Security** — Great motion never requires heavy runtime libraries. All UI must ship with minimal JS/CSS, zero inline scripts (strict Content-Security-Policy friendly), system-first typography, and full `prefers-reduced-motion: reduce` support.
5. **Honest & Transparent** — Never exaggerate capabilities, hide limitations behind marketing fluff, or use dark-pattern urgency.

---

## 2. Color System & Tokens

### Surface & Ink Palette

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--lw-bg-dark` | `#050608` | Primary obsidian stage background |
| `--lw-surface-dark` | `#0d1016` | Elevated dark section background |
| `--lw-card-dark` | `#12161f` | Dark Bento / roadmap cards |
| `--lw-border-dark` | `rgba(255, 255, 255, 0.10)` | Hairline borders on dark surfaces |
| `--lw-ink-light` | `#f5f5f7` | Primary text on dark surfaces |
| `--lw-muted-light` | `#9ea4b0` | Secondary text on dark surfaces |
| `--lw-bg-light` | `#f5f5f7` | Light gallery background |
| `--lw-surface-light` | `#ffffff` | Elevated light Bento & template cards |
| `--lw-border-light` | `rgba(0, 0, 0, 0.08)` | Hairline borders on light surfaces |
| `--lw-ink-dark` | `#1d1d1f` | Primary text on light surfaces |
| `--lw-muted-dark` | `#6e6e73` | Secondary text on light surfaces |

### Action & Likha Brand Triad

| Token | Hex | Usage |
| --- | --- | --- |
| `--lw-blue` | `#2970ff` | Primary interactive CTA pill & active focus accent |
| `--lw-blue-hover` | `#1a5ee8` | Hover state for primary CTA |
| `--likha-blue` | `#0038a8` | Brand mark tile 1, editorial links, dark-on-light eyebrow |
| `--likha-gold` | `#fbd116` | Brand mark tile 2, status highlights, ambient glow accent |
| `--likha-red` | `#ce1126` | Brand mark tile 3, subtle ambient glow accent |

### Ambient Glows
Use restrained, multi-point radial gradients behind hero stages and finale CTAs (at 10%–24% opacity, `filter: blur(24px)`), never harsh neon borders.

---

## 3. Typography & Hierarchy

- **Primary Font Stack**:
  ```css
  -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif
  ```
- **Monospace Stack** (code badges, pixel readouts, shortcuts like `⌘K`):
  ```css
  ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace
  ```
- **Scale & Tracking**:
  - **Hero Title**: `clamp(3rem, 8.2vw, 6.4rem)`, `line-height: 0.98`, `letter-spacing: -0.05em`, `font-weight: 700`
  - **Section Display**: `clamp(2.1rem, 5vw, 3.85rem)`, `line-height: 1.06`, `letter-spacing: -0.04em`, `font-weight: 700`
  - **Eyebrow**: `12px`, `font-weight: 600`, `letter-spacing: 0.12em`, `text-transform: uppercase`
  - **Body / Lead**: `clamp(1rem, 1.8vw, 1.2rem)`, `line-height: 1.6`
- **Gradient Headline Accent**: Reserved for the second line of a hero title (`linear-gradient(120deg, #ffffff 10%, #7db2ff 46%, #ffe37a 78%, #ff7b8a 100%)` clipped to text). Never overuse on body copy.

---

## 4. Layout & Component Architecture

### Sticky Frosted-Glass Navigation
- Height `54px`, `position: sticky; top: 0; z-index: 100`.
- Background: `rgba(5, 6, 8, 0.72)` with `backdrop-filter: saturate(180%) blur(20px)`.
- Includes a `2px` bottom scroll-progress hairline using the Likha triad gradient (`scaleX(0..1)`).

### Pill CTAs
- Full pill radius (`border-radius: 999px`), `min-height: 46px` (`32px` for compact nav pills).
- Primary: `--lw-blue` with soft elevation shadow.
- Ghost: `rgba(255, 255, 255, 0.06)` with `1px solid rgba(255, 255, 255, 0.16)` border.

### Bento Grids & Cards
- 3-column desktop grid (`gap: 20px`), collapsing cleanly to 2-column on tablet (`<= 980px`) and 1-column on mobile (`<= 720px`).
- Card radius: `28px` (Bento), `26px` (Templates), `24px` (Roadmap/Demo).
- Wide hero cards span 2 columns (`grid-column: span 2`) and may use obsidian dark or Likha-blue gradient surfaces for visual anchor.

### Responsive Rules
- **Zero horizontal overflow** at any viewport width from `320px` to `4K` (`overflow-x: clip` on root, `min(100%, ...)` on frames).
- Hide non-essential secondary chrome (e.g., side inspector mockups, floating Z-chips) below `980px` so the core canvas remains legible.

---

## 5. Interactive Motion & Physics Rules

1. **Spring-Damped 3D Tilt (Mouse + Phone Gyroscope)**:
   - Track desktop pointer (`pointermove` when `pointerType !== 'touch'`) and mobile `DeviceOrientationEvent` (`gamma` / `beta` relative to a calibrated neutral viewing angle).
   - On iOS 13+, surface an unobtrusive opt-in button (`DeviceOrientationEvent.requestPermission()`) rather than failing silently.
   - Smoothly interpolate with `lerp(current, target, 0.09)` and **sleep the `requestAnimationFrame` loop** as soon as the delta settles below `0.002`.
2. **Scroll-Choreographed Sticky Narrative**:
   - Use a tall scroll track (`min-height: 230vh`) with a `position: sticky` viewport stage (`top: 72px`) so scrolling drives chapter transitions and a vertical progress rail.
   - Every chapter must also be directly clickable/keyboard-selectable via `role="tab"` and `aria-selected`.
   - Collapse sticky tracks to static vertical flow below `980px`.
3. **Scroll Reveals**:
   - Reveal sections via `IntersectionObserver` (`threshold: 0.14`) using `opacity` + `translateY(28px -> 0)` with `cubic-bezier(0.22, 1, 0.36, 1)`. Unobserve once visible.
4. **Reduced Motion Compliance (Mandatory)**:
   - Respect `@media (prefers-reduced-motion: reduce)` in both CSS and JS: disable 3D transforms, parallax, and smooth-scroll, and render all `[data-reveal]` elements immediately visible.

---

## 6. Reference Examples

See the [`examples/`](./examples) directory for copy-pasteable implementations:
- [`examples/tokens.css`](./examples/tokens.css) — Canonical CSS custom properties & reduced-motion rules
- [`examples/components.html`](./examples/components.html) — Frosted nav, 3D hero stage, Bento cards, and segmented playground markup
- [`examples/motion.ts`](./examples/motion.ts) — TypeScript controller for `lerp` 3D mouse/gyroscope tilt and scroll progress
