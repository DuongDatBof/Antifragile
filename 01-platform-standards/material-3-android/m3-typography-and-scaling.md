# Material Design 3: Typography & Scaling Reference (Android / Jetpack Compose)

> **Scope:** Canonical token-oriented reference for the Material Design 3 (M3) 15-style baseline type scale, M3 Expressive emphasized variants, `sp` vs. `dp` units, Android 14+ nonlinear font scaling up to `200%`, Roboto + CJK/Hangul (`Noto Sans KR`) considerations, and the Jetpack Compose `Typography` / `TextStyle` API.

---

## 1. Complete 15-Style M3 Type Scale

The M3 type scale organizes typography into **5 semantic roles** (`Display`, `Headline`, `Title`, `Body`, `Label`), each with **3 size tiers** (`Large`, `Medium`, `Small`) for **15 baseline styles**.

### 1.1 Baseline Type Scale Tokens

| M3 Style | Compose `Typography` Property | Font Size (`sp`) | Line Height (`sp`) | Tracking (`sp`) | Default Weight | Primary Usage |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **Display Large** | `displayLarge` | `57.sp` | `64.sp` | `-0.25.sp` | Regular (`400`) | Hero numerals, onboarding splash |
| **Display Medium** | `displayMedium` | `45.sp` | `52.sp` | `0.0.sp` | Regular (`400`) | Large editorial/feature headers |
| **Display Small** | `displaySmall` | `36.sp` | `44.sp` | `0.0.sp` | Regular (`400`) | Prominent display headings |
| **Headline Large** | `headlineLarge` | `32.sp` | `40.sp` | `0.0.sp` | Regular (`400`) | Primary screen titles |
| **Headline Medium** | `headlineMedium` | `28.sp` | `36.sp` | `0.0.sp` | Regular (`400`) | Section headers |
| **Headline Small** | `headlineSmall` | `24.sp` | `32.sp` | `0.0.sp` | Regular (`400`) | Sub-section or large card titles |
| **Title Large** | `titleLarge` | `22.sp` | `28.sp` | `0.0.sp` | Regular (`400`) | `TopAppBar` titles, dialog headers |
| **Title Medium** | `titleMedium` | `16.sp` | `24.sp` | `+0.15.sp` | Medium (`500`) | List item titles, tab labels, card headers |
| **Title Small** | `titleSmall` | `14.sp` | `20.sp` | `+0.1.sp` | Medium (`500`) | Dense sub-headers, grouped list titles |
| **Body Large** | `bodyLarge` | `16.sp` | `24.sp` | `+0.5.sp` | Regular (`400`) | Primary long-form reading & input text |
| **Body Medium** | `bodyMedium` | `14.sp` | `20.sp` | `+0.25.sp` | Regular (`400`) | Secondary body copy, supporting text |
| **Body Small** | `bodySmall` | `12.sp` | `16.sp` | `+0.4.sp` | Regular (`400`) | Captions, helper text, metadata |
| **Label Large** | `labelLarge` | `14.sp` | `20.sp` | `+0.1.sp` | Medium (`500`) | `Button` labels, prominent CTAs, tabs |
| **Label Medium** | `labelMedium` | `12.sp` | `16.sp` | `+0.5.sp` | Medium (`500`) | `NavigationBar` labels, chips, badges |
| **Label Small** | `labelSmall` | `11.sp` | `16.sp` | `+0.5.sp` | Medium (`500`) | Micro-labels, timestamps, overlines |

### 1.2 Emphasized Type Scale Variants (M3 Expressive)

M3 Expressive adds **15 emphasized counterparts** (`displayLargeEmphasized` through `labelSmallEmphasized`, making **30 total styles**) for bold statements, active selection states, and high-priority UI callouts:
- **Size, Line Height, & Tracking:** Retain the exact same `fontSize`, `lineHeight`, and `letterSpacing` metrics as their baseline counterparts so swapping between baseline and emphasized states does not cause layout reflow.
- **Weight Step-Up:**
  - Baseline `Regular (400)` styles (`Display*`, `Headline*`, `TitleLarge`, `Body*`) step up to **`Medium (500)`** (or `SemiBold (600)` in expressive editorial contexts).
  - Baseline `Medium (500)` styles (`TitleMedium`, `TitleSmall`, `Label*`) step up to **`Bold (700)`** (or `SemiBold (600)`).
- **Compose Support:** Available in `androidx.compose.material3` (1.4+ / experimental expressive APIs) or modeled via custom `AfTypography` extension tokens using `TextStyle.copy(fontWeight = FontWeight.Medium / FontWeight.Bold)`.

---

## 2. `sp` vs. `dp` Units & Android 14+ Nonlinear Font Scaling

### 2.1 Unit Rules
- **`sp` (Scale-independent Pixels):** Used **exclusively** for `fontSize`, `lineHeight`, and `letterSpacing`. Scales with both screen density (`dpi`) and the user's system font-size accessibility preference.
- **`dp` (Density-independent Pixels):** Used for all structural layout dimensions (padding, margins, component heights, icon sizes, touch targets, corner radii).
- **Critical Rule:** **Never use `sp` for padding, margins, or fixed container heights.** Because font scaling is nonlinear on Android 14+, `4.sp + 20.sp` does not necessarily equal `24.sp` at elevated font scales.

