# Apple HIG & SwiftUI: Color, Appearances, Materials & Vibrancy

> **Scope:** Canonical Apple Human Interface Guidelines (HIG) and SwiftUI reference for semantic system colors, Light/Dark/Elevated appearances, High Contrast (`Increase Contrast`), Materials & Vibrancy, Liquid Glass surface layering, and SwiftUI theming patterns for the **Antifragile Design System** (`antifragile` / `Af`).

---

## 1. Semantic System Colors

Apple's color architecture relies on **semantic tokens** rather than hardcoded hex or RGB values. Semantic colors dynamically resolve at render time based on trait collection (`colorScheme`, `userInterfaceLevel`, and `colorSchemeContrast`).

### 1.1 Label & Foreground Hierarchy

| Semantic Token (UIKit / HIG) | SwiftUI Equivalent | Role & Usage | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :--- |
| `label` | `.primary` (`Color.primary`) | Primary text, titles, and high-emphasis icons | `on-surface` |
| `secondaryLabel` | `.secondary` (`Color.secondary`) | Subtitles, supporting copy, metadata | `on-surface-variant` |
| `tertiaryLabel` | `Color(uiColor: .tertiaryLabel)` / `.tertiary` | Placeholders, low-emphasis hints, metadata | `on-surface-muted` |
| `quaternaryLabel` | `Color(uiColor: .quaternaryLabel)` / `.quaternary` | Lowest-priority decorative marks (avoid for readable copy) | `on-surface-muted` (verify `≥ 4.5:1` if readable) |

### 1.2 Background & Surface Hierarchy

Apple distinguishes between **standard** (flat/layered) and **grouped** (inset list/table) background hierarchies:

| Semantic Token (UIKit / HIG) | SwiftUI Equivalent | Role & Usage | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :--- |
| `systemBackground` | `Color(uiColor: .systemBackground)` | Primary full-screen view canvas | `surface` |
| `secondarySystemBackground` | `Color(uiColor: .secondarySystemBackground)` | Cards, grouped containers on standard canvas | `surface-container-low` |
| `tertiarySystemBackground` | `Color(uiColor: .tertiarySystemBackground)` | Nested elements inside secondary surfaces | `surface-container-high` |
| `systemGroupedBackground` | `Color(uiColor: .systemGroupedBackground)` | Outer backdrop behind grouped `List` / `Form` | `surface` |
| `secondarySystemGroupedBackground` | `Color(uiColor: .secondarySystemGroupedBackground)` | Grouped list rows / cards over `systemGroupedBackground` | `surface-container-low` |
| `tertiarySystemGroupedBackground` | `Color(uiColor: .tertiarySystemGroupedBackground)` | Nested elements inside grouped rows | `surface-container-highest` |

### 1.3 Separators & Dividers

| Semantic Token (UIKit / HIG) | SwiftUI Equivalent | Behavior | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :--- |
| `separator` | `Divider()` / `Color(uiColor: .separator)` | Translucent hairline; allows underlying background tint to bleed through | `outline-variant` |
| `opaqueSeparator` | `Color(uiColor: .opaqueSeparator)` | Opaque divider for overlapping content where bleed-through hurts legibility | `outline` (`≥ 3:1` control borders) |

### 1.4 Tint, Accent & Semantic Status Colors

| Semantic Token | SwiftUI Equivalent | Role & Usage | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :--- |
| `tintColor` / `AccentColor` | `.tint(_:)` / `Color.accentColor` | Primary interactive brand/action tint (buttons, active tabs, links) | `primary` |
| `systemRed` | `Color.red` | Destructive actions, errors, critical alerts | `error` |
| `systemOrange` | `Color.orange` | Warnings, caution states | `warning` |
| `systemYellow` | `Color.yellow` | Attention, highlights (use dark foreground for contrast) | `warning` |
| `systemGreen` | `Color.green` | Success, completion, active toggles | `success` |
| `systemBlue` | `Color.blue` | Informational states, default system tint | `info` |

> [!IMPORTANT]
> Never use color alone to convey status (such as green vs. red). Always pair semantic status colors with SF Symbols, text labels, or structural indicators.

---

## 2. Appearances: Light, Dark, Elevated Dark & High Contrast

### 2.1 Light & Dark Mode
- System colors shift perceptually between Light and Dark appearances rather than simply inverting RGB values.
- Pure black (`#000000`) is used for `systemBackground` in base Dark Mode (ideal for OLED power efficiency), while `secondarySystemBackground` and `tertiarySystemBackground` step lighter to establish hierarchy.

### 2.2 Base vs. Elevated Dark Mode (`userInterfaceLevel`)
In Dark Mode, drop shadows are visually ineffective on dark surfaces. Apple solves depth through **Elevated** background tokens:
- **Base (`UIUserInterfaceLevel.base`):** Underlying full-screen views use darker background values.
- **Elevated (`UIUserInterfaceLevel.elevated`):** Modals, sheets, popovers, and split-view overlays automatically shift `systemBackground` and `secondarySystemBackground` to lighter dark-gray values so foreground layers separate cleanly from the dimmed backdrop.

