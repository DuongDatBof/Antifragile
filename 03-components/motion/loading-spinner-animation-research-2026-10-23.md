# Research — Loading Animation (Custom Spinner) for the App · Android Compose + iOS SwiftUI

> 2026-10-23 · Open item "custom animation (spinner, loader)" carried over from `claude/gui-audit-device-tab-2026-10-22.md`.
> Figma: `H-09-DL-03: Reconnecting — blocking loader` (`40003196:46324`) · instance `loading` (`40003196:46929`) · frame `Loading` (`40003097:89814`).
> Fixed context: two native codebases (Kotlin/Compose, SwiftUI), Android 11+, iOS 16+, dark-only, frame 402 × 874.

---

## 0. Executive Summary

**Recommended approach:** one **shared motion spec** (duration, easing, rotation direction, sizes) + **a single vector asset** exported from Figma + **native animation code** on each platform (Compose `rememberInfiniteTransition` + `graphicsLayer`; SwiftUI `rotationEffect` / `TimelineView`).

Key rationale:

1. The spinner's motion is strictly **rotating a single vector shape**, with no morphing, path animation, or masking. Animation libraries (Lottie, Rive) add dependencies, runtime overhead, and a new file format for something native APIs handle in roughly 10 lines of code.
2. The 4-diamond shape has **90° rotational symmetry**, so animating 0 → 180° (or 0 → 90°) and repeating produces a seamless loop with minimal code and frame-accurate parity across both platforms.
3. Vector + code allows **parameterized sizing and color**, eliminating per-size or per-color asset variants.
4. Native code **respects system accessibility settings automatically**: Android "Remove animations" (Compose pauses infinite animations automatically), iOS Reduce Motion (read via environment), and screen readers.
5. Lottie should only be reconsidered for more complex loaders (branded splash screens, multi-layer state illustrations). Rive is overkill at this scale: its runtime adds 1.7–2.4 MB and requires a paid plan to export for runtime.

---

## 1. Current State in Figma

### 1.1. Anatomy

| Item | Observed Value |
|---|---|
| Main component | 24 × 24 frame, artwork `Loading` 21.66 × 21.66 positioned at (1, 1), ~90% of the frame |
| Instance on H-09-DL-03 | 48 × 48, artwork 43.31 × 43.31: **instance is scaled ×2**, not a dedicated size variant |
| Shape | 4 rounded red diamonds (with a darker stroke) arranged into a larger diamond; flattened into **a single SVG** |
| Context | Full-screen dark scrim, centered spinner, "Connecting…" label directly below (10 gap) |

### 1.2. Motion Data (from Figma Motion)

| Property | Value |
|---|---|
| Animated property | Rotation of frame `Loading` |
| Cycle | 2,000 ms, infinite loop |
| Keyframes | 0% = 0 rad → 49.19% = −π → 49.75% = +π → 100% = 2π |
| Segment easing | `cubic-bezier(0.5, 0, 0.5, 1)` (symmetric ease-in-out) |

**Three caveats:**

1. **Ambiguous rotation direction.** Segment 1 goes 0 → −180° (decreasing), while segment 2 goes +180° → 360° (increasing). Implemented literally, the shape would **rotate half a turn one way and then reverse** (pendulum-like), rather than spinning continuously. This is likely caused by Figma normalizing angles to −180…180°, so the intended motion is probably 0 → 360°. → Needs confirmation (question Q1).
2. **Slightly uneven segments**: 984 ms and 1,005 ms, due to the keyframe at 49.19%. Should be normalized to 2 × 1,000 ms.
3. **90° rotational symmetry.** After every 90° or 180° step, the shape looks identical to its starting state. Therefore, "0 → 180° in 1,000 ms ease-in-out, repeating" produces the **exact same** result as "0 → 360° in 2,000 ms, two ease-in-out segments" when rotating in a single direction. This holds only if the 4 diamonds have no directional shadow or gradient; verify against the raw SVG.

### 1.3. Where the Spinner Appears (Per Current UX / GUI Docs)