### 2.2 Android 14+ Nonlinear Font Scaling (Up to `200%`)
Prior to Android 14 (API 34), system font scaling applied a uniform linear multiplier, causing large headlines (`32sp`–`57sp`) to grow to `64sp`–`114sp` and clip or break layouts.

Starting in **Android 14 (API 34)**:
- **Maximum scale:** System font scale supports up to **`2.0` (`200%`)**.
- **Nonlinear curve:** Small body and label text (`11sp`–`16sp`) scales aggressively up toward `200%` to preserve legibility, while large display and headline text (`28sp`–`57sp`) scales at a **progressively capped rate** so visual hierarchy is maintained without pushing content off-screen.
- **Design System Implications:**
  - Never hardcode fixed heights (`Modifier.height(48.dp)`) on containers holding multi-line or scaling text; use `Modifier.defaultMinSize(minHeight = 48.dp)` or `heightIn(min = ...)` so containers expand vertically when text wraps at `200%`.
  - Allow `Text` composables to wrap (`maxLines = Int.MAX_VALUE` by default) or use `TextOverflow.Ellipsis` only with deliberate fallback/expandable patterns.
  - Test all screens at **200% font scale** and **Display Size: Largest** on Compact (`< 600dp`) viewports.

---

## 3. Roboto Default & CJK / Hangul (`Noto Sans KR`) Considerations

- **Default Latin Typeface:** Android M3 defaults to **Roboto** (`FontFamily.Default` / `FontFamily.SansSerif`), with variable font support (`wght`, `wdth`) on modern Android releases.
- **CJK / Hangul Fallback (`Noto Sans KR`):**
  - Roboto does not contain Hangul, Hanja, Japanese, or Chinese glyphs; Android's system font fallback resolves Korean text to **Noto Sans KR** (part of the **Noto Sans CJK** superfamily).
  - **Line Height & Vertical Metrics:** Hangul and CJK ideographs are taller and denser than Latin lowercase glyphs. When using `Noto Sans KR` or mixed Latin + Hangul copy, ensure `lineHeight` has sufficient vertical breathing room (e.g., `1.4x–1.5x` for body sizes) and enable `PlatformTextStyle(includeFontPadding = false)` **only** after verifying ascender/descender clipping across Hangul syllables (`가–힣`).
  - **Tracking (`letterSpacing`):** Avoid large positive `letterSpacing` on Hangul/CJK text, as syllable blocks already carry built-in horizontal rhythm; keep `letterSpacing = 0.sp` or minimal adjustments for Korean localized strings.
  - **Line Breaking:** Use `LineBreak.Paragraph` or `LineBreak.Simple` thoughtfully for CJK/Korean prose so lines break naturally without orphaned characters.

---

## 4. Jetpack Compose `Typography` & `TextStyle` API

```kotlin
import androidx.compose.material3.Typography
import androidx.compose.ui.text.PlatformTextStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.sp

val AfFontFamily = FontFamily.Default // Resolves to Roboto + Noto Sans CJK fallback

private val DefaultLineHeightStyle = LineHeightStyle(
    alignment = LineHeightStyle.Alignment.Center,
    trim = LineHeightStyle.Trim.None,
)

val AfTypography = Typography(
    displayLarge = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 57.sp,
        lineHeight = 64.sp,
        letterSpacing = (-0.25).sp,
        lineHeightStyle = DefaultLineHeightStyle,
    ),
    displayMedium = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 45.sp,
        lineHeight = 52.sp,
        letterSpacing = 0.sp,
    ),
    displaySmall = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 36.sp,
        lineHeight = 44.sp,
        letterSpacing = 0.sp,
    ),
    headlineLarge = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 32.sp,
        lineHeight = 40.sp,
        letterSpacing = 0.sp,
    ),
    headlineMedium = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 28.sp,
        lineHeight = 36.sp,
        letterSpacing = 0.sp,
    ),
    headlineSmall = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 24.sp,
        lineHeight = 32.sp,
        letterSpacing = 0.sp,
    ),
    titleLarge = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 22.sp,
        lineHeight = 28.sp,
        letterSpacing = 0.sp,
    ),
    titleMedium = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 16.sp,
        lineHeight = 24.sp,
        letterSpacing = 0.15.sp,
    ),
    titleSmall = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.1.sp,
    ),
    bodyLarge = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp,
        lineHeight = 24.sp,
        letterSpacing = 0.5.sp,
        platformStyle = PlatformTextStyle(includeFontPadding = false),
    ),
    bodyMedium = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.25.sp,
    ),
    bodySmall = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 12.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.4.sp,
    ),
    labelLarge = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.1.sp,
    ),
    labelMedium = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.5.sp,
    ),
    labelSmall = TextStyle(
        fontFamily = AfFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.5.sp,
    ),
)
```

---

## 5. Official Sources

- Material Design 3 Typography & Type Scale Tokens: https://m3.material.io/styles/typography/type-scale-tokens
- Material Design 3 Applying Type: https://m3.material.io/styles/typography/applying-type
- Jetpack Compose Text & Typography: https://developer.android.com/develop/ui/compose/text/style-paragraph
- Android 14 Nonlinear Font Scaling: https://developer.android.com/about/versions/14/features#font-scaling
- AndroidX Compose `TypeScaleTokens.kt`: https://cs.android.com/androidx/platform/frameworks/support/+/androidx-main:compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt
