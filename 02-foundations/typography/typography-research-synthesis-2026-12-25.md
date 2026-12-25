# Typography & Spatial Coupling — Research Synthesis & Index

> **Status:** Research Complete · **Pending Owner Sign-Off** on §4 Recommendations (`tokens.json`, `typography-foundation-spec`, `m3-vs-hig-mapping.md`, Figma, and `05-docs-ui/` are **not** modified by this research batch).  
> **System:** Antifragile Design System (`namespace: antifragile`, code prefix `Af`)  
> **Target Platforms:** **Android (Kotlin / Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (HTML / CSS / React)** *(equal first-class targets)*  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)  
> **Companion Suite:** [layout-research-synthesis-2026-12-25.md](../spacing-layout/layout-research-synthesis-2026-12-25.md)

---

## 1. Modular Typography Research Suite

| Module | File | Primary Scope |
| :--- | :--- | :--- |
| **Module 1 — Scales, Benchmarks & 3-Platform Type** | [typography-scale-and-systems-research-2026-12-25.md](./typography-scale-and-systems-research-2026-12-25.md) | Mature DS benchmarks (M3, HIG, Carbon Productive/Expressive, Atlassian ADS, Polaris, Fluent 2), modular scales, fluid `clamp()`, variable fonts (`wght`/`opsz`), `tabular-nums`, multilingual (English / Vietnamese / Korean), and 3-platform dynamic scaling (`200%` / `AX5` / `rem`). |
| **Module 2 — Typography ↔ Spacing & Layout Coupling** | [typography-spacing-connection-research-2026-12-25.md](./typography-spacing-connection-research-2026-12-25.md) | **The 7 Structural Bridges** connecting Typography to Spacing, Grid, Safe Area, and WCAG 2.2: line-height ↔ `4px` rhythm, `H_min = LH + 2*Py`, measure (`ch`) ↔ grid columns, scaling vs. fixed spacing boundary, optical trim (`text-box-trim` / `LineHeightStyle`), accessibility reflow triggers, and heading proximity ratios. |
| **Module 3 — Custom Webfonts & Native Brand Fonts** | [custom-and-brand-font-research-2026-12-25.md](./custom-and-brand-font-research-2026-12-25.md) | OS Native vs. Hybrid Brand vs. Full Brand strategy; Web WOFF2 / `unicode-range` / self-hosting / zero-CLS `size-adjust` fallbacks; Android Downloadable & `FontVariation` + iOS `UIAppFonts` / `relativeTo` / `legibilityWeight` (`Bold Text`); 12-point selection & EULA checklist + Source Authority Audit. |
| **Module 4 — Synthesis & Baseline Audit** | *This document* | Audit of existing project typography docs/tokens, internal drift findings, cross-platform invariants, and prioritized upgrade recommendations. |

---

## 2. Existing Project Typography Baseline & Drift Audit

| Internal Source | What It Covers | Gaps / Internal Drift Found |
| :--- | :--- | :--- |
| [typography-foundation-spec-2026-12-21.md](./typography-foundation-spec-2026-12-21.md) | 15-style Android/iOS type scale (Approach 3, `≤ 2pt` delta), `Roboto`/`Noto Sans KR` & `SF Pro`/`Apple SD Gothic Neo`, `~1.5×` CJK/Hangul body line-height, `11px` floor, `LL-001` flexible containers. | Missing **Web** font stack / `rem` / fluid `clamp()` guidance, missing `emphasized` weight variants, missing `monospace` / `tabular-nums`, and missing explicit spacing coupling rules. |
| [m3-typography-and-scaling.md](../../01-platform-standards/material-3-android/m3-typography-and-scaling.md) | Canonical 15 baseline + 15 M3 Expressive emphasized styles, `sp` vs. `dp`, Android 14+ nonlinear scaling (`200%`), `Noto Sans KR`, Compose `LineHeightStyle` & `includeFontPadding`. | Strong baseline; explicitly warns never to use `sp` for padding or container heights. |
| [hig-typography-and-dynamic-type.md](../../01-platform-standards/hig-ios/hig-typography-and-dynamic-type.md) | Canonical 11 HIG styles, `SF Pro` `20pt` Text/Display optical split, `Apple SD Gothic Neo`, 12 Dynamic Type tiers (`xSmall`–`AX5`), `@ScaledMetric`, `dynamicTypeSize.isAccessibilitySize` reflow. | Strong baseline; directly anchors Bridge 4 (`@ScaledMetric`) and Bridge 6 (layout reflow). |
| [m3-vs-hig-mapping.md](../../01-platform-standards/m3-vs-hig-mapping.md) (§2) | Side-by-side Android vs. iOS typography table (`≤ 2pt` delta). | **Drift detected:** Lists older tighter line heights (`body-large` iOS `17/22`, `body-medium` `14/20` & `15/20`, `body-small` `12/16`) whereas `typography-foundation-spec` and `tokens.json` already upgraded them to `1.5×` (`17/25`, `14/21` & `15/22`, `12/18`). Also lacks a **Web** column. |
| [tokens.json](../../04-tokens/tokens.json) (`typography`) | `platform-android` and `platform-ios` semantic sets (`15` roles each), `plain-android`, `plain-ios-display`, `plain-ios-text`. | Missing `platform-web` typography set (`rem`, `Inter`/`system-ui`, `monospace` stack) and optional `emphasized` / `code` roles. |
| [adr-and-mistake-log-2026-12-21.md](../../00-governance-and-workflow/adr-and-mistake-log-2026-12-21.md) | **ADR-001** (Approach 3 `≤ 2pt` delta), **ADR-003** (decouple platform from Figma Typography modes via Code Syntax + Resolver), **LL-001** (ban fixed heights on text containers). | Hard governance invariants preserved across all modules. |

