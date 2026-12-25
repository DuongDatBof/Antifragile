# Cross-Platform Color Research — WCAG, Tokens, and Color Selection Methods (2026-10-07)

> **Updated 2026-10-23:** token `favorite` was renamed to `warning` (the app has no favorite feature); token names in this document have been updated.

> **Superseded (dark-only, 2026-10-14).** The app is now dark-only: no light theme, no `dark/*` group, no `overlay-*`, no Inverse variants, new palette (ice blue + brand red). Color values, token names and contrast numbers in this doc are outdated. Current source: Figma › 04 Foundation › Color roles / Color palette, `claude/dark-only-refactor-checklist-2026-10-14.md`, `claude/color-token-naming-research-2026-10-14.md`. Non-color parts remain valid.

> Full document (Claude Doc): https://claude.ai/code/artifact/7a535572-cb4c-443e-851b-cd19e73fbd42
> Follows `cross-platform-ds-research-2026-10-02.md`, `cross-platform-ds-native-research-2026-10-05.md`, and color fix pass `a11y-color-proposal-2026-10-02.md` / `color-roles-usage-2026-10-02.md`.

## Key Findings
- Standards: WCAG 2.2 AA (2.x formula, 0.04045 threshold, no rounding). EN 301 549 V4.1.1 (2026-09-02) references WCAG 2.2 A/AA. WCAG 3: contrast algorithm is "yet to be determined", APCA was removed in 2023 → use only as a secondary check.
- WCAG "Large text" = 24 CSS px / 18.66 px bold; Apple specifies "18 points" (iOS pt) → app uses safe thresholds ≥ 24 pt/sp regular, ≥ 19 pt/sp bold.
- App Store Accessibility Nutrition Labels: Sufficient Contrast (4.5 / 3, accepted if met by default OR with Increase Contrast enabled; must test dark mode + translucency), Differentiate Without Color Alone (test Grayscale), Dark Interface.
- Contrast depends solely on perceived luminance. Numbers in `Global` primitive names are HSL lightness → cannot predict contrast (`active` HSL 31 / tone 54.6; `warning` 39 / 55.1).
- Script scan of L* tone 0–100: ΔTone ≥ 40 → ≥ 3.17:1; Δ50 → only 4.48 (50/100 pair) → requires ≥ 51 for 4.5:1; ≥ 63 for 7:1; 70 → 9.15.
- Methodology: tonal scale for designing · fixed pairs (on-X) for usage · script for verification. References: USWDS magic numbers, Leonardo (contrast targets), Radix 12-step scales.
- Tokens: keep `Global` → `Theme` (confirmed 09/28 not to re-tier). Naming grammar `[context/] [on-] role [-variant] [-property]`; pressed uses overlay; camelCase in Kotlin/Swift; populate Code syntax.
- Platforms: Android `AppColors` + CompositionLocal, fed into `MaterialTheme.colorScheme`, disable dynamic color, `UiModeManager.getContrast()` is API 34+ only (user setting added in Android 15); iOS asset catalog Any/Dark/High Contrast, `colorSchemeContrast`, always-dark screens use `.environment(\.colorScheme, .dark)`.
- Pipeline: Figma variables → DTCG 2025.10 JSON → Style Dictionary → Kotlin + Swift.

## Pending User Decisions
1. G1: record L* tone in primitive descriptions, or switch numbers in `Global` names to tone?
2. G2: keep the `dark/` prefix (13 tokens) or convert to a Dark mode of the same semantic names, forcing mode for Player / Live View?
3. G3: 7:1 tier → High contrast mode (enabled via Increase Contrast / Color contrast), apply by default, or drop? Proposed values: `primary-text` #004896 (7.11), `error` #990000 (7.15), `Shade/68` (7.81).
4. Will engineering adopt the DTCG + Style Dictionary pipeline?
5. Will the app declare Accessibility Nutrition Labels?
