# Micro-interaction & Animation — Outdoor Camera & Media App

Nov 12, 2026 · Doc: https://claude.ai/artifact/NFbYLjP8GWzTLA68rGZUrh

## Summary

The app already has a solid motion foundation: 9 custom animations (`C-01`, `A1–A8`) plus a list of behaviors delegated to platform defaults. The biggest gap lies in **micro-interactions for hardware state**: starting recording, completing a connection, finishing a download, and completing a firmware update. These are the moments where users need the highest certainty, yet currently have no motion feedback.

- **Core principle for the outdoor camera app:** motion must communicate state, never serve as decoration. Every signal must be readable in a single glance under 2 seconds, and never report success before the camera confirms it.
- **Add first (P1):** Live View REC button (morph + recording pulse + haptic), pin transition `Connecting → Connected`, Download / Export / Firmware progress and completion, plus a shared set of motion tokens and a haptic map across both platforms.
- **Add later (P2–P3):** grid/list item insertion and deletion, thumbnail → Player transition, tab bar icons, empty state illustrations.
- **Implementation format:** write in native code (Compose, SwiftUI) for roughly 80% of animations. Icon morphs use `AnimatedVectorDrawable` (Android) and `Shape` / `trim` in SwiftUI (iOS). Illustrations use `dotLottie`, reserving Rive only for interactive state machines. Avoid GIFs; use video for real camera footage.
- **Key trade-offs:** building twice across two native codebases, battery and thermal impact during Live View, BLE / Wi-Fi latency, and motion-sensitive users.

## Part A — General Research

### A1. Anatomy of a Micro-interaction

Following Dan Saffer's model, a micro-interaction is a product moment centered around **a single task** with four parts:

| Part | Meaning | Example in the outdoor camera app |
| --- | --- | --- |
| Trigger | User tap or system-generated event | Tap REC; camera disconnects |
| Rules | What is allowed to happen and in what order | Only switch to "recording" when the camera returns ACK |
| Feedback | What the user sees, hears, or feels | Button morphs, red dot pulses, haptic |
| Loops & Modes | Repetition, expiration, special modes | Halo stops when the 15 s scan window expires |

Animation is only **one channel of Feedback**. Good design starts with Rules (especially for hardware: what counts as true success) before choosing motion.

### A2. What Animation Communicates

| Purpose | Question It Answers | Priority for This App |
| --- | --- | --- |
| Feedback | "Did the app register my action?" | High |
| System status | "What is the camera doing?" | Highest — this is a hardware-control app |
| Spatial continuity | "Where did I just come from and go to?" | Medium — Gallery → Player |
| Attention guidance | "Where should I look?" | Medium — new events, errors |
| Brand personality | "How does this product feel?" | Low — only in onboarding, empty states |

### A3. Duration and Easing

- **Standard duration range** (NN/g): 100–500 ms for UI motion. Below ~100 ms feels instantaneous; small elements take 100–200 ms; large or full-screen transitions take 300–500 ms. Anything over 500 ms begins to feel like waiting.
- **Enter slower than exit:** entering elements use `ease-out` (fast start, smooth settle); exiting elements use `ease-in` and are ~20–30% shorter.
- **Spring vs. tween:** springs preserve finger velocity and can be interrupted mid-flight without snapping—ideal for drag and swipe gestures. Tweens (duration + bezier) are easier to spec and QA—ideal for system-driven state transitions. Material 3 Expressive (2025) moved its motion system to springs, splitting **spatial** (position, size — allowed to bounce) and **effects** (color, opacity — no bounce). SwiftUI since iOS 17 also defaults to springs (`.smooth`, `.snappy`, `.bouncy`).
- **Infinite loops** are reserved strictly for time-bounded wait states and must have an explicit stop condition.

### A4. Two Platform Motion Systems

