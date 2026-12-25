# Color token naming — cross-platform research (2026-10-14)

Full doc (Claude Doc): https://claude.ai/code/artifact/86a5bb38-ddd4-487b-ba27-818e724f918b
Context: dark-only refactor (see `claude/dark-only-refactor-checklist-2026-10-14.md`, `claude/dark-only-palette-red-research-2026-10-14.md`). Read-only research, Figma not edited.

## Findings
- No standard mandates semantic names. DTCG 2025.10: case-sensitive JSON strings, no `{ } .`, no leading `$`; groups carry no meaning.
- Consensus (Atlassian, Carbon, Primer, Polaris, SLDS, Fluent 2, M3, Apple): semantic names by purpose, never by value or mode; themes change values only. Curtis: mode modifier only when modes coexist; redundant mode suffix = anti-pattern.
- Figma code syntax: one name per platform (Web/Android/iOS), shown in Dev Mode (CSS/SwiftUI/Compose); settable via Plugin API.
- M3 surface names = emphasis, not luminance. Dark tones: surface 6, lowest 4, low 10 (verified in source), container 12, high 17, highest 22. So in dark, `lowest` is darker than `surface`; names don't invert, light-era usage (lowest = white card) does.
- M3 state layer = container's `on-` color × 0.08 hover / 0.10 focus / 0.10 pressed / 0.16 dragged.
- Compose: custom roles via `ExtendedColors` + CompositionLocal, paired names (`caution`/`onCaution`).
- Luminance-ordered naming (SLDS "lowest number = lightest") is the only scheme that inverts across modes.

## Decisions (user, 2026-10-14)
1. Surface: follow M3 dark order (`lowest` darker than surface); rebind components that used `lowest` as a white card; no renames.
2. Destructive button: white background + red label (no red fill). `error` = #FF5A4F for icons/text on dark only. Label red cannot share `error` (#FF5A4F on white 3.08).
3. State opacities: M3 — hover 8 · focus 10 · pressed 10 · dragged 16 %. Tokens `state-on-surface-08/10/16` (rename of `overlay-*`).
4. `primary-variant`: replace with `state-on-primary-10`, then delete.
5. `active` → `success`.
6. `state-on-primary-10` = `on-primary` #0C0E12 at 10 % over `primary` → appears ≈ #CBD8E7, label 13.35:1. Explained to user; approval of new tokens still pending.
7. Code syntax: camelCase, identical Android & iOS, set during refactor.
- Keep option A (keep Theme names, re-alias, drop `dark/`). Global: `family/tone`.

## Destructive (white + red) — contrast (script)
| Bg \ label red | #E2231A | #C41A12 | #B5170F | #A8140D |
|---|---|---|---|---|
| #FFFFFF | 4.68 | 5.99 | 6.79 | 7.58 |
| #FFFFFF pressed 10 % (#E7E7E7) | 3.78 | — | 5.49 | 6.13 |
| #EEF3F9 | 4.19 | 5.37 | 6.08 | 6.79 |
- Brand red fails AA when pressed → label needs a deeper red.
- Proposed names (M3 pattern): bg `inverse-surface`, label `inverse-error` (like `inverse-primary`), pressed `state-on-inverse-surface-10` (same value as `state-on-primary-10`).
- White button vs ice-blue primary = 1.17:1 → don't place side by side; delete dialog pairs Destructive with Tonal Cancel.

## Open
- Destructive: bg #FFFFFF vs #EEF3F9; label red value; approve `inverse-surface`, `inverse-error`, `state-on-inverse-surface-10`.
- Approve other new tokens: `on-primary-container`, `state-on-primary-10`, `brand`, `brand-deep`, `on-recording`.
- Count components using `surface-container-lowest`.
