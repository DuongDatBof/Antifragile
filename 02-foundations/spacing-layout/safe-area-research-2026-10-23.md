# Mobile Safe Area (Android + iOS) — Research & Layout-Type Recommendations (v2 · 2026-10-23 14:05)

> Scope: Native Kotlin/Compose (Android 11+, target SDK 35+) and SwiftUI (iOS 16+), dark-only, 402 × 874 design frame.
> Focus: Player, Live View, content-heavy screens, video / photo screens.
> Written as general rules rather than per-device-model specs. Measurements are **drawing reference values only**; production code must read system insets at runtime and never hardcode them.
> **v2 (user 14:02):** standardized on the **safe-area shell** model: screen = full-bleed layer + shell with edge spacers and centered content. This model replaces the `max(inset, 16)` formulas from v1.
> Existing components (page `05. ⚡ Components`):
> - `Status bar` (`40002772:42262`): iOS 62 · Android 40.
> - `Navigation bars` (`40002772:42197`): Gesture 24 · 3-button 48 · iPhone 16.
>
> Draft component `Safe area inset (draft)` is on page `19. Draft`.

## 0. Finalized Rules (user 14:25) — Overrides All Sections Below on Conflict
**Portrait** (GUI draws status bar and system navigation bar using `Status bar` / `Navigation bars` components):
1. **Bottom bars** — tab bar, Multi-select toolbar, Player toolbar, Live View command bar — always sit **8 above the system bar (home indicator / gesture bar / 3-button bar)** across all devices.
   - Measured from screen edge: iOS 16 + 8 = 24 · Android gesture 24 + 8 = 32 · Android 3-button 48 + 8 = 56.
2. **Trailing button at end of list / bottom sheet** always sits **16 above the system bar**.
   - Measured from screen edge: iOS 32 · gesture 40 · 3-button 64.
3. **Top bar is always flush with the status bar.** Status bar height follows each device design (component: iOS 62 · Android 40).
4. **Content always maintains 16 side margins from both screen edges.**

**Landscape** (shared across Player and Live View). GUI **does not draw** home indicator, nav bar, or status bar.
1. **App display frame** = screen dimensions − areas outside the safe area.
2. **Safe area** = screen dimensions − Dynamic Island / notch / punch-hole cutout:

   | Device Type | Left | Right |
   |---|---|---|
   | iOS Dynamic Island | 62 | 62 |
   | iOS notch | 47 | 47 |
   | Android notch / punch-hole | ≈ 40 (cutout side) | 0 |
3. **Top bar:** top padding 16, left / right 16 (inside the app frame).
4. **Bottom bar:** bottom padding 16, left / right 16.
5. **Side bars** (Live View toolbar, Back + Zoom bar): 16 from edges.
- Video / preview centered full-bleed.

**Applied:** page `19. Draft` › `Draft — GUI with safe area applied (2026-10-23)` (`40003717:14210`). 17 screens × 3 versions:
- Portrait: iOS · Android gesture · Android 3-button.
- Landscape: iOS Dynamic Island · iOS notch · Android cutout.

Re-measured: bottom bars at 8; trailing buttons at 16; landscape controls ≥ 16 from app-frame edge.

**Figma Documentation (2026-10-26):** `00. Layouts and Components` › `L-01 - Safe area` (`40003683:36921`) restructured per the rules above. Replaced the 8 per-screen L1–L8 rows with 4 general layouts:
- P1 · Portrait — top bar + bottom bar
- P2 · Portrait — bottom sheet + trailing button
- L1 · Landscape — top bar + bottom bar (Player)
- L2 · Landscape — side bars (Live View)

Each layout shows 3 devices:
- Portrait: iOS · Android gesture · Android 3-button.
- Landscape: Dynamic Island · notch · Android cutout.

HIG-style color overlays using tokens:
- System region: `warning` 45%.
- App bar: `primary` 55%.
- Margins / spacing: `error` 35%.
- App frame: `success` stroke.

Concise spec card and new "How to read" table.

**Supersedes previous versions:**
- The "iOS 24 from edge / Android inset + 16" formulas and `Safe area inset` spacers in §1, §3, and §5 are retained for reference only.
- Draft component `Safe area inset (draft)` is no longer needed, as the GUI uses the existing `Status bar` / `Navigation bars` components.

## 1. Quick Summary
1. **Every screen has two layers:**
   - **Full-bleed layer:** background, video / photo / preview, scrim, gradient, sheet background. Always extends to all 4 edges.
   - **Safe-area shell:** buttons, text, bars. The shell is an auto-layout frame with **spacers on each edge** sized to system insets; content sits in the center and **retains its own 16 margin**.
   - Result: controls are always **inset + 16** from the edge. Switching devices only requires swapping spacer variants.
