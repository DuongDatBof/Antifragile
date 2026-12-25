# Antifragile Design System Checklist

> **Structural Backbone:** Adapted from [ardakaracizmeli/design-system-checklist](https://github.com/ardakaracizmeli/design-system-checklist) ([designsystemchecklist.com](https://designsystemchecklist.com/)), extended with project-specific criteria for **Design Tokens (W3C DTCG 2025.10)**, **Cross-Platform Parity (Android Kotlin/Compose + iOS SwiftUI + Responsive Web)**, **Accessibility (WCAG 2.2 AA + KWCAG 2.2)**, **Variant Hygiene**, **Antifragility (Stress-Testing & Mistake Logs)**, and **Figma Library Governance**.
>
> **Internal Source References:**
> - Platform standards & parity mapping: [m3-vs-hig-mapping.md](../01-platform-standards/m3-vs-hig-mapping.md)
> - Cross-platform parity & native research: [cross-platform-ds-research-2026-10-02.md](../01-research-cross-platform/cross-platform-ds-research-2026-10-02.md), [cross-platform-ds-native-research-2026-10-05.md](../01-research-cross-platform/cross-platform-ds-native-research-2026-10-05.md)
> - Token naming: [color-token-naming-research-2026-10-14.md](../02-foundations/color/color-token-naming-research-2026-10-14.md)

---

## How to Use This Checklist

- **Priority Tags:**
  - **`[P0]`** — Release blocker / distribution & accessibility critical.
  - **`[P1]`** — Required for cross-platform parity, scalability, and variant hygiene.
  - **`[P2]`** — Governance, automation, and long-term maintenance.
- **Readiness Gate:** A Design System is **multi-project ready** only when all `[P0]` items are checked, `[P1]` items are resolved or explicitly waived in the decision log, and automated token/contrast checks pass with zero regressions.

---

## 1. Design Language & Brand

*Defines how the system expresses identity, sets quality bars, and isolates brand styling from reusable functional semantics.*

### 1.1 Brand & Identity
- [x] **`[P1]` Purpose & Vision:** Document what the design system is for, who it serves (designers, Android/iOS engineers, product teams), and what problems it solves.
- [x] **`[P1]` Design Principles & Stress-Test by Default:** Agree on a concise set of shared principles—including the **Antifragility** principle (deliberately stress-test scaling, contrast, and cross-OS parity so failures strengthen the system rather than breaking it).
- [x] **`[P1]` Voice, Tone & Microcopy Guidelines:** Document writing rules for UI copy (buttons, errors, empty states, confirmation dialogs, and localized date/time formats).
- [x] **`[P2]` Logo & Brand Marks:** Define clearspace, minimum sizes, placement rules, and misuse examples.
- [x] **`[P2]` Imagery & Illustration Direction:** Standardize photography, media thumbnails, empty-state illustrations, and aspect ratios.

### 1.2 Multi-Brand Isolation & Standards Lock-In
- [x] **`[P0]` Brand Token Isolation:** Separate `brand/*` tokens (e.g., `brand-default`, `brand-deep`) into a swappable theme layer; never couple functional status tokens (`error`, `recording`, `success`, `warning`) to brand colors.
- [x] **`[P1]` Brand Accent Budget:** Define guardrails for decorative brand color usage (e.g., logo, gradient, or single glow accent capped at ~5% of screen area) so brand accents do not compete with `primary` actions.
- [x] **`[P0]` Formal Accessibility Target Locked:** Commit to a baseline standard upfront (**WCAG 2.2 A/AA + KWCAG 2.2**), plus target locales (`EN` + `KO`, RTL if applicable) and optional context presets (e.g., `outdoor / riding` preset: `7:1` contrast, `56dp` primary action targets).

---

## 2. Design Tokens Architecture & Naming (W3C DTCG 2025.10)

*The single source of truth connecting Figma variables to Android Compose and iOS SwiftUI.*

### 2.1 Tier Architecture
- [x] **`[P0]` Two-Tier Token Foundation:** Maintain strict `Global` (primitive) → `Theme` (semantic) separation with **max alias depth ≤ 2** and **100% semantic aliasing** (`Theme` variables always reference `Global`, never raw hex values).
- [x] **`[P0]` Component Binding Discipline:** Components and screens bind **only `Theme` (semantic) tokens**—never `Global` primitives or hardcoded values.
- [x] **`[P2]` Component-Tier Guardrail:** Defer adding a 3rd component-token tier until **≥ 3 components** share the same custom value (Nathan Curtis promotion threshold) to avoid unnecessary maintenance overhead.

### 2.2 Naming & Unified Grammar
- [x] **`[P0]` Pure Semantic Naming:** Name semantic tokens by purpose/role (`primary`, `surface-container-high`, `on-surface-variant`), **never** by raw value (`blue-500`) or mode (`dark-surface`, `light-bg`).
- [x] **`[P1]` Single Unified Naming Grammar:** Enforce one consistent grammar across tools:
  - **Figma:** `/` grouping with `kebab-case` segments (e.g., `space/16`, `brand/default` → migrate to consistent hyphenation `brand-default`).
  - **JSON / Docs:** `kebab-case` (`space-16`, `surface-container-high`), no spaces, no leading `$`, no `{ } .` characters (W3C DTCG 2025.10 compliant).
  - **Code (Android / iOS):** Unified `camelCase` (`surfaceContainerHigh`, `onSurfaceVariant`) populated in Figma Code Syntax.
- [x] **`[P1]` Platform-Neutral Role Names:** Avoid OS-biased naming (use neutral roles rather than iOS-only or Android-only terms like `navigation-bar` vs. `top-app-bar`).

### 2.3 Complete Token Group Coverage (9/9 Groups)
- [x] **`[P0]` Color** (surface hierarchy, content `on-*`, primary, status, outline, scrim/translucent, disabled, state layers, brand).
- [x] **`[P0]` Typography** (font family, size, weight, line height, letter spacing across Display, Headline, Title, Body, Label + `-emphasized`).
- [x] **`[P0]` Spacing** (consistent 4/8dp scale, e.g., `space-0` to `space-48`).
- [x] **`[P0]` Corner Radius** (Material 3 scale: `corner-none` through `corner-full`).
- [x] **`[P1]` Layout / Breakpoints / Touch Targets** (`target-min` `48dp`, `target-outdoor` `56dp`, screen margins, breakpoints).
- [x] **`[P1]` Stroke Width** (control borders, dividers, focus rings—eliminate hardcoded stroke widths).
- [x] **`[P1]` Shadow / Elevation** (variable-bound effect styles or explicit dark-mode tonal elevation strategy; remove unbound legacy `elevation/*` effects).
- [x] **`[P1]` Motion Duration** (standardized fast/medium/slow duration tokens).
- [x] **`[P1]` Motion Easing** (standard, emphasized, decelerate/accelerate curves and spring configs).

### 2.4 Hygiene, Mode Headroom & DTCG Sync
- [ ] **`[P0]` Zero Technical Debt:** `0` orphan variables, `0` dangling/deleted variable bindings, and `0` unintended remote library variables/styles.
- [x] **`[P1]` Explicit Variable Scopes & Descriptions:** Every variable has strict scopes (never `ALL_SCOPES` on semantic/color tokens) and clear usage descriptions ("use for / don't use for").
- [x] **`[P1]` Multi-Mode & Multi-Brand Headroom:** `Theme` supports `Light` / `Dark` (and brand themes) without renaming semantic tokens, staying comfortably within Figma plan mode limits (≤ 10 modes/collection on Professional).
- [x] **`[P1]` Decoupled Typography Modes:** Do **not** pack `platform × scale` onto Figma Typography modes (which consumes `6/10` modes); move platform differences (`Android` / `iOS`) to **Code Syntax** so Figma modes only represent scale/brand (`4/10` modes).
- [x] **`[P0]` DTCG `2025.10` & Figma Sync:** `tokens.json` uses W3C DTCG `2025.10` structure (Format, Color, Resolver) and matches Figma 1:1 (e.g., `warning` instead of legacy `favorite`, current Typography variable count, generic/target `namespace` in `design-system.json`).

---

## 3. Foundations

*Visual and accessibility building blocks verified by automated scripts and cross-device testing.*

### 3.1 Color & Contrast
- [x] **`[P0]` Automated Contrast Matrix (Unrounded):** Verify all text/background and non-text pairs via script:
  - Normal text: **≥ 4.5:1** (≥ 7:1 if outdoor preset enabled).
  - Large text, icons, control borders (`outline`), and **composited interactive states** (`pressed`, `focused`, `hover`): **≥ 3:1** (WCAG 1.4.11).
- [x] **`[P0]` Surface Hierarchy Consistency:** Follow M3 elevation order (`surface-container-lowest` → `surface` → `surface-container-low` → `surface-container` → `surface-container-high` → `surface-container-highest`) in both Light and Dark modes.
- [x] **`[P0]` Solid Disabled Tokens:** Use solid `surface-disabled` + `on-surface-disabled` tokens instead of opacity hacks that break contrast predictability.
- [x] **`[P1]` M3 State Layer Opacities:** Standardize `hover` (8%), `focus` (10%), `pressed` (10%), and `dragged` (16%) using `on-*` color overlays or pre-composited solid tokens.
- [x] **`[P0]` Non-Color-Only Status & Pairing Rules:** Pair `error`, `warning`, `success`, and `recording` with icons or text labels; place text/icons over video/imagery only on `surface-translucent` or `scrim` (≥ 4.5:1).
- [x] **`[P1]` Destructive Action Safety:** Ensure destructive buttons (e.g., `inverse-surface` + `inverse-error`) meet ≥ 4.5:1, avoid conflicting with brand/recording reds, and are visually distinct from adjacent `primary` actions.

### 3.2 Typography & Dynamic Scaling
- [x] **`[P0]` System Fonts & CJK/Hangul Support:** Use native system fonts (`Roboto` Android, `SF Pro` iOS) with verified CJK/Hangul fallback and **1.5× body line-height** so stacked diacritics and Hangul do not clip.
- [x] **`[P0]` Dynamic Scaling Matrix:** Test all styles across `0.85×`, `1.0×`, `1.5×`, `2.0×` (Android nonlinear) and `AX1–AX5` (iOS Dynamic Type); enforce a **minimum floor ≥ 11px** at `0.85×`.
- [x] **`[P0]` Flexible Text Containers:** Configure all text-bearing components with `Hug` height + `minHeight` (never fixed height) so text wraps cleanly at `1.5×–2.0×` without truncation or overlap.

### 3.3 Spacing, Layout & Safe Areas
- [x] **`[P1]` Consistent Spatial Scale & Grid:** Standardize margins, gutters, breakpoints, and card/screen padding (e.g., `space-16`) across mobile viewports.
- [x] **`[P0]` Touch Targets:** Enforce **≥ 48×48dp** hit areas for all interactive controls (expand hit-area frames where visual icons are smaller; **≥ 56dp** for primary outdoor/camera actions).
- [x] **`[P0]` Safe Area & System Gesture Insets:** Account for iOS Safe Area (`top` / `bottom` home indicator / Dynamic Island) and Android `WindowInsets` + `setSystemGestureExclusionRects()` on edge-interactive controls (seekbars, drawers, carousels).

### 3.4 Iconography, Elevation & Motion
- [x] **`[P1]` Iconography System:** Consistent optical grid, stroke weight, SVG/vector export rules, semantic naming, lean variant sets (~2 variants/set), and ≥ 3:1 contrast ratio.
- [x] **`[P1]` Elevation Strategy:** Clear Light (shadow + tonal) and Dark (tonal surface steps) elevation rules with variable-bound effect styles.
- [x] **`[P1]` Reduced Motion Support:** Define `prefers-reduced-motion` / OS Reduce Motion alternatives (instant fade or static state) for all non-essential animations.

---

## 4. Cross-Platform Parity (Android Compose + iOS SwiftUI)

*Ensures one shared design language ships natively on both mobile platforms without drift.*

### 4.1 Semantic Parity & Platform Adaptation (Approach 3)
- [x] **`[P0]` Shared Semantics, Platform-Specific Values:** Share identical semantic token names across Android and iOS while allowing platform-native values (e.g., Body `16sp` on Android vs. `17pt` on iOS; ≤ 2pt delta per semantic role).
- [x] **`[P0]` Component Classification (`Shared` / `Adapted` / `Native`):** Tag every component in its specification:
  - **Shared:** Custom product components with identical anatomy across OSes (e.g., media player controls, live view overlays).
  - **Adapted:** Shared anatomy with OS-specific metrics/typography (e.g., buttons, lists, text fields).
  - **Native:** OS-provided components used directly for built-in accessibility (OS alerts, pickers, share sheets, system navigation).

### 4.2 Code Syntax, Theme Runtime & Pipeline
- [ ] **`[P0]` 100% Figma Code Syntax Coverage:** Populate Android (Compose) and iOS (SwiftUI) Code Syntax on **all** `Theme`, `layout`, and `Typography` variables/styles.
- [x] **`[P1]` Theme Runtime Architecture:** Map semantic tokens cleanly to Android `MaterialTheme` / `CompositionLocal` (`ExtendedColors` for custom roles like `warning`/`recording`) and SwiftUI `Environment`.
- [x] **`[P1]` Automated Token-to-Code Pipeline:** Export W3C DTCG `2025.10` JSON → Style Dictionary / `figma-export` to generate `Color.kt`, `Type.kt`, `Color.swift`, and `Typography.swift`—zero manual hex or font-size transcription by engineers.

### 4.3 Process Parity & On-Device Verification
- [x] **`[P1]` Joint Component Outlines:** Android, iOS, and Design co-author a component outline (anatomy, props, states, accessibility) before building in Figma or code.
- [x] **`[P1]` Definition of Done Across Both OSes:** Track Android and iOS implementation in parallel; a component is not complete until shipped on both platforms, and unintended cross-OS divergence is logged as a bug.
- [ ] **`[P0]` On-Device Accessibility QA:** Verify shipped components on physical Android & iOS devices at **200% / `AX5` text scale**, **TalkBack & VoiceOver** navigation, and **Switch Access / Keyboard** focus order.

---

## 5. Core Components, Variant Hygiene & Documentation

*Standardizes UI building blocks, prevents Figma variant bloat, and enforces consistent documentation.*

### 5.1 Core Component Inventory
Ensure every required category is designed, tokenized, and mapped to code:
- [x] **Actions:** Buttons (Filled, Tonal, Outlined, Text), Icon Buttons, FAB, Segmented Buttons.
- [x] **Inputs & Selection:** Text Fields, Search Bars, Checkboxes, Radio Buttons, Switches/Toggles, Chips, Sliders, Dropdown Menus.
- [x] **Navigation:** Top App Bars, Bottom Navigation / Tab Bars, Tabs / Segmented Controls, Drawers, Steppers.
- [x] **Feedback & Overlays:** Dialogs, OS Alerts, Bottom Sheets, Toasts / Snackbars, Banners, Tooltips, Badges, Progress Indicators & Loading Spinners.
- [x] **Data Display & Patterns:** Lists, Cards, Avatars, Media Thumbnails & Seekbars, Empty States, Error & Fallback States, Skeleton / Loading Patterns.

### 5.2 States, Coverage & Variant Hygiene
- [x] **`[P0]` Complete Interactive States:** Every interactive component implements `default`, `pressed`, `focused` (visible `focus-ring`), `disabled`, and `selected` / `error` (where applicable), using non-color-only cues.
- [x] **`[P0]` Accessibility Annotations:** Component specs include accessible role, label/name rules, state announcements, focus order, and auto-hide pauses when screen readers or focus are active.
- [ ] **`[P0]` 100% Color & Text Coverage:** `100%` fill and stroke token coverage (`0` hardcoded hex), `100%` text style coverage, and `≥ 95%` spacing token coverage in component subtrees.
- [x] **`[P1]` Curb Variant Combinatorics:** Replace `VARIANT` axes with **`BOOLEAN`** properties for binary toggles (e.g., `Leading icon`, `Trailing icon`, `Supporting text`) and use **Instance Swap** for icons—avoiding full Cartesian product explosions.
- [ ] **`[P1]` Clean Hierarchy & Zero Legacy Variants:** Remove deprecated variants (`Legacy Tonal`, `Inverse` in dark-only systems), fix typos/trailing spaces in component names, and eliminate default Figma layer names (`Frame 7`, `Rectangle 1`).

### 5.3 Component Documentation Standard (7 Sections)
- [x] **`[P1]` 7-Section Standard:** Every component doc frame/page follows the unified structure:
  `01 Variants · 02 Anatomy · 03 States/Behavior · 04 Color · 05 Content/Usage · 06 Accessibility · 07 Do & Don't`
- [x] **`[P1]` Consistent Visual Format:** Standardized doc frame layout, typography, token-bound tables (no hardcoded hex), explicit WCAG/KWCAG notes, and real UI examples.

---

## 6. Distribution, Tooling & Governance (Maintenance)

*Treats the Design System as a living product with reliable distribution, automated checks, and clear ownership.*

### 6.1 Figma Library Distribution
- [ ] **`[P0]` Standalone Figma Library File:** Separate Foundations + Components out of product screen files into dedicated, lightweight Figma Library file(s).
- [ ] **`[P0]` 100% Published Collections & Styles:** Publish all variable collections, text styles, effect styles, and components so external product files can consume them cleanly.

### 6.2 Automated Audits & Release Pipeline
- [x] **`[P1]` Pre-Release Plugin API Audit:** Run a read-only Figma Plugin API script (`node.boundVariables`) before every publish to verify token coverage, contrast ratios (including composited states), and zero orphan/dangling bindings.
- [x] **`[P2]` Semantic Versioning & Changelog:** Maintain `0.y.z` (or `x.y.z`) versioning in library filenames/token streams, with concise release notes (added, changed, deprecated, breaking) for every publish.

### 6.3 Team Processes, Contribution & Guardrails
- [x] **`[P2]` One-Page Naming Grammar, ADR & Mistake Log:** Maintain a quick-reference naming sheet, an Architecture Decision Record (ADR) log, and an **Antifragile Lessons Learned / Mistake Log** capturing every stumbled edge case and the rule added to prevent recurrence.
- [x] **`[P2]` Contribution & Support Workflow:** Define templates for new component proposals, bug reports, GUI handoff conventions, support rotation/channels, and adoption tracking.
- [x] **`[P2]` Plan-Tier Scope Guardrails (Figma Professional):** Defer features that require Enterprise plans or dual-framework overhead until justified—e.g., avoid pipelines depending on Variables REST API / Library Analytics, and avoid maintaining dual Kotlin + SwiftUI Code Connect bindings simultaneously when only one active framework is supported per setup.