| Topic | Android (Material 3 · Compose) | iOS (HIG · SwiftUI) |
| --- | --- | --- |
| Screen transitions | Predictive back (Android 14+); shared element via `SharedTransitionLayout` (Compose 1.7+) | Push / pop with edge-swipe gesture; `matchedGeometryEffect`; zoom transition (iOS 18+) |
| Animated icons | `AnimatedVectorDrawable` (runs on RenderThread since API 25); Material Symbols | SF Symbols `symbolEffect` (iOS 17+): bounce, pulse, replace, variable color |
| Scroll overscroll | Stretch (Android 12+), glow (Android 11) | Bounce |
| Haptics | `HapticFeedbackConstants` (`CONFIRM` / `REJECT` since API 30); `VibrationEffect` primitives (hardware-dependent) | `UIImpactFeedbackGenerator`, `UINotificationFeedbackGenerator`, `.sensoryFeedback` (iOS 17+) |
| System preferences | Remove animations (animator scale = 0) | Reduce Motion, Prefer cross-fade transitions |

**Cross-platform principle:** unify **intent and values** (duration, easing, trigger conditions), but leave **physics and gestures** native to each platform. Forcing iOS-style bounce onto Android, or Android-style back gestures onto iOS, makes the app feel unnatural.

### A5. Haptics

- Both Apple and Android emphasize that haptics must **accompany and match** visual cues, be used consistently, and remain restrained. Long "buzz" haptics make a product feel cheap.
- Use for: success/failure confirmation, item selection, snapping to a threshold. Do not use for: every tap or background events.
- For an outdoor/mounted camera: when the phone is handlebar- or mount-attached, vibration and gloves render haptics nearly imperceptible. Haptics are primarily useful when the user is **holding the phone** (pre-activity setup, browsing Gallery).

### A6. Accessibility and Riding Safety

- WCAG 2.3.3 (AAA): motion triggered by interaction must be disableable. WCAG 2.3.1: no flashing more than 3 times per second. WCAG 2.2.2: auto-moving content lasting over 5 s must be pauseable or stop automatically.
- Apple evaluates "Reduced Motion" as an accessibility criterion on App Store Connect.
- US DOT / NHTSA distraction guidelines: each glance ≤ 2 s, total glance time per task ≤ 12 s. Implication for motion: **the final state must be self-explanatory**—a rider must never have to "watch the entire animation" to understand it.

### A7. Performance

- Frame budget: 16.7 ms at 60 Hz, 8.3 ms at 120 Hz.
- Animate only **transform and opacity** whenever possible (handled by compositor / GPU without relayout). Animating size, padding, or layout in large lists is the most common source of jank.
- Compose: read animation values inside lambdas (`graphicsLayer { }`, `offset { }`, `drawBehind { }`) to skip per-frame recomposition.
- iOS: Core Animation runs off the main thread; on ProMotion iPhones, declare `CADisableMinimumFrameDurationOnPhone` so custom animations can run above 60 Hz.

## Part B — Current Companion App Project Status

### B1. Three Main Tabs (from Figma GUI "03. GUI v1.0.1")

| Tab | Screens / Main Flows | Interaction Characteristics |
| --- | --- | --- |
| **Devices** | `H-01` mounting-position map (pins + badges), Home configuration, device list by position; `H-02` device registration (Scanning, No device found, Connecting, mounting-position selection); Keep connection loaders; `H-07` Live View + recording; `H-06` Settings; `H-03` Firmware update; `H-04` / `H-05` Events | Multiple connection states (Connecting / Connected / Disconnected), frequent hardware waits, one real-time screen (Live View) |
| **Gallery** | `M-00` access; `M-01` SD Card grid (skeleton, empty, error); Switch camera; `M-02` Download; `M-03` Player (remote/local video, photo, scrub, mute, info, deleting); `M-04` multi-select, delete, download list, export | Heavy media data, camera Wi-Fi transfers, batch operations, swipe gestures in Player |
| **More** | `R-01` More, `R-02` Terms, `R-03` OSS, `R-04` Language, `R-05` User guide | Static, low interaction, mostly lists and text |
| Shared | `C-01` spinner, `C-02` toast, `C-03` bottom sheet, `C-04` dialog, `L-01` safe area | Dark-only, brand red, green success token |