2. **This structure mirrors production code:**
   - Android Compose: inset-based spacers (`windowInsetsTopHeight`, `windowInsetsBottomHeight`) or inset padding (`safeDrawingPadding`, `windowInsetsPadding`), with the background on the outer container.
   - iOS: layout margins sit inside the safe area by default (`insetsLayoutMarginsFromSafeArea = true`), so control offset = safe area + margin.
3. **Android edge-to-edge is mandatory:**
   - Starting in Android 15 (target SDK 35), apps are edge-to-edge by default.
   - Android 16 (target SDK 36) removes the opt-out option entirely.
   - Enable edge-to-edge on Android 11–14 as well so all OS versions share a single layout.
4. **Floating bars** (tab bar, Multi-select toolbar, Player toolbar, Live View command bar):
   - iOS: **24** from the bottom edge, following iOS 26 tab bar placement (~21pt), overlapping the 34 safe area.
   - Android: **spacer inset + 16** (Material 3 floating toolbar).
5. **Landscape is not fixed at 62** — insets depend on device type:
   - iOS: left and right insets are always equal.
   - Android: inset applies only on the cutout side; the 3-button bar sits on the opposite side.
   - Video / preview is centered **full-bleed**.

## 2. Platform Essentials
### 2.1 Android
- **Edge-to-edge:**
  - Status bar and gesture bar are transparent.
  - 3-button bar has a default translucent scrim; color is handled by developers.
- **Inset types** (read at runtime; vary by OEM and user settings):

  | Inset | Purpose |
  |---|---|
  | `systemBars` (status + navigation + caption) | Top / bottom spacers |
  | `displayCutout` | Cutout-side spacer. Cutouts only appear on **short edges** (max 1 per edge), so in landscape they sit on the left or right |
  | `safeDrawing` | Combines all (system bars + cutout + keyboard); quick default for the entire shell |
  | `systemGestures` / `mandatorySystemGestures` | Back swipe zones on left/right edges, Home swipe at bottom. Bottom zone cannot be excluded |
  | `*IgnoringVisibility` | Preserves spacer size when bars are hidden (immersive) so layout does not jump |
  | `ime` | On-screen keyboard |
- **Recommended implementation:**
  - Apply padding / spacers on the inner container; keep backgrounds on the unpadded outer container.
  - Inset padding automatically consumes insets so child elements do not double-count them (`consumeWindowInsets`).
- **AOSP reference values** (OEMs may customize):
  - Status bar: 24dp; devices with a cutout have status bar height at least equal to the cutout (~24–50dp).
  - 3-button bar: 48dp.
  - Gesture bar: 24dp inset, Back swipe zone ~30dp per edge.
  - Landscape: gesture bar stays at bottom; 3-button bar on phones moves to the side edge opposite the cutout.
  - Cutout regions are letterboxed in fullscreen / landscape modes.
- **Immersive mode** (video, camera): `hide(systemBars)` + `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE`. Bars appear temporarily over content and auto-hide.
- **Gesture exclusion** (`systemGestureExclusion`): only for edge-dragging controls (seek bar), max 200dp vertically per edge.
- **Android 16, screens ≥ 600dp:** system ignores orientation locks.

### 2.2 iOS
- **Safe area:** region unobstructed by bars, Dynamic Island, or home indicator.
- **Reference values:**
  - Portrait: top 47–68pt, bottom **34pt** (Face ID devices; 0 on Home-button devices).
  - Landscape: left = right (44 iPhone X · 47 later notched models · 59–62 Dynamic Island · 68 iPhone Air), bottom ~20–21, status bar hidden.
  - **Both sides are equal regardless of which side the cutout is on.**
- **Layout margins:** inside the safe area by default; UIKit enforces minimum root-view margins (`systemMinimumLayoutMargins`).
- **SwiftUI:**
  - Views stay inside the safe area automatically; `background` bleeds through the safe area.
  - `ignoresSafeArea` for media.
  - `safeAreaInset(edge:)` for floating bottom bars.
- **iOS 26 floating bars:** Liquid Glass tab bar / toolbar sits ~21pt from bottom and side edges; the bottom ~21pt is reserved for the home indicator.
- **Home indicator:**
  - `persistentSystemOverlays(.hidden)` when hiding controls.
  - `defersSystemGestures` only when accidental exits occur.

