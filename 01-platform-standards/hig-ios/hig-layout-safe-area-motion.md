# Apple HIG & SwiftUI: Layout, Size Classes, Safe Area & Motion

> **Scope:** Canonical Apple Human Interface Guidelines (HIG) and SwiftUI reference for layout margins, Horizontal/Vertical Size Classes, Safe Area insets, touch target sizing (`44 pt` HIG vs. `48 pt` unified cross-platform target), spring animations, and Reduce Motion for the **Antifragile Design System** (`antifragile` / `Af`).

---

## 1. Layout Margins & Size Classes

### 1.1 Horizontal & Vertical Size Classes
Instead of branching on hardcoded device models or pixel widths, iOS and iPadOS abstract available space into two traits (`UserInterfaceSizeClass` in SwiftUI):

| Trait Value | Description | Typical Contexts |
| :--- | :--- | :--- |
| `.compact` | Space-constrained dimension | iPhone portrait width; iPhone landscape height; iPad Split View narrow column |
| `.regular` | Expansive dimension | iPad full-screen width & height; iPhone Plus/Max landscape width |

```swift
@Environment(\.horizontalSizeClass) private var horizontalSizeClass
@Environment(\.verticalSizeClass) private var verticalSizeClass
```

### 1.2 Standard Layout Margins (`16 pt` / `20 pt`)
UIKit's `systemMinimumLayoutMargins` and Apple HIG align horizontal content margins to the horizontal size class:

| Horizontal Size Class | Standard Margin | Antifragile Token Mapping (`Af`) |
| :--- | :---: | :--- |
| `.compact` (iPhone portrait) | **16 pt** | `af.space.margin.compact` (`16`) |
| `.regular` (iPad, large iPhone landscape) | **20 pt** | `af.space.margin.regular` (`20`) |

- **Edge-to-Edge Backgrounds:** Full-bleed backgrounds, gradients, and `ScrollView` containers should extend edge-to-edge.
- **Readable Content:** Text blocks, cards, and interactive controls should align to the layout margins (`16 pt` / `20 pt`) and stay within comfortable line lengths (`60–75` characters on `.regular` widths).

---

## 2. Safe Area Insets & Hardware Avoidance

The **Safe Area** defines the region guaranteed to be free from obstruction by system bars and physical display cutouts:

| Inset Region | Hardware / System Feature | Layout Guidance |
| :--- | :--- | :--- |
| **Top Safe Area** | Status Bar, Notch, **Dynamic Island** | Never hardcode top offsets (e.g., `44 pt` or `59 pt`). Use system safe area guides so content clears the Dynamic Island and status bar on all devices. |
| **Bottom Safe Area** | **Home Indicator** (gesture bar), Tab Bar | Keep primary CTAs and interactive controls inside the bottom safe area so taps do not conflict with the Home Indicator swipe-up gesture. |
| **Leading / Trailing** | Rounded screen corners, landscape sensor housing | Respect horizontal safe area insets in landscape orientation. |
| **Keyboard Avoidance** | Software Keyboard | SwiftUI automatically adjusts `ScrollView` and root views for the keyboard safe area (`SafeAreaRegions.keyboard`). Only opt out via `.ignoresSafeArea(.keyboard)` for full-bleed background layers. |

### SwiftUI Safe Area Pattern
```swift
ZStack {
    // Background extends edge-to-edge
    Color(uiColor: .systemGroupedBackground)
        .ignoresSafeArea()

    // Foreground content respects safe areas and layout margins
    ScrollView {
        VStack(spacing: 16) {
            // Content
        }
        .padding(.horizontal, horizontalSizeClass == .compact ? 16 : 20)
    }
}
```

---

## 3. Touch Targets: `44×44 pt` HIG Minimum vs. `48 pt` Unified Target

