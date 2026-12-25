# Typography Foundation Specification — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Target Platforms:** **Android (Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (CSS)**  
> **Token Source:** [`04-tokens/tokens.json`](../../04-tokens/tokens.json) · **Platform Reference:** [`m3-vs-hig-mapping.md`](../../01-platform-standards/m3-vs-hig-mapping.md)  
> **Research Basis:** [typography-research-synthesis-2026-12-25.md](./typography-research-synthesis-2026-12-25.md)

---

## 1. Typefaces & Localization (OS Native Default)

| Platform | Primary Sans (Default) | Korean / CJK Fallback | Monospace |
| :--- | :--- | :--- | :--- |
| **Android (Compose)** | `Roboto` (`FontFamily.Default`) | `Noto Sans KR` (system fallback) | `Roboto Mono` |
| **iOS (SwiftUI)** | `SF Pro` (`Text ≤ 19pt` / `Display ≥ 20pt`) | `Apple SD Gothic Neo` (system fallback) | `SF Mono` |
| **Web (CSS)** | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto` | `Noto Sans KR`, `Apple SD Gothic Neo` | `ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas` |

- **Multilingual Safety:** Body roles enforce `~1.5×` line-height (`body-large` `24`, `body-medium` `21`/`22`, `body-small` `18`) so Vietnamese stacked diacritics and Korean Hangul never clip. Never apply negative tracking to Hangul. On Web, set `word-break: keep-all; overflow-wrap: break-word;` for Korean prose.
- **Custom & Brand Fonts (Optional Override):** Prefer **Hybrid Brand** (`Display`/`Headline` only; keep OS native on `Body`/`Label`). On Web, ship `.woff2` + `unicode-range` subsetting + `font-display: swap` + `@font-face` metric overrides (`size-adjust`, `ascent-override`, `descent-override`). On iOS, declare `UIAppFonts`, wire `relativeTo:`, and honor `@Environment(\.legibilityWeight)` (`Bold Text`).

---

## 2. Cross-Platform Type Scale (Approach 3, ≤ 2pt Delta)

| Token (`kebab-case`) | Code Syntax (`camelCase`) | Android (`sp` / LH / Wgt) | iOS (`pt` / LH / Wgt) | Web (`rem` base / LH / Wgt) |
| :--- | :--- | :--- | :--- | :--- |
| `display-large` | `displayLarge` | `57sp` / `64` / `400` | `57pt` / `64` / `400` | `3.5625rem` (`57px`) / `64` / `400` |
| `display-medium` | `displayMedium` | `45sp` / `52` / `400` | `45pt` / `52` / `400` | `2.8125rem` (`45px`) / `52` / `400` |
| `display-small` | `displaySmall` | `36sp` / `44` / `400` | `34pt` / `41` / `400` | `2.25rem` (`36px`) / `44` / `400` |
| `headline-large` | `headlineLarge` | `32sp` / `40` / `400` | `32pt` / `39` / `400` | `2rem` (`32px`) / `40` / `400` |
| `headline-medium` | `headlineMedium` | `28sp` / `36` / `400` | `28pt` / `34` / `400` | `1.75rem` (`28px`) / `36` / `400` |
| `headline-small` | `headlineSmall` | `24sp` / `32` / `400` | `22pt` / `28` / `400` | `1.5rem` (`24px`) / `32` / `400` |
| `title-large` | `titleLarge` | `22sp` / `28` / `400` | `20pt` / `25` / `400` | `1.375rem` (`22px`) / `28` / `400` |
| `title-medium` | `titleMedium` | `16sp` / `24` / `500` | `17pt` / `22` / `600` | `1rem` (`16px`) / `24` / `600` |
| `title-small` | `titleSmall` | `14sp` / `20` / `500` | `15pt` / `20` / `500` | `0.875rem` (`14px`) / `20` / `500` |
| `body-large` | `bodyLarge` | `16sp` / `24` / `400` | `17pt` / `25` / `400` | `1rem` (`16px`) / `24` / `400` |
| `body-medium` | `bodyMedium` | `14sp` / `21` / `400` | `15pt` / `22` / `400` | `0.875rem` (`14px`) / `21` / `400` |
| `body-small` | `bodySmall` | `12sp` / `18` / `400` | `12pt` / `18` / `400` | `0.75rem` (`12px`) / `18` / `400` |
| `label-large` | `labelLarge` | `14sp` / `20` / `500` | `15pt` / `20` / `600` | `0.875rem` (`14px`) / `20` / `500` |
| `label-medium` | `labelMedium` | `12sp` / `16` / `500` | `12pt` / `16` / `500` | `0.75rem` (`12px`) / `16` / `500` |
| `label-small` | `labelSmall` | `11sp` / `16` / `500` | `11pt` / `16` / `500` | `0.6875rem` (`11px`) / `16` / `500` |

- **Tabular Numerals:** Always enable `tnum` (Compose `fontFeatureSettings = "tnum"`), `.monospacedDigit()` (SwiftUI), or `font-variant-numeric: tabular-nums;` (CSS) for numeric tables, prices, counters, and timers.

---

## 3. Dynamic Scaling, Coupling & Container Resilience (LL-001)

- **Minimum Floor:** No readable text style may render below **`11px` / `11sp` / `11pt`**.
- **Android 14+ Nonlinear Scaling:** Use `sp` for text only, `dp` for padding/margins/heights; test at `0.85×`, `1.0×`, `1.5×`, and `2.0×`.
- **iOS Dynamic Type:** Bind custom fonts with `relativeTo:`; test `.xSmall` through `.accessibility5` (`AX5`); use `@ScaledMetric` for paired icons; reflow horizontal rows to vertical stacks when `dynamicTypeSize.isAccessibilitySize == true`.
- **Web Fluid & Zoom Scaling:** Keep `html { font-size: 100%; }`. Inside CSS `clamp()`, always include a `rem` component alongside `vw` (e.g., `clamp(2rem, 1.35rem + 2.2vw, 3.25rem)`) so browser zoom (`WCAG 1.4.4`) works properly.
- **Key Type ↔ Spacing Coupling Rules:**
  - Derive control heights from `H_min = LH + 2·Py` with **`Hug` + `minHeight`** (**LL-001**).
  - Cap body prose measure at **`50–75ch`** (`content-max-prose: 840px` max for mixed docs/code).
  - Keep heading margins asymmetric (`margin-top` `1.5×–2×` larger than `margin-bottom`).
  - Use optical trim where safe: CSS `text-box-trim`, Compose `LineHeightStyle`, SwiftUI `.firstTextBaseline`.
