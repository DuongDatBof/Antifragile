---
name: flowchart-notation-guideline
description: "Create, update, or synchronize user flowcharts in Figma (Start/End · Screen · User action · System process · Decision · Error · Note · Connector) using a unified notation standard, including analysis, overview review for approval, and alignment of screen names and logic with wireflows and documentation."
---

# Flowchart Notation Guideline

Use this guideline when creating or updating **user flowcharts** in Figma: logic-level block diagrams (Start/End, Screen, User action, System process, Decision, Error, Note, Connector) for a feature or module in any project.

- Canvas language: **English** (unless the user requests otherwise). Communicate with the user in their preferred language.
- This guideline governs **workflow and presentation only**. Business logic and content must come from project documentation, existing wireflows, or user confirmation.
- If the target Figma file already has its own conventions (colors, fonts, block dimensions, ID format), **follow the file's conventions**. The values below are defaults derived from the Antifragile DS Figma library (`Gallery · Main User Flow`).
- When creating a new block, **clone an existing block of the same type in the file** rather than drawing from scratch to ensure exact matching of fill, stroke, radius, and font.

## 0. How This Differs from `figma-wireflow`

| | `figma-wireflow` | This Guideline |
|---|---|---|
| Subject | Low-fi 375×812 wireframes + markers + note cards + edge case cards | Abstract block diagrams, no UI drawing |
| Detail level | Behavior of individual elements on each screen | Flow logic, branch points, conditions, loops |
| Purpose | Specs for dev / QA screen implementation | Flow overview for PM / BA / logic review |
| Annotations | Dedicated note card below each screen | Subtitle line inside blocks + Note blocks |

Both standards **run in parallel without replacing each other**, and **must match on screen names, flows, and conditions** (Section 3).

---

## 1. Mandatory Principles

1. **Screen block names must match documentation or wireflows.**
   - Pull screen names and IDs from the **master screen list / business requirements**, or from **existing wireflows** — never invent descriptive names.
   - Flowcharts and wireflows can be created in **either order**:
     - **Wireflow first** → build the flowchart from the wireflow: screen names, step order, branching conditions, and action labels all follow the wireflow.
     - **Flowchart first** → when the wireflow is created or updated later, **update the flowchart** to reflect the latest wireflow changes: screen names, IDs, blocks (added / removed / type changed), actions, logic, conditions, and branch labels.
   - The user will request a wireflow comparison when needed. When asked, run the sync process in Section 3 — **do not edit the canvas before presenting the discrepancy table and receiving approval**.
   - If the flowchart uses a short local ID sequence (e.g., `S1`, `S3`), **include a mapping table** `S{n}` ↔ master ID in the report, and always use the master screen name after the ID.

2. **Choose the right ID level: prefer main screens, not states.**
   - If a screen has multiple states (Media available · Empty · Loading · Failed to load…), the Screen block must carry the **main screen ID and name** — `M-02 · Downloaded Media`, not `M-02-DL-01 · Downloaded Media — Media available`. A flowchart answers **which screen the user navigates to**; which state that screen displays belongs in the wireflow.
   - Do not use the "happy case" state to represent the whole screen. Use a full state ID **only in 2 cases**:
     - The branch being drawn forces the screen into **exactly one state** (e.g., the "no cameras connected" branch → SD Card Media is always in the `No camera connected` state; the "no SD card" branch → always in the card-read error state).
     - That state is a **precondition** for the next step in the flow.
   - The `— {State}` suffix is reserved for states. To distinguish two blocks with the same ID by **entry point**, put it in the layer name (`screen: M-03 · Open Media (from SD Card tab)`) and in the subtitle line — do not stuff it into the Title.
   - If unsure whether a screen is forced into a specific state → ask, do not guess.

3. **Always ask when uncertain.** For any ambiguity regarding the flow, screens, branching conditions, step order, or whether a step is a separate screen → **ask the user directly** (use an interactive Q&A tool if available, max ~4 questions per turn, with recommended options). The goal is a tight, unambiguous flow: no dead ends, no dangling branches, no decisions missing branches, and no loops without an exit. **Never guess, and never write `TBD` / `Need confirm` on the canvas.**

4. **Always present the flow overview and wait for confirmation before updating Figma.** Every new diagram or edit must pass **Gate 1** (Section 2): list all blocks in order, branches, labels, notes, connectors, and changes relative to the current canvas. Only modify Figma after the user approves.

