# Spacing, 8px Grid & Spatial Taxonomy — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [layout-research-synthesis-2026-12-25.md](./layout-research-synthesis-2026-12-25.md)  
> **Target Platforms:** **Android (Compose `dp`)** · **iOS (SwiftUI `pt`)** · **Web (CSS `px` / `rem`)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)  
> **Replaces:** Spacing theory & benchmark portions of `spacing-layout-research-2026-10-09.md`

---

## 1. Why the 8px Grid (with 4px Sub-Grid & 2px Optical Nudge)

The `8px` spatial unit is the industry default across mobile and web design systems because it balances **technical precision** with **visual clarity**:

- **Clean pixel-density math:** Modern screens render at `1×`, `1.5×`, `2×`, `3×`, and Android density buckets (`mdpi 1×`, `hdpi 1.5×`, `xhdpi 2×`, `xxhdpi 3×`, `xxxhdpi 4×`). Multiples of `8` divide into whole pixels across `1×`, `1.5×` (`12px`), `2×` (`16px`), and `4×` (`32px`), eliminating sub-pixel anti-aliasing blur.
- **Faster decisions, stronger rhythm:** Constraining choices to ~11–13 deliberate steps eliminates micro-debates (`13px` vs. `14px` vs. `15px`) and produces predictable cadence across screens built by different teams.
- **Practical 3-tier increment discipline:**

| Increment | Role | Valid Use Cases | Avoid For |
| :---: | :--- | :--- | :--- |
| **`8px`** | **Primary Rhythm** | Card padding, section gaps, control heights (`32, 40, 48, 56, 64`), screen margins (`16, 24, 32`). | Tight icon-to-label alignment when `8px` looks detached. |
| **`4px`** | **Micro Sub-Grid** | Compact gaps (`4, 12, 20`), icon-to-label spacing, label-to-input offset, badge padding. | Defining arbitrary intermediate macro steps (`28, 36, 44`) without proof of need. |
| **`2px`** | **Optical Escape Hatch** | Hairline borders, focus-ring offsets, badge overhangs, subtle vertical glyph nudges. | Layout spacing, gutters, margins, or container padding. |

---

## 2. Soft Grid vs. Hard Grid

| Dimension | Hard Grid | Soft Grid *(Recommended Default)* |
| :--- | :--- | :--- |
| **Mechanism** | Every element edge snaps strictly to a global, canvas-wide `8px` coordinate matrix. | Elements maintain `4px`/`8px` **relative spacing** between siblings without locking to global coordinates. |
| **Code Alignment** | Weak — text wrapping, fluid containers, and browser/OS rendering break global coordinates immediately. | Direct 1:1 match with **Figma Auto Layout**, **Compose `Row`/`Column`**, **SwiftUI `HStack`/`VStack`**, and **CSS Flex/Grid**. |
| **Accessibility & i18n** | Breaks under `200%` (Android) / `AX5` (iOS) / `400%` zoom (Web) or stacked diacritics (Vietnamese, Korean). | Resilient — containers hug wrapped content while preserving consistent `padding` and `gap`. |
| **Best Used For** | Icon construction (`24×24`), avatars, static print/marketing artboards. | **All product UI, responsive web apps, and reusable Design Systems.** |

---

## 3. Spatial Taxonomy (Nathan Curtis Model)

Popularized by **Nathan Curtis** (*Space in Design Systems*), naming space by **spatial intent** gives designers and engineers a shared language that maps directly to code properties:

| Role | Axis & Definition | Common UI Examples | Typical Token Steps |
| :--- | :--- | :--- | :--- |
| **`Inset`** | Equal padding on all 4 sides | Cards, dialogs, bottom sheets, tiles | `12, 16, 24` |
| **`Inset Squish`** | Horizontal padding > Vertical padding | Buttons, chips, badges, table cells | `16×8`, `24×12`, `12×4` |
| **`Inset Stretch`** | Vertical padding > Horizontal padding | Tall inputs, vertical editorial cards | `12×16`, `16×24` |
| **`Stack`** | Vertical gap between stacked siblings | Label → Input, Heading → Body, Card → Card | `4, 8, 16, 24` |
| **`Inline`** | Horizontal gap between side-by-side siblings | Icon → Text, Button → Button, Chip → Chip | `4, 8, 12` |
| **`Section / Macro`** | Major vertical separation between groups | Page bands, dashboard sections, settings groups | `32, 40, 48, 64, 80` |

### Gestalt Proximity Rule: `Internal ≤ External`
Space **inside** a logical group must always be **smaller than or equal to** the space **outside** separating it from adjacent groups. When this ratio holds, UI communicates structure *without* heavy borders or nested boxes.

```text
┌─ Card / Form Group (inset: 16px) ─────────────────────┐
│  Field Label                                          │
│                   ← stack: 4px  (belongs to input)    │
│  [ Input Field ]                                      │
│                   ← stack: 16px (next field in group) │
│  Field Label                                          │
│                   ← stack: 4px                        │
│  [ Input Field ]                                      │
└───────────────────────────────────────────────────────┘
                    ← section: 32px (new group / CTA)
[ Primary Action Button ]
```

---

## 4. Mature Design System Benchmarks

