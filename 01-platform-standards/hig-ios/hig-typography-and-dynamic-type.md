# Apple HIG & SwiftUI: Typography & Dynamic Type

> **Scope:** Canonical Apple Human Interface Guidelines (HIG) and SwiftUI reference for iOS/iPadOS text styles, SF Pro optical sizing, CJK/Hangul font considerations, the 12 Dynamic Type size categories, and SwiftUI scaling APIs for the **Antifragile Design System** (`antifragile` / `Af`).

---

## 1. HIG Text Styles (Default `Large` Size Category)

At the default iOS/iPadOS Dynamic Type setting (`.large`), Apple defines 11 semantic text styles using the **San Francisco (SF Pro)** system typeface.

| HIG Text Style | SwiftUI Modifier | UIKit `UIFont.TextStyle` | Default Size (pt) | Default Weight | Default Leading (pt) | Optical Size | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **Large Title** | `.font(.largeTitle)` | `.largeTitle` | 34 pt | Regular | 41 pt | SF Pro Display | `af.type.display.large` |
| **Title 1** | `.font(.title)` | `.title1` | 28 pt | Regular | 34 pt | SF Pro Display | `af.type.title.1` |
| **Title 2** | `.font(.title2)` | `.title2` | 22 pt | Regular | 28 pt | SF Pro Display | `af.type.title.2` |
| **Title 3** | `.font(.title3)` | `.title3` | 20 pt | Regular | 25 pt | SF Pro Display | `af.type.title.3` |
| **Headline** | `.font(.headline)` | `.headline` | 17 pt | Semibold | 22 pt | SF Pro Text | `af.type.headline` |
| **Body** | `.font(.body)` | `.body` | 17 pt | Regular | 22 pt | SF Pro Text | `af.type.body` |
| **Callout** | `.font(.callout)` | `.callout` | 16 pt | Regular | 21 pt | SF Pro Text | `af.type.callout` |
| **Subheadline** | `.font(.subheadline)` | `.subheadline` | 15 pt | Regular | 20 pt | SF Pro Text | `af.type.subheadline` |
| **Footnote** | `.font(.footnote)` | `.footnote` | 13 pt | Regular | 18 pt | SF Pro Text | `af.type.footnote` |
| **Caption 1** | `.font(.caption)` | `.caption1` | 12 pt | Regular | 16 pt | SF Pro Text | `af.type.caption.1` |
| **Caption 2** | `.font(.caption2)` | `.caption2` | 11 pt | Regular | 13 pt | SF Pro Text | `af.type.caption.2` |

### Typographic Legibility Rules
- **Minimum Size:** Avoid text smaller than **11 pt** (`caption2`) for readable UI content.
- **Weight Selection:** Avoid `Ultralight`, `Thin`, and `Light` weights for body or small text; prefer `Regular`, `Medium`, `Semibold`, and `Bold` to preserve stroke legibility across pixel densities and accessibility settings.
- **Bold Text Setting:** System text styles automatically thicken when users enable **Settings > Accessibility > Display & Text Size > Bold Text**.

---

## 2. SF Pro Optical Sizing & Localization (CJK / Hangul)

### 2.1 SF Pro Optical Size Threshold (`20 pt`)
Apple's variable San Francisco typeface (`SF Pro`) automatically switches/interpolates optical sizing based on point size:
- **SF Pro Text (`≤ 19 pt`):** Wider letter spacing (tracking), taller x-height, and more open apertures for sustained reading at small sizes.
- **SF Pro Display (`≥ 20 pt`):** Tighter tracking, refined proportions, and slightly thinner strokes optimized for large headings (`title3` through `largeTitle`).
- When using `Font.system(...)` or semantic styles in SwiftUI, optical sizing and dynamic tracking are applied automatically. If designing in Figma, ensure text layers `≥ 20 pt` use **SF Pro Display** and `≤ 19 pt` use **SF Pro Text** (or the unified variable SF Pro font with optical size axis).

### 2.2 CJK & Hangul (`Apple SD Gothic Neo`) Considerations
- **System Fallback:** For Korean (Hangul), iOS uses **Apple SD Gothic Neo**; for Japanese, **Hiragino Sans**; for Simplified/Traditional Chinese, **PingFang SC / TC**.
- **Line Height & Vertical Metrics:** CJK and Hangul glyphs have taller ascenders/descenders and denser vertical strokes than Latin characters. Never clip labels to fixed pixel heights (`frame(height:)` without `fixedSize(horizontal: false, vertical: true)` or flexible bounds).
- **Tracking:** Do not apply aggressive negative letter-spacing (`tracking`) to Korean (`Apple SD Gothic Neo`) or CJK text—tight tracking causes syllabic blocks to collide and degrades legibility.

