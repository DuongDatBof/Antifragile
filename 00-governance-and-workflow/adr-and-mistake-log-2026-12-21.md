# Antifragile Design System — Architecture Decision Records (ADR) & Mistake Log

> **Philosophy:** In the **Antifragile Design System**, every architectural trade-off is recorded as an **ADR** so teams never re-litigate settled decisions, and every real-world stumble or broken assumption is logged in the **Mistake & Lessons Learned Log** and converted into an automated or structural guardrail.

---

## Part 1 — Architecture Decision Records (ADR)

### ADR-001: Selective Cross-Platform Parity (Approach 3)
- **Status:** Accepted · **Date:** 2026-12-21
- **Context:** Maintaining two completely separate design systems (Android vs. iOS) doubles design and governance cost, while transplanting Material 3 pixel-for-pixel onto iOS produces non-native ergonomics and breaks Dynamic Type.
- **Decision:** Adopt **Approach 3 (Shared Semantics, Platform-Specific Values)** grounded in `01-platform-standards/m3-vs-hig-mapping.md`. Share semantic token names and component architecture across both platforms, allow ≤ 2pt typography delta per role (`16sp` Android Body / `17pt` iOS Body), and classify every component explicitly as `Shared`, `Adapted`, or `Native`.
- **Consequences:** Single design vocabulary across teams; requires maintaining the DTCG `2025.10` Resolver and parallel dual-OS QA.

### ADR-002: Two-Tier Token Architecture (`Global → Theme`) & Curtis ≥ 3 Guardrail
- **Status:** Accepted · **Date:** 2026-12-21
- **Context:** Adding a full 3rd component-token tier prematurely multiplies token maintenance overhead without proportional benefit for small-to-medium teams.
- **Decision:** Enforce a strict 2-tier architecture (`Global` primitives → `Theme` semantics, max alias depth `2`, `100%` semantic aliasing; components bind `Theme` only). Defer promoting a component-specific token until **≥ 3 components** share the exact same custom value (Nathan Curtis threshold).
- **Consequences:** Lean, auditable token surface with 0 orphans; components remain cleanly themeable across Light, Dark, and Multi-Brand modes.

### ADR-003: Decouple Platform Axis from Figma Typography Modes
- **Status:** Accepted · **Date:** 2026-12-21
- **Context:** Figma Professional caps collections at `10` modes. Packing `platform (Android/iOS) × scale (0.85×/1×/1.5×/2.0×)` into a single Typography collection consumes `6–8/10` modes and leaves almost no headroom for multi-brand typography.
- **Decision:** Keep Figma Typography modes strictly for **scale/brand** (`≤ 4/10` modes). Express Android (`sp` / Roboto) vs. iOS (`pt` / SF Pro) differences via **Figma Code Syntax** and the **W3C DTCG `2025.10` Resolver** (`platform-android` / `platform-ios` sets).
- **Consequences:** Restores mode headroom on Figma Professional while preserving native platform type scales in code.

### ADR-004: Unified `48×48` Minimum Touch Target Across Both OSes
- **Status:** Accepted · **Date:** 2026-12-21
- **Context:** Material Design 3 requires `48×48dp` minimum touch targets while Apple HIG specifies `44×44pt`. Maintaining two separate minimum hit-area floors creates inconsistent spacing and accessibility regressions.
- **Decision:** Adopt **`48×48dp` / `48×48pt`** (`target-min`) as the unified cross-platform minimum touch target (with `56×56` as an optional `target-outdoor` preset).
- **Consequences:** Exceeds HIG minimums and satisfies M3 / WCAG 2.2 AA `2.5.8` (Target Size) simultaneously.

### ADR-005: Solid Disabled Tokens Over Opacity Hacks
- **Status:** Accepted · **Date:** 2026-12-21
- **Context:** Applying `38%` or `50%` alpha opacity to disabled controls produces unpredictable composited contrast across varying `surface-container-*` backgrounds and breaks design-to-code color audits.
- **Decision:** Define explicit solid tokens (`surface-disabled`, `on-surface-disabled`, `outline-disabled`) in `Theme` for both Light and Dark modes.
- **Consequences:** Predictable visual appearance across all surfaces and deterministic automated contrast verification.

