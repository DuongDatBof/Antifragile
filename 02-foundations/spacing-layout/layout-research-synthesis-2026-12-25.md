# Layout, Spacing, Grid & Safe Area — Research Synthesis & Index

> **Status:** Research Complete · **Pending Owner Sign-Off** on §4 Recommendations (`tokens.json`, `layout-safe-area-spec`, `m3-vs-hig-mapping.md`, Figma, and `05-docs-ui/` are **not** modified by this research batch).  
> **System:** Antifragile Design System (`namespace: antifragile`, code prefix `Af`)  
> **Target Platforms:** **Android (Kotlin / Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (HTML / CSS / React)** *(equal first-class targets)*  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)  
> **Replaces:** `spacing-layout-research-2026-10-09.md` and `safe-area-research-2026-10-23.md` (all durable rules inherited, verified, and de-branded for reuse in any project).

---

## 1. Modular Research Documents

| Module | File | Primary Scope |
| :--- | :--- | :--- |
| **Pillar 1 — Spacing & 8px Grid** | [spacing-8px-grid-research-2026-12-25.md](./spacing-8px-grid-research-2026-12-25.md) | 8px base rhythm (`4px` sub-grid, `2px` optical nudge), Soft vs. Hard Grid, Nathan Curtis spatial taxonomy, Gestalt proximity law, white space, optical formulas, density strategy, 3-platform units (`dp` / `pt` / `px` + `rem`), mature DS benchmarks. |
| **Pillar 1B — Readability, UI Rules & WCAG** | [spacing-readability-wcag-research-2026-12-25.md](./spacing-readability-wcag-research-2026-12-25.md) | WCAG 2.2 (`1.4.12`, `1.4.8`, `1.4.4`, `1.4.10`, `2.5.8` circle rule, `2.5.5`, `2.4.11` focus occlusion, `2.4.13`) & KWCAG 2.2, optimal line length (`50–75ch` / `40` CJK), Vietnamese/Korean spacing, asymmetric heading margins, Fitts/Hick/Gestalt UI rules, component spacing cheat sheet, optical trim (`text-box-trim` / `LineHeightStyle`). |
| **Pillar 2 — UI Grid & Compliance** | [ui-grid-compliance-research-2026-12-25.md](./ui-grid-compliance-research-2026-12-25.md) | Column / Modular / Baseline / Hybrid grids, 5-tier breakpoint/margin/gutter matrix (**Android + iOS + Web**), Figma Auto Layout + Layout Grid setup, Compose / SwiftUI / CSS Grid & `@container` implementation, automated audit protocol, intentional grid-breaking rules. |
| **Pillar 3 — Safe Area & Multi-Screen** | [safe-area-viewport-research-2026-12-25.md](./safe-area-viewport-research-2026-12-25.md) | Generalized **Safe-Area Shell Model**, Android API 35/36 edge-to-edge + iOS 16+/26 + Web `viewport-fit=cover` / `env(safe-area-inset-*)` / `svh`–`lvh`–`dvh`, 7 reusable layout archetypes, portrait/landscape reference tables, full device viewport matrix (`320px`–`3440px+`), WCAG 2.2 `1.4.10` / `1.3.4` / `2.5.8`. |
| **Pillar 4 — Synthesis & Baseline** | *This document* | Audit of existing project research/specs, disposition of superseded files, cross-document parity constraints, and prioritized upgrade recommendations. |

---

## 2. Synthesis of Existing Project Research & Active Baseline

Every project document touching spacing, layout, grids, safe areas, or compliance was audited to establish a single, contradiction-free baseline:

