# Readability Standards, UI Spacing Rules & WCAG 2.2 in Spacing — Research

> **Status:** Research Complete · Reusable Standard (Brand- & Product-Agnostic)  
> **Parent Index:** [layout-research-synthesis-2026-12-25.md](./layout-research-synthesis-2026-12-25.md)  
> **Related Modules:** [spacing-8px-grid-research-2026-12-25.md](./spacing-8px-grid-research-2026-12-25.md) · [ui-grid-compliance-research-2026-12-25.md](./ui-grid-compliance-research-2026-12-25.md) · [safe-area-viewport-research-2026-12-25.md](./safe-area-viewport-research-2026-12-25.md)  
> **Target Platforms:** **Android (Compose)** · **iOS (SwiftUI)** · **Responsive Web (CSS)**  
> **Date:** 2026-12-25 · **Language:** American English (`AGENTS.md` §5)

---

## 1. WCAG 2.2 & KWCAG 2.2 Criteria Governing Spacing

Spacing is not purely aesthetic—**8 distinct WCAG 2.2 success criteria** directly regulate spatial clearance, text spacing resilience, target separation, and focus visibility:

| Criterion | Level | Exact Spatial Requirement | Primary Failure Mode When Ignored |
| :--- | :---: | :--- | :--- |
| **`1.4.12` Text Spacing** | **AA** | Layout must not clip, overlap, or lose functionality when users override text styles simultaneously to: **line-height `≥ 1.5×`**, **paragraph spacing `≥ 2×`**, **letter-spacing `≥ 0.12×`**, and **word-spacing `≥ 0.16×`** font size. | Fixed-height buttons/cards (`height: 44px`), `overflow: hidden` on text wrappers, `white-space: nowrap` on labels. |
| **`1.4.8` Visual Presentation** | **AAA** *(Readability Benchmark)* | Line width **`≤ 80` characters** (**`≤ 40` CJK glyphs**); **no full justification**; line spacing `≥ 1.5`; paragraph spacing `≥ 1.5×` line spacing; `200%` resize without horizontal scroll. | Edge-to-edge prose on wide monitors; justified text creating uneven "rivers of white" that disrupt dyslexic readers. |
| **`1.4.4` Resize Text** | **AA** | Text scales up to **`200%`** without assistive tech and without loss of content or functionality. | Truncated headings, overlapping adjacent form labels, clipped dialog buttons (**LL-001**). |
| **`1.4.10` Reflow** | **AA** | Zero 2D scrolling at **`320 CSS px`** width (equivalent to `400%` zoom on `1280px` desktop) or `256 CSS px` height for horizontal-scroll UI. | Hardcoded container widths, large rigid margins (`64px` on mobile), multi-column grids that fail to collapse. |
| **`2.5.8` Target Size (Minimum)** | **AA** | Interactive targets must be **`≥ 24×24 CSS px`**, **OR** satisfy the **Spacing / Circle Exception**: an imaginary **`24px`-diameter circle** centered on an undersized target must **not** intersect another target or its `24px` circle. | Tightly packed `16px` icon toolbars, cramped pagination links, dense chip rows with `< 8px` gap. |
| **`2.5.5` Target Size (Enhanced)** | **AAA** | Interactive targets **`≥ 44×44 CSS px`** (Antifragile DS adopts **`48×48`** unified floor per **ADR-004**). | Accidental mis-taps on touchscreens and motor-impaired use. |
| **`2.4.11` Focus Not Obscured (Minimum)** | **AA** | Keyboard-focused elements must **not** be completely hidden behind sticky headers, fixed bottom bars, or floating banners. (`2.4.12` AAA = not even *partially* hidden.) | Tabbing backwards/forwards scrolls a focused input directly underneath a `position: sticky` / `fixed` header. |
| **`2.4.13` Focus Appearance** | **AAA** *(Best Practice)* | Focus indicator perimeter `≥ 2px` thick with `≥ 3:1` contrast; leave **`2px` (`space-2`) `outline-offset`** where needed so focus rings never collide with dark borders or adjacent controls. | Focus rings clipped by `overflow: hidden` parent containers or visually merged into control borders. |

> **KWCAG 2.2 Alignment:** Korea's KWCAG 2.2 mirrors WCAG AA focus visibility, keyboard reachability, target operability, and responsive readability—making `48×48` targets (**ADR-004**), `Hug + minHeight` (**LL-001**), and Korean Hangul spacing rules mandatory baseline hygiene.