### ADR-006: Solid Interactive State Tokens & Complete Four-Pillar Color Architecture
- **Status:** Accepted · **Date:** 2026-12-22
- **Context:** Auditing 9 mature cross-platform design systems showed that 6 use solid state tokens (Fluent 2, Atlassian ADS, Adobe Spectrum, Shopify Polaris, GitHub Primer, Salesforce SLDS), 1 uses a solid-leaning hybrid (IBM Carbon), and 2 use alpha state layers (Material Design 3, Uber Base). Alpha state layers add Figma overlay friction, require custom `.overlay()` wrappers in SwiftUI, and risk contrast muddying. In addition, the baseline token set lacked `tertiary`, `outline-disabled`, `on-brand`, Light `inverse-error`, and non-semantic decorative/categorical colors.
- **Decision:** Adopt selective **solid interactive state tokens** (`surface-hovered/pressed`, `primary-hovered/pressed`, `primary-container-hovered/pressed`, `secondary-hovered/pressed`, `secondary-container-hovered/pressed`, `tertiary-hovered/pressed`, `error-hovered/pressed`, `selected-container/on-selected-container`), retain `theme.state-layer` strictly as an optional Android Compose native `ripple` reference, and complete the four-pillar palette (`81/81` Light/Dark parity) with `tertiary` (teal) and 6 non-semantic `decorative-<hue>-container` pairs (`purple`, `teal`, `magenta`, `orange`, `indigo`, `lime`).
- **Consequences:** Designers bind one solid variable per state directly in Figma, SwiftUI maps states directly in `ButtonStyle`, and `verify-tokens.ps1` validates 108 resting and state WCAG 2.2 pairs automatically with zero failures.

### ADR-007: Classify Dialog as `Adapted` to Support Custom App Dialogs
- **Status:** Accepted · **Date:** 2026-12-23
- **Context:** Treating Dialog strictly as `Native` blocked teams from authoring custom, app-specific dialog layouts (`AfDialog`) aligned with Antifragile tokens, and contradicted `01-platform-standards/m3-vs-hig-mapping.md` §5 (`Dialog / Confirmation` = `Adapted`).
- **Decision:** Classify **Dialog** as **`Adapted`** (`AlertDialog` / `AfDialog` on Android; `.alert` / `.confirmationDialog` / `AfDialog` on iOS) so apps can build custom dialogs using semantic tokens, focus trapping, and `scrim`. Reserve **`Native`** strictly for OS-owned alerts, system permissions, and share sheets.
- **Consequences:** All governance docs, component specs, and `05-docs-ui/` parity/glossary tables stay aligned with `m3-vs-hig-mapping.md`.

### ADR-008: Expand Selective Parity to Responsive Web (Tri-Platform Architecture)
- **Status:** Accepted · **Date:** 2026-12-25
- **Context:** Teams increasingly ship functional web apps alongside native Android and iOS. Extending **Antifragile Design System** to Web ensures one token source (`tokens.json`) drives Kotlin Compose, SwiftUI, and CSS/TypeScript with zero drift.
- **Decision:** Promote **Responsive Web (HTML / CSS / React)** to a first-class target alongside Android and iOS, backed by `01-platform-standards/web-css/web-standards-and-a11y.md`, `platform-web` typography in `tokens.resolver.json`, and generated `04-tokens/build/web/af-tokens.{css,ts}`. Explicitly document the system's **trade-off**: its ~5% accent budget, strict 4/8px grid, native font default, and WCAG 2.2 AA gates serve **functional multi-platform products** best and limit **art-directed, heavily branded, or bespoke creative-motion experiences**.
- **Consequences:** Full 3-platform codegen and QA checklist; creative/campaign projects can reuse token foundations for core UI while authoring custom storytelling layers separately.

---

## Antifragile Mistake & Lessons Learned Log

*Whenever a component breaks in testing, fails an audit, or causes engineering drift, log it here and add a concrete guardrail to the checklist or automated audit script.*

| ID | Date | Stumble / Failure Observed | Root Cause | New Guardrail / Rule Added | Verification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LL-001** | 2026-12-21 | Text clips or overlaps inside buttons/list rows when users enable `200%` (Android) or `AX5` (iOS) font scaling | Fixed container heights (`height: 48dp`) prevented vertical expansion when text wrapped | Mandate `Hug` + `minHeight` (`defaultMinSize` / `.frame(minHeight:)`) on all text-bearing components; ban fixed heights | On-device QA at `200%` / `AX5` |
| **LL-002** | 2026-12-21 | Interactive pressed/focused states silently failed WCAG 1.4.11 (`< 3:1`) even though resting colors passed | Contrast was checked only on resting pairs, ignoring composited state-layer overlays on elevated surfaces | Require automated contrast script to compute **composited** `pressed` / `focused` / `hover` states against every target surface | Pre-release contrast script |
| **LL-003** | 2026-12-21 | Component variant sets ballooned (`32–36` variants/set) and slowed down Figma files | Binary options (e.g., `Leading icon`, `Trailing icon`) were modeled as `VARIANT` axes, causing Cartesian product explosion | Convert all binary toggles to **`BOOLEAN`** properties and icon slots to **Instance Swap** | Component hygiene review |
| **LL-004** | 2026-12-21 | Design system could not be consumed by a second app despite valid internal tokens | DS lived inside a `>115,000`-node screen file with unpublished variable collections | Separate DS into standalone, lightweight **Figma Library** file(s) and publish `100%` of collections and styles | Library publish gate |

### Entry Template (Copy for New Lessons)
```markdown
| **LL-XXX** | YYYY-MM-DD | <What broke or caused friction> | <Why it happened> | <Rule/check added to prevent recurrence> | <How it is verified> |
```