### 2.3 Touch Targets
- Android: 48 × 48dp. iOS: 44 × 44pt.
- Neither platform specifies a hard "minimum edge offset"; the general rule is **inset + margin (16)**.

## 3. General Model: Safe-Area Shell
```
Screen frame
├── Full-bleed layer (absolute, 4 edges)   background · video / photo / preview · scrim · gradient · sheet background
└── Safe-area shell (auto layout)
    ├── Top spacer     (Top · iOS 62 / Android 40)
    ├── [Left spacer]  Content (fill, keeps component's 16 margin)  [Right spacer]
    └── Bottom spacer  (per Table 3.1)
```
- **Spacer** = `Safe area inset` component: transparent (full-bleed layer shows through), containing system chrome (status bar, button bar, home indicator, cutout) when needed.
- **Content** keeps the component's built-in 16 padding. Do not add insets on top of individual bar padding.
- **Media** lives in the full-bleed layer, centered to the full screen (not centered to the content area, since Android side insets are asymmetric).
- **Scrollable content** runs beneath top / bottom bars. End padding = bottom spacer + bottom bar + 12.
- **Floating bars:** placed above the bottom spacer.
  - iOS: use `Bottom · iOS floating bar` variant (24).
  - Android: use inset spacer plus **an additional 16 gap**.
- **Fixed bottom-aligned elements** (full-width buttons, action bar): placed directly above the bottom spacer. Bottom sheet content bottom padding = spacer + 16.

### 3.1 Spacer Variants (Drawing Values)

| Position | iOS | Android Gesture | Android 3-Button |
|---|---|---|---|
| Portrait — top | 62 | 40 | 40 |
| Portrait — bottom, fixed element | 34 | 24 | 48 |
| Portrait — bottom, floating bar (from edge) | 24 | 24 + 16 = 40 | 48 + 16 = 64 |
| Landscape — left / right | Dynamic Island 62 / 62 · notch 47 / 47 · Home button 0 / 0 | cutout side ≈ 40 / 0 | cutout side ≈ 40 / button bar 48 |
| Landscape — bottom | 21 | 24 | 0 |

- Landscape iOS: use the same variant on both sides; turn off `Show hardware` on the non-cutout side.
- Landscape Android: rotating 180° swaps the cutout and button-bar sides.

## 4. App Layout Types (Extracted from 233 GUI Frames)

| # | Layout | Representative Screens |
|---|---|---|
| L1 | Tab root — scrollable content + floating tab bar | Gallery, Devices home, More, Choose a device |
| L2 | Sub-screen with top bar | Device list, Device settings, Download / Export list, Language, WebView |
| L3 | Portrait media viewer (Video / photo Player) | M-03-RM / LC-02, -03 |
| L4 | Landscape media viewer (Player) | M-03-…-landscape |
| L5 | Portrait Camera Live View | H-08-LV-01 / -02 |
| L6 | Landscape Camera Live View (fullscreen) | H-08-LV-03 |
| L7 | Full-bleed visual + bottom action | Onboarding intro, Splash |
| L8 | Overlay | Bottom sheet, dialog, toast, blocking loader |

## 5. Per-Layout Application

### L1 — Tab Root
- Background + scrollable content on the full-bleed layer, scrolling beneath status bar and tab bar.
- Top spacer → top app bar.
- Tab bar is a **floating bar** (iOS 24 from edge · Android spacer + 16).
- Content bottom padding = bottom spacer + tab bar + 12.

### L2 — Sub-Screen with Top Bar
- Without bottom bar: content scrolls to the edge; bottom padding = bottom spacer + 16.
- With action bar: action bar sits directly above the bottom spacer; its background extends to the screen edge.
- Do not place horizontal-drag controls within 24 of the left / right edges (Back swipe).

### L3 — Portrait Player
- Video / photo on the full-bleed layer, centered full-screen; status bar remains visible.
- Player toolbar (+ seek bar for video) is a **floating bar**.
- Seek bar thumb is 16 from edges. Android applies gesture exclusion for the seek bar.
- Showing / hiding controls does not shift the video.

### L4 — Landscape Player
- Video on the full-bleed layer, centered full-screen; cutout falls into letterboxing bars.
- System bars are hidden. Spacers use "ignoring visibility" sizing so layout does not jump when bars appear transiently.
- Safe-area shell: [left spacer | top app bar + toolbar | right spacer] + bottom spacer. Control edge offset = inset + 16.
- Place bar backgrounds / gradients in the full-bleed layer if they need to bleed to the edges.