5. **Follow standard drawing rules; never add or modify features or block behavior on your own.**
   - Do not invent new block types outside the set in Section 5; do not change standard colors, shapes, corner radii, fonts, or block sizes.
   - Do not add steps, screens, states, background processes, errors, loading indicators, or conditions that are not stated in the documentation, wireflow, or user confirmation.
   - Do not rewrite text inside blocks (screen names, descriptions, decision questions) to "sound better."
   - If you have improvement suggestions → list them separately in Gate 1 under "Proposals", clearly distinguishing what comes from documentation versus what is proposed, and wait for approval.

6. **Stay strictly within the assigned scope** (the page / panel / flow specified by the user). Ask before modifying anything outside that scope.

7. **The user may edit the file between turns.** Before each edit, re-read the current canvas (names, positions, content); never rely on coordinates or text from a previous turn. Treat any changes as intentional: do not recreate removed items, and preserve the user's edited wording.

8. **Always verify with screenshots** after each major step and immediately fix visual issues: overlapping blocks, text overflow, dangling or crossing arrows, labels covering lines, or decisions missing branches.

9. **The Legend is a contract.** Every symbol used on the canvas must appear in the Legend, and every item in the Legend must be used. Adding a new symbol → update the Legend in the same turn and call it out in Gate 1.

10. **Overview flows show the main flow only — limit edge cases.** The "Main flow" panel keeps the happy path plus branches caused by **system conditions** or **user choices**. Edge cases (partial failures, mid-flow disconnects, out-of-storage errors, timeouts, device dropping from the list…) **do not belong in the overview panel** — place them in a dedicated panel, in the wireflow, or in an edge case table. Ask before adding an error block to the overview panel, and only add it if the error **redirects the flow** (sends the user to a different screen); errors that only change content on the same screen are not drawn. The same applies to subtitles: do not list dialog or secondary state IDs in overview flow blocks.

---

## 2. Workflow

### Phase 0 — Gather Context
- Read relevant business documentation (BRD / PRD / flow doc) and the **master screen list** to obtain IDs, screen names, and UI types.
- Read the **existing wireflow** for the feature (if available) to get screen names, step order, and conditions — the wireflow is the primary source if it was created first.
- Inspect the target flowchart page: Header, Legend, existing panels, available space, and canvas dimensions.
- Record **rules / constraints** (`R1`, `R2`…) stated in the docs: technical limits, hardware constraints, and preconditions.

### Phase 1 — Analyze & Clarify
- List any errors or contradictions found (table: Issue · Location · Proposal), including: mismatches between flowchart, wireflow, master screen list, and docs; decisions missing branches; branches with no end; and unreachable screens.
- Ask about open decisions (Principle 3), including recommended options.

### Gate 1 — Present Flow Overview and WAIT FOR APPROVAL
Send the overview using the template below. **Do not touch Figma** until the user approves.

```
1. Scope: {page / panel}, flow number and name ("2.1 — Main flow")
2. Applicable rules / constraints: R1 — … · R2 — …
3. Content source: {documentation / wireflow section / user confirmation}
4. Screen table
   | Flowchart ID | Master ID | Screen name (master) | ID level (main screen / state + reason forced) | In wireflow? | Block type |
5. Flow overview (in reading order)
   Start → {action} → {system} → {decision}
     ├─ {branch label} → {block} → …
     └─ {branch label} → {block} → …
   → End
6. Decisions: verbatim question + all branches (with labels)
7. Note blocks: content + attached block
8. Connectors: letter · origin · destination · explanatory label
9. Changes vs. current canvas
   | Action (Add / Edit / Delete / Move) | Block | Old → New | Reason (source) |
10. Open questions
11. Proposals (listed separately, pending approval — Principle 5)
```

### Phase 2 — Draw
Order: Header (if new page) → Legend → Flow panel + panel header + description → canvas → blocks along main vertical axis → branch blocks → Note blocks → arrows → branch labels → connectors → fit canvas / panel. Take screenshots to verify after each group of steps.

### Gate 2 — Cross-Check Against Wireflow / Docs and REPORT
After drawing, run the comparison table in Section 3. If discrepancies are found, report the discrepancy table and wait for approval before making further edits. If everything matches, explicitly state: "Flowchart matches wireflow / master screen list."