### 2.3 High Contrast (`Increase Contrast`)
When users enable **Settings > Accessibility > Display & Text Size > Increase Contrast**:
- System colors automatically increase luminance separation between foreground labels, borders, and background surfaces.
- **Custom Color Assets:** Any custom color defined in an Xcode Asset Catalog (`.xcassets`) **must** provide four explicit variants:
  1. `Any Appearance` (Light)
  2. `Dark Appearance`
  3. `Any Appearance` + `High Contrast`
  4. `Dark Appearance` + `High Contrast`
- **Contrast Targets:**
  - Standard body text: minimum **4.5:1** (aim for **7:1** for small custom text where feasible).
  - Large / bold text & UI components: minimum **3:1**.

---

## 3. Materials, Vibrancy & Liquid Glass Surface Layering

### 3.1 Liquid Glass vs. Standard Materials

Apple platforms organize translucent surfaces into two distinct architectural layers:

| Layer Type | Purpose | Where to Use | Where NOT to Use |
| :--- | :--- | :--- | :--- |
| **Liquid Glass** | Dynamic, refractive functional layer floating *above* content | Navigation bars, tab bars, toolbars, sidebars, transient interactive controls | Content-layer backgrounds, list rows, static cards |
| **Standard Materials** | Frosted blur surfaces inside the *content layer* | Content cards, overlays, sheets, grouped sections requiring visual hierarchy | Replacing system chrome navigation bars |

### 3.2 Standard Material Scale in SwiftUI

SwiftUI provides five standard `Material` levels (iOS 15+), ordered from most translucent to most opaque:

| SwiftUI `ShapeStyle` | `Material` Constant | Translucency & Usage |
| :--- | :--- | :--- |
| `.ultraThinMaterial` | `Material.ultraThin` | Highest translucency; preserves background context/color |
| `.thinMaterial` | `Material.thin` | Subtle frost; draws attention to interactive overlays or selected items |
| `.regularMaterial` | `Material.regular` | Default balanced blur; separates major content sections |
| `.thickMaterial` | `Material.thick` | Higher opacity; improves contrast for text-dense overlays |
| `.ultraThickMaterial` | `Material.ultraThick` | Maximum opacity; strongest legibility over busy backgrounds |

### 3.3 Vibrancy
- **Vibrancy** dynamically tints foreground text, SF Symbols, and separators placed atop a `Material`, pulling subtle hue from the blurred background while boosting contrast.
- In SwiftUI, using `.foregroundStyle(.primary)`, `.foregroundStyle(.secondary)`, or `.foregroundStyle(.tertiary)` inside a view backed by a `Material` automatically applies system vibrancy.

---

## 4. SwiftUI `Color`, `ShapeStyle`, and `Environment` Theming Patterns

### 4.1 Using `ShapeStyle` for Token-Driven Surfaces
Prefer `ShapeStyle` (`.background`, `.foregroundStyle`) over raw `Color` so tokens can resolve to either solid semantic colors or materials seamlessly:

```swift
struct AfSurfaceCard<Content: View>: View {
    @Environment(\.colorScheme) private var colorScheme
    @Environment(\.colorSchemeContrast) private var contrast
    let content: Content

    init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }

    var body: some View {
        content
            .padding(16)
            .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 16, style: .continuous)
                    .strokeBorder(
                        contrast == .increased ? Color.primary.opacity(0.35) : Color(uiColor: .separator),
                        lineWidth: contrast == .increased ? 1.5 : 0.5
                    )
            }
    }
}
```

### 4.2 Environment-Based Theme Injection
Inject design system tokens via custom `EnvironmentKey` / `@Entry` (iOS 18+ / Xcode 16+):

```swift
struct AfTheme {
    var accent: Color = .accentColor
    var surfaceBase: Color = Color(uiColor: .systemBackground)
    var surfaceElevated: Color = Color(uiColor: .secondarySystemBackground)
    var textPrimary: Color = .primary
    var textSecondary: Color = .secondary
}

extension EnvironmentValues {
    @Entry var afTheme: AfTheme = AfTheme()
}
```

---

## 5. Official Apple Sources

- [Apple HIG — Color](https://developer.apple.com/design/human-interface-guidelines/color)
- [Apple HIG — Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)
- [Apple HIG — Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [Apple HIG — Accessibility (Color & Contrast)](https://developer.apple.com/design/human-interface-guidelines/accessibility#Color-and-contrast)
- [SwiftUI Documentation — Material](https://developer.apple.com/documentation/swiftui/material)
- [SwiftUI Documentation — Color](https://developer.apple.com/documentation/swiftui/color)
- [SwiftUI Documentation — ShapeStyle](https://developer.apple.com/documentation/swiftui/shapestyle)
- [SwiftUI Documentation — EnvironmentValues.colorSchemeContrast](https://developer.apple.com/documentation/swiftui/environmentvalues/colorschemecontrast)
