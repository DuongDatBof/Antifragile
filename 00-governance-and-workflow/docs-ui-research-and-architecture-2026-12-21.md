# Design System Documentation UI — Research & Presentation Architecture

> **System:** **Antifragile Design System** (`namespace: antifragile`, prefix `Af`)  
> **Goal:** Establish the information architecture and interaction model for a localhost-runnable documentation & showcase web app (`05-docs-ui/`) driven directly by [`04-tokens/tokens.json`](../04-tokens/tokens.json).

---

## 1. shadcn/ui Presentation Methodology

Why shadcn/ui is the benchmark for modern technical Design System documentation:

1. **Three-Column Documentation Shell:**
   - **Left Sidebar (`240–260px`):** Hierarchical section navigation grouped by mental model (`Getting Started`, `Design Language`, `Tokens`, `Foundations`, `Cross-Platform Parity`, `Components`, `Governance`).
   - **Center Reading & Sandbox Column (`max-width: 780–900px`):** Prose, interactive `ComponentPreview` sandboxes, token tables, and copy-pasteable code blocks.
   - **Right Sticky TOC (`200–220px`):** "On This Page" anchor links tracking scroll position + quick metadata (`Status`, `Classification`, `Checklist Ref`).
2. **`ComponentPreview` + `Preview | Code` Tabs:**
   - Every component or foundation example lives inside a clean, bordered sandbox card with a top toolbar (component title, state/variant toggles, copy button) and a `Preview` vs. `Code` tab switcher.
   - Source code shown in the `Code` tab is synchronized with the actual generated `AfTheme` Kotlin/SwiftUI snippets (zero stale copy-paste drift).
3. **Token-Driven CSS Variables (Eat Your Own Dog Food):**
   - The docs UI itself consumes **Antifragile Design System tokens** compiled into CSS custom properties (`--af-surface`, `--af-on-surface`, `--af-primary`, etc.) directly from `04-tokens/tokens.json`, so toggling **Light / Dark** in the top bar immediately re-themes both the docs chrome and every live preview.
4. **Minimalist Typography & Keyboard-First Discovery:**
   - High-contrast neutral chrome so component previews stand out; `Cmd/Ctrl + K` quick search across tokens, components, ADRs, and checklist items; copy buttons on every token name and code snippet.

---

## 2. Cross-Platform Documentation Theory (Android Compose + iOS SwiftUI)

Synthesized from **Material Design 3**, **Microsoft Fluent 2**, **Adobe Spectrum**, **Shopify Polaris**, and **Apple HIG**:

### 2.1 Persistent Global Platform Switcher
A top-bar **Platform Switcher** (`Compare (Both)` | `Android (Compose)` | `iOS (SwiftUI)`) persisted in `localStorage` and URL query params (`?platform=android|ios|both`) dynamically adapts three layers of every page:
1. **Anatomy & Behavior Notes:** Shows M3 (`dp`/`sp`, ripple, `WindowInsets`, `ModalBottomSheet`) vs. HIG (`pt`, vibrancy/Materials, Safe Area, `.sheet` + `.presentationDetents`) — or side-by-side when in `Compare` mode.
2. **Token Resolution Table:** Displays the unified semantic token (`body-large`, `surface-container-high`) alongside its resolved platform value (`16sp` Android vs. `17pt` iOS; `AfTheme.colors.surfaceContainerHigh`).
3. **Code Snippet Tabs:** Automatically selects the active platform's generated Kotlin Compose or SwiftUI code block.

### 2.2 Unified vs. Forked Documentation Rule
- **Unified Page + Platform Switcher (`Shared` & `Adapted` components):** Used for Buttons, Text Fields, Lists, Dialogs, Bottom Sheets, Tabs, Toasts, Sliders—where semantic intent, states, and accessibility contracts are identical across OSes.
- **Explicit Platform Callout / Forked Section (`Native` components):** Used where OS paradigms diverge fundamentally (e.g., iOS `TabView` / wheel `DatePicker` / `.alert` vs. Android `NavigationBar` / M3 `DatePicker` / `AlertDialog`), always stating *why* the divergence exists (linked to `ADR-001`).

### 2.3 Antifragile Stress-Test Toolbar (Signature Differentiator)
Unique to **Antifragile Design System**, the global top bar includes a live **Stress-Test Bar** alongside Light/Dark and Platform controls:
- **Theme Mode:** `Light` | `Dark`
- **Platform:** `Compare` | `Android` | `iOS`
- **Text Scale Simulator:** `0.85×` | `1.0×` | `1.5×` | `2.0× / AX5` (live-scales preview containers to prove `Hug` + `minHeight` resilience!)
- **Contrast & Preset Toggle:** `WCAG AA (4.5:1)` | `Outdoor Preset (7:1 / 56dp)`

---

## 3. Recommended Localhost Tech Stack

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Runtime & Bundler** | **Vite + React 19 + TypeScript** (`05-docs-ui/`) | Node `v24.13.0` + npm/pnpm already installed locally; `<1s` startup on `localhost:5173`; zero SSR overhead |
| **Styling & Tokens** | Generated CSS variables directly from `../04-tokens/tokens.json` | 100% single source of truth; zero hardcoded hex values |
| **Primitives** | Clean accessible headless components (keyboard nav, ARIA tabs/dialogs, focus ring) | Mirrors shadcn/ui accessibility-first philosophy |
| **Data Binding** | Direct JSON import (`tokens.json`) + generated Kotlin/Swift snippets (`04-tokens/build/`) | Docs never drift from verified tokens or generated code |
