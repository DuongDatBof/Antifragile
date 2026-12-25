# Bottom sheet — research + audit + documentation plan (2026-10-23)

> Antifragile DS Figma library · page `16. Sheets` (`3557:93782`) · frame `Sheets` (`3557:93831`).
> Components: **`Bottom sheet`** (set `2185:3728`, 1 variant `Property 1=Default`) + building block **`Header`** (set `4450:61675`, `Configuration=Small | Large`; the link the user sent points to `Configuration=Large` `4450:61676`).
> Status: **done 2026-10-23 ~14:20** — fixes applied (§9), documentation on the GUI page (C-03) and page 16.

## 1. Component today
| Part | Value |
|---|---|
| `Bottom sheet` variant | Frame 375 × 852 (outer, no fill, FILL × FILL) → `Bottom Sheet` 375 wide, hug height, top radius 28, fill `surface-container-low`, **drop shadow (r 6)**, clip on |
| Props | `Show Title` (bool) · `Headline text` (text, default "Information") · `Show helper text` (bool) · `Show drag handle` (bool) · `Building Blocks/Bottom sheets/Content` (**SLOT**) · `Property 1` = Default |
| Header (Small) | Padding 8 / 16, gap 8; drag handle 32 × 4 radius 100 `outline`; title `heading/heading` 16, centered |
| Header (Large) | Padding top 8; handle; content padding 16 / 24; title `title/section-emphasized` 22, left; supporting text `body/body` `on-surface-variant`, 2 lines then "…" (layer named `[CAMERA_NAME]_REC_20250204.MP4 / Stack`) |
| Slot | Padding 0 / 16 / 24 / 16, fill `#FFFFFF` (hidden on every instance) |
| Scrim | Not part of the component; each screen draws its own dim |
| Description | Generic MD3 text ("Bottom sheets are surfaces…"); `Header` set has none |

## 2. Where it is used (instances)
- `Bottom sheet`: 57 instances (GUI 21, UX ~25, backup / draft). `Header Small` 41 · `Header Large` 33.
- GUI screens (21):
  | Screen | Header | Height | Content | Actions |
  |---|---|---|---|---|
  | M-01-BS-01 Switch camera (2 / long name / offline / 10 cameras), M-01-DG-02 background | Small, centered | 262 → 812 (10 cameras, full height to y 62) | Camera list | Tap row |
  | M-03-BS-01 Information (video / photo / long name) | Large, **left**, date + file name | 308 / 348 | Info list | — |
  | H-01-VS-01 / VS-02 Select your vehicle | Large, centered | 480 | 2 vehicle cards | Tap card |
  | H-01-SL-01 Zone list (Handlebar / Seat post) | Large, centered | 380 / 548 | Device list | Tap row |
  | H-01-DS-01 Device sheet (camera / TAIL) | Large, centered, title "Not Placed" | 264–268 | Device card + "Update new firmware" | Buttons |
  | H-01-NP-01 Not placed list | Large, centered | 458 | Device list | Tap row |
  | H-01-MP-01 Mount position (place / change) | Large, centered | 484 | 3 radio rows | **Save / Cancel** |
  | H-06-CI-01 Device information (camera / TAIL), H-06-DG-01 background | Small, centered | 336 | 2 list groups + "Remove device" | Destructive row |
- Not a sheet on GUI: Scan devices (H-02-CN-01 / 02) is a full screen although UX calls it the "scan sheet" (GUI wins — note only).

