# Material Design 3: Layout, Spacing & Motion Reference (Android / Jetpack Compose)

> **Scope:** Canonical token-oriented reference for Material Design 3 (M3) 4dp/8dp spatial grids, Window Size Classes, touch target minimums (`48×48dp`), edge-to-edge `WindowInsets`, gesture exclusion, M3 duration/easing tokens, M3 Expressive spring physics, and `ANIMATOR_DURATION_SCALE` / reduced motion.

---

## 1. Spatial Grid & Window Size Classes

### 1.1 4dp / 8dp Spatial Grid
- **Base unit:** **`4dp`** for micro-spacing, icon alignment, component internal padding, and small gaps (`4dp`, `8dp`, `12dp`).
- **Primary rhythm:** **`8dp`** increments (`8dp`, `16dp`, `24dp`, `32dp`, `48dp`, `64dp`) for layout spacing, section gaps, and component dimensions.

### 1.2 Window Size Classes (Breakpoints)
M3 classifies viewport width into canonical breakpoints (`androidx.compose.material3.windowsizeclass` / `currentWindowAdaptiveInfo()`):

| Window Width Class | Breakpoint (`dp`) | Columns | Outer Margins | Gutter / Pane Spacing | Typical Devices & Navigation Pattern |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Compact** | `< 600.dp` | `4` | `16.dp` | `16.dp` | Phones (portrait); `NavigationBar` (bottom) |
| **Medium** | `600.dp – 839.dp` | `8` | `24.dp` | `24.dp` | Foldables (unfolded portrait), small tablets; `NavigationRail` |
| **Expanded** | `≥ 840.dp` *(up to `1199.dp`)* | `12` | `24.dp` | `24.dp` | Tablets (landscape), desktops; `NavigationRail` / `PermanentNavigationDrawer` |
| **Large / Extra-Large** *(M3 Adaptive)* | `1200.dp – 1599.dp` / `≥ 1600.dp` | `12+` | `24.dp` | `24.dp` | Large tablets, desktop windows; multi-pane supporting/list-detail |

---

## 2. Touch Targets & `minimumInteractiveComponentSize`

- **Minimum interactive target:** **`48 × 48 dp`** (regardless of visual icon or control size, such as a `24dp` icon or `18dp` checkbox).
- **Spacing between adjacent targets:** Maintain at least `8.dp` visual separation when targets sit side-by-side to prevent accidental taps.
- **Compose `Modifier.minimumInteractiveComponentSize()`:**
  - Built into all standard M3 interactive components (`IconButton`, `Checkbox`, `RadioButton`, `Switch`, `Slider`, etc.).
  - Reserves at least `48.dp × 48.dp` in the layout measurement and centers the smaller visual element inside it.
  - **Ordering rule:** Apply `Modifier.minimumInteractiveComponentSize()` **before** padding or visual size modifiers on custom clickable composables.

```kotlin
Box(
    modifier = Modifier
        .minimumInteractiveComponentSize() // Reserves 48x48dp touch area
        .clickable(onClick = onAction)
        .size(24.dp),                      // Visual size remains 24x24dp
)
```

---

## 3. Edge-to-Edge & `WindowInsets`

On Android 15+ (SDK 35+), edge-to-edge rendering is enforced by default. Apps draw behind system bars and apply `WindowInsets` to keep interactive content and text clear of system chrome.

### 3.1 Core `WindowInsets` Tokens in Compose

| Compose `WindowInsets` | Covered System Area | Typical Usage |
| :--- | :--- | :--- |
| `WindowInsets.statusBars` | Top status bar (clock, notifications) | Top app bars, full-bleed headers |
| `WindowInsets.navigationBars` | Bottom gesture bar or 3-button nav bar | Bottom bars, FABs, scrollable list bottom padding |
| `WindowInsets.ime` | On-screen software keyboard | Forms, chat inputs (`imePadding()`), bottom sheets |
| `WindowInsets.displayCutout` | Camera punch-holes, notches, waterfall edges | Landscape / full-screen content |
| `WindowInsets.systemBars` | Union of `statusBars` + `navigationBars` | General system chrome clearance |
| `WindowInsets.safeDrawing` | Union of `systemBars` + `displayCutout` + `ime` | Ensuring interactive UI is never obscured |

### 3.2 `Scaffold` & `setSystemGestureExclusionRects`
- **`Scaffold`:** Automatically passes `contentWindowInsets` (`WindowInsets.systemBars`) via `innerPadding` to the body content. Always apply `Modifier.padding(innerPadding)` (or `consumeWindowInsets(innerPadding)`) to the root content container.
- **`setSystemGestureExclusionRects` (Android 10+ / API 29+):**
  - Edge-to-edge gesture navigation reserves the left and right screen edges for the system **Back** swipe.
  - For interactive horizontal controls near screen edges (`Slider`, horizontal carousels, custom scrubbers), use `Modifier.systemGestureExclusion()` in Compose (which wraps `View.setSystemGestureExclusionRects`) so horizontal drags are not hijacked by the system back gesture.
  - *Constraint:* Android caps system gesture exclusion to **`200dp` vertically per edge**; apply it strictly to the interactive control bounds, never to the entire screen.

---

## 4. Motion Tokens, Easing Curves & Spring Physics