### Phase 3 — Verify & Report
- Take a full-page screenshot and run the checklist (Section 11).
- Provide a brief report: what was drawn/updated, any deviations from Gate 1, remaining open questions, and items to flag for the BA to update in documentation.
- If the project maintains a guideline or decision log doc, record any newly established conventions.

---

## 3. Syncing Flowchart ↔ Wireflow

Run when: the user requests a comparison, the wireflow was recently created/updated, or before reporting completion (Gate 2).

1. Read the corresponding wireflow section: screen names + IDs, step order, arrow labels, conditions in notes, preconditions, and popups.
2. Read the current flowchart: block names, content, branch labels, and order.
3. Build a discrepancy table:

```
| # | Item (Screen name / ID / Block / Action / Logic / Label) | On flowchart | On wireflow / docs | Which is newer | Proposed fix |
```

4. **Send the table and wait for approval.** The user responds per row: update flowchart / update wireflow / keep as-is / defer.
5. Apply only the approved rows with the exact approved content.
6. Default conflict resolution rule: **the wireflow is the source of truth** for screen names, UI copy, and element behavior; **the flowchart is the source of truth** for overall logic order and branching conditions — however, always ask rather than deciding unilaterally.
7. Screens on the flowchart not yet drawn in the wireflow → keep the block and note "not yet in wireflow" in the report. Screens in the wireflow missing from the flowchart → propose adding the block in the table; do not add it without approval.

---

## 4. Flow Page Structure

```
Page frame  (fill #F9FAFB, padding 80, radius 32, vertical auto-layout, gap 64)
├── Header
│     ├── Eyebrow    "{nn}. {GROUP / TAB NAME} · {FLOW TYPE}"   ← uppercase
│     ├── Title      "{Feature} — {Flow type}"
│     ├── Scope      "Scope: … (… excluded)"
│     └── Rule list  "R1 — …"  "R2 — …"
├── Legend           (drawn once per page)
└── Flow panel  "{n.m} — {Flow name}"        ← each panel is one flow / chapter
      ├── Panel header   tag "{n.m}" + flow name
      ├── Description    one-line panel scope description
      └── Canvas         frame containing blocks + arrows
```

- **Eyebrow content** (convention 2026-09-18): `{nn}. {GROUP / TAB NAME} · {FLOW TYPE}`, uppercase, e.g., `03. GALLERY TAB · MAIN USER FLOW`. `{nn}` is the **group number from the master screen list / backlog**, matching the group section number on the UX page — allowing multiple flowchart pages in the same project to align with the backlog when placed side by side. **Do not include the product name in the Eyebrow**: product names / codenames change frequently and already appear in the file name; putting them on the canvas creates unnecessary sync overhead.
- A page can contain multiple panels (`2.1 — Main flow`, `2.2 — Switch camera`…). Each panel holds **one main flow**; variants of that flow are drawn as branches on the same canvas rather than split into separate panels.
- Split into a new panel only when **the starting point or goal is fundamentally different**.
- Out-of-scope steps (other modules, future phases) → do not draw flow blocks; use a **Note block** stating "out of scope" + where it is handled.
- Edge cases and secondary screen states → place in a dedicated panel or in the wireflow; do not crowd the overview panel (Principle 10).

---

## 5. Block Set & Specs

Shared defaults: padding `18 / 14`, vertical auto-layout gap `4`, centered text (except Note, which is left-aligned), font Inter.

| Block | Shape | Fill | Stroke | Text |
|---|---|---|---|---|
| **Terminator** (Start / End) | Pill, radius 999, W 160 | `#101828` | — | Inter Bold 17, `#FFFFFF` |
| **Screen** | Radius 4, W 270–420 | `#0B6BF5` | — | Title Inter Semi Bold 17 `#FFFFFF` · Sub Inter Regular 13 `#DCE8FF` |
| **User action** | Radius **14**, W 220–280 | `#F2F4F7` | `#D0D5DD` 1.5 solid | Title Inter Semi Bold 17 `#101828` · Sub Inter Regular 13 `#475467` |
| **System process** | Radius 4, W 280–360 | `#F4F3FF` | `#7A5AF8` 1.5 **dashed** | Title Inter Semi Bold 17 `#3E1C96` · Sub Inter Regular 13 `#5B45C5` |
| **Decision** | Diamond, W 300–340 × H 170–190 | light yellow per file | yellow per file | Inter Semi Bold 16 `#7A4B00`, centered, text W ~170–190 |
| **Error state** | Radius 4, W 300 | `#FEF3F2` | `#F04438` 1.5 solid | Title Inter Semi Bold 17 `#B42318` · Sub Inter Regular 13 `#B42318` |
| **Note** | Radius 4, W 280–300 | `#FFFBEA` | `#FDE68A` 1.5 solid | Inter Medium 14 `#78520A`, left-aligned |
| **Connector** | Circle 44×44, radius 999 | `#FFFFFF` | `#475467` 2 solid | Inter Bold 16 `#344054` |

