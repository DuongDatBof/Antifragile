# Typography Foundation Specification — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Token Source:** [`04-tokens/tokens.json`](../../04-tokens/tokens.json) · **Platform Reference:** [`m3-vs-hig-mapping.md`](../../01-platform-standards/m3-vs-hig-mapping.md)

---

## 1. Typefaces & Localization

| Platform | Latin Typeface | Korean / CJK Fallback | Optical Sizing |
| :--- | :--- | :--- | :--- |
| **Android (Compose)** | `Roboto` (`FontFamily.Default`) | `Noto Sans KR` (system fallback) | Variable weight (`wght`) |
| **iOS (SwiftUI)** | `SF Pro` (`Font.system`) | `Apple SD Gothic Neo` (system fallback) | Auto (`SF Pro Text ≤ 19pt`, `SF Pro Display ≥ 20pt`) |

- **CJK / Hangul Guardrail:** Body styles enforce `~1.5×` line height (`body-large` `24px`, `body-medium` `21px`/`22px`, `body-small` `18px`) and avoid negative tracking on Hangul syllables so tall glyphs and stacked diacritics never clip.

---

## 2. Cross-Platform Type Scale (Approach 3, ≤ 2pt Delta)

| Token (`kebab-case`) | Code Syntax (`camelCase`) | Android (`sp` / LH / Weight) | iOS (`pt` / LH / Weight) | HIG Mapping |
| :--- | :--- | :--- | :--- | :--- |
| `display-large` | `displayLarge` | `57sp` / `64` / `400` | `57pt` / `64` / `400` | Custom Display |
| `display-medium` | `displayMedium` | `45sp` / `52` / `400` | `45pt` / `52` / `400` | Custom Display |
| `display-small` | `displaySmall` | `36sp` / `44` / `400` | `34pt` / `41` / `400` | `.largeTitle` |
| `headline-large` | `headlineLarge` | `32sp` / `40` / `400` | `32pt` / `39` / `400` | Custom Display |
| `headline-medium` | `headlineMedium` | `28sp` / `36` / `400` | `28pt` / `34` / `400` | `.title` (`title1`) |
| `headline-small` | `headlineSmall` | `24sp` / `32` / `400` | `22pt` / `28` / `400` | `.title2` |
| `title-large` | `titleLarge` | `22sp` / `28` / `400` | `20pt` / `25` / `400` | `.title3` |
| `title-medium` | `titleMedium` | `16sp` / `24` / `500` | `17pt` / `22` / `600` | `.headline` |
| `title-small` | `titleSmall` | `14sp` / `20` / `500` | `15pt` / `20` / `500` | `.subheadline` |
| `body-large` | `bodyLarge` | `16sp` / `24` / `400` | `17pt` / `25` / `400` | `.body` |
| `body-medium` | `bodyMedium` | `14sp` / `21` / `400` | `15pt` / `22` / `400` | `.subheadline` |
| `body-small` | `bodySmall` | `12sp` / `18` / `400` | `12pt` / `18` / `400` | `.caption` |
| `label-large` | `labelLarge` | `14sp` / `20` / `500` | `15pt` / `20` / `600` | `.subheadline` |
| `label-medium` | `labelMedium` | `12sp` / `16` / `500` | `12pt` / `16` / `500` | `.caption` |
| `label-small` | `labelSmall` | `11sp` / `16` / `500` | `11pt` / `16` / `500` | `.caption2` |

---

## 3. Dynamic Scaling & Container Resilience (LL-001)

- **Minimum Floor:** No readable text style may scale below **`11px`** at `0.85×`.
- **Android 14+ Nonlinear Scaling:** Always use `sp` for text and `dp` for layout padding/heights—never `sp` for spacing. Test at `0.85×`, `1.0×`, `1.5×`, and `2.0×` (`@PreviewFontScale`).
- **iOS Dynamic Type:** Bind custom fonts via `.font(.custom(..., relativeTo:))` or native semantic styles; test from `.xSmall` through `.accessibility5` (`AX5`). Use `@ScaledMetric` for paired icon/badge dimensions and reflow horizontal rows into vertical stacks when `dynamicTypeSize.isAccessibilitySize == true`.
- **Mandatory Flexible Containers:** Every text-bearing component must use `Hug` + `minHeight` (`Modifier.defaultMinSize(minHeight = ...)` / `.frame(minHeight:)`)—never fixed heights.
