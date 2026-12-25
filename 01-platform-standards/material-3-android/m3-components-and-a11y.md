# Material Design 3: Components & Accessibility Reference (Android / Jetpack Compose)

> **Scope:** Canonical reference for Jetpack Compose Material 3 (`androidx.compose.material3`) component anatomy, interactive states, and TalkBack / Semantics tree accessibility patterns (`Modifier.semantics`).

---

## 1. Core M3 Component Anatomy & States

| Component | Compose API(s) | Anatomy | Key States & Notes |
| :--- | :--- | :--- | :--- |
| **Buttons** | `Button`, `FilledTonalButton`, `OutlinedButton`, `ElevatedButton`, `TextButton` | Container (`RoundedCornerShape` pill), optional leading `Icon` (`18.dp`), `Text` (`labelLarge`), state layer | Enabled, Disabled (`12%` container / `38%` content), Hovered (`8%`), Focused (`10%`), Pressed (`10%`); minimum `40.dp` visual height with `48.dp` touch target |
| **IconButtons** | `IconButton`, `FilledIconButton`, `FilledTonalIconButton`, `OutlinedIconButton`, `IconToggleButton` | `48×48.dp` touch target, `40×40.dp` visual container, `24.dp` centered `Icon` | Enabled, Disabled, Checked/Unchecked (for `IconToggleButton`), Hovered, Focused, Pressed |
| **FAB** | `FloatingActionButton`, `SmallFloatingActionButton`, `LargeFloatingActionButton`, `ExtendedFloatingActionButton` | Elevated container (`RoundedCornerShape(16.dp)` standard, `Level 3 / 6.dp`), `24.dp` icon (`36.dp` Large), optional `labelLarge` text | Resting (`6.dp`), Hovered/Pressed (`8.dp`), Collapsed/Expanded (`ExtendedFloatingActionButton(expanded = ...)`), Disabled |
| **Checkbox** | `Checkbox`, `TriStateCheckbox` | `18×18.dp` box inside `48×48.dp` touch target, `2.dp` border (unchecked), filled `primary` box + checkmark icon | `Checked`, `Unchecked`, `Indeterminate` (`ToggleableState.Indeterminate`), Disabled, Error |
| **RadioButton** | `RadioButton` | `20×20.dp` outer ring inside `48×48.dp` touch target, centered `10.dp` inner dot when selected | `Selected`, `Unselected`, Enabled, Disabled; group inside `Modifier.selectableGroup()` |
| **Switch** | `Switch` | `52×32.dp` pill track, circular thumb (`16.dp` unchecked / `24.dp` checked / `28.dp` pressed), optional `16.dp` thumb icon | `Checked`, `Unchecked`, Pressed (thumb expands), Enabled, Disabled |
| **TextField** | `TextField` (Filled), `OutlinedTextField` | Container (`surfaceContainerHighest` filled or `outline` stroke), leading/trailing icons, floating `label`, `placeholder`, input text (`bodyLarge`), `supportingText` / error text (`bodySmall`), active indicator | Unfocused, Focused (`2.dp` indicator/stroke), Populated, `isError = true` (`error` color role), `readOnly`, Disabled |
| **TopAppBar** | `TopAppBar`, `CenterAlignedTopAppBar`, `MediumTopAppBar`, `LargeTopAppBar` | Container (`surface` resting / `surfaceContainer` scrolled), `navigationIcon` (`IconButton`), `title` (`titleLarge` / `headlineSmall` / `headlineMedium`), `actions` (`RowScope`) | Resting (`Level 0`), Scrolled (`Level 2` via `TopAppBarDefaults.pinnedScrollBehavior()` / `enterAlwaysScrollBehavior()` / `exitUntilCollapsedScrollBehavior()`) |
| **NavigationBar** | `NavigationBar` + `NavigationBarItem` | `80.dp` height container (`surfaceContainer`), 3–5 items each with `64×32.dp` active pill indicator (`secondaryContainer`), `24.dp` icon, optional `Badge`, `labelMedium` text | `selected = true/false`, `alwaysShowLabel`, Pressed/Focused/Hovered |
| **Dialogs** | `AlertDialog`, `BasicAlertDialog` | `surfaceContainerHigh` container (`RoundedCornerShape(28.dp)`, `Level 3 / 6.dp`), optional `icon`, `title` (`headlineSmall`), `text` (`bodyMedium`), `confirmButton` & `dismissButton`, `scrim` backdrop | Open / Dismissed (`onDismissRequest`); traps focus inside dialog window while open |
| **ModalBottomSheet** | `ModalBottomSheet` | `surfaceContainerLow` sheet (`RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)`), optional `DragHandle` (`32×4.dp`), scrollable content, `scrim` backdrop | `Hidden`, `PartiallyExpanded`, `Expanded` (`SheetState`), Dragged, Predictive Back dismissal |
| **ListItem** | `ListItem` | Container (`surface`), `leadingContent` (icon/avatar/image), `overlineContent`, `headlineContent` (`bodyLarge`), `supportingContent` (`bodyMedium`), `trailingContent` | 1-line (`56.dp` min), 2-line (`72.dp` min), 3-line (`88.dp` min); interactive states via `Modifier.clickable` |
| **Slider** | `Slider`, `RangeSlider` | Active track (`primary`), inactive track (`surfaceContainerHighest`), draggable thumb (`4×44.dp` M3 expressive handle or `20.dp` circle), optional discrete step ticks (`steps > 0`) | Resting, Dragged (`16%` state layer), Focused, Hovered, Disabled; pair with `Modifier.systemGestureExclusion()` near screen edges |
| **Snackbar** | `Snackbar`, `SnackbarHost` | `inverseSurface` container (`RoundedCornerShape(4.dp)`), message (`bodyMedium` in `inverseOnSurface`), optional `action` (`inversePrimary`), optional `dismissAction` | Queued/Shown via `SnackbarHostState.showSnackbar()`, `SnackbarDuration.Short` / `Long` / `Indefinite` |
| **TabRow** | `PrimaryTabRow`, `SecondaryTabRow`, `ScrollableTabRow` | `surface` container, `Tab` items (icon + `titleSmall` text), active indicator (`3.dp` primary bar or `2.dp` secondary bar), `HorizontalDivider` | `selected = true/false`, Pressed, Focused, Disabled |