---

## 3. Unified Cross-Platform Invariants (Type × Spacing)

1. **System-first + Web Parity:** Android (`Roboto` + `Noto Sans KR`), iOS (`SF Pro` + `Apple SD Gothic Neo`), Web (`Inter` / `system-ui` + `Pretendard` / `Noto Sans KR`, plus `JetBrains Mono` / `ui-monospace` for code).
2. **Minimum Legibility Floor:** Never render readable UI text below **`11px` / `11sp` / `11pt`** even at `0.85×` / `.xSmall`.
3. **Script-Safe Leading:** Body copy enforces **`1.45×–1.6×`** line-height (`~1.5×` default) so Vietnamese stacked diacritics and Korean Hangul never clip and **WCAG 2.2 `1.4.12`** passes out of the box.
4. **Never Couple Layout Margins to Font Scale:** Use `dp` (Android), fixed `pt` (iOS screen margins), and bounded `rem`/`px` (Web) for outer chrome so `200%` / `AX5` text scaling expands text readability instead of inflating margins and crushing content width.
5. **Flexible Containers Only (`LL-001`):** `Hug` + `minHeight` on every text-bearing control across all 3 platforms.

---

## 4. Prioritized Recommendations (Pending Owner Sign-Off)

> **Scope note:** Consistent with *"sửa các nội dung khác sau"*, none of the files below have been modified yet.

| Priority | Target Artifact | Proposed Upgrade | Linked Module |
| :---: | :--- | :--- | :--- |
| **`[P0]`** | `01-platform-standards/m3-vs-hig-mapping.md` (§2) | Reconcile line-height drift (`body-large` iOS `25`, `body-medium` `21`/`22`, `body-small` `18`) with `tokens.json` and add a **Web (`rem` / `px`)** parity column. | Module 1 |
| **`[P0]`** | `02-foundations/typography/typography-foundation-spec-2026-12-21.md` | Expand spec to cover: **(a)** Web font stack & `rem` / fluid `clamp()` rules, **(b)** `tabular-nums` & monospace roles, **(c)** Vietnamese/Korean rules (`word-break: keep-all`, no negative Hangul tracking), and **(d)** key Typography ↔ Spacing coupling formulas. | Modules 1 & 2 |
| **`[P1]`** | `04-tokens/tokens.json` (`typography`) | Add `platform-web` typography set (`rem`-based) + `font-family.mono` (`JetBrains Mono` / `ui-monospace`) + evaluate `emphasized` weight tokens (`Medium`/`SemiBold`/`Bold`) where `≥ 3` components require them (**ADR-002**). | Module 1 |
| **`[P1]`** | `02-foundations/spacing-layout/layout-safe-area-spec-2026-12-21.md` | Cross-link the **7 Structural Bridges** (especially `H_min = LH + 2*Py`, `50–75ch` measure cap, and `200%`/`AX5` horizontal-to-vertical reflow). | Module 2 |
| **`[P2]`** | `05-docs-ui/` (`Typography` & `Spacing` pages) | Add an interactive **Type × Spacing Coupling Preview** showing `200%` / `AX5` scaling, `text-box-trim` optical alignment, and `50–75ch` measure cap. | Modules 1 & 2 |
