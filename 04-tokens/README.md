# Antifragile Design System — Token Source (`04-tokens/`)

> **Standard:** **W3C DTCG `2025.10`** · **Namespace:** `antifragile` · **Code Prefix:** `Af`

This directory is the canonical machine-readable token source for **Antifragile Design System**, covering all **9/9 token groups** across **Light** and **Dark** themes and both native platforms (**Android Compose** and **iOS SwiftUI**).

## Files

- [`tokens.json`](tokens.json) — Complete W3C DTCG `2025.10` token definitions:
  1. **Color** (`global.color` primitives → `theme.light.color` & `theme.dark.color` semantic aliases, max depth `2`, plus isolated `brand/*` and `state-layer` opacities)
  2. **Typography** (15 baseline M3 roles with `antifragile.ios` HIG overrides, ≤ 2pt delta)
  3. **Spacing** (`space-0` through `space-48`)
  4. **Corner Radius** (`corner-none` through `corner-full`)
  5. **Layout & Touch Targets** (`target-min` `48px`, `target-outdoor` `56px`, margins, breakpoints)
  6. **Stroke Width** (`stroke-hairline` through `stroke-strong`)
  7. **Shadow / Elevation** (`level-0` through `level-5`)
  8. **Motion Duration** (`duration-fast`, `duration-medium`, `duration-long`, `duration-reduced`)
  9. **Motion Easing & Springs** (cubic-bezier curves + native Compose/SwiftUI spring presets)
- [`tokens.resolver.json`](tokens.resolver.json) — W3C DTCG `2025.10` Resolver manifest resolving `mode (light | dark) × platform (android | ios)`.
- [`scripts/verify-tokens.ps1`](scripts/verify-tokens.ps1) — Automated JSON, alias integrity, and unrounded WCAG 2.2 resting + composited state contrast verifier (`50` Light/Dark pairs).
- [`scripts/build-tokens.ps1`](scripts/build-tokens.ps1) — Automated token-to-code generator outputting Android Jetpack Compose (`build/android/Af*.kt`) and iOS SwiftUI (`build/ios/Af*.swift`).
- [`build/`](build/) — Generated native theme packages (`android/` and `ios/`).
- [`prototypes/`](prototypes/) — Generic interactive HTML prototypes (e.g., `loading-spinner-preview.html`).

## Validation

Every token change must pass:
1. **Valid JSON & DTCG `2025.10` schema** (0 dangling `{global.*}` aliases).
2. **Unrounded WCAG 2.2 Contrast Math:** `≥ 4.5:1` for all normal text pairs and `≥ 3:1` for `outline` and composited interactive states in both Light and Dark modes.
3. **Naming Grammar Compliance:** See [naming-grammar-2026-12-21.md](../00-governance-and-workflow/naming-grammar-2026-12-21.md).
