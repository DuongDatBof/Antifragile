# Disabled State Cross-Platform — 33% Opacity or Color Tokens? (2026-10-12)

> **Superseded (dark-only, 2026-10-14).** The app is now dark-only: no light theme, no `dark/*` group, no `overlay-*`, no Inverse variants, new palette (ice blue + brand red). Color values, token names and contrast numbers in this doc are outdated. Current source: Figma › 04 Foundation › Color roles / Color palette, `claude/dark-only-refactor-checklist-2026-10-14.md`, `claude/color-token-naming-research-2026-10-14.md`. Non-color parts remain valid.

> Follow-up to `claude/disabled-state-color-research-2026-10-08.md` (which proposed tokens and a 3.0–4.0 contrast range). This document answers whether to **reduce component-wide opacity to 33%** (the App's current approach) or **use dedicated disabled color tokens**, evaluated from a native Kotlin / SwiftUI perspective.

## 1. Three Existing Approaches

| Approach | Used By | Mechanism |
|---|---|---|
| **A. Component-wide opacity** (0.33) | Current App; SwiftUI `.disabled()` default ("renders with reduced opacity"); UX Movement recommends "keep hue, reduce opacity < 40%" | Single value applied to the entire button → container, text, icon, and border all fade against the underlying background |
| **B. Layered alpha tokens anchored to `on-surface`** | Material 3: `disabled.container = onSurface @ 12%`, `disabled.label-text = onSurface @ 38%`, icon 38% (applies to **all** button styles: filled, tonal, outlined, text); Compose `ButtonDefaults` defaults to these exact values | Each layer gets a neutral alpha color; every disabled button resolves to the same gray set, stripping hue |
| **C. Solid tokens** | Wikimedia Codex, Carbon (fixed range), the App's 2026-10-08 proposal | Each layer gets a fixed gray color with measurable contrast ratio, independent of background |

UIKit (`UIButton.Configuration`) when disabled works by "desaturating the colors used" (Apple DTS) — aligning with B/C (graying out), not component-wide opacity; customizing this requires setting each element in `configurationUpdateHandler`.

## 2. Why Component-Wide Opacity (A) Is the Worst Choice for Cross-Platform

1. **Background-dependent output.** Filled 33% on `surface` produces #A5C9F0 (still blue), with white text at only **1.62:1**; the same button over video / scrim / dark background renders completely differently. There is no fixed value for QA to measure.
2. **Not a token.** Node opacity cannot be exported as a color token (DTCG / Style Dictionary); developers must manually translate it to `Modifier.alpha(0.33)` / `.opacity(0.33)` — which **compounds** on top of Compose's built-in disabled behavior (`onSurface` 12/38) and UIKit's desaturation → double-dimming, unless defaults are explicitly overridden.
3. **Cascading compounding errors.** Opacity across nested layers multiplies (33% icon inside a 33% button = 11%); the Figma file already exhibits this bug (Text Inverse Enabled 0.33, disabled icons double-dimmed).
4. **Outdoor legibility.** Drivers viewing the screen in sunlight still need to read disabled labels to understand *why* an action is unavailable; 1.6:1 renders text unreadable. WCAG 1.4.3 / 1.4.11 exempt "inactive components," but Apple Sufficient Contrast does not, and KWCAG / the riding context justify an internal ≥ 3:1 target.
5. **Retained hue causes confusion.** Filled light-blue at 33% looks like Tonal / pressed; light-red Destructive still signals "danger." Both M3 and UIKit strip hue when disabled.

The only advantage of A: fewer tokens and "previewing" the enabled button color (UX Movement argument, with no supporting empirical data).

## 3. Comparing B and C on the App Palette

| | B · `on-surface`-anchored alpha (M3 values) | C · Solid tokens |
|---|---|---|
| Light container | `overlay-12` (black 12%) on surface → ≈ #D9D9D9 | `surface-container-high` #E6E6E6 |
| Light label / icon | `on-surface` 38% → ≈ #878787 on container **2.55:1**; text button 2.66:1 | solid gray ≈ #7A7A7A–#808080 → **3.4:1** on container, 4.0 on surface |
| Dark container | `dark/overlay-12` (white 12%) | `dark/surface-container` #242528 |
| Dark label / icon | `dark/on-surface` 38% → ≈ 2.9:1 | solid gray → 3.6 on `dark/surface-container`, 4.6 on `dark/surface` |
| New tokens | **0** (`overlay-*` already exist) | 4 Theme tokens, 0 Global (reuses existing `neutral/48`, `neutral/90`, `neutral/15`) |
| Android | = `ButtonDefaults` default, zero extra dev work | `buttonColors(disabledContainerColor, disabledContentColor)` — 1 line |
| iOS | Custom `ButtonStyle` reading `@Environment(\.isEnabled)`; UIKit `configurationUpdateHandler` | Same as B |
| Over video / scrim | Alpha blends with dynamic background → unpredictable | Fixed, measurable |
| Meets 3.0–4.0 outdoor range | No (2.5–2.9) | Yes |

Both approaches are **neutral, layered, and uniform across all button styles** — differing only in contrast predictability.

## 4. Recommended Approach

**Choose C — solid, neutral tokens shared across all button styles; remove component-wide opacity.** Rationale: (1) fixed, measurable contrast ratio meeting the 3.0–4.0 range for sunlight / gloved use; (2) unified API across Compose and SwiftUI (pass colors, not alpha), avoiding conflicts with platform defaults; (3) clean token export; (4) eliminates multiplicative opacity bugs.

If adding tokens is not desired: use **B** (`overlay-12` + `on-surface` 38% applied to the *text / icon layer*, never the whole button). Still superior to A in every respect, trailing C only in contrast ratio (2.5–2.9).

Accompanying rules (both B and C):
- Apply opacity **only** to text / icon layers (Approach B) or not at all (Approach C); never apply opacity to a component or instance.
- Disabled = strip hue, borders, and shadows; preserve shape + label + icon. Filled / Tonal / Destructive / Text look **identical** when disabled (same as M3).
- Inverse (Player / Live View): prefer `dark/surface-disabled` pill + `dark/on-surface-disabled` text; do not place disabled buttons directly over video.
- Disable only when the unlock condition is clear and immediate (form input, waiting on camera); if the reason is non-obvious → use soft disabled + reason message, or keep enabled with validation error (see 10-08 doc).
- Screen readers: Compose `semantics { disabled() }`, iOS `.notEnabled` trait.

## 5. Tokens Created in Figma for User Review (2026-10-12)

No new Global tokens: reuse `neutral/48` #7A7A7A (already exists, also `dark/outline-variant`) instead of the previously proposed #808080 / #707070 — one gray for both Light and Dark, staying within range. Theme now has **43 tokens**.

| Token | Alias | Hex | Contrast Ratio | Usage |
|---|---|---|---|---|
| `on-surface-disabled` | neutral/48 | #7A7A7A | 3.44 on surface-disabled · 4.02 on surface · 4.29 on white · white checkmark on it 4.29 | Disabled text, icons; disabled checkbox / radio |
| `surface-disabled` | neutral/90 | #E6E6E6 | 1.17 vs. surface | Container for all disabled controls (buttons, chips, switch track, text fields); no hue, border, or shadow |
| `dark/on-surface-disabled` | neutral/48 | #7A7A7A | 3.57 on dark/surface-disabled · 4.61 on dark/surface | Disabled text and icons on dark screens |
| `dark/surface-disabled` | neutral/15 | #242528 | 1.29 vs. dark/surface | Pill for disabled controls on Player / Live View; do not place directly on video |

Distinction from enabled muted text `on-surface-muted` #676767 (5.30 on surface): 8 tones apart.

Recorded on Foundation › Color roles: 4 new rows (`on-surface-disabled` after `on-surface-muted`, `surface-disabled` after `surface-container-high`, `dark/surface-disabled` after `dark/surface-container`, `dark/on-surface-disabled` after `dark/on-surface-variant`; nodes `40002494:253` / `268` / `283` / `298`); PRIMARY note: "Disabled = surface-disabled + on-surface-disabled (3.44:1), no hue, no opacity". Variable descriptions include contrast numbers.

## 6. Inventory of Existing Disabled States (Scanned Pages 08–18)

Only page 08 has Disabled variants — **28 variants / 5 component sets**:

| Component Set | Disabled / Total | Current Dimming Method | Current Tokens |
|---|---|---|---|
| Button `83:76098` | 16 / 64 | component op 33% (some 50% — recently edited by user), text op 33%, icon instance op 33% | `primary` + `on-primary` (Filled, new), `overlay-8` + `on-surface`, `dark/outline-variant` + `dark/on-surface-variant`, `surface-container-low` (Tonal) |
| Icon button `3106:27393` | 6 / 24 | icon instance op 33% | `overlay-12` / `surface-container-low` / `dark/overlay-8` + `on-surface` / `dark/on-surface` |
| Checkbox `83:77470` | 2 / 7 | instance op 33%, text op 33% | `on-surface` |
| Radio button `2513:40128` | 2 / 6 | instance op 32% and 38% | `on-surface`, `primary` |
| Switch `2025:1128` | 2 / 6 | component op 33% and 38%, frame op 64% | `surface-container-lowest`, `surface-container-high`, `on-primary`, `primary` |

Missing Disabled states: Chips (filter / suggestion / info), FAB, Text field (`form-text-input`), List item, Slider, `tab-item`. Dialog / Sheet / Toast do not need Disabled states.

## 7. Application Plan (Pending Token Approval)

**Step 1 — Button (16 variants):** container `surface-disabled` (light) / `dark/surface-disabled` (inverse); text + icon `on-surface-disabled` / `dark/on-surface-disabled`; opacity = 1 on component, text, and icon instance; remove stroke; Filled / Tonal / Destructive disabled look identical; Text button disabled: no container, text only. Output must look identical across all 4 styles × icon × inverse.

**Step 2 — Icon button (6):** container `surface-disabled` / `dark/surface-disabled` for Tonal and Primary; Standard: no container; icon `on-surface-disabled` / `dark/on-surface-disabled`; remove instance opacity.

**Step 3 — Selection controls (6):** Checkbox / Radio disabled: border + box fill = `on-surface-disabled` when checked (white checkmark 4.29), border `on-surface-disabled` when unchecked; label `on-surface-disabled`; remove opacity. Switch disabled: track `surface-disabled`, thumb `surface-container-lowest`, thumb icon `on-surface-disabled`; remove 33 / 38 / 64% opacity.

**Step 4 — Scan instances with opacity overrides:** find Button / Icon button / Checkbox / Radio / Switch instances on pages 02, 03, 19, 20 with manual opacity < 1 used to simulate disabled → switch to `State=Disabled` variant with opacity 1.

**Step 5 — Documentation:** Foundation › Color roles already has the 4 rows; add "Disabled = surface-disabled + on-surface-disabled, no opacity" to Button / Icon button / Checkbox / Radio / Switch component descriptions; update a11y checklist doc disabled item from "opacity 0.33" to tokens; log in `claude/color-roles-usage`.

**Step 6 — Verification:** run script to re-measure all 28 variants (no opacity < 1, no hue remaining), capture screenshot set; dev note: Compose `ButtonDefaults.buttonColors(disabledContainerColor = surfaceDisabled, disabledContentColor = onSurfaceDisabled)`; SwiftUI `ButtonStyle` reading `@Environment(\.isEnabled)`; UIKit `configurationUpdateHandler` setting `baseBackgroundColor` / `baseForegroundColor` based on `state.isEnabled`.

Out of scope (logged for later): add Disabled state to Chip, Text field, List item, Slider if UX requires; soft-disabled for camera-dependent actions.

## Sources
- Material 3 filled button tokens (Flutter gen_defaults `button_filled.json`): disabled container `onSurface` 12%, label / icon 38%.
- Compose Material 3 `ButtonDefaults` — `disabledContainerColor` / `disabledContentColor`.
- Apple Developer Forums 812233 — UIKit desaturates colors when disabled; customize per element in `configurationUpdateHandler`.
- Mehmet Baykar, SwiftUI Button advanced patterns — `.disabled()` "renders with reduced opacity".
- Design Systems Collective, "Designing disabled buttons that don't disappear" — APCA Lc 30–45 for disabled; WCAG exemption does not mean legible.
- UX Movement, "Why you shouldn't gray out disabled buttons" — argues for keeping hue + opacity < 40% (no supporting empirical data).
- uxdesign.cc, "Is it OK to grey out disabled buttons?" — WCAG 1.4.3 exemption for "inactive UI component".
