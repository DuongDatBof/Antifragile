# Custom Webfonts & Native App Brand Fonts — Implementation, Checklist & Advice

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [typography-research-synthesis-2026-12-25.md](./typography-research-synthesis-2026-12-25.md)  
> **Related Modules:** [typography-scale-and-systems-research-2026-12-25.md](./typography-scale-and-systems-research-2026-12-25.md) · [typography-spacing-connection-research-2026-12-25.md](./typography-spacing-connection-research-2026-12-25.md)  
> **Target Platforms:** **Responsive Web (Any Custom Font)** · **Android (Compose)** · **iOS (SwiftUI / UIKit)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)

---

## 1. Strategic Decision Framework: OS Native vs. Hybrid Brand vs. Full Brand

Antifragile DS defaults to **OS Native fonts** (`Roboto` / `SF Pro` / `system-ui` per **ADR-001**). When a specific product or website requires a custom or brand typeface, choose one of three intentional tiers:

| Strategy | Where Brand Font Applies | Best For | Trade-Offs |
| :--- | :--- | :--- | :--- |
| **1. OS Native** *(Antifragile Default)* | None — uses `Roboto`, `SF Pro`, `system-ui` | Multi-project core apps, productivity tools, speed-critical products | `0 KB` bundle/download cost; native Dynamic Type & CJK out of the box; relies on color, layout, and iconography for brand identity. |
| **2. Hybrid Brand** *(Recommended for Branded Apps & Sites)* | **`Display` & `Headline` only**; `Body` & `Label` stay OS Native (or ultra-legible UI sans) | Consumer apps, e-commerce, editorial/marketing websites | Strong brand character in hero/headers while keeping body legibility, small-size optical tuning, CJK fallback, and APK/IPA weight lean (`1–2` font weights). |
| **3. Full Brand** | Every role (`Display` → `Label`) | Flagship brands with dedicated type engineering (e.g., Airbnb Cereal, Atlassian Sans) | Maximum brand coherence, but requires full licensing across Web + App, manual Dynamic Type + `Bold Text` wiring on iOS, diacritic/CJK QA, and ongoing bundle/CLS budgets. |

> **Token Isolation Rule:** Never rename semantic roles (`display-large` → `label-small`) when adopting a custom/brand font. Swap only `global.typography.font-family.*` via the W3C DTCG `2025.10` Resolver brand layer.

---

## 2. Custom Fonts on Websites (Any Custom Webfont)

### 2.1 Modern Delivery & Performance Mechanics
1. **Format — WOFF2 Only:** Ship `.woff2` exclusively (universal modern browser support; ~30% smaller than WOFF/TTF). Prefer **1 Variable Font** (`wght` axis) over 4–6 static weight files whenever the variable file is smaller than the combined weights you actually use.
2. **Subsetting & `unicode-range` (Critical for Multilingual Sites):**
   - Strip unused scripts/glyphs into separate `unicode-range` blocks (`latin`, `latin-ext`, `vietnamese`, `korean` dynamic chunks).
   - Browsers only download a subset when a character in that range appears on screen—shrinking multi-megabyte multilingual fonts down to `~15–40 KB` for initial Latin/Vietnamese paint.
3. **Self-Hosting vs. Third-Party CDN:**
   - **Self-host WOFF2** on your own domain/CDN with `Cache-Control: public, max-age=31536000, immutable`.
   - Avoids extra DNS/TLS handshakes, benefits from HTTP/2–3 connection reuse, prevents third-party tracking/GDPR issues, and guarantees font availability offline/behind corporate firewalls.
4. **Preload Only the Critical Above-the-Fold Font:**
   - Preload at most **1–2** critical files (e.g., primary regular/variable WOFF2). Always include `crossorigin` or browsers will fetch the font twice!
   ```html
   <link rel="preload" href="/fonts/brand-sans-var.woff2" as="font" type="font/woff2" crossorigin />
   ```
