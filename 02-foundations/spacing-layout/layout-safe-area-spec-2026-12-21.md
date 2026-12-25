# Spacing, Layout, Grid & Safe Area Specification — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Target Platforms:** **Android (Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (CSS)**  
> **Token Source:** [`04-tokens/tokens.json`](../../04-tokens/tokens.json) · **Platform Reference:** [`m3-vs-hig-mapping.md`](../../01-platform-standards/m3-vs-hig-mapping.md)  
> **Research Basis:** [layout-research-synthesis-2026-12-25.md](./layout-research-synthesis-2026-12-25.md)

---

## 1. Spatial Scale (`4/8` Soft Grid)

All spacing tokens live on a `4px`/`4dp`/`4pt` micro-grid (`space-0`, `2`, `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64`, `80`). `space-2` is reserved strictly for optical nudges, focus-ring offsets, and hairline details.

- **Soft Grid First:** Apply relative spacing via Figma Auto Layout, Compose `Arrangement.spacedBy()`, SwiftUI `VStack`/`HStack(spacing:)`, and CSS `gap`.
- **Internal ≤ External:** Keep gaps inside a group smaller than or equal to gaps separating adjacent groups.
- **Logical Axes for RTL:** Always use `start` / `end` (Compose), `.leading` / `.trailing` (SwiftUI), and `padding-inline` / `margin-inline` (CSS).

---

## 2. Breakpoints, Grids & Reading Measure (5 Tiers)

| Tier | Token | Width Threshold | Columns | Margin | Gutter | Canonical Navigation |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Compact** | `breakpoint-compact` | `< 600` *(test `320`+)* | `4` | `16` | `8` | Single-pane; Bottom Nav / Tab Bar |
| **Medium** | `breakpoint-medium` | `600–839` | `8` | `24` *(iOS `20`)* | `16` | 1–2 pane; Navigation Rail |
| **Expanded** | `breakpoint-expanded` | `840–1199` | `12` | `24` | `16` | Dual-pane (List-Detail / Supporting) |
| **Large** | `breakpoint-large` | `1200–1599` | `12` | `24`–`32` | `24` | Multi-pane + persistent Sidebar |
| **Extra-Large** | `breakpoint-xlarge` | `≥ 1600` | `12` | Centered | `24` | Capped canvas; prose max **`840px`** (`content-max-prose` / `~65ch`) |

---

## 3. Touch Targets & Accessibility Floors

- **Unified Minimum (`target-min`):** **`48×48dp` (Android) / `48×48pt` (iOS) / `48×48px` (Web touch)**. Expand hit areas around `20–24px` visual icons with `≥ 8px` separation between adjacent controls (**ADR-004**).
- **Web Pointer Floor (WCAG 2.2 `2.5.8`):** Hard minimum `24×24 CSS px` or non-overlapping `24px` spacing circle for dense desktop chrome.
- **Optional Outdoor Preset (`target-outdoor`):** **`56×56`** for primary actions in gloved, wet, or high-glare contexts.
- **Reflow & Orientation (WCAG 2.2 `1.4.10` / `1.3.4`):** Zero 2D scrolling at **`320 CSS px`** width; support both portrait and landscape unless a single orientation is strictly essential.
- **Focus Occlusion (WCAG 2.2 `2.4.11`):** On Web, set `scroll-padding-top` / `scroll-padding-bottom` on `html` matching sticky chrome height + `16px` buffer.

---

## 4. Generalized Safe-Area Shell Model (3 Platforms)

```text
Physical Viewport (100% × 100%)
├── Layer 1: Full-Bleed Layer   (Background, media, preview, scrim, sheet backdrop)
└── Layer 2: Safe-Area Shell    (Runtime inset-aware container + 16/20/24 margin)
```

Never hardcode inset sizes in production code. Center media to the full viewport, consume insets once at the shell boundary, and keep backgrounds full-bleed:

| Platform | Mandatory Behavior | Core Runtime APIs | Key Edge Case |
| :--- | :--- | :--- | :--- |
| **Android (API 35+ / 36+)** | Edge-to-edge mandatory | `WindowInsets.safeDrawing`, `systemBars`, `displayCutout`, `ime`, `Scaffold` `innerPadding` | Protect edge drags (`Slider`, seekbar) with `Modifier.systemGestureExclusion()` (**max `200dp`/edge**). API 36 ignores orientation locks `≥ 600dp`. |
| **iOS (16+ / 26)** | Safe area automatic | `.safeAreaInset(edge:)`, `.ignoresSafeArea()` (backgrounds only), `readableContentGuide` | iPhone landscape left/right insets are **symmetric** (`47pt` notch, `59–62pt` Dynamic Island). |
| **Web / PWA** | Opt-in via `viewport-fit=cover` | `env(safe-area-inset-*)`, `100svh` / `100dvh` / `100lvh`, `@container` | Always pair `env()` with margin fallback (`max(16px, env(...))`). Replace raw `100vh` with `100svh`/`100dvh` on mobile shells. |