### 3.1 Apple HIG Minimum
- Apple HIG mandates a minimum interactive touch target of **44 × 44 pt** on iOS and iPadOS (and **60 × 60 pt** on visionOS).
- If a visual icon or text link is smaller (e.g., a `24 × 24 pt` icon), its hit region **must** be expanded using padding or `.contentShape(Rectangle())` + `.frame(minWidth: 44, minHeight: 44)`.

### 3.2 Reconciling with the Unified Cross-Platform `48 pt` Target
When designing a multi-platform design system (iOS HIG `44 pt` + Material Design 3 `48 dp` + WCAG 2.2 AAA / AA):
- **Unified Token Strategy:** Standardize primary interactive controls (buttons, list rows, icon buttons, form inputs) on **`48 × 48 pt`** (`af.size.touchTarget.standard`) on iOS. Because `48 pt ≥ 44 pt`, it satisfies both Apple HIG and Material 3 with a single cross-platform component geometry.
- **Dense Chrome Exception:** For compact native iOS navigation bar items or inline accessories where `48 pt` would break native toolbar rhythm, enforce **`44 × 44 pt`** (`af.size.touchTarget.minimum`) as the strict floor—never go below `44 pt`.

```swift
Button(action: onClose) {
    Image(systemName: "xmark")
        .font(.body.weight(.semibold))
        .frame(minWidth: 44, minHeight: 44) // HIG minimum floor
        .contentShape(Rectangle())
}
```

---

## 4. SwiftUI Spring Animations & Reduce Motion

### 4.1 Built-in Spring Presets
Apple recommends physics-based springs over linear or rigid bezier curves because springs preserve velocity when interrupted by user gestures:

| SwiftUI Spring | Characteristics | Best Used For | Antifragile Token Mapping (`Af`) |
| :--- | :--- | :--- | :--- |
| `.snappy` | Quick response, subtle bounce | Toggles, segmented controls, micro-interactions | `af.motion.spring.snappy` |
| `.smooth` | Smooth curve, zero bounce | Sheet presentations, state transitions, layout reflows | `af.motion.spring.smooth` |
| `.bouncy` | Playful, higher bounce | Celebratory feedback, expressive cards, drag-release | `af.motion.spring.bouncy` |
| `.spring(duration:bounce:)` | Tunable duration (seconds) and bounce (`-1.0` to `1.0`) | Custom choreographed transitions | `af.motion.spring.custom` |

```swift
// Tunable spring example
withAnimation(.spring(duration: 0.35, bounce: 0.15)) {
    isExpanded.toggle()
}
```

### 4.2 Respecting `@Environment(\.accessibilityReduceMotion)`
Users with vestibular sensitivities enable **Settings > Accessibility > Motion > Reduce Motion**.
- Replace large spatial translations, 3D flips, scaling zooms, and parallax with subtle **opacity cross-fades** or instant state updates (`nil`).

```swift
struct AfExpandableBanner: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var isExpanded = false

    var body: some View {
        VStack {
            Text("Details")
        }
        .scaleEffect(reduceMotion ? 1.0 : (isExpanded ? 1.05 : 1.0))
        .opacity(isExpanded ? 1.0 : 0.85)
        .animation(reduceMotion ? .easeInOut(duration: 0.15) : .snappy, value: isExpanded)
    }
}
```

---

## 5. Official Apple Sources

- [Apple HIG — Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Apple HIG — Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Apple HIG — Accessibility (Motion)](https://developer.apple.com/design/human-interface-guidelines/accessibility#Motion)
- [SwiftUI Documentation — UserInterfaceSizeClass](https://developer.apple.com/documentation/swiftui/userinterfacesizeclass)
- [SwiftUI Documentation — Animation.spring(duration:bounce:blendDuration:)](https://developer.apple.com/documentation/swiftui/animation/spring(duration:bounce:blendduration:))
- [SwiftUI Documentation — EnvironmentValues.accessibilityReduceMotion](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion)
- [SwiftUI Documentation — View.ignoresSafeArea(_:edges:)](https://developer.apple.com/documentation/swiftui/view/ignoressafearea(_:edges:))
