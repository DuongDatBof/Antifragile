# Material Design 3: Color & Elevation Reference (Android / Jetpack Compose)

> **Scope:** Canonical token-oriented reference for Material Design 3 (M3) color architecture, HCT tonal palettes, semantic `ColorScheme` roles, tonal vs. shadow elevation, state layer opacities, and Jetpack Compose theme extension patterns for the Antifragile Design System (`Af` / `antifragile`).

---

## 1. HCT Color Space & Tonal Palettes (`0–100`)

Material Design 3 uses the perceptual **HCT (Hue, Chroma, Tone)** color space instead of HSL/HSV:
- **Hue (`H`):** Color family angle (`0°–360°`).
- **Chroma (`C`):** Colorfulness/saturation, bounded by what is achievable at a given hue and tone.
- **Tone (`T`):** Perceptual lightness (`CIE L*`, `0` = pure black `#000000`, `100` = pure white `#FFFFFF`).

Because Tone corresponds directly to perceptual luminance, **contrast ratios between any two tones in a palette are predictable regardless of hue**:
- A tone difference of **≥ 40** guarantees at least **3:1** contrast (large text, UI components).
- A tone difference of **≥ 50** guarantees at least **4.5:1** contrast (WCAG AA normal text).

### Standard 13-Step Tonal Palette Scale
M3 generates 5 key tonal palettes from a source seed color (**Primary**, **Secondary**, **Tertiary**, **Neutral**, **Neutral Variant**) plus **Error**, each sampled across standard tone stops:

| Tone | Light Theme Usage | Dark Theme Usage |
| :--- | :--- | :--- |
| **`0`** | Pure black (`#000000`), `scrim` | Pure black (`#000000`), `scrim` |
| **`10`** | `on*Container` (high-contrast text on light containers), `onSurface` | `onPrimaryContainer` / `surfaceContainerLow` (N-10) |
| **`20`** | `inverseSurface` (Neutral-20) | `onPrimary`, `onSecondary`, `onTertiary`, `onError`, `surfaceContainerHigh` (N-17/20) |
| **`30`** | `onSurfaceVariant` (NV-30) | `primaryContainer`, `secondaryContainer`, `tertiaryContainer`, `errorContainer`, `outlineVariant` (NV-30) |
| **`40`** | `primary`, `secondary`, `tertiary`, `error` | `inversePrimary` |
| **`50`** | `outline` (NV-50) | Mid-tone reference |
| **`60`** | Mid-tone reference | `outline` (NV-60) |
| **`70`** | Transitional accent | Transitional accent |
| **`80`** | `inversePrimary`, `outlineVariant` (NV-80) | `primary`, `secondary`, `tertiary`, `error`, `onSurfaceVariant` (NV-80) |
| **`87`** | `surfaceDim` (N-87) | — |
| **`90`** | `primaryContainer`, `secondaryContainer`, `tertiaryContainer`, `errorContainer`, `surfaceContainerHighest` (N-90) | `onPrimaryContainer`, `onSecondaryContainer`, `onTertiaryContainer`, `onErrorContainer`, `onSurface` (N-90), `inverseSurface` (N-90) |
| **`92`** | `surfaceContainerHigh` (N-92) | — |
| **`94`** | `surfaceContainer` (N-94) | — |
| **`95`** | `inverseOnSurface` (N-95) | — |
| **`96`** | `surfaceContainerLow` (N-96) | — |
| **`98`** | `surface` (N-98), `surfaceBright` (N-98) | — |
| **`99`** | Near-white legacy surface tint | — |
| **`100`** | `onPrimary`, `onSecondary`, `onTertiary`, `onError`, `surfaceContainerLowest` (N-100) | Pure white (`#FFFFFF`) |

*(Dark theme surface neutral tones additionally use intermediate stops: `4` for `surfaceContainerLowest`, `6` for `surface` / `surfaceDim`, `12` for `surfaceContainer`, `17` for `surfaceContainerHigh`, `22` for `surfaceContainerHighest`, `24` for `surfaceBright`.)*

---

## 2. Complete M3 `ColorScheme` Semantic Roles

Every color role in `androidx.compose.material3.ColorScheme` is a semantic slot decoupled from raw hex values.

### 2.1 Accent & Semantic Status Roles