| Context | Type | Background | Label |
|---|---|---|---|
| Connect / Reconnect device (CN-06, CN-10, DL-03) | Blocking loader, with scrim | Dark scrim | "Connecting…" |
| Scan sheet (connecting from row) | Blocking loader, X button remains active | Dark scrim | Yes |
| Firmware FW-08 | Blocking loader | Dark scrim | **No label** (per UX) |
| Player — init / buffering (Remote) | Centered video frame overlay | **Video frame, arbitrary brightness** | No |
| SD list, deleting, switching camera, joining Wi-Fi | On hold | — | — |
| Text field duplicate-name check (if applicable) | Inline, replaces trailing icon | Surface | No |

The spinner must support at least two sizes (inline ~24, overlay/blocking 48) and two background types: uniform dark surfaces and continuously changing video frames.

---

## 2. Technical Options

### A. Native Code + Single Vector Asset (Recommended)

- **Implementation:** export SVG from Figma → Android `VectorDrawable` / `ImageVector`, iOS asset catalog (SVG/PDF with Preserve Vector Data enabled) or SwiftUI `Shape`. Implement rotation using each platform's native animation API from a shared motion spec.
- **Android:** `rememberInfiniteTransition().animateFloat(...)` + `infiniteRepeatable(tween(..., CubicBezierEasing(0.5f, 0f, 0.5f, 1f)))`. Read the angle inside the `Modifier.graphicsLayer { rotationZ = angle }` lambda so each frame runs only the draw phase without recomposition (Android Developers: "Defer state reads… prefer lambda-based modifiers").
- **iOS 16:** `.rotationEffect` + `.animation(.timingCurve(0.5, 0, 0.5, 1, duration: 1).repeatForever(autoreverses: false))`, or `TimelineView(.animation)` computing the angle from elapsed time. `TimelineView` avoids a known Apple Forums bug where a `repeatForever` spinner started in `onAppear` bounces during navigation push transitions. Note: `PhaseAnimator` / `KeyframeAnimator` require iOS 17, and `symbolEffect(.rotate)` requires iOS 18, so neither can be used with an iOS 16 minimum target.
- **Pros:** zero external dependencies; parameterized size and color; respects system animation settings automatically; identical parameters keep both platforms in sync.
- **Cons:** developers must enter the motion spec manually (mitigated via spec table and tokens, see §4); SwiftUI and Compose animations run on the main thread and can stutter if the main thread is blocked. That is an architectural issue to fix elsewhere (moving I/O and decoding off the main thread), not a spinner limitation.

### B. Platform-Specific Animated Assets (AnimatedVectorDrawable + Core Animation)

- **Android:** `AnimatedVectorDrawable` (XML), used in Compose via `AnimatedImageVector`. **iOS:** `CABasicAnimation` on `CALayer`, wrapped in `UIViewRepresentable`.
- **Pros:** Core Animation runs in the render server, staying smooth even when the main thread is busy. Lottie iOS uses this mechanism for its Core Animation engine: "renders out-of-process… uses none of the app's CPU once playback starts".
- **Cons:** two different declarative formats for the same motion, prone to duration and easing drift; no direct iOS equivalent to AVD. For a pure rotation, this adds no benefit over Option A. **Use only the iOS (CA) piece as a fallback** if QA observes spinner stutter during heavy processing.

### C. Lottie / dotLottie

- **Implementation:** designer exports JSON or `.lottie`. Figma Motion supports Lottie export as of the October 2026 release (currently open beta). Developers use `lottie-compose` and `LottieView` (SwiftUI, lottie-ios 4.3+).
- **Pros:** designer owns the motion directly; single file for both platforms; well-suited to multi-layer animations.
- **Cons for this use case:**
  - Adds library dependencies: `lottie-android` AAR is ~390 KB (v5.0.1), plus lottie-ios.
  - Android renders on the main thread by default. Its "Async Updates" option reduces load but still incurs per-frame CPU cost. iOS fares better with its Core Animation engine, though it does not support all features and falls back to the main thread when unsupported.
  - Token-driven recoloring requires dynamic properties or dotLottie theming, adding a mapping layer.
  - Figma Motion export: **rotation and scale are rated "Partial"** ("custom pivot points may not match Figma") — the exact and only property this spinner uses.
  - Still requires manual handling for Reduce Motion and Remove animations.
