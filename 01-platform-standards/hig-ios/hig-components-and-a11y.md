# Apple HIG & SwiftUI: Components & Accessibility (VoiceOver)

> **Scope:** Canonical Apple Human Interface Guidelines (HIG) and SwiftUI reference for core iOS component anatomy, native interaction patterns, and VoiceOver accessibility modifiers for the **Antifragile Design System** (`antifragile` / `Af`).

---

## 1. Core HIG & SwiftUI Component Anatomy

### 1.1 Navigation & Structure

| Component | SwiftUI API | HIG Anatomy & Best Practices |
| :--- | :--- | :--- |
| **NavigationStack / NavigationBar** | `NavigationStack`, `NavigationLink`, `.navigationTitle(_:)`, `.toolbar` | Hierarchical drill-down navigation. Always provide a clear title and preserve the native back button and edge-swipe gesture. Use `.navigationBarTitleDisplayMode(.large)` for top-level views and `.inline` for detail views. |
| **TabView (Tab Bar)** | `TabView`, `Tab` (iOS 18+) / `.tabItem` | Top-level peer destinations (**2–5 tabs** recommended; avoid overflow "More" tabs). Keep tab items visible even if a section is empty—display an empty state inside the tab instead of hiding/disabling the tab button. |
| **List** | `List`, `Section`, `.listStyle(.insetGrouped)` | Single-column scrollable data rows. Prefer `.insetGrouped` on iOS for settings and structured forms; supports native swipe actions (`.swipeActions`), selection, and reorder. |

### 1.2 Actions & Selection Controls

| Component | SwiftUI API | HIG Anatomy & Best Practices |
| :--- | :--- | :--- |
| **Button** | `Button`, `.buttonStyle(.borderedProminent \| .bordered \| .plain)` | Communicates instantaneous actions. Use `role: .destructive` for deletions and `.borderedProminent` for the single primary CTA per view. Minimum **44 × 44 pt** touch target (`48 pt` unified). |
| **Toggle** | `Toggle("Label", isOn: $flag)` | Binary On/Off state. On iOS, place switch toggles inside `List`/`Form` rows with a clear descriptive label. Never rely solely on green/gray color to indicate state. |
| **Picker** | `Picker`, `.pickerStyle(.menu \| .segmented \| .wheel \| .navigationLink)` | Mutually exclusive selection. Use `.segmented` for 2–5 short options, `.menu` for compact inline selection, and `.navigationLink` for long lists. |
| **Slider** | `Slider(value:in:step:)` | Continuous or stepped bounded range selection. Provide minimum/maximum value labels or icons when context isn't obvious; ensure VoiceOver announces current value/percentage. |

### 1.3 Text Input & Feedback

| Component | SwiftUI API | HIG Anatomy & Best Practices |
| :--- | :--- | :--- |
| **TextField / SecureField** | `TextField`, `SecureField`, `.textContentType(_:)`, `.keyboardType(_:)` | Single-line editable text (masked for `SecureField`). Always set `.textContentType` (e.g., `.emailAddress`, `.password`) for AutoFill and `.submitLabel` (`.done`, `.search`, `.next`) for keyboard ergonomics. |
| **ProgressView** | `ProgressView(value:total:)`, `ProgressView()` | Determinate progress bar (known duration/steps) vs. indeterminate spinner (`ProgressView()`). Pair determinate bars with descriptive status text. |

### 1.4 Modality & Overlays

| Component | SwiftUI API | HIG Anatomy & Best Practices |
| :--- | :--- | :--- |
| **Sheet & PresentationDetents** | `.sheet(isPresented:)`, `.presentationDetents([.medium, .large])`, `.presentationDragIndicator(.visible)` | Focused, temporary tasks. Always provide an explicit dismissal path ("Cancel" / "Done") alongside swipe-down dismissal. Use `.medium` detents to preserve parent context underneath. |
| **Alert** | `.alert(_:isPresented:actions:message:)` | Interruptive modal for critical information or irreversible confirmations. Keep title concise, message optional/brief, and limit to 1–2 actions (`role: .cancel`, `role: .destructive`). |
| **ConfirmationDialog** | `.confirmationDialog(_:isPresented:titleVisibility:actions:)` | Action sheet anchored to an action (e.g., "Delete Draft" or "Share Options"). Prefer over `Alert` when presenting 2+ contextual choices or destructive confirmations triggered by a button. |

