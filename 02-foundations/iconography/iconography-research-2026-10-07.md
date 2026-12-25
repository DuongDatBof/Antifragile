# Iconography — Research & Proposal for the Antifragile Design System (2026-10-07)

> **Update 2026-10-23:** The `favorite` token has been renamed to `warning` (the app has no favorite feature); all token references in this document have been updated accordingly.

> Artifact (interactive visual preview with real icons): https://claude.ai/artifact/PtRR9tdtn9PyYpFAg9PK2q
> Scope: Iconography foundation for the Antifragile DS mobile companion app — Android (Kotlin / Jetpack Compose, min Android 11) and iOS (SwiftUI, min iOS 16).
> Status: **Proposed, Figma not yet modified** · **Base icon set: MingCute** (see "Decision 2026-10-07"). Items in §8 require user sign-off before drawing or updating page 07 Assets.
> Accessibility standard shared with prior docs: WCAG 2.2 AA + KWCAG 2.2 + riding context (7:1 for critical outdoor status information, 48 / 56 touch targets).



## Decision 2026-10-07 — MingCute Selected, Built in Figma

- **User selected MingCute** (Apache-2.0, 24 grid, 2 stroke, Line / Fill pairs). The shortlist in the section below is retained for reference only.
- **Inventory:** 106 MingCute icons across 7 groups (Navigation & actions 23 · Status & feedback 9 · Media & gallery 20 · Device & connection 18 · Recording & camera 10 · Ride & safety 12 · App & account 14) + 10 custom icons to draw (`sd_card`, `sd_card_alert`, `tail_light`, `loop_record`, `bike_crash`, `helmet`, `camera_device`, `mode_actioncam`, `mode_bodycam`, `caption`). Review artifact with icons: https://claude.ai/artifact/4Qjka25YHNCrLmjPFJY3Fk
- Swapped after visual review: `warning` uses `alert` (triangle) because MingCute's `warning` is circular; `gallery` uses `photo-album`; removed `live` (TV icon). MingCute's `ebike` depicts an electric scooter/moped rather than an e-bike → consider removing or redrawing.
- **Antifragile DS Figma library:**
  - `07. Assets` › section `Icons · MingCute`: 106 component sets `icon/<name>`, variant `Style = Line | Fill`, 24 frame, single outlined + flattened `icon` vector, fill bound to `on-surface-variant`, description documenting usage / replaced legacy icon / source.
  - New variables in `layout`: `icon/size/16 · 20 · 24 · 32 · 40 · 48` (scope `WIDTH_HEIGHT`). User opted to **create size variables only**; icon colors use existing `Theme` tokens (`on-surface-variant`, `on-surface`, `on-surface-muted`, `primary-text`, `on-primary`, `error`, `warning`, `active`, `dark/recording`, `dark/on-surface`).
  - `04. Foundation` › frame `Iconography` (1500, next to Spacing): 01 Principles · 02 Icon set · 03 Grid & keyline · 04 Sizes · 05 Colour · 06 States · 07 Usage (icon button, label button, button group & toolbar, nav bar, list item, on video) · 08 Platform differences · 09 Icon library · 10 Custom icons · 11 Naming & handoff. Written in English, matching the Spacing template.
  - Legacy `Icons` frame on the Foundation page **has been deleted** (user-approved). Legacy icons on page 07 and across screens **have not yet been swapped**.