- Callstack benchmark (React Native, Sony Xperia Z3): Lottie ~17 FPS vs. Rive ~60 FPS on the same animation. Older hardware and RN environment, so treat as directional reference rather than a direct native benchmark.

### D. Rive

- **Pros:** state machines, tiny files, custom renderer, smooth playback.
- **Cons:** significantly heavier runtime (Android ARM64 ~2.4 MB download / 7 MB installed; iOS ~1.67 MB / 4.66 MB); Free tier **does not allow runtime export**, Cadet plan starts at $17 / seat / month; requires learning a new tool. Too heavy for a rotating spinner.

### E. Raster (GIF / APNG / Animated WebP)

- Does not scale cleanly (requires multiple files per size and density), cannot be recolored via tokens, high frame-decoding memory cost, aliased edges on dark backgrounds. **Rejected.**

### F. System Default Indicators (`CircularProgressIndicator` / M3 `LoadingIndicator`, `ProgressView`)

- Scores high on accessibility and cost, but **does not meet the requirement** for a shared branded spinner across both platforms: each OS renders a different shape. Included as a baseline reference. Several M3 behavioral parameters are still worth adopting (see §4).

---

## 3. Evaluation Matrix

Scores 1–5 assigned by the author based on §2 data. Weights reflect project priorities: cross-OS parity, performance on IoT hardware, and systematization.

| Criterion (Weight) | A. Native code + vector | B. AVD + CA | C. Lottie | D. Rive | E. Raster | F. System* |
|---|---|---|---|---|---|---|
| Cross-OS parity (20) | 5 | 3 | 5 | 5 | 4 | 2 |
| Performance / battery (20) | 5 | 5 | 3 | 4 | 2 | 5 |
| Multi-size + token coloring (15) | 5 | 5 | 4 | 4 | 1 | 4 |
| A11y: Reduce Motion, Remove animations, screen reader (15) | 5 | 4 | 3 | 3 | 2 | 5 |
| Dependencies / bundle size / cost (10) | 5 | 5 | 3 | 1 | 4 | 5 |
| Design → dev workflow, maintenance (20) | 4 | 2 | 4 | 3 | 3 | 5 |
| **Total / 100** | **96** | **77** | **75** | **71** | **53** | 85* |

\* F does not satisfy the custom spinner requirement and is excluded from selection.

---

## 4. Proposed Specification for Option A

> Values below are **proposals** pending sign-off. No new tokens have been created yet.

### 4.1. Architecture

```
Figma: component Loading (Size variants) + motion spec (Table 4.2)
   │  export 1 SVG
   ├─► Android: res/drawable/ic_loading.xml → AppLoadingIndicator(size, tone, label)
   └─► iOS:     Assets/loading (vector)     → AppLoadingIndicator(size:, tone:, label:)
Motion parameters (duration, easing, angle) = single source of truth.
If a token pipeline is added later: DTCG 2025.10 already defines `duration`, `cubicBezier`, and `transition` types.
```

### 4.2. Motion Spec

| Property | Proposal | Notes |
|---|---|---|
| Motion | Rotate around frame center, **unidirectional** | Direction: Q1 |
| Step | 0 → 180°, 1,000 ms, `cubic-bezier(0.5, 0, 0.5, 1)`, Restart repeat | Equivalent to Figma's two-segment 360° / 2 s due to symmetry |
| Pivot | Frame center (not artwork center if offset) | Center artwork within frame to prevent wobble |
| Enter / exit | Show: fade in 150 ms · Hide: fade out 150 ms | No need to complete the current rotation step before hiding |
| Loop | Infinite, no component-level timeout | Timeouts belong to individual flows (e.g., 15 s scan) |

