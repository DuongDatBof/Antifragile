# Selection Controls (Switch, Checkbox, Radio, Chip) — Component Specification

> **Classification:** `Adapted` / `Native` (`Switch` / `Toggle` prefers `Native`)  
> **Status:** `v0.1.0` · **Updated:** `2026-12-21`  
> **Platforms:** Android (`Switch`, `Checkbox`, `RadioButton`, `FilterChip`) · iOS (`Toggle`, `AfCheckbox`, `AfRadio`, `AfChip`)  
> **Standards:** WCAG 2.2 A/AA + KWCAG 2.2

---

## 01 · Variants & Figma Property Architecture

Keep each control in its own lean component set (`≤ 8` variants):
- **Switch / Checkbox / Radio:** `Selected (2: Off, On)` × `State (4: Default, Pressed, Focused, Disabled)` = `8` variants.
- **Filter Chip:** `Selected (2)` × `State (4)` + `BOOLEAN` `Trailing close` (`8` variants; selected state automatically displays a leading checkmark icon).

---

## 02 · Anatomy & Layout Rules

- **Hit Target:** Every control wraps its visual glyph (`18–24px` checkbox/radio, `52×32` switch, `32px` chip visual pill) inside a **`≥ 48×48`** touch target (`target-min`).
- **Row Pairing:** When paired with text in a list row, merge the entire row into a single tappable/focusable accessibility unit (`minHeight ≥ 48`, `space-12`–`space-16` gap).

---

## 03 · States & Behavior

- **Non-Color-Only Selection:** Selected state MUST be identifiable without color—checkmark glyph (Checkbox & Filter Chip), filled inner dot (Radio), or thumb position + optional icon (Switch).
- **Focused:** Visible `focus-ring` (`stroke-focus` `2px`).
- **Disabled:** Solid `surface-disabled` + `on-surface-disabled` (ADR-005).

---

## 04 · Color & Token Bindings

| Control State | Container / Track | Foreground / Thumb / Icon | Border |
| :--- | :--- | :--- | :--- |
| **Unselected** | `surface-container-highest` (Switch) / Transparent | `on-surface-variant` | `outline` (`≥ 3:1`) |
| **Selected** | `primary` (Checkbox/Radio/Switch) / `primary-container` (Chip) | `on-primary` / `on-primary-container` | — |
| **Disabled** | `surface-disabled` | `on-surface-disabled` | `outline-variant` |

---

## 05 · Content & Usage

- **Switch:** Instant on/off settings (takes effect immediately, no Save button required).
- **Checkbox:** Multi-select lists or consent confirmation (requires explicit submit).
- **Radio:** Mutually exclusive choice (`2–5` visible options).
- **Filter Chip:** Toggleable content filters; always show leading checkmark when selected.

---

## 06 · Accessibility

- **Compose:** `Modifier.toggleable` / `Modifier.selectable` with `Role.Switch`, `Role.Checkbox`, `Role.RadioButton`, and `mergeDescendants = true` on labeled rows.
- **SwiftUI:** Native `Toggle` for switches; `.accessibilityAddTraits(.isSelected)` + `.accessibilityElement(children: .combine)` for custom chips/checkboxes.

---

## 07 · Do & Don't

| Do | Don't |
| :--- | :--- |
| ✅ Show a checkmark on selected Filter Chips in addition to fill color. | ❌ Indicate selected chips by changing background tint alone. |
| ✅ Expand hit targets to `48×48` even when visual chips are `32px` tall. | ❌ Leave `24–32px` bare hit targets on compact controls. |