---

## 3. Dynamic Type: The 12 Size Categories

SwiftUI's `DynamicTypeSize` enum defines **7 standard sizes** and **5 accessibility sizes** (`AX1`–`AX5`):

| Category | SwiftUI `DynamicTypeSize` | UIKit `UIContentSizeCategory` | Accessibility Flag (`isAccessibilitySize`) | Typical `body` Scale Context |
| :---: | :--- | :--- | :---: | :--- |
| 1 | `.xSmall` | `.extraSmall` | `false` | Compact / smallest standard |
| 2 | `.small` | `.small` | `false` | Smaller than default |
| 3 | `.medium` | `.medium` | `false` | Slightly smaller than default |
| **4** | **`.large` (Default)** | **`.large`** | **`false`** | **17 pt baseline** |
| 5 | `.xLarge` | `.extraLarge` | `false` | Larger standard |
| 6 | `.xxLarge` | `.extraExtraLarge` | `false` | Extra-large standard |
| 7 | `.xxxLarge` | `.extraExtraExtraLarge` | `false` | Largest standard |
| 8 | `.accessibility1` (`AX1`) | `.accessibilityMedium` | `true` | Accessibility Medium |
| 9 | `.accessibility2` (`AX2`) | `.accessibilityLarge` | `true` | Accessibility Large |
| 10 | `.accessibility3` (`AX3`) | `.accessibilityExtraLarge` | `true` | Accessibility Extra Large |
| 11 | `.accessibility4` (`AX4`) | `.accessibilityExtraExtraLarge` | `true` | Accessibility XX Large |
| 12 | `.accessibility5` (`AX5`) | `.accessibilityExtraExtraExtraLarge` | `true` | Accessibility XXX Large |

---

## 4. SwiftUI Typography & Scaling APIs

### 4.1 `.font(...)` with Semantic & Custom Fonts
Always prefer semantic styles so Dynamic Type works out of the box:

```swift
Text("Order Summary")
    .font(.headline)

Text("Your package is out for delivery.")
    .font(.body)
    .foregroundStyle(.secondary)

// Custom font scaled relative to a semantic text style
Text("Custom Brand Heading")
    .font(.custom("Inter-SemiBold", size: 22, relativeTo: .title2))
```

### 4.2 `.dynamicTypeSize(...)` & Adaptive Layouts
Use `@Environment(\.dynamicTypeSize)` to reflow horizontal layouts into vertical stacks at accessibility sizes, and only clamp `.dynamicTypeSize(...)` for chrome elements (like tab bars or navigation titles) that cannot wrap:

```swift
struct AfMetricRow: View {
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    let title: String
    let value: String

    var body: some View {
        let layout = dynamicTypeSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(alignment: .leading, spacing: 4))
            : AnyLayout(HStackLayout(alignment: .firstTextBaseline))

        layout {
            Text(title)
                .font(.body)
            if !dynamicTypeSize.isAccessibilitySize {
                Spacer()
            }
            Text(value)
                .font(.headline)
                .foregroundStyle(.secondary)
        }
    }
}
```

### 4.3 `@ScaledMetric` for Non-Text Dimensions
Use `@ScaledMetric` so icons, spacing, and container padding scale proportionally alongside text:

```swift
struct AfIconBadge: View {
    @ScaledMetric(relativeTo: .body) private var iconSize: CGFloat = 20
    @ScaledMetric(relativeTo: .body) private var padding: CGFloat = 8

    var body: some View {
        Image(systemName: "checkmark.seal.fill")
            .font(.system(size: iconSize))
            .padding(padding)
    }
}
```

---

## 5. Official Apple Sources

- [Apple HIG — Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple Design Resources — Fonts (SF Pro)](https://developer.apple.com/fonts/)
- [SwiftUI Documentation — Font](https://developer.apple.com/documentation/swiftui/font)
- [SwiftUI Documentation — DynamicTypeSize](https://developer.apple.com/documentation/swiftui/dynamictypesize)
- [SwiftUI Documentation — ScaledMetric](https://developer.apple.com/documentation/swiftui/scaledmetric)
- [SwiftUI Documentation — View.dynamicTypeSize(_:)](https://developer.apple.com/documentation/swiftui/view/dynamictypesize(_:))
