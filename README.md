# Antifragile Design System

> **Repository:** [github.com/DuongDatBof/Antifragile](https://github.com/DuongDatBof/Antifragile)  
> **Namespace:** `antifragile` · **Code Prefix:** `Af` (e.g., `AfTheme`, `AfColors`, `AfTypography`)  
> **Platforms:** Native **Android (Kotlin / Jetpack Compose)** · **iOS (SwiftUI)** · **Responsive Web (HTML / CSS / React)**

**Antifragile Design System** (`antifragile`, prefix `Af`) is a personal, token-driven design system for **Android (Jetpack Compose)**, **iOS (SwiftUI)**, and **Responsive Web**. I built it from hands-on product work to connect **Material Design 3**, **Apple Human Interface Guidelines**, and **Web Standards (W3C / WCAG 2.2)** through one shared vocabulary.

The project is written primarily for **UI/UX designers** and structured so **mobile engineers** can read every decision directly in code terms. Every guide translates platform constraints into practical Figma rules around three criteria:
1. Keep raw values isolated inside a two-tier semantic token layer so designers pick intent while each OS resolves native metrics.
2. Give designers, Android engineers, and iOS engineers one shared vocabulary to shorten cross-platform handoff.
3. Keep the architecture modular and practical as an ongoing personal foundation adaptable across different mobile projects.

---

## Core Architecture

- **Selective Cross-Platform Parity (Approach 3):** Shared semantic tokens and component architecture across Android and iOS, with platform-native values and selective adaptations (`Shared` / `Adapted` / `Native`) grounded in **Material Design 3** and **Apple Human Interface Guidelines**.
- **Two-Tier Token Foundation (9/9 Groups):** `Global` (primitive) → `Theme` (semantic) compliant with **W3C DTCG `2025.10`**, with `brand/*` isolated as a swappable multi-brand layer.
- **Accessibility by Default:** **WCAG 2.2 A/AA + KWCAG 2.2** baseline (`≥ 4.5:1` text, `≥ 3:1` non-text & composited states, `48×48` touch targets), with an optional outdoor/high-glare preset (`7:1` / `56dp`).

---

## Directory Map

| Directory | Contents |
|---|---|
| `00-governance-and-workflow/` | [Build Plan](00-governance-and-workflow/ds-build-plan-2026-12-21.md), [Master Checklist](00-governance-and-workflow/scalable-ds-checklist-2026-12-21.md), [Design Language](00-governance-and-workflow/design-language-2026-12-21.md), [ADR & Mistake Log](00-governance-and-workflow/adr-and-mistake-log-2026-12-21.md), [Naming Grammar](00-governance-and-workflow/naming-grammar-2026-12-21.md), [Cross-Platform Parity Workflow](00-governance-and-workflow/cross-platform-parity-workflow-2026-12-21.md), [Figma Library Governance](00-governance-and-workflow/figma-library-distribution-and-governance-2026-12-21.md), GUI/wireflow/flowchart guidelines |
| `01-platform-standards/` | Canonical **Material Design 3 (Android)** + **Apple HIG (iOS)** + **Web CSS/A11y** knowledge base and [M3 vs. HIG Mapping Matrix](01-platform-standards/m3-vs-hig-mapping.md) |
| `01-research-cross-platform/` | Cross-platform DS research (Compose / SwiftUI), [Tech Stack & DS Constraints Research](01-research-cross-platform/tech-stack-and-ds-constraints-research-2026-12-22.md), Notion Study index, micro-interaction research |
| `02-foundations/` | Foundation specs & research (`color/`, `typography/`, `spacing-layout/`, `iconography/`, `accessibility/`) |
| `03-components/` | [7-Section Template](03-components/component-doc-template-2026-12-21.md), [Core Components Catalog](03-components/core-components-catalog-2026-12-21.md), Wave 1 flagship specs (`specs/`), component & motion research |
| `04-tokens/` | W3C DTCG `2025.10` [`tokens.json`](04-tokens/tokens.json) + [`tokens.resolver.json`](04-tokens/tokens.resolver.json), automated scripts (`scripts/`), generated Kotlin Compose & SwiftUI `AfTheme` packages (`build/`), and generic prototypes |

---

## Quick Commands (Windows PowerShell)

```powershell
# 1. Verify JSON validity, 0 dangling aliases, 81/81 Light/Dark parity, and 108 resting + state WCAG 2.2 pairs
.\04-tokens\scripts\verify-tokens.ps1

# 2. Regenerate Android Compose (Af*.kt), iOS SwiftUI (Af*.swift), and Web (af-tokens.css/ts) packages
.\04-tokens\scripts\build-tokens.ps1
```

For Figma Library pre-release checks, run [`04-tokens/scripts/figma-pre-release-audit.js`](04-tokens/scripts/figma-pre-release-audit.js) (read-only) before every publish.