### B2. Existing Animations in the GUI Motion Spec

| ID | Name | Location | Key Values | Role |
| --- | --- | --- | --- | --- |
| `C-01` | Spinner | App-wide loader | Swing 1000 ms, (0.5, 0, 0.5, 1) | Wait state |
| `A1` | Skeleton pulse | `M-01` grid, date bar | 600 + 600 ms ease-in-out, shared clock; image fade 200 ms | Loading state |
| `A2 · A3` | Swipe between media | `M-03` Player | Snap 275 ms / settle 200 ms ease-out; Play/Pause hides 150 ms on drag; controls 250 ms when new media finishes loading | Continuity + gesture feedback |
| `A4` | Thumbnail selection | `M-04` | Radio → check 150 ms; action bar fade 150 ms, hidden at 0 selected | Feedback |
| `A5` | Scrub bar | `M-03` | Card 48 → 84, 150 ms ease-out; collapse 250 ms ease-in | Gesture feedback |
| `A6` | Connecting pin halo | `H-01` map | 1 green success ring, ×1.6, 50% → 0, 1400 ms loop, stops in 200 ms | System status |
| `A7` | Onboarding pages | `O-02` | 1:1 finger tracking, 0.5× parallax, snap 275 / 200 ms | Continuity + brand |
| `A8` | Bluetooth Scanning halo | `H-02` | Same as A6, brand red, stops when found or after 15 s | System status |
| — | Player controls | `M-03` | In 250 ms ease-out, out 250 ms ease-in | Show / hide |

Current easings: `ease-out` `(0, 0, 0.58, 1)`, `ease-in` `(0.42, 0, 1, 1)`, `ease-in-out` `(0.42, 0, 0.58, 1)`, `swing` `(0.5, 0, 0.5, 1)`. Delegated to platform defaults: bottom sheet, dialog, toast, spinner show/hide, segmented tab / filter, Gallery → Player, entering Selection mode, screen rotation, Devices sheets/dialogs, and delete loader/toast.

### B3. Assessment

**Strengths**

- Compact, consistent value set: 4 easings, durations clustered at 150 / 200 / 250 / 275 ms — right within the NN/g range.
- Every animation defines a trigger, stop condition, and Reduce Motion / Remove animations fallback.
- Good reuse (`A8` reuses `A6`), and the halo animates radius while keeping stroke width fixed at 2 instead of scaling the entire layer—preventing stroke blur.
- Loops are always time-bounded (`A8` 15 s), which protects battery life and safety.

**Gaps**

| # | Gap | User Impact |
| --- | --- | --- |
| 1 | No motion for **completion** moments: connected, recording started, download complete, firmware complete | Users must read text to know it finished; prone to double-tapping |
| 2 | No haptic map | Both platforms will add haptics inconsistently |
| 3 | Durations lack shared token names (150, 200, 250, 275, 1000, 1200, 1400 ms scattered) | Engineers hardcode numbers; hard to sync changes |
| 4 | Grid/list item insertion and deletion currently "snap" abruptly | Users lose their place after deleting or when a device is found |
| 5 | Gallery → Player uses platform default | No visual connection between the tapped thumbnail and the opened media |
| 6 | Live View only shows a static REC state | Users are unsure whether the camera has actually started recording |

## Part C — Candidate Animations to Add

New IDs are prefixed by tab (`D` = Devices, `G` = Gallery, `M` = More, `X` = App-wide) to avoid colliding with `A1–A8`. Values reuse existing easings and durations without adding new tokens. Priorities: **P1** resolves hardware-state gaps, **P2** improves continuity, **P3** adds polish.

### C1. Devices

