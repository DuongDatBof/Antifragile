# Typography Systems, Scales & 3-Platform Scaling — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [typography-research-synthesis-2026-12-25.md](./typography-research-synthesis-2026-12-25.md)  
> **Companion:** [typography-spacing-connection-research-2026-12-25.md](./typography-spacing-connection-research-2026-12-25.md)  
> **Target Platforms:** **Android (Compose `sp`)** · **iOS (SwiftUI `pt`)** · **Responsive Web (CSS `rem` / `clamp()`)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)

---

## 1. Mature & Cross-Platform Design System Benchmarks

| Design System | Typeface Strategy | Scale & Ratio Model | Semantic Roles | Key Architectural Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| **Material Design 3** | System `Roboto` + `Noto Sans CJK` | 15 baseline + 15 Expressive `emphasized` styles (`11sp`–`57sp`); line-heights on `4dp` multiples | `Display`, `Headline`, `Title`, `Body`, `Label` (`L/M/S`) | Cleanest separation of **functional roles**; `emphasized` swaps weight without changing line-height or causing reflow. |
| **Apple HIG (iOS/iPadOS)** | System `SF Pro` (`Text ≤ 19pt` / `Display ≥ 20pt`) + `Apple SD Gothic Neo` | 11 semantic styles (`11pt`–`34pt` default `.large`); 12 Dynamic Type tiers (`xSmall`–`AX5`) | `Large Title`, `Title 1–3`, `Headline`, `Body`, `Callout`, `Subheadline`, `Footnote`, `Caption 1–2` | Optical sizing switch at `20pt` and `17pt` body default make iOS feel native; `AX1–AX5` require layout reflow. |
| **IBM Carbon** | `IBM Plex` (Sans / Serif / Mono) | **Dual Type Sets:** **Productive** (`14px` base, fixed headings, `-01`) vs. **Expressive** (`16px` base, fluid headings, `-02`) | `heading-*`, `body-*`, `label-*`, `code-*` | Separates dense app workspaces from editorial/marketing surfaces without polluting one scale. |
| **Atlassian (ADS)** | `Atlassian Sans` + `Atlassian Mono` | **Minor Third (`1.2×`)** rounded to nearest `4px` on `16px` (`1rem`) base; strictly `rem` | `heading`, `body`, `code`, `metric` | Rounding a modular scale to `4px` keeps typography locked to the `4px`/`8px` spacing grid. |
| **Shopify Polaris** | `Inter` + system fallback + `SF Mono` | Simplified 2-group ramp (`Heading` + `Body`) with strict line-height coupling | `heading3xl..xs`, `bodyLg..Xs` | Minimizes cognitive overhead for engineers picking tokens in `<Text>` components. |
| **Microsoft Fluent 2** | `Segoe UI Variable` (Win), `SF Pro` (iOS), `Roboto` (Android) | Shared semantic ramp with **platform-specific values** (`Body 1`: Web `14/20`, Android `16/24`, iOS `17/22`) | `Display`, `Large Title`, `Title 1–3`, `Subtitle 1–2`, `Body 1–2`, `Caption 1–2` | Proves **Approach 3** (shared semantics, native platform values) works at massive cross-platform scale. |

---

## 2. Type Scale Architecture & Mathematical Foundations

### 2.1 Modular Scales vs. Hand-Tuned UI Scales
- **Classic Modular Ratios:**
  - `1.125` (*Major Second*) — compact enterprise / dense dashboards.
  - `1.200` (*Minor Third*) — balanced cross-platform apps (Atlassian ADS).
  - `1.250` (*Major Third*) — editorial, documentation, and marketing sites.
  - `1.333` (*Perfect Fourth*) — expressive landing pages with high display contrast.
- **Why UI systems round modular scales:** Raw ratios produce awkward decimals (`14 × 1.2 = 16.8px`). Production DSs round font sizes to whole integers and snap line-heights to **`4px` multiples** (or `1.5×` minimum for CJK/Vietnamese body text) so typography and spacing stay harmonious.

### 2.2 Fluid Typography on Web (`clamp()`)
For **Expressive / Editorial** Web headings (`Display`, `Headline`), CSS `clamp(min, preferred, max)` eliminates jarring breakpoint jumps while staying accessible:
```css
/* Always include a rem component inside the preferred value so browser zoom works (WCAG 1.4.4)! */
.af-display-small {
  font-size: clamp(1.75rem, 1.35rem + 1.5vw, 2.25rem); /* 28px → 36px */
  line-height: 1.22;
}
```
> **Accessibility Guardrail:** Never write `font-size: 4vw` alone—pure `vw` ignores user browser zoom and **fails WCAG `1.4.4`**. Always combine `rem + vw` inside `clamp()`.

### 2.3 Essential Typographic Mechanics
1. **Variable Fonts (`wght`, `opsz`):** Use system variable fonts (`Roboto Flex` / `SF Pro` / `Inter Variable`) to interpolate optical sizing (`opsz`) and smooth weights (`400`, `500`, `600`, `700`) without multi-file bundle bloat.
2. **Tabular Numerals (`tabular-nums` / `tnum`):** Mandatory for **data tables, timers, prices, counters, and progress percentages** so updating digits never jitters horizontal layout:
   - **Web:** `font-variant-numeric: tabular-nums;`
   - **Android Compose:** `fontFeatureSettings = "tnum"`
   - **iOS SwiftUI:** `.monospacedDigit()`
