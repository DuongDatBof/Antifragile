# Web Platform Standards & Accessibility Reference (HTML / CSS / React)

> **Scope:** Canonical Web reference for the **Antifragile Design System** (`antifragile` / `Af`), standing alongside `material-3-android/` and `hig-ios/`. Covers CSS Custom Properties theming, OS-native web typography, 5-tier CSS Grid & Container Queries, dynamic viewports, safe areas, semantic HTML/WAI-ARIA, and WCAG 2.2 AA + KWCAG 2.2 compliance.

---

## 1. Color, Theming & High-Contrast Support

- **Generated Token Contract:** Consume `04-tokens/build/web/af-tokens.css` (`:root` for Light, `[data-theme="dark"]` for Dark) or `af-tokens.ts` for typed JS/React access.
- **No Raw Hex in Components:** Reference semantic CSS variables (`var(--af-surface)`, `var(--af-on-surface)`, `var(--af-primary)`, `var(--af-surface-hovered)`).
- **System Color Preferences:** Respect `@media (prefers-color-scheme: dark)` as the initial default when no user override is stored, and support `@media (forced-colors: active)` (Windows High Contrast) by keeping visible borders (`1px solid transparent` fallbacks on solid cards/buttons).
- **Solid Interactive States (`ADR-006`):** Bind `:hover` and `:active` directly to pre-verified solid tokens (`--af-primary-hovered`, `--af-surface-pressed`) rather than runtime opacity hacks.

---

## 2. Typography & Dynamic Scaling

- **OS-Native Default Stack (`0 KB`):**
  ```css
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  ```
  Delegating to `system-ui` hands per-language script fallback directly to the operating system.
- **Accessible Sizing (`WCAG 1.4.4`):** Keep `html { font-size: 100%; }`. Express type sizes in **`rem`** and line-heights as **unitless multipliers** (`1.5` for body copy). Inside CSS `clamp()`, always pair `rem` with `vw` (e.g., `clamp(2rem, 1.35rem + 2.2vw, 3.25rem)`) so browser zoom continues to scale headings.
- **Tabular Numerals & Script Safety:** Enable `font-variant-numeric: tabular-nums;` on numeric columns, prices, and timers. Do not apply negative `letter-spacing` to dense scripts; preserve `1.5×` body line-height.
- **Optional Custom Webfonts:** Ship `.woff2` with `unicode-range` subsetting, `font-display: swap`, self-hosted immutable caching, and metric-matched `@font-face` fallbacks (`size-adjust`, `ascent-override`, `descent-override`) to keep `CLS ≈ 0`.

---

## 3. Layout, 5-Tier Grid, Dynamic Viewports & Safe Areas

| Tier | Media Query | Columns | Margin | Gutter |
| :--- | :--- | :---: | :---: | :---: |
| **Compact** | Base (`< 600px`, test down to **`320px`**) | `4` | `16px` (`--af-margin-compact`) | `8px` (`--af-gutter-compact`) |
| **Medium** | `@media (min-width: 600px)` | `8` | `24px` (`--af-margin-expanded`) | `16px` (`--af-gutter-expanded`) |
| **Expanded** | `@media (min-width: 840px)` | `12` | `24px` | `16px` |
| **Large** | `@media (min-width: 1200px)` | `12` | `24px–32px` | `24px` |
| **Extra-Large** | `@media (min-width: 1600px)` | `12` | Centered (`max-width: 1440–1600px`) | `24px` |

- **Grid & Container Queries:** Always use `minmax(0, 1fr)` on CSS Grid tracks to prevent horizontal overflow from long strings or tables. Use `@container` for reusable components placed in varying slot widths.
- **Logical Properties (RTL):** Use `padding-inline`, `margin-inline`, `inset-inline-start` instead of physical `left`/`right`.
- **Safe Area & Dynamic Viewports:**
  - Include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` in HTML.
  - Use `padding-inline: max(16px, env(safe-area-inset-left), env(safe-area-inset-right))`.
  - Replace raw `100vh` with `100svh` (safe worst-case) or `100dvh` (dynamic) on mobile full-height shells.
- **Prose Measure:** Cap single-column reading prose at **`50–75ch`** (or `--af-content-max-prose: 840px` for mixed prose + code/tables).

---

## 4. Accessibility & Interaction Baseline (WCAG 2.2 AA + KWCAG 2.2)

- **Semantic HTML First:** Use native `<button>`, `<a>`, `<dialog>`, `<nav>`, `<main>`, `<label>` before reaching for custom ARIA widgets.
- **Focus Visibility & Occlusion (`2.4.7`, `2.4.11`):** Keep `:focus-visible` with `2px solid var(--af-focus-ring)` and `outline-offset: 2px`. Set `scroll-padding-top` / `scroll-padding-bottom` on `html` matching sticky chrome heights + `16px` buffer.
- **Target Size (`2.5.8` / `ADR-004`):** Aim for `48×48px` on touch surfaces; enforce `24×24 CSS px` minimum (or non-overlapping `24px` spacing circle) on dense desktop pointer controls.
- **Reflow & Text Spacing (`1.4.10`, `1.4.12`):** Zero 2D scroll at **`320 CSS px`**; survive simultaneous `line-height: 1.5`, `margin-bottom: 2em`, `letter-spacing: 0.12em`, `word-spacing: 0.16em` with zero clipping.
- **Reduced Motion:** Wrap non-essential transitions inside `@media (prefers-reduced-motion: reduce)` with instant or short opacity fades.

---

## 5. Official Sources
- **W3C WCAG 2.2**: https://www.w3.org/TR/WCAG22/
- **MDN CSS Custom Properties, `env()`, Viewport Units & Container Queries**: https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties · https://developer.mozilla.org/en-US/docs/Web/CSS/env · https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units · https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
- **web.dev — Font Best Practices & `size-adjust`**: https://web.dev/articles/font-best-practices · https://web.dev/articles/css-size-adjust