| Compose `ColorScheme` Property | M3 Token (`md.sys.color.*`) | Light Tone | Dark Tone | Primary Usage |
| :--- | :--- | :---: | :---: | :--- |
| `primary` | `primary` | P-40 | P-80 | High-emphasis fills (Filled `Button`, active `Switch` track, FAB) |
| `onPrimary` | `on-primary` | P-100 | P-20 | Text & icons on `primary` |
| `primaryContainer` | `primary-container` | P-90 | P-30 | Standout tonal fills (`FloatingActionButton`, `FilledTonalButton`, selected nav pill) |
| `onPrimaryContainer` | `on-primary-container` | P-10 / P-30 | P-90 | Text & icons on `primaryContainer` |
| `secondary` | `secondary` | S-40 | S-80 | Less prominent interactive elements (filter chips, secondary toggles) |
| `onSecondary` | `on-secondary` | S-100 | S-20 | Text & icons on `secondary` |
| `secondaryContainer` | `secondary-container` | S-90 | S-30 | Tonal fill for selected `NavigationBarItem` indicator, tonal buttons |
| `onSecondaryContainer` | `on-secondary-container` | S-10 / S-30 | S-90 | Text & icons on `secondaryContainer` |
| `tertiary` | `tertiary` | T-40 | T-80 | Contrasting accents, badges, complementary highlights |
| `onTertiary` | `on-tertiary` | T-100 | T-20 | Text & icons on `tertiary` |
| `tertiaryContainer` | `tertiary-container` | T-90 | T-30 | Tonal container for tertiary accents |
| `onTertiaryContainer` | `on-tertiary-container` | T-10 / T-30 | T-90 | Text & icons on `tertiaryContainer` |
| `error` | `error` | E-40 | E-80 | Validation errors, destructive actions, error outlines |
| `onError` | `on-error` | E-100 | E-20 | Text & icons on `error` |
| `errorContainer` | `error-container` | E-90 | E-30 | Error banner / alert container background |
| `onErrorContainer` | `on-error-container` | E-10 / E-30 | E-90 | Text & icons on `errorContainer` |

### 2.2 Surface, Surface Container & Neutral Roles

M3 replaces legacy opacity-based surface overlays with **explicit Surface Container roles** ordered from lowest to highest visual emphasis:

| Compose `ColorScheme` Property | M3 Token (`md.sys.color.*`) | Light Tone | Dark Tone | Primary Usage |
| :--- | :--- | :---: | :---: | :--- |
| `surface` | `surface` | N-98 | N-6 | Default screen/canvas background |
| `surfaceDim` | `surface-dim` | N-87 | N-6 | Dimmed background behind modal/prominent regions |
| `surfaceBright` | `surface-bright` | N-98 | N-24 | Brightest surface region in both light and dark modes |
| `surfaceContainerLowest` | `surface-container-lowest` | N-100 | N-4 | Lowest-emphasis container (receded canvas, elevated card contrast base) |
| `surfaceContainerLow` | `surface-container-low` | N-96 | N-10 | Low-emphasis containers (`ElevatedCard`, `ModalBottomSheet` base) |
| `surfaceContainer` | `surface-container` | N-94 | N-12 | Default container role (`NavigationBar`, `TopAppBar` scrolled, menus) |
| `surfaceContainerHigh` | `surface-container-high` | N-92 | N-17 | High-emphasis containers (`AlertDialog`, `DatePicker`, search bar) |
| `surfaceContainerHighest` | `surface-container-highest` | N-90 | N-22 | Highest-emphasis containers (`FilledCard`, `TextField` container, `Switch` unchecked track) |
| `onSurface` | `on-surface` | N-10 | N-90 | Primary body text, headings, high-emphasis icons |
| `onSurfaceVariant` | `on-surface-variant` | NV-30 | NV-80 | Secondary text, supporting labels, inactive icons |
| `surfaceVariant` | `surface-variant` | NV-90 | NV-30 | Legacy/transitional variant fill (prefer `surfaceContainerHighest`) |
| `surfaceTint` | `surface-tint` | P-40 | P-80 | Legacy tonal elevation tint color (defaults to `primary`) |

### 2.3 Outline, Inverse & Scrim Roles

