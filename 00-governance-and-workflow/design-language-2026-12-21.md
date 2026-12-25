# Antifragile Design System — Design Language

> **Identity:** **Antifragile Design System** (`namespace: antifragile`, code prefix `Af`, e.g., `AfTheme`, `AfColors`, `AfTypography`)  
> **Platforms:** Native **Android (Kotlin / Jetpack Compose)** & **iOS (SwiftUI)**  
> **Checklist Coverage:** 10/10 Design Language criteria ([Brand & Guidelines](https://www.designsystemchecklist.com/category/design-language)) · [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md) §1.1 & §1.2

---

## 1. Vision, Purpose & Non-Goals

### Vision & Positioning
**Antifragile Design System** is a personal, brand-neutral mobile foundation built from hands-on work across **Android (Material Design 3)** and **iOS (Apple Human Interface Guidelines)**. It acts as a translation layer: UI/UX designers get practical Figma rules and visual intent, while Android and iOS engineers read exact semantic token names and native platform mappings.

Three practical goals guide every decision in the system:
1. **Designer-friendly, native-aware tokens:** Isolate raw values from components so designers work with semantic roles in Figma while each OS resolves native metrics.
2. **Shorter design-to-dev translation:** Give designers, Android engineers, and iOS engineers one shared vocabulary for roles, component anatomy, and interaction states.
3. **Practical personal extensibility:** Keep the foundation lean and modular so it adapts across personal and real-world mobile projects without rebuilding core rules.

### Target Readers & Dual Presentation
Every foundation guide and component spec follows a two-layer reading order:
- **Designer View (Primary):** Plain explanations, Figma variable choices, boolean properties, layout rules (`Hug` + `minHeight`), and visual Do/Don't examples for UI/UX designers.
- **Dev Translation (Compact Reference):** Exact semantic token names (`AfTheme`), Android Jetpack Compose (`MaterialTheme` + `AfExtendedColors`) mappings, iOS SwiftUI (`Environment` + Dynamic Type) mappings, and accessibility traits so engineers immediately see what each design decision means in code.

### Non-Goals (Explicit Boundaries)
1. **No forced 100% pixel identity across Android and iOS:** Each OS keeps its native typography scaling, touch ergonomics, and system navigation conventions.
2. **No decorative visual gimmicks:** Avoid glassmorphism, gratuitous gradients, or showcase animations that hurt legibility, contrast, or frame performance.
3. **No coupling between brand identity and functional status:** Functional roles (`primary`, `error`, `warning`, `success`, `info`) remain independent from `brand/*` so swapping brands preserves contrast and signal clarity.

---

## 2. Core Design Principles

Every principle carries two layers: **System Architecture** (how tokens and components are engineered) and **Practical UI Rule** (how designers and engineers make daily screen decisions).

### 1. Shared Semantics, Native Craft
- **System Architecture:** Unify semantic token names and component anatomy across Android and iOS while selectively adapting platform metrics, scaling curves, and system navigation (Approach 3; see [m3-vs-hig-mapping.md](../01-platform-standards/m3-vs-hig-mapping.md)).
- **Practical UI Rule:** Keep the mental model and task flow identical across both apps, and respect each platform's native navigation, alerts, and sheets so people rely on existing OS habits.

### 2. Subtractive Clarity & Affordance
- **System Architecture:** Establish visual hierarchy through typography scale, spacing steps, and tonal surface elevation. Cap decorative `brand/*` accents at ~5% of screen area.
- **Practical UI Rule:** Remove decorative chrome so frequent tasks stay visible at the front while secondary options sit in overflow menus or sheets. Make interactive controls immediately recognizable by shape, contrast, and label.

### 3. Smart Defaults & Safe Recovery
- **System Architecture:** Define predictable resting, pressed, focused, disabled, and error states across every interactive component spec.
- **Practical UI Rule:** Pre-select sensible defaults for common flows to cut setup effort. Confirm state changes immediately, validate inputs early to prevent mistakes, and pair destructive actions with clear undo paths or explicit confirmations.

### 4. Antifragile Through Real Friction
- **System Architecture:** Validate tokens and layouts against real production failure modes: `0.85×–2.0×` / `AX5` scaling, unrounded contrast pairs, dark/light glare, and OS drift.
- **Practical UI Rule:** Log every production defect or cross-platform snag in the [ADR & Mistake Log](adr-and-mistake-log-2026-12-21.md) and convert each lesson into a permanent guardrail in tokens, specs, or automated scripts.

### 5. Accessibility Built Into Architecture
- **System Architecture:** Bake **WCAG 2.2 A/AA + KWCAG 2.2** compliance directly into tonal pairs, `48×48dp` / `48×48pt` hit targets, flexible `Hug` + `minHeight` containers, and semantic labels.
- **Practical UI Rule:** Never rely on color alone to signal status or errors. Support screen readers, logical focus order, and OS Reduce Motion settings from the initial design frame.

### 6. Lean Combinatorics, High Reuse
- **System Architecture:** Favor `BOOLEAN` toggles, instance swaps, and composable slots over Cartesian variant explosions. Promote component-specific tokens to global only when `≥ 3` components share the same custom value.
- **Practical UI Rule:** Reuse existing core patterns before inventing one-off controls. When a screen genuinely requires a new pattern, document its cross-platform anatomy before building.

---

## 3. Voice & Tone

### Default UI Voice (Brand-Neutral Baseline)
Because multiple product domains inherit Antifragile, the default UI voice stays **Clear, Calm, and Practical**:
- **Clear:** Lead with the user's outcome in plain words. Omit internal codes and technical jargon.
- **Calm:** Stay steady during failures and warnings. Avoid alarmist phrasing, exclamation marks, or forced humor.
- **Practical:** Tell people what happened and what action resolves it in the fewest words possible.

### Tone Spectrum by Context

| Context | User State | Tone Adjustment | Example |
| :--- | :--- | :--- | :--- |
| **Routine Navigation & Labels** | Focused, scanning | Neutral, concise | `Account settings`, `Save changes` |
| **Success & Confirmation** | Relieved, moving on | Brief, reassuring | `Changes saved`, `Photo uploaded` |
| **Empty State** | Needs direction | Helpful, direct | `No saved items yet. Bookmark items to find them here.` |
| **Validation & System Errors** | Blocked, frustrated | Empathetic, constructive | `Enter a valid email address.` / `Connection lost. Retry when online.` |
| **Destructive Confirmation** | High stakes | Serious, explicit | `Delete 3 photos? This action cannot be undone.` |

---

## 4. Writing & Microcopy Guidelines

### House Writing Rules
- **Capitalization:** Use **Sentence case** uniformly across both Android and iOS for screen titles, tabs, buttons, labels, and dialogs (`Save changes`, `Notification settings`). Reserve proper nouns and acronyms (`Android`, `iOS`, `Wi-Fi`) for standard casing.
- **Punctuation:** Omit trailing periods on button labels, list titles, chips, tabs, and single-sentence tooltips. Use periods on multi-sentence helper copy, dialog descriptions, and inline error explanations. Never use exclamation marks (`!`) in functional UI copy.
- **Active Voice & Verb-First Actions:** Start action labels with a concrete verb (`Save`, `Download`, `Retry`). State who acts and what changes.
- **Numbers & Dates:** Use numerals (`3 items`, `15 min`) for faster scanning. Format dates, times, and currencies through OS locale formatters (`DateTimeFormatter` on Android, `Date.FormatStyle` on iOS).

### Component Microcopy (Do / Don't)

| Component | Do | Don't | Rule |
| :--- | :--- | :--- | :--- |
| **Action Buttons** | `Save changes` · `Delete draft` | `Submit` · `Yes` / `No` · `Click here` | Name the exact verb and object; keep labels to 1–3 words. |
| **Input & System Errors** | `Password must be at least 8 characters.` | `Invalid input (ERR_402).` | State what failed and how to fix it in `≤ 2` short lines; pair with an error icon. |
| **Destructive Dialogs** | Title: `Delete 3 items?` · Actions: `Cancel`, `Delete` | Title: `Are you sure?` · Actions: `No`, `Yes` | State the exact impact and count; match the confirm button verb to the title. |
| **Empty States** | `No downloads yet` + `Browse library` | `Nothing here.` | Explain why the view is empty and offer one primary next action. |
| **Snackbars & Toasts** | `Item archived` + `Undo` | `Your item has been successfully moved to the archive folder.` | Fit on 1–2 short lines; keep actions single-word (`Undo`, `Retry`, `View`). |

---

## 5. Terminology & Shared Glossary

### Product UI Terminology (Standard User-Facing Words)

| Preferred Term | Avoid | Distinction & Usage |
| :--- | :--- | :--- |
| **Sign in / Sign out** | `Log in` / `Login` / `Log out` | Use `Sign in` (verb) for actions and `Sign-in` (noun/adjective) only when needed. |
| **Delete** | `Erase`, `Trash`, `Remove` (when permanent) | Use **Delete** for permanent destruction; use **Remove** when detaching an item from a list or group while keeping the underlying object. |
| **Cancel** | `Abort`, `Nevermind` | Use **Cancel** to discard an in-progress flow; use **Close** or **Done** to dismiss read-only sheets. |
| **Retry** | `Try again later` (on buttons) | Short, scannable button label for failed network or sync actions. |
| **Settings** | `Preferences`, `Options`, `Config` | Standard label for app-level configuration on both Android and iOS. |
| **Select** | `Choose`, `Pick` | Consistent verb for dropdowns, radio groups, and multi-select lists. |

### Shared Designer ↔ Android ↔ iOS Glossary
Use the **Antifragile Term** in Figma libraries, design reviews, PR titles, and Jira tickets so designers and mobile engineers refer to the exact same component.

| Antifragile Term | Android (Material 3 / Compose) | iOS (Apple HIG / SwiftUI) | Scope Classification |
| :--- | :--- | :--- | :---: |
| **Top App Bar** | `TopAppBar` / `CenterAlignedTopAppBar` | `NavigationStack` + `.navigationTitle` | `Adapted` |
| **Bottom Navigation** | `NavigationBar` | `TabView` (Tab Bar) | `Native` |
| **Bottom Sheet** | `ModalBottomSheet` | `.sheet()` + `.presentationDetents` | `Adapted` |
| **Dialog / Alert** | `AlertDialog` / `AfDialog` | `.alert()` / `AfDialog` | `Adapted` (`Native` for OS alerts/permissions) |
| **Text Field** | `OutlinedTextField` | `TextField` + custom container | `Adapted` |
| **Switch** | `Switch` | `Toggle` | `Adapted` |
| **Snackbar / Toast** | `SnackbarHost` | Custom overlay toast banner | `Shared` |
| **Chip** | `FilterChip` / `AssistChip` | Custom pill toggle / button | `Adapted` |
| **Touch Target** | `48dp` minimum hit box (`minimumInteractiveComponentSize`) | `48pt` unified hit box (exceeds HIG `44pt` baseline) | `Shared` |

---

## 6. Brand Assets & Multi-Brand Isolation

Antifragile defines a swappable **brand integration frame** so any adopting product can express its identity without altering functional usability.

### Swappable `brand/*` Layer
- Brand identity lives strictly inside `brand/*` semantic tokens (`brand-default`, `brand-deep`, `brand-subtle`, `on-brand`).
- **Strict Decoupling:** Functional roles (`primary`, `error`, `warning`, `success`, `info`, `surface-*`) never alias or depend on `brand/*`.
- **Brand Accent Budget:** Cap decorative brand surfaces (logo marks, hero accents, campaign banners) at **~5% of visible screen area** so primary actions remain unmistakable.

### Logo & Brand Mark Rules
- **Clearspace:** Maintain padding around the mark equal to at least the mark's cap-height (`≥ space-8` / `8dp`–`8pt`).
- **Minimum Size:** Render standalone icon marks at `≥ 24dp`/`24pt` and full wordmarks at `≥ 80dp`/`80pt` wide to preserve stroke legibility.
- **Theme Variants:** Provide dedicated Light-mode and Dark-mode monochrome logo assets; never invert a full-color logo automatically.
- **Misuse (Don't):** Never stretch aspect ratios, apply unverified drop shadows, place a logo on unmasked busy photography, or recolor a brand mark using `error` or `warning` status tokens.

### Imagery & Illustration Direction
- **Standard Aspect Ratios:** Lock media containers to **`16:9`** (video/hero media), **`4:3`** (cards/previews), and **`1:1`** (avatars/thumbnails) to prevent layout shift.
- **Text Over Imagery:** Always place text or icons rendered over photography on `scrim` or `surface-translucent` to guarantee **`≥ 4.5:1`** contrast regardless of image brightness.
- **Empty-State Illustrations:** Build illustrations primarily from neutral surface and outline tokens (`on-surface-variant`, `surface-container-high`) with **at most one `brand-default` accent** so illustrations adapt smoothly across Light, Dark, and multi-brand themes.

---

## 7. Accessibility & Internationalization (`i18n` / `RTL`) Guardrails

### Locked Accessibility Baseline

| Dimension | Baseline Standard | Optional Preset / Extension |
| :--- | :--- | :--- |
| **Compliance Target** | **WCAG 2.2 A/AA + KWCAG 2.2** (ref. EN 301 549) | **Outdoor / High-Glare Preset** (`7:1` key text contrast, `56dp`/`56pt` primary targets) |
| **Contrast (Unrounded)** | Normal text `≥ 4.5:1`; large text, icons, `outline`, and composited states (`hover`/`focus`/`pressed`) `≥ 3:1` | Outdoor key text `≥ 7:1` |
| **Dynamic Text Scaling** | Android `0.85×–2.0×` (nonlinear) · iOS `xSmall`–`AX5` · floor `≥ 11px` at `0.85×` | Flexible `Hug` + `minHeight` containers only |
| **Touch Targets** | Unified **`48×48dp` / `48×48pt`** minimum hit area | `56×56` for outdoor/gloved primary controls |
| **Assistive Tech & Motion** | Explicit accessible role, label, state announcements, logical focus order, and OS **Reduce Motion** instant-fade fallback | Pause auto-dismissing overlays while TalkBack or VoiceOver is active |

### Internationalization (`i18n`) & `RTL` Rules
- **Verified Locales:** **English (`EN`)** and **Korean (`KO`)** using native system font stacks (`Roboto` + `Noto Sans KR` on Android; `SF Pro` + `Apple SD Gothic Neo` on iOS).
- **Text Expansion & Wrapping:** Reserve **`≥ 30%`** horizontal expansion room in buttons, tabs, and chips; enforce **`1.5×` body line-height** so Hangul and multi-line wrapped copy never clip.
- **Locale-Safe Formatting:** Never concatenate translated sentence fragments in code; use parameterized string resources (`strings.xml` / `Localizable.xcstrings`) with proper pluralization rules and OS date/time/currency formatters.
- **RTL-Ready Layout:** Author all padding and alignment using logical **`start` / `end`** properties (never hardcoded `left` / `right`), and mirror directional icons (back arrows, chevrons, progress tracks) while keeping media playback controls and checkmarks unmirrored.
