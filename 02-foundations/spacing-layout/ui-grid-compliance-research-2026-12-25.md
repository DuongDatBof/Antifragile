# UI Grid Setup, Standards & Compliance Playbook — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [layout-research-synthesis-2026-12-25.md](./layout-research-synthesis-2026-12-25.md)  
> **Target Platforms:** **Android (Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (CSS Grid / `@container`)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)  
> **Replaces:** Grid & layout compliance portions of `spacing-layout-research-2026-10-09.md`

---

## 1. Grid Types & When to Use Each

| Grid Type | Best Use Case | Strength | Common Pitfall |
| :--- | :--- | :--- | :--- |
| **Column Grid** (`4 / 8 / 12 / 16` cols) | Pages, forms, dashboards, settings, marketing | Predictable horizontal alignment across every viewport width | Does not control vertical spacing rhythm on its own |
| **Modular Grid** (columns + rows) | Photo/video galleries, media libraries, catalogs, bento cards | Uniform visual cadence for repeating peer items | Breaks when localized text causes uneven card heights |
| **Baseline Grid** (`4px` / `8px` vertical) | Editorial reading views, typography specimen docs | Crisp cross-column text alignment | **Never enforce hard `8px` baseline on interactive/dynamic UI** — breaks under `200%` / `AX5` scaling & Vietnamese/Korean diacritics |
| **Hybrid (Fixed + Fluid)** | Apps & portals with persistent navigation (sidebar + fluid main + optional TOC) | Keeps navigation anchored while main content breathes | Requires an explicit `max-width` cap on ultrawide monitors |

---

## 2. Standard 5-Tier Breakpoint & Grid Matrix (Android + iOS + Web)

Grounded in **Material Design 3 Window Size Classes**, **Apple HIG Size Classes**, **IBM Carbon 2x Grid**, and **WCAG 2.2 `1.4.10 Reflow` (`320px`)**:

| Tier | Width Threshold | Columns | Outer Margin | Gutter | Android (Compose) | iOS (SwiftUI) | Web (CSS) | Canonical Navigation |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **Compact** | `< 600` *(test `320`+)* | **`4`** | `16` | `8`–`16` | `WindowWidthSizeClass.Compact` | `.compact` (`16pt` margin) | Base mobile-first styles | Single-pane; **Bottom Nav / Tab Bar** |
| **Medium** | `600 – 839` | **`8`** | `24` *(iOS `20`)* | `16` | `WindowWidthSizeClass.Medium` | `.regular` (`20pt` margin) | `@media (min-width: 600px)` | 1–2 pane; **Navigation Rail** |
| **Expanded** | `840 – 1199` | **`12`** | `24` | `16`–`24` | `WindowWidthSizeClass.Expanded` | `.regular` (iPad landscape) | `@media (min-width: 840px)` | Dual-pane (**List-Detail** / **Supporting Pane**) |
| **Large** | `1200 – 1599` | **`12`** | `24`–`32` | `24` | Large / Desktop adaptive | iPad Pro / macOS Catalyst | `@media (min-width: 1200px)` | Multi-pane + persistent **Sidebar / Drawer** |
| **Extra-Large** | `≥ 1600` | **`12`** *(or `16`)* | `32+` (centered) | `24` | Desktop / Ultrawide | macOS / VisionOS window | `@media (min-width: 1600px)` | Centered canvas (`max-width: 1440–1600px`); prose capped at **`840px` (`~65ch`)** |

### Core Grid Rules
1. **`Margin ≥ Gutter`:** Outer margins should stay equal to or wider than internal column gutters so edge content never feels closer to the screen bezel than to sibling columns.
2. **Fluid columns, tokenized gaps:** Column widths stretch fluidly; **margins** and **gutters** remain fixed tokens per tier.
3. **Never name breakpoints after device models:** Use semantic width tiers (`compact`, `medium`, `expanded`, `large`, `xlarge`), not `iphone-16` or `ipad-pro`.
4. **Canonical Adaptive Layouts (M3 & HIG):**
   - **Feed / Content Grid:** Dynamic column count (`1 → 2 → 3 → 4` cards per row).
   - **List-Detail:** Single-pane drill-down on `Compact`; side-by-side dual-pane on `Expanded+`.
   - **Supporting Pane:** Primary workspace + collapsible side inspector/comments panel on `Expanded+`.

---

## 3. Compliance Playbook: Enforcing Grids from Figma to Code

### 3.1 Figma Setup & Designer Rules
1. **Separate Macro Grid from Micro Auto Layout:**
   - Apply reusable **Layout Grid Styles** (`Compact 4-col`, `Medium 8-col`, `Expanded 12-col`) at the **screen frame level** as visual scaffolding.
   - Construct every section and component using **Auto Layout** (`Fill` / `Hug` + tokenized `padding`, `itemSpacing`, `counterAxisSpacing`). Never drag individual elements onto raw grid coordinates without Auto Layout.
2. **Document Resizing Intent for Handoff:**
   - Tag every container as **`Fill`** (stretches fluidly), **`Hug`** (wraps content + `minHeight` per **LL-001**), or **`Fixed`** (reserved strictly for icons, avatars, or rail widths).
