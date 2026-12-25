# Figma Library Distribution, Tooling & Governance — Antifragile Design System

> **Namespace:** `antifragile` · **Code Prefix:** `Af`  
> **Checklist Coverage:** [scalable-ds-checklist-2026-12-21.md](scalable-ds-checklist-2026-12-21.md) §6.1–§6.3

---

## 1. Standalone Figma Library Architecture

Never colocate Design System foundations or components inside product screen files (LL-004). Split into lightweight, dedicated Figma Library files:

| Figma Library File | Filename Convention | Contents | Publish Scope |
| :--- | :--- | :--- | :--- |
| **Foundations Library** | `Af Foundations · v0.y.z` | `Global` (hidden from publish), `Theme` (Light/Dark/Brand), `Layout`, `Typography` (`≤ 4/10` modes), Text/Effect/Grid styles, Icon sets | `100%` of semantic collections & styles published |
| **Core Components Library** | `Af Core Components · v0.y.z` | Wave 1–3 components + 7-section documentation frames | `100%` of public components published |
| **Brand Theme Library** *(optional per app)* | `Af Brand — <App> · v0.y.z` | Overrides `brand/*` tokens only | Consumed by a single product app |

---

## 2. Pre-Release Gate & Automated Audits

Before every Figma Library publish or token release:
1. **Repo Token Verification:** Run `.\04-tokens\scripts\verify-tokens.ps1` (`0` JSON errors, `0` dangling aliases, `100%` resting + composited WCAG 2.2 AA pass).
2. **Native Codegen Sync:** Run `.\04-tokens\scripts\build-tokens.ps1` to regenerate `04-tokens/build/android/Af*.kt` and `04-tokens/build/ios/Af*.swift`.
3. **Figma Plugin API Audit (Read-Only):** Run [`04-tokens/scripts/figma-pre-release-audit.js`](../04-tokens/scripts/figma-pre-release-audit.js) via `use_figma` or Figma Scripter and confirm:
   - `0` dangling/deleted variable bindings
   - `0` orphan variables in published collections
   - `100%` color fill/stroke token coverage (`0` hardcoded hex in component subtrees)
   - `100%` text style coverage & `≥ 95%` spacing binding coverage
   - Typography collection `≤ 4/10` modes; no component set exceeding `20` variants without explicit ADR justification.

---

## 3. Semantic Versioning (`0.y.z`) & Release Notes

- **Pre-1.0 Versioning (`0.y.z`):** Increment `y` for new components/token groups or breaking renames; increment `z` for visual/contrast fixes and documentation updates.
- **Release Notes Template (Required on Every Publish):**
```markdown
## v0.y.z — YYYY-MM-DD
- **Added:** New tokens or components
- **Changed:** Contrast, spacing, or behavior updates (link ADR / LL-XXX)
- **Deprecated:** Variants or tokens scheduled for removal
- **Breaking:** Migration steps for designers, Android, and iOS engineers
```

---

## 4. Contribution, Support & Antifragile Learning Loop

- **Proposal & Contribution Flow:**
  1. Open a joint component outline (Android + iOS + Design) declaring `Shared` / `Adapted` / `Native`.
  2. Build using `AfTheme` tokens and `BOOLEAN`/`INSTANCE_SWAP` properties (never Cartesian `VARIANT` bloat).
  3. Complete the 7-section doc frame and pass both the Plugin API audit and dual-OS on-device QA (`200%` / `AX5`, TalkBack / VoiceOver).
- **Antifragile Learning Loop:** Every bug, contrast regression, or cross-OS mismatch discovered in production or QA **must** be logged in [adr-and-mistake-log-2026-12-21.md](adr-and-mistake-log-2026-12-21.md) (`LL-XXX`) with a concrete guardrail added to the checklist or audit scripts.

---

## 5. Figma Professional Plan Guardrails

To keep governance lean and avoid paying for or depending on unavailable Enterprise features:
- **Do NOT build pipelines dependent on** Figma Variables REST API or Library Analytics (both Enterprise-only). Use read-only Plugin API (`node.boundVariables`) and `04-tokens/scripts/` instead.
- **Do NOT maintain dual Kotlin + SwiftUI Code Connect bindings simultaneously** on Professional plans (which support only 1 active framework per setup); rely on unified `camelCase` Figma Code Syntax + `build-tokens.ps1` generated `AfTheme` files.
- **Do NOT introduce a 3rd component-token tier** until `≥ 3` components share the exact same custom value (ADR-002).