## 3. Research
### Android — Material 3 (Compose `ModalBottomSheet`, MDC `BottomSheetDialog`)
- Container `surfaceContainerLow`, shape **extra-large top corners (28dp)**, modal elevation 1dp (tonal), **max width 640dp**, scrim = `scrim` color at 32 %.
- Drag handle 32 × 4dp, color `onSurfaceVariant` 40 %; **min touch area 48dp**; accessibility actions expand / collapse / dismiss for TalkBack, Voice Access, Switch Access; tap cycles states, double-tap hides.
- Modal defaults: hideable, **tap outside dismisses**, draggable, fit to contents; half-expanded only when not fit-to-contents; predictive Back supported.
- Sources: [MDC BottomSheet docs](https://gitea.com/784622644/material-components-android/src/branch/master/docs/components/BottomSheet.md) · [BottomSheetDefaults](https://composables.com/jetpack-compose/androidx.compose.material3/material3/objects/BottomSheetDefaults/api) · [640dp max width](https://slack-chats.kotlinlang.org/t/10112703/modalbottomsheet-is-now-forced-to-a-maximum-width-of-640dp-i).
### iOS — HIG Sheets (updated 2026-03-24)
- Scoped task tied to the current context; **one sheet at a time** (close the first before opening another).
- Detents: large (full) and medium (~half), custom allowed; **include a grabber in a resizable sheet** — VoiceOver can resize with it.
- **Support swipe to dismiss**; unsaved changes → confirm with an action sheet.
- Buttons: Cancel / Close (leading) dismiss without saving; Done (trailing) after completing; never Done alone; Back only for multi-step.
- iOS 26: partial-height sheets float inset with device-matched corners and Liquid Glass; at the large detent the sheet becomes opaque and attaches to the sides / bottom. A custom background turns the glass off.
- Sources: [HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [Liquid Glass sheets (Nil Coalescing)](https://nilcoalescing.com/blog/PresentingLiquidGlassSheetsInSwiftUI).
### Accessibility
- **WCAG 2.5.7 Dragging Movements (AA):** swipe-to-dismiss / drag-to-resize need a single-pointer alternative (tap scrim, button, handle tap).
- Focus moves into the sheet when it opens and returns to the trigger when it closes; content behind is inert for screen readers (modal); VoiceOver escape (two-finger Z) and Android Back close it.
- Text scales; the sheet grows up to its max height, then scrolls.
- Safe area ([safe-area-viewport-research-2026-12-25.md](../02-foundations/spacing-layout/safe-area-viewport-research-2026-12-25.md)): sheet background to the screen edge; content / buttons end at bottom inset + 16; landscape sheet width limited between side insets.

## 4. Audit findings (component / usage)
| # | Finding | Where |
|---|---|---|
| D1 | Main component still **375** wide (frame 375 × 852); instances stretched to 402 by hand; H-06-DG-01 still 375 | `2185:3728`, H-06-DG-01 |
| D2 | **3 props not wired** to any layer: `Show Title`, `Headline text`, `Show helper text` — titles are set by overriding the Header text; default "Information" is misleading | set props |
| D3 | **Drop shadow** on the sheet ↔ decision "dark theme elevation = tonal, no shadow" | `Bottom Sheet` |
| D4 | Slot bottom padding **24** → last row / buttons end at 850, inside the iOS home-indicator area (34) — safe-area audit group 4 / 8 | 14 GUI frames |
| D5 | Two header styles for the same role: Small (16, centered) vs Large (22, left); 9 of 10 Large instances override to **centered**; only Information stays left | Header |
| D6 | Drag handle area 20 high (8 + 4 + 8); no 48 touch area and no accessibility label / actions noted | Header |
| D7 | Scrim not in the component; value / token not defined (dialogs use `Global/Shade/60`, MD3 32 %) | screens |
| D8 | No max height / scroll rule: Switch camera (10) grows to y 62 with no gap above and no fixed header rule | M-01-BS-01 |
| D9 | No action-bar building block: Mount position builds "Actions" (Save / Cancel) inside the slot; Device sheet puts a button in the card | MP-01, DS-01 |
| D10 | Naming: set `Header` (generic), variant `Property 1=Default`, supporting text layer named after sample copy; no component descriptions | 16. Sheets |
| CT1 | Device sheet title "Not Placed" (Title Case ↔ sentence case rule) | DS-01 |
| CT2 | L-01 Safe area sketch draws sheets with radius 32 (component 28) | L-01 |
| P | Scan devices = full screen on GUI, "scan sheet" in UX notes | H-02 |

## 5. Proposed documentation (after approval, nothing on the component until approved)
1. GUI page `03. GUI` › `00. Layouts and Components` › **`C-03 - Bottom sheet`** (same pattern as C-01 / C-02):
   - Row 1 — Component: anatomy (handle · header · content slot · optional action bar), Small / Large header.
   - Row 2 — Height & scroll: fit content (Information) · tall list with max height + scroll (Switch camera 10).
   - Row 3 — With actions: Mount position (Save / Cancel) · Device sheet.
   - Row 4 — Landscape (Player Information) if the user wants it.
   - Spec: [Layout] widths / radius / insets / max height · [UI behavior] open / dismiss (swipe, tap scrim, Back, VoiceOver escape), one sheet at a time, scrim, focus · [Content] title sentence case, supporting text 2 lines "…" · [Platform differences] · Screens list with links.
2. Page `16. Sheets`: frame **`Bottom sheet — Documentation`** (template like Toast / Chips: 01 Variants · 02 Anatomy + Parts & tokens · 03 Height & placement · 04 Behavior · 05 Content).
3. Component fixes (D1–D10) listed Before → After and applied only after approval.

## 6. Decisions (user, 2026-10-23 ~13:40)
1. **Header centered on every sheet** — Small = title only; Large = title + supporting text, both centered (M-03 Information becomes centered).
2. **Dismiss = swipe down + tap scrim + system Back (Android) / VoiceOver escape — no close (X) button.** Sheets with a choice to save (Mount position) keep Save / Cancel; swiping without saving = Cancel.
3. **Same design on iOS and Android:** edge-to-edge, top radius 28, solid dark background (no iOS 26 floating / Liquid Glass).
4. **Height fits the content; max = up to status bar + 8; content scrolls under a fixed header; action buttons (if any) fixed at the bottom.**

## 7. Component fix list (proposed, not applied)
| # | From | To | Impact |
|---|---|---|---|
| F1 | Variant frame 375 × 852, sheet 375 | 402 × 874, sheet FILL (402) | Instances already 402; H-06-DG-01 375 → 402 |
| F2 | Orphan props `Show Title`, `Headline text`, `Show helper text` | Remove; expose the nested Header props (Title, Configuration, drag handle) on the sheet | Overrides keep their text |
| F3 | Drop shadow | None (tonal) | 21 GUI screens look the same minus the shadow |
| F4 | Slot bottom padding 24 | 50 (iOS inset 34 + 16) | Sheets grow 26; 10-camera list scrolls |
| F5 | Header Large title left | Centered (title + supporting text) | M-03-BS-01 ×3 |
| F6 | Handle area 20 | Keep visual; spec: touch area 48, a11y label "Drag handle" + expand / collapse / dismiss actions | Doc only |
| F7 | No scrim | Scrim layer in the component, full screen, `Global/Shade/60` (same as dialogs) | Screens drop their own dim |
| F8 | No max height | Sheet max height 804 (874 − 62 − 8); slot scrolls; header fixed | M-01-BS-01 (10 cameras) 812 → 804 |
| F9 | Actions built ad hoc in the slot | Optional `Actions` area fixed at the bottom (Filled + Text button, padding 16 / bottom 50) — new building block, only if approved | MP-01, DS-01 |
| F10 | Names `Header`, `Property 1=Default`, layer `[CAMERA_NAME]…/ Stack`, no descriptions | `Bottom sheet header`, `Type=Modal`, `Supporting text`; descriptions on both sets | — |
| F11 | DS-01 title "Not Placed"; L-01 sketch radius 32 | "Not placed"; 28 | GUI copy · L-01 |

## 8. Landscape (research added 13:45)
### Where a sheet can appear in landscape
- Only the Media Player rotates (UX rule); every other screen is portrait only. So the only landscape sheet is **Information (M-03-BS-01)**, opened from the Info button of the landscape Player toolbar (Remote + Local, video + photo).
- UX already says (edge-case table "Rotate while Information is open"): *the sheet stays open; in landscape it keeps a limited width and its content scrolls*.
- GUI: 49 landscape frames, **none with a sheet** — the landscape Information state is not drawn yet.

### Platforms
- **Android (M3):** `ModalBottomSheet` / `BottomSheetDialog` are capped at **640dp** wide and sit bottom-center on wider windows (`sheetMaxWidth`, can be set smaller). In landscape phones the height is short, so the sheet usually opens fully expanded; it stays modal with scrim, Back and drag to dismiss. ([BottomSheetDefaults.SheetMaxWidth](https://kotlinlang.org/api/compose-multiplatform/material3/androidx.compose.material3/-bottom-sheet-defaults/-sheet-max-width.html) · [Flutter M3 constraints](https://api.flutter.dev/flutter/material/ModalBottomSheetRoute/constraints.html))
- **iOS:** in landscape (compact height) a presented sheet becomes **full screen by default**. To keep a bottom sheet the app must set `prefersEdgeAttachedInCompactHeight = true`; it then uses the whole width inside the safe area unless `widthFollowsPreferredContentSizeWhenEdgeAttached = true` + `preferredContentSize` gives a custom width. ([WWDC21 notes — Customize and resize sheets](https://mackuba.eu/notes/wwdc21/customize-and-resize-sheets-uikit) · [Apple forum — custom width in landscape](https://developer.apple.com/forums/thread/759431))
- Landscape safe area (L-01): iOS left / right 62 (Dynamic Island side), bottom 21, status bar hidden; Android gesture bottom 24, cutout side 40, 3-button bar on a side 48.

### Proposal for the App (to confirm)
| Item | Portrait (decided) | Landscape (proposed) |
|---|---|---|
| Width | Full width 402 | **402, centered** (same layout as portrait; free area 874 − 2 × 62 = 750) |
| Height | Fits content, max = status bar + 8 | Fits content, **max = screen − 24 top gap** (402 − 24 = 378); content scrolls, header fixed |
| Bottom padding | inset 34 + 16 = 50 | inset 21 + 16 = 37 (Android gesture 24 + 16) |
| Corners | Top 28 | Top 28 (bottom edge attached) |
| Scrim | Full screen | Full screen, over the video and the Player controls |
| Dismiss | Swipe down · tap scrim · Back / VoiceOver escape | Same |
| Rotation | — | Sheet stays open, keeps its scroll position, re-laid out (UX rule) |
| iOS build note | — | `prefersEdgeAttachedInCompactHeight = true`, `widthFollowsPreferredContentSizeWhenEdgeAttached = true`, width 402 (otherwise iOS shows it full screen) |
- Information content (308–348 high in portrait) fits in 378 without scrolling at 1x; at large text it scrolls.
- Open question: does playback keep running behind the sheet (same as portrait)?
- Documentation: add a "Landscape" row to C-03 with one new frame (Player landscape video + Information sheet) drawn from existing GUI frames — only after approval.

## 9. Decisions round 2 (user 13:55) and what was done
- Landscape width = the documented frame width **402**; the sheet always fills the width up to max 402 (centered when wider).
- **Video always pauses when a sheet opens** — checked the UX logic: consistent everywhere (Media management Rule, Playback controls Rule · 6 "Any dialog, popup or bottom sheet… pauses the video", Overlays and Play / Pause table, Info note, Auto Play / Pause table, GUI M-03-BS-01 spec). No conflict found.
- Landscape row in C-03: yes. Fix list: all approved **except F9** (no Actions building block).

### Applied on the component (page 16)
- `Bottom sheet` (`2185:3728`): variant `Type=Modal` (was `Property 1=Default`), outer 402 × 874, fill `scrim` 75 % (same as dialogs; instances already overrode it), layout centered / bottom; sheet FILL with **max width 402**, **max height 804**, **no shadow**; slot bottom padding **50**, vertical scroll; Header instance exposed (its props show on the sheet); props `Show Title`, `Headline text`, `Show helper text` removed; description written.
- `Bottom sheet header` (was `Header`, `4450:61675`): Large title + supporting text **centered**; layers `Title`, `Supporting text`; description written.
- Instances: H-06-DG-01 375 → 402 (0, 0); 5 instances that overrode the slot padding (GUI M-03-BS-01 ×3, UX ×2) → 50; UX M-01-BS-01 markers 1 / 2 moved up 26 to follow the content. All sheets now 26 taller; Switch camera (10) capped at 804 (top gap 8). L-01 sketch radius 32 → 28 (3). "Not Placed" no longer found (already "Not placed").
- Note: `scrim` = alias `Shade/75` (black 75 %) **and** the fills use 75 % opacity → effective ≈ 56 % black. Same on dialogs; left as is.
- Limitation: max height cannot be overridden on an instance, so the landscape max (screen − 24) is written in the spec only; the landscape example fits without it. A `Landscape` variant could hold it if wanted.

### Documentation
- GUI page › `00. Layouts and Components` › **`C-03 - Bottom sheet`** (`40003708:151169`): Section header + 3 rows, 13 markers, spec cards:
  - Anatomy & dismiss (Device information · Media information): layout, dismiss, focus, Player pause, content, platform differences, **[Screens]** with 11 links.
  - Height & scroll (Select your vehicle · Switch camera 10 cameras).
  - Landscape (new frame: Player landscape paused + Information sheet 402 centered, bottom padding 37), Wireflow → UX "Rotation — edge cases".
  - `00. Layouts and Components` moved to x −36535 (240 left of `01. Onboarding`).
- Page 16 › **`Bottom sheet — Documentation`** (`40003709:149547`, Toast template): 01 Variants · 02 Anatomy (Small / Large demo + parts & tokens) · 03 Height and orientation · 04 Opening and closing · 05 Copy.
