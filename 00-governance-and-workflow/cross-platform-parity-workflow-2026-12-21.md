# Cross-Platform Parity & Dual-OS QA Workflow — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Platforms:** Native **Android (Kotlin / Jetpack Compose)** & **iOS (SwiftUI)**  
> **Checklist Coverage:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md) §4.1–§4.3

---

## 1. Selective Adaptation Policy (Approach 3)

Every component and token follows [`01-platform-standards/m3-vs-hig-mapping.md`](../01-platform-standards/m3-vs-hig-mapping.md):
- **Shared Semantic Tokens:** Identical token names (`surface-container-high`, `body-large`, `space-16`) and identical code syntax (`AfTheme.colors.surfaceContainerHigh`) on both OSes.
- **Selective Platform Adaptation:** Allow native OS type sizes (`≤ 2pt` delta per role), native scaling curves (Android 14+ nonlinear / iOS Dynamic Type), and native physics (Compose springs / SwiftUI `.snappy`/`.smooth`).
- **Mandatory Component Classification:** Every component spec declares **`Shared`**, **`Adapted`**, or **`Native`**. Prefer `Native` whenever the OS provides an accessible built-in control (OS Alerts, Date Pickers, Share Sheets, System Navigation).

---

## 2. Automated Token-to-Code Pipeline

Zero manual hex or dimension transcription is permitted by engineers:
1. Edit [`04-tokens/tokens.json`](../04-tokens/tokens.json).
2. Run [`04-tokens/scripts/verify-tokens.ps1`](../04-tokens/scripts/verify-tokens.ps1) to validate JSON, alias integrity, and unrounded WCAG 2.2 resting + composited state contrast.
3. Run [`04-tokens/scripts/build-tokens.ps1`](../04-tokens/scripts/build-tokens.ps1) to regenerate:
   - **Android (`04-tokens/build/android/`):** `AfColors.kt`, `AfTypography.kt`, `AfDimensions.kt`, `AfMotion.kt`, `AfTheme.kt`
   - **iOS (`04-tokens/build/ios/`):** `AfColors.swift`, `AfTypography.swift`, `AfDimensions.swift`, `AfMotion.swift`, `AfTheme.swift`
4. Keep Figma Code Syntax synchronized 1:1 with the generated `camelCase` identifiers.

---

## 3. Joint Component Outline & Definition of Done

### Joint Outline (Before Drawing or Coding)
Android, iOS, and Design sign off on a 1-page outline covering:
- **Classification:** `Shared` / `Adapted` / `Native`
- **Anatomy & Slots:** Required vs. optional (`BOOLEAN` / Instance Swap)
- **States:** `default`, `pressed`, `focused`, `disabled`, `selected`, `error`
- **Accessibility Contract:** Role, label/name rules, state announcements, focus order, `≥ 48` touch target

### Dual-OS Definition of Done (Lyft Parity Rule)
A component is **not done** until:
- [ ] Figma component meets 100% color/text token coverage, `≥ 95%` spacing coverage, and 7-section docs.
- [ ] Android Compose and iOS SwiftUI implementations both consume generated `AfTheme` tokens.
- [ ] Unintended cross-OS visual or behavioral divergence is logged as a bug (or explicitly documented as an intentional OS adaptation in the ADR log).

---

## 4. On-Device Accessibility QA Protocol

Run on physical Android and iOS devices before every component release:
1. **Dynamic Text Scaling:** Verify `0.85×` (floor `≥ 11px`) and **`200%` (Android) / `AX5` (iOS)** — zero clipping, zero overlap, clean vertical reflow.
2. **Screen Readers:** Navigate the full screen with **TalkBack** (Android) and **VoiceOver** (iOS) — verify focus order, merged list rows, headings, state descriptions, and no auto-hide traps.
3. **Switch / Keyboard Focus:** Verify visible `focus-ring` (`≥ 3:1`) on every focusable control.
4. **Reduced Motion & Safe Area:** Enable OS Reduce Motion / `ANIMATOR_DURATION_SCALE = 0`, verify edge-to-edge `WindowInsets`, gesture exclusion on sliders, and iOS Dynamic Island / Home Indicator clearance.