### Preventing Focus Occlusion (`WCAG 2.4.11`) on Web
```css
/* Reserve vertical breathing room matching sticky header + floating bottom bar */
html {
  scroll-padding-top: calc(var(--af-header-height, 64px) + var(--af-space-16));
  scroll-padding-bottom: calc(var(--af-bottom-bar-height, 64px) + var(--af-space-16));
}

:focus-visible {
  outline: 2px solid var(--af-focus-ring);
  outline-offset: 2px; /* Prevents ring from fusing with control borders */
}
```

---

## 2. Readability & Typographic Spacing Standards

### 2.1 Optimal Line Length (Measure)
- **Usability & Typography Consensus:**
  - **Baymard Institute:** **`50–75` characters per line** (including spaces) maximizes reading speed and comprehension.
  - **Robert Bringhurst** (*The Elements of Typographic Style*): **`45–75` characters**, with **`66` characters** as the classic single-column ideal.
  - **WCAG `1.4.8` (AAA):** Hard ceiling of **`80` Latin characters** or **`40` CJK glyphs**.
- **Why extremes fail:**
  - **Too wide (`> 80` chars):** Eye-tracking fatigue (*doubling* — accidentally re-reading the same line on the return sweep).
  - **Too narrow (`< 40` chars):** Choppy rhythm that fractures natural phrasing and forces excessive eye jumps.
- **Cross-Platform Implementation:**
  - **Web:** `max-width: 65ch;` on prose blocks (or `max-width: 840px` for mixed prose + code/tables).
  - **iOS:** Respect `readableContentGuide` on `.regular` widths (iPad / landscape).
  - **Android:** Cap single-pane reading width on `Expanded+` (`≥ 840dp`) and center within the pane.

### 2.2 Line-Height (Leading) by Role & Script

| Text Role / Script | Recommended Line-Height | Rationale |
| :--- | :---: | :--- |
| **Display & Large Headings** (`≥ 28px`) | **`1.15× – 1.25×`** | Large type carries more built-in inter-line air; `1.5×` looks disconnected. |
| **Compact UI Labels & Buttons** (`11–14px`) | **`1.25× – 1.4×`** | Keeps single-line controls crisp while still wrapping cleanly at `200%`. |
| **Latin Body Copy** (`14–17px`) | **`1.45× – 1.6×`** | Satisfies WCAG `1.4.12` (`≥ 1.5×`) and improves return-sweep accuracy. |
| **Vietnamese Body Copy** | **`1.5× – 1.6×`** | Prevents stacked diacritics (e.g., `ệ`, `ữ`, `ắ`) from colliding across lines. |
| **Korean (Hangul) & CJK Body Copy** | **`1.5× – 1.7×`** | Square syllable blocks fill the full em-box visually, requiring wider vertical breathing room; **never apply negative letter-spacing** (`tracking < 0`) to Hangul; use **`word-break: keep-all`** on Web so Korean words wrap at spaces rather than mid-word. |

> **Leading-to-Measure Rule:** As line length increases (e.g., from `45ch` on mobile to `70ch` on desktop), line-height should slightly increase (`1.45× → 1.6×`) so the eye tracks cleanly back to the next line.

### 2.3 Heading & Paragraph Spacing (Asymmetric Proximity Rule)
- **Heading Margin Asymmetry (`Top > Bottom`):** Always give a heading **more space above than below** (typically **`1.5:1` to `2:1`** ratio, e.g., `margin-top: 32px` / `margin-bottom: 12px` or `16px`).
  - *Why:* Equal top and bottom margins make a heading float ambiguously between two sections, violating the Gestalt Law of Proximity.
- **Paragraph Spacing:** Maintain **`0.75em–1.25em`** (`12–20px`) between consecutive body paragraphs in default UI, and ensure containers never clip when users override paragraph spacing to **`2×` font size** (`WCAG 1.4.12`).
- **Cognitive & Dyslexia Guidelines (W3C COGA / BDA):**
  - **Left-align (`start`-align) body text**—never use `text-align: justify` on UI prose.
  - Keep paragraphs short (**3–4 lines max** on desktop) and use clear bulleted lists with `8–12px` item gaps.

---

