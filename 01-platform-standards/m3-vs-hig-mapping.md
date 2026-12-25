# Material Design 3 (Android) vs. Apple HIG (iOS) — Cross-Platform Mapping Matrix

> **System:** **Antifragile Design System** (`namespace: antifragile`, code prefix `Af`, e.g., `AfTheme`, `AfColors`, `AfTypography`)  
> **Strategy:** **Selective, Adaptive Cross-Platform Parity (Approach 3)** — shared semantic token names and component architecture across Android (Jetpack Compose) and iOS (SwiftUI), with deliberate platform-native values and component classifications (`Shared` / `Adapted` / `Native`).
>
> **Canonical Platform Sources:**
> - Android / M3: [m3-color-and-elevation.md](material-3-android/m3-color-and-elevation.md) · [m3-typography-and-scaling.md](material-3-android/m3-typography-and-scaling.md) · [m3-layout-spacing-motion.md](material-3-android/m3-layout-spacing-motion.md) · [m3-components-and-a11y.md](material-3-android/m3-components-and-a11y.md)
> - iOS / HIG: [hig-color-and-materials.md](hig-ios/hig-color-and-materials.md) · [hig-typography-and-dynamic-type.md](hig-ios/hig-typography-and-dynamic-type.md) · [hig-layout-safe-area-motion.md](hig-ios/hig-layout-safe-area-motion.md) · [hig-components-and-a11y.md](hig-ios/hig-components-and-a11y.md)

---

## 1. Color & Surface Token Mapping

All components bind **only** semantic `Theme` tokens (`antifragile` namespace). `brand/*` tokens remain isolated from functional status roles (`error`, `warning`, `success`, `info`) to support multi-brand theming without renaming semantic slots.

| Antifragile Semantic Token (JSON / Figma) | Code Syntax (`camelCase`) | Android M3 (`ColorScheme` / `Extended`) | iOS HIG (`UIKit` / `SwiftUI`) | Parity Decision |
| :--- | :--- | :--- | :--- | :--- |
| `surface-container-lowest` | `surfaceContainerLowest` | `surfaceContainerLowest` (Light N-100 / Dark N-4) | `systemBackground` (base) | **Shared** (tonal steps) |
| `surface` | `surface` | `surface` (Light N-98 / Dark N-6) | `systemBackground` / `systemGroupedBackground` | **Shared** |
| `surface-container-low` | `surfaceContainerLow` | `surfaceContainerLow` (Light N-96 / Dark N-10) | `secondarySystemBackground` | **Shared** |
| `surface-container` | `surfaceContainer` | `surfaceContainer` (Light N-94 / Dark N-12) | `secondarySystemBackground` (elevated) / `.regularMaterial` | **Adapted** (iOS may use Material for floating chrome) |
| `surface-container-high` | `surfaceContainerHigh` | `surfaceContainerHigh` (Light N-92 / Dark N-17) | `tertiarySystemBackground` (elevated) | **Shared** |
| `surface-container-highest` | `surfaceContainerHighest` | `surfaceContainerHighest` (Light N-90 / Dark N-22) | `tertiarySystemBackground` / input fill | **Shared** |
| `on-surface` | `onSurface` | `onSurface` | `.primary` (`label`) | **Shared** |
| `on-surface-variant` | `onSurfaceVariant` | `onSurfaceVariant` | `.secondary` (`secondaryLabel`) | **Shared** |
| `on-surface-muted` | `onSurfaceMuted` | `ExtendedColors.onSurfaceMuted` | `tertiaryLabel` | **Shared** |
| `surface-disabled` / `on-surface-disabled` | `surfaceDisabled` / `onSurfaceDisabled` | Solid tokens (avoid opacity hacks) | Solid tokens (avoid opacity hacks) | **Shared** (predictable contrast) |
| `outline` | `outline` | `outline` (≥ 3:1 control border) | High-contrast border / `opaqueSeparator` | **Shared** (WCAG 1.4.11 ≥ 3:1) |
| `outline-variant` | `outlineVariant` | `outlineVariant` (decorative divider) | `separator` (`Divider()`) | **Shared** |
| `primary` / `on-primary` | `primary` / `onPrimary` | `primary` / `onPrimary` | `.tint` (`AccentColor`) / foreground | **Shared** |
| `primary-container` / `on-primary-container` | `primaryContainer` / `onPrimaryContainer` | `primaryContainer` / `onPrimaryContainer` | Tinted subtle container | **Shared** |
| `error` / `on-error` / `error-container` | `error` / `onError` / `errorContainer` | `error` / `onError` / `errorContainer` | `systemRed` + semantic container | **Shared** |
| `warning` / `success` / `info` | `warning` / `success` / `info` | `AfExtendedColors` (`CompositionLocal`) | `systemOrange` / `systemGreen` / `systemBlue` (mapped in `AfTheme`) | **Shared** |
| `inverse-surface` / `inverse-on-surface` | `inverseSurface` / `inverseOnSurface` | `inverseSurface` / `inverseOnSurface` | High-contrast inverted toast/tooltip surface | **Shared** |
| `scrim` / `surface-translucent` | `scrim` / `surfaceTranslucent` | `scrim` (`#000000` @ 32–56%) | Dimmed modal backdrop / `.thickMaterial` | **Adapted** |
| `focus-ring` | `focusRing` | `primary` (high-visibility focus indicator) | Focus ring / `.tint` | **Shared** |
| `brand-default` / `brand-deep` | `brandDefault` / `brandDeep` | `AfBrandColors` (swappable per app) | `AfBrandColors` (swappable per app) | **Shared** (isolated multi-brand) |