---

## 2. VoiceOver & SwiftUI Accessibility Modifiers

Native SwiftUI controls (`Button`, `Toggle`, `Slider`, `Picker`) inherit VoiceOver support automatically. Custom views, composite cards, and icon-only controls require explicit accessibility semantics.

### 2.1 Essential Accessibility Modifiers

| Modifier | Purpose | Best Practice |
| :--- | :--- | :--- |
| `.accessibilityLabel(_:)` | Concise, localized name read by VoiceOver | Describe *what* the element is (e.g., `"Close"`), **not** its type (`"Close button"`—traits already announce `"Button"`). |
| `.accessibilityValue(_:)` | Current dynamic state or value | Use for custom progress rings, sliders, or multi-state controls (e.g., `"75 percent"`, `"Selected"`). |
| `.accessibilityHint(_:)` | Explains the *result* of activating the control | Keep brief and action-oriented (e.g., `"Double-tap to archive this message"`). Omit if the label already makes the action obvious. |
| `.accessibilityAddTraits(_:)` | Declares interactive or structural role | Add `.isButton`, `.isHeader`, `.isSelected`, or `.updatesFrequently` to custom non-native views. Use `.isHeader` on section titles for rotor navigation. |
| `.accessibilityElement(children:)` | Controls grouping of child views | Use `.combine` on composite rows/cards so VoiceOver reads all text as a single swipe stop; use `.ignore` + custom label when building custom canvas graphics; use `.contain` to group while keeping children individually focusable. |
| `.accessibilityHidden(_:)` | Hides decorative elements from VoiceOver | Apply `true` to purely decorative dividers, background shapes, or redundant icons. |

### 2.2 Composite Component Example

```swift
struct AfStatusCard: View {
    let title: String
    let subtitle: String
    let progress: Double
    let onTap: () -> Void

    var body: some View {
        Button(action: onTap) {
            HStack(spacing: 12) {
                Image(systemName: "arrow.triangle.2.circlepath")
                    .accessibilityHidden(true) // Decorative; info is in combined label

                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(.headline)
                    Text(subtitle)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }

                Spacer()

                Text("\(Int(progress * 100))%")
                    .font(.callout.monospacedDigit())
            }
            .padding(16)
            .frame(minHeight: 48) // Unified cross-platform touch target
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel("\(title), \(subtitle)")
        .accessibilityValue("\(Int(progress * 100)) percent complete")
        .accessibilityHint("Opens sync details")
    }
}
```

---

## 3. Official Apple Sources

- [Apple HIG — Navigation Bars](https://developer.apple.com/design/human-interface-guidelines/navigation-bars)
- [Apple HIG — Tab Bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Apple HIG — Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- [Apple HIG — Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles)
- [Apple HIG — Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- [Apple HIG — Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [SwiftUI Documentation — NavigationStack](https://developer.apple.com/documentation/swiftui/navigationstack)
- [SwiftUI Documentation — TabView](https://developer.apple.com/documentation/swiftui/tabview)
- [SwiftUI Documentation — Picker](https://developer.apple.com/documentation/swiftui/picker)
- [SwiftUI Documentation — TextField](https://developer.apple.com/documentation/swiftui/textfield)
- [SwiftUI Documentation — SecureField](https://developer.apple.com/documentation/swiftui/securefield)
- [SwiftUI Documentation — List](https://developer.apple.com/documentation/swiftui/list)
- [SwiftUI Documentation — Slider](https://developer.apple.com/documentation/swiftui/slider)
- [SwiftUI Documentation — ProgressView](https://developer.apple.com/documentation/swiftui/progressview)
- [SwiftUI Documentation — ConfirmationDialog](https://developer.apple.com/documentation/swiftui/view/confirmationdialog(_:ispresented:titlevisibility:presenting:actions:))
- [SwiftUI Documentation — Accessibility Modifiers](https://developer.apple.com/documentation/swiftui/view-accessibility)