**Always clone Decision blocks from an existing diamond in the file** (`decision: …`) — never create a new polygon from scratch.

Color & shape semantics:

- **Solid black** = flow start / end. **Solid blue** = screen (destination, state visible to the user). **Gray with border** = user action. **Purple dashed** = background system process, not a separate screen. **Red with border** = error state. **Light yellow** = note / out of scope. **Yellow diamond** = decision point.
- Corner radius carries meaning: **radius 14** for User action (interaction), **radius 4** for all state / outcome blocks. Do not alter this convention.

Container specs:

| Component | Spec |
|---|---|
| Page frame | Fill `#F9FAFB`, padding 80, radius 32, vertical auto-layout gap 64 |
| Eyebrow | Inter Semi Bold 16, `#0B6BF5`, uppercase. Content: `{nn}. {GROUP / TAB NAME} · {FLOW TYPE}` — no product name (Section 4) |
| Title | Inter Bold 56, `#101828` |
| Scope | Inter Regular 20, `#475467` |
| Rule list | Inter Regular 18, `#344054`, line-height 1.4, each line `R{n} — {content}` |
| Legend | Horizontal auto-layout gap 28; each item gap 10 (sample chip 48×28, Start/End 56×24) + label Inter Medium 15 `#344054`; end of row line key `── ▶ flow     - - ▶ loop / return` (Inter Medium 15 `#475467`) |
| Flow panel | Fill `#FFFFFF`, stroke `#EAECF0` 1, radius 24, padding 48, vertical auto-layout gap 24 |
| Panel tag | Fill `#E8F0FE`, radius 8, padding 14/6, text Inter Bold 18 `#0B6BF5` |
| Panel title | Inter Bold 32, `#101828`, 16 px from tag |
| Panel description | Inter Regular 18, `#475467` |
| Canvas | Fill `#FCFCFD`, stroke `#F2F4F7` 1, radius 16, sized to fit content |

---

## 6. Layer Naming

Layer names must always include a **block-type prefix**; never use freeform names:

| Object | Format | Example |
|---|---|---|
| Page frame | `{Feature} · {Flow type}` | `Gallery · Main User Flow` |
| Flow panel | `Flow {n.m} — {Flow name}` | `Flow 2.1 — Main flow` |
| Canvas | `canvas` | — |
| Terminator | `term: Start` / `term: End` | — |
| Screen | `screen: {Main screen ID} · {Screen name}` | `screen: M-02 · Downloaded Media` |
| Screen (flow forces 1 state) | `screen: {State ID} · {Screen name} — {State}` | `screen: M-01-SD-05 · SD Card Media — No camera connected` |
| Screen (distinguished by entry point) | `screen: {ID} · {Screen name} ({entry point})` | `screen: M-03 · Open Media (from SD Card tab)` |
| User action | `action: {Verb + object}` | `action: Tap the Gallery tab` |
| System process | `system: {Process name}` | `system: Join camera's Wi-Fi network` |
| Decision | `decision: {Verbatim question}` | `decision: Wi-Fi join successful?` |
| Error state | `error: {Error name}` | `error: Show error on S1` |
| Note | `note: {Verbatim content}` | — |
| Connector | `connector: {Letter}` | `connector: A` |
| Arrow | `arrow: {from} → {to}` | `arrow: decision Wi-Fi join → S3` |
| Branch label | `label: {Label text}` | `label: Yes` |
| Legend item | `legend/{Type name}` | `legend/System process` |

