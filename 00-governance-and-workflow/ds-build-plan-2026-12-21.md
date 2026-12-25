# Antifragile Design System — End-to-End Build Plan

> **Identity:** `Antifragile Design System` (`namespace: antifragile`, code prefix `Af`, e.g., `AfTheme`, `AfColors`, `AfTypography`).  
> **Core Mission:** Build a brand-agnostic, multi-project **Antifragile Design System** for native **Android (Kotlin / Jetpack Compose)** and **iOS (SwiftUI)** using **selective, adaptive cross-platform parity** (Approach 3: shared semantic tokens & component architecture, platform-specific values & native adaptations where OS conventions matter) that grows stronger through real-world stumbles, stress-testing, and documented lessons learned.
>
> **Master Checklist:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md)

---

## Target Repository Structure (Post-Phase 0 & Phase 1)

```text
scalable-design-system/
├── README.md                              # Greenfield DS overview & entry point
├── 00-governance-and-workflow/            # Build plan, checklist, ADR log, naming grammar, handoff & flow guidelines
├── 01-platform-standards/                 # Canonical Material 3 + Apple HIG knowledge base & mapping matrix
│   ├── material-3-android/                # M3 Color, Typography, Layout/Motion, Components/A11y
│   ├── hig-ios/                           # HIG Color/Materials, Dynamic Type, Safe Area/Motion, Components/A11y
│   └── m3-vs-hig-mapping.md               # Side-by-side Shared / Adapted / Native parity matrix
├── 02-foundations/                        # Universal foundation specs (Color, Typography, Spacing, Iconography, A11y)
├── 03-components/                         # Cross-platform component specs (7-section standard) & motion specs
└── 04-tokens/                             # W3C DTCG 2025.10 tokens.json, Resolver, Style Dictionary config & outputs
```

---

## Phase 0 — Clean Slate & Full De-branding (New Project Initialization) ✅ Completed

**Objective:** Completely remove all legacy product-specific concepts, historical audits, and archive snapshots so this repository starts cleanly as the universal **Antifragile Design System**.

### Actions (Completed 2026-12-21)
1. **Deleted legacy product-specific & historical files:**
   - Removed legacy extraction manifest, historical archive folder, prior single-app audit/fixlist/scalability reports, product-specific foundation/component audits, and legacy branded token artifacts/prototypes.
2. **Kept & generalized reusable guidelines and research:**
   - Kept reusable workflow guidelines (`flowchart-notation-guideline.md`, `wireflow-guideline.md`, `gui-guideline.md`, `gui-handoff-research-2026-10-14.md`, `gui-spec-writing-convention-2026-11-03.md`), `01-research-cross-platform/`, and pure research docs in `02-foundations/` and `03-components/`—stripped all remaining legacy brand/product references.
   - Rewrote `README.md` as a clean greenfield entry point for **Antifragile Design System** (`namespace: antifragile`, prefix `Af`).
   - Updated `scalable-ds-checklist-2026-12-21.md` to remove legacy baseline callouts and incorporate Antifragility principles.
   - Updated local-only `AGENTS.md` and `.agent/skills/figma-a11y-check/SKILL.md` (outdoor preset made opt-in).
3. **Renamed artifact directory:** Renamed `04-tokens-and-artifacts/` → `04-tokens/` (preserving `prototypes/loading-spinner-preview.html`).

### Exit Criteria
- Zero occurrences of legacy brand or product-specific identifiers across the repository.
- Clean greenfield `README.md` and target directory layout ready for Phase 1.

---

## Phase 1 — Platform Knowledge Base (Material Design 3 + Apple HIG Research Agents) ✅ Completed

**Objective:** Dispatch dedicated parallel research agents to study official **Material Design 3 (Android / Jetpack Compose)** and **Apple Human Interface Guidelines (iOS / SwiftUI)** and persist structured reference documentation in `01-platform-standards/` as the canonical source for all token and component decisions.

### Agent Tracks & Deliverables
1. **`M3 Android Agent` → `01-platform-standards/material-3-android/`**
   - `m3-color-and-elevation.md`: Tonal palettes, Light/Dark surface hierarchy (`surface-container-lowest` → `highest`), state layer opacities (`8%` / `10%` / `16%`), Compose `ColorScheme` + `ExtendedColors`.
   - `m3-typography-and-scaling.md`: Display / Headline / Title / Body / Label scale, `sp`, Android 14+ nonlinear font scaling up to `200%`, Roboto + CJK/Hangul handling.
   - `m3-layout-spacing-motion.md`: 4/8dp grid, `48×48dp` touch targets, `WindowInsets` & `setSystemGestureExclusionRects()`, M3 motion duration & easing tokens.
   - `m3-components-and-a11y.md`: Compose M3 component anatomy, interactive states, TalkBack & `Semantics` API.
