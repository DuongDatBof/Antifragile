# Wireflow Guideline — Presentation Standard

> **Reference source:** Antifragile DS Figma library › `02. UX` › section **H-04 - SD Card Management**
> **Scope:** Defines **presentation standards** only for Figma wireflows (structure, components, styling, layout, and annotation writing). Does not define business logic.
> **Canvas language:** English
> **Version:** Draft v1.7 · 2026-09-17 — added Reference block

---

## 1. Wireflow Section Structure

```
SECTION  "{Area}-{nn} - {Feature name}"
│
├── Note / Rule block
│     ├── Screen inventory table
│     └── Rule sticky
│
├── Scenario 1   ── Scenario header "1. {State name}"
│     ├── Trigger sticky (if any)
│     ├── Screen → arrow + label → [System process] → Screen → …
│     ├── Annotation card below each screen
│     └── Edge case card (end of scenario)
│
├── Scenario 2 …
└── …   (2-column grid: 1 | 3 / 2 | 4)
```

---

## 2. Naming

| Object | Format | Example |
|---|---|---|
| Section | `{Area}-{nn} - {Feature}` | `H-04 - SD Card Management` |
| Screen ID | `{Area}-{nn}-{Sub}-{nn}` | `H-04-SD-02` |
| Screen frame | `{Screen ID}: {Screen name}` | `H-04-SD-02: No SD card` |
| Scenario header | `{n}. {State name}` | `2. No SD Card` |
| Scenario container | `Scenario {n} — {State name}` | `Scenario 2 — No SD Card` |
| Annotation card | `Annotation / {Screen ID}` | `Annotation / H-04-SD-02` |
| Edge case card | `Edge cases / Scenario {n}` | `Edge cases / Scenario 2` |
| Sticky | `Sticky / Trigger`, `Sticky / Rule` | — |
| System process | `Process / {Process name}` | `Process / Join Camera's Wi-Fi network` |

- Never name a frame `.` or leave default names (`Frame 12`, `Group 3`).
- Screen IDs follow the **Master Screen list** (`{Prefix}-{nn}`: O / H / L / M / R), with a `-{Sub}-{nn}` suffix for each state. If a screen is not yet in the Master list, ask the BA / owner before assigning an ID.
- If the same screen appears in multiple scenarios, keep the same ID.
- Never use hidden groups; delete unused layers left over from templates.

---

## 3. Components

### 3.1. Screen Frame

| Property | Standard |
|---|---|
| Dimensions | 375 × 812 |
| Fidelity | Low-fi grayscale, placeholders `#D9D9D9` / `#F2F2F2` |
| Accent colors | Blue markers and red status icons only |
| Source | Use components; never draw by hand |

### 3.2. Popup / Dialog Screen

| Property | Standard |
|---|---|
| Frame | 375 × 812, fill `#000000` 60% (scrim) |
| Modal | Centered, width 311: Icon → Title → Body → full-width CTA |
| Name | Matches the dialog's ID |

### 3.3. Marker

| Property | Standard |
|---|---|
| Shape | Circle 37 × 37 |
| Color | Fill `#2F80ED`, stroke `#323F4B` 0.5 px |
| Number | White, 15 px, Bold |
| Position | Bottom-right corner of the element, without covering the primary label |
| Numbering | Starts at 1 on each screen, sequential, in reading order (top → bottom, left → right) |

### 3.4. Arrow & Label

| Property | Standard |
|---|---|
| Stroke | `#000000`, 3 px |
| Arrowhead | `ARROW_LINES`, at the destination end only |
| Shape | Orthogonal (horizontal / vertical) |
| Forward arrow | Left → right |
| Return arrow | Right → left, placed lower than forward arrows |
| Long return arrow | Routes above the screens, ≥ 60 px above the top of frames |
| Endpoints | Touch frame edges; never float |

| Label | Style | Wording |
|---|---|---|
| User action | Roboto Medium 16, placed above the line | Starts with a verb: `Tap {Element}`, `View {Target}` |
| System event | Roboto Bold 16, max 2 lines | Describes timing / condition, source in parentheses: `Check {event}` / `(Returned by device)` |

