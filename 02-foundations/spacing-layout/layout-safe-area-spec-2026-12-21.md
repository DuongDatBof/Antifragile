# Spacing, Layout & Safe Area Specification — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Token Source:** [`04-tokens/tokens.json`](../../04-tokens/tokens.json) · **Platform Reference:** [`m3-vs-hig-mapping.md`](../../01-platform-standards/m3-vs-hig-mapping.md)

---

## 1. Spatial Scale (`4/8` Grid)

All spacing tokens live on a `4dp`/`4pt` micro-grid (`space-0`, `2`, `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`):
- **Default Screen Margin:** `margin-compact` (`16dp`/`16pt`) on phones; `margin-expanded` (`24dp` Android / `20pt`–`24pt` iOS) on tablets/foldables.
- **Card & List Padding:** `space-16` horizontal, `space-12`–`space-16` vertical.
- **Section Gaps:** `space-24` between major groups; `space-8`–`space-12` between related items.
- **RTL Readiness:** Always use logical `start` / `end` (`PaddingValues(start = ...)` / `.padding(.leading, ...)`) instead of physical `left` / `right`.

---

## 2. Breakpoints & Window Size Classes

| Tier | Token | Width Threshold | Columns | Default Margin |
| :--- | :--- | :--- | :---: | :---: |
| **Compact** | `breakpoint-compact` | `< 600dp` (phones portrait) | `4` | `16` |
| **Medium** | `breakpoint-medium` | `600–839dp` (foldables, small tablets) | `8` | `24` |
| **Expanded** | `breakpoint-expanded` | `≥ 840dp` (large tablets, desktop) | `12` | `24` |

---

## 3. Touch Targets (ADR-004)

- **Unified Minimum (`target-min`):** **`48×48dp` (Android) / `48×48pt` (iOS)** for all interactive controls. Where visual icons are `20–24px`, expand the invisible hit area to `48×48` with `≥ 8px` separation between adjacent targets.
- **Optional Outdoor Preset (`target-outdoor`):** **`56×56`** for primary actions in gloved, wet, or high-vibration contexts.

---

## 4. Safe Area & System Gesture Insets

- **Android (Edge-to-Edge Mandatory on API 35+):**
  - Apply `Modifier.windowInsetsPadding(WindowInsets.systemBars)` or pass `windowInsets` to M3 `Scaffold`, `TopAppBar`, and `NavigationBar`.
  - Protect horizontal edge-interactive controls (sliders, seekbars, carousels) from system back-swipe conflicts via **`Modifier.systemGestureExclusion()`** (`View.setSystemGestureExclusionRects`).
- **iOS (Safe Area & Dynamic Island):**
  - Respect top Status Bar / Dynamic Island and bottom Home Indicator via SwiftUI default safe-area avoidance and `.safeAreaInset(edge:)`.
  - Never place interactive controls inside the bottom `34pt` Home Indicator zone or behind the Dynamic Island.