## 3. Cognitive & Ergonomic UI Laws in Spacing

| Law / Principle | Spatial Rule | Concrete UI Application |
| :--- | :--- | :--- |
| **Gestalt — Law of Proximity** | **`Internal ≤ External`** | Label-to-input (`4–8px`) < Field-to-field (`16–20px`) < Section-to-section (`32px`). |
| **Gestalt — Law of Common Region** | **Whitespace before borders** | Prefer `24–32px` spacing or subtle tonal surface steps before adding heavy card outlines or nested boxes. |
| **Gestalt — Law of Continuity** | **Shared alignment rails** | Align text baselines/starts vertically across cards, lists, and form fields; avoid ragged indentation. |
| **Fitts's Law & Motor Safety** | **Size + Separation** | Minimum **`48×48`** touch targets (**ADR-004**); **`≥ 8px`** gap between adjacent interactive controls; separate **Destructive** actions (`Delete`, `Discard`) from **Primary** actions by **`≥ 16–24px`** or opposite horizontal ends. |
| **Hick's & Miller's Laws (Chunking)** | **Group into `3–5` items** | Break long settings lists or forms into thematic chunks of `3–5` items separated by `24–32px` section gaps and subheadings. |
| **Thumb Zone Ergonomics (Mobile)** | **Bottom reachability** | Place primary frequent actions in the lower third above the safe-area bottom inset; keep destructive or rare actions higher up. |

---

## 4. Component-Level UI Spacing Conventions (3-Platform Cheat Sheet)

| Component / Pattern | Element Pair | Standard Spacing (`dp` / `pt` / `px`) | Rule / Rationale |
| :--- | :--- | :---: | :--- |
| **Forms** | Label → Input field | **`4 – 8`** | Tightly binds label to its control (Proximity). |
| | Input → Helper / Error text | **`4`** | Instant visual association with the field above. |
| | Field → Next field | **`16 – 20`** | Clear boundary without losing form cohesion. |
| | Form section → Next section | **`24 – 32`** | Separates thematic chunks (e.g., Shipping vs. Billing). |
| | Last field → Primary Submit CTA | **`24 – 32`** | Signals completion of input block. |
| **Buttons** | Leading/trailing icon → Label | **`8`** | Tight enough to read as one unit; `4` only for compact small badges. |
| | Adjacent buttons in a row | **`8 – 12`** | Prevents mis-taps (`≥ 8` floor); `16+` when separating destructive action. |
| | Button internal padding (`Squish`) | **`16–24` H × `10–14` V** | Horizontal padding `≈ 1.5×–2×` vertical padding for optical balance; total hit height `≥ 48`. |
| **Cards** | Card internal padding (`Inset`) | **`16`** (mobile) · **`20–24`** (tablet/desktop) | Consistent inner breathing room; concentric inner radius `R_outer − P`. |
| | Card → Card gap | **`12 – 16`** | Equal to or smaller than outer screen margin (`margin ≥ gutter`). |
| | Card title → Supporting body | **`4 – 8`** | Tight stack inside the card. |
| | Card body → Action row | **`16`** | Separates reading area from interactive footer. |
| **Lists** | Leading avatar/icon → Text | **`12 – 16`** | Clear visual separation without detaching the row. |
| | List row vertical padding | **`12 – 16`** (`minHeight ≥ 48–56`) | Ensures `48×48` hit target and wraps cleanly at `200%`. |
| | Inset divider start | **Aligned to text start** | Keep dividers aligned with text (not under leading avatars) to reinforce scannable list rhythm. |
| **Dialogs & Sheets** | Viewport → Modal edge margin | **`16 – 24`** | Prevents modals from colliding with bezels or safe-area edges. |
| | Modal internal padding | **`24`** | Generous framing signals elevated focus layer. |
| | Dialog Title → Body | **`8 – 16`** | Tighter than Body → Action buttons (**`24`**). |
| **Data Tables (Web/Tablet)** | Cell padding (`Squish`) | **`12–16` H × `8–12` V** | Right-align numeric columns (`tabular-nums`) with `16–24` gap before left-aligned text columns so columns never visually bleed together. |

---

## 5. Optical vs. Mathematical Alignment (3-Platform Mechanics)

Mathematical centering often looks *visually off-center* because font metrics include invisible ascender/descender space (half-leading) and geometric shapes carry unequal visual weight:

