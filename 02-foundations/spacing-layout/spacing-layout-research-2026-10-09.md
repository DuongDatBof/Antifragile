# Spacing 8px, Grid, Layout & White Space — Research (2026-10-09)

> Status: **research + recommendations, Figma not modified yet**. Recommendations for the Antifragile DS mobile app require user sign-off before implementation.
> Detailed research (Docs): https://claude.ai/code/artifact/c4c612d4-f245-47d3-8842-0b19ca1cd753
> Executive summary (Docs): https://claude.ai/code/artifact/36b1c1c4-402a-4e65-b243-1945bd5cdf7b
> User-provided reference: Elliot Dahl — https://www.designsystems.com/space-grids-and-layouts/

## Detailed Report Contents
1. Spacing theory (inset / stack / inline; 4 tiers macro → typographic; px / rem / dp / pt; why 8; soft vs hard grid; web vs mobile)
2. Grid & layout (column / modular / baseline / single column; column formulas; window size classes 600/840/1200/1600; iOS margins 16/20; adaptive / responsive / strict; element-first vs content-first)
3. White space (macro / micro / active / passive; internal ≤ external + diagram; rhythm)
4. Spacing × UX (Gestalt, cognitive load, multilingual legibility Vietnamese / Korean, WCAG 2.2 1.4.4 · 1.4.10 · 1.4.12 · 1.4.8 · 2.5.8 · 2.5.5 · 2.4.11, touch targets 48dp / 44pt, contrast ratio, outdoor use)
5. Scale types (linear, hybrid, geometric, Fibonacci, type-based), 3-tier token architecture, formulas (H = LH + 2Py, Py = (H − LH)/2, R_inner = R_outer − P, rem), density, Figma / Tailwind / Compose / SwiftUI implementation
6. Benchmarks: Carbon, Atlassian, Polaris, Tailwind, Material 3, Apple
7. Application to Mobile Companion App · 8. Caveats (18 items) · 9. Checklist (7 groups, 35 items)

## Recommendations for Mobile Companion App (Pending Sign-Off)
- Primitive: 0 · 2 · 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80. Remove 10, 14, 18, 36 (only `spacing-03a` = 10 has bindings, in `Nav item`).
- Scope `layout/spacing`: remove LINE_HEIGHT, keep GAP only.
- Semantic (Compact / Medium modes): `layout/margin` 16/24 · `layout/gutter` 8/16 · `layout/section-gap` 32/40 · `stack/xs·sm·md·lg` 4·8·16·24 · `inline/xs·sm·md` 4·8·12 · `inset/sm·md·lg` 8·16·24.
- Size: `size/target/min` 48 · `size/target/outdoor` 56.
- Grids: keep `Main Grid` (4 / 16 / 8) and `Media grid` (6 / 4 / 2); add `Main / Medium` (8 columns / 24 / 16).
- Update Spacing frame on page 04 Foundation, adding a Grid & Layout section.