---

## 2. TalkBack & Jetpack Compose `Modifier.semantics`

Jetpack Compose exposes UI structure to **TalkBack**, **Switch Access**, and **Voice Access** through the **Semantics Tree** (`SemanticsNode`). Standard M3 components provide built-in semantics; custom layouts and compound rows require explicit `Modifier.semantics` configuration.

### 2.1 Essential Semantics Properties

| Property / Modifier | Purpose | When to Use |
| :--- | :--- | :--- |
| `contentDescription` | Spoken label for non-text elements | Required on all `Icon` / `Image` inside `IconButton`, `FAB`, or standalone decorative/informative graphics (pass `null` for purely decorative icons) |
| `role = Role.*` | Announces interactive element type (`Role.Button`, `Role.Checkbox`, `Role.RadioButton`, `Role.Switch`, `Role.Tab`, `Role.DropdownList`, `Role.Image`) | Automatically set by M3 components; set manually on custom `Modifier.clickable(role = Role.Button)` / `toggleable` / `selectable` |
| `heading()` | Marks node as a section heading for TalkBack heading navigation | Screen titles, section headers (`headlineMedium`, `titleMedium` section dividers) |
| `stateDescription` | Custom spoken state replacing or refining default "Checked/Not checked" | Multi-state toggles, custom status chips (e.g., `"Connected"`, `"Muted"`, `"3 of 5 selected"`) |
| `mergeDescendants = true` | Merges child text/icon semantics into one focusable TalkBack node | Card rows, list items, custom buttons containing icon + title + subtitle; automatically applied by `Modifier.clickable` |
| `clearAndSetSemantics { ... }` | Strips child semantics and replaces with a single custom announcement | Complex custom widgets (e.g., charts, custom `Checkbox` + `Text` row where you want one clean announcement) |
| `error("...")` | Announces validation error message when `isError = true` | `TextField` / `OutlinedTextField` validation failures |
| `paneTitle = "..."` | Announces modal/overlay window appearance | `ModalBottomSheet`, custom drawers, or floating panels |
| `selectableGroup()` | Groups mutually exclusive `RadioButton` or `Tab` items | Parent `Column` or `Row` wrapping `RadioButton` options |

### 2.2 Production Semantics Patterns

#### Accessible Checkbox Row (Merged Descendants)
Avoid making TalkBack focus the `Checkbox` and `Text` separately. Apply `Modifier.toggleable` on the parent `Row` with `checkbox` set to `null` `onCheckedChange`:

```kotlin
Row(
    modifier = Modifier
        .fillMaxWidth()
        .defaultMinSize(minHeight = 48.dp)
        .toggleable(
            value = checked,
            role = Role.Checkbox,
            onValueChange = onCheckedChange,
        )
        .padding(horizontal = 16.dp, vertical = 12.dp),
    verticalAlignment = Alignment.CenterVertically,
) {
    Checkbox(
        checked = checked,
        onCheckedChange = null, // Handled by parent Row for merged TalkBack focus
    )
    Spacer(Modifier.width(16.dp))
    Text(text = label, style = MaterialTheme.typography.bodyLarge)
}
```

#### Accessible Heading & Error Announcement
```kotlin
Text(
    text = "Account Security",
    style = MaterialTheme.typography.headlineSmall,
    modifier = Modifier.semantics { heading() },
)

OutlinedTextField(
    value = email,
    onValueChange = onEmailChange,
    isError = hasError,
    label = { Text("Email") },
    supportingText = if (hasError) {
        { Text("Enter a valid email address") }
    } else null,
    modifier = Modifier.semantics {
        if (hasError) error("Enter a valid email address")
    },
)
```

### 2.3 Verification & Testing
- **Compose UI Tests:** Assert semantic properties using `onNodeWithContentDescription`, `onNodeWithText`, `assertIsSelected()`, `assertHasClickAction()`, and inspect the tree via `composeTestRule.onRoot().printToLog("SEMANTICS")`.
- **On-Device:** Verify traversal order, heading jumps, and `48×48dp` touch targets using **TalkBack** and **Accessibility Scanner**.

---

## 3. Official Sources

- Material Design 3 Components Overview: https://m3.material.io/components
- Jetpack Compose Material 3 Components Guide: https://developer.android.com/develop/ui/compose/components
- Accessibility in Jetpack Compose: https://developer.android.com/develop/ui/compose/accessibility
- Compose Semantics Tree & `Modifier.semantics`: https://developer.android.com/develop/ui/compose/accessibility/semantics
- Testing Accessibility in Compose: https://developer.android.com/develop/ui/compose/accessibility/testing