### 5.1 Trimming Invisible Font Padding (Buttons, Badges, Tight Rows)

| Platform | Modern Optical-Trim API | Effect |
| :--- | :--- | :--- |
| **Web (CSS)** | `text-box-trim: trim-both; text-box-edge: cap alphabetic;` | Trims extra space above capital letters and below the alphabetic baseline so text centers optically inside buttons and pills. |
| **Android (Compose)** | `PlatformTextStyle(includeFontPadding = false)` + `LineHeightStyle(alignment = Alignment.Center, trim = Trim.Both)` | Removes legacy Android font padding and trims top/bottom half-leading on first/last lines. |
| **iOS (SwiftUI)** | Align adjacent icons/text via `.alignmentGuide(.firstTextBaseline)` or `HStack(alignment: .firstTextBaseline)` | Anchors icons and multi-size text cleanly on the optical baseline. |

### 5.2 Three Classic Optical UI Rules
1. **Multi-line Checkbox / Radio / List Alignment:** Always align the checkbox, radio button, or bullet icon to the **optical center of the first line of text**—**never** vertically center it against a 3-line wrapped paragraph.
2. **Asymmetric Icon Compensation:** Triangular icons (e.g., `Play ▶`) appear shifted left when geometrically centered inside a circle; nudge **`+1–2px`** toward the point (`2px` optical escape hatch) inside the `24×24` icon frame.
3. **Typography vs. Container Edge:** Large display headings (`≥ 36px`) carry subtle left side-bearing space; optical margin alignment (`-1px` to `-2px` if needed) keeps display text aligned with body copy below.

---

## 6. Readability & WCAG Spacing Verification Checklist

Run these 6 checks before shipping any screen or component across **Android**, **iOS**, and **Web**:

- [ ] **WCAG `1.4.12` Text Spacing Override Test:** Apply `line-height: 1.5`, `margin-bottom: 2em`, `letter-spacing: 0.12em`, `word-spacing: 0.16em` simultaneously → **0** clipped text, **0** overlapping controls.
- [ ] **WCAG `1.4.10` Reflow (`320px`) & `1.4.4` (`200%` / `AX5`):** Test at `320 CSS px` (Web) and `200%` / `AX5` (Android/iOS) → **0** horizontal scrollbars, **0** truncated labels (**LL-001**).
- [ ] **WCAG `2.5.8` & `ADR-004` Target Clearance:** Verify every interactive control is **`≥ 48×48`** (or passes the `24px` circle exception on dense Web chrome) with **`≥ 8px`** separation from neighbors.
- [ ] **WCAG `2.4.11` Focus Occlusion:** Tab through the entire page with sticky headers/footers active → focused element is **never** hidden underneath fixed chrome (`scroll-padding-top` verified).
- [ ] **Readability Measure & Alignment:** Body prose stays within **`50–75ch`** (`≤ 80` Latin / `≤ 40` CJK), is `start`-aligned (never justified), and headings maintain `margin-top > margin-bottom`.
- [ ] **Multilingual Stress Test:** Verify Vietnamese diacritics (`1.5×+` line-height) and Korean Hangul (`word-break: keep-all`, `letter-spacing ≥ 0`) without vertical clipping or awkward mid-word wraps.

---

## 7. Verified Sources & References
- **W3C WCAG 2.2 — `1.4.12 Text Spacing`**: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- **W3C WCAG 2.2 — `1.4.8 Visual Presentation`**: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
- **W3C WCAG 2.2 — `2.5.8 Target Size (Minimum)`**: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- **W3C WCAG 2.2 — `2.4.11 Focus Not Obscured (Minimum)`**: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- **W3C COGA (Making Content Usable for People with Cognitive and Learning Disabilities)**: https://www.w3.org/TR/coga-usable/
- **Baymard Institute — Readability: The Optimal Line Length (`50–75` chars)**: https://baymard.com/blog/line-length-readability
- **Robert Bringhurst** — *The Elements of Typographic Style* (`45–75` chars, ideal `66`)
- **CSS `text-box-trim` / `text-box-edge` & `scroll-padding-top` (MDN / W3C CSS Inline Layout)**: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding-top
- **Jetpack Compose `LineHeightStyle` & `includeFontPadding` (Android Developers)**: https://developer.android.com/develop/ui/compose/text/style-paragraph
