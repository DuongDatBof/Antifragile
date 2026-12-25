# Dialog & Bottom Sheet — Component Specification

> **Classification:** `Adapted` (Dialog / `AfDialog` & Bottom Sheet — app may build custom dialogs) · `Native` (OS system alerts & permissions only)  
> **Status:** `v0.1.0` · **Updated:** `2026-12-21`  
> **Platforms:** Android (`AlertDialog`, `ModalBottomSheet`) · iOS (`.alert`, `.confirmationDialog`, `.sheet` + `.presentationDetents`)  
> **Standards:** WCAG 2.2 A/AA + KWCAG 2.2

---

## 01 · Variants & Figma Property Architecture

- **Dialog:** `Type (2: Standard, Destructive)` + `BOOLEAN` `Header icon`, `Secondary action`, `Scrollable body` (`2` variants!).
- **Bottom Sheet:** `Detent (2: Medium, Large)` + `BOOLEAN` `Drag handle`, `Header`, `Sticky footer` (`2` variants!).

---

## 02 · Anatomy & Layout Rules

- **Dialog:** Max width `320–400` (`margin-compact` `16` screen clearance), `corner-medium` (`16px`), padding `space-24`, `space-16` title-to-body gap, `space-24` body-to-actions gap. Container expands vertically (`Hug`) and scrolls gracefully at `200%` / `AX5`.
- **Bottom Sheet:** Full width on Compact, `corner-large` (`24px`) top corners only, centered drag handle (`32×4`, `on-surface-variant`, `≥ 3:1`), bottom safe-area inset applied automatically.

---

## 03 · States & Behavior

- **Backdrop:** `scrim` (`#0000008F`) dims underlying content.
- **Dismissal:**
  - Simple/non-destructive sheets: tap scrim, swipe down, or hardware/gesture Back dismisses.
  - Critical/destructive confirmations: disable scrim tap-to-dismiss; Back/Escape maps explicitly to `Cancel`.
- **Motion:** Uses `spring-default` / `duration-medium`; instant fade when Reduce Motion is enabled.

---

## 04 · Color & Token Bindings

| Element | Token | Code Syntax | Contrast Gate |
| :--- | :--- | :--- | :--- |
| Dialog Surface | `surface-container-high` | `AfTheme.colors.surfaceContainerHigh` | — |
| Bottom Sheet Surface | `surface-container` | `AfTheme.colors.surfaceContainer` | — |
| Backdrop | `scrim` | `AfTheme.colors.scrim` | — |
| Title / Body | `on-surface` / `on-surface-variant` | `AfTheme.colors.onSurface` | `≥ 4.5:1` |
| Drag Handle | `on-surface-variant` | `AfTheme.colors.onSurfaceVariant` | `≥ 3.0:1` |

---

## 05 · Content & Usage

- Use `Adapted` dialogs (`AlertDialog` / `AfDialog`) when the app needs custom branded layout, rich content, or unified cross-platform dialog styling.
- Reserve `Native` OS alerts (`.alert` / system dialogs) for brief system permissions and platform-owned prompts.
- State exact consequences and item counts in destructive dialogs (`Delete 3 items?`).
- Use Bottom Sheets for contextual menus, pickers, and supplementary tasks without leaving the current screen.

---

## 06 · Accessibility

- **Focus Trapping:** Screen reader focus must move into the dialog/sheet title on open, stay trapped inside while modal is active, and return to the triggering control on dismiss.
- **VoiceOver / TalkBack Escape:** Support two-finger Z-scrub (iOS `.accessibilityAction(.escape)`) and Android Back gesture; provide an explicit Close button when swipe-to-dismiss is unavailable for switch/screen-reader users.

---

## 07 · Do & Don't

| Do | Don't |
| :--- | :--- |
| ✅ Use explicit action verbs (`Delete 3 items` / `Cancel`). | ❌ Use ambiguous `Yes` / `No` buttons on destructive dialogs. |
| ✅ Allow dialog body to scroll cleanly at `200%` / `AX5`. | ❌ Clip action buttons off-screen when text scales up. |
