# Antifragile Design System — Core Components Catalog (Waves 1–3)

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Template:** [component-doc-template-2026-12-21.md](component-doc-template-2026-12-21.md) · **Parity Reference:** [m3-vs-hig-mapping.md](../01-platform-standards/m3-vs-hig-mapping.md)

Every component in this catalog follows **Approach 3** (`Shared` / `Adapted` / `Native`), enforces **`100%` color/text token coverage**, uses **`BOOLEAN` / `INSTANCE_SWAP`** to prevent Cartesian variant explosion, and uses **`Hug` + `minHeight`** for `200%` / `AX5` scaling resilience.

---

## Wave 1 — Core Primitives

| Component | Class | Figma Variant Hygiene | Interactive States | Native Mapping (Android / iOS) | Spec |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Button** (Filled, Tonal, Outlined, Text, Destructive) | `Adapted` | `Style (5) × State (4)` + `BOOLEAN` `Leading/Trailing icon` (cuts 40+ → 20) | Default, Pressed, Focused, Disabled | `Button` / `FilledTonalButton` / `OutlinedButton` / `TextButton` ↔ `AfButtonStyle` | [button-2026-12-21.md](specs/button-2026-12-21.md) |
| **Icon Button / FAB** | `Adapted` | `Style (3) × State (4)` + `INSTANCE_SWAP` `Icon` (`12` variants) | Default, Pressed, Focused, Disabled, Selected | `IconButton` / `FloatingActionButton` ↔ `AfIconButton` (`48×48pt`) | Wave 1 |
| **Text Field** (Outlined, Filled) | `Adapted` | `Style (2) × State (5)` + `BOOLEAN` `Label`, `Helper`, `Leading`, `Trailing` | Default, Focused, Filled, Error, Disabled | `OutlinedTextField` / `FilledTextField` ↔ `AfTextField` | [text-field-2026-12-21.md](specs/text-field-2026-12-21.md) |
| **Selection Controls** (Switch, Checkbox, Radio, Chip) | `Adapted` / `Native` | Separate lean sets (`≤ 8` variants each) + `BOOLEAN` `Label` | Default, Selected, Pressed, Focused, Disabled | `Switch` / `Checkbox` / `RadioButton` / `FilterChip` ↔ `Toggle` / `AfCheckbox` / `AfChip` | [selection-controls-2026-12-21.md](specs/selection-controls-2026-12-21.md) |
| **Top App Bar / Navigation Bar** | `Adapted` / `Native` | `Type (3)` + `BOOLEAN` `Leading nav`, `Trailing actions`, `Subtitle` | Resting, Scrolled (`surface-container`) | `TopAppBar` / `CenterAlignedTopAppBar` ↔ `NavigationStack` + `.toolbar` | Wave 1 |

---

## Wave 2 — Overlays & Feedback

| Component | Class | Figma Variant Hygiene | Interactive States | Native Mapping (Android / iOS) | Spec |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Dialog** (`OS Alert` = `Native`) | `Adapted` | `Type (2)` + `BOOLEAN` `Icon`, `Secondary action` (`≤ 4` variants) | Open, Scrim (`scrim`), Focused action | `AlertDialog` / `AfDialog` ↔ `.alert` / `.confirmationDialog` / `AfDialog` | [dialog-and-sheet-2026-12-21.md](specs/dialog-and-sheet-2026-12-21.md) |
| **Bottom Sheet** | `Adapted` | `Detent (2)` + `BOOLEAN` `Drag handle`, `Header` | Collapsed, Expanded, Dragging | `ModalBottomSheet` ↔ `.sheet` + `.presentationDetents` | [dialog-and-sheet-2026-12-21.md](specs/dialog-and-sheet-2026-12-21.md) |
| **Toast / Snackbar** | `Adapted` | `Type (2)` + `BOOLEAN` `Action`, `Icon` (`≤ 4` variants) | Visible (pauses auto-dismiss on TalkBack/VoiceOver) | `Snackbar` (`inverseSurface`) ↔ `AfToast` + VoiceOver announcement | [toast-research-2026-10-23.md](toast-research-2026-10-23.md) |
| **Banner / Badge / Tooltip** | `Shared` | `Severity (4)` (`error`, `warning`, `success`, `info`) + `BOOLEAN` `Action` | Resting, Dismissible | `AfBanner` / `Badge` / `TooltipBox` ↔ `AfBanner` / `AfBadge` | Wave 2 |
| **Progress Indicator & Spinner** | `Shared` | `Type (2: Determinate, Indeterminate)` + Reduced Motion fallback | Running, Paused/Static | `CircularProgressIndicator` / `AfSpinner` ↔ `ProgressView` / `AfSpinner` | [loading-spinner-animation-research-2026-10-23.md](motion/loading-spinner-animation-research-2026-10-23.md) |

---

## Wave 3 — Navigation & Data Display

| Component | Class | Figma Variant Hygiene | Interactive States | Native Mapping (Android / iOS) | Spec |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Bottom Navigation / Tab Bar** | `Native` / `Adapted` | Item set `State (2: Active, Inactive)` + `BOOLEAN` `Badge` | Selected, Unselected, Focused | `NavigationBar` ↔ `TabView` | Wave 3 |
| **Tabs & Segmented Controls** | `Adapted` | `Style (2)` × `State (4)` + `BOOLEAN` `Icon` (`8` variants) | Default, Selected, Pressed, Focused, Disabled | `PrimaryTabRow` / `SingleChoiceSegmentedButtonRow` ↔ `Picker(.segmented)` | Wave 3 |
| **List Item** | `Adapted` | `Density (2)` × `State (4)` + `BOOLEAN` `Leading`, `Trailing`, `Supporting` (`8` vs. 36 Cartesian!) | Default, Pressed, Focused, Selected, Disabled | `ListItem` ↔ `List` / `AfListRow` | Wave 3 |
| **Slider & Media Seekbar** | `Shared` / `Adapted` | `Type (2)` × `State (4)` (`8` variants) + `systemGestureExclusion()` | Default, Dragging, Focused, Disabled | `Slider` / `DefaultTimeBar` ↔ `Slider` / `AfSeekbar` | [media-player-seekbar-research-2026-10-13.md](media-player-seekbar-research-2026-10-13.md) |
| **Card / Avatar / Empty & Skeleton** | `Shared` | `Surface (3: Low, Outlined, Elevated)` + slot composition | Resting, Pressed (if interactive), Loading | `Card` / `AfCard` ↔ `AfCard` / `.redacted(reason: .placeholder)` | Wave 3 |
