# Cross-Platform Parity & Tri-Platform QA Workflow — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Platforms:** Native **Android (Kotlin / Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (HTML / CSS / React)**  
> **Checklist Coverage:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md) §4.1–§4.3

---

## 1. Selective Adaptation Policy (Approach 3 — Tri-Platform)

Every component and token follows [`01-platform-standards/m3-vs-hig-mapping.md`](../01-platform-standards/m3-vs-hig-mapping.md) and [`01-platform-standards/web-css/web-standards-and-a11y.md`](../01-platform-standards/web-css/web-standards-and-a11y.md):
- **Shared Semantic Tokens:** Identical role names (`surface-container-high`, `body-large`, `space-16`) across Android, iOS, and Web (`AfTheme.*` in Kotlin/Swift, `--af-*` in CSS).
- **Selective Platform Adaptation:** Allow native OS type sizes (`≤ 2pt` delta per role), native scaling curves (Android 14+ nonlinear / iOS Dynamic Type / Web `rem` + zoom), and native physics (Compose springs / SwiftUI `.snappy`/`.smooth` / CSS transitions with `prefers-reduced-motion`).
- **Mandatory Component Classification:** Every component spec declares **`Shared`**, **`Adapted`**, or **`Native`**. Prefer `Native` / semantic HTML whenever the platform provides an accessible built-in control.

---

## 2. Automated Token-to-Code Pipeline

Zero manual hex or dimension transcription is permitted by engineers:
1. Edit [`04-tokens/tokens.json`](../04-tokens/tokens.json).
2. Run [`04-tokens/scripts/verify-tokens.ps1`](../04-tokens/scripts/verify-tokens.ps1) to validate JSON, alias integrity (Android/iOS/Web), `4px` spacing grid, `≥ 11px` floor, `≥ 1.45×` body line-height, and unrounded WCAG 2.2 resting + composited state contrast.
3. Run [`04-tokens/scripts/build-tokens.ps1`](../04-tokens/scripts/build-tokens.ps1) to regenerate:
   - **Android (`04-tokens/build/android/`):** `AfColors.kt`, `AfTypography.kt`, `AfDimensions.kt`, `AfMotion.kt`, `AfTheme.kt`
   - **iOS (`04-tokens/build/ios/`):** `AfColors.swift`, `AfTypography.swift`, `AfDimensions.swift`, `AfMotion.swift`, `AfTheme.swift`
   - **Web (`04-tokens/build/web/`):** `af-tokens.css`, `af-tokens.ts`
4. Keep Figma Code Syntax synchronized 1:1 with the generated identifiers.

---

## 3. Joint Component Outline & Tri-Platform Definition of Done

### Joint Outline (Before Drawing or Coding)
Android, iOS, Web, and Design sign off on a 1-page outline covering:
- **Classification:** `Shared` / `Adapted` / `Native`
- **Anatomy & Slots:** Required vs. optional (`BOOLEAN` / Instance Swap)
- **States:** `default`, `hover` (Web/desktop), `pressed`, `focused`, `disabled`, `selected`, `error`
- **Accessibility Contract:** Role/ARIA, label/name rules, state announcements, focus order, `≥ 48` touch target (`≥ 24` dense Web pointer floor)

### Tri-Platform Definition of Done
A component is **not done** until:
- [ ] Figma component meets 100% color/text token coverage, `≥ 95%` spacing coverage, and 7-section docs.
- [ ] Android Compose, iOS SwiftUI, and Web CSS/React implementations consume generated `AfTheme` / `--af-*` tokens.
- [ ] Unintended cross-platform divergence is logged as a bug (or explicitly documented as an intentional adaptation in the ADR log).

---

## 4. Accessibility QA Protocol (Device + Browser)

Run on physical Android/iOS devices and desktop/mobile browsers before every release:
1. **Dynamic Text Scaling & Reflow:** Verify `0.85×` (floor `≥ 11px`), **`200%` (Android)**, **`AX5` (iOS)**, and Web **`320 CSS px` Reflow (`1.4.10`)** + **`1.4.12` Text Spacing override** — zero clipping, zero horizontal scroll.
2. **Screen Readers:** Navigate with **TalkBack** (Android), **VoiceOver** (iOS/macOS), and **NVDA** (Web) — verify focus order, semantic roles, state announcements, and no auto-hide traps.
3. **Keyboard & Focus Occlusion:** Verify visible `focus-ring` (`≥ 3:1`, `2px` offset) on every control and confirm focused items never hide under sticky headers/footers (`WCAG 2.4.11`).
4. **Reduced Motion & Safe Area:** Enable OS Reduce Motion / `prefers-reduced-motion`, verify Android edge-to-edge `WindowInsets` + gesture exclusion, iOS Dynamic Island / Home Indicator, and Web `viewport-fit=cover` + `100dvh`.