Material Design 3 provides **two complementary motion frameworks**:
1. **Physics / Spring System (M3 Expressive — Current Standard):** Preferred for interactive, interruptible, velocity-preserving motion.
2. **Duration & Easing Tokens (Legacy / Transitional):** Used for deterministic timing, crossfades, and non-spring property animations.

### 4.1 Legacy Duration Tokens (`md.sys.motion.duration.*`)

| Token | Duration (`ms`) | Recommended Usage |
| :--- | :---: | :--- |
| `short1` | `50 ms` | Micro-feedback, state layer fades |
| `short2` | `100 ms` | Small icon/selection transitions |
| `short3` | `150 ms` | Small component state changes (checkbox, switch) |
| `short4` | `200 ms` | Exiting elements, compact component transitions |
| `medium1` | `250 ms` | Medium area enter/expand transitions |
| `medium2` | `300 ms` | Standard component transitions, dialogs |
| `medium3` | `350 ms` | Medium container transforms |
| `medium4` | `400 ms` | Emphasized decelerate (entering screen) |
| `long1` | `450 ms` | Large container transforms |
| `long2` | `500 ms` | Emphasized full-screen / large-area transitions |
| `long3` | `550 ms` | Complex multi-element choreography |
| `long4` | `600 ms` | Large shared-axis / sheet transitions |
| `extraLong1` | `700 ms` | Rare ambient or multi-stage transitions |
| `extraLong2` | `800 ms` | Ambient background / onboarding choreography |
| `extraLong3` | `900 ms` | Extended ambient transitions |
| `extraLong4` | `1000 ms` | Maximum M3 ambient duration |

### 4.2 Easing Curves (`md.sys.motion.easing.*`)

| Token | Cubic Bezier | Compose `Easing` / Usage |
| :--- | :--- | :--- |
| `emphasized` | `(0.2, 0.0, 0.0, 1.0)` | Default expressive motion that starts fast and settles smoothly |
| `emphasizedDecelerate` | `(0.05, 0.7, 0.1, 1.0)` | Elements **entering** the screen (e.g., `400ms`) |
| `emphasizedAccelerate` | `(0.3, 0.0, 0.8, 0.15)` | Elements **exiting** the screen (e.g., `200ms`) |
| `standard` | `(0.2, 0.0, 0.0, 1.0)` | Functional, neutral transitions on-screen (e.g., `300ms`) |
| `standardDecelerate` | `(0.0, 0.0, 0.0, 1.0)` | Functional enter |
| `standardAccelerate` | `(0.3, 0.0, 1.0, 1.0)` | Functional exit |
| `linear` | `(0.0, 0.0, 1.0, 1.0)` | `LinearEasing` — continuous progress indicators, rotation |

### 4.3 M3 Expressive Spring Physics (`MotionScheme`)
M3 Expressive categorizes springs into **Spatial** (position, size, bounds) and **Effects** (color, opacity, fades) across **Fast**, **Default**, and **Slow** speeds, under two schemes:
- **Expressive Scheme (Default):** Slight overshoot/bounce for lively, tactile feedback.
- **Standard Scheme:** Minimal/no bounce (`dampingRatio ≈ 1.0f` for effects, `0.9f` for spatial) for functional UI.

| Spring Category | Example Damping Ratio | Example Stiffness | Typical Component Usage |
| :--- | :---: | :---: | :--- |
| **Fast Spatial** | `0.6f` (Expressive) | `800f` | `Switch`, `Button` press, small toggles |
| **Default Spatial** | `0.8f` (Expressive) | `380f` | `ModalBottomSheet`, `DropdownMenu`, `NavigationBar` |
| **Slow Spatial** | `0.8f` (Expressive) | `200f` | Full-screen transitions, large container transforms |
| **Effects (Fast/Default/Slow)** | `1.0f` (Critically damped) | `3800f` / `1600f` / `800f` | Opacity fades, color transitions (never bounce) |

### 4.4 `ANIMATOR_DURATION_SCALE` & Reduced Motion
- **System setting:** `Settings.Global.ANIMATOR_DURATION_SCALE` (readable via `ValueAnimator.getDurationScale()` or `Settings.Global.getFloat(contentResolver, ANIMATOR_DURATION_SCALE, 1f)`). When set to `0.0f` (e.g., "Remove animations" in Accessibility settings or Developer Options), Compose's built-in animation APIs (`animate*AsState`, `AnimatedVisibility`, `Transition`) automatically snap to end states.
- **Reduced motion in Compose:** Use `LocalReduceMotion.current` (from `androidx.compose.foundation.LocalReduceMotion`) to detect when reduced motion is active and replace spatial translations/bounces with simple crossfades or instant state changes.

---

## 5. Official Sources

- Material Design 3 Layout & Window Size Classes: https://m3.material.io/foundations/layout/applying-layout/window-size-classes
- Material Design 3 Motion Overview & Physics: https://m3.material.io/styles/motion/overview
- Material Design 3 Easing & Duration Tokens: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- Jetpack Compose Adaptive Layouts: https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes
- Jetpack Compose `WindowInsets` & Edge-to-Edge: https://developer.android.com/develop/ui/compose/layouts/insets
- Jetpack Compose Accessibility Touch Targets (`minimumInteractiveComponentSize`): https://developer.android.com/develop/ui/compose/accessibility/key-steps#minimum-touch-target
- Android Gesture Exclusion (`setSystemGestureExclusionRects`): https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav#conflicting-gestures