2. **`HIG iOS Agent` → `01-platform-standards/hig-ios/`**
   - `hig-color-and-materials.md`: Semantic system colors (`label`, `systemBackground`, `secondarySystemBackground`), Light/Dark & elevated surfaces, Materials/Vibrancy, SwiftUI `Color` & `Environment`.
   - `hig-typography-and-dynamic-type.md`: Large Title → Caption 2, SF Pro, Dynamic Type 12 size categories (`xSmall`–`xxxLarge`, `AX1`–`AX5`).
   - `hig-layout-safe-area-motion.md`: Safe Area, Dynamic Island, `44pt`/`48pt` touch targets, SwiftUI spring animations & Reduce Motion.
   - `hig-components-and-a11y.md`: HIG component anatomy (sheets, alerts, navigation/tab bars), VoiceOver & Accessibility modifiers.
3. **`Cross-Platform Synthesis Agent` → `01-platform-standards/m3-vs-hig-mapping.md`**
   - Side-by-side token and component mapping matrix defining **what is unified (`Shared`)**, **what adapts per OS (`Adapted`)**, and **what remains OS-native (`Native`)**.

### Exit Criteria
- Complete M3 + HIG reference docs and cross-platform mapping matrix saved in `01-platform-standards/`.

---

## Phase 2 — Design Language & Multi-Brand Architecture (Checklist §1) ✅ Completed

**Checklist Coverage:** §1.1 (Brand & Identity) · §1.2 (Multi-Brand Isolation & Standards Lock-In)

### Plan
1. **System Identity & Principles (§1.1):** Draft `00-governance-and-workflow/design-language.md` defining system purpose, target consumers (designers, Android/iOS engineers, product teams), shared design principles (including **Antifragility / Stress-Test by Default**), voice/tone/microcopy rules, and logo/imagery guidelines.
2. **Multi-Brand Isolation (§1.2):** Establish a swappable `brand/*` token layer completely decoupled from functional status tokens (`error`, `success`, `warning`, `info`), with a defined accent budget (~5% screen area) so brand styling never competes with `primary` actions.
3. **Standards & Locale Lock-In (§1.2):** Lock baseline accessibility at **WCAG 2.2 A/AA + KWCAG 2.2**, target locales (`EN` + `KO`, extensible to RTL), and optional context presets (e.g., `outdoor` preset: `7:1` contrast, `56dp` primary action targets).

### Exit Criteria
- `design-language.md` approved; `brand/*` isolation rules and accessibility baseline locked.

---

## Phase 3 — Token Architecture, Naming & W3C DTCG 2025.10 (Checklist §2) ✅ Completed

**Checklist Coverage:** §2.1 (Tier Architecture) · §2.2 (Naming & Unified Grammar) · §2.3 (9/9 Token Groups) · §2.4 (Hygiene, Mode Headroom & DTCG Sync)

### Plan
1. **2-Tier Architecture (§2.1):** Enforce `Global` (primitive) → `Theme` (semantic) with max alias depth ≤ 2, 100% semantic aliasing, and components binding `Theme` only. Defer component-tier tokens until ≥ 3 components share the same custom value (Curtis threshold).
2. **Unified 1-Page Naming Grammar (§2.2):** Publish `00-governance-and-workflow/naming-grammar.md` enforcing pure semantic, platform-neutral names (never encoding mode or raw values) across Figma (`/`), JSON/Docs (`kebab-case`, DTCG `2025.10`-compliant), and Code (`camelCase`).
3. **Complete 9/9 Token Groups (§2.3):** Define schemas and values in `04-tokens/` for:
   - Core: `Color`, `Typography`, `Spacing`, `Corner Radius`, `Layout / Breakpoints / Touch Targets`.
   - New groups: `Stroke Width`, `Shadow / Elevation`, `Motion Duration`, `Motion Easing`.
