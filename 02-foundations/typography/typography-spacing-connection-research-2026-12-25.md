# Typography ↔ Spacing, Grid & Layout Connection — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [typography-research-synthesis-2026-12-25.md](./typography-research-synthesis-2026-12-25.md)  
> **Cross-Domain Index:** [layout-research-synthesis-2026-12-25.md](../spacing-layout/layout-research-synthesis-2026-12-25.md)  
> **Target Platforms:** **Android (Compose)** · **iOS (SwiftUI)** · **Responsive Web (CSS)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)

---

## 1. Why Typography and Spacing Are One Coupled System

Typography, spacing, grids, and safe areas are **not** independent foundations—they form a single **Spatial-Typographic System**. Changing a font's line-height changes button heights; changing font scale (`200%` / `AX5`) triggers layout reflow; changing column count changes readable line length (`ch`).

```mermaid
flowchart LR
    T["Typography<br/>(Font Size · Line Height · Tracking · Scale)"]
    S["Spacing<br/>(4/8px Rhythm · Padding · Stack · Inline)"]
    G["UI Grid<br/>(Columns · Margins · Gutters · Max-Width)"]
    SA["Safe Area & Viewport<br/>(Insets · 320px Reflow · Orientation)"]
    A11Y["Accessibility<br/>(WCAG 1.4.4 / 1.4.8 / 1.4.10 / 1.4.12 / 2.5.8)"]

    T -- "B1: Line-Height ↔ 4px Rhythm<br/>B2: H_min = LH + 2*Py<br/>B5: Optical Trim" --> S
    T -- "B3: Measure (50–75ch) ↔ Max-Width<br/>B6: AX5 / 200% Reflow Trigger" --> G
    S -- "B4: Fixed Margins vs.<br/>Scaled Local Space" --> SA
    G -- "Columns & Breakpoints" --> SA
    T & S & G & SA --> A11Y
```

---

## 2. The 7 Structural Bridges Connecting Typography & Spacing

### Bridge 1 — Line-Height ↔ 4px/8px Grid (Vertical Rhythm)
- **The Coupling:** Every text block occupies vertical space equal to `lines × lineHeight`. When line-heights land on **`4px` multiples** (`16, 20, 24, 28, 32, 36, 40, 44, 52, 64`), stacking text with `4px`/`8px` gaps produces automatic vertical rhythm without manual nudging.
- **Where Reality Diverges (CJK / iOS HIG / Fluid `clamp()`):**
  - iOS HIG and `1.5×` CJK/Vietnamese body rules produce non-4px line-heights (e.g., `14 × 1.5 = 21`, `15 × 1.5 = 22`, `12 × 1.5 = 18`, `17 × 1.5 = 25`).
  - Web fluid `clamp()` produces fractional line-boxes (e.g., `37.33px`).
- **Resolution Rule:** Use a **Soft Grid** ([spacing-8px-grid-research-2026-12-25.md](../spacing-layout/spacing-8px-grid-research-2026-12-25.md)). Snap **primary Latin UI roles** (`body-large 16/24`, `label-large 14/20`, `label-medium 12/16`) to `4px` multiples, while allowing `1.5×` multilingual safety (`18, 21, 22, 25`) without forcing artificial clipping just to satisfy a rigid `8px` baseline grid.

### Bridge 2 — Line-Height ↔ Control Height & Touch Target (`H_min = LH + 2·Py`)
- **The Coupling:** Interactive control height is **derived from typography + vertical padding**, never invented arbitrarily:
  $$H_{\min} = LH + 2 P_y \quad \Longleftrightarrow \quad P_y = \frac{H_{\min} - LH}{2}$$
- **Concrete Cross-Platform Examples:**
  - **Primary Button (`label-large`, `LH = 20`):** Visual `40` container → `Py = (40 − 20) / 2 = 10` (or `48` full-height button → `Py = 14`), centered inside the **`48×48`** minimum touch target (**ADR-004**).
  - **1-Line List Row (`body-large`, `LH = 24`):** `minHeight = 56` → `Py = (56 − 24) / 2 = 16` (`space-16`).
  - **Compact Chip / Tag (`label-medium`, `LH = 16`):** Visual `32` container → `Py = (32 − 16) / 2 = 8` (`space-8`), expanded to `48` invisible hit area on touchscreens.
