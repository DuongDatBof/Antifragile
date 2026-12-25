# Safe Area, Viewport & Multi-Screen Design — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [layout-research-synthesis-2026-12-25.md](./layout-research-synthesis-2026-12-25.md)  
> **Target Platforms:** **Android (API 35+ / Compose)** · **iOS (16+ / SwiftUI)** · **Responsive Web & PWA (CSS)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)  
> **Replaces:** `safe-area-research-2026-10-23.md` (all legacy single-app names, node IDs, and fixed device dimensions removed; generalized for any project).

---

## 1. The Generalized Safe-Area Shell Model

Every screen across mobile native, foldable, tablet, and PWA web follows a **two-layer architecture**:

```text
Physical Viewport (100% width × 100% height)
├── Layer 1: Full-Bleed Layer (absolute, pinned to all 4 edges)
│   └── Background color/gradient, video/photo/camera preview, scrim, sheet backdrop
└── Layer 2: Safe-Area Shell (runtime inset-aware container)
    ├── Top Inset Spacer      (Status Bar / Dynamic Island / Notch / Cutout)
    ├── [Start Inset Spacer]  Content Area (keeps its own 16/20/24 margin)  [End Inset Spacer]
    └── Bottom Inset Spacer   (Home Indicator / Gesture Bar / 3-Button Bar / IME Keyboard)
```

### Core Architectural Rules
1. **Never hardcode inset sizes in production code.** All pixel/pt/dp values in this document are **drawing reference values only**. Apps must read system insets at runtime.
2. **Center media to the full viewport, not the safe-area box.** Because Android landscape cutouts and 3-button bars can be asymmetric, centering media inside the shell shifts video/preview off-center.
3. **Scroll content beneath translucent chrome.** Add end-of-list bottom padding equal to `bottomInset + bottomBarHeight + 12..16`.
4. **Consume insets once.** Apply inset padding or spacers at the shell boundary and consume them so nested children never double-pad.
5. **Respect `Hug + minHeight` (`LL-001`) and `48×48` touch targets (`ADR-004`).** Never push interactive controls into gesture zones or behind cutouts.

---

## 2. Platform Safe-Area Mechanics (Android + iOS + Web)

