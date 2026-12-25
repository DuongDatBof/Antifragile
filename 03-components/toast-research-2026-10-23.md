# Toast Message — Screen Audit, Display Rules Research (Android / iOS, Accessibility), and GUI Documentation (2026-10-23)

> Antifragile DS Figma library · component `Toast  message` (`2725:25928`, page `17. Toast message`) · read-only, not yet modified.
> GUI documentation: `00. Layouts and Components` › `C-02 - Toast message` (`40003660:180258`) + page 17 `Toast message — Documentation` (`40003661:27`). **Status: In review — finalized and completed (2026-10-23 ~11:00), see §6–§8.** §1–§5 preserve the Gate 1 baseline for reference; differences from the final decisions are noted in §6.

## 1. Current Component
| Item | Value |
|---|---|
| Variant | `Style` = info · Alert · Success (inconsistent capitalization) · prop `Message` (text) · `Show icon` (boolean) |
| Shape | Pill, radius 9999, padding 8 / 12, gap 4, hugs text (123 × 36 default) |
| Color | Background `surface-container` · text `on-surface`, text style `body/compact` |
| Effects | Effect style `elevation/lv3` (2 drop shadows) |
| Findings | (D1) All 3 Styles look **identical**, with no icon in any variant despite the `Show icon` prop · (D2) 2026-10-14 decision "Toast background: surface-container-high" + "dark elevation = tonal, no shadow" ↔ component currently uses `surface-container` + shadow lv3 · (D3) No max width or line limit → long text (EN / KO) will overflow or produce an overly wide pill · (D4) Component name contains a double space `Toast  message` |

## 2. Screens Using Toast (UX + GUI)
| # | Context | Screen | Copy | In GUI |
|---|---|---|---|---|
| 1 | Tap Unmute when phone volume = 0 | M-03-RM-02 / LC-02 (Video player) | "Increase the volume on your phone to hear sound." | Drawn (`40003437:44745`), 16 above bottom bar, centered |
| 2 | Delete media (Selection mode, Player) | M-04 Delete (SD Card + Download Gallery), M-03 Media management (Player → next media / empty Gallery) | "Media deleted" | Not drawn |
| 3 | Change language | R-04 Language | "Language changed to {language}." | Not drawn (spec only) |
| 4 | Place / move camera | H-01-MP-01, H-02-CN-03 (Save) → Devices tab | "{Camera name} placed on {Zone}." · "{Camera name} moved to {Zone}." | Not drawn |
| 5 | TAIL added | H-02-CN-09 → Devices tab | "TAIL Radar added on the seat post." | Not drawn |
| 6 | Format SD / Factory reset | H-07 Camera settings | "SD card formatted" · "Reset complete" | Not drawn |
Do not use toast (explicitly noted by UX): BLE disconnection, export complete, closing Export list, camera Offline.
**Copy deviating from convention:** "Media deleted", "SD card formatted", and "Reset complete" are missing trailing periods (convention: every message ends with "."). The UX note on H-01 example "Cam1 moved to Seat post" deviates from the template ("Cam 1 moved to seat post.").