- **Hard Guardrail (`LL-001`):** Always author controls as **`Hug` height + `minHeight` + `Py` padding**. When text scales to `200%` / `AX5` and wraps to 2 lines, `H` grows naturally to `2·LH + 2·Py` with zero clipping.

### Bridge 3 — Readable Measure (`ch`) ↔ Grid Columns & Max-Width
- **The Coupling:** Typography dictates the **maximum useful width of a grid column**.
  - Optimal reading measure: **`50–75` characters** (Baymard / Bringhurst ideal `66ch`; WCAG `1.4.8` ceiling `≤ 80` Latin / `≤ 40` CJK).
  - At `16px` (`1rem`) body size, `65ch ≈ 620–720px` (mixed docs with tables/code: **`840px`** max column width).
- **Direct Impact on UI Grids:**
  - On **Compact (`< 600`)**, 4 columns minus `16px` margins naturally yield `~40–55` chars/line.
  - On **Expanded / Large / Extra-Large (`≥ 840`–`1600+`)**, a single-pane text column **must not span all 12 columns**—cap prose width to `6–8` columns (`65ch` / `840px`) or use iOS `readableContentGuide`, and use remaining columns for navigation, TOC, or a Supporting Pane.

### Bridge 4 — What Scales with Type vs. What Stays Fixed *(Critical Boundary)*

One of the most common mistakes in cross-platform DSs is scaling *all* spacing with text (which crushes content at `200%`) or scaling *no* spacing with text (which causes tight crowding at `200%`). Follow this explicit boundary:

| Spatial Property | Scale with Text? | Unit / API by Platform | Why |
| :--- | :---: | :--- | :--- |
| **Line-height (`LH`)** | **YES** | Android `sp` · iOS semantic style · Web unitless (`1.5`) | Prevents line collisions at `200%` / `AX5` and satisfies WCAG `1.4.12`. |
| **Paragraph bottom gap** | **YES** | Web `1em`–`1.25em` · Native proportional stack | Preserves paragraph separation when font size doubles (`WCAG 1.4.12`). |
| **Heading top/bottom margin** | **YES (bounded)** | Web `em` (e.g., `1.5em` top / `0.5em` bottom) or tokenized step | Keeps heading proximity ratio proportional to heading size. |
| **Inline icon next to text** | **YES (bounded)** | iOS `@ScaledMetric` · Web `1em`–`1.25em` · Android bounded `dp` | Prevents a `16px` icon from looking microscopic next to `32px` scaled text. |
| **Screen outer margins (`16`/`24`)** | **NO (Fixed)** | Android **`dp`** (never `sp`!) · iOS fixed `pt` · Web `px`/`rem` capped | Scaling outer margins at `200%` wastes `64px+` of precious width on a `360px` phone! |
| **Safe-area insets & touch targets** | **NO (Fixed floor)** | Runtime `WindowInsets` / `safeAreaInset` / `env()` · `48dp`/`48pt` floor | Hardware cutouts and finger sizes do not change when font size changes. |
| **Grid gutters & card outer gaps** | **NO (Fixed per tier)** | Tokenized `dp` / `pt` / `px` per breakpoint | Keeps column alignment stable across mixed text scales. |

### Bridge 5 — Optical Trim ↔ Mathematical Padding Accuracy
- **The Coupling:** Fonts carry invisible internal space above capital letters and below the baseline (half-leading + legacy font padding). As a result, a button with `12px` top/bottom padding often *looks* like `14px` top and `10px` bottom.
- **3-Platform Fix:**
  - **Web:** `text-box-trim: trim-both; text-box-edge: cap alphabetic;`
  - **Android Compose:** `PlatformTextStyle(includeFontPadding = false)` + `LineHeightStyle(Alignment.Center, Trim.Both)` *(test Vietnamese/Korean ascenders before enabling `Trim.Both` globally!)*
  - **iOS SwiftUI:** Align icons and mixed text sizes via `HStack(alignment: .firstTextBaseline)` and `.alignmentGuide(.firstTextBaseline)`.