| ID | Animation | Motion | User Feel | Implementation | Priority |
| --- | --- | --- | --- | --- | --- |
| `D1` | Live View REC button | Tap → if camera hasn't ACKed after 300 ms, small `C-01` spinner inside button; ACK → circle morphs to rounded square over 200 ms `ease-in-out`, red dot beside timer pulses at 1000 ms; stop reverses | Confident, "actually recording" | Compose `animateDpAsState` for corner radius + `rememberInfiniteTransition`; SwiftUI `RoundedRectangle(cornerRadius:)` + `withAnimation`; success haptic on ACK | P1 |
| `D2` | Pin Connecting → Connected | `A6` halo stops in 200 ms (existing), pin border color cross-fades 200 ms, badge scales `0.8 → 1` `ease-out` 200 ms | "Done, good to go" | Chains onto `A6` code; `animateColorAsState` / `.animation(_, value:)` | P1 |
| `D3` | Device Disconnected | Pin and list item cross-fade to Disconnected state in 200 ms; no shake, no flashing | Clear awareness without alarm | Pure cross-fade, shared with `D2` | P1 |
| `D4` | Firmware update | Determinate progress bar, each step interpolated over 250 ms `ease-out` (no stepping jumps); Download → Transfer → Install → Reboot labels cross-fade 150 ms; completion: checkmark stroke draws in 400 ms | Steady progress, trustworthy during long wait | `animateFloatAsState` for progress; checkmark via AVD `trimPathEnd` / SwiftUI `Shape.trim(from:to:)` | P1 |
| `D5` | New device found while Scanning | New item fades + slides up 8 dp, 200 ms `ease-out`, 40 ms stagger, max 5 items | "Something new appeared," no list jump | `LazyColumn` + `Modifier.animateItem()`; SwiftUI `.transition(.opacity.combined(with: .move(edge: .bottom)))` | P2 |
| `D6` | Select mounting position (`H-02`) | Selection ring cross-fades 150 ms, selected position scales `1 → 1.04 → 1`, selection haptic | Clear confirmation of selection | `graphicsLayer { scaleX/Y }`; `.scaleEffect` + `.sensoryFeedback(.selection)` (iOS 17; iOS 16 uses `UISelectionFeedbackGenerator`) | P2 |
| `D7` | Enter Live View | Camera feed fades in 200 ms from dark background on first frame; no green/black frame flash | Seamless, polished | Video surface alpha driven by first-frame event | P2 |
| `D8` | Map count badge changes | Old number slides up, new number slides in, 150 ms | Responsive, clearly updated | `AnimatedContent`; `.contentTransition(.numericText())` (iOS 16+) | P3 |
| `D9` | New event in Events | New item inserts with a highlight background that fades out over 1000 ms | Immediately spots what just arrived | `animateColorAsState` on item background | P3 |

### C2. Gallery

| ID | Animation | Motion | User Feel | Implementation | Priority |
| --- | --- | --- | --- | --- | --- |
| `G1` | Download / Export progress | Determinate progress ring on thumbnail and download list, interpolated 250 ms; complete: ring morphs to checkmark 300 ms + success haptic; error: error icon cross-fades 150 ms + error haptic | In control of heavy transfers | `CircularProgressIndicator(progress = { })` + AVD check; SwiftUI `Circle().trim` + `Shape` check | P1 |
| `G2` | Delete media | After camera confirmation: item fades + scales `0.9`, 150 ms `ease-in`; grid reflows in 250 ms `ease-in-out` | "Actually gone," no lost scroll position | `LazyVerticalGrid` + `animateItem()`; SwiftUI `LazyVGrid` + `.transition` + `withAnimation` | P2 |
| `G3` | Gallery → Player | Thumbnail expands into Player (shared element), 300 ms `ease-in-out`; back reverses, following predictive back on Android 14+ | Never disoriented; knows which item is open | `SharedTransitionLayout` (Compose 1.7+); iOS 18 `.navigationTransition(.zoom)`, iOS 16–17 keeps default push | P2 |
| `G4` | Switch filter / source (SD Card, phone, date) | Content cross-fades 150 ms, segment indicator slides 250 ms | Smooth, clear data switch | `Crossfade`; SwiftUI `.animation` on selection | P2 |
| `G5` | Long-press to enter multi-select | Keep `A4`, add long-press haptic when entering Selection mode | Confirms mode switch | `HapticFeedbackType.LongPress`; `UIImpactFeedbackGenerator(.medium)` | P2 |
| `G6` | Empty state (No camera connected, no media) | Vector illustration plays once for 1.5–2 s on screen entry, then holds static | Approachable, reduces "error" feel | `dotLottie`, no loop | P3 |