Each arrow has only one label. If there are two triggers, draw two parallel arrows.

### 3.5. Sticky

| Type | Fill | Border | Width | Position |
|---|---|---|---|---|
| Trigger sticky | `#FFE970` | Top 5 px `#000` | ~304 | Left of the first screen, connected by an arrow |
| Rule sticky | `#FFE59E` | — | ~507 | Inside the Note / Rule block |

Font: Roboto Regular 16. Write triggers as a chain: `{Step} → {Step} → {Result}`.

### 3.6. System Process Block

Used for background system steps with no dedicated screen (e.g., joining camera Wi-Fi). Do not draw a loading screen or dialog for these steps.

| Property | Standard |
|---|---|
| Dimensions | Width 300, height hug contents, centered on the arrow axis |
| Fill / border | `#F4F3FF`, border `#7A5AF8` 2 px dashed (8 / 6), radius 4 |
| Title | Inter Semi Bold 20, `#3E1C96`, centered, e.g., `Join Camera's Wi-Fi network` |
| Subtitle | Inter Regular 14, `#5B45C5`: `System process · loading shown on the calling screen` |
| Incoming arrow | User action label (Medium) |
| Outgoing arrow | System event label (Bold), e.g., `Wi-Fi joined` |
| Notes | No annotation card needed; failure outcomes go in the edge case card |

### 3.6b. Reference Block

Used when a branch leads to another flow that is not yet drawn or is already drawn in another section (e.g., an H-04 popup, disconnect flow…). Do not redraw screens from that flow.

| Property | Standard |
|---|---|
| Dimensions | Width 340, height hug contents |
| Fill / border | `#FFFFFF`, border `#667085` 2 px dashed (8 / 6), radius 4 |
| Title | Inter Semi Bold 20, `#344054`, target screen / popup name |
| Subtitle | Inter Regular 14, `#667085`: brief outcome + `→ see {Section}` or `(added later)` |
| Layer name | `Reference / {Target name}` |

### 3.7. Scenario Header

| Property | Standard |
|---|---|
| Text | Inter Bold 96 |
| Bar | Black rectangle height 48, 72 px from text, spans full row width |
| Sequence number | Matches order in the inventory table |

### 3.8. Screen Inventory Table

| ID | Screen name | UI Type | Description | Location |
|---|---|---|---|---|
| `{Screen ID}` | `{Name}` | Full / Dialog / Bottom Sheet / WebView | `{One-line description}` | `Sub-screen of {Area}` / `Ref. {Area}` |

- Header row has a yellow fill; the top row shows the feature name and state count.
- Every ID appearing on the canvas must be listed in the table, including screens referenced from other features.
- UI Type follows the Master Screen list: `Full` / `Dialog` / `Bottom Sheet` / `WebView`.
- System processes have no ID and are excluded from the table.

---

## 4. Annotation Card

### 4.1. General Styling

| Property | Standard |
|---|---|
| Fill | `#E6F1FF` |
| Border | Top 9 px `#000`, all other sides 0 |
| Radius | 0 |
| Padding | 16 (top 24) |
| Width | 569; condition-heavy cards may expand up to 808 |
| Position | 48 px below the screen, left-aligned with the screen |
| Quantity | 1 card per screen |

| Text | Style |
|---|---|
| `Screen name:` | Inter Bold 20 |
| `{Screen ID}: {Screen name}` | Inter Bold 24 |
| `Note:` | Inter Bold 20 |
| `[Show on …]` group | Inter Bold 16 |
| Body | Inter Regular 16, line-height 150% |

### 4.2. Keeping Annotations Concise

- Place markers only on elements **along the flow being drawn** (elements the user taps to proceed, or elements central to the scenario).
- Do not annotate elements that lead to other flows (other tabs, Select mode, detail views…) — those flows have their own wireflows.
- Repeated screen in a later scenario: do not re-place markers; write `Same as Scenario {n} — {differences}` on the card.
- Max ~3 markers per screen; if more are needed, consider splitting the scenario.
- **Never write `Need confirm` in notes.** Ask open questions directly to the owner while drawing; notes record confirmed decisions only.