| Compose `ColorScheme` Property | M3 Token (`md.sys.color.*`) | Light Tone | Dark Tone | Primary Usage |
| :--- | :--- | :---: | :---: | :--- |
| `outline` | `outline` | NV-50 | NV-60 | Important boundaries (`OutlinedTextField` border, `OutlinedButton` stroke) |
| `outlineVariant` | `outline-variant` | NV-80 | NV-30 | Subtle decorative dividers (`HorizontalDivider`), card outlines |
| `scrim` | `scrim` | N-0 | N-0 | Modal backdrop overlay (typically rendered at `32%` opacity) |
| `inverseSurface` | `inverse-surface` | N-20 | N-90 | Contrasting container for `Snackbar`, `PlainTooltip` |
| `inverseOnSurface` | `inverse-on-surface` | N-95 | N-20 | Text & icons on `inverseSurface` |
| `inversePrimary` | `inverse-primary` | P-80 | P-40 | Action button text on `inverseSurface` (e.g., `Snackbar` action) |

---

## 3. Tonal Elevation vs. Shadow Elevation (Levels `0–5`)

In Material Design 3, **elevation** expresses z-axis hierarchy (`dp`). Unlike Material 2's heavy drop shadows, M3 expresses depth primarily through **tonal surface color shifts** (mapping to `surfaceContainer*` roles) and applies subtle drop shadows only where separation over scrolling/overlapping content is required.

| Elevation Level | Z-Axis (`dp`) | Tonal Surface Mapping | Shadow Usage | Representative M3 Components |
| :---: | :---: | :--- | :--- | :--- |
| **Level 0** | `0.dp` | `surface` / `surfaceContainerHighest` | None | Resting `TopAppBar`, `FilledButton`, `OutlinedButton`, `FilledCard`, `OutlinedCard`, `ListItem`, `TabRow`, `Slider` |
| **Level 1** | `1.dp` | `surfaceContainerLow` | Subtle ambient + key shadow | `ElevatedCard`, `ElevatedButton`, `ElevatedFilterChip`, `ModalBottomSheet`, `ModalNavigationDrawer` |
| **Level 2** | `3.dp` | `surfaceContainer` | Light shadow | Scrolled `TopAppBar`, `NavigationBar`, `DropdownMenu`, `RichTooltip`, `BottomAppBar` |
| **Level 3** | `6.dp` | `surfaceContainerHigh` | Moderate shadow | `FloatingActionButton` (resting), `ExtendedFloatingActionButton`, `AlertDialog`, `DatePicker`, `TimePicker`, `SearchBar` |
| **Level 4** | `8.dp` | `surfaceContainerHigh` / `+1` step | Pronounced shadow | Hover/dragged `FloatingActionButton`, dragged `ElevatedCard` |
| **Level 5** | `12.dp` | `surfaceContainerHighest` | Deepest shadow | Temporary high-priority modal overlays / dragged surfaces |

> **Compose Note:** `Surface(tonalElevation = ..., shadowElevation = ...)` supports both legacy `tonalElevation` tinting and explicit `surfaceContainer*` color assignment. Prefer semantic `MaterialTheme.colorScheme.surfaceContainer*` roles for static container hierarchy, and reserve `shadowElevation` for floating/overlapping layers (`ModalBottomSheet`, `DropdownMenu`, `FAB`).

---

## 4. State Layer Opacities

A **state layer** is a semi-transparent overlay rendered on top of a component's container to communicate interactive state. It inherits its base color from the component's **content color** (`onPrimary`, `onSurface`, `onSurfaceVariant`, etc.) rather than hardcoded black or white.

| Interaction State | M3 Token (`md.sys.state.*`) | Opacity | Compose / InteractionSource Notes |
| :--- | :--- | :---: | :--- |
| **Hover** | `hover.state-layer-opacity` | **`8%`** (`0.08f`) | Pointer/mouse hover (`HoverInteraction.Enter`) |
| **Focus** | `focus.state-layer-opacity` | **`10%`** (`0.10f`) | Keyboard/D-pad/TalkBack focus (`FocusInteraction.Focus`) |
| **Pressed** | `pressed.state-layer-opacity` | **`10%`** (`0.10f`) | Touch/click press & ripple (`PressInteraction.Press`) |
| **Dragged** | `dragged.state-layer-opacity` | **`16%`** (`0.16f`) | Active drag (`DragInteraction.Start`), e.g., cards, list items, sheets |
| **Disabled (Container)** | — | **`12%`** (`0.12f`) | Typically `onSurface.copy(alpha = 0.12f)` for filled disabled containers |
| **Disabled (Content)** | — | **`38%`** (`0.38f`) | Typically `onSurface.copy(alpha = 0.38f)` for disabled text and icons |