4. **Mode Headroom & DTCG 2025.10 Sync (§2.4):**
   - Configure `Theme` modes for `Light` / `Dark` + multi-brand without renaming semantic tokens (staying within Figma Pro's 10-mode cap).
   - Decouple Typography `platform` (`Android` / `iOS`) from Figma modes into **Code Syntax** so Figma modes only track scale/brand (`≤ 4/10` modes).
   - Enforce strict variable scopes (no `ALL_SCOPES`), 100% descriptions, 0 orphans/dangling bindings, and generate `04-tokens/tokens.json` + Resolver per W3C DTCG `2025.10`.

### Exit Criteria
- `tokens.json` (9/9 groups, DTCG `2025.10` compliant) and `naming-grammar.md` finalized with 0 hygiene debt.

---

## Phase 4 — Foundations Build & Automated Verification (Checklist §3) ✅ Completed

**Checklist Coverage:** §3.1 (Color & Contrast) · §3.2 (Typography & Dynamic Scaling) · §3.3 (Spacing, Layout & Safe Areas) · §3.4 (Iconography, Elevation & Motion)

### Plan
1. **Color & Contrast (§3.1):**
   - Build full Light + Dark surface hierarchies (`surface-container-lowest` → `highest`), solid disabled tokens (`surface-disabled`, `on-surface-disabled`), M3 state layers (`8%` / `10%` / `16%`), scrim/translucent layers, and non-color-only status pairing rules.
   - Run automated unrounded contrast verification across all pairs and composited states (`≥ 4.5:1` normal text; `≥ 3:1` large text, icons, `outline`, and composited interactive states; optional `7:1` outdoor preset).
2. **Typography & Scaling (§3.2):**
   - Configure `Roboto` (Android) / `SF Pro` (iOS) + CJK/Hangul fallback with `1.5×` body line-height.
   - Verify scaling across `0.85×`, `1.0×`, `1.5×`, `2.0×` (Android) and `AX1–AX5` (iOS) with `≥ 11px` floor at `0.85×` and `Hug` + `minHeight` on all text containers.
3. **Spacing, Layout & Safe Areas (§3.3):**
   - Lock 4/8dp spacing scale, responsive mobile grids/margins, `≥ 48×48dp` touch targets (`≥ 56dp` optional outdoor), iOS Safe Area, and Android `WindowInsets` / `setSystemGestureExclusionRects()`.
4. **Iconography, Elevation & Motion (§3.4):**
   - Standardize optical icon grid, stroke weight, SVG export, and ≥ 3:1 contrast; define Light (shadow + tonal) & Dark (tonal) elevation; define `prefers-reduced-motion` / OS Reduce Motion fallbacks.

### Exit Criteria
- 100% automated contrast matrix pass, scaling matrix verified (`0.85×–2.0×` / `AX1–AX5`), and foundation specs published in `02-foundations/`.

---

## Phase 5 — Cross-Platform Parity: Android Compose + iOS SwiftUI (Checklist §4) ✅ Completed

**Checklist Coverage:** §4.1 (Semantic Parity & Adaptation) · §4.2 (Code Syntax, Runtime & Pipeline) · §4.3 (Process Parity & On-Device QA)

### Plan
1. **Selective Adaptation Policy (§4.1):**
   - Apply **Approach 3 (Shared Semantics, Platform-Specific Values)** grounded in `01-platform-standards/m3-vs-hig-mapping.md` (e.g., `body-large`: `16sp` Android / `17pt` iOS; ≤ 2pt delta per role).
   - Tag every component in the catalog as `Shared`, `Adapted`, or `Native` (native-first whenever OS provides an accessible equivalent).
2. **Code Syntax, Theme Runtime & Codegen Pipeline (§4.2):**
   - Populate 100% Figma Code Syntax (`Theme`, `layout`, `Typography`) for Android Compose and iOS SwiftUI.
   - Define runtime mappings: Compose `MaterialTheme` / `CompositionLocal` (`ExtendedColors`) ↔ SwiftUI `Environment`.
   - Set up Style Dictionary / `figma-export` pipeline in `04-tokens/` transforming W3C DTCG `tokens.json` → `Color.kt`, `Type.kt`, `Color.swift`, `Typography.swift` with zero manual value transcription.
3. **Process Parity & On-Device QA (§4.3):**
   - Enforce joint Android + iOS + Design component outlines before building, parallel dual-OS implementation (divergence = bug), and on-device QA at `200%` / `AX5` + TalkBack & VoiceOver + Switch/Keyboard focus order.

### Exit Criteria
- Working DTCG → Kotlin/Swift codegen pipeline, 100% Code Syntax coverage, and dual-OS parity workflow active.

---

## Phase 6 — Core Components, Variant Hygiene & 7-Section Documentation (Checklist §5) ✅ Completed

**Checklist Coverage:** §5.1 (Core Component Inventory) · §5.2 (States, Coverage & Variant Hygiene) · §5.3 (7-Section Documentation Standard)

### Plan
1. **Build Components in 3 Waves (§5.1):**
   - **Wave 1 — Core Primitives:** Buttons (Filled, Tonal, Outlined, Text), Icon Buttons, FAB, Selection Controls (Checkbox, Radio, Switch, Chips), Text Fields, Top App Bars.
   - **Wave 2 — Overlays & Feedback:** Dialogs, OS Alerts (`Native`), Bottom Sheets, Toasts / Snackbars, Banners, Tooltips, Badges, Progress Indicators & Spinners.
   - **Wave 3 — Navigation & Data Display:** Bottom Navigation / Tab Bars, Tabs / Segmented Controls, Lists, Sliders, Cards, Avatars, Empty / Error / Skeleton patterns.
2. **State, Coverage & Variant Hygiene (§5.2):**
   - Implement all interactive states (`default`, `pressed`, `focused` with `focus-ring`, `disabled`, `selected`, `error`) with non-color-only cues and full accessibility annotations (role, label, state, focus order).
   - Enforce **100% fill/stroke/text token coverage** (0 hardcoded hex), **≥ 95% spacing coverage**, 0 legacy/deprecated variants, and `BOOLEAN` / Instance Swap properties instead of Cartesian `VARIANT` explosions.
3. **7-Section Documentation Standard (§5.3):**
   - Document every component in `03-components/` and Figma using `01 Variants · 02 Anatomy · 03 States/Behavior · 04 Color · 05 Content/Usage · 06 Accessibility · 07 Do & Don't` + explicit `Shared / Adapted / Native` classification.

### Exit Criteria
- All 3 component waves built, documented to the 7-section standard, and passing 100% color/text token coverage + variant hygiene checks.

---

## Phase 7 — Distribution, Tooling & Governance (Checklist §6) ✅ Completed

**Checklist Coverage:** §6.1 (Figma Library Distribution) · §6.2 (Automated Audits & Release Pipeline) · §6.3 (Team Processes, Contribution & Guardrails)

### Plan
1. **Standalone Figma Library Architecture (§6.1):**
   - Separate into clean, lightweight Figma Library files (**Foundations Library** + **Core Components Library**), isolated from product screen files, with 100% of collections and styles published.
2. **Automated Pre-Release Audits (§6.2):**
   - Create a read-only Figma Plugin API audit script (`node.boundVariables`) verifying token coverage, unrounded contrast ratios (including composited states), and 0 orphan/dangling bindings before every publish.
   - Establish `0.y.z` semantic versioning in library filenames/token releases with concise changelogs.
3. **Team Governance & Scope Guardrails (§6.3):**
   - Maintain an ADR log, **Antifragile Lessons Learned / Mistake Log**, contribution & bug report templates, GUI handoff conventions, support channels, and adoption tracking.
   - Enforce Figma Professional plan guardrails (deferring Enterprise-only Variables REST API / Library Analytics and dual-framework Code Connect until justified).

### Exit Criteria
- Published standalone Figma Libraries, automated pre-release audit script operational, and governance templates live.

---

## Checklist-to-Phase Traceability Matrix

| Phase | Checklist Scope | Primary Deliverables | Verification Gate |
|---|---|---|---|
| **Phase 0** ✅ | Clean Slate & De-brand | Greenfield repo structure, generalized guidelines | 0 legacy brand references |
| **Phase 1** ✅ | M3 + HIG Knowledge Base | `01-platform-standards/` (`material-3-android/`, `hig-ios/`, `m3-vs-hig-mapping.md`) | Complete M3 & HIG token/component reference |
| **Phase 2** ✅ | Checklist §1 | `design-language-2026-12-21.md`, `adr-and-mistake-log-2026-12-21.md`, isolated `brand/*` layer, A11y target locked | Brand/semantic separation + WCAG/KWCAG target |
| **Phase 3** ✅ | Checklist §2 | `naming-grammar-2026-12-21.md`, 9/9 token groups, W3C DTCG `2025.10` `tokens.json` + `tokens.resolver.json` | 0 JSON errors, 38/38 Light+Dark WCAG AA pairs pass, ≤ 4/10 Typography modes |
| **Phase 4** ✅ | Checklist §3 | `02-foundations/` specs (Color, Typography, Layout/Safe Area, A11y Matrix) + `04-tokens/scripts/verify-tokens.ps1` | 50/50 resting + composited Light/Dark WCAG pairs pass |
| **Phase 5** ✅ | Checklist §4 | `cross-platform-parity-workflow-2026-12-21.md`, `04-tokens/scripts/build-tokens.ps1` → 5 Kotlin + 5 SwiftUI files | Automated `AfTheme` codegen (`.kt` + `.swift`), dual-OS QA protocol |
| **Phase 6** ✅ | Checklist §5 | `component-doc-template-2026-12-21.md`, `core-components-catalog-2026-12-21.md`, 4 Wave-1 specs in `03-components/specs/` | 7-section standard, `BOOLEAN` variant hygiene, `Shared/Adapted/Native` tags |
| **Phase 7** ✅ | Checklist §6 | `figma-library-distribution-and-governance-2026-12-21.md`, `04-tokens/scripts/figma-pre-release-audit.js` | Standalone Library spec, read-only Plugin API audit script, Pro guardrails |