| Platform | Mandatory Behavior | Core Runtime APIs | Drawing Reference Values *(mocks only)* | Critical Edge Case / Gotcha |
| :--- | :--- | :--- | :--- | :--- |
| **Android (API 35+ / 36+)** | **Edge-to-edge mandatory.** Default in Android 15 (SDK 35); opt-out removed in Android 16 (SDK 36). Enable on API 29–34 for one unified layout. | `WindowInsets.systemBars`, `displayCutout`, `safeDrawing`, `ime`, `systemGestures`, `mandatorySystemGestures`; `*IgnoringVisibility` (immersive mode); `Scaffold` `innerPadding`; `consumeWindowInsets`. | Status bar: `24–50dp` (≥ cutout height) · Gesture bar: `24dp` · 3-button bar: `48dp` · Landscape cutout: `≈ 40dp` *(cutout side only)*. | Left/right Back swipe reserves `~30dp`/edge. Protect edge-dragged controls (`Slider`, seekbar, carousel) with `Modifier.systemGestureExclusion()` (**capped at `200dp` vertically per edge**). Android 16 ignores orientation locks on screens **`≥ 600dp`**. |
| **iOS (16+ / 26)** | Safe area automatically excludes hardware obstructions and system bars. | SwiftUI default safe area, `.safeAreaInset(edge:)`, `.ignoresSafeArea()` (backgrounds only), `persistentSystemOverlays(.hidden)`, `defersSystemGestures`, UIKit `safeAreaLayoutGuide` / `layoutMarginsGuide` / `readableContentGuide`. | Portrait top: `47–62pt` (notch / Dynamic Island) · Portrait bottom: `34pt` (Home Indicator; `0` on Home-button devices) · Landscape bottom: `21pt` · Floating tab bar (iOS 26 style): `~21–24pt` from bottom edge. | **iPhone landscape left/right insets are ALWAYS symmetric** (`47pt` notch, `59–62pt` Dynamic Island), regardless of which side holds the hardware cutout. |
| **Web / PWA** | Opt in explicitly via viewport meta tag so backgrounds bleed behind notches/bars. | `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, `env(safe-area-inset-top/right/bottom/left)`. | Fallback with content margin: `padding-inline: max(16px, env(safe-area-inset-left))`. | **`100vh` clips behind mobile browser URL bars.** Use **`100svh`** (small/safe worst-case), **`100dvh`** (dynamic), or **`100lvh`** (large). |

### Web Safe-Area & Dynamic Viewport CSS Pattern
```css
/* Full-screen app shell that adapts smoothly to collapsing mobile URL bars */
.af-app-shell {
  min-height: 100svh;          /* Safe worst-case fallback */
  min-height: 100dvh;          /* Smooth dynamic height on modern browsers */
  padding-top: max(var(--af-space-16), env(safe-area-inset-top));
  padding-bottom: max(var(--af-space-16), env(safe-area-inset-bottom));
  padding-inline: max(var(--af-margin-compact), env(safe-area-inset-left), env(safe-area-inset-right));
}
```

### Android Compose & iOS SwiftUI Safe-Area Snippets
```kotlin
// Android Compose: full-bleed background outside, safeDrawing inside
Box(modifier = Modifier.fillMaxSize().background(AfTheme.colors.surface)) {
    // Layer 1: full-bleed media or background
    Column(
        modifier = Modifier
            .fillMaxSize()
            .windowInsetsPadding(WindowInsets.safeDrawing)
            .padding(horizontal = AfDimensions.marginCompact)
    ) { /* Layer 2: interactive content */ }
}
```

```swift
// iOS SwiftUI: background ignores safe area; floating bar attaches via safeAreaInset
ZStack {
    AfTheme.colors.surface.ignoresSafeArea() // Layer 1: full-bleed

    ScrollView {
        VStack(spacing: AfDimensions.space16) { /* Layer 2: content */ }
            .padding(.horizontal, AfDimensions.marginCompact)
    }
}
.safeAreaInset(edge: .bottom) {
    // Attaches persistent action bar / floating chrome cleanly above Home Indicator
}
```

---

## 3. Generalized Portrait & Landscape Reference Table *(Mocks Only)*

| Position | iOS (Face ID / Dynamic Island) | Android (Gesture Nav) | Android (3-Button Nav) | Web / PWA (`viewport-fit=cover`) |
| :--- | :--- | :--- | :--- | :--- |
| **Portrait — Top** | `47–62pt` | `24–40dp` (≥ cutout) | `24–40dp` (≥ cutout) | `env(safe-area-inset-top)` |
| **Portrait — Bottom (fixed element)** | `34pt` | `24dp` | `48dp` | `env(safe-area-inset-bottom)` |
| **Portrait — Bottom (floating bar)** | `~21–24pt` from edge | `inset + 8–16dp` | `inset + 8–16dp` | `max(16px, env(safe-area-inset-bottom))` |
| **Landscape — Left / Right** | Symmetric: `47/47` (notch) · `59–62/59–62` (Island) · `0/0` (Home btn) | Cutout side `≈ 40dp` / opposite `0` | Cutout side `≈ 40dp` / button bar `48dp` | `env(safe-area-inset-left / right)` |
| **Landscape — Bottom** | `21pt` | `24dp` | `0dp` (bar moves to side) | `env(safe-area-inset-bottom)` |

> **180° Rotation Rule (Android):** When rotated 180°, the cutout side and 3-button bar side swap. Never hardcode "left" vs. "right" cutout assumptions in layouts or design specs.

---

## 4. Reusable Layout Archetypes (Any Product)

| Archetype | Full-Bleed Layer | Safe-Area Shell Behavior | Key Guardrail |
| :--- | :--- | :--- | :--- |
| **A1 — Tab Root** | Background + scrollable feed/list beneath bars | Top spacer → Top bar; bottom bar sits above bottom spacer (floating or docked) | End-of-scroll padding = `bottomInset + barHeight + 12..16`. |
| **A2 — Sub-Screen / Form** | Background | Top bar flush with status bar; optional fixed CTA/action bar above bottom spacer (`+ ime` for keyboard) | Keep horizontal-drag controls `≥ 24–30` from left/right edges (Back swipe). |
| **A3 — Portrait Media Viewer** | Video / photo centered full-screen | Status bar stays visible; player controls / seekbar sit in bottom safe zone | Showing/hiding controls must **not** shift media. Apply Android gesture exclusion on seekbar. |
| **A4 — Landscape Media / Immersive** | Video / canvas centered full-screen (cutout falls into letterbox) | System bars hidden (transient swipe to reveal); use `*IgnoringVisibility` spacers so layout never jumps | Keep top/bottom/side controls `≥ 16` inside the safe-area shell. |
| **A5 — Camera / Live Preview** | Full-bleed aspect-ratio preview centered to viewport | Primary shutter/command bar pinned inside bottom/side safe area | Support 180° rotation symmetry on Android; keep status badge clear of cutouts. |
| **A6 — Onboarding / Splash** | Full-bleed art + scrim/gradient | Logo centered full-screen; pagination dots + primary CTA pinned above bottom safe area | Ensure `≥ 4.5:1` text contrast over scrim/translucent backing. |
| **A7 — Overlays (Sheet / Dialog / Toast)** | Dimmed `scrim` / sheet surface bleeds to edges | Sheet content padding = `bottomInset + 16`; Dialogs centered inside shell (`24` side margin); Toast `16` above bar/spacer | Trap keyboard focus inside modal; avoid clipping when software keyboard (`ime`) opens. |

---

## 5. Multi-Screen Viewport Matrix (Full Device Spectrum)

| Form Factor | Typical Logical Viewport | Primary Constraint | Adaptive Layout Strategy |
| :--- | :--- | :--- | :--- |
| **Small Mobile / WCAG Reflow** | **`320 × 568`** – `360 × 740` | Narrowest safe width; **WCAG `1.4.10` Reflow** | Single column, `16` margins, stacked CTAs, `0` horizontal scroll, `Hug + minHeight`. |
| **Standard & Large Mobile** | `375 × 812` – `430 × 932` | Thumb reachability; notches & gesture bars | Single-pane + Bottom Nav / Tab Bar; primary CTAs in bottom thumb zone. |
| **Mobile Landscape** | `740–932` × **`360–430`** | Extreme vertical scarcity + horizontal cutouts + keyboard | Compact/collapse top bar; side-aligned toolbars inside shell; never lock portrait unless essential (**WCAG `1.3.4`**). |
| **Foldables (Cover vs. Inner)** | Cover `~340–412` · Inner `~670–900` | **Hinge / crease avoidance**; tabletop posture; **Android 16 ignores orientation lock `≥ 600dp`** | Never place primary actions/text directly on the hinge; switch `Single-Pane` → `Dual-Pane` smoothly. |
| **Tablets (Portrait / Landscape)** | `600–1024+` *(Split View can shrink to `320pt`!)* | Continuous multi-window resizing | Drive layouts by **current window/container width**, never device model; adopt `NavigationRail` / `Sidebar`. |
| **Desktop & Laptop** | `1280 × 720` – `1440 × 900` | Mouse/keyboard precision, hover & focus states | `List-Detail` / `Supporting Pane`, persistent sidebar, visible `2px` focus rings. |
| **Ultrawide Monitors** | `1920` – `3440+` | Overlong line lengths degrade reading speed | Center canvas (`max-width: 1440–1600px`); cap prose column at **`840px` (`~65ch`)**; backgrounds stay full-bleed. |

---

## 6. Universal Multi-Screen & Accessibility Principles

1. **Content-first breakpoints:** Introduce layout changes where content genuinely breaks—never to match a single vendor phone width.
2. **Fluid containers + `min/max` constraints + `@container`:** Design components to adapt to their **parent slot width**, enabling reuse inside a `320px` sidebar or a `900px` main canvas.
3. **Orientation independence (`WCAG 2.2 1.3.4`):** Support both portrait and landscape unless a single orientation is strictly essential to core function.
4. **Reflow (`WCAG 2.2 1.4.10`):** Zero 2D scrolling at **`320 CSS px`** width (equivalent to `400%` zoom on a `1280px` desktop).
5. **Target size (`ADR-004` / `WCAG 2.2 2.5.8`):** Maintain **`48×48`** unified touch target across Android, iOS, and touch Web (hard WCAG AA minimum for Web pointer targets is `24×24 CSS px` + spacing).
6. **Stress-test every viewport:** Verify at `200%` (Android), `AX5` (iOS), `400%` zoom (Web), and `+30%` text expansion for localization before sign-off.

---

## 7. Key References
- **Android 15 & 16 Behavior Changes (Edge-to-Edge, `sw600dp` orientation)**: https://developer.android.com/about/versions/15/behavior-changes-15 · https://developer.android.com/about/versions/16/behavior-changes-16
- **Jetpack Compose `WindowInsets` & Gesture Exclusion**: https://developer.android.com/develop/ui/compose/layouts/insets · https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav
- **Apple HIG Layout & Safe Area**: https://developer.apple.com/design/human-interface-guidelines/layout · https://developer.apple.com/documentation/uikit/positioning-content-relative-to-the-safe-area
- **SwiftUI `safeAreaInset` & `persistentSystemOverlays`**: https://developer.apple.com/documentation/swiftui/view/safeareainset(edge:alignment:spacing:content:) · https://developer.apple.com/documentation/swiftui/view/persistentsystemoverlays(_:)
- **MDN `env()` & CSS Viewport Units (`svh`/`lvh`/`dvh`)**: https://developer.mozilla.org/en-US/docs/Web/CSS/env · https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units
- **W3C WCAG 2.2 (`1.4.10 Reflow`, `1.3.4 Orientation`, `2.5.8 Target Size`)**: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html · https://www.w3.org/WAI/WCAG22/Understanding/orientation.html · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
