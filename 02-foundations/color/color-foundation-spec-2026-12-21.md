# Color Architecture & Naming Method — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Token Source:** [`04-tokens/tokens.json`](../../04-tokens/tokens.json) · **Platform Reference:** [`m3-vs-hig-mapping.md`](../../01-platform-standards/m3-vs-hig-mapping.md)

---

## 1. Color Selection Formula & Perceptual Contrast Science

Build any project's color system from perceptual luminance math before picking decorative brand swatches.

### 1.1 Perceptual Color Space (`HCT` / `OKLCH`)
Standard `HSL` produces uneven visual brightness across hues: yellow at `50%` lightness appears far brighter than blue at `50%` lightness, breaking contrast consistency when teams swap brand hues. Author tonal palettes in a perceptual space (**Material HCT** or **OKLCH**) where the Tone axis (`T = 0–100`) tracks human luminance perception (`CIE L*`).

### 1.2 Tone-Delta Formula (Predictable WCAG Contrast)
Because Tone maps directly to perceptual lightness, the absolute tone difference between foreground (`T_fg`) and background (`T_bg`) predicts WCAG 2.2 contrast across every hue (verified by automated `L*` scan):

```text
ΔTone = |T_fg - T_bg|

ΔTone ≥ 40  ──▶  Contrast ≥ 3.17:1  (Large text, icons, control outlines, focus rings)
ΔTone ≥ 51  ──▶  Contrast ≥ 4.50:1  (WCAG 2.2 AA normal body text — Δ50 reaches only 4.48:1)
ΔTone ≥ 63  ──▶  Contrast ≥ 7.00:1  (WCAG AAA / Outdoor high-glare key text; Δ70 reaches 9.15:1)
```

### 1.3 Unrounded WCAG 2.2 Verification & Composited State Layers
1. **Relative Luminance Formula:** Linearize sRGB channels using the WCAG 2.2 threshold `0.04045`, compute `L = 0.2126·R + 0.7152·G + 0.0722·B`, and evaluate `Ratio = (L_lighter + 0.05) / (L_darker + 0.05)`. Never round ratios upward (`4.49:1` fails AA). Treat APCA as a secondary check only because WCAG 3 has no finalized contrast algorithm.
2. **Cross-Platform Large Text Threshold:** Use **`≥ 24pt/sp regular`** or **`≥ 19pt/sp bold`** so text satisfies both WCAG (`24px` / `18.66px` bold) and Apple (`18pt`) simultaneously.
3. **Composited State Layer Check (LL-002):** Interactive controls apply a semi-transparent `on-*` overlay on interaction (`hover 8%`, `focus 10%`, `pressed 10%`, `dragged 16%`). Alpha-composite that overlay onto the resting background first, then re-verify `≥ 4.5:1` for text and `≥ 3.0:1` for icons/borders. For example, a brand red (`#E2231A`) on `#FFFFFF` passes at rest (`4.68:1`) yet drops to **`3.78:1`** when pressed with a `10%` overlay (`#E7E7E7`), failing AA. Automated checks live in [`04-tokens/scripts/verify-tokens.ps1`](../../04-tokens/scripts/verify-tokens.ps1).

---

## 2. Why Material Design 3 Naming Over Apple HIG

Antifragile targets native Android (Jetpack Compose) and iOS (SwiftUI) from one semantic token layer. Comparing both platform naming models shows why **MD3 role-pair naming** scales better across multi-project mobile teams.

| Evaluation Axis | Material Design 3 Style (Adopted) | Apple HIG Style | Why MD3 Wins for Cross-Platform Systems |
| :--- | :--- | :--- | :--- |
| **Foreground / Background Pairing** | Explicit `role` + `on-role` pairs (`primary` / `on-primary`, `surface` / `on-surface`) | Unpaired foregrounds (`label`, `secondaryLabel`) vs. backgrounds (`systemBackground`) | Designers and engineers see valid contrast pairs directly in the token name, preventing mismatched text on colored fills. |
| **Surface Depth Hierarchy** | Unified 6-step tonal ladder (`surface-container-lowest` → `highest`) | Split into `standard` (`systemBackground` 1–3) and `grouped` (`systemGroupedBackground` 1–3) plus `Base`/`Elevated` | One linear surface ladder handles cards, sheets, dialogs, and Dark Mode elevation across both OSes without duplicating background sets. |
| **Multi-Brand Decoupling** | Pure functional roles (`primary`, `error`, `surface`) independent of physical hue names | Status colors carry physical hue names (`systemRed`, `systemBlue`, `systemOrange`) | Swapping a client's brand palette requires zero token renames and keeps semantic intent clear in code reviews. |
| **Contrast Automation** | Built on `HCT` `0–100` tones with predictable `ΔTone` contrast rules | Relies on OS-managed dynamic traits and translucent `Material` vibrancy | Any new product palette can be validated mathematically in CI (`tokens.json`) before writing platform UI code. |
| **Native Code Ergonomics** | Maps 1:1 to Compose `MaterialTheme.colorScheme` and cleanly to SwiftUI `Environment` (`AfTheme`) | Native to UIKit/SwiftUI; requires awkward translation into Compose `ColorScheme` | Both Android and iOS share identical `camelCase` identifiers (`AfTheme.colors.surfaceContainerHigh`). |