| System | Base Unit | Scale Progression (`px` / `dp` / `pt`) | Naming Pattern | Key Lesson |
| :--- | :---: | :--- | :--- | :--- |
| **Material Design 3** | `4dp` / `8dp` | `4, 8, 12, 16, 24, 32, 40, 48, 56, 64` | Functional component/layout metrics | `4dp` micro, `8dp` macro rhythm; generous touch clearance (`48dp`). |
| **Apple HIG** | `4pt` / `8pt` | Margins `16pt` (`.compact`) / `20pt` (`.regular`); `8pt` grouping | System guides (`layoutMarginsGuide`) | Prioritize visual grouping & readable measure over rigid pixel grids. |
| **IBM Carbon** | `8px` | `2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160` | `$spacing-01` → `$spacing-13` | Non-linear jump at macro tier (`48 → 64 → 80 → 96 → 160`). |
| **Atlassian (ADS)** | `8px` | `0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80` | `space.0` → `space.1000` (`100 = 8px`) | Multiplier naming clearly signals the `8px` anchor unit. |
| **Shopify Polaris** | `4px` / `8px` | `0, 100 (4), 200 (8), 300 (12), 400 (16), 500 (20), 600 (24)...` | Numeric scale on `<BlockStack>` / `<InlineStack>` | Enforce spacing via layout primitives, not ad-hoc margins. |
| **Microsoft Fluent 2** | `4px` | `0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48` | Axis-aware (`spacingHorizontalM`, `spacingVerticalL`) | Supports both dense desktop software and touch mobile UI. |
| **Antifragile DS (Current)** | `4px` / `8px` | `0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48` | `space-0` → `space-48` (`kebab-case`, DTCG `2025.10`) | Lean 2-tier primitive scale; macro stops `64`/`80` recommended. |

> **Key synthesis (Elliot Dahl & *Refactoring UI*):** Never use a purely linear scale (e.g., `+8px` forever). Tight steps (`2, 4, 8, 12, 16, 20, 24`) are essential inside components; wider steps (`32, 40, 48, 64, 80`) are essential between sections so visual hierarchy stays unmistakable.

---

## 5. White Space, Optical Math & Density

### 5.1 White Space Principles
- **Macro vs. Micro:** Macro space frames major sections and directs attention; micro space separates words, lines, icons, and input labels for scannability.
- **Active vs. Passive:** Active whitespace is deliberately placed to guide reading flow; passive whitespace is accidental empty space caused by poorly constrained grids or stretched cards.
- **Start generous (*Refactoring UI*):** Begin with *more* whitespace than feels necessary, then tighten selectively. Try removing a divider or border when `space-24` already establishes separation.

### 5.2 Core UI Formulas
1. **Flexible Control Height (`LL-001` — never fix height for text-bearing controls):**
   $$H_{\min} = LH + 2 P_y \quad \Longleftrightarrow \quad P_y = \frac{H_{\min} - LH}{2}$$
   - *Example:* `label-large` (`LH = 20`) inside a `48` minimum touch target → `Py = (48 − 20) / 2 = 14`, or a visual `40` button (`Py = 10`) centered inside a `48` invisible hit area (**ADR-004**).
2. **Concentric Nested Corner Radius:**
   $$R_{\text{inner}} = \max(0,\; R_{\text{outer}} - P)$$
   - *Example:* A card with `corner-large` (`16`) and `space-12` (`12`) padding uses an inner media corner radius of `16 − 12 = 4`.
3. **Typography Line-Length (Measure):**
   - Optimal body prose width: **`50–75` characters per line** (`~60–65ch` ideal; capped at `840px` in wide docs shells).
4. **Multilingual & Diacritic Clearance:**
   - Languages with stacked marks (Vietnamese) or dense square glyphs (Korean Hangul) require **`1.4×–1.5×` body line-height** so vertical spacing never feels cramped or clips descenders/ascenders.

### 5.3 Cross-Platform Units & Density Strategy

| Platform | Unit | Conversion Rule | Implementation Pattern |
| :--- | :--- | :--- | :--- |
| **Android (Compose)** | `dp` (spatial) / `sp` (type) | `1dp` baseline = `1px` at `160dpi` | `AfDimensions.space16` (`16.dp`); `Arrangement.spacedBy(...)` |
| **iOS (SwiftUI)** | `pt` | `1pt` baseline = `1dp` | `AfDimensions.space16` (`16`); `VStack(spacing:)` / `.padding()` |
| **Web (CSS)** | `rem` (root `16px`) / `px` | `1rem = 16px` (`space-16 = 1rem`) | `--af-space-16: 1rem` (scales cleanly with browser font-size preferences) |

- **Density without token explosion:** Keep **one** primitive `space-*` scale. Express **Compact / Default / Comfortable** density by mapping role heights and paddings (e.g., dense desktop tables vs. touch mobile lists), **not** by duplicating every primitive token per density mode.

---

## 6. Key References
- **Elliot Dahl** — *Space, Grids, and Layouts*: https://www.designsystems.com/space-grids-and-layouts/
- **Nathan Curtis (EightShapes)** — *Space in Design Systems*: https://medium.com/eightshapes-llc/space-in-design-systems-188bcbae0d62
- **IBM Carbon Spacing Scale**: https://carbondesignsystem.com/elements/spacing/overview/
- **Atlassian Design System Spacing**: https://atlassian.design/foundations/spacing/
- **Shopify Polaris `BlockStack` / `InlineStack`**: https://polaris.shopify.com/components/layout-and-structure/block-stack · https://polaris.shopify.com/components/layout-and-structure/inline-stack
- **Microsoft Fluent 2 Layout**: https://fluent2.microsoft.design/layout
- **Adam Wathan & Steve Schoger** — *Refactoring UI*