### C3. More

| ID | Animation | Motion | User Feel | Implementation | Priority |
| --- | --- | --- | --- | --- | --- |
| `M1` | Switch language (`R-04`) | Radio cross-fades 150 ms; full UI cross-fades 200 ms to mask text reflow | Clean switch, no flicker | `Crossfade(targetState = locale)`; iOS switches language via system Settings | P3 |
| `M2` | Expand / collapse item (User guide, OSS) | Chevron rotates 180° in 200 ms, content height animates 250 ms `ease-in-out` | Clear origin of expanded content | `AnimatedVisibility(expandVertically())`; `DisclosureGroup` | P3 |
| `M3` | Row press state | Keep default ripple (Android) and highlight (iOS) | Familiar | Platform default | — |

### C4. App-Wide

| ID | Item | Details | Priority |
| --- | --- | --- | --- |
| `X1` | Duration token table | Name existing values (e.g., `150 = short`, `200 = short-plus`, `250 = medium`, `275 = snap`, `1400 = halo`) so engineers share constants across both platforms. Do not introduce new values | P1 |
| `X2` | Haptic map | Strictly 4 types: `success` (REC started, connected, download complete), `error` (action failed), `selection` (mounting position, filter), `long-press` (enter multi-select). No haptics for background events | P1 |
| `X3` | Toast `C-02` | Enter: slide 16 dp + fade 200 ms `ease-out`; exit: fade 150 ms `ease-in` | P2 |
| `X4` | Tab bar icons | Selected tab icon transitions outline → filled in 150 ms | P3 |

### C5. Workflow for Adding an Animation

1. **Write rules first:** trigger, hardware success condition (ACK, timeout), stop condition.
2. **Add a card to GUI Motion Spec:** motion table (element, property, value, duration, easing, loop), behavior, Reduce Motion / Remove animations fallback, cross-platform implementation notes, plus a working demo.
3. **Annotate in Figma GUI:** one-line UI behavior note + link to the corresponding tab in Motion Spec.
4. **Engineering implements** using shared constants (`X1`) and native APIs per platform.
5. **QA:** screen-record and compare against the demo, test on low-end Android devices, test with Reduce Motion / Remove animations enabled, and measure hitches.

## Part D — Challenges and Trade-offs

### D1. Challenges Specific to an Outdoor Camera App