### Bridge 6 — Dynamic Type Scaling ↔ Layout Reflow (Type as a Breakpoint)
- **The Coupling:** At extreme text scales (**Android `200%`**, **iOS `AX1–AX5`**, **Web `400%` zoom**), typography itself becomes a **layout breakpoint trigger**—independent of screen width!
- **Required Reflow Rules:**
  1. **Horizontal → Vertical Stack:** Two-column key-value rows (`Label   Value`), icon+label+action toolbars, and side-by-side button pairs must stack vertically when `dynamicTypeSize.isAccessibilitySize == true` (iOS), when `LocalConfiguration.current.fontScale >= 1.5f` (Android), or via CSS `@container` / `flex-wrap: wrap` (Web).
  2. **Multi-line Control Alignment:** Align checkboxes, radios, and leading icons to the **first text baseline**, never vertically centered to a wrapped paragraph.

### Bridge 7 — Typographic Hierarchy ↔ Asymmetric Macro Whitespace
- **The Coupling:** Type scale contrast (size + weight) and spatial contrast (whitespace) reinforce each other so UI achieves clear hierarchy **without** noisy borders, boxes, or excess color:
  - **Heading Proximity Ratio:** `margin-top` is always **`1.5×–2×` larger** than `margin-bottom` (e.g., `H2`: `32px` top / `12–16px` bottom; `H3`: `24px` top / `8–12px` bottom).
  - **Step Pairing Rule:** Larger typographic jumps (e.g., `Headline → Body`) pair with tighter *internal* gaps (`8–12px`) and wider *external* section gaps (`32–48px`), honoring Gestalt `Internal ≤ External`.

---

## 3. Master Coupling Matrix (Quick Reference for Designers & Engineers)

| Component / Surface | Type Role | Coupled Line-Height | Coupled Spacing / Layout Rule | Platform / A11y Guardrail |
| :--- | :--- | :---: | :--- | :--- |
| **Page Title → Intro** | `headline-large` → `body-large` | `40` → `24` | `stack: 8–12` (`Internal`); `margin-top: 24–32` | Cap prose at `65ch` / `840px` |
| **Section Heading (`H2`)** | `headline-small` / `title-large` | `28–32` | `margin-top: 32` / `margin-bottom: 12–16` (`2:1`) | Never equal top/bottom margins |
| **Body Paragraphs** | `body-large` / `body-medium` | `1.5×` (`24` / `21–22`) | Paragraph gap `12–16` (survives `2×` override) | `WCAG 1.4.12`, `start`-aligned, `keep-all` (KO) |
| **Form Field Stack** | `label-medium` + `body-large` + `body-small` | `16` / `24` / `18` | Label→Input `4–8`, Input→Helper `4`, Field→Field `16–20` | `Hug + minHeight ≥ 48` (`LL-001`) |
| **Primary Button** | `label-large` | `20` | Squish `16–24` H × `10–14` V; Icon→Text `8` | `48×48` hit area (`ADR-004`), `text-box-trim` |
| **List Item (1–3 lines)** | `title-medium` + `body-medium` | `24` + `21–22` | `Py: 12–16`, `minHeight: 56`, Icon→Text `12–16` | Stack vertically at `AX1–AX5` / `200%` |
| **Data Table Cell** | `body-medium` (`tabular-nums`) | `20–21` | Squish `12–16` H × `8–12` V; `16–24` col gap | `tabular-nums` / `.monospacedDigit()` |

---

## 4. Key References
- **Spacing & 8px Grid Module**: [spacing-8px-grid-research-2026-12-25.md](../spacing-layout/spacing-8px-grid-research-2026-12-25.md)
- **Readability, UI Rules & WCAG 2.2 Module**: [spacing-readability-wcag-research-2026-12-25.md](../spacing-layout/spacing-readability-wcag-research-2026-12-25.md)
- **UI Grid & Compliance Module**: [ui-grid-compliance-research-2026-12-25.md](../spacing-layout/ui-grid-compliance-research-2026-12-25.md)
- **Safe Area & Multi-Screen Module**: [safe-area-viewport-research-2026-12-25.md](../spacing-layout/safe-area-viewport-research-2026-12-25.md)
- **MDN — CSS `clamp()`** (Canonical spec for fluid scaling): https://developer.mozilla.org/en-US/docs/Web/CSS/clamp
- **Utopia Fluid Type & Space Calculators** (Fluid modular scales + `clamp()`): https://utopia.fyi/
- **W3C WCAG 2.2 (`1.4.4`, `1.4.8`, `1.4.10`, `1.4.12`, `2.5.8`)**: https://www.w3.org/TR/WCAG22/