### Elevation & State Layer Alignment
- **Light Mode Elevation:** Combine tonal surface container steps with subtle shadows on floating surfaces (`ModalBottomSheet`, `DropdownMenu`, `AlertDialog`).
- **Dark Mode Elevation:** Express hierarchy primarily via **tonal surface steps** (`surface` → `surface-container-high`) on Android and **Elevated Dark** surfaces / Materials on iOS—never rely on drop shadows alone in Dark Mode.
- **State Layers:** Standardize M3 opacities (`8%` hover, `10%` focus/pressed, `16%` dragged) using `on-*` color overlays or pre-composited solid pressed tokens; verify all composited interactive states meet **≥ 3:1** contrast (WCAG 1.4.11).

---

## 2. Typography Scale Mapping (≤ 2pt Delta Rule)

**Approach 3 Policy:** Share semantic role names across both OSes, use native system typefaces (**Roboto + Noto Sans KR** on Android; **SF Pro + Apple SD Gothic Neo** on iOS), and allow **≤ 2pt delta** per role so iOS aligns naturally with Apple HIG defaults while preserving layout parity.

| Antifragile Semantic Role | Code Syntax | Android M3 (`sp` / LH / Weight) | iOS HIG Equivalent (`pt` / LH / Weight) | Delta | Scaling Behavior |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `display-large` | `displayLarge` | `57sp` / `64` / Regular | Custom Display (`57pt` / `64` / Regular) | `0` | Android nonlinear / iOS `@ScaledMetric` |
| `display-medium` | `displayMedium` | `45sp` / `52` / Regular | Custom Display (`45pt` / `52` / Regular) | `0` | Android nonlinear / iOS `@ScaledMetric` |
| `display-small` | `displaySmall` | `36sp` / `44` / Regular | `.largeTitle` (`34pt` / `41` / Regular) | `-2pt` | Native OS scaling |
| `headline-large` | `headlineLarge` | `32sp` / `40` / Regular | `.largeTitle` / `32pt` (`32pt` / `39`) | `0` | Native OS scaling |
| `headline-medium` | `headlineMedium` | `28sp` / `36` / Regular | `.title` (`title1`: `28pt` / `34` / Regular) | `0` | Native OS scaling |
| `headline-small` | `headlineSmall` | `24sp` / `32` / Regular | `.title2` (`22pt` / `28` / Regular) | `-2pt` | Native OS scaling |
| `title-large` | `titleLarge` | `22sp` / `28` / Regular | `.title2` (`22pt` / `28`) or `.title3` (`20pt` / `25`) | `0 to -2pt` | Native OS scaling |
| `title-medium` | `titleMedium` | `16sp` / `24` / Medium | `.headline` (`17pt` / `22` / Semibold) | `+1pt` | Native OS scaling |
| `title-small` | `titleSmall` | `14sp` / `20` / Medium | `.subheadline` (`15pt` / `20` / Medium) | `+1pt` | Native OS scaling |
| `body-large` | `bodyLarge` | `16sp` / `24` / Regular | `.body` (`17pt` / `25` / Regular) | `+1pt` | Native OS scaling (`1.5×` CJK/VI safe) |
| `body-medium` | `bodyMedium` | `14sp` / `21` / Regular | `.subheadline` (`15pt` / `22` / Regular) | `+1pt` | Native OS scaling (`1.5×` CJK/VI safe) |
| `body-small` | `bodySmall` | `12sp` / `18` / Regular | `.caption` (`caption1`: `12pt` / `18` / Regular) | `0` | Native OS scaling (`1.5×` CJK/VI safe) |
| `label-large` | `labelLarge` | `14sp` / `20` / Medium | `.subheadline` (`15pt` / `20` / Semibold) | `+1pt` | Native OS scaling |
| `label-medium` | `labelMedium` | `12sp` / `16` / Medium | `.caption` (`12pt` / `16` / Medium) | `0` | Native OS scaling |
| `label-small` | `labelSmall` | `11sp` / `16` / Medium | `.caption2` (`11pt` / `16` / Medium) | `0` | Floor ≥ `11px` at `0.85×` |