---

## 3. Three Color Pillars: Neutral, Semantic, and Branding

Separating color into three strict pillars keeps screens legible across any domain and prevents brand updates from breaking accessibility.

### 3.1 Pillar 1: Neutral Colors (~85–90% of Screen Area)
Neutrals form the structural canvas, depth hierarchy, typography legibility, and control boundaries.

| Sub-Group | Semantic Tokens | Light Tone | Dark Tone | Purpose |
| :--- | :--- | :---: | :---: | :--- |
| **Surface Ladder** | `surface-container-lowest` → `surface` → `low` → `container` → `high` → `highest` | `100 → 90` | `4 → 22` | Screen canvas, cards, bottom sheets, dialogs, filled inputs (Dark Mode uses luminance steps for depth) |
| **Foreground Text & Icons** | `on-surface`, `on-surface-variant`, `on-surface-muted` | `10`, `30`, `40` | `95`, `80`, `70` | Primary copy, secondary metadata, captions (paired with type size hierarchy) |
| **Boundaries** | `outline`, `outline-variant` | `50`, `80` | `60`, `30` | `outline` (`≥ 3:1`) for input/button borders; `outline-variant` for decorative dividers |
| **Disabled & Media Overlays** | `surface-disabled`, `on-surface-disabled`, `scrim`, `surface-translucent` | Solid / Alpha | Solid / Alpha | Solid disabled tokens ensure predictable contrast (ADR-005); `scrim` guarantees `≥ 4.5:1` over photos |

### 3.2 Pillar 2: Semantic / Functional Colors (~5–10% of Screen Area)
Semantic colors communicate interactive priority and system status. Each role ships as a verified four-token quartet (`role`, `on-role`, `role-container`, `on-role-container`).

| Functional Role | Tokens | Light / Dark Tones | Usage & Guardrail |
| :--- | :--- | :---: | :--- |
| **Primary Action** | `primary`, `on-primary`, `primary-container`, `on-primary-container` | `40/100/90/10` · `80/15/25/90` | Primary buttons, active switches, main calls to action |
| **Secondary Accent** | `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container` | `40/100/90/10` · `80/20/20/90` | Supporting filters, tonal secondary buttons, quiet highlights |
| **Tertiary Accent** | `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container` | `40/100/90/10` · `80/15/25/90` | Complementary third accent (teal) balancing primary and secondary roles |
| **Error / Destructive** | `error`, `on-error`, `error-container`, `on-error-container` | `40/100/90/10` · `80/20/20/90` | Validation failures, destructive actions; always paired with an icon or text label |
| **Warning** | `warning`, `on-warning`, `warning-container`, `on-warning-container` | Verified AA | Cautionary banners, degraded connectivity, reversible risk |
| **Success** | `success`, `on-success`, `success-container`, `on-success-container` | Verified AA | Completed uploads, verified status badges |
| **Info** | `info`, `on-info`, `info-container`, `on-info-container` | Verified AA | Neutral announcements, helper callouts |

---

## 4. Branding Color & Mechanisms for Applying Brand onto Neutral

Branding sits in a dedicated `brand/*` group (`brand-default`, `brand-deep`, `brand-subtle`, `on-brand`) so product teams can apply visual identity onto the neutral foundation without breaking functional contrast or status legibility.

### Three Brand-on-Neutral Integration Strategies

| Strategy | How It Works | Best Fit | Guardrails |
| :--- | :--- | :--- | :--- |
| **A. Brand-Isolated Accent (Antifragile Default)** | Keep Neutrals pure/cool and `primary` + `status` roles independent. Apply `brand/*` strictly to logo marks, hero headers, onboarding accents, and empty-state highlights. | Multi-tenant apps, utility/media tools, brands with bright yellow/red/neon logos | Cap `brand/*` surfaces at **~5% of visible screen area** so `primary` calls to action remain unmistakable. |
| **B. Subtle Neutral Tinting (Chroma `4–8`)** | Inject the Brand Hue at low chroma (`C = 4–8`) into Tier 1 Neutral primitives (`neutral-*`, `neutral-variant-*`). Every surface carries subtle brand warmth or coolness across 90% of the screen. | Consumer lifestyle, fintech, or editorial apps wanting cohesive atmosphere | Keep Chroma `≤ 8` on backgrounds so `on-surface` contrast stays `≥ 4.5:1` and surfaces stay visually calm. |
| **C. Brand-Mapped Primary** | Point Tier 2 `primary` to a WCAG-calibrated tone (`T-40` Light / `T-80` Dark) of the Brand Hue, while keeping `brand/*` available for exact logo hexes. | Single-brand consumer apps where CTA buttons must carry the brand hue | **Lock `error`, `warning`, `success`, and `info` completely separate.** If the brand hue is red or orange, shift `primary` or fall back to Strategy A so CTAs never look like errors. |