- **10 custom icons drawn (2026-10-07, preview approved by user):** MingCute style (24 grid, 2 stroke, round cap/join, rounded corners; Fill = solid mass + cutouts via boolean subtract). Components live in `07. Assets` › `Icons · MingCute` › `Custom (Af)`: `sd_card`, `sd_card_alert`, `tail_light`, `loop_record`, `bike_crash` (uses MingCute's bike body + impact burst), `helmet`, `camera_device`, `mode_actioncam`, `mode_bodycam`, `caption`. Iconography page: section 10 renamed to "Custom icons" with live icons, section 09 added the Custom group (bringing the total to 116 at that time).
- `icon/edit` updated to MingCute pencil `edit-2` (user-selected, 2026-10-07); kept name `icon/edit` so instances updated automatically.
- **Added `icon/square` (MingCute `square`) and `icon/circle` (MingCute `round`)** in Status & feedback to replace `checkbox-outline` / `circle-outline`. Library total: **118** (108 MingCute + 10 custom). Iconography doc sections 02 / 09 updated with new counts.
- **Replaced legacy icons in components (pages 05–18, table approved by user 2026-10-07):** swapped all legacy icons inside component areas to `icon/*` (221 instances including nested ones), preserving original sizes and colors. Re-scan: no legacy icons remain except `burst_photo` and `slow_motion_video` in Capture status (user: "remove them"; not yet swapped, deleted, or added to the custom list).
  - Contextual Line / Fill rule: Line by default; on video (Live view Top app bar, Capture status, Video-player, thumbnail, titming), use Fill for `arrow_left`, `unlink`, `video_camera`, `download`.
  - Fixed icon colors to match label / container: Button (icon matches label color), Icon button (Primary → `on-primary`; Inverse → `dark/on-surface`; Disabled → `on-surface` or `dark/on-surface` at 38%), FAB (Primary → `on-primary`, Surface → `on-surface`). Previously, Pressed / Inverse / Disabled states left icons at `on-surface-variant`, mismatching the label.
  - Icons outside component areas (screens on pages 02 / 03 / 19) have not been swapped yet.
- **2026-10-08:** replaced legacy icons outside components on design system pages: `04 Foundation` (3 → `information`, `calendar`), `12 Dialog` (2 → `wifi_off`), `13 Media player` (46 → `heart` / `download` Fill; 2 `ic_video_group` → `photo_album` Fill, including instances in titming). Pages `02 UX` and `20 Screenshot` left untouched (orphaned instances after legacy icon deletion).
  - Capture status: deleted 2 variants `Burst` / `Slomo` (user-approved). Incident: after this operation, the component set was left with only the `Default` variant; 6 variants (`Loop`, `loop-new`, `Photo shoot`, `Timelapse`, `Timelapse-new`, `SSchedule captured`) were also lost. Checked 2026-10-12: still only `Default` remains, not yet restored (requires Version history).
  - Legacy `Icons` frame on `07 Assets` (191 components) has been deleted (verified 2026-10-12).
- **2026-10-12:** added `icon/classify_2_ai` (MingCute `classify-2-ai`, Line + Fill) in App & account, replacing `classify_2_ai_regular`. Library total: **119** (109 MingCute + 10 custom). Iconography doc sections 02 / 09 updated.
- **2026-10-14:** added 2 custom icons to `Custom (Af)`, drawn in MingCute style, preview approved by user:
  - `icon/moto_streetfighter`: sporty naked superbike silhouette (upturned tail, forward-sloping fuel tank, low handlebars, compact headlight). Fill variant cuts out a bright highlight on top of the fuel tank (option F4; user switched from F2 to F4 the same day). References: 2 sport bike / ADV photos sent by user, simplified. Round-1 sport, naked, and cruiser options were discarded.
  - `icon/helmet_moto`: side-view full-face helmet, angled visor opening, pointed chin, rear spoiler (option B). `icon/helmet` is retained for bicycle helmets.
  - Library total: **121** (109 MingCute + 12 custom). Iconography doc sections 02 / 09 / 10 updated.
- **2026-10-22 — validated user-added icons + Terms / Privacy:**
  - Added MingCute `icon/document_2` (Terms of use) and `icon/user_security` (Privacy policy) in App & account, selected by user. Updated `icon/file` description to `"File, generic document"`, and `icon/safe_lock` to `"Secure storage, locked / protected data"`.
  - Standardized 16 user-added icons: `icon/` prefix, `snake_case`, `Style=Line | Fill` variants, `SCALE` constraints, and descriptions. Artwork unchanged.
    - MingCute: `align_arrow_down` (Navigation & actions; usage TBD), `folder_warning` (Status & feedback).
    - Custom: `no_sd_card`, `seat`, `handlebar`.
    - Custom battery set (11 icons). User-selected battery thresholds: `full` 95–100% · `high` 50–94% (renamed from `halfway`) · `medium` 20–49% · `low` 5–19% · `empty` 0–4%; plus `no_battery` and `_charging` variants. These are multi-color status icons, the sole exception to the monochrome rule: shell + cap `on-surface-variant`, level `success` / `warning` / `error`, bolt `on-primary`. Layers named `icon` / `cap` / `level` / `bolt` (`mark` for `no_battery`).
  - Deleted duplicate `world_2` (0 instances); kept `icon/world_2`.
  - **Remaining issues (user has not yet approved artwork fixes):** battery body width in `battery_full` and `no_battery` Line variants is 18, while other icons are 17. Line-variant lightning bolt is inconsistent (`full` / `medium_charging` use a light color overlapping `level`). `battery_full_charging` (Line) and `battery_low` (Fill) combine shell + level in a single vector with 2 color regions. `handlebar` Fill variant is identical to Line and contains nested instances. Legacy MingCute battery set (`battery`, `battery_1`–`4`, `battery_charging`) still remains. `bike_crash` touches the top edge of its frame.
  - Library total: **139** (113 MingCute + 26 custom). Iconography doc sections 02 / 09 / 10 updated; section 10 added a "Battery colours" subsection.
- Next steps (not yet done): comprehension testing for `loop_record`, `bike_crash`, `sd_card_alert` · swap legacy icons on components / screens · decide whether to keep or drop `ebike`.

## Update 2026-10-07 (Afternoon) — Base Set Change

- **User rejected Material Symbols:** the style did not fit the product direction and made the app feel Android-only. Accordingly, the "Base icon set" recommendations in §0 / §5 and icon names in §6.12 are **temporarily superseded**; all other sections (sizes, colors, states, component usage, accessibility, pipeline) remain in effect.
- Neutral icon set shortlist (comparison artifact: https://claude.ai/artifact/GDa4uNyCTzQP5rgkS9b5DX). Coverage measured across 31 app concepts:

| Set | License | Style | Stroke @24 | Outline/filled | Coverage /31 | Maintenance | Notes |
|---|---|---|---|---|---|---|---|
| **Phosphor** (Option 1) | MIT | Thin/Light/Regular/Bold/Fill/Duotone | 1.5 (Bold 2.25) | Yes (Fill) | 29 (missing SD card, radar) | Frozen since 03/2024 | Regular close to SF Symbols; Bold for video / outdoor / size ≤ 20; Duotone for spot icons; official Swift package |
| **MingCute** (Option 2) | Apache-2.0 | Line + Fill | 2 | Yes, full pairs | 30 (missing SD card) | 07/2026 | Soft rounding, has vehicle vocabulary; 1 weight; no native package |
| Tabler | MIT | Outline + partial Filled | 2 | Missing filled for Wi-Fi, Bluetooth, battery, share… | 31 | 10/2026 | Inconsistent selected states |
| Hugeicons Free | MIT | Stroke Rounded | 1.5 | No (Solid is Pro-only) | 31 | 09/2026 | Swift is Pro-only |
| Lucide | ISC | Single style | 2 | No | 30 | 10/2026 | Missing SD card |

- Every set lacks a helmet, bicycle crash, tail light, and rear radar → a custom icon group is still required.
- **Pending user decision:** Phosphor or MingCute; if Phosphor, whether to use Regular + Bold by role or Bold everywhere.

---

## 0. Proposal Summary

| Decision | Proposal | Primary Rationale |
|---|---|---|
| Base icon set | **Material Symbols Rounded** (Apache-2.0), shared across Android and iOS | Covers 26/26 tested domain concepts; the only free set with official assets for **both** platforms (VectorDrawable XML + Google's official SF Symbol templates); provides FILL / weight / grade / optical size axes |
| Weight | **wght 400** (2 dp stroke at 24 dp), Rounded; avoid Light/Thin | Thin strokes fade under anti-aliasing (WCAG 1.4.11), perform poorly in sunlight, and reduce legibility for users > 55 years old |
| "Dynamic" feel | Expressed via **rounded stroke caps, filled active states, semantic motion, M3 Expressive containers, and a spot icon tier** — **never slant functional UI icons** | The oblique effect reduces recognition by 2–4×; no benchmarked sports app slants UI icons; Nike/Strava's energy comes from brand, illustration, and motion |
| Two icon tiers | **System icons** (16–48, monochrome, functional) · **Spot icons** (48–96, up to 2 colors, may use dynamic/slanted strokes) for onboarding, empty states, and feature promos | Separates "instant comprehension" from "brand expression" |
| Color | Icons are always **monochrome and token-tinted** (`currentColor` / `tint` / `foregroundStyle`) — 10 `icon/*` tokens mapped to existing `Theme` tokens | Single-source color updates; achieves ≥ 3:1, targeting ≥ 4.5:1 |
| Size | 6 tokens: **16 · 20 · 24 · 32 · 40 · 48** | Aligns with M3 (Icon 24, buttons 20/24/32/40) and the 8 pt grid |
| Labels | **Labeled by default**; icon-only restricted to an allowlist (play, pause, close, back, search, more…) | Users > 65: 38% comprehension without labels → 71% with labels |
| Pipeline | Figma as single source of truth → export SVG → Android VectorDrawable / ImageVector · iOS Asset Catalog (template) or custom SF Symbol | Zero runtime network dependency (app frequently connects to camera Wi-Fi without internet) |

---

## 1. Context & Constraints

- **Users:** Cyclists and motorcyclists (outdoor camera users); core demographic estimated at 40–60, including 60+ (presbyopia affects ~80% of adults > 55). Target markets: Korea → EU → North America; languages EN + KO.
- **Environment:** Direct sunlight 32k–100k lux, polarized sunglasses, wet screens (touch accuracy drops from 100% → 78%), gloves, post-exercise hand tremor. App is used primarily **pre-ride, during mid-ride stops, and post-ride**.
- **Dark surfaces:** Live View, Media Player (white icons overlaid on video).
- **Engineering:** Two native codebases; typography already follows the "app token name → platform API value" pattern (M3 / HIG). Iconography should follow the same principle.
- **Current Figma state (from Phases 1–2):** `07 Assets` page has ~220 components; mostly Material Symbols (Material's `#D9D9D9` mask layer — not a bug), mixed with custom-drawn icons using hardcoded colors (`timer*` `#1C1B1F`, `hotspot`, `presets` `#000`…) and icons bound to remote variables (`eye`, `cameraswitch`). **No tokens** exist yet for icon size, stroke width, or icon color; no outline/filled rules are defined.

---

## 2. Theory & Evidence Base

### 2.1 What Makes Icons Comprehensible
- McDougall, Curry & de Bruijn (1999), 239 symbols: **concreteness and complexity are uncorrelated** — concrete icons do not need heavy detail. Concreteness ↔ meaningfulness r = .82; meaningfulness ↔ familiarity r = .93; semantic agreement ↔ semantic distance r = .69.
- McDougall, de Bruijn & Curry (2000): concreteness aids initial comprehension; complexity slows long-term visual search. Icons are most distinct when they differ in both form and meaning.
- Isherwood, McDougall & Curry (2007): icon characteristics account for up to 69% of recognition performance. **Semantic distance matters most for first-time users; familiarity matters most over time.**
- Chajadi, Uddin & Gutwin (2020): concrete icons are learned "significantly faster" than abstract ones; adding varied colors or shapes does not speed up learning.

→ Choose familiar physical objects directly tied to the function (SD card, battery, camera, bicycle); keep detail minimal; product-specific features (event lock, loop, G-sensor) must always carry a label.

### 2.2 Labeled vs. Icon-Only
- Wiedenbeck (1999): icon-only performs worst in initial sessions (completion time, help lookups); icon + label is consistently rated easier to use.
- Leung, McGrenere & Graf (2011): adults ≥ 65 correctly interpret **38%** of unlabeled icons vs. **71%** with labels (younger adults 52% → 86%); close semantic distance 80% vs. far semantic distance 41%.
- Chen, Huang & Zhou (2020): icons with native-language labels reduce task completion time by 28.08%.
- NN/g (Harley 2014): only **home, print, search** are near-universal. "A text label must be present alongside an icon." **5-second rule:** if you cannot think of an icon within 5 seconds, an icon is unlikely to communicate the concept.
- NN/g (2016): hidden mobile navigation is used 57% of the time vs. 86% when visible; tasks take 15% longer.

### 2.3 Comprehension Testing Standards
- ISO 9186-1:2014: open-ended comprehension method; secondary sources cite 50 participants / variant / country. Common pass thresholds: **≥ 66.7%** (public symbols), **67%** (ISO 3864, safety signs).
- ANSI Z535.3: **≥ 85% correct and ≤ 5% critical confusions** (opposite or hazardous misinterpretation).
- NN/g (2016): out-of-context recognition test → in-context first-click test → A/B test → recall test after several weeks.

### 2.4 Outline vs. Filled
- Shen et al. (2025), 120 icon pairs: **solid** icons are recognized and located significantly better, especially when unfamiliar; the advantage narrows with familiarity.
- Viget (2014, 1,260 participants, > 25,000 trials): outline icons are ~0.1 s slower; **white outline icons on dark backgrounds are slowest (~0.17 s)**; accuracy is largely unchanged.
- Apple: tab bars use filled, toolbars use outline; filled is used where accent color indicates selection. Material: `FILL` axis 0→1 for unselected / selected states; toggle icon buttons use outline when off and filled when on.
- No study demonstrates that **switching fill alone** sufficiently communicates state → always pair with a second signal (color, pill indicator, label) — WCAG 1.4.1, 1.4.11.

### 2.5 Size, Contrast Ratio, and Touch Targets
- WCAG 2.2: 1.1.1 non-text content · 1.4.1 use of color · **1.4.11 ≥ 3:1** for graphical objects (Understanding: very thin strokes blur under anti-aliasing and should be avoided or exceed 3:1) · 2.5.8 target ≥ 24 px (AA) · 2.5.5 ≥ 44 px (AAA).
- Apple 44 × 44 pt (minimum 28); Android 48 × 48 dp; Carbon requires **4.5:1 for icons, same as text**.
- Parhi et al. (2006): thumb target 9.2–9.6 mm; NN/g ≥ 1 cm; kiosks for older adults ≥ 11.43 mm.
- Material Symbols: optical size 20–48 (stroke adjusts with size); grade −25 reduces halation for light icons on dark surfaces.
- FHWA (in-vehicle devices, accounting for older drivers): symbol contrast ratio ≥ 3:1, **7:1 preferred**; characters ≥ 20 arcmin for dynamic / critical information.
- Calculation: a 24 dp icon (~3.8 mm) viewed at 60 cm (handlebar mount) ≈ 22 arcmin — right at the 20 arcmin threshold; a 32 dp icon ≈ 29 arcmin.

### 2.6 Glance Context
- NHTSA: single glance ≤ 2 s, cumulative glance time ≤ 12 s. Android Auto: minimum touch target **76 dp**, icons 24 / 36 / 44.
- ISO 15008 does **not** apply to pictorial symbols (text only); ISO 2575 covers vehicle control symbols.

### 2.7 Cultural Factors (Korean – Western)
- Kim & Lee (2005, n = 20): Korean users performed better with concrete icon sets (exploratory, small sample).
- Chan, Han, Ng & Park (2009): Korean / Hong Kong participants comprehended US-style safety symbols significantly worse.
- Urakami & Mark (2020): use everyday objects familiar to the target user group.
→ Avoid culturally specific metaphors (US mailboxes, hand gestures, text inside icons). Test separately in each target market.

### 2.8 Aesthetics & Consistency
- Aesthetic-usability effect (Kurosu & Kashimura 1995; Tractinsky 1997 r = .92) — however, **for icons this effect is weak** once other factors are controlled (Zheng et al. 2026). Visual polish does not compensate for unclear meaning.
- Apple HIG: maintain consistent size, level of detail, stroke weight, and perspective; match icon weight to adjacent text. Consistent icon placement reduces search time (Green & Barnard 1990).

### 2.9 Expressing "Dynamic" Energy
- Cian, Krishna & Elder (2014): static logos suggesting motion increase attention — **only when aligned with brand personality**. Cian et al. (2015): motion-implying warning signs prompt faster viewer action.
- Bar & Neta (2006): people prefer curved contours; sharp angles evoke threat. The bouba/kiki effect replicates across 25 languages (Ćwiek et al. 2022).
- **Limitation:** oblique effect — slanted lines are perceived 2–4× worse (Appelle 1972) and anti-alias poorly at small sizes.
- M3 Expressive (Google, 46 studies, 18,000+ participants): primary elements are found up to 4× faster and age-related performance gaps disappear — driven by **color, shape, size, motion, and containers**, not glyph stylization.

### 2.10 Twelve Derived Principles
1. Labeled by default; icon-only restricted to an allowlist.
2. Minimize semantic distance first; product-specific features require labels.
3. Concrete yet simple.
4. 5-second rule — if no clear icon comes to mind, use text.
5. Test to threshold: ≥ 67% (general), ≥ 85% and ≤ 5% critical confusions (safety).
6. Filled = emphasis / selected, always paired with a second signal.
7. On video, use filled or bold-stroke icons; avoid thin white outlines.
8. Contrast ratio ≥ 3:1 required, ≥ 4.5:1 target; critical status icons 7:1.
9. 24 grid; 32 for status icons viewed at a distance; touch target ≥ 48, 56 outdoors.
10. Every mid-ride decision must be readable in a single glance ≤ 2 s.
11. Unified style, distinct silhouettes, consistent placement.
12. Energy lives in brand / motion / containers; functional glyphs stay upright.

---

## 3. Design System Benchmarks

| System | Canvas / live area | Stroke | Sizes | Style | Icon–label | Icon button target |
|---|---|---|---|---|---|---|
| M3 + Material Symbols | 24 / 20 (pad 2) | 2 dp @24 (1.5 @20, 3 @48) | 20 · 24 · 32 · 40 (+18 chip) | FILL, wght 100–700, GRAD, opsz | 8 (XS–M) · 12 (L) · 16 (XL) | 48 dp |
| Apple SF Symbols | Based on cap height, S/M/L scale | 9 weights matching SF | Follows text style / Dynamic Type | outline, fill, slash, enclosed; 4 rendering modes | Via `Label` | 44 pt |
| IBM Carbon | 32 / 28 (pad 2) | 2 px @32 | 16 (default) · 20 · 24 · 32 | Monochrome solid | — | 44 px; icon 4.5:1 |
| Fluent 2 | — | — | 12–48 (drawn per size) | Regular / Filled | — | — |
| Atlassian | 16 | 1.5 px | 12 · 16 | Single style | Via spacing tokens | ≥ 24 px |
| Shopify Polaris | 20 / 16 | 1.5 px | 20 | Outline default; filled for nav & status | — | — |
| GitHub Primer | 16 & 24 | 1.5 px | 12 · 16 · 24 | Single style | — | Icon ≥ 3:1 |
| Android Auto | — | — | 24 · 36 · 44 | — | — | **76 dp** |

M3 figures are sourced from AndroidX Compose Material3 tokens (`*IconButtonTokens.kt`, `Button*Tokens.kt`, `ButtonGroup*`, `FloatingToolbar*`) and direct measurements of Material Symbols SVGs.

**M3 Expressive icon buttons:** XS 32/20 · S 40/24 (default) · M 56/24 · L 96/32 · XL 136/40 (container/icon); narrow / default / wide widths; touch target always ≥ 48.
**M3 buttons with icons:** XS h32 icon 20 · S h40 icon 20 gap 8 pad 16 · M h56 icon 24 gap 8 pad 24 · L h96 icon 32 gap 12 · XL h136 icon 40 gap 16. Note: Compose baseline `ButtonDefaults.IconSize = 18.dp` (marked TODO in code) differs from the 20 token.
**Groups:** standard button group gap 12; connected group gap 2, inner corner 8, outer corner round (replaces deprecated segmented button); floating toolbar height 64, item gap 4, screen margin 16.
**M3 icon colors:** standard icon button `onSurfaceVariant`, selected `primary`, disabled `onSurface` 38%; nav active `onSecondaryContainer`.
**Intentional platform differences** (Flutter `Icons.adaptive`): share `share` / `ios_share` · more `more_vert` / `more_horiz` · back `arrow_back` / `arrow_back_ios` · flip camera `flip_camera_android` / `flip_camera_ios`.

---

## 4. Cycling / Camera App Benchmarks

| App | Observations (verified from written sources) |
|---|---|
| Strava | 5-tab labeled nav; Record centered and prominent; orange `#FC5200` reserved for the primary action. One critique noted the camera icon does not change when inactive → unclear state |
| Garmin Varia | Radar: vehicle icon shifts green → yellow → red; light modes use **text names** (Solid, Peloton, Night Flash, Day Flash) |
| Reference Cam Link App | Impact clips = red, General = blue; front / rear use letters **F / R** instead of icons |
| DJI Mimo | SD icon paired with remaining time / photo count |
| Cycliq (closest competitor) | Terminology: "Incident Protection", "Light modes", "Video segment length" |
| Sena | Megaphone metaphor for "ride leader" + explanation |
| Nike Run Club | Energy comes from patterns, expressive typography, silhouettes, animation — not UI icons |
| M3 Expressive | Faster scanning via containers, scale, color, and motion |

Screenshots have not been reviewed yet, so stroke weights and corner radii for each app are **inconclusive** — audit on Mobbin if needed for formal documentation.

**Key takeaways:** energy lives in brand & content; color conveys state, not decoration; primary actions are oversized and centered; motion signals state changes; text / badges outperform icons for technical concepts (`1080p`, `60fps`, `F/R`, `SOS`).

---

## 5. Library Comparison (Checked 2026-10-07)

| Library | License | Icon count | Style | Stroke adjustment | Compose | SwiftUI | Updated |
|---|---|---|---|---|---|---|---|
| **Material Symbols** | Apache-2.0 | ~3,900 (npm svg-400) | Outlined / Rounded / Sharp × wght 100–700 × FILL × GRAD × opsz | Via weight | No official package (`material-icons-extended` is **frozen**; Google recommends downloading XML from Google Fonts) | No SPM; **Google provides SF Symbol templates** in repo | 2026-10-02 |
| Fluent UI System Icons | MIT | ~2,990 concepts | Regular / Filled, drawn per size 12–48 | No | **Official** (AAR VectorDrawable) | **Official** (SPM, `Image(fluent:)`) | 2026-10-06 |
| Tabler | MIT | 6,238 | Outline 2 px + Filled | Yes | Community port | No | 2026-10-05 |
| Lucide | ISC | ~1,600+ | Single style 2 px | Yes | Community port | Community port | 2026-10-04 |
| Phosphor | MIT | 1,512 × 6 weights | Thin → Bold, Fill, Duotone | Pre-drawn weights | Community port (2025-05) | Official | Icon set frozen since 2024-03 |
| SF Symbols | Apple, Apple platforms only | 7,000+ | 9 weights, 4 rendering modes | — | **Prohibited on Android** | Built-in | — |
| Iconify API | Per source set | 300k+ | — | — | — | — | Design/build-time only, never runtime |

**Coverage across 26 domain concepts:** Material Symbols 26 · Tabler 25 · Fluent 24 · Lucide 23 · Phosphor 22. Material includes `sd_card`, `pedal_bike`, `car_crash`, `radar`, `flashlight_on`, `system_update_alt`, and battery levels 0–6. **No set includes a bicycle tail light or rear radar** → draw custom.

**Ranking:**
1. **Material Symbols Rounded** — best coverage, strongest cross-platform parity mechanism, free `FILL` axis for selected states. Risk: "Android feel" on iOS (Rounded softens this); requires a self-managed asset pipeline.
2. **Fluent** — official packages on both platforms, optical-size drawings. Risk: Microsoft/Office aesthetic, missing SD card and helmet, no weight axis.
3. **Tabler / Lucide** — viable if a crisp modern line style is desired; requires a custom pipeline; strokes scale linearly with size.

**Not recommended:** SF Symbols (cannot be used on Android, nor redrawn in a lookalike style); Phosphor (frozen, missing SD/radar/firmware); Remix (custom license since 01/2026); Hugeicons (Swift is Pro-only); Font Awesome Free / Streamline (attribution required).

---

## 6. Proposed Icon System

### 6.1 Personality
- **Rounded, 2 dp stroke, upright, monochrome.** Rounded caps and outer corners feel approachable and athletic (curved contours are preferred, Bar & Neta 2006); Sharp reads as overly technical.
- **Dynamic feel across 4 layers, never via slanted glyphs:**
  1. Glyph: Rounded + solid weight 400; filled when active.
  2. Container: oversized primary action (record), pill indicator / M3 Expressive shape morphing.
  3. Motion: every animation maps to a clear semantic meaning (§6.8).
  4. Spot icons (48–96): onboarding, empty states, feature intros — may use brand accents, speed lines, and a slight forward tilt.
- Directional glyphs (bicycle, forward arrow) face **right** = forward motion (no RTL languages in scope).

### 6.2 Grid & Keylines (for Custom Icons)
- Canvas **24 × 24**, live area **20 × 20** (2 padding), square keyline 18, circle keyline 20.
- Stroke **2 dp**, round caps, ~2 dp outer corner radius, square inner corners; angles at 45° or multiples of 15°.
- Minimum gap between strokes: 2 dp (1.5 at size 20).
- Filled variant: identical silhouette, internal cutouts ≥ 1.5 dp.
- Author dedicated masters at 20 (1.5 stroke) and 48 (3 stroke) for custom icons used at those sizes.
- Prohibited in source files: text, filters, patterns, dashed strokes, blend modes, multiple clip masks (Vector Asset Studio cannot convert them). Export SVGs with outlined strokes.

### 6.3 Size Tokens

| Token | dp / pt | Usage | Asset |
|---|---|---|---|
| `icon/size/xs` | 16 | Thumbnail badges, only when paired with text | opsz 20, wght 500 (stroke compensation) |
| `icon/size/sm` | 20 | Icons in labeled buttons (S), chips, inline with body text | opsz 20 |
| `icon/size/md` | **24** | Default: app bar, nav, list, text field, icon button | opsz 24 |
| `icon/size/lg` | 32 | Status icons on Live View / Player, transport controls, button L | opsz 40 scaled down |
| `icon/size/xl` | 40 | Record / capture button, button XL | opsz 40 |
| `icon/size/2xl` | 48 | Empty states, hero | opsz 48 |

- Spot icons: 48 · 64 · 96 (separate tier).
- iOS: icons adjacent to text bind to text styles (`.font(.body)`, `.imageScale`) to follow Dynamic Type; use fixed pt only inside fixed-size controls.
- Add token `icon/stroke` = 2 (designer reference only, not used in code).

### 6.4 Color Tokens (Aliased to Existing `Theme`)

| Token | Light → | Contrast on `surface` | Usage |
|---|---|---|---|
| `icon/default` | `on-surface-variant` `#3D3D3D` | 10.14 | Lists, secondary actions, trailing app bar |
| `icon/strong` | `on-surface` `#0A0A0A` | 18.48 | Leading app bar, primary content icons |
| `icon/muted` | `on-surface-muted` `#676767` | 5.28 | Metadata, always paired with text |
| `icon/selected` | `primary-highlight` `#004FA3` | 7.40 | Active toggles, active nav, selected items |
| `icon/on-primary` | `on-primary` | — | On filled buttons / FABs |
| `icon/disabled` | `on-surface` 38% | (exempt) | Disabled controls |
| `icon/danger` | `Status/error` `#BC0000` | 6.25 | Delete, errors |
| `icon/rec` | `Status/rec` | — | Recording dot — always paired with shape + timer |
| `icon/warning` · `icon/active` | `Status/warning` `#BE7207` · `Status/active` `#239706` | 3.50 · 3.56 | Icons only (≥ 3:1), never for text |
| `icon/on-media` | white + `On-material` effect | — | Icons overlaid on video / photos |

- **Never use `primary` `#0075F5` for icons on light backgrounds** (4.03:1 — passes 3:1 but falls below the 4.5:1 outdoor target) → use `icon/selected`.
- Dark surfaces (Live View, Player, dark screens): same token names; Dark mode maps to `dark/on-surface`, `dark/on-surface-variant`, `dark/primary`…
- Icons **never embed hardcoded colors** in assets; color comes from `tint` (Compose `LocalContentColor`) / `foregroundStyle` (SwiftUI). Exceptions: third-party brand/social logos, spot icons.

### 6.5 States

| State | Glyph | Color | Secondary signal |
|---|---|---|---|
| Default | Outline (FILL 0) | `icon/default` | — |
| Selected / active | **Filled (FILL 1)** | `icon/selected` | Indicator pill / container, label |
| Pressed | Keep glyph | Component state layer | — |
| Disabled | Keep glyph | `icon/disabled` | Non-interactive |
| Error / warning | Filled | `icon/danger` | Error text description |
| On video | **Filled** | `icon/on-media` | `On-material` shadow / scrim ≥ Shade 60 |

### 6.6 Component Usage

**a. Icon button (icon-only)**

| Variant | Container | Icon | Touch target | Usage |
|---|---|---|---|---|
| Standard (default) | 40 | 24 | 48 | App bar, toolbar, trailing list |
| Outdoor | 56 | 24 | 56 | Live View, Player, mid-ride stop screens |
| Primary capture | ≥ 72 (M3 L = 96) | 32–40 | = container | Record / capture (custom component) |

- Center-to-center spacing between adjacent icon buttons **≥ 48** (≥ 56 outdoors) → 40 containers spaced 8 apart; touch targets never overlap.
- Every icon-only button requires an accessible name describing the **action** ("Delete clip", not "trash can"); Android provides a long-press tooltip.
- Toggles: outline when off, filled when on; update state for screen readers.
- **Icon-only allowlist:** back, close, more, search, play, pause, mute, fullscreen, share (in Player toolbar). All other actions require a label.

**b. Labeled button (label button)**

| Size | Min height | Icon | Icon – label | Horizontal padding |
|---|---|---|---|---|
| S (default) | 48 (Hug + min height) | 20 | **8** (`spacing-03`) | 16 |
| M (outdoor) | 56 | 24 | 8 | 24 |
| L (hero) | 96 | 32 | 12 | 48 |

- **Leading** icons for actions (Download, Share); **trailing** icons only for navigation / expansion (chevron, external link).
- Maximum 1 icon per button; icon matches label color.
- Align icon vertically to the first line of text (Android); on iOS use `Label` / `.firstTextBaseline`.

**c. Button group / toolbar**
- Standard button group: **12** gap (`spacing-04`).
- Connected group (replaces segmented button): **2** gap (`spacing-01`), inner corner 8, outer corner round; each segment has a label, optional 20 icon.
- Icon-only toolbar: 40 containers with 8 gap (48 center-to-center); floating toolbar height 64, padding 8, screen margin 16.
- Isolate destructive actions (Delete) from standard action groups (noted in media pilot: Delete placed next to Volume).

**d. Navigation bar / tab bar**
- 24 icon, **label always visible**.
- Android: outline when inactive, filled + pill indicator when active.
- iOS: filled in both states; system tints the active tab (HIG).

**e. Top app bar:** 24 icons, 48 icon buttons placed adjacent (spacing comes from touch targets), leading `icon/strong`, trailing `icon/default`; ≤ 2 actions, remaining actions move to overflow.

**f. List item:** leading 24, **12** gap to text, 16 outer margin; trailing chevron 24 `icon/default`; if leading slot is an avatar/thumbnail, do not add an icon.

**g. Text field:** leading / trailing 24; error state uses icon + text, never color alone.

**h. Chip:** use platform default (M3 18); selected chips include a checkmark, never color alone.

**i. Status icons on Live View / Player:** filled, `icon/on-media`, **≥ 24, 32 preferred** when viewed from a handlebar mount; recording = red dot + `mm:ss` timer + pulse; battery / SD paired with values (%, remaining time).

### 6.7 Platform Differences (OS-Specific Glyphs)

| Action | Android | iOS |
|---|---|---|
| Share | `share` | `ios_share` |
| More | `more_vert` | `more_horiz` |
| Back | `arrow_back` | System back button (or `arrow_back_ios_new`) |
| Flip camera | `cameraswitch` / `flip_camera_android` | `flip_camera_ios` |

Domain glyphs (SD card, loop, battery, bicycle…) are **shared** across both platforms. OS-rendered components (alerts, share sheets, default back) keep SF Symbols — acceptable.

### 6.8 Semantic Motion
- Recording active: continuous pulse on the red dot.
- Connecting Wi-Fi / Bluetooth: sequential wave illumination (SF Symbols *variable color*; Android `AnimatedVectorDrawable`).
- Incident clip saved: single bounce + haptic feedback.
- State transitions (record ↔ stop, play ↔ pause, light on ↔ off): replace / `FILL` transition.
- Respect Reduce Motion (iOS) / Remove animations (Android) → fall back to static states.

### 6.9 Accessibility
1. Decorative icons: `contentDescription = null` / `Image(decorative:)` or `.accessibilityHidden(true)`.
2. Meaningful icons: localized label (EN/KO) describing the action; icons inside labeled buttons do not set a separate label.
3. Toggles update accessibility state / description.
4. Touch target ≥ 48 (56 outdoors); no overlapping targets.
5. Never rely on color alone; never rely on fill alone.
6. iOS: bars that do not scale with Dynamic Type must use `.accessibilityShowsLargeContentViewer()`.
7. Contrast ratio: ≥ 3:1 required, ≥ 4.5:1 target, 7:1 for critical outdoor status icons.

### 6.10 Naming & Governance
- Assets: `ic_<object>[_<modifier>]`, `snake_case`, named by **object**, not function (`ic_sd_card_alert`, `ic_battery_charging`). Filled variant: `_fill` suffix.
- Semantic code layer: `AppIcon.share` → Android `share` / iOS `ios_share`; designers and engineers share one canonical name.
- Figma: `icon/<name>` component with `Fill = Off/On` property; description lists Android / iOS names, EN/KO keywords, and whether a label is required.
- Contributing new icons: check for duplicates → 5-second rule → draw on grid → review → (if ⚠️/❌) run comprehension test → publish; log version history in project doc.
- `icons.json` manifest: `name` · `android res` · `ios asset` · `a11y label key` · `platform override` · `requires label (Y/N)`.

### 6.11 Engineering Pipeline

```
Figma (icon library) ──export SVG──▶ SVGO ──┬─▶ Android: res/drawable/ic_*.xml (VectorDrawable)
   (figma-export / REST API, CI)            │     or Valkyrie → ImageVector
                                            └─▶ iOS: Assets.xcassets (SVG, Preserve Vector Data,
                                                  Render As Template) or custom SF Symbol
```

- **Material Symbols:** Android downloads XML matching exact opsz / weight / fill from Google Fonts (or `google/material-design-icons/symbols/android`); iOS uses `symbols/ios/.../materialsymbolsrounded/*_symbol.svg` (SF Symbol templates, 9 weights × 3 scales) → automatically matches text weight and Dynamic Type. **Do not** add `material-icons-extended`.
- **Custom icons:** Figma SVG → VectorDrawable; iOS starts with template SVGs (Approach A), upgrading to custom SF Symbols (Approach B, SwiftDraw `--format sfsymbol`) for inline-with-text icons.
- **No runtime icon API calls** (Iconify is design/build-time only): the app frequently connects to camera Wi-Fi without internet access.
- License: Apache-2.0 → include `NOTICE` in the "Open source licenses" screen; never use library icons as app icons or logos.

```kotlin
// Compose
Icon(
    painter = painterResource(R.drawable.ic_sd_card),
    contentDescription = stringResource(R.string.a11y_sd_card_storage), // null if decorative
    modifier = Modifier.size(AppIconSize.md),           // 24.dp
    tint = AppTheme.colors.iconDefault                   // or LocalContentColor.current
)
```

```swift
// SwiftUI
Label("SD card", image: "ic_sd_card")
    .font(.body)                       // icon scales with Dynamic Type
    .foregroundStyle(AppColor.iconDefault)
Image("ic_record").renderingMode(.template)
    .frame(width: AppIconSize.xl, height: AppIconSize.xl)
    .accessibilityLabel("Start recording")
```

### 6.12 Domain Icon Vocabulary (Material Symbols Rounded)
✅ familiar metaphor · ⚠️ needs label or testing · ❌ no shared metaphor, label required (+ test if icon used)

| Group | Concept → icon |
|---|---|
| Device & connection | Wi-Fi `wifi` ✅ · Bluetooth `bluetooth` / `bluetooth_searching` ✅ · Battery `battery_full`, `battery_charging_full`, `battery_alert` ✅ · Firmware `system_update_alt` ⚠️ · Info `info` ✅ · Disconnect `link_off` ⚠️ · Own camera: **product silhouette (custom)** |
| Recording & camera | Record `fiber_manual_record` ✅ · Stop `stop_circle` ✅ · Capture `photo_camera` ✅ · Video `videocam` ✅ · Live view ⚠️ · Loop recording `repeat` ⚠️ (easily misread as "repeat") · Segment length ❌ · Mic `mic` / `mic_off` ✅ · Front / rear: **letters F / R** ⚠️ · Timer `timer` ✅ |
| Media & gallery | Gallery `photo_library` ✅ · SD card `sd_card` ✅ · Format SD ⚠️ (always labeled) · Download `download` ✅ · Share (OS-specific) ✅ · Delete `delete` ✅ · Lock clip `lock` ✅ · Trim `content_cut` ✅ · Incident clip `warning` / `crisis_alert` ⚠️ (color + label) · Manual clip ❌ |
| Ride & safety | Bicycle `pedal_bike` ✅ · Tail light `flashlight_on` ⚠️ → **custom** · Light modes ❌ (use text names) · Radar `radar` ⚠️ · Crash detection `car_crash` ⚠️ (depicts a car → custom bicycle version) · G-sensor sensitivity ❌ · Incident protection `shield` ⚠️ · SOS `sos` ✅ · Location `location_on` ✅ · Speed `speed` ✅ |
| System | Settings `settings` ✅ · Notifications `notifications` ✅ · Help `help` ✅ · Reset ⚠️ (labeled, destructive) |

**Custom icons to draw (8–10):** bicycle tail light + light modes, bicycle crash / G-sensor, loop recording (loop + record dot), segment length, action camera silhouette, handlebar camera mount, rear radar, camera firmware. Draw on the §6.2 grid with matching stroke weight and corner radii to Material Rounded.

### 6.13 Comprehension Test Plan
- **Round 1 — out-of-context, open-ended:** 20–30 participants / market (KR, EU, NA), prioritizing ages ≥ 55. Pass criteria: ≥ 67% (general); ≥ 85% and ≤ 5% critical confusions for safety icons (recording, incident, delete, battery / SD warnings). Pragmatic sample size; below full ISO standard (50 / country).
- **Round 2 — first-click on live screens** (Live View, Gallery, Settings).
- **Round 3 — recall** after 1–2 weeks with beta users.
- Priority candidates: loop recording, incident / G-sensor, incident protection, light modes, segment length, firmware, live view.
- Additional outdoor validation: direct sunlight, polarized sunglasses, gloves.

---

## 7. Figma Action Items (Listed Only, **Not Yet Executed**)
1. Add variables: `icon/size/*` (`layout` collection), `icon/*` colors (`Theme` collection, Light + Dark).
2. Standardize `07 Assets`: rename to `icon/<name>`, add `Fill` property, bind colors to `icon/*`, remove hardcoded hex values (H4) and remote variables (B10).
3. Audit current Material style (Outlined vs. Rounded) → if switching to Rounded, swap by name.
4. Draw 8–10 custom icons on the 24 grid.
5. Author the Iconography documentation page: principles, sizes, colors, states, and usage examples in icon buttons / labeled buttons / groups / nav / lists.

## 8. Open Decisions for User
1. Base set: Material Symbols **Rounded**? (or keep existing Outlined)
2. Default weight: **400** (recommended) or 500 (bolder, stronger outdoors)?
3. iOS: start with template SVGs (A) or build custom SF Symbols immediately (B)?
4. Naming and mapping for the 10 `icon/*` color tokens and 6 size tokens.
5. Final icon-only allowlist.
6. Custom icon list and whether to run comprehension testing.

---

## Sources

**Research**
- McDougall, Curry & de Bruijn 1999 — https://eprints.bournemouth.ac.uk/10165/
- McDougall, de Bruijn & Curry 2000 — https://staffprofiles.bournemouth.ac.uk/display/journal-article/11404
- Isherwood, McDougall & Curry 2007, *Human Factors* 49(3) — DOI 10.1518/001872007X200102
- Chajadi, Uddin & Gutwin 2020 — https://graphicsinterface.org/wp-content/uploads/gi2020-12.pdf
- Wiedenbeck 1999, *BIT* 18(2) — https://www.ingentaconnect.com/content/tandf/tbit/1999/00000018/00000002/art00002
- Leung, McGrenere & Graf 2011 — https://www.cs.ubc.ca/labs/edapt/papers/leung2011.pdf
- Chen, Huang & Zhou 2020, *Applied Ergonomics* 85 — https://flatisbad.com/publications/Chen-ApplErgon20.pdf
- Harley 2014, Icon Usability (NN/g) — https://www.nngroup.com/articles/icon-usability/
- Harley 2016, Icon testing (NN/g) — https://www.nngroup.com/articles/icon-testing/
- Pernice & Budiu 2016, Hamburger menus (NN/g) — https://www.nngroup.com/articles/hamburger-menus/
- Gungor 2023, *Heliyon* (ISO 3864 / ANSI Z535.3) — https://pmc.ncbi.nlm.nih.gov/articles/PMC10258412
- IIID Symbol Comprehension Testing Protocol — https://www.iiid.net/wp-content/uploads/Symbol-Comprehension-Testing-Protocol.pdf
- Shen et al. 2025, *HFEM* 35(3) — https://onlinelibrary.wiley.com/doi/10.1002/hfm.70006
- Arledge 2014, Viget — https://www.viget.com/articles/are-hollow-icons-really-harder-to-recognize-a-research-study/
- Parhi, Karlson & Bederson 2006 — https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/parhi-mobileHCI06.pdf
- W3C touch target research summary — https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Summary_of_Research_on_Touch/Pointer_Target_Size
- FHWA-RD-98-057 — https://www.fhwa.dot.gov/publications/research/safety/98057/ch03.cfm
- NHTSA distraction guidelines 2013 — https://www.federalregister.gov/documents/2013/04/26/2013-09883/
- Tung et al. 2018, RainCheck — https://faculty.washington.edu/wobbrock/pubs/icmi-18.02.pdf
- Chan, Han, Ng & Park 2009 — https://scholars.cityu.edu.hk/en/publications/hong-kong-chinese-and-korean-comprehension-of-american-security-s/
- Urakami & Mark 2020 — https://link.springer.com/chapter/10.1007/978-3-030-51828-8_2
- Zheng, Silvennoinen & Kujala 2026 — https://jyx.jyu.fi/handle/123456789/110664
- Cian, Krishna & Elder 2014, *JMR* 51 — https://scholarsarchive.byu.edu/facpub/8436
- Cian, Krishna & Elder 2015, *JCR* 41(6) — https://ideas.repec.org/a/oup/jconrs/doi10.1086-680673.html
- Bar & Neta 2006 — https://nmr.mgh.harvard.edu/publications/journal_articles/743
- Ćwiek et al. 2022 — https://diposit.ub.edu/items/aea96b18-1e9a-46f9-92ce-bf195101f3be/full
- Google, Expressive Material research — https://design.google/library/expressive-material-design-google-research

**Standards & Guidelines**
- WCAG 2.2 — https://www.w3.org/TR/WCAG22/ · Understanding 1.4.11 — https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- Material Symbols guide — https://developers.google.com/fonts/docs/material_symbols
- AndroidX Compose Material3 tokens — https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens
- MDC-Android components docs — https://github.com/material-components/material-components-android/tree/master/docs/components
- Compose Material icons (deprecation) — https://developer.android.com/develop/ui/compose/graphics/images/material
- Apple HIG: Icons, SF Symbols, Buttons, Tab bars, Toolbars, Accessibility — https://developer.apple.com/design/human-interface-guidelines/
- Carbon icons usage — https://carbondesignsystem.com/elements/icons/usage/ · IBM UI icon design — https://www.ibm.com/design/language/iconography/ui-icons/design/
- Fluent 2 iconography — https://fluent2.microsoft.design/iconography
- Atlassian iconography — https://atlassian.design/foundations/iconography
- Polaris icons — https://polaris.shopify.com/design/icons/creating-icons
- Primer Octicons guidelines — https://primer.style/octicons/design-guidelines/
- Android Auto sizing — https://developers.google.com/cars/design/android-auto/design-system/sizing
- Flutter adaptive icons — https://api.flutter.dev/flutter/material/PlatformAdaptiveIcons-class.html

**Libraries & Tools**
- google/material-design-icons — https://github.com/google/material-design-icons
- microsoft/fluentui-system-icons — https://github.com/microsoft/fluentui-system-icons
- Tabler — https://tabler.io/icons · Lucide — https://lucide.dev · Phosphor — https://github.com/phosphor-icons
- SF Symbols — https://developer.apple.com/sf-symbols/
- Iconify API — https://iconify.design/docs/api/
- RedMadRobot figma-export — https://github.com/RedMadRobot/figma-export
- Valkyrie — https://github.com/ComposeGears/Valkyrie · SwiftDraw — https://github.com/swhitty/SwiftDraw

**Domain Benchmarks**
- Strava critique — https://ixd.prattsi.org/?p=33047 · Strava nav redesign — https://bikerumor.com/2021/05/05/strava-redesigns-their-app-navigation-to-make-it-easier-to-track-rides-find-friends/
- Garmin Varia — https://apps.apple.com/app/id1463175187
- Reference mobile camera companion app guide (industry benchmark for event/channel color coding)
- CycliqPlus — https://apps.apple.com/us/app/cycliqplus/id1156343649
- Nike Run Club (COLLINS) — https://wearecollins.com/case-studies/nike-run-club
- WWDC23 Animate symbols — https://wwdcnotes.com/notes/wwdc23/10258

**Unverified:** 86.7% threshold for safety signs; colors in ISO 2575; glove–touchscreen studies (56 dp is extrapolated); actual stroke weights / corner radii of each benchmarked app (screenshots not reviewed); M3 button group spacing for sizes other than Small; Fluent stroke / grid specifications.