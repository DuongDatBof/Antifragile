# Design System Documentation UI — Gated Build & Transfer Plan

> **System:** **Antifragile Design System** (`namespace: antifragile`, prefix `Af`)  
> **Architecture Reference:** [docs-ui-research-and-architecture-2026-12-21.md](docs-ui-research-and-architecture-2026-12-21.md)  
> **Checklist Source:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md)

---

## Mandatory Review & Transfer Rule (5-Gate Workflow: `Step 0 → G0 → G4`)

**No checklist section is transferred into the live localhost UI until the Owner explicitly reviews and approves its evidence, structure, and plain-text draft.**

1. **Step 0 (Intake) & Gate G0 (Evidence Base):** Lock single-sentence signal, honest status/disclosure limits (Verified vs. Spec-Only vs. Pending), fact cross-check against `04-tokens/tokens.json` & `01-platform-standards/`, and approve minimal dependencies (`vite`, `react`, `typescript`).
2. **Gate G1 (Structure & Visual Assets):** Lock 3-column shadcn shell, Platform Switcher (`Compare / Android / iOS`), Stress-Test Bar (`0.85×–2.0×`, Light/Dark, Outdoor), and justified interactive asset list.
3. **Gate G2 (Plain-Text Draft — One Section at a Time):** Draft each checklist section below as plain text → run 20–30% Cut Pass + Three-Reader Test → present **one section at a time** to the Owner before UI transfer.
4. **Gate G3 (Build & Automated Pre-Commit Gate):** Transfer approved section into `05-docs-ui/` bound strictly to `04-tokens/tokens.json` → pass `verify-tokens.ps1`, lint, `tsc --noEmit`, and `npm run build`.
5. **Gate G4 (Cold-Load Visual QA & Sign-Off):** Hard-reload localhost across Mobile (`375px`), Tablet (`768px`), Desktop (`1440px`) in Light & Dark modes, verify keyboard focus & Reduced Motion, and present visual proof to the Owner.

---

## Stage & Gate Roadmap (8 Gates)

| Gate | Checklist Scope | Deliverable Before Transfer (Review) | Live UI Transfer Target (`05-docs-ui/`) | Status |
| :---: | :--- | :--- | :--- | :---: |
| **Gate 0** | Architecture & App Shell | Approve 3-column shadcn layout, global Platform Switcher (`Compare / Android / iOS`), Light/Dark + Stress-Test Bar (`0.85×–2.0×`), and Vite + React + TS stack | Scaffold `05-docs-ui/`, CSS token generator from `tokens.json`, 3-column shell, `Cmd+K` search, live `localhost` preview | ⏳ Pending Approval |
| **Gate 1** | **Overview & Master Checklist Tracker** | Review interactive dashboard layout summarizing all 6 checklist pillars, priority tags (`P0/P1/P2`), and live completion stats | `/` Overview & Live Checklist Progress page | ⬜ Queued |
| **Gate 2** | **§1 Design Language & Multi-Brand** | Review Purpose, 5 Antifragile Principles, Voice/Tone Do & Don't cards, interactive `brand/*` swappable theme preview + 5% accent budget demo | `/design-language` page | ⬜ Queued |
| **Gate 3** | **§2 Design Tokens & W3C DTCG `2025.10`** | Review interactive 9/9 Token Explorer (`Global → Theme` alias graph, copyable Figma `/` · JSON `kebab-case` · Code `camelCase`, `tokens.resolver.json` preview) | `/tokens` interactive explorer | ⬜ Queued |
| **Gate 4** | **§3 Foundations & Live Stress-Tester** | Review Color & live unrounded WCAG 2.2 contrast matrix (resting + `pressed 10%`), Typography scale with live `0.85×–2.0× / AX5` slider, Spacing/Touch Target `48/56` visualizer, Safe Area & Motion/Reduced-Motion demos | `/foundations/*` (Color, Typography, Layout, Motion, A11y) | ⬜ Queued |
| **Gate 5** | **§4 Cross-Platform Parity (Compose ↔ SwiftUI)** | Review side-by-side M3 vs. HIG mapping matrix, `Shared / Adapted / Native` filterable table, live `AfTheme` Kotlin & SwiftUI code viewer reading `04-tokens/build/` | `/cross-platform` parity & codegen hub | ⬜ Queued |
| **Gate 6** | **§5 Core Components (7-Section Showcase)** | Review interactive `ComponentPreview` + `Preview | Kotlin | SwiftUI` tabs for Wave 1–3 components (starting with Button, Text Field, Selection Controls, Dialog & Sheet) with live `BOOLEAN` toggles & state switcher | `/components/*` interactive 7-section pages | ⬜ Queued |
| **Gate 7** | **§6 Governance, ADR & Antifragile Mistake Log** | Review Figma Library architecture diagram, `figma-pre-release-audit.js` guide, `0.y.z` release notes template, filterable **ADR + Mistake Log (`LL-001`–`LL-004`)**, and Pro plan guardrails | `/governance` & `/adr-log` pages | ⬜ Queued |

---

## Localhost Execution Note (Windows)

When running `npm run dev` on Windows so the user can open `http://localhost:5173` directly in their browser, start the Vite dev server outside the sandbox (after user permission) and keep it running while inspecting each approved gate.