### 4.3. Type A — Element Note

Used for screens with markers. Each line is a horizontal auto-layout `[marker] [text]`, gap 12, marker on the left.

```
Screen name: {Screen ID}: {Screen name}
Note:
(1) {Element} — {enabled | disabled | hidden}, {result when tapped}
(2) {Element} — tap → show popup "{Popup title}"
(3) {Status element} — shows the "{State}" icon
```

### 4.4. Type B — Condition Note

Used for popups or screens displayed under multiple conditions. Group by display location; use numbered lists within each group.

```
Screen name: {Screen ID}: {Screen name}
Note:
[Show on {Screen name}]
• "{Popup title}" appears when:
  1. {Trigger}
  2. {Trigger}

[Show on {Screen name}]
  1. {State} → user taps {Action} → {Result}
  2. {State} → user is {doing X} → {change} mid-{action}
     → app {handling} → {Result}
```

### 4.5. Type C — Case Note (H-03 Update Firmware Pattern)

Used for state / popup / case screens (empty, error, filter…). Card width matches the screen; content is organized under bracketed headings.

| Property | Standard |
|---|---|
| Outer container | Frame `Note`, width 375, top border 5 px `#000` |
| Inner card | Frame `Note card`, fill `#E5EDFC`, padding 20, gap 12 |
| Title | `Screen name: {ID}: {Screen name}` — Inter Bold 13, `#0D0D0D` |
| `Note:` and `[…]` headings | Inter Bold 12, `#0D0D0D` |
| Body | Inter Regular 12, `#333333`, line-height 140%, numbered list `1. 2. 3.` |
| Position | 48 px below the screen, left-aligned with the screen |

Suggested heading order:

```
Screen name: {ID}: {Screen name}
Note:
[Shown when]                     ← conditions that display the screen / popup
1. …
[Content]                        ← title and UI copy
1. Title: "…"
[{n} · "{Button}" button behavior] ← behavior of the element with marker {n}
1. Tap → …
[{Case name} - {Screen ID}]      ← related case / edge case, reference ID if any
1. …
```

Writing style:

- Each line is a complete sentence understandable without reading the spec (for PMs, QA, or new devs).
- Clearly state **who does what → how the system responds → what the user sees next**.
- For headings about marked elements, lead with the marker number: `[1 · "OK" button behavior]`.
- Quote exact UI copy in double quotes.
- When the next screen is in the same scenario, write `(next screen)`; when in another scenario, write `See Scenario {n}`.

Shared writing rules (all card types):

- Connect cause–effect chains with `→`.
- One point per line; do not write paragraphs.
- Enclose screen names, popup names, and UI copy in double quotes.

---

## 5. Edge Case Card

### 5.1. Format

Each edge case is a row containing all 4 fields:

| Field | Required content |
|---|---|
| **State** | Screen ID + what the user is doing when the issue occurs |
| **Cause** | Root cause; combine multiple causes with the same outcome onto one row, separated by ` / ` |
| **UI feedback** | Component type (toast / dialog / inline state / overlay / banner) + message + buttons + disabled controls |
| **Expected result** | Final screen the user lands on · whether data is kept or discarded · recovery path |

Two additional columns:

- **Source:** `[Spec]` / `[Proposed]` / `[TBD – {owner}]`
- **Priority:** `P1` / `P2` / `P3`

### 5.2. Styling

| Property | Standard |
|---|---|
| Position | Dedicated row at the end of each scenario, below the annotation cards |
| Title | `Edge cases — {Scenario name}`, Inter Bold 24 |
| Fill / border | Fill `#FEF3F2`, top border 9 px `#D92D20` |
| Width | ≥ 1400 |
| Format | Figma Table (or table-like auto-layout) |
| Columns | `ID` · `State` · `Cause` · `UI feedback` · `Expected result` · `Source` · `Priority` |
| ID | `EC-{Screen ID}-{nn}` |
| Font | Header Inter Bold 16 · Body Inter Regular 16, line-height 150% |
| Links | Draw any new popups or screens triggered by an edge case in the scenario and reference their ID in the UI feedback column |