---

## 5. Solid Interactive States, Decorative Colors, Tonal Style & Translucency

### 5.1 Solid Interactive States (9-System Industry Benchmark, ADR-006)
An audit of 9 public cross-platform design systems shows that **6 systems** rely on solid state tokens (Microsoft Fluent 2, Atlassian ADS, Adobe Spectrum, Shopify Polaris, GitHub Primer, Salesforce SLDS), **1 system** uses a solid-leaning hybrid (IBM Carbon), and **2 systems** use alpha state layers (Material Design 3, Uber Base). Antifragile adopts **selective solid state tokens** so designers bind one variable per state directly in Figma and contrast stays mathematically fixed across Light and Dark modes:

| State | Mechanism | Semantic Tokens | Platform Translation |
| :--- | :--- | :--- | :--- |
| **Hover / Pressed** | Explicit Solid Tokens (core interactive roles) | `surface-hovered/pressed`, `primary-hovered/pressed`, `primary-container-hovered/pressed`, `secondary-hovered/pressed`, `secondary-container-hovered/pressed`, `tertiary-hovered/pressed`, `error-hovered/pressed` | SwiftUI maps directly inside `ButtonStyle` (`isPressed`); Compose binds `collectIsPressedAsState()` or pairs with native `ripple` (`theme.state-layer` `8% / 10% / 16%`). |
| **Selected** | Explicit Solid Container | `selected-container` + `on-selected-container` | Separates persistent selection from momentary press feedback. |
| **Disabled** | Explicit Solid Neutral | `surface-disabled`, `on-surface-disabled`, `outline-disabled` | Removes hue and opacity hacks; passes Apple Sufficient Contrast. |
| **Focus Border & Ring** | Stroke Escalation + Offset Ring | `focus-ring` (`≥ 3:1`) + `stroke-focus` (`2dp`) + `2dp` offset | Prevents ring from blending into filled buttons; preserves OS TalkBack/VoiceOver focus indicators (WCAG `2.4.7`, `2.4.11`, `1.4.11`). |

### 5.2 Decorative / Categorical Colors (Non-Semantic)
Aligned with **Adobe Spectrum** (limit categorical palettes to `≤ 8` distinguishable hues) and **Atlassian ADS** (non-semantic accent ramps), Antifragile provides **6 non-semantic decorative pairs** (`purple`, `teal`, `magenta`, `orange`, `indigo`, `lime`) for tags, avatars, and category badges:
- **Tokens:** `decorative-<hue>-container` + `on-decorative-<hue>-container` (12 tokens, verified `≥ 4.5:1` across Light and Dark).
- **Guardrail:** Keep decorative tokens strictly for visual grouping; reserve `error`, `warning`, `success`, and `info` exclusively for system status.

### 5.3 Tonal Style & Translucent / Materials Rules
- **Tonal Style (Default for Medium Emphasis):** Use `surface-container-*` for layered depth at `0dp` elevation and `<role>-container` + `on-<role>-container` for medium-emphasis tonal buttons, chips, and selected states. Tonal style carries zero GPU blur cost across Compose, SwiftUI, Flutter, and React Native.
- **Translucent / Materials (Restricted Chrome & Media Only):**
  - **iOS (SwiftUI):** Native `.regularMaterial` / `.thinMaterial` handles hardware blur, vibrancy, and automatic fallback when `@Environment(\.accessibilityReduceTransparency)` is enabled (Apple HIG requirement).
  - **Android (Jetpack Compose):** `Modifier.blur()` blurs internal content (surface blur) and requires API 31+ (`RenderEffect`); real-time backdrop blur over scrolling lists incurs high GPU/memory cost. Use high-opacity tonal fills or solid `surface-container` on Android, and keep `surface-translucent` (`76%` dark backing pill) strictly for controls over media.

---

## 6. Naming Formula & Token Architecture Guardrails

