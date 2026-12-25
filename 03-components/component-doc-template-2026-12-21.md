# [Component Name] — Component Guide & Dev Translation

> **Classification:** `Shared` | `Adapted` | `Native` *(select one)*  
> **Status:** `v0.1.0` · **Updated:** `YYYY-MM-DD`  
> **Platforms:** Android (`Compose Component`) · iOS (`SwiftUI View`)  
> **Standards:** WCAG 2.2 A/AA + KWCAG 2.2

---

## Designer View (Figma & Usage)

### 01 · When to Use & Content Rules
- Describe the primary user action or information role in plain language.
- State concise copy limits, wrapping behavior at `200%` (Android) / `AX5` (iOS), and locale expansion (`EN` / `KO`).

### 02 · Anatomy & Layout Rules
- **Container:** Use `Hug` height with `minHeight ≥ 48` (`target-min`) so text wraps without clipping at large font scales (LL-001).
- **Slots:** List required vs. optional slots and logical `start` / `end` spacing tokens (`AfSpacing.*`).

### 03 · Figma Properties & Variants
Keep variant sets lean: use `VARIANT` for mutually exclusive visual styles/states, **`BOOLEAN`** for binary toggles (`Leading icon`, `Trailing icon`, `Supporting text`), and **`INSTANCE_SWAP`** for icon slots.

| Property Name | Figma Type | Values / Default | Designer Note |
| :--- | :--- | :--- | :--- |
| `Style` | `VARIANT` | `...` | Mutually exclusive visual roles |
| `State` | `VARIANT` | `Default`, `Pressed`, `Focused`, `Disabled` | Interactive states |
| `Leading icon` | `BOOLEAN` | `false` | Keeps the variant set compact |

### 04 · States & Visual Behavior

| State | Visual / Token Change | Interaction Behavior |
| :--- | :--- | :--- |
| **Default** | Resting semantic tokens | — |
| **Pressed** | `10%` state layer overlay (`on-*`) | Native ripple (Android) / press opacity or scale (iOS) |
| **Focused** | `stroke-focus` (`2px`) `focus-ring` | Visible for keyboard and switch access |
| **Disabled** | Solid `surface-disabled` + `on-surface-disabled` | Solid contrast tokens (ADR-005); non-interactive |
| **Error / Selected** | Semantic token + non-color cue (icon/check) | Pair color with an icon or text cue |

### 05 · Do & Don't

| Do | Don't |
| :--- | :--- |
| ✅ Bind semantic `Theme` tokens in Figma. | ❌ Hardcode hex colors or fixed container heights. |
| ✅ Pair status and selected states with icons or labels. | ❌ Rely on color alone to signal state. |

---

## Dev Translation (Android & iOS Handoff)

### 06 · Semantic Token Bindings

| Element | Semantic Token (`kebab-case`) | Code Syntax (`AfTheme`) | Contrast Gate |
| :--- | :--- | :--- | :--- |
| Container | `...` | `AfTheme.colors....` | — |
| Label / Icon | `...` | `AfTheme.colors....` | `≥ 4.5:1` (resting & composited) |
| Border / Focus | `outline` / `focus-ring` | `AfTheme.colors.outline` | `≥ 3.0:1` |

### 07 · Platform Mapping & Accessibility Contract
- **Android (Jetpack Compose):** `Modifier.semantics` (`Role.*`, `mergeDescendants = true`), `defaultMinSize(minHeight = 48.dp)`.
- **iOS (SwiftUI):** `.accessibilityAddTraits(...)`, `.accessibilityElement(children: .combine)`, `.frame(minHeight: 48)`.
- **Dynamic Scaling & Motion:** Verify at `0.85×`, `1.0×`, `1.5×`, `2.0×` (Android) and `AX1–AX5` (iOS); use instant or short opacity fallback when OS Reduce Motion is active.
