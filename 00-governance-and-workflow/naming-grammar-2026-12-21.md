# Antifragile Design System — One-Page Token Naming Grammar

> **Namespace:** `antifragile` · **Code Prefix:** `Af` (`AfTheme`)  
> **Standard:** **W3C Design Tokens Community Group (DTCG) `2025.10`**  
> **Checklist Coverage:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md) §2.1–§2.4

---

## 1. Two-Tier Architecture (Color & Typography Cross-Platform)

```text
Tier 1: Global (Primitives)                  Tier 2: Theme (Semantic / Context)      Consumers
┌───────────────────────────────────────┐    ┌──────────────────────────────────┐    ┌─────────────────────────┐
│ global.color.*                        │───▶│ theme.{light|dark}.color.*       │───▶│ Components & Screens    │
│   neutral-98, neutral-6, blue-40/80   │    │   surface, primary, on-primary   │    │ (Bind Tier 2 ONLY;      │
│ global.typography.*                   │───▶│ theme.{android|ios}.typography.* │───▶│  same name on all OSes) │
│   font-size.16/17, font-family.plain-*│    │   body-large, title-medium       │    │                         │
└───────────────────────────────────────┘    └──────────────────────────────────┘    └─────────────────────────┘
  Raw values · Zero UI context                 Pure intent · Mode/OS resolved         Max alias depth = 2
```

- **Why Two Tiers for Both Color and Typography:**
  - **Color (`Light` vs. `Dark`):** `theme.light.color.surface` points to `{global.color.neutral-98}`; `theme.dark.color.surface` points to `{global.color.neutral-6}`. Components only call `surface` (`AfTheme.colors.surface`).
  - **Typography (`Android` vs. `iOS`):** `global.typography.*` stores raw `font-family`, `font-weight`, `font-size`, `line-height`, and `letter-spacing` primitives. `theme.android.typography.body-large` aliases `16px` + `plain-android` (`Roboto`), while `theme.ios.typography.body-large` aliases `17px` + `plain-ios-text` (`SF Pro Text`). Components on both OSes call `body-large` (`AfTypography.bodyLarge`).
- **Max Alias Depth:** `2` (`Theme` → `Global`).
- **Component-Tier Guardrail:** Defer creating a 3rd component-token tier until **≥ 3 components** share the exact same custom value (ADR-002).

---

## 2. Unified Cross-Tool Naming Grammar

| Token Group | Pattern | Figma Variable (`/`) | DTCG JSON / Docs (`kebab-case`) | Compose & SwiftUI (`camelCase`) |
| :--- | :--- | :--- | :--- | :--- |
| **Global Color** | `<family>-<tone>` | `neutral/98`, `blue/40` | `neutral-98`, `blue-40` | *(not exposed to UI)* |
| **Semantic Color** | `<role>[-container][-<emphasis>][-<state>]` | `color/surface-container-high` | `surface-container-high` | `AfTheme.colors.surfaceContainerHigh` |
| **Solid State Color** | `<role>[-container]-<hovered\|pressed>` · `<role>-disabled` · `selected-container` | `color/primary-pressed`, `color/outline-disabled` | `primary-pressed`, `outline-disabled`, `selected-container` | `AfTheme.colors.primaryPressed`, `AfTheme.colors.outlineDisabled` |
| **Content Color** | `on-<surface-or-role>[-<emphasis>]` | `color/on-surface-variant` | `on-surface-variant` | `AfTheme.colors.onSurfaceVariant` |
| **Brand (Isolated)** | `brand-<variant>` · `on-brand` | `brand/default`, `brand/on-brand` | `brand-default`, `on-brand` | `AfTheme.colors.brandDefault`, `AfTheme.colors.onBrand` |
| **Decorative (Non-Semantic)** | `[on-]decorative-<hue>-container` | `decorative/purple-container` | `decorative-purple-container`, `on-decorative-purple-container` | `AfTheme.colors.decorativePurpleContainer` |
| **Typography** | `<role>-<size>[-emphasized]` | `type/body-large` | `body-large` | `AfTheme.typography.bodyLarge` |
| **Spacing** | `space-<dp>` | `space/16` | `space-16` | `AfTheme.spacing.space16` |
| **Corner Radius** | `corner-<size>` | `corner/medium` | `corner-medium` | `AfTheme.shapes.cornerMedium` |
| **Layout / Target** | `target-<role>` · `margin-<size>` · `breakpoint-<size>` | `layout/target-min` | `target-min`, `margin-compact` | `AfTheme.layout.targetMin` |
| **Stroke Width** | `stroke-<weight>` | `stroke/default`, `stroke/focus` | `stroke-default`, `stroke-focus` | `AfTheme.strokes.default` |
| **Elevation / Shadow** | `elevation-level-<0..5>` | `elevation/level-2` | `level-2` | `AfTheme.elevation.level2` |
| **Motion Duration** | `duration-<speed>` | `motion/duration-medium` | `duration-medium` | `AfTheme.motion.durationMedium` |
| **Motion Easing / Spring** | `easing-<curve>` · `spring-<feel>` | `motion/easing-emphasized` | `easing-emphasized`, `spring-fast` | `AfTheme.motion.easingEmphasized` |