### 5.3. Row Template

```
{EC-ID} | {P1|P2|P3} | {[Spec]|[Proposed]|[TBD – owner]}
State:           {Screen ID} — {what the user is doing}
Cause:           {cause 1} / {cause 2}
UI feedback:     {Component} "{Message}" — [{Action 1}] [{Action 2}]; {disabled controls}
Expected result: {Final screen} · {data kept / discarded} · {recovery}
```

---

## 6. Layout

| Item | Standard |
|---|---|
| Section padding | 600 |
| Note / Rule block | Top-left |
| Scenario grid | 2 columns (odd left, even right), ~500 apart |
| Vertical spacing between scenario rows | ≥ 800, measured from the bottom of the lowest card |
| Header → screen row | ~400 |
| Spacing between 2 screens | 260–380 (room for labels) |
| Screen → annotation card | 48 |
| Annotation card → edge case card | 120 |
| Sub-branches | Placed below the origin screen, elbow arrow routing from the left |

Reading order: **Trigger → Origin screen → Event → Destination screen → Next action**, left to right.

### Merging Cases into the Main Wireflow

- Each wireflow represents **one main flow** (top row). Variant cases of that flow (empty, full error, zero filter results…) are drawn as **sub-branches**, not split into separate scenarios.
- Branch out directly from the point of origin (trigger sticky, system process, or origin screen):
  - Branch occurs on another screen in the same row → route arrow **above** the screens and drop down to the destination screen.
  - Branch requires its own row → place on a **lower row**, 240 below the bottom of the upper row's notes; route arrow down from the origin point and turn right into the destination screen.
- Notes on branch screens only state differences from the main flow (`Same … as above`) and reference position (`right`, `above`, `next screen`).
- Only split into a new scenario when the flow has a **different starting point or goal** (e.g., filtering media vs. download failure).

---

## 7. Presentation Workflow

1. Create the section and Note / Rule block (inventory table + rule sticky).
2. Create scenario headers in the 2-column grid.
3. Place screens left → right; name frames `ID: Name`.
4. Place markers on elements requiring annotation.
5. Connect arrows and add labels; use a System process block for background system steps without screens.
6. Add a trigger sticky if needed.
7. Write annotation cards below each screen: Type A / B for main screens, Type C (Case note) for state / popup / case screens.
8. Add an edge case card at the end of each scenario.
9. Review against the checklist.

---

## 8. Checklist

**Structure & naming**

- [ ] Section, frames, cards, and stickies follow the naming format; no `.` or default names
- [ ] No hidden groups or leftover layers
- [ ] Scenario header numbering matches the inventory table
- [ ] Every Screen ID on the canvas appears in the table

**Screens & markers**

- [ ] Markers are numbered sequentially per screen and match card numbers
- [ ] Markers do not cover primary labels
- [ ] Only main-flow elements are annotated; repeated screens are not re-marked

**Arrows**

- [ ] 3 px stroke, arrowhead at destination end only, touching frame edges
- [ ] Exactly 1 label per arrow with correct styling (action Medium / event Bold)

**Cards**

- [ ] Exactly 1 annotation card per screen with matching ID
- [ ] Font and sizes match spec (Inter; body 16)
- [ ] Variant cases are drawn as sub-branches in the main wireflow rather than split into minor scenarios
- [ ] Every scenario has an edge case card (or case section in Case note); every case has all 4 fields
- [ ] No cards copied from another scenario with un-updated IDs or content

---

## 9. Next Steps

- Package into a **component kit** in `05. ⚡ Components`: Annotation card A/B, Edge case card, Marker, Scenario header, Trigger sticky, Rule sticky, System process block, Arrow label.
- Create a template section `XX-00 - Wireflow Template` to duplicate when starting new features.
