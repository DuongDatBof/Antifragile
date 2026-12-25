# Cross-Platform Design System for Native Kotlin / SwiftUI — Research (2026-10-05)

## 1. Context

- Most mobile teams maintain two native codebases (Jetpack Compose + SwiftUI) alongside a single design team and typically a single design file. Lyft captures this common reality: designers only have bandwidth for one design, most use iPhones and therefore design for iOS, leaving Android engineers to "figure out what it means on Android."
- Figma has positioned the design system as the primary vehicle for scale: variables + modes (Config 2023), Code Connect GA for React Native, iOS, and Android (Config 2024), along with iOS 18 and Material 3 UI kits pre-wired with Code Connect.
- The W3C DTCG token specification reached its stable `2025.10` release, including a Resolver module for theme, platform, and density contexts. Native code-generation tools (Style Dictionary, Tokens Studio, Supernova, `figma-export`) output Kotlin and Swift directly.
- Regulatory: The European Accessibility Act (EAA) took effect on June 28, 2025, for mobile apps in the EU—making WCAG AA compliance mandatory rather than optional.

## 2. Key Challenges with Native Kotlin + SwiftUI

1. **Two different coordinate and scaling systems for the same design decision.** Android uses `sp`/`dp`, the Material type scale, and nonlinear font scaling up to 200%; iOS uses `pt` and Dynamic Type mapped to text styles across 12 size levels. The same "body 16" produces two different results when users scale text. Fixed-height components break on both platforms.
2. **Drift between design and the two codebases.** Without shared tokens, each platform interprets spacing, color, and font weight independently. Buffer previously accumulated over 300 colors with "no single source of truth."
3. **Platform disparity.** Lyft's rule: a component is not considered done until it is complete across design, Android, and iOS; any divergence is treated as a bug.
4. **Platform-biased naming hinders adoption on the other OS.** For example, "navigation bar" (iOS) vs. "top app bar" (Android). Buffer noted that creating a naming system "both concise and respectful of each platform's conventions" was the hardest part.
5. **Users perceive non-native UI even when they cannot name why.** F. Biedenharn's user test (10 participants, DroidCon 2019): only 4/10 explicitly identified the platform mismatch, yet participants viewing the non-native version hesitated and made more errors.
6. **Figma cannot compute values** across variables, so every `platform × scale × theme` combination must be stored as a precomputed mode; plan tiers limit the total number of modes.
7. **Two different theme runtimes:** Compose uses `MaterialTheme` / `CompositionLocal`, while SwiftUI uses `Environment`. Kioko mirrors Compose's pattern in SwiftUI using protocols and property wrappers; the theming layer must be intentionally architected for both platforms.

## 3. Approaches Used by Major Design Systems

| System | Approach |
|---|---|
| **Lyft (Product Language)** | "Parity": platform-neutral naming, feasibility checks on both OSes before approval, deliberate decisions on when to follow the platform vs. the DS (e.g., adopting Android's 48×48 touch target for both), parallel engineering tasks, and migration cheat sheets. |
| **Spotify (Encore)** | Shared foundation (color tokens, typography, naming, component hierarchy) + Mobile/Web subsystems; added a shared middle layer between the foundation and each platform after finding the system had become "too flexible"; iOS, Android, and Web designers co-author a component outline before drawing. |
| **Microsoft Fluent 2** | Shared style names with platform-specific values, using system fonts (Body 1: iOS 17/22, Android 16/24). |
| **Adobe Spectrum** | Primitive → semantic → component token tiers; accepts platform-specific values while maintaining a unified taxonomy. |
| **Firefox Acorn** | iOS follows HIG + Dynamic Type; Figma library includes pre-built `xxxLarge` and `AX5` variants for every text style. |
| **Buffer (Popcorn To Go)** | Shared tokens + 3 kits: Android M3, iOS 26, and Custom; uses native components wherever available since they come pre-tested for accessibility, building custom components only when no native equivalent exists. |
| **Google / Apple** | Both Material 3 and HIG provide semantic tokens (`md.sys.color.primary`; `UIColor.label` / `systemBackground`) so apps specify intent/role while the OS resolves the value. |

Common pattern: **shared semantic tokens · platform-specific values · native components where possible · parallel cross-OS workflow**.

## 4. Token Naming and Standardization

- **Nathan Curtis framework:** `namespace` (system / theme / domain) → `object` (group / component / element) → `base` (category / concept / property) → `modifier` (variant / state / scale / mode). Use only the levels needed; start inside the component and promote to global only when ≥ 3 components share it.
- **Material 3:** `md.ref.palette.primary40` → `md.sys.color.primary` → `md.comp.filled-button.container.color`; Compose uses `MaterialTheme.colorScheme.primary`, `MaterialTheme.typography.bodyLarge`.
- **Atlassian:** `color.text.accent.blue`, `color.background.brand.bold`, `elevation.surface.raised` — `property.role.emphasis.state`; identical names across light and dark modes.
- **Apple:** semantic colors (`label`, `secondaryLabel`, `systemBackground`) and text styles (`.body`, `.headline`) — names express role, and the OS determines the value.
- **Lyft / Buffer:** neutral naming that avoids borrowing terminology from a single OS.
- **Standardization:** DTCG `2025.10` (format, color, and resolver: sets + modifiers for theme / platform / density) → Style Dictionary / Tokens Studio / `figma-export` generates Kotlin + Swift. Semantic-to-native API mappings live in token descriptions (e.g., `body/large` = `bodyLarge` / `.body`).

## 5. Formula for Cross-Platform Parity and Accessibility Compliance

1. Lock in standards and usage context upfront (WCAG 2.2 AA + target platforms + usage context).
2. Three-tier token architecture with platform-neutral semantic names shared across both OSes, and values resolved per `platform × scale` (× `theme`) mode.
3. Respect each OS's native scaling system: Android = MD3 + `sp` + Android 14 nonlinear curve; iOS = Apple text styles + Dynamic Type; keep type size differences ≤ 2 pt per semantic role.
4. Native-first components; build custom components only when no native equivalent exists; custom components must cover all interactive states (`focus`, `disabled`, `error`) and use `minHeight` instead of fixed `height`.
5. Document "use for / don't use for / contrast ratio" for every semantic token; verify contrast ratios via script without rounding.
6. Process parity: shared component outline → parallel tasks → not done until shipped on both platforms; divergence is a bug.
7. Token-to-code pipeline (DTCG + Style Dictionary) and Code Connect so engineers reference the exact native API.
8. Run accessibility checklists in Figma (color, typography, touch targets, states, naming) + on-device testing (200% font scale, `AX1–AX5`, screen readers).

## Sources

- Lyft, "A system built on parity" — designsystems.com
- Buffer, "Popcorn To Go" — buffer.com/resources/popcorn-to-go
- F. Biedenharn, "Gauging users' reactions to non-native UI" — uxplanet.org
- Figma Config 2024 recap — figma.com/blog/config-2024-recap; Forrester takeaways
- Figma forum, best practices multi-platform DS — forum.figma.com/t/.../34775
- Nathan Curtis, "Naming tokens in design systems"
- Thomas Kioko, SwiftUI design system from Android perspective
- Fluent 2 Typography; Adobe Spectrum tokens; Firefox Acorn; Spotify Encore (Figma blog)
- Material 3 design tokens; Apple HIG Typography / Color
- DTCG 2025.10 Resolver; Style Dictionary; figma-export (RedMadRobot); elementsinteractive/design-tokens
