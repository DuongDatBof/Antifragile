# Accessibility Verification Matrix — Antifragile Design System

> **Baseline Standard:** **WCAG 2.2 A/AA + KWCAG 2.2** (ref. EN 301 549)  
> **Automated Check Script:** [`04-tokens/scripts/verify-tokens.ps1`](../../04-tokens/scripts/verify-tokens.ps1)

---

## 1. Automated Token & Contrast Gates (Pre-Release Mandatory)

| Check Category | Threshold | Scope | Verification Method |
| :--- | :--- | :--- | :--- |
| **Normal Text Contrast** | **≥ 4.5:1** (unrounded) | All `on-surface*`, `primary`, `error`, `warning`, `success`, `info`, `on-*`, `inverse-*` over resting surfaces | `verify-tokens.ps1` |
| **Large Text & Non-Text Contrast** | **≥ 3.0:1** (unrounded) | `outline`, icons, focus rings (`focus-ring`), control borders | `verify-tokens.ps1` |
| **Composited Interactive States (LL-002)** | **≥ 4.5:1** text / **≥ 3.0:1** border | Resting colors composited with `hover (8%)`, `focus (10%)`, `pressed (10%)` state layers | `verify-tokens.ps1` |
| **Optional Outdoor Preset** | **≥ 7.0:1** key text · **`56dp`** target | Enabled explicitly for outdoor/high-glare apps | Opt-in audit preset |
| **Zero Broken Aliases** | `0` unresolved `{global.*}` | All `theme.light` & `theme.dark` tokens | `verify-tokens.ps1` |

---

## 2. Dynamic Scaling & Layout Stress-Tests

| Stress Test | Android (Compose) | iOS (SwiftUI) | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **Minimum Scale (`0.85×`)** | `fontScale = 0.85f` | `.xSmall` | No readable text `< 11px` |
| **Maximum Scale (`200%` / `AX5`)** | `fontScale = 2.0f` (Android 14+ nonlinear) | `.accessibility5` (`AX5`) | Zero text clipping, zero overlapping labels, horizontal rows reflow cleanly |
| **Touch Target Size** | `≥ 48×48dp` (`minimumInteractiveComponentSize`) | `≥ 48×48pt` (`.contentShape(Rectangle())`) | Zero undersized interactive hit targets |
| **Reduced Motion** | `ANIMATOR_DURATION_SCALE == 0f` | `@Environment(\.accessibilityReduceMotion)` | Instant or short opacity fallback; no parallax/looping motion |

---

## 3. Touch Targets & Motor Gesture Alternatives (`WCAG 2.5.1`, `2.5.7`, `2.5.8`)

| Check | Requirement | Pass Criteria |
| :--- | :--- | :--- |
| **Target Size (`2.5.8`)** | `≥ 48×48dp` (Android) / `≥ 48×48pt` (iOS) | Zero undersized interactive hit areas; `≥ 56` optional outdoor preset |
| **Pointer Gestures (`2.5.1`)** | Multi-touch / path-based actions | Provide a single-tap button alternative for pinch, zoom, or swipe |
| **Dragging Movements (`2.5.7`)** | Sliders, reorder lists, drawers | Provide a single-pointer control (step buttons or move actions) |

---

## 4. Assistive Technology & OS Preferences Gate

- **Screen Readers (TalkBack & VoiceOver):** Provide clear accessible names without repeating role words (`"button"`), announce dynamic states (`Checked`, `Expanded`, `Selected`, `Disabled`), group related row content into one stop, and hide decorative icons/imagery.
- **OS Preferences:** Honor `Reduce Motion` (instant fade fallback), `Reduce Transparency` (solid backing fallback), and `High Contrast / Bold Text` settings. Avoid flashing content above `3` times per second (`WCAG 2.3.1`).
- **Auto-Hide Controls:** Media overlays or toasts must pause auto-dismiss timers while TalkBack or VoiceOver focus is active.
- **Non-Color-Only Cues:** Every status, error, and selected state must remain distinguishable in grayscale/color-blind simulation.

---

## 5. Figma Accessibility Annotation Handoff

Attach four lightweight annotation stamps on Figma screens and components before engineering handoff:

| Annotation Stamp | Designer Marks | Android / iOS Output |
| :--- | :--- | :--- |
| **Reading Order (`1 → 2 → 3`)** | Traversal sequence badges for complex layouts | Logical focus & swipe order |
| **Role & Accessible Name** | Control role + concise label (plus custom hints on icon-only controls) | Accessible label & native role/trait |
| **Heading Level** | Screen & section titles (`H1`, `H2`, `H3`) | Heading semantic trait |
| **Interactive & Error States** | Explicit `Focused`, `Error`, `Selected`, and `Disabled` frames | Verified `≥ 3:1` focus ring & error cues |