| Challenge | Why It Matters | Mitigation |
| --- | --- | --- |
| **User is riding** | Each glance ≤ 2 s; animations that require "watching to the end" are dangerous | Static, self-explanatory final states; in Live View use ≤ 200 ms transitions only, zero decorative motion |
| **BLE / Wi-Fi latency** | Camera responses can take hundreds of ms to several seconds, or drop | Never report success before ACK; show an intermediate "sending" state after 300 ms; include timeout and error states |
| **Battery and thermals** | Live View video decoding + Wi-Fi + max outdoor brightness already heats the device | Loops are always time-bounded; stop animations when off-screen or backgrounded; never animate blur/shadow; respect Battery Saver / Low Power Mode |
| **Outdoor sunlight** | Low-opacity motion is nearly invisible in direct sun | Primary signals rely on shape, icon, and text; opacity is secondary only |
| **Two native codebases** | Every animation is built twice and can drift | Shared constants (`X1`); spec records both values and intent; accept OS physics where non-configurable (e.g., iOS paging cannot be forced to 275 ms) |
| **Minimum OS versions** | iOS 16 lacks `symbolEffect`, `.sensoryFeedback` (iOS 17), and zoom transition (iOS 18); Android 11 lacks stretch overscroll and predictive back | Every animation spec documents a fallback for older OS versions |
| **Low-end Android devices** | Large thumbnail grids + item animations easily drop frames | Animate transform/opacity only; disable item animations during batch list updates; profile on real hardware |
| **Accessibility** | Every animation needs two fallbacks (Reduce Motion, Remove animations) | Enforce in the spec template (already done for `A1–A8`) |
| **Inconsistent haptics** | Many Android devices have weak or "buzzy" motors; handlebar mounts mask vibration | Haptics are secondary only; use system constants, never custom waveforms |
| **QA and maintenance** | Hard to verify durations by eye; automated tests typically disable animations | Motion Spec demo serves as the reference; review using 60 / 120 fps screen recordings |

### D2. Key Trade-offs

| Choice | Option A | Option B | Recommendation |
| --- | --- | --- | --- |
| Optimistic vs. confirmed feedback | Optimistic: feels fast, but can "lie" if the camera didn't record | Confirmed: always accurate, but slower | **Confirmed** for all hardware commands (REC, delete, firmware); optimistic only for local actions (selection, filter) |
| Native code vs. Lottie / Rive | Native: crisp at every density, interruptible, zero bundle bloat | Lottie / Rive: designer-authored, fast for complex illustrations, adds runtime and asset size | **Native** for UI; Lottie / Rive strictly for illustrations |
| Spring vs. tween | Spring: natural, preserves finger velocity | Tween: fixed values, easy to spec and QA | **Tween** for state transitions (already in use); consider springs later only for drag gestures |
| More animation vs. less animation | More: feels premium | Less: fast, fewer bugs, less battery drain | **Less, but in the right places:** focus on P1, validate, then expand |
| Cross-OS uniformity vs. platform-native | Uniform: one spec, easy QA | Native: matches user muscle memory | Unify **values**, keep **gestures and physics** native |

## Part E — Formats and Techniques for Smooth, Crisp Animation

### E1. Choosing the Right Format

