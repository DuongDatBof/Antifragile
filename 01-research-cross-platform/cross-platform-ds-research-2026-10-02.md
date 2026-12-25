# Research — Cross-Platform Design Systems: How Teams Solve iOS / Android

> 2026-10-02 · Supports the Typography system decision for the App (`claude/typography-a11y-plan-2026-10-02.md`).

## 1. Four Common Approaches

| Approach | Method | Examples | Strengths | Weaknesses |
|---|---|---|---|---|
| **1. Brand-first** | Single custom brand typeface and fixed type scale across all platforms | Airbnb (Cereal), Atlassian (Atlassian Sans), VSCO | Strong brand identity; single set of numbers | Must manually implement text scaling (Dynamic Type) for custom fonts; app feels non-native; font licensing and script support costs (e.g., Vietnamese / Korean) |
| **2. Platform-native** | Designed separately for each OS following HIG / Material | WhatsApp | Familiar to users; leverages built-in OS components | Effectively two separate products; weak brand differentiation |
| **3. Shared semantics, platform-specific values** | Shared token / role names, platform-specific values and system fonts | Microsoft Fluent 2, Adobe Spectrum, Firefox Acorn, Viber (mixed) | Single shared language for design and engineering; feels native and supports system text scaling out of the box | Requires maintaining a mapping table and a synchronization workflow |
| **4. Same sizes, font swap only** | Keeps the same type scale numbers, swapping only Roboto ↔ SF | Flutter Material (default), Material Components for iOS | Lowest effort | Type sizes diverge from other iOS apps; requires manually wiring scaling to each style |

## 2. Case Study Evidence

- **Microsoft Fluent 2:**
  - Shared style names (`Body 1`, `Caption`, `Title`) with platform-specific values and system fonts. For example, `Body 1`: iOS 17/22 pt, Android 16/24 sp, Web 14/20 px.
  - Stated rationale: using system fonts "to ensure a familiar and accessible experience across platforms."
  - This directly matches Option B for the App (`body/large`: Android 16, iOS 17).
- **Adobe Spectrum:**
  - Three-tier token architecture: `primitive` → `semantic` → `component`.
  - Explicitly accepts that "token values may differ between platforms to support differences in sizing, density, theming, or platform capabilities." Despite differing implementations, everything remains "rooted in the same taxonomy, terminology, and design language."
- **Firefox Acorn (Mozilla):**
  - iOS type scale follows Apple HIG and SF Pro.
  - Figma library provides pre-built **xxxLarge** and **AX5** variants for every style so designers can mock large text sizes.
  - Acknowledges that some components still require manual overrides due to Figma limitations.
- **Spotify Encore:**
  - Consists of a shared foundation (color tokens, type styles, naming conventions, component hierarchy) and two subsystems: Mobile and Web.
  - In 2022, they realized "the pendulum had swung too far towards flexibility." Their fix was adding a shared layer between the foundation and each platform, aiming for "the middle path between perfect consistency and total platform independence."
  - Process: iOS, Android, and Web designers jointly audit and write a component outline (anatomy, naming, accessibility, variants) before drawing in Figma.
- **Airbnb Cereal:**
  - Rationale for a custom typeface: "There's not really a single universal system font that does this" (Karri Saarinen).
  - Trade-off: they had to invest heavily in legibility across all sizes.
- **Atlassian:**
  - Chose a custom font because system fonts "having different weights, character spacing, and baselines, we would never be able to create a single user experience."
  - The article does not address Dynamic Type or mobile text scaling.
- **Flutter / Material on iOS:**
  - Flutter automatically swaps the font per platform (Android Roboto, iOS San Francisco) but **does not change type sizes**.
  - Material Components for iOS previously included `MDCFontScaler` to scale Material typography with Dynamic Type. That repository was archived on December 11, 2025: Google no longer maintains transplanting Material onto iOS.
  - Guidance for translating Material 3 to iOS: Roboto + type scale → "system font + Dynamic Type," i.e., "translation over transplant."