- Screen names and IDs must match the master screen list / wireflow **verbatim** (Principle 1). Do not abbreviate or translate them.
- Number IDs **sequentially** with no gaps; ask before renumbering if an ID is changed or removed.
- Write decision questions **verbatim** in layer names; do not abbreviate.
- Never leave layers named `.`, `Frame 123`, `Group 3`, hidden groups, or leftover template layers.

---

## 7. Block Content

Each block has at most **2 lines**, vertical auto-layout gap 4:

1. **Title** — Inter Semi Bold 17 (Terminator: Bold 17): screen / action / process / error name.
2. **Sub** (optional) — Inter Regular 13: brief supporting detail.

Writing guidelines:

- **Screen**: Title = `{ID} · {Screen name}` per the master list, at the **main screen level**; only use a state ID when the flow forces that exact state (Principle 2). Sub = key components, entry point, or brief screen condition (`SD Card tab · chips All / Photos / Videos / Event`). Do not describe element behavior or list other screen states — that belongs in the wireflow.
- **User action**: Title starts with a **verb** (`Tap the Gallery tab`, `Select a camera`, `Switch camera`). Sub = immediate inline UI feedback if specified in docs (`Inline loading on the selected item; other items locked`).
- **System process**: Title = process name. Sub = explicitly note it is not a separate screen (`Function — loading overlay / inline state on the calling screen, not a separate screen`).
- **Decision**: a **closed question** or count question from which every branch is clearly derived (`Wi-Fi join successful?`, `How many cameras are connected via BLE?`).
- **Error state**: Title = what the system does (`Show error on S1`). Sub = feedback content + recovery path, per documentation.
- **Note**: a short paragraph for constraints, scope, or cross-flow behavior (`Leaving the Gallery tab keeps the Wi-Fi connection → returning opens S3 directly (no S1, no re-join).`). Connect cause–effect with `→`.

General rules:

- Connect cause–effect with `→`; separate parallel items with ` · `.
- Quote exact UI copy in double quotes.
- One idea per block; move long secondary notes to a Note block instead of stuffing them into Sub.
- **Do not invent content** outside documentation, wireflows, or user confirmation (Principle 5), and do not put edge cases in Sub (Principle 10).

---

## 8. Connectors & Branch Labels

**Arrow**

- Clone an existing arrow in the file to preserve exact stroke and arrowhead styling.
- Use `ARROW_LINES` arrowhead **at the destination end only**; start and end points must **touch block edges**, never float.
- **Solid line** = main flow (per Legend `── ▶ flow`). **Dashed line** = loop / return (`- - ▶ loop / return`). Never use dashed lines for forward flow.
- Shape: orthogonal (vertical / horizontal) or single-elbow; avoid crossing arrows — if unavoidable, reposition blocks or use a Connector.
- **One label per arrow** (or no label for obvious sequential steps on the main vertical axis).
- Two different triggers **leading to two different blocks** → two separate arrows. Two triggers leading to **the same block** in an overview panel → **one arrow, one combined label** (`Tap "Select" / Long press a thumbnail`) — do not duplicate arrows just to split labels, as it clutters fan-out regions. If they need separate destination states, show that in a detailed panel.

**Branch label** — pill radius 999, padding 10/4, stroke 1, text Inter Semi Bold 13, placed directly over the line segment:

| Label type | Fill | Stroke | Text |
|---|---|---|---|
| True / success branch (`Yes`) | `#ECFDF3` | `#75E0A7` | `#067647` |
| False / failure branch (`No`) | `#FEF3F2` | `#FDA29B` | `#B42318` |
| Neutral label (count, action) | `#FFFFFF` | `#D0D5DD` | `#344054` |

- Branches from a Decision **must have labels** and **must cover all possible outcomes** of the question (`Yes` / `No`, or `0` / `1` / `≥ 2`).
- Action labels start with a verb (`Tap thumbnail`, `Tap select / long-press`).
- Place labels near the start of the branch, without overlapping blocks or other labels.

**Connector (letter)**

- Use when two points are far apart on the canvas and drawing an arrow would cross multiple blocks.
- Draw **two circles with the same letter** (A, B, C…) at the origin and destination, each connected to its block with a short arrow.
- Include **one explanatory label** next to the destination circle: `{Letter} — {meaning}` (e.g., `A — Re-join with selected camera`).
- Assign letters in order of appearance in the flow; each pair uses a unique letter, never reused within the same panel.

---

## 9. Layout