## 3. Research — Standard Rules
### Android
- System `Toast`: since Android 12, limited to **2 lines** max and includes the app icon; cannot be visually customized → unsuitable for the App's custom component ([Android 12 behavior changes](https://developer.android.com/about/versions/12/behavior-changes-12)).
- Material Snackbar: **one at a time**; anchored above bottom navigation / FAB (`setAnchorView`); swipe to dismiss; max 1 action ([MDC Snackbar](https://gitea.com/784622644/material-components-android/src/branch/master/docs/components/Snackbar.md)).
- Compose M3: `SnackbarDuration.Short` = **4,000 ms**, `Long` = **10,000 ms**; duration passes through `accessibilityManager.calculateRecommendedTimeoutMillis(...)` → automatically extends based on the **"Time to take action (Accessibility timeout)"** setting; container uses `liveRegion = Polite` → TalkBack announces automatically without stealing focus ([SnackbarHost.kt](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SnackbarHost.kt), [React Native AccessibilityInfo](https://reactnative.dev/docs/0.81/accessibilityinfo)).
- `SnackbarHostState` queuing: subsequent messages wait until the current one finishes ([SnackbarHostState](https://composables.com/docs/androidx.compose.material3/material3/classes/SnackbarHostState)).
### iOS
- No native toast in HIG / UIKit / SwiftUI → build a custom root-level overlay. Announce to VoiceOver via `UIAccessibility.post(notification: .announcement, …)` (iOS 16+) or `AccessibilityNotification.Announcement` (iOS 17+); do not move focus; keep to one short sentence ([Deque — Dynamic notifications](https://www.deque.com/blog/dynamic-notifications/)).
- iOS has no "accessibility timeout" setting → duration must be extended programmatically when VoiceOver is enabled.
### Accessibility (WCAG / Best Practices)
- Auto-dismissing toasts carry risk under **2.2.1 Timing Adjustable**; must be a **status message** (4.1.3) announced without taking focus; must contain no interactive controls; must not be the sole channel for critical information; must not be used for actionable errors (use a dialog) ([Adrian Roselli](https://adrianroselli.com/2020/01/defining-toast-messages.html), [ICDS Toast](https://design.sis.gov.uk/components/feedback-progress/toast)).
- Text must scale with the system font size without truncation (1.4.4 / 1.4.10) → line limits must be paired with concise copy.

### Takeaways for the App
1. One custom toast component shared across both platforms (Android does not use system `Toast`).
2. Confirmation or non-actionable hints only; no actions, no errors.
3. One toast at a time; 4 s duration, extended per accessibility timeout (Android) or when VoiceOver is enabled (iOS); screen reader announces automatically without moving focus.
4. Fixed bottom placement above bottom bars; lives at the root layer so it persists across screen transitions and rotation.

## 4. Proposed Content for GUI Documentation `C-02 - Toast message` (English on Canvas)
**Row 1 — Component** (1-line + 2-line specimens)
- [Layout] Pill, padding 8 / 12; width hugs the text, max = screen width − 32; up to 2 lines, then "…". (Q4)
- [UI behavior] Shows for 4 s, then hides. Stays longer when the phone's accessibility timeout is longer (Android) or VoiceOver is on (iOS). (Q3) · One toast at a time: a new one replaces the one on screen. (Q3) · Not tappable; does not block touches outside its own area. · Show / hide: platform default.
- [Content] One short sentence that ends with "."; no buttons; never used for errors that need an action (use a dialog).
- [Platform differences] Android: the phone's "Time to take action" setting extends the time · iOS: VoiceOver reads the text when it appears; time extended while VoiceOver is on. Both: screen reader reads the text without moving focus.

**Row 2 — Placement: above a bottom bar** (representative: Gallery after deletion with tab bar · Player with toolbar)
- 16 above the top edge of the bottom bar (tab bar / Player toolbar), centered.

**Row 3 — Placement: no bottom bar** (representative: Camera settings after Format)
- 16 above the bottom safe area (home indicator), centered.

**Row 4 — Placement: landscape** (representative: landscape Player) — only if user wants it (Q4)
- Same rule against the bottom controls; laid out again on rotation and stays on screen.

Common across all placements: toast lives above screen content and bottom bars, under dialogs, sheets and system UI; survives screen changes (e.g. Format → back to Settings, Place camera → Devices tab) and rotation; does not pause video.

**[Screens]** M-03-RM-02 · LC-02 (volume) · M-04 Delete (SD Card / Download) · M-03 Media management (delete) · R-04 (language) · H-01-MP-01 · H-02-CN-03 · CN-09 (placed / moved / TAIL added) · H-07 Camera settings (format, reset).

## 5. Open Questions
1. Style info / Alert / Success: keep (and add icons) or consolidate into a single neutral style without an icon?
2. Update the component per the 2026-10-14 decision: `surface-container-high` background, remove shadow (tonal only)?
3. 4 s duration + accessibility rules; new toast replaces the current one?
4. Max 2 lines then "…"; is a landscape row needed?
5. Add trailing periods to "Media deleted.", "SD card formatted.", "Reset complete." (GUI + UX)?

## 6. User Decisions (10:18 → 10:40)
1. **Consolidate into a single style, no icon** (remove info / Alert / Success and the `Show icon` prop).
2. **Always at the bottom**, no top toast. Approved: `surface-container-high` background, **no shadow** (tonal).
3. 4 s + accessibility extension (Android "Time to take action"; iOS 10 s when VoiceOver is on); **new toast replaces the current one**.
4. Fix + sync copy (add trailing periods); add **one landscape screen** for documentation.
5. Long toast (10:40, "finalized proposed items") — **replaces** the "2 lines then …" proposal in §4:
   - Hugs text width, max = screen − 32 (portrait 402 → 370), landscape max 560.
   - Long text / large font → **wraps across lines, no "…"**; toast grows upward while keeping its bottom edge fixed. Corner radius 18 (not a pill when multi-line). Text centered.
   - Verified: longest copy ("Increase the volume on your phone to hear sound.") = 1 line at 1×, 2 lines at 1.5×, 3 lines at 2×; stays above the bottom bar without overlapping critical content.
   - Copy: one sentence with a trailing period, ~60 EN characters; camera / zone names written in full (never truncated).

## 7. Completed in Figma
- **Component** `Toast message` (`2725:25928`, variant `Style=Default` `2725:25966`): renamed (removed double space), removed `Show icon` prop + 2 redundant variants; fill bound to `surface-container-high`; removed effect; radius 18; centered text; description updated with all rules.
- **Copy sync:** UX 32 text nodes ("Media deleted." · "SD card formatted." · "Reset complete." · "Cam 1 moved to seat post." …), GUI 3 spec lines. Fixed screen label `40003494:25313` (where regex accidentally added a period).
- **C-02 section** (page `03. GUI`): Section header + change log; 4 rows, 9 markers, annotation layer below frame:
  | Row | Representative Layout | Screens (link) |
  |---|---|---|
  | Toast message — component | 1-line + 1.5× wrapped specimens | — |
  | Placement: above a bottom bar | Video player + **Photo player (no seek bar, 11:25)** + Gallery, 16 above toolbar / tab bar | M-03-RM-02 · LC-02 · RM-03 · LC-03 · M-04-DG-01 · 1 item · H-01-MP-01 · CN-03 · CN-09 |
  | Placement: no bottom bar | Camera settings, "SD card formatted." 16 above safe area | CS-17 · CS-18 · R-04 |
  | Placement: landscape | Landscape LC-02, component instance, 2× text, max width 560 (override), 2 lines | RM-02 · LC-02 |
- **Page 17:** new frame `Toast message — Documentation` (`40003661:27`, same template as Chips — Documentation): 01 Variants (single style) · 02 Anatomy (demo + Parts & tokens table) · 03 Placement · 04 Behavior · 05 Content. Old frame `3557:94106` renamed to "Toast message", updated title / description of guide-lib-header.

- **10:51 (user: "use component")** — moved max width from text (346) to the toast frame (`maxWidth` 370, text Fill + auto height) so instances can override max width; landscape example replaced detached frame with instance `40003662:142706` (max 560, font 28 / 40). The other 6 instances retain their original dimensions.
- **11:25** — added Photo player case: toolbar has no seek bar → toast sits 16 above toolbar, ~52 lower than the video version; frame `40003676:36880`, marker 2 (Gallery becomes 3), spec line + links RM-03 `40003284:58503`, LC-03 `40003284:57833`; page 17 Placement table lists video / photo. Removed change log from C-02 header (convention: GUI on Figma does not include change logs).

## 8. Open Items
- 10 toast instances in UX still point to the deleted `Style=Success` variant (main `2725:25929`) → retaining the old appearance. Proposed swapping to the new component — awaiting approval.
- GUI Player `M-03-RM-02 (muted · system volume 0)`: toast `40003437:44745` has fixed width 344 (not hugging) — user-owned GUI, left unmodified.
- Copy "Language changed to {language}." and "{Camera name} placed on {Zone}." depend on name length → already covered by the line-wrapping rule, no truncation needed.
