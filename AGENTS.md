# AGENTS.md — Likha Design & Brand Reference

This repository (`GetLikha/GetLikha`) is the **canonical source of truth** for the Likha design language, UI/UX standards, brand identity, and press rules across all `GetLikha` repositories.

Any AI coding agent or contributor working on a Likha product, website, or tool **MUST** follow these guidelines.

---

## 1. Source Documents

| Document | Purpose |
| --- | --- |
| [`DESIGN_RULEBOOK.md`](./DESIGN_RULEBOOK.md) | Full UI/UX design system, color palette, typography, layout rhythm, and interactive motion rules |
| [`BRAND_PRESS_RULES.md`](./BRAND_PRESS_RULES.md) | Likha naming, three-tile triad SVG mark rules, voice & tone, and press/screenshot standards |
| [`examples/tokens.css`](./examples/tokens.css) | Copy-pasteable CSS custom properties and `prefers-reduced-motion` baseline |
| [`examples/components.html`](./examples/components.html) | Reference HTML/CSS snippets (frosted nav, 3D hero stage, Bento grid, breakpoint playground) |
| [`examples/motion.ts`](./examples/motion.ts) | Reference TypeScript motion engine (spring-damped mouse & phone gyroscope 3D tilt, scroll progress) |
| [`assets/likha-mark.svg`](./assets/likha-mark.svg) | Canonical vector Likha mark |

---

## 2. Non-Negotiable Rules for Agents

1. **Design Rhythm**: Pair **Obsidian Stage** (`#050608`) hero/storytelling sections with **Light Gallery** (`#f5f5f7` / `#ffffff`) Bento capability and template sections. Use `#2970ff` for primary pill CTAs.
2. **Brand Mark**: Always use the exact three-tile SVG from `assets/likha-mark.svg` (`#0038A8`, `#FBD116`, `#CE1126`). Never recolor, distort, or replace it with text-only badges.
3. **Interactive Motion**:
   - Prefer spring-damped `lerp` 3D tilt (supporting both desktop pointer and mobile `DeviceOrientationEvent` gyroscope with iOS 13+ `requestPermission()`).
   - Always sleep `requestAnimationFrame` loops when motion settles.
   - Always gate animations behind `@media (prefers-reduced-motion: reduce)` in both CSS and TypeScript.
4. **Zero-Bloat & Strict CSP**:
   - Never add inline `<script>` tags or external font CDNs when system SF Pro / Inter stacks suffice.
   - Keep bundles lightweight and verify zero horizontal overflow from `320px` to `4K`.
5. **Honest Copy**:
   - Match the Likha voice in `BRAND_PRESS_RULES.md`.
   - Never claim unbuilt features as live, and clearly separate Local, Cloud/Worker, and In-Development capabilities.