5. **`font-display` Strategy:**
   - **`font-display: swap`** *(default for brand/editorial)*: Shows fallback text immediately (zero invisible text / FOIT), swaps when loaded. Must be paired with metric overrides below to prevent CLS.
   - **`font-display: optional`** *(strict performance / zero-CLS)*: Uses the custom font only if cached or loaded within `~100ms`; otherwise keeps the fallback for that navigation and caches the custom font for the next page view.

### 2.2 Zero-CLS Fallback Metric Matching (`@font-face` Overrides)
Swapping from a system fallback to a custom font causes **Cumulative Layout Shift (CLS)** when their character widths or vertical metrics differ. Match the fallback font's exact box metrics using CSS `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override`:

```css
/* 1. Primary custom webfont */
@font-face {
  font-family: "BrandSans";
  src: url("/fonts/brand-sans-latin-vi.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0102-0103, U+0110-0111, U+1EA0-1EF9; /* Latin + Vietnamese */
}

/* 2. Metric-matched local fallback to eliminate layout shift (CLS ≈ 0) */
@font-face {
  font-family: "BrandSans Fallback";
  src: local("Arial"), local("Helvetica Neue"), local("Roboto");
  size-adjust: 103%;
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}

:root {
  --af-font-brand: "BrandSans", "BrandSans Fallback", system-ui, -apple-system,
    "Segoe UI", Roboto, "Noto Sans KR", "Apple SD Gothic Neo", sans-serif;
}
```

### 2.3 Web Font Performance Budgets
- **Critical first-paint fonts:** **`≤ 100 KB`** total WOFF2 (ideally `≤ 60 KB` for Latin/Vietnamese).
- **Family count:** Max **1–2 families** (e.g., 1 Brand Sans/Display + 1 Monospace for code; avoid loading 3+ families).
- **Weight count:** Max **3–4 weights** (`400, 500, 600, 700`) or 1 variable file. Never load `100`/`200`/`300` unless used for large hero display (`≥ 36px`).

---

## 3. Brand Fonts on Native Mobile Apps (Android + iOS)

### 3.1 Android (Jetpack Compose)
1. **Bundled (`res/font/`) vs. Downloadable Google Fonts:**
   - **Bundled `.ttf`/`.otf`:** Guaranteed offline availability on first launch; ideal for proprietary brand fonts or 1–2 display weights.
   - **Downloadable Fonts (`androidx.compose.ui:ui-text-google-fonts`):** Fetches open-source fonts via Google Play Services at runtime and shares cache across apps—keeps APK size small. Always define a clean fallback if offline.
2. **Variable Fonts (`FontVariation` on API 26+):** Pack multiple weights/widths into one binary:
   ```kotlin
   val BrandFontFamily = FontFamily(
       Font(
           resId = R.font.brand_sans_variable,
           weight = FontWeight.Normal,
           variationSettings = FontVariation.Settings(FontVariation.weight(400)),
       ),
       Font(
           resId = R.font.brand_sans_variable,
           weight = FontWeight.SemiBold,
           variationSettings = FontVariation.Settings(FontVariation.weight(600)),
       ),
   )
   ```
3. **Preserve `sp` & Nonlinear Scaling:** Always specify `fontSize` and `lineHeight` in **`.sp`** so Android 14+ nonlinear scaling (`200%`) works automatically. Never hardcode fixed container heights (**LL-001**).
4. **CJK / Hangul & Diacritic Safety:** Android automatically falls back to `Noto Sans KR` for missing Hangul glyphs. Test mixed Brand Latin + `Noto Sans KR` lines and Vietnamese diacritics (`ệ, ữ, ắ`) before enabling `PlatformTextStyle(includeFontPadding = false)`.