---

## 5. Jetpack Compose Implementation Pattern

### 5.1 `MaterialTheme.colorScheme` & Dynamic Color (Android 12+)

```kotlin
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext

private val AfLightColorScheme = lightColorScheme(
    primary = AfPrimary40,
    onPrimary = AfPrimary100,
    primaryContainer = AfPrimary90,
    onPrimaryContainer = AfPrimary10,
    // ... map all remaining semantic roles
    surface = AfNeutral98,
    surfaceContainerLowest = AfNeutral100,
    surfaceContainerLow = AfNeutral96,
    surfaceContainer = AfNeutral94,
    surfaceContainerHigh = AfNeutral92,
    surfaceContainerHighest = AfNeutral90,
    onSurface = AfNeutral10,
    onSurfaceVariant = AfNeutralVariant30,
    outline = AfNeutralVariant50,
    outlineVariant = AfNeutralVariant80,
)

private val AfDarkColorScheme = darkColorScheme(
    primary = AfPrimary80,
    onPrimary = AfPrimary20,
    primaryContainer = AfPrimary30,
    onPrimaryContainer = AfPrimary90,
    // ... map all remaining semantic roles
    surface = AfNeutral6,
    surfaceContainerLowest = AfNeutral4,
    surfaceContainerLow = AfNeutral10,
    surfaceContainer = AfNeutral12,
    surfaceContainerHigh = AfNeutral17,
    surfaceContainerHighest = AfNeutral22,
    onSurface = AfNeutral90,
    onSurfaceVariant = AfNeutralVariant80,
    outline = AfNeutralVariant60,
    outlineVariant = AfNeutralVariant30,
)
```

### 5.2 Extending `MaterialTheme` with `ExtendedColors` via `CompositionLocal`

Because `ColorScheme` has a fixed set of M3 roles, domain-specific semantic colors (e.g., `success`, `warning`, `info`) must be provided via `staticCompositionLocalOf` and exposed as an extension property on `MaterialTheme`:

```kotlin
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

@Immutable
data class AfExtendedColors(
    val success: Color,
    val onSuccess: Color,
    val successContainer: Color,
    val onSuccessContainer: Color,
    val warning: Color,
    val onWarning: Color,
    val warningContainer: Color,
    val onWarningContainer: Color,
)

val LocalAfExtendedColors = staticCompositionLocalOf {
    AfExtendedColors(
        success = Color.Unspecified,
        onSuccess = Color.Unspecified,
        successContainer = Color.Unspecified,
        onSuccessContainer = Color.Unspecified,
        warning = Color.Unspecified,
        onWarning = Color.Unspecified,
        warningContainer = Color.Unspecified,
        onWarningContainer = Color.Unspecified,
    )
}

val MaterialTheme.extendedColors: AfExtendedColors
    @Composable
    @ReadOnlyComposable
    get() = LocalAfExtendedColors.current

@Composable
fun AfTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit,
) {
    val context = LocalContext.current
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        }
        darkTheme -> AfDarkColorScheme
        else -> AfLightColorScheme
    }

    val extendedColors = if (darkTheme) AfDarkExtendedColors else AfLightExtendedColors

    CompositionLocalProvider(LocalAfExtendedColors provides extendedColors) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = AfTypography,
            content = content,
        )
    }
}
```

---

## 6. Official Sources

- Material Design 3 Color System & HCT: https://m3.material.io/styles/color/system/overview
- Material Design 3 Color Roles: https://m3.material.io/styles/color/roles
- Material Design 3 Elevation: https://m3.material.io/styles/elevation/overview
- Material Design 3 Interaction States & State Layers: https://m3.material.io/foundations/interaction/states/state-layers
- Jetpack Compose Material 3 Theming & `ExtendedColors`: https://developer.android.com/develop/ui/compose/designsystems/material3
- Custom Design Systems in Compose (`CompositionLocal`): https://developer.android.com/develop/ui/compose/designsystems/custom