| Source | Category | Durable Findings Inherited | Gaps / Drift Noted |
| :--- | :--- | :--- | :--- |
| `spacing-layout-research-2026-10-09.md` | Superseded & Replaced | 9-chapter outline (4px/8px theory, soft vs. hard grid, whitespace, Gestalt, multilingual legibility, formulas, benchmarks), proposal for `0..80` scale and `Main / Medium` 8-col grid. | Full prose lived in external links (`claude.ai/code/artifact/...`); contained legacy IDs (`spacing-03a`, `Nav item`, `page 04 Foundation`). Replaced by Pillars 1 & 2. |
| `safe-area-research-2026-10-23.md` | Superseded & Replaced | **Safe-Area Shell** model, portrait/landscape inset reference values, Android 15/16 edge-to-edge & `setSystemGestureExclusionRects` (`200dp`/edge), iOS symmetric landscape insets & iOS 26 floating tab bar (`~21–24pt`), overlay/media/tab-root layout patterns. | Tied to legacy single-app artifacts (`dark-only 402×874`, `M-03-RM`, `H-08-LV`, `page 19. Draft`, Figma node IDs); omitted foldables, tablets, and Web. Replaced & generalized by Pillar 3. |
| [layout-safe-area-spec-2026-12-21.md](./layout-safe-area-spec-2026-12-21.md) | Active Spec *(unchanged)* | `space-0..48`, 3 breakpoints (`0/600/840`), `target-min` `48×48` (**ADR-004**), RTL logical padding rule, baseline Android/iOS safe-area notes. | Missing `gutter`, `Large`/`Extra-Large` breakpoints, Web platform column, **Safe-Area Shell** diagram, and compliance workflow. |
| [m3-layout-spacing-motion.md](../../01-platform-standards/material-3-android/m3-layout-spacing-motion.md) | Platform Standard | 4/8dp grid, **5** Window Size Classes (`Compact`, `Medium`, `Expanded`, `Large 1200–1599`, `Extra-Large ≥ 1600`), `minimumInteractiveComponentSize`, `WindowInsets`, `200dp` gesture exclusion cap. | `tokens.json` omits `Large` (`1200`) and `Extra-Large` (`1600`) and `gutter-*`. |
| [hig-layout-safe-area-motion.md](../../01-platform-standards/hig-ios/hig-layout-safe-area-motion.md) | Platform Standard | `.compact`/`.regular` size classes, margins `16pt`/`20pt`, Safe Area & Dynamic Island, reconciling `44pt` HIG floor with unified `48pt` target. | Does not yet detail `readableContentGuide`, iPad Split View, or symmetric iPhone landscape insets. |
| [m3-vs-hig-mapping.md](../../01-platform-standards/m3-vs-hig-mapping.md) (§3) | Parity Matrix | `Shared` grid & `48×48` target; `Adapted` regular margins (`24dp` Android / `20pt` iOS); `Native` safe areas & gesture exclusion. | Currently covers **Android + iOS only**; needs a **Web** column when Owner authorizes updating cross-platform docs. |
| [adr-and-mistake-log-2026-12-21.md](../../00-governance-and-workflow/adr-and-mistake-log-2026-12-21.md) | Governance Constraint | **ADR-002** (2-tier tokens; Curtis `≥ 3` rule), **ADR-004** (unified `48×48` target), **LL-001** (ban fixed heights on text containers; `Hug + minHeight`). | Hard rules preserved across all 3 research modules. |
| [tokens.json](../../04-tokens/tokens.json) (`spacing`, `layout`) | Source of Truth | `space-0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48`; `target-min` (`48`), `target-outdoor` (`56`), `margin-compact` (`16`), `margin-expanded` (`24`), `breakpoint-compact/medium/expanded`. | Missing macro stops (`space-64`, `space-80`), `gutter-*`, `breakpoint-large` / `breakpoint-xlarge`, `content-max-prose`. |
| [af-theme.css](../../05-docs-ui/src/styles/af-theme.css) | Web Reference | `max-width: 1440px` shell, `840px` prose cap, `248px minmax(0, 840px) 210px` 3-column desktop grid. | Uses `--af-space-diagram-to-table: 28px` and `--af-space-section-gap: 44px` (4px multiples, but not in `tokens.json`). |
| [figma-pre-release-audit.js](../../04-tokens/scripts/figma-pre-release-audit.js) | Audit Script | Audits `paddingLeft/Right/Top/Bottom` and `itemSpacing` variable bindings on Auto Layout frames. | Does **not** yet audit `counterAxisSpacing` (wrap gaps) or `minWidth`/`minHeight`/`maxWidth`. |