### 3.2 iOS (SwiftUI & UIKit)
1. **Register in `Info.plist` (`UIAppFonts`):** Bundle `.ttf`/`.otf` in the app target and list exact filenames under `UIAppFonts` (*Fonts provided by application*).
2. **Mandatory Dynamic Type Wiring (`relativeTo` / `UIFontMetrics`):**
   - **Never** use `.font(.custom("BrandFont", fixedSize: 17))` for readable UI text—it completely breaks Dynamic Type (`AX1–AX5`) and fails accessibility audits!
   - Always bind to a semantic text style via `.font(.custom("BrandFont-Regular", size: 17, relativeTo: .body))` (SwiftUI) or `UIFontMetrics(forTextStyle: .body).scaledFont(for:)` (UIKit).
3. **Mandatory `Bold Text` Accessibility Support (`@Environment(\.legibilityWeight)`):**
   - Unlike `SF Pro`, custom fonts do **not** thicken automatically when users enable **Settings > Accessibility > Display & Text Size > Bold Text**. Wire `legibilityWeight` explicitly:
   ```swift
   struct AfBrandFontModifier: ViewModifier {
       @Environment(\.legibilityWeight) private var legibilityWeight
       let regularName: String
       let boldName: String
       let size: CGFloat
       let style: Font.TextStyle

       func body(content: Content) -> some View {
           let activeFont = (legibilityWeight == .bold) ? boldName : regularName
           content.font(.custom(activeFont, size: size, relativeTo: style))
       }
   }
   ```
4. **Bundle Budget & CJK Fallback:** Keep bundled brand fonts **`≤ 300–500 KB`** total. Do **not** bundle a 5–15 MB CJK font unless CJK brand typography is an explicit core product requirement—let iOS fall back cleanly to `Apple SD Gothic Neo` for Korean.

---

## 4. 12-Point Evaluation Checklist (Before Adopting Any Custom/Brand Font)

| # | Gate | Verification Check (Web & Native App) |
| :---: | :--- | :--- |
| **1** | **Licensing (EULA)** | Confirm explicit legal rights for **Desktop (Figma)**, **Web (`@font-face` / pageview cap)**, AND **Mobile App binary embedding** (or verify **SIL OFL / Apache 2.0** open-source license). |
| **2** | **X-Height & Proportions** | Check that lowercase x-height is generous enough to remain crisp at `12–14px` UI sizes without needing oversized containers. |
| **3** | **Open Apertures** | Inspect `c, e, s, a` at `12px` on a non-Retina / standard-DPI display—counters must stay open and never blur into closed blobs. |
| **4** | **Ambiguous Glyphs** | Verify **`I` (capital i), `l` (lowercase L), `1` (one)** and **`O` (letter O), `0` (zero)** are visually distinct (essential for OTPs, IDs, prices, passwords). |
| **5** | **Tabular Numerals** | Verify `tnum` / `tabular-nums` / `.monospacedDigit()` support if the product displays tables, timers, or live counters. |
| **6** | **Vietnamese Diacritics** | Test stacked marks (`Tiếng Việt: ệ, ữ, ắ, ử, ộ`) at `1.5×` line-height—confirm diacritics are native to the font (not ugly system fallback substitutions) and never clip. |
| **7** | **Korean / CJK Pairing** | Test mixed `English + 한국어` on the same line—confirm visual height, stroke weight, and baseline align smoothly with `Noto Sans KR` / `Apple SD Gothic Neo`. |
| **8** | **Weight Coverage** | Confirm clean `Regular (400)`, `Medium (500)`, `SemiBold (600)`, and `Bold (700)` weights exist (avoid synthetic/faux bolding by the browser or OS). |
| **9** | **Web Performance & CLS** | WOFF2 + `unicode-range` subsetting + `≤ 100 KB` critical payload + `@font-face` `size-adjust` fallback verified at `CLS ≈ 0`. |
| **10** | **App Binary Budget** | Bundled mobile font assets `≤ 300–500 KB` (or Downloadable Fonts on Android); zero unused weights/italics shipped. |
| **11** | **Dynamic Scaling & Bold Text** | Verified at Android `200%` nonlinear scaling, iOS `AX5` + `Bold Text` (`legibilityWeight`), and Web `200%` / `400%` (`320px`) reflow. |
| **12** | **WCAG `1.4.12` & Optical Trim** | Survives simultaneous `1.4.12` text-spacing override with zero clipping (`Hug + minHeight`, **LL-001**); optical alignment verified in buttons/badges. |