The ease-in-out curve creates a "turn and rest" cadence with a mechanical feel suited to hardware devices. At roughly 1 step per second, the pace is calm enough for prolonged viewing.

### 4.3. Sizes

| Size | Frame | Artwork (~90%) | Usage |
|---|---|---|---|
| S | 24 | 21.66 | Inline: replacing trailing icon (text field), inside list rows, beside text |
| L | 48 | 43.31 | Blocking loader on scrim, centered Player overlay |
| (M) | 32 | ~28.9 | Optional: empty area of loading sheets / lists. Add only if a concrete use case emerges |

Rules:
- Fixed square frame. The spinner **rotates inside the frame** without shifting surrounding layout. The diamond's circumradius equals half the artwork side length, preventing clipping during rotation.
- In Figma: use **Size variants**, not scaled instances. The current ×2 scaled instance causes Dev Mode to report 24 instead of 48.
- Verify diamond stroke sharpness at size S: stroke must be ≥ 1 px; otherwise use a simplified artwork variant (no stroke) for S.

### 4.4. Color and Variants

| Tone | When to Use | Notes |
|---|---|---|
| Default | On uniform dark scrim / surface | Colored using the artwork's existing tokens |
| On media (contained) | Overlay on video (Player init / buffering) | Place spinner inside a dark circular container (similar to M3 `ContainedLoadingIndicator`, 48 frame / 38 indicator) to guarantee ≥ 3:1 contrast ratio against any video frame |

M3 reference: 38 dp indicator inside a 48 dp container; container and indicator must maintain ≥ 3:1 contrast ratio.

### 4.5. Display Behavior

| Rule | Proposal | Rationale |
|---|---|---|
| Operations < 1 s | Do not show spinner; show button pressed feedback only | NN/g: below 1 s, looping animations are distracting |
| Show delay (non-blocking: buffering, list, text field) | Show only if unfinished after **400 ms** | spin-delay default 500 ms; M3 Android provides `showDelay` |
| Minimum display duration | Once shown, keep visible ≥ **500 ms** | Prevents flicker (spin-delay `minDuration`, M3 `minHideDelay`) |
| Blocking loader (Connect, firmware) | Show immediately. Lock input on tap to prevent double-taps | These operations always exceed 1 s |
| 2–10 s wait | Spinner + contextual label | NN/g: spinner for 2–10 s with explanatory text |
| > 10 s or measurable progress | Switch to determinate progress (%, "3 / 10") | NN/g, HIG: "When possible, use a determinate progress indicator" |
| Label | Short, specific ("Connecting to Camera 4…" is better than "Loading…") | HIG: "Avoid vague terms like loading" |

### 4.6. Accessibility and Motion Preferences

| Scenario | Proposed Behavior |
|---|---|
| **iOS Reduce Motion enabled** | Stop rotation; replace with a **sequential fade across the 4 diamonds** (or opacity pulse 100 → 60 → 100%, 1.2 s, matching skeleton A1 cadence). App Store "Reduced Motion evaluation criteria": *spinning* effects "should disable or change"; state-communicating motion should be replaced with "dissolve, highlight fade, or color shift" rather than removed entirely |
| **Android Remove animations / Battery saver** (animator scale = 0) | Compose automatically pauses all infinite animations since 1.2.0-alpha05, and Google advises **against overriding**. Because the spinner stops moving, **a text label serves as the fallback** ("graceful degradation, such as static 'Loading…' text", Chris Sinco) |
| Unlabeled loader (FW-08, buffering) | When stationary, looks like a frozen app (HIG: "stationary indicator = stalled process"). → Q5 |
| Screen reader | With visible label: hide spinner from the a11y tree; announce label via live region (Android `liveRegion = Polite`) or announcement (iOS). Without label: spinner carries a contextual label ("Connecting to Camera 4") and indeterminate progress role |
| WCAG 2.2.2 Pause, Stop, Hide | Blocking loaders are the sole interactive content, qualifying under the "essential" exception (Understanding 2.2.2, Note 4). Inline spinners alongside other content: stop before 5 s or provide an alternative label or progress indicator |
| Flashing (WCAG 2.3.1) | Rotation only without luminance changes does not constitute flashing. Keeping the Reduce Motion fade cycle ≥ 1 s is safe |