### Cross-Platform Typography Rules
- **Figma Modes:** Do **not** encode `Android` vs. `iOS` as Figma Typography modes; map platform differences through **Code Syntax** + DTCG `2025.10` Resolver so Figma modes stay `≤ 4/10` (scale/brand only).
- **CJK / Hangul:** Target `1.4×–1.5×` body line-height and avoid tight negative tracking on Hangul (`Noto Sans KR` / `Apple SD Gothic Neo`).
- **Layout Resilience:** Never use fixed container heights on text components; enforce `Hug` + `minHeight` (`Modifier.defaultMinSize` / `.frame(minHeight:)`) and test at **200% (Android)** and **`AX5` (iOS)**.

---

## 3. Spacing, Touch Targets & Safe Area Mapping

| Dimension | Antifragile Standard | Android (Compose M3) | iOS (SwiftUI / HIG) | Parity Decision |
| :--- | :--- | :--- | :--- | :--- |
| **Base Spatial Grid** | 4/8dp (`space-0` – `space-48`) | `dp` (4dp micro / 8dp macro) | `pt` (4pt micro / 8pt macro) | **Shared** |
| **Screen Margin** | `space-16` (compact) / `space-24` (expanded) | `16.dp` Compact / `24.dp` Medium+ | `16pt` Compact / `20pt` Regular | **Adapted** |
| **Min Touch Target** | **`48×48`** (`56` optional outdoor) | `48.dp` (`minimumInteractiveComponentSize`) | `48pt` (exceeds HIG `44pt` minimum) | **Shared** (adopt stricter Android `48` floor on both OSes) |
| **Top/Bottom Safe Area** | Mandatory inset-aware chrome | `WindowInsets.systemBars`, `displayCutout`, `ime` | `.safeAreaInset`, Status Bar, Dynamic Island, Home Indicator | **Native** |
| **Edge Gesture Exclusion** | Protect horizontal edge drags (sliders/carousels) | `Modifier.systemGestureExclusion()` (`setSystemGestureExclusionRects`) | Standard scroll/drag prioritization away from edge back-swipe | **Native** |

---

## 4. Motion & Reduced Motion Mapping

| Motion Intent | Antifragile Token | Android (Compose M3) | iOS (SwiftUI / HIG) | Parity Decision |
| :--- | :--- | :--- | :--- | :--- |
| **Fast Micro-Interaction** (toggle, chip, button) | `motion-duration-fast` (`100–150ms`) / `spring-fast` | `short2–short3` / Fast Spatial (`damping 0.6–0.8, stiffness 800`) | `.snappy(duration: 0.25)` | **Adapted** (prefer native springs) |
| **Standard Transition** (sheet, menu, tab) | `motion-duration-medium` (`250–300ms`) / `spring-default` | `medium1–medium2` / Default Spatial (`damping 0.8, stiffness 380`) | `.smooth(duration: 0.35)` | **Adapted** |
| **Emphasized / Full-Screen** | `motion-duration-long` (`400–500ms`) / `spring-slow` | `medium4–long2` / Emphasized Decelerate / Slow Spatial | `.spring(duration: 0.45, bounce: 0.15)` | **Adapted** |
| **Reduced Motion** | `motion-reduced` (instant / short opacity fade) | Respect `Settings.Global.ANIMATOR_DURATION_SCALE == 0f` | Respect `@Environment(\.accessibilityReduceMotion)` | **Native** (mandatory) |

---

## 5. Core Component Classification Matrix (`Shared` / `Adapted` / `Native`)

Every component in `03-components/` MUST declare one of three classifications:
- **`Shared`:** Identical anatomy, tokens, and interaction model across both OSes (custom brand/product UI).
- **`Adapted`:** Shared semantic API and anatomy, adapted to each OS's typography, spacing, and tactile feel.
- **`Native`:** Delegated directly to OS-provided controls for built-in accessibility, haptics, and user familiarity.