### Hard Naming Rules
1. **Pure Semantic Intent:** Never encode mode (`dark-*`, `light-*`) or raw values (`blue-button`, `grey-text`) in Tier 2 names.
2. **Platform-Neutral Roles:** Never use OS-biased names (`navigation-bar` vs. `top-app-bar`).
3. **DTCG `2025.10` Character Safety:** Case-sensitive `kebab-case` only; **no spaces**, **no `{ } .`**, and **no leading `$`** in token names.
4. **Identical Code Syntax:** Android Compose and iOS SwiftUI use the **exact same `camelCase` identifier** for every semantic token.

---

## 3. Complete 9/9 Token Group Inventory

| # | Token Group | DTCG `$type` | Scopes in Figma (Never `ALL_SCOPES`) |
| :---: | :--- | :--- | :--- |
| 1 | **Color** | `color` | `FRAME_FILL`, `SHAPE_FILL`, `TEXT_FILL`, `STROKE_COLOR` (role-specific) |
| 2 | **Typography** | `typography` / `dimension` / `fontWeight` | `FONT_FAMILY`, `FONT_SIZE`, `LINE_HEIGHT`, `LETTER_SPACING`, `FONT_WEIGHT` |
| 3 | **Spacing** | `dimension` | `GAP`, `WIDTH_HEIGHT` (padding/spacing only) |
| 4 | **Corner Radius** | `dimension` | `CORNER_RADIUS` |
| 5 | **Layout & Touch Targets** | `dimension` | `WIDTH_HEIGHT`, `GAP` |
| 6 | **Stroke Width** | `dimension` | `STROKE_FLOAT` |
| 7 | **Shadow / Elevation** | `shadow` | Effect styles bound to tokens (Light); tonal surfaces (Dark) |
| 8 | **Motion Duration** | `duration` | Documented in JSON + Code Syntax |
| 9 | **Motion Easing / Spring** | `cubicBezier` / `$extensions` | Documented in JSON + Code Syntax |

---

## 4. Mode Headroom Strategy (Figma Professional `≤ 10` Modes Cap)

| Figma Collection | Mode Axis | Active Modes | Headroom | Platform Resolution |
| :--- | :--- | :--- | :---: | :--- |
| **`Global`** | None (raw primitives) | `1` (`Value`) | `9/10` | Shared |
| **`Theme`** | Appearance + Brand | `2+` (`Light`, `Dark`, optional brand modes) | `≤ 8/10` | Shared names, OS runtime mapping |
| **`Layout`** | Base metrics | `1` (`Default`) | `9/10` | Code Syntax (`dp` / `pt`) |
| **`Typography`** | Scale only (`0.85×`, `1.0×`, `1.5×`, `2.0×`) | **`4`** | **`6/10` free** | **Android (`sp`) vs. iOS (`pt`) via Code Syntax + DTCG Resolver** (ADR-003) |
