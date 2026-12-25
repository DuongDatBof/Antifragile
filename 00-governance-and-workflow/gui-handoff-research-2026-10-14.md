# GUI Handoff Documentation on Figma — Research (2026-10-14)

> Full report (Docs): https://claude.ai/code/artifact/54e34279-3bae-47e5-aa6d-63438502f7ca
> Goal: structure GUI documentation on Figma (page `03. GUI`) so Android (Kotlin) and iOS (SwiftUI) developers implement screens with maximum fidelity; screen list = finalized wireflow list (Master Screen List + `claude/gallery-screen-list.md` + inventory table in each wireflow section).
> Status: research complete, awaiting user sign-off on 7 questions before building the template.

## Conclusions
- Good GUI documentation = a clean file that Dev Mode parses accurately (100% instances, tokens, auto layout) + annotations for non-visual details.
- Each wireflow section maps to a matching GUI section; frames follow `{Screen ID}: {Screen name} ({variant})` as in the wireflow; frame count = `Number of Screens` column.
- One row per Screen ID: base frame 375 × 812 · state variants · stress-test frame (long EN + KO strings, large font scale) · platform-specific frames only when Android differs from iOS. Spec card below each row.
- Annotate using Figma's 4 categories (Development, Interaction, Content, Accessibility) + Platform. Do not restate token-bound values or component-native states; do not duplicate wireflow logic — link back instead.
- Combine native annotations (layer-attached, auto-updating; adding requires Full seat, viewing requires Dev/Full seat) + canvas spec cards (readable by BA/QA).
- Hand off via section-level `Ready for dev`; post-handoff edits → `Changed` status + dated change log; move old versions to Archive; designer reviews the build (Infinum checklist).
- Recommend adding code syntax for color and typography tokens (already set up for `space/*`, `control/height/*`). Defer Code Connect until code component libraries exist and the team is on Organization / Enterprise.
- Page 03 currently has only the Gallery section with two 375 × 812 screens and a few default `Frame 3` layers.

## Spec Card Template (Canvas, English)
```
Screen: {Screen ID}: {Screen name}
Wireflow: {Section} · Scenario {n} (link)
Platform: Both | Android only | iOS only
[Layout] [Behavior not in the wireflow] [Content] [Accessibility] [Platform differences]
```

## Open Questions
1. Single `03. GUI` page, or split by tab + an Archive page?
2. Keep base frames at 375 × 812 or resize?
3. Current Figma plan, and do developers have Dev seats?
4. Approve combining native annotations + canvas spec cards?
5. Do dev leads agree on a shared design, with separate frames only for platform differences?
6. Who reviews the build, when, and where are defects logged?
7. Which section should be the first pilot (Gallery?)?

## Sources
Figma: Guide to Developer Handoff (Expedia, Dropbox, Cash App) · blog "5 things for a smooth handoff" · Help: Dev Mode, statuses, annotations. GitHub: Annotation Toolkit, Design system annotations part 1–2 (Jan Maarten). CVS Health annotation kits. Infinum design implementation checklist. Eleken handoff checklist. UXmatters (Eve Gravely, 2026). UX Planet (Arlene Xu). theteams.kr (GUI 가이드라인).