| Animation Type | Recommended Format | Why | Avoid |
| --- | --- | --- | --- |
| UI state transitions (fade, size, color, position, halo, skeleton) — ~80% of needs | **Native code**: Compose (`animate*AsState`, `updateTransition`, `rememberInfiniteTransition`), SwiftUI (`withAnimation`, `TimelineView`, `.transition`) | Vector rendering at exact screen density, interruptible, reads app state directly, zero bundle overhead | Exporting video or Lottie for tasks code can handle |
| Icon morphs (Play ↔ Pause, REC, check, download → complete) | Android: **AnimatedVectorDrawable** (or path animation in Compose). iOS: **SF Symbols** effects (iOS 17+) for system icons; custom icons use SwiftUI `Shape` with `animatableData` or `trim` | AVD runs on RenderThread so it stays smooth when the main thread is busy; vector-crisp at any size | GIF, PNG sequences for icons |
| Illustrations: empty states, onboarding, camera mounting guides | **dotLottie (`.lottie`)** via `lottie-android` / `lottie-ios` | Vector, zip-compressed smaller than JSON; Lottie iOS 4.x defaults to the Core Animation engine (off main thread); Figma Motion exports Lottie directly | Embedded raster images in Lottie; deeply nested masks/mattes; After Effects expressions |
| Multi-state interactive illustrations (e.g., bike diagram reacting to each camera's status) | **Rive (`.riv`)** with state machine | Single file holds multiple states and transitions; often smaller than equivalent Lottie | Using Rive for a simple one-off animation (adds runtime size and tool learning curve) |
| Real camera footage (feature showcase, night vision) | **MP4 H.264 / HEVC video**, muted, looped | Hardware-decoded, much lighter than image sequences | GIF |
| When raster sequences are unavoidable | Animated WebP (Android) / APNG (iOS), exported at `@3x` | 8-bit alpha avoids jagged edges | **GIF**: 256-color limit, 1-bit alpha causes jagged edges and dark-mode banding, large file size |

### E2. Rules for Crisp, Aliasing-Free Rendering

1. **Stay vector until the final frame.** Never pre-render to bitmap and scale up.
2. **Animate actual dimensions instead of scaling the layer** when thin strokes or text are involved. Scaling a rasterized layer blurs and thickens strokes. Halos `A6` / `A8` do this right: they animate radius while keeping stroke width at 2.
3. **Settle on integer `dp` / `pt` values.** Subpixel positions during motion are fine; resting states must snap to the pixel grid so 1–2 px strokes stay sharp.
4. **Fade groups as a single unit.** Fading overlapping elements individually creates dark/light artifacts in the overlap; use `graphicsLayer { alpha }` (Compose) or `.compositingGroup()` (SwiftUI).
5. **Avoid animating large blurs and shadows.** Expensive on GPU and causes banding on the app's dark-only backgrounds; if dark gradients are needed, add dithering.
6. **Export any raster assets at highest density:** `@3x` (iOS), `xxxhdpi` (Android), decoded at display size — already applied to `A7` onboarding images.
7. **Icon morphs require compatible paths:** both shapes must have the same point count and command order; when exporting SVGs from Figma, redraw both states from the same base path.

### E3. Rules for Zero Jank

1. **Time-based, not frame-based.** 60 Hz and 120 Hz devices must produce identical durations.
2. **120 Hz support:** iOS declares `CADisableMinimumFrameDurationOnPhone = YES` in `Info.plist` and uses `preferredFrameRateRange` for custom `CADisplayLink` drawing; Android / Compose adapts to display refresh rate automatically.
3. **Keep the main thread free:** Compose reads animation values inside `graphicsLayer` / `drawBehind` / `offset` lambdas; never decode images or parse Lottie mid-transition—preload ahead of time.
4. **Stop when invisible:** cancel loops when items scroll off-screen, when screens are covered, or when the app is backgrounded.
5. **Measure, don't guess:** Android uses Macrobenchmark `FrameTimingMetric` / Profile GPU Rendering; iOS uses Instruments → Animation Hitches. Apple's target benchmark: hitch time ratio under 5 ms/s.
6. **Test on low-end real hardware** while Live View is running—this is the app's heaviest workload.

### E4. Handoff from Figma

- Figma is the source of truth for values and annotations; GUI Motion Spec is where real motion is previewed. Engineers read numbers from Motion Spec, not by measuring Figma prototypes.
- For Lottie illustrations: author in Figma Motion or After Effects, export `.lottie`, and test in LottieFiles preview on both Android and iOS before handoff (some features are unsupported on one of the two runtimes).

## Part F — Proposed Roadmap and Open Questions

*(Diagram: Impact × Effort matrix · 21 proposed items — see the Google Doc.)*

Most P1 items are inexpensive because they build on existing `A6` and `C-01` code; `D4` and `G1` cost more because they wire into real camera progress streams. `G3` (shared element Gallery → Player) is high-value but highest-effort, and iOS 16–17 falls back to default push.

### Three-Phase Roadmap

| Phase | Scope | Deliverables | Definition of Done |
| --- | --- | --- | --- |
| 1 — Foundation | `X1` duration token table, `X2` haptic map | New section in Motion Spec; shared engineering constants | Both platforms use the same token names |
| 2 — Hardware State (P1) | `D1`, `D2`, `D3`, `D4`, `G1` | Spec cards + demos in Motion Spec, linked Figma annotations | Tested on real hardware with camera, including slow ACKs and mid-operation disconnects |
| 3 — Continuity, then Polish (P2 → P3) | `D5–D7`, `G2–G5`, `X3`; followed by `D8`, `D9`, `G6`, `M1`, `M2`, `X4` | Same as Phase 2 | Hitch ratio measured on low-end Android while Live View is active |

### Open Questions for PO and Engineering

1. Is the official minimum OS version iOS 16 / Android 11? This determines whether `symbolEffect`, `.sensoryFeedback`, and zoom transitions are available.
2. Does camera firmware return dedicated ACKs for start/stop recording, and percentage progress for file downloads and firmware updates? If not, `D1`, `D4`, and `G1` must fall back to indeterminate states.
3. Will the app use haptics, and do we need a toggle to disable them in More?
4. Is the team okay adding the Lottie runtime (and Rive if needed)? If not, `G6` and illustrations remain static images.
5. Does Live View run at 120 Hz, or is it capped at 60 Hz to reduce heat? Affects `D1` and animations overlaid on video.
6. Should `G3` ship on Android first while iOS keeps default push until minimum iOS is bumped to 18?

## References

**Project:** Figma GUI "03. GUI v1.0.1" (Devices, Gallery, More, Layouts and Components) · [GUI Motion Spec](https://claude.ai/artifact/4pLf8pduwk2YbrmLr7BfCP) (`C-01`, `A1–A8`).

**Principles and Duration**

- Dan Saffer, *Microinteractions: Designing with Details* (O'Reilly, 2013) — trigger / rules / feedback / loops & modes model.
- [NN/g — Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/)
- [NN/g — Progress Indicators](https://www.nngroup.com/articles/progress-indicators/)
- [NN/g — Empty State Interface Design](https://www.nngroup.com/articles/empty-state-interface-design/)
- [Apple HIG — Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Material Design 3 — Motion](https://m3.material.io/styles/motion/overview)

**Haptics**

- [Apple HIG — Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- [Android — Haptics design principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles)

**Platform Implementation**

- [Jetpack Compose — Animations](https://developer.android.com/develop/ui/compose/animation/introduction)
- [Android — Animate drawable graphics (AnimatedVectorDrawable)](https://developer.android.com/develop/ui/views/animations/drawable-animation)
- [Apple — SF Symbols](https://developer.apple.com/sf-symbols/) · [SymbolEffect](https://developer.apple.com/documentation/symbols/symboleffect)
- [Apple — Optimizing ProMotion refresh rates for iPhone 13 Pro and iPad Pro](https://developer.apple.com/documentation/quartzcore/optimizing-promotion-refresh-rates-for-iphone-13-pro-and-ipad-pro)
- [Create with Swift — Supporting reduced motion preferences in SwiftUI](https://www.createwithswift.com/ensure-visual-accessibility-supporting-reduced-motion-preferences-in-swiftui/)

**Formats**

- [Callstack — Lottie vs Rive: optimizing mobile app animation](https://callstack.com/blog/lottie-vs-rive-optimizing-mobile-app-animation)
- [lottie-ios — Core Animation rendering engine (discussion #1627)](https://github.com/airbnb/lottie-ios/discussions/1627) · [lottie-ios releases](https://github.com/airbnb/lottie-ios/releases) · [lottie-android releases](https://github.com/airbnb/lottie-android/releases)
- [Rive — Runtime sizes](https://rive.app/docs/runtimes/runtime-sizes)
- [LottieFiles — Figma Motion export](https://docs.lottiefiles.com/en/integrations/figma/04_figma-to-lottie/figma-motion-export)

**Accessibility and Safety**

- [WCAG 2.2 — Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [App Store Connect — Reduced Motion evaluation criteria](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria)
- [US DOT — Guidelines to minimize in-vehicle distractions](https://www.transportation.gov/briefing-room/us-dot-releases-guidelines-minimize-vehicle-distractions)

Note: Material 3 Expressive's spring motion system and Apple's hitch time ratio target are cited from known official documentation; the M3 page was not directly accessible during this research pass and should be re-verified before locking spring values.