### 6.1 Naming Formula (MD3-Aligned)
```text
Tier 1 (Global Primitive):   <family>-<tone>
                             Example: neutral-98, neutral-6, blue-40, red-80

Tier 2 (Semantic Color):     [on-]<role>[-container][-<emphasis>][-<state>]
                             Example: surface-container-high, on-surface-variant, primary-container

Tier 2 (Brand Isolated):     brand-<variant>
                             Example: brand-default, brand-deep, brand-subtle, on-brand
```

| Tool / Target | Separator & Casing | Example |
| :--- | :--- | :--- |
| **Figma Variables** | `/` grouping + `kebab-case` | `color/surface-container-high` · `brand/default` |
| **W3C DTCG `2025.10` JSON** | `kebab-case` (no spaces, no `{ } .`, no leading `$`) | `surface-container-high` · `brand-default` |
| **Android Compose & iOS SwiftUI** | Unified `camelCase` via Code Syntax | `AfTheme.colors.surfaceContainerHigh` · `AfTheme.colors.brandDefault` |

### 6.2 Token Tiering Rules & Pitfalls to Avoid
1. **Strict Two-Tier Alias (`Max Depth = 2`):** `Tier 2 (Theme)` always aliases `Tier 1 (Global)`. Never store raw hex values in Tier 2, and never bind Tier 1 primitives directly onto components or screens.
2. **Defer Tier 3 (Component Tokens):** Add a component-specific token tier (`button-primary-bg`) only when **≥ 3 components** share the exact same custom override (ADR-002). Premature Tier 3 layers multiply maintenance overhead without improving theming flexibility.
3. **Zero Mode or Hue Leakage:** Never name Tier 2 tokens by appearance (`dark-card-bg`) or physical color (`blue-cta`). Semantic names remain invariant across Light, Dark, and multi-brand themes.
4. **Enforce Figma Variable Scopes:** Assign strict scopes (`FRAME_FILL` for `surface-*`, `TEXT_FILL` / `SHAPE_FILL` for `on-*`, `STROKE_COLOR` for `outline*`) and never leave `ALL_SCOPES` enabled so designers cannot accidentally bind a surface token to body text.
5. **Solid Disabled Tokens:** Strip chroma to neutral gray, remove elevation/pressed states, and use explicit `surface-disabled` (`1.1–1.3:1` against page background) + `on-surface-disabled` (`3.0–4.0:1` against container) so disabled controls stay legible and compliant across Android and Apple Sufficient Contrast.

---

## 7. Project Custom Palettes & Extended Tokens

Keep **Antifragile Core** (`81/81` semantic color tokens) lean and brand-neutral. When an individual project needs custom brand hues or domain-specific roles (such as `recording`, `live`, or `vip`), layer them in a separate extension file and Figma collection so Core upgrades remain isolated.

### 7.1 Two Extension Types
- **Custom Color Palette:** Preserve all 81 Core semantic token names. Generate a new perceptual tonal ramp and redirect `brand/*` (or `primary*`) aliases to the new ramp.
- **Extended Tokens:** Reserve Core strictly for cross-project roles. Place domain-specific roles under `extended/<role>` and promote a role into Core only when `≥ 3` projects require it.

### 7.2 Five-Step Extension Workflow
1. **Generate Contrast-First Ramps:** Author new hues in **HCT** (Material Color Utilities) or **Adobe Leonardo** targeting `ΔTone ≥ 51` (`4.5:1`) and `ΔTone ≥ 40` (`3:1`). Generate 10 tone stops (`10, 15, 25, 30, 35, 40, 70, 75, 80, 90`) for interactive accents with solid states, or 5 stops (`10, 20, 35/40, 80, 90`) for static roles.
2. **Package as a Quartet + Optional Solid States:** Ship every extended role with `<role>`, `on-<role>`, `<role>-container`, and `on-<role>-container`, adding `<role>-hovered` and `<role>-pressed` when interactive.
3. **Separate Figma Collections:** Keep `Antifragile Core` read-only (`Global` + `Theme`). Add `Project Global` (`Value` mode, `scopes = []`) and `Project Extended` (`Light` / `Dark` modes, strict scopes + Code Syntax) in the project file.
4. **Layer via W3C DTCG `2025.10` Resolver:** Store overrides and extensions in `04-tokens/projects/<project>.tokens.json` (see [`_example-extension.tokens.json`](../../04-tokens/projects/_example-extension.tokens.json)) and append a `project` modifier in `tokens.resolver.json` so last-wins resolution applies automatically.
5. **Translate to Native Code & Verify:** Expose project roles through Jetpack Compose `CompositionLocalProvider(LocalProjectColors provides ...)` and SwiftUI `@Environment(\.projectColors)` with identical `camelCase` identifiers, then run automated WCAG 2.2 verification across Light and Dark before publishing.
