# Disabled State Color — Research (2026-10-08)

> **Superseded (dark-only, 2026-10-14).** The app is now dark-only: no light theme, no `dark/*` group, no `overlay-*`, no Inverse variants, new palette (ice blue + brand red). Color values, token names and contrast numbers in this doc are outdated. Current source: Figma › 04 Foundation › Color roles / Color palette, `claude/dark-only-refactor-checklist-2026-10-14.md`, `claude/color-token-naming-research-2026-10-14.md`. Non-color parts remain valid.

> Claude Doc: https://claude.ai/code/artifact/62b03e92-0204-413f-a5ea-570b0a8a3538
> Related: `components-p08-a11y-audit-2026-10-08.md` (F2, A6), `color-cross-platform-research-2026-10-07.md`.

## Principles
- Disabled = strip chroma (neutral gray) + lower contrast ratio to a fixed range + flatten (remove shadows, pressed state) + preserve shape / label / icon.
- WCAG 1.4.3 / 1.4.11 exempt "inactive UI components" (visible but not operable); 1.4.1 still applies. Apple Sufficient Contrast does not state a disabled exemption.
- Proposed internal range (project convention, pending approval): disabled text / icon 3.0–4.0:1 against immediate background; disabled container 1.1–1.3:1 against page background; disabled border decorative only.

## System Benchmarks
- Material 3: disabled derives from `onSurface` (container 12%, label/icon 38%, elevation 0), not `primary` → on the App palette: label 2.43 on container, text button 2.53.
- Carbon: component 50%, text 25%, icon 50%, no hover, `not-allowed` cursor; separates Disabled / Read-only / Hidden.
- Wikimedia Codex: dedicated tokens — text #A2A9B1 (2.37 on white), container #DADDE3, input background #EAECF0, border #C8CCD1.
- Current App implementation: 0.33 opacity on entire component (Switch 0.38); Filled disabled container #A5C9F0 retains blue tint, text 1.62; text button `primary-text` 1.76; `on-surface` 2.19; border 1.43; Inverse is not dimmed.

## Proposed Tokens (Not Yet Applied in Figma)
- `on-surface-disabled` #808080 (new): 3.69 surface · 3.95 white · 3.31 surface-container · 3.16 surface-container-high. White checkmark on #808080: 3.95.
- `surface-disabled` → `surface-container-high` #E6E6E6 (1.16 / 1.25).
- `outline-disabled` → `outline-variant` #D6D6D6.
- `dark/on-surface-disabled` #707070 (new): 4.00 dark/surface · 3.09 dark/surface-container. Black on #707070: 4.00.
- `dark/surface-disabled` → `dark/surface-container` #242528 · `dark/outline-disabled` #3D3D3D (1.82 / 1.41).
- Distinction from enabled muted text `on-surface-muted` #676767 (5.28): 10 L* tones apart.
- Use opacity only for images (thumbnail 38%) and on-video controls (prefer `dark/surface` pill + dark tokens, or hide). White text at 38% over scrim / bright frame is only 2.03.
- Code: Compose `ButtonDefaults.buttonColors(disabledContainerColor=…, disabledContentColor=…)`, avoid `Modifier.alpha()` on the entire component; SwiftUI `ButtonStyle` reading `@Environment(\.isEnabled)`.

## Choosing the Right State
- Disabled (temporary, with clear unlock condition) · Disabled + text explanation · Enabled with error on tap (forms) · Loading (in progress) · Read-only · Hidden (no permission / does not exist).
- Soft disabled: remains focusable, exposes disabled semantics to screen readers (Compose semantics `disabled()`, iOS `notEnabled` trait), tapping shows the reason.

## Pending User Approval
1. 3.0–4.0:1 contrast range? 2. Replace 0.33 opacity with solid tokens across pages 08–18 (list changes first)? 3. Forms: disabled or enabled + error validation (align with BA)? 4. Soft disabled for camera-connection-dependent actions?