### 4.7. Performance

- Compose: read the angle inside the `graphicsLayer` lambda (draw phase only); avoid placing spinners inside frequently recomposing list items; animations stop automatically when leaving composition.
- SwiftUI: fixed `.frame(width:height:)` prevents relayout; when hidden, remove the view from the hierarchy (or use `TimelineView(.animation(paused:))`) rather than setting opacity to 0.
- Do not run multiple spinners simultaneously on a single screen (e.g., per thumbnail). The media grid already uses skeleton pulse (A1).
- If QA observes iOS spinner stutter during heavy list processing: swap only the rotation implementation to `CABasicAnimation` (Option B, iOS-only) while preserving the component API.

### 4.8. Code Sketch (Feasibility Check, Not Production Handoff Code)

```kotlin
// Compose
@Composable
fun AppLoadingIndicator(size: Dp, modifier: Modifier = Modifier) {
    val t = rememberInfiniteTransition(label = "loading")
    val angle by t.animateFloat(
        initialValue = 0f, targetValue = 180f,
        animationSpec = infiniteRepeatable(
            tween(1000, easing = CubicBezierEasing(0.5f, 0f, 0.5f, 1f))
        ), label = "angle"
    )
    Image(
        painter = painterResource(R.drawable.ic_loading), contentDescription = null,
        modifier = modifier.size(size).graphicsLayer { rotationZ = angle }
    )
}
```

```swift
// SwiftUI (iOS 16)
struct AppLoadingIndicator: View {
    let size: CGFloat
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var spin = false
    var body: some View {
        Image("loading").resizable().frame(width: size, height: size)
            .rotationEffect(.degrees(spin && !reduceMotion ? 180 : 0))
            .animation(reduceMotion ? nil :
                .timingCurve(0.5, 0, 0.5, 1, duration: 1).repeatForever(autoreverses: false),
                value: spin)
            .onAppear { spin = true }
            .accessibilityHidden(true)
        // Reduce Motion → render sequential fade variant (separate view)
    }
}
```

Both `rotationZ` (Compose) and `rotationEffect` (SwiftUI) rotate clockwise for positive angles, so both platforms match direction without sign inversion.

### 4.9. Figma Setup

- Component `Loading`: **Size** (24 / 48, plus 32 if needed) × **Tone** (Default / On media) variants. Attach motion to the main component.
- Update keyframes per Q1 outcome: either a single rotation track 0 → 180° (1,000 ms, ease-in-out, loop) or 0 → 360° across two 1,000 ms segments.
- Document the motion spec (Table 4.2) in the animation section of the GUI docs alongside the Devices tab card specs, following the existing A1–A5 structure.
- Do not rely on Figma Motion's Lottie export for this spinner, as rotation support is currently rated "Partial".

---

## 5. Risks (Devil's Advocate)

1. **Red is a semantic color.** The palette uses brand red for REC, errors, and decorative accents. A red spinner in Live View or Player (near the REC button, over video) may be misread as "recording" or "error". Consider a neutral tone for media contexts.
2. **Video contrast is not guaranteed.** The Default variant over bright or red video frames can drop below 3:1. A contained variant is needed.
3. **Unlabeled loaders and Remove animations.** Samsung devices include battery-optimization modes that set animator scale to 0. Users have reported indicators "freezing" and assumed the app hung (Kotlin Slack thread, Tolriq). FW-08 is a firmware transfer wait screen, making this a real risk.
4. **Interpretation drift.** If developers read the CSS export from Figma MCP verbatim, the spinner will oscillate back and forth. Resolve Q1 and fix the keyframes before handoff.
5. **×2 scaled instance** causes Dev Mode to report inaccurate dimensions (24 instead of 48).