---

## 3. Hard Cross-Platform Constraints (All 3 Platforms)

Every layout decision in any Antifragile-based project must satisfy these invariants simultaneously:

1. **Unified Minimum Touch Target (`ADR-004`):** `48×48dp` (Android) · `48×48pt` (iOS) · `48×48px` recommended on Web touch surfaces (hard WCAG 2.2 `2.5.8` floor: `24×24 CSS px` + spacing). Optional outdoor preset: `56×56`.
2. **No Fixed Heights on Text Containers (`LL-001`):** Always use `Hug` + `minHeight` so UI survives Android `200%` nonlinear scaling, iOS `AX5` Dynamic Type, Web `200%` zoom / `1.4.10 Reflow` (`320px`), and `+30%` localization expansion (Vietnamese, Korean, German).
3. **Runtime Safe Areas Only:** Design frames show reference values for illustration; production code **never** hardcodes inset pixels.
4. **Logical Axes for RTL:** Always use `start`/`end` (Compose), `.leading`/`.trailing` (SwiftUI), and `padding-inline`/`margin-inline` (CSS).
5. **Two-Tier Token Discipline (`ADR-002`):** Bind components to the lean `space-*` / `layout.*` scale. Do not add a semantic spacing tier (`stack-*`, `inline-*`, `inset-*`) until **≥ 3 components** diverge on density (Curtis threshold).

---

## 4. Prioritized Recommendations (Pending Owner Sign-Off)

> **Scope note:** Per Owner instruction (*"sửa các nội dung khác sau"*), **none** of the files listed below have been edited yet.

| Priority | Target Artifact | Proposed Upgrade | Linked Module |
| :---: | :--- | :--- | :--- |
| **`[P0]`** | `layout-safe-area-spec-2026-12-21.md` | Expand into a full 3-platform spec covering the **Safe-Area Shell**, Android API 35/36, iOS 16+/26, Web `env(safe-area-inset-*)` + `svh`/`lvh`/`dvh`, 5-tier grid table, and WCAG `1.4.10` / `1.3.4`. | Pillars 2 & 3 |
| **`[P0]`** | `01-platform-standards/` | Add a **Web Standards** reference doc (or extend `m3-vs-hig-mapping.md` with a **Web / CSS** column) to formally track 3-platform parity across **Android + iOS + Web**. | Pillars 1–3 |
| **`[P1]`** | `04-tokens/tokens.json` (`spacing`, `layout`) | Add macro stops `space-64` (`64px`), `space-80` (`80px`), `gutter-compact` (`8px`), `gutter-expanded` (`16px` or `24px`), `breakpoint-large` (`1200px`), `breakpoint-xlarge` (`1600px`), and `content-max-prose` (`840px`). Align `af-theme.css` `28px`/`44px` to tokenized steps where practical. | Pillars 1 & 2 |
| **`[P1]`** | `04-tokens/scripts/figma-pre-release-audit.js` | Extend Auto Layout audit loop to check **`counterAxisSpacing`** (wrap gaps) in addition to `padding*` and `itemSpacing`. | Pillar 2 |
| **`[P1]`** | Figma Library | Create **3 canonical Layout Grid Styles** (`Compact 4-col / 16m / 8g`, `Medium 8-col / 24m / 16g`, `Expanded 12-col / 24m / 24g`) with a documented **Soft Grid + Auto Layout first** policy. | Pillar 2 |
| **`[P2]`** | `05-docs-ui/` (`Spacing & Layout`) | Rotate the 3-platform Safe-Area Shell diagram, 8px/4px rhythm visual, 5-tier breakpoint table, and interactive viewport/grid preview into `FoundationDomainPage.tsx`. | Pillars 1–3 |