---

## 5. Practitioner Advice & Common Pitfalls

1. **Default to Hybrid Brand on Mobile Apps:** Putting the brand font on `Display` / `Headline` and keeping `Roboto` / `SF Pro` on `Body` / `Label` delivers 80% of the visual brand impact at 20% of the engineering, licensing, and accessibility risk.
2. **Never Let Browsers or OSes Synthesize Faux Bold / Faux Italic:** If a component requests `font-weight: 600` or `Bold Text` without a matching font file/axis, engines smear strokes artificially, hurting contrast and kerning.
3. **Audit Fallback Fonts Visibly:** Always test your website with network throttling / blocked `.woff2` requests to confirm the `BrandSans Fallback` renders cleanly with zero layout jump.
4. **Watch Out for Metric Drift When Swapping Fonts:** Different fonts at the same `16px` size can have wildly different visual x-heights and line-box baselines—always re-run your component button/input optical checks (`H_min = LH + 2·Py`) after any font change.
5. **Never Hardcode Brand Font Names Inside Components:** Bind components to semantic typography tokens (`AfTheme.typography.headlineMedium` / `--af-font-display`) so future rebrands swap in one file.

---

## 6. Source Authority Audit (All 9 Research Modules)

An audit of all external references across `02-foundations/spacing-layout/` (5 files) and `02-foundations/typography/` (4 files) confirms **100% authoritative sources** (zero unverified blogs or dead external links):

- **Tier 1 — Official Standards & Platform Vendors:** W3C (`w3.org` WCAG 2.2 & COGA), MDN (`developer.mozilla.org`), Google `web.dev` & Chrome Developers (`developer.chrome.com`), Google Fonts Knowledge (`fonts.google.com/knowledge`), Android Developers (`developer.android.com`), Apple Developer & HIG (`developer.apple.com`), Material Design 3 (`m3.material.io`), IBM Carbon (`carbondesignsystem.com`), Atlassian ADS (`atlassian.design`), Shopify Polaris (`polaris.shopify.com`), Microsoft Fluent 2 (`fluent2.microsoft.design`).
- **Tier 2 — Recognized UX Research & Design System Authorities:** Baymard Institute (`baymard.com`), Robert Bringhurst (*The Elements of Typographic Style*), Nathan Curtis / EightShapes (`medium.com/eightshapes-llc`), Elliot Dahl (`designsystems.com`), Adam Wathan & Steve Schoger (*Refactoring UI*), Utopia (`utopia.fyi`, paired with MDN `clamp()`).

### Verified Sources for This Module
- **web.dev — Best practices for fonts**: https://web.dev/articles/font-best-practices
- **web.dev — CSS `size-adjust` for `@font-face`**: https://web.dev/articles/css-size-adjust
- **Chrome Developers — Improved font fallbacks (CLS)**: https://developer.chrome.com/blog/font-fallbacks
- **MDN — `@font-face`, `font-display`, `unicode-range`, `size-adjust`**: https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face
- **Google Fonts Knowledge — Choosing Type & Licensing**: https://fonts.google.com/knowledge
- **Android Developers — Work with fonts in Compose (Bundled, Downloadable, Variable)**: https://developer.android.com/develop/ui/compose/text/fonts
- **Apple Developer — Scaling Fonts Automatically (`UIFontMetrics`)**: https://developer.apple.com/documentation/uikit/scaling-fonts-automatically
- **Apple Developer — SwiftUI `Font.custom(_:size:relativeTo:)` & `legibilityWeight`**: https://developer.apple.com/documentation/swiftui/font/custom(_:size:relativeto:) · https://developer.apple.com/documentation/swiftui/environmentvalues/legibilityweight