| Component | Classification | Android (Compose M3) | iOS (SwiftUI / HIG) | Rationale |
| :--- | :---: | :--- | :--- | :--- |
| **Button** (Filled, Tonal, Outlined, Text) | `Adapted` | `Button`, `FilledTonalButton`, `OutlinedButton`, `TextButton` | Custom `ButtonStyle` backed by `AfTheme` | Shared roles/states; OS font & press feel |
| **Icon Button / FAB** | `Adapted` | `IconButton`, `FloatingActionButton` | `Button` with `48×48pt` hit area / floating action | Shared `48` target; iOS avoids M3 FAB unless product-specific |
| **Text Field / Input** | `Adapted` | `OutlinedTextField` / `FilledTextField` | Custom `TextField` / `SecureField` wrapper | Shared label/helper/error anatomy; native keyboard & autofill |
| **Selection Controls** (Switch, Checkbox, Radio) | `Adapted` / `Native` | `Switch`, `Checkbox`, `RadioButton` | `Toggle(.switch)`, custom Checkbox/Radio or checkmark `List` | Prefer native `Switch`/`Toggle`; share semantic states |
| **Top App Bar / Navigation Bar** | `Adapted` / `Native` | `TopAppBar`, `CenterAlignedTopAppBar` | `NavigationStack` + `.toolbar` (Liquid Glass / large title) | Respect OS back-gesture and title alignment conventions |
| **Bottom Navigation / Tab Bar** | `Native` / `Adapted` | `NavigationBar` (active pill indicator) | `TabView` (native tab bar + vibrancy/glass) | Strongest OS familiarity signal |
| **Tabs / Segmented Control** | `Adapted` | `PrimaryTabRow`, `SingleChoiceSegmentedButtonRow` | `Picker(.segmented)` / custom underline tabs | Shared state model; native segmented look on iOS |
| **List / List Item** | `Adapted` | `ListItem` (1–3 lines, `minHeight` `56–88dp`) | `List` / `AfListRow` (`insetGrouped` when native) | Shared slots; OS divider & disclosure chevron norms |
| **Bottom Sheet** | `Adapted` | `ModalBottomSheet` (drag handle, `corner-large`) | `.sheet` + `.presentationDetents` | Shared content anatomy; native drag physics |
| **Dialog / Confirmation** | `Adapted` | `AlertDialog` | `.alert` / `.confirmationDialog` (or custom modal when complex) | Use `Native` for simple system confirmations; `Adapted` for rich modals |
| **OS Alert / Permission / Share Sheet / Date Picker** | `Native` | System dialogs / `DatePicker` / Android Sharesheet | `.alert`, `ShareLink`, native wheel/graphical `DatePicker` | Built-in accessibility & OS trust |
| **Toast / Snackbar** | `Adapted` | `Snackbar` (`inverseSurface`, auto-pause on TalkBack) | Custom top/bottom toast overlay (VoiceOver announcement) | Shared token pairing; OS announcement APIs |
| **Slider / Media Seekbar** | `Shared` / `Adapted` | `Slider` + `systemGestureExclusion()` | `Slider` or custom seekbar with `48pt` hit area | Shared media UX; native gesture/a11y hooks |
| **Loading Spinner / Progress / Skeleton** | `Shared` | Custom `AfSpinner` / `LinearProgressIndicator` | Custom `AfSpinner` / `ProgressView` | Consistent brand motion + Reduce Motion fallback |
| **Cards / Badges / Banners / Empty States** | `Shared` | `Card`, `Badge`, custom banners | `AfCard`, `AfBadge`, custom banners | Identical semantic tokens and layout structure |

---

## 6. Runtime Theme API Mapping (`AfTheme`)

Both native platforms expose an identical semantic surface (`AfTheme.colors`, `AfTheme.typography`, `AfTheme.spacing`, `AfTheme.shapes`, `AfTheme.motion`) generated from W3C DTCG `2025.10` `tokens.json`.

| Layer | Android (Jetpack Compose) | iOS (SwiftUI) |
| :--- | :--- | :--- |
| **Theme Wrapper** | `@Composable fun AfTheme(brand: AfBrand, darkTheme: Boolean, content: @Composable () -> Unit)` | `.afTheme(brand: .default)` (`ViewModifier` injecting `Environment`) |
| **Theme Accessor** | `AfTheme.colors.surfaceContainerHigh` (`CompositionLocalProvider`) | `@Environment(\.afTheme) private var theme` → `theme.colors.surfaceContainerHigh` |
| **Extended Custom Roles** | `AfExtendedColors` (`warning`, `success`, `info`, `onSurfaceMuted`, `brandDefault`) via `staticCompositionLocalOf` | `AfColorTokens` struct conforming to `Sendable` / `Equatable` |
| **M3 / HIG Bridge** | Maps core roles into `MaterialTheme(colorScheme = ..., typography = ...)` so standard M3 composables inherit `AfTheme` | Applies `.tint(theme.colors.primary)` & `.preferredColorScheme(...)` so native SwiftUI controls inherit `AfTheme` |
| **Accessibility Hooks** | `Modifier.semantics(mergeDescendants = true)` · `Role` · `heading()` | `.accessibilityElement(children: .combine)` · `.accessibilityLabel` · `.accessibilityAddTraits(.isHeader)` |
