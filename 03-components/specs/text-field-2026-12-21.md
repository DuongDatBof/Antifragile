# Text Field — Component Specification

> **Classification:** `Adapted`  
> **Status:** `v0.1.0` · **Updated:** `2026-12-21`  
> **Platforms:** Android (`OutlinedTextField`, `FilledTextField`) · iOS (`AfTextField` wrapping `TextField` / `SecureField`)  
> **Standards:** WCAG 2.2 A/AA + KWCAG 2.2

---

## 01 · Variants & Figma Property Architecture

| Property Name | Figma Type | Values / Default |
| :--- | :--- | :--- |
| `Style` | `VARIANT` | `Outlined`, `Filled` |
| `State` | `VARIANT` | `Default`, `Focused`, `Filled`, `Error`, `Disabled` |
| `Label above` | `BOOLEAN` | `true` (persistent visible label; never placeholder-only) |
| `Supporting text` | `BOOLEAN` | `false` |
| `Leading icon` / `Trailing action` | `BOOLEAN` | `false` (`INSTANCE_SWAP`) |

---

## 02 · Anatomy & Layout Rules

- **Input Container:** `Hug` + `minHeight = 48` (`target-min`), `corner-small` (`8px`), horizontal padding `space-16`, vertical padding `space-12`.
- **Label:** Persistent above container (`label-medium`, `space-4` gap) so label never disappears when typing and never collides with `200%` / `AX5` scaling.
- **Input Text:** `body-large` (`16sp` Android / `17pt` iOS).
- **Supporting / Error Row:** `body-small` (`space-4` top gap), leading error icon (`16px`) mandatory in `Error` state.

---

## 03 · States & Behavior

- **Default:** `outline` (`stroke-default` `1.5px`) on `Outlined`; `surface-container-highest` on `Filled`.
- **Focused:** Border upgrades to `focus-ring` (`stroke-focus` `2px`).
- **Error:** Border and supporting text switch to `error` (`≥ 4.5:1`), paired with an error icon and actionable fix message.
- **Disabled:** `surface-disabled` + `on-surface-disabled` (ADR-005).

---

## 04 · Color & Token Bindings

| Element | Token | Code Syntax | Contrast Gate |
| :--- | :--- | :--- | :--- |
| Input Text | `on-surface` | `AfTheme.colors.onSurface` | `≥ 4.5:1` |
| Placeholder / Helper | `on-surface-muted` | `AfTheme.colors.onSurfaceMuted` | `≥ 4.5:1` |
| Resting Border | `outline` | `AfTheme.colors.outline` | `≥ 3.0:1` |
| Focused Border | `focus-ring` | `AfTheme.colors.focusRing` | `≥ 3.0:1` |
| Error Border & Text | `error` | `AfTheme.colors.error` | `≥ 4.5:1` |

---

## 05 · Content & Usage

- Always provide a visible label; placeholders may only show format examples (`e.g., name@domain.com`).
- Error text must state what failed and how to fix it (`Password must be at least 8 characters`).

---

## 06 · Accessibility

- **Assistive Tech:** Link label and error state programmatically (`Modifier.semantics { error(msg) }` on Compose; `.accessibilityLabel` + `.accessibilityValue` + live error announcement on SwiftUI).
- **Native Inputs:** Always delegate keyboard types, autofill, password reveal, and IME actions to native OS input controls.

---

## 07 · Do & Don't

| Do | Don't |
| :--- | :--- |
| ✅ Keep labels visible at all times and pair errors with icons. | ❌ Use placeholder text as the sole field label. |
| ✅ Ensure trailing clear/eye icons have a `48×48` hit area. | ❌ Use `24×24` bare icon tap targets inside inputs. |