### L5 — Portrait Live View
- 16:9 preview on the full-bleed layer, centered; status bar remains visible.
- Command bar (Record / Stop, Shutter) is a **floating bar**. On Android, the 16 gap separates Record from Home.

### L6 — Landscape Live View
- Preview on the full-bleed layer, centered full-screen; status chip centered full-screen, 16 from top.
- Safe-area shell: [left spacer | left bar … command bar | right spacer] + bottom spacer.
- 180° rotation: Back stays on the left, commands stay on the right; spacers swap per inset.

### L7 — Full-Bleed (Onboarding, Splash)
- Image + gradient on the full-bleed layer.
- Page dots + "Get started" are fixed elements, placed directly above the bottom spacer.
- Splash logo centered full-screen.

### L8 — Overlay
- Scrim and sheet background on the full-bleed layer.
- Sheet content bottom padding = bottom spacer + 16.
- Dialogs centered within the safe-area shell, 24 margin on each side.
- Toast: 16 above the bottom bar, or 16 above the bottom spacer.

## 6. Findings on Current GUI
Details in `claude/safe-area-audit-2026-10-23.md`.
- **Portrait iOS:** bottom spacer is currently 16 (`Nav type=iPhone`). Fixed elements require 34; Player toolbar and Live View command bar are floating bars and require 24. Tab bar / Multi-select (24) are already correct.
- **Landscape:** controls sit 16 from the edge with no device-specific spacers.
- Fixed `Bottom spacer` of 100 → should be updated to "bottom spacer + bottom bar + 12".

## 7. Decisions
- **11:45:** focus only on layout and notes; colors are handled by developers.
- Portrait Player / Live View keep the status bar visible.
- **L-01 Safe area** (`40003683:36921`): 8-layout diagram using design system color / corner radius / spacing tokens.
- **13:41–13:49:**
  - Floating bars: iOS 24 from edge; Android inset + 16.
  - Landscape varies by device type, not fixed at 62.
- **14:02 — standardized on safe-area shell** (user's `test` sample):
  - Draft component `Safe area inset (draft)` (`40003709:149798`) has 12 variants: Top iOS / Android · Bottom iOS / iOS floating bar / Android gesture / Android 3-button · Side Dynamic Island / notch / Android cutout / Android 3-button · Landscape bottom iOS / Android gesture. Side variants include a `Show hardware` property.
  - Rebuilt 13 screens in draft using this model (page `19. Draft` › `Draft — Safe area fixes (2026-10-23)`, `40003709:149730`).
  - **GUI and L-01 not modified yet; awaiting user confirmation.**

## Sources
- Android 15 behavior changes: https://developer.android.com/about/versions/15/behavior-changes-15
- Android 16 behavior changes: https://developer.android.com/about/versions/16/behavior-changes-16
- Compose WindowInsets: https://developer.android.com/develop/ui/compose/system/insets
- Compose inset UI (padding / spacer / consume): https://developer.android.com/develop/ui/compose/system/insets-ui
- Material 3 insets in Compose: https://developer.android.com/develop/ui/compose/system/material-insets
- MDC Floating toolbar (margin 16 + system window insets): https://gitea.com/784622644/material-components-android/src/branch/master/docs/components/FloatingToolbar.md
- Design guides — edge-to-edge: https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge
- Display cutout: https://developer.android.com/develop/ui/views/layout/display-cutout
- Display cutouts (AOSP): https://source.android.com/docs/core/display/display-cutouts
- Gesture navigation: https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav
- Immersive mode: https://developer.android.com/develop/ui/views/layout/immersive
- AOSP dimens: https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/core/res/res/values/dimens.xml
- Apple — positioning content relative to the safe area: https://developer.apple.com/documentation/uikit/positioning-content-relative-to-the-safe-area
- Apple — positioning content within layout margins: https://developer.apple.com/documentation/uikit/positioning-content-within-layout-margins
- HIG Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- HIG Going full screen: https://developer.apple.com/design/human-interface-guidelines/going-full-screen
- HIG Playing video: https://developer.apple.com/design/human-interface-guidelines/playing-video
- SwiftUI safeAreaInset: https://developer.apple.com/documentation/swiftui/view/safeareainset(edge:alignment:spacing:content:)
- SwiftUI persistentSystemOverlays: https://developer.apple.com/documentation/swiftui/view/persistentsystemoverlays(_:)
- iOS 26 tab bar (21pt inset): https://www.learnui.design/blog/ios-design-guidelines-templates.html
- iPhone landscape insets equal both sides: https://useyourloaf.com/blog/supporting-iphone-x/ · https://useyourloaf.com/blog/iphone-17-screen-sizes/