3. **Bind Every Spatial Property to Tokens:**
   - Target **`≥ 95%` spacing token coverage** across all Auto Layout `paddingLeft`, `paddingRight`, `paddingTop`, `paddingBottom`, `itemSpacing`, and `counterAxisSpacing` (wrap gaps).
4. **Standard Media/Component Sub-Grids:**
   - Where a tight visual grid is needed (e.g., dense media thumbnails), define an explicit **nested Auto Layout grid** (`4px`/`2px` gap) instead of overriding the page-level column grid.

### 3.2 Cross-Platform Code Implementation Patterns

#### Android — Jetpack Compose
```kotlin
// Use WindowSizeClass + AfDimensions tokens; avoid hardcoded dp literals
val horizontalMargin = when (windowWidthClass) {
    WindowWidthSizeClass.Compact -> AfDimensions.marginCompact   // 16.dp
    else -> AfDimensions.marginExpanded                          // 24.dp
}

LazyVerticalGrid(
    columns = GridCells.Adaptive(minSize = 280.dp),
    contentPadding = PaddingValues(horizontal = horizontalMargin, vertical = AfDimensions.space16),
    horizontalArrangement = Arrangement.spacedBy(AfDimensions.space16),
    verticalArrangement = Arrangement.spacedBy(AfDimensions.space16),
) { /* items */ }
```

#### iOS — SwiftUI
```swift
@Environment(\.horizontalSizeClass) private var horizontalSizeClass

let horizontalMargin: CGFloat = horizontalSizeClass == .compact
    ? AfDimensions.marginCompact   // 16pt
    : AfDimensions.marginExpanded  // 20–24pt (Adapted per HIG)

let columns = [GridItem(.adaptive(minimum: 280), spacing: AfDimensions.space16)]

ScrollView {
    LazyVGrid(columns: columns, spacing: AfDimensions.space16) {
        // items
    }
    .padding(.horizontal, horizontalMargin)
}
```

#### Web — CSS Grid + Logical Properties + Container Queries
```css
/* Mobile-first page grid (WCAG 1.4.10 safe down to 320px) */
.af-page-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--af-space-16);
  padding-inline: var(--af-margin-compact);
  margin-inline: auto;
  max-width: 1440px;
}

@media (min-width: 600px) {
  .af-page-grid {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    padding-inline: var(--af-margin-expanded);
  }
}

@media (min-width: 840px) {
  .af-page-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--af-space-24);
  }
}

/* Component-level responsiveness independent of viewport width */
.af-card-slot {
  container-type: inline-size;
}
@container (min-width: 420px) {
  .af-card {
    display: grid;
    grid-template-columns: 160px minmax(0, 1fr);
    gap: var(--af-space-16);
  }
}
```

> **Always use `minmax(0, 1fr)` on Web Grid tracks** instead of bare `1fr` so long unbreakable strings, code blocks, or tables never blow out the column width and cause horizontal overflow.

### 3.3 Automated Audits & QA Checklist

| Stage | Verification Method | Pass Gate |
| :--- | :--- | :--- |
| **Figma Pre-Release** | Run `figma-pre-release-audit.js` checking `node.boundVariables` on Auto Layout frames (`padding*`, `itemSpacing`, and *(recommended)* `counterAxisSpacing`). | `≥ 95%` spacing token coverage; `0` orphan/dangling bindings |
| **Code Review / CI** | Lint for raw spacing literals outside token files (Compose Detekt/custom rule, SwiftLint, Stylelint `declaration-strict-value`). | `0` unapproved magic numbers |
| **Visual Grid Overlay** | Toggle Figma grid (`Shift+G`) / browser DevTools grid inspector at `320`, `375`, `768`, `1024`, `1440`, `1920px`. | Consistent margins, `0` horizontal overflow, clean column alignment |
| **Dynamic Text & RTL** | Verify at `200%` (Android), `AX5` (iOS), `400%` browser zoom (Web), and RTL mirror mode. | `0` clipped text, `0` overlapping controls, logical `start`/`end` mirrored |

---

## 4. Intentional Grid-Breaking ("Break on Purpose, Never by Accident")

Deviating from the column grid is acceptable **only** when serving a deliberate, documented goal:

1. **Full-bleed media & tinted bands:** Hero photography, video players, camera previews, edge-to-edge surface strips.
2. **Floating chrome & overlays:** Bottom sheets, modals, snackbars/toasts, floating action buttons/toolbars.
3. **Optical alignment:** Play icons, circular avatars, punctuation hang, or minor negative margins (`-2px`/`-4px`) aligning visible glyphs flush with a column edge.
4. **Expanded touch targets (`ADR-004`):** Invisible `48×48` hit area extending past a compact `20–24px` visual icon without shifting visual column alignment.

---

## 5. Key References
- **Material Design 3 — Window Size Classes & Canonical Layouts**: https://m3.material.io/foundations/layout/applying-layout/window-size-classes · https://m3.material.io/foundations/layout/canonical-layouts/overview
- **IBM Carbon — 2x Grid**: https://carbondesignsystem.com/elements/2x-grid/overview/
- **Microsoft Fluent 2 — Layout**: https://fluent2.microsoft.design/layout
- **MDN — CSS Container Queries**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
- **W3C WCAG 2.2 — `1.4.10 Reflow`**: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