- **Smashing Magazine (2015):** categorizes approaches into brand-oriented (VSCO), platform-oriented (WhatsApp), and mixed (Viber: shared colors and icons, platform-native navigation). Conclusion: "The only thing that matters is users."
- **Academic study (Hanyang Hu, Queen's University):**
  - Sample: 19 native apps and 24 hybrid apps available on both iOS and Android.
  - Users rated perceived quality (star ratings, complaint themes) differently across the two platforms, even for hybrid apps.
  - Conclusion: sharing code does not automatically produce a consistent user experience.

## 3. Tooling and Token Standards

- **W3C Design Tokens Community Group:** First stable Design Tokens specification **2025.10** (Final CG Report, October 28, 2025), comprising 3 modules: Format, Color, and **Resolver** (handles contexts such as theme or platform).
- **Style Dictionary (Amazon):** transforms a single token source into outputs for iOS, Android, CSS, and JS. **Theo** (Salesforce) served a similar role but was archived on June 9, 2025.
- **Figma variables:** supports platform modes (iOS / Android). Supernova's playbook recommends keeping 1–3 modes per collection and separating collections by context. However, Figma cannot compute across variables, so previewing scaled text still requires dedicated modes for each `platform × scale` combination.

## 4. Takeaways for the App

1. The chosen direction (based on MD3, shared tokens, platform-specific values) aligns with **Approach 3**, the same model used by Fluent 2 and Spectrum—no need to invent a new pattern.
2. Evidence supports **Option B**:
   - Fluent 2 uses iOS Body = 17 (matching Apple's default) for the same role that uses 16 on Android.
   - Google has discontinued maintaining Material-on-iOS transplants.
   - the App uses system fonts (Roboto / SF), making native text scaling a built-in advantage with zero custom scaling overhead.
3. **Scale breakpoints in Figma:** Acorn uses `xxxLarge` + `AX5`. We can either replace the proposed iOS `AX2` breakpoint with `AX5` (stress-test breakpoint) or keep `AX2` (≈ 200%, matching Android `2.0`). Needs stakeholder sign-off.
4. **Spotify-style governance:** classify components into:
   - **Shared:** Record button, Live View overlay, Media player, media card;
   - **Adapted:** shared anatomy with platform-specific values (button, list, text field);
   - **Native:** OS Alert, picker, share sheet, system navigation.
   Document this classification in each component's specification.
5. **Next step once Figma stabilizes:** export tokens to DTCG `2025.10`-compliant JSON and use Style Dictionary to generate `Type.kt` (Compose) and `Typography.swift` so engineers do not enter values manually. Depends on dev team adoption.

## Sources

- Fluent 2 Typography — https://fluent2.microsoft.design/typography
- Adobe Spectrum Design tokens — https://spectrum.adobe.com/page/design-tokens
- Firefox Acorn iOS typography — https://acorn.firefox.com/latest/mobile/styles/typography/i-os-sY8HuQc0
- Figma Blog, Spotify Encore — https://www.figma.com/blog/creating-coherence-how-spotifys-design-system-goes-beyond-platforms/
- designsystems.com, Spotify — https://designsystems.com/how-spotifys-design-system-goes-beyond-platforms/
- AIGA Eye on Design, Airbnb Cereal — https://eyeondesign.aiga.org/airbnbs-new-typeface-is-a-case-study-in-unified-accessible-design/
- Atlassian, Implementing typography at scale — https://www.atlassian.com/blog/design/implementing-typography-at-scale-the-journey-behind-the-screens
- Flutter platform adaptations — https://docs.flutter.dev/ui/adaptive-responsive/platform-adaptations
- Material Components iOS Typography — https://github.com/material-components/material-components-ios/blob/develop/components/Typography/README.md
- Material 3 → iOS HIG translation — https://vp0.com/blogs/material-3-to-ios-hig-translation-ui-figma
- Smashing Magazine, Multiplatform UI adaptation — https://www.smashingmagazine.com/2015/09/approaches-for-multiplatform-ui-design-adaptation/
- H. Hu, Perceived Quality Consistency of Cross-Platform Mobile Apps — https://qspace.library.queensu.ca/items/bc74fc95-1b06-4f79-92e2-40014dbacc59
- Design Tokens Technical Reports 2025.10 — https://www.designtokens.org/tr/2025.10/
- Theo (Salesforce) — https://github.com/salesforce-ux/theo
- Style Dictionary (AWS blog) — https://aws.amazon.com/blogs/opensource/style-dictionary-trust-design-consistency/
- Supernova, Figma variables multi-mode — https://www.supernova.io/guides/supernova-figma-variables-playbook/1-mastering-figma-variables/multi-mode-setups