---

## 6. Open Questions

| # | Question | Tentative Recommendation |
|---|---|---|
| Q1 | Motion style: (a) continuous unidirectional rotation, 1 s ease-in-out per 180°; (b) back-and-forth oscillation as currently keyframed; (c) faster 90° steps (500 ms / step)? Clockwise or counter-clockwise? | (a), clockwise |
| Q2 | Size set: are 24 + 48 sufficient, or do we also need 32 (sheet) / 16 (inside buttons)? | 24 + 48 |
| Q3 | Spinner color on Player / Live View: keep red or use a neutral tone? Should we create a contained variant for video overlays? | Contained variant, neutral tone on media |
| Q4 | iOS Reduce Motion: replace rotation with a sequential 4-diamond fade, or an opacity pulse like the skeleton? | Sequential fade (still conveys "in progress") |
| Q5 | Unlabeled loaders (FW-08, buffering): add a short label as a fallback when animations are disabled? | Add label for FW-08; keep buffering unlabeled (video context is clear) |
| Q6 | 400 ms show delay / 500 ms minimum duration for non-blocking loaders: approved? | Approved |
| Q7 | Should duration / easing be promoted to motion tokens (DTCG `duration`, `cubicBezier`) or kept spec-only? | Spec-only for now, pending token pipeline decision |

---

## 7. Sources

- Figma `Zion (PLANNING)`, node `40003196:46324` — metadata, screenshot, motion context (Figma MCP)
- Rive — Runtime sizes: https://rive.app/docs/runtimes/runtime-sizes
- Rive — Pricing: https://rive.app/docs/account-admin/pricing
- Callstack — Lottie vs. Rive: https://callstack.com/blog/lottie-vs-rive-optimizing-mobile-app-animation
- lottie-ios — Core Animation rendering engine (discussion #1627): https://github.com/airbnb/lottie-ios/discussions/1627
- lottie-ios releases: https://github.com/airbnb/lottie-ios/releases · lottie-android releases: https://github.com/airbnb/lottie-android/releases
- lottie-android 5.0.1 artifact (AAR size): https://nexus.web.cern.ch/nexus/content/repositories/public/com/airbnb/android/lottie/5.0.1
- LottieFiles — Figma Motion export (supported / partial): https://docs.lottiefiles.com/en/integrations/figma/04_figma-to-lottie/figma-motion-export
- Figma Forum — Motion adds custom styles, audio, text animations and Lottie export: https://forum.figma.com/product-updates-3/motion-adds-custom-styles-audio-text-animations-and-lottie-export-58554
- Android Developers — Compose phases and performance: https://developer.android.com/develop/ui/compose/performance/phases
- Material Components Android — LoadingIndicator: https://gitea.com/784622644/material-components-android/src/branch/master/docs/components/LoadingIndicator.md
- Kotlin Slack — Compose infinite animations and animator duration scale 0: https://slack-chats.kotlinlang.org/t/5048569/just-got-some-reports-that-animations-no-more-runs-on-some-d
- Apple HIG — Progress indicators (excerpt): https://glama.ai/mcp/servers/@tmaasen/apple-dev-mcp/blob/b82f0efe2115dc4539c83a2374a714a84aeb350a/content/universal/progress-indicators.md
- Apple — Reduced Motion evaluation criteria: https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria
- Apple — Understanding hangs in your app: https://developer.apple.com/documentation/xcode/understanding-hangs-in-your-app
- Apple Developer Forums — rotating loader bounces inside navigation: https://developer.apple.com/forums/thread/729693
- Create with Swift — Reduced motion in SwiftUI: https://www.createwithswift.com/ensure-visual-accessibility-supporting-reduced-motion-preferences-in-swiftui/
- NN/g — Progress indicators: https://www.nngroup.com/articles/progress-indicators/
- spin-delay (npm): https://npmjs.com/package/spin-delay
- W3C — Understanding SC 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- Design Tokens Format 2025.10: https://www.designtokens.org/tr/2025.10/format/