| Item | Default |
|---|---|
| Canvas padding (first block) | 60 |
| Main vertical axis | Centered on canvas; all main-flow blocks centered on this axis |
| Vertical spacing between consecutive blocks | 40–80 (arrow length) |
| Decision → horizontal branch | Offset 380–440 on each side from main axis |
| Vertical drop when branching | 100–120 |
| Note block | Placed beside related block, 90–120 away, never on top of an arrow |
| Panel → panel | Follows page frame auto-layout gap (64) |

- Reading direction: **top → bottom** for the main flow; Decision branches fan out **horizontally left / right** and then converge back to the vertical axis.
- Long return branches → use a Connector instead of dragging an arrow across the canvas.
- After drawing: fit the canvas to content, fit the panel, and verify the page frame has sufficient room.

---

## 10. Figma Technical Notes (`use_figma`)

- Always load the `figma-use` skill before calling `use_figma`; break work into small calls and return node IDs.
- Call `await figma.setCurrentPageAsync(page)` at the start of every script.
- Load fonts before editing text; for existing text, use `getStyledTextSegments(['fontName'])`.
- **Clone blocks of the same type** (`node.clone()`) and edit the text — faster and more reliable for matching styles than creating from scratch, especially for Decision (diamond) and Arrow nodes.
- Arrow: `figma.createVector()` + `setVectorNetworkAsync`, final vertex `strokeCap: 'ARROW_LINES'`; set `x/y` to the minimum bounding-box coordinates. Dashed line: `dashPattern = [8, 6]`.
- Blocks are vertical auto-layout frames (`layoutMode = 'VERTICAL'`, `itemSpacing = 4`, padding 18/14, `primaryAxisSizingMode = 'AUTO'`); text uses `layoutSizingHorizontal = 'FILL'` + `textAlignHorizontal = 'CENTER'`.
- Blocks inside a non-auto-layout canvas → set absolute `x/y`; calculate position from the `absoluteBoundingBox` of the preceding block.
- Place branch labels after drawing arrows, aligned to the midpoint of the corresponding line segment.
- Failed scripts usually roll back; re-read the canvas to verify state before retrying.
- Use `node.screenshot()` / `get_screenshot` to inspect after each group of steps.
- When deleting nodes in a loop, never read properties of an already-deleted node.

---

## 11. Pre-Delivery Checklist

**Process**

- [ ] Flow overview (Gate 1) was approved by the user before touching Figma
- [ ] All uncertainties were asked and answered; nothing was guessed
- [ ] No unapproved content was added; proposals were separated and approved
- [ ] Nothing was drawn outside the assigned scope

**Sync**

- [ ] Every Screen block's name and ID matches the master screen list / wireflow; mapping table provided if short IDs were used
- [ ] Screen blocks use **main screen** IDs; state IDs are used only when the flow forces that state or it is a precondition (Principle 2)
- [ ] Overview panel has no unapproved edge cases; Sub does not list dialog or secondary state IDs (Principle 10)
- [ ] Flowchart cross-checked against wireflow (Section 3); discrepancies reported and approved
- [ ] Actions, logic, conditions, and branch labels match the latest wireflow

**Notation**

- [ ] All blocks use exact fill / stroke / radius / font per Section 5; no non-standard block types
- [ ] Eyebrow matches `{nn}. {GROUP / TAB NAME} · {FLOW TYPE}`, uppercase, no product name (Section 4)
- [ ] Every symbol on the canvas appears in the Legend and vice versa
- [ ] Layer names use exact block-type prefixes; no `Frame 123`, `.`, or leftover layers
- [ ] Blocks have at most 2 lines; action Titles start with a verb, decision Titles are closed questions

**Flow**

- [ ] Exactly one Start; every branch ends at End, a screen, or a Connector
- [ ] Every Decision has labels covering all outcomes; no dangling branches
- [ ] No unreachable screens; no dead ends; loops have an exit path
- [ ] Connectors are properly paired with matching letters and explanatory labels

**Visuals**

- [ ] Arrows touch block edges, have 1 label, and do not cross; solid vs. dashed lines used accurately
- [ ] No overlapping blocks, no text overflow, no labels covering lines
- [ ] Canvas / panel / page frame fitted to content
- [ ] Full-page screenshot taken and results, remaining questions, and BA doc-update items reported