3. **Weight Discipline:** Avoid `Thin (100)` / `ExtraLight (200)` / `Light (300)` below `28px`—thin strokes lose contrast on low-DPI screens and outdoor glare. Stick to `Regular (400)`, `Medium (500)`, `SemiBold (600)`, and `Bold (700)`.
4. **Monospace / Code Role:** Provide a dedicated monospace stack (`JetBrains Mono`, `SF Mono`, `Roboto Mono`, `ui-monospace`) at `~0.9em` relative to surrounding body text so inline code matches the visual x-height of proportional prose.

---

## 3. 3-Platform Typefaces & Multilingual Guardrails (EN · VI · KO)

| Platform | Primary Sans | Korean / CJK Fallback | Monospace | Unit & Scaling Engine |
| :--- | :--- | :--- | :--- | :--- |
| **Android (Compose)** | `Roboto` (`FontFamily.Default`) | `Noto Sans KR` | `Roboto Mono` | `sp` + **Android 14+ nonlinear scaling (up to `200%`)** |
| **iOS (SwiftUI)** | `SF Pro` (`Font.system`, auto `Text`/`Display` at `20pt`) | `Apple SD Gothic Neo` | `SF Mono` | `pt` + **Dynamic Type 12 tiers (`xSmall`–`AX5`)** |
| **Web (CSS)** | `Inter`, `-apple-system`, `Segoe UI`, `Roboto`, `sans-serif` | `Pretendard`, `Noto Sans KR`, `Apple SD Gothic Neo` | `JetBrains Mono`, `ui-monospace`, `monospace` | `rem` (`1rem = 16px` root `100%`) + **Browser zoom (`200%` / `400%`)** |

### Multilingual Rules (English, Vietnamese, Korean)
- **Vietnamese (Stacked Diacritics):** Tone + vowel marks (`ệ`, `ữ`, `ắ`, `ở`) extend above standard Latin cap-height. Enforce **`1.5×–1.6×` body line-height** and verify zero ascender clipping when optical trim (`includeFontPadding = false` / `text-box-trim`) is active.
- **Korean (Hangul Syllabic Blocks):**
  - Dense square blocks appear visually larger and heavier than Latin at the same pixel size.
  - Enforce **`1.5×–1.7×` body line-height**.
  - **Never apply negative `letter-spacing` (`tracking < 0`)** to Hangul—syllable blocks collide and lose readability.
  - On **Web**, always set **`word-break: keep-all; overflow-wrap: break-word;`** on Korean text so lines wrap at spaces rather than splitting mid-word.
- **Expansion Budget:** Budget **`+25%–35%` text length expansion** over English for Vietnamese and European translations; never lock buttons, tabs, or chips to fixed widths/heights (**LL-001**).

---

## 4. 3-Platform Dynamic Scaling & Figma Governance

| Platform | Scaling Range | Key Behavioral Nuance | Required Engineering Pattern |
| :--- | :--- | :--- | :--- |
| **Android (API 34+)** | `0.85×` → **`2.0×` (`200%`)** | **Nonlinear curve:** small body/label text scales aggressively toward `200%`; large display headings scale more gently to preserve screen hierarchy. | Use `sp` for text **only**; use `dp` for padding/margins; `Modifier.defaultMinSize(minHeight = ...)` instead of `.height()`; test with `@PreviewFontScale`. |
| **iOS (SwiftUI)** | `.xSmall` → **`.accessibility5` (`AX5`)** | 7 standard tiers + 5 Accessibility tiers (`isAccessibilitySize == true`). `Bold Text` accessibility setting also thickens strokes. | Use semantic styles or `.font(.custom(..., relativeTo:))`; scale paired icons with `@ScaledMetric`; reflow `HStack` → `VStack` at `AX1–AX5`. |
| **Web (CSS)** | `100%` → **`200%`** (`1.4.4`) & **`400%`** (`1.4.10` @ `320px`) | Users may change browser root font size (`20px`/`24px`) **or** zoom viewport (`200%`–`400%`) **or** inject `1.4.12` text-spacing overrides. | Keep `html { font-size: 100%; }`; author type sizes in **`rem`**; unitless `line-height` (`1.5`); never cap text boxes with fixed `height` + `overflow: hidden`. |

- **Figma Mode Governance (`ADR-003`):** Do **not** multiply `Platform × Scale` into Figma Typography modes (hits Figma Professional's 10-mode cap). Store platform metrics (`Android sp` / `iOS pt` / `Web rem`) in **W3C DTCG `2025.10` Resolver** + **Figma Code Syntax**, reserving Figma modes for scale/brand preview only.

---

## 5. Key References
- **Material Design 3 — Typography Tokens & Expressive Scale**: https://m3.material.io/styles/typography/type-scale-tokens
- **Apple HIG — Typography & Dynamic Type**: https://developer.apple.com/design/human-interface-guidelines/typography
- **IBM Carbon — Typography (Productive vs. Expressive)**: https://carbondesignsystem.com/elements/typography/type-sets/
- **Atlassian Design System — Typography**: https://atlassian.design/foundations/typography/
- **Shopify Polaris — Typography**: https://polaris.shopify.com/design/typography
- **Microsoft Fluent 2 — Typography**: https://fluent2.microsoft.design/typography
- **Android 14 Nonlinear Font Scaling**: https://developer.android.com/about/versions/14/features#font-scaling
