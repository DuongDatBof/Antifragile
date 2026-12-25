# GUI Annotation Writing Convention (2026-11-03)

Finalized by Dat, 2026-11-03. Applies to all `GUI / Spec line` entries on page `03. GUI`.
Supplement to `claude/gui-guideline.md` §4 "Annotation & links" — **not yet merged into that file**, pending approval.

## 1. Problem

Bare quoted strings leave the element type ambiguous:

> `"Update new firmware" with the firmware file not yet in the app → show this dialog.`

It is unclear whether `"Update new firmware"` refers to a button, a screen, or a dialog.

## 2. Convention

**Every quoted string must be paired with its element type.** Include an action verb when describing user interaction.

| Type | Format | Example |
|---|---|---|
| Button | `the "X" button` · `Tap the "X" button` | `Tap the "Transfer now" button` |
| Icon | `the "X" icon` | `Tap the "+" icon button` |
| Menu row | `the "X" row` | `the "Language" row → R-04` |
| Chevron | `the "›" chevron` | |
| Dialog | `the "X" dialog ({Screen ID})` | `the "Low battery" dialog (H-03-FW-03)` |
| Progress popup | `the "X" popup ({Screen ID})` | `the "Downloading latest firmware" popup (H-03-FW-04)` |
| Screen | `the X screen ({Screen ID})` | `the Device list screen (H-09-DL-06)` |
| OS dialog | `the OS X dialog ({Screen ID})` | `the OS Wi-Fi join dialog (H-03-FW-06)` |
| List group | `the "X" group` | `the "New devices" group` |
| Filter | `the "X" filter` | `the "All" filter has no media` |
| Status | `the status "X"` | `shows the status "Connection is required"` |
| Displayed text | `… shows "X"` · `the line reads "X"` | `its card shows "Connection is required"` |
| Copy | `Dialog copy:` · `Screen copy:` · `Banner text:` · `Warning message:` | `Dialog copy: "Storage full" · …` |

Refer to the current screen as **`this dialog`** / **`this popup`** without repeating its title — avoids duplicating the Screen block heading.

**Quotation marks: always use straight quotes `"`**, never curly quotes `“ ”`. Keep apostrophes `’` as is.

## 3. Before → After

| Before | After |
|---|---|
| `"Update new firmware" with the firmware file not yet in the app → show this dialog.` | `Tap the "Update new firmware" button on a device card, with no firmware file in the app yet → show this dialog.` |
| `"Download firmware" → no internet or mobile data → No internet connection (H-03-FW-09).` | `Tap the "Download firmware" button → no internet or mobile data → the "No internet connection" dialog (H-03-FW-09).` |
| `"+" → Scanning devices sheet (Register a device).` | `Tap the "+" icon button → the Scanning devices sheet (Register a device).` |
| `"Yes" → the download stops and the list closes.` | `Tap the "Yes" button → the download stops and the list closes.` |
| `Back / "Done" → More.` | `The Back arrow or the "Done" button → the More screen.` |
| `Completed: "View Downloaded Media" is fixed at the bottom.` | `Completed: the "View Downloaded Media" button is fixed at the bottom.` |
| `"Something went wrong" · "…" · "Got it".` | `Dialog copy: "Something went wrong" · "…" · "Got it".` |

## 4. Retained Rules

- One idea per line; keep sentences concise.
- Express cause → effect with `→`.
- State only display conditions and behavior, **never rationale**.
- **Do not duplicate UX logic or edge cases** — link to the `Wireflow` line instead.
- Do not restate token-bound values or component-native states.
- Always specify display formats (date, duration, version, file size).
- Move statements repeated across multiple screens in the same row up to the card-level line; do not repeat per Screen block.

## 5. Full-Page Scan Results (2026-11-03)

750 spec lines on page `03. GUI`. The scanner flagged 93 lines; after filtering false positives, **56 lines were fixed**:

| Section | Spec lines | Fixed |
|---|---|---|
| 02. Devices Tab | 353 | 18 |
| 03. Gallery Tab | 248 | 16 behavior + 16 labeled copy |
| 00. Layouts and Components | 109 | 2 |
| 04. More Tab | 28 | 3 |
| 01. Onboarding | 12 | 1 |

Additionally: 13 text nodes converted `“ ”` → `"` (34 marks).

The remaining 36 flagged lines were manually reviewed and **all are valid**: labeled copy lists (`Dialog copy:` / `Screen copy:`), format examples (`"…"`, `"100 MB"`, `"0/2" → "1/2"`), placeholder explanations (`"App_name"`), and option descriptions. The scanner only inspects 34 characters before and 20 characters after each quote, missing distant context.

## 6. Scanner Limitations

Reuse in future audits, keeping in mind: it over-flags lines with multiple quotes (the second quote onward often falls outside its context window) and cannot distinguish UI copy from element labels. Always manually review its output list.
