export interface ChecklistItem {
  id: string;
  section: string;
  title: string;
  priority: 'P0' | 'P1' | 'P2';
  status: 'Verified' | 'Pending';
  detail: string;
}

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: '1.1', section: '§1 Design Language', title: 'Purpose, Vision & 5 Antifragile Principles', priority: 'P1', status: 'Verified', detail: 'design-language-2026-12-21.md' },
  { id: '1.2', section: '§1 Design Language', title: 'Multi-Brand Isolation (brand/* decoupled)', priority: 'P0', status: 'Verified', detail: 'Isolated from primary/error/warning' },
  { id: '1.3', section: '§1 Design Language', title: 'WCAG 2.2 AA + KWCAG 2.2 Target Locked', priority: 'P0', status: 'Verified', detail: 'Optional Outdoor preset (7:1 / 56dp)' },
  { id: '2.1', section: '§2 Design Tokens', title: '2-Tier Global -> Theme Architecture (depth <= 2)', priority: 'P0', status: 'Verified', detail: '100% semantic aliases in tokens.json' },
  { id: '2.2', section: '§2 Design Tokens', title: 'Unified Grammar (/, kebab-case, camelCase)', priority: 'P1', status: 'Verified', detail: 'naming-grammar-2026-12-21.md' },
  { id: '2.3', section: '§2 Design Tokens', title: 'Complete 9/9 Token Groups (DTCG 2025.10)', priority: 'P0', status: 'Verified', detail: 'Color, Type, Space, Corner, Layout, Stroke, Elevation, Duration, Easing' },
  { id: '2.4', section: '§2 Design Tokens', title: 'Decoupled Typography Modes (<= 4/10 Pro cap)', priority: 'P1', status: 'Verified', detail: 'Platform moved to Code Syntax + Resolver' },
  { id: '2.5', section: '§2 Design Tokens', title: 'Figma Zero Technical Debt (0 orphans/dangling)', priority: 'P0', status: 'Pending', detail: 'Run figma-pre-release-audit.js on Figma Library' },
  { id: '3.1', section: '§3 Foundations', title: 'Unrounded WCAG 2.2 Matrix (Resting + Composited)', priority: 'P0', status: 'Verified', detail: '50/50 Light & Dark pairs pass verify-tokens.ps1' },
  { id: '3.2', section: '§3 Foundations', title: 'Typography Scaling (0.85x-2.0x / AX5, Hug + minHeight)', priority: 'P0', status: 'Verified', detail: '1.5x body line-height, >= 11px floor' },
  { id: '3.3', section: '§3 Foundations', title: 'Unified 48x48 Touch Targets & Safe Area Insets', priority: 'P0', status: 'Verified', detail: 'WindowInsets + gesture exclusion / iOS Safe Area' },
  { id: '4.1', section: '§4 Cross-Platform', title: 'Approach 3 Parity & Shared/Adapted/Native Tags', priority: 'P0', status: 'Verified', detail: 'm3-vs-hig-mapping.md (<= 2pt delta)' },
  { id: '4.2', section: '§4 Cross-Platform', title: 'Automated Kotlin Compose & SwiftUI Codegen', priority: 'P1', status: 'Verified', detail: '10 generated files in 04-tokens/build/' },
  { id: '4.3', section: '§4 Cross-Platform', title: '100% Figma Code Syntax & On-Device QA', priority: 'P0', status: 'Pending', detail: 'Pending Figma entry + physical TalkBack/VoiceOver' },
  { id: '5.1', section: '§5 Core Components', title: 'Wave 1-3 Catalog + 7-Section Standard', priority: 'P1', status: 'Verified', detail: '15 component groups + 4 Wave-1 specs' },
  { id: '5.2', section: '§5 Core Components', title: 'BOOLEAN Variant Hygiene (Curb Cartesian Bloat)', priority: 'P1', status: 'Verified', detail: 'Button 40+->20, List 36->8' },
  { id: '5.3', section: '§5 Core Components', title: '100% Figma Component Token Coverage', priority: 'P0', status: 'Pending', detail: 'Verify on standalone Figma Components Library' },
  { id: '6.1', section: '§6 Governance', title: 'Standalone Figma Library Published (100%)', priority: 'P0', status: 'Pending', detail: 'Af Foundations + Af Core Components' },
  { id: '6.2', section: '§6 Governance', title: 'Pre-Release Plugin API Audit & 0.y.z Versioning', priority: 'P1', status: 'Verified', detail: 'figma-pre-release-audit.js ready' },
  { id: '6.3', section: '§6 Governance', title: 'ADR Log & Antifragile Mistake Log', priority: 'P2', status: 'Verified', detail: '5 ADRs + 4 Lessons Learned (LL-001 to LL-004)' },
];

export interface ParityRow {
  component: string;
  classification: 'Shared' | 'Adapted' | 'Native';
  android: string;
  ios: string;
  rationale: string;
}

export const PARITY_MATRIX: ParityRow[] = [
  { component: 'Button (Filled / Tonal / Outlined / Text / Destructive)', classification: 'Adapted', android: 'Button / FilledTonalButton / OutlinedButton / TextButton', ios: 'Custom AfButtonStyle', rationale: 'Shared semantic states; OS font & press feedback' },
  { component: 'Text Field / Secure Input', classification: 'Adapted', android: 'OutlinedTextField / FilledTextField', ios: 'AfTextField wrapping TextField / SecureField', rationale: 'Shared label/error anatomy; native keyboard & autofill' },
  { component: 'Switch / Toggle', classification: 'Native', android: 'Material3 Switch', ios: 'SwiftUI Toggle(.switch)', rationale: 'Built-in accessibility traits & OS muscle memory' },
  { component: 'Checkbox / Radio / Filter Chip', classification: 'Adapted', android: 'Checkbox / RadioButton / FilterChip', ios: 'AfCheckbox / AfRadio / AfChip', rationale: 'Non-color-only selection cues + 48x48 hit target' },
  { component: 'Top App Bar / Navigation Bar', classification: 'Adapted', android: 'TopAppBar / CenterAlignedTopAppBar', ios: 'NavigationStack + .toolbar', rationale: 'Follows OS back gesture and title alignment norms' },
  { component: 'Bottom Navigation / Tab Bar', classification: 'Native', android: 'NavigationBar (active pill)', ios: 'TabView (native vibrancy/glass)', rationale: 'Strongest platform familiarity signal' },
  { component: 'Dialog', classification: 'Adapted', android: 'AlertDialog / AfDialog', ios: '.alert / .confirmationDialog / AfDialog', rationale: 'Allows custom app dialog (AfDialog) while keeping OS focus trapping & native alerts for system prompts' },
  { component: 'Bottom Sheet', classification: 'Adapted', android: 'ModalBottomSheet (corner-large)', ios: '.sheet + .presentationDetents', rationale: 'Shared content slots; native drag physics' },
  { component: 'Toast / Snackbar', classification: 'Adapted', android: 'Snackbar (inverseSurface)', ios: 'AfToast + VoiceOver announcement', rationale: 'Shared inverted tokens; OS announcement & pause rules' },
  { component: 'Slider & Media Seekbar', classification: 'Shared', android: 'Slider + systemGestureExclusion()', ios: 'Slider / AfSeekbar (48pt hit area)', rationale: 'Shared media UX; native edge-gesture protection' },
  { component: 'Cards / Badges / Banners / Spinners', classification: 'Shared', android: 'Card / Badge / AfBanner / AfSpinner', ios: 'AfCard / AfBadge / AfBanner / AfSpinner', rationale: 'Identical semantic tokens & layout structure' },
];

export interface CatalogItem {
  name: string;
  wave: 'Wave 1' | 'Wave 2' | 'Wave 3';
  classification: 'Shared' | 'Adapted' | 'Native';
  variants: string;
  states: string;
  specStatus: 'Wave 1 Spec' | 'Cataloged';
}

export const COMPONENT_CATALOG: CatalogItem[] = [
  { name: 'Button', wave: 'Wave 1', classification: 'Adapted', variants: '20 (was 40+) · BOOLEAN icons', states: 'Default, Pressed, Focused, Disabled', specStatus: 'Wave 1 Spec' },
  { name: 'Icon Button / FAB', wave: 'Wave 1', classification: 'Adapted', variants: '12 · INSTANCE_SWAP icon', states: 'Default, Pressed, Focused, Disabled, Selected', specStatus: 'Cataloged' },
  { name: 'Text Field', wave: 'Wave 1', classification: 'Adapted', variants: '10 · BOOLEAN label/helper/icons', states: 'Default, Focused, Filled, Error, Disabled', specStatus: 'Wave 1 Spec' },
  { name: 'Selection Controls', wave: 'Wave 1', classification: 'Adapted', variants: '8 per control · non-color cues', states: 'Default, Selected, Pressed, Focused, Disabled', specStatus: 'Wave 1 Spec' },
  { name: 'Top App Bar', wave: 'Wave 1', classification: 'Adapted', variants: '3 · BOOLEAN nav/actions', states: 'Resting, Scrolled (surface-container)', specStatus: 'Cataloged' },
  { name: 'Dialog', wave: 'Wave 2', classification: 'Adapted', variants: '2 · BOOLEAN icon/secondary', states: 'Open, Scrim, Focused action', specStatus: 'Wave 1 Spec' },
  { name: 'Bottom Sheet', wave: 'Wave 2', classification: 'Adapted', variants: '2 · BOOLEAN handle/header', states: 'Collapsed, Expanded, Dragging', specStatus: 'Wave 1 Spec' },
  { name: 'Toast / Snackbar', wave: 'Wave 2', classification: 'Adapted', variants: '2 · BOOLEAN action/icon', states: 'Visible (pauses on screen reader)', specStatus: 'Cataloged' },
  { name: 'Banner / Badge / Tooltip', wave: 'Wave 2', classification: 'Shared', variants: '4 severities · BOOLEAN action', states: 'Resting, Dismissible', specStatus: 'Cataloged' },
  { name: 'Progress & Spinner', wave: 'Wave 2', classification: 'Shared', variants: '2 + Reduced Motion fallback', states: 'Running, Paused/Static', specStatus: 'Cataloged' },
  { name: 'Bottom Nav / Tab Bar', wave: 'Wave 3', classification: 'Native', variants: '2 item states · BOOLEAN badge', states: 'Selected, Unselected, Focused', specStatus: 'Cataloged' },
  { name: 'Tabs & Segmented', wave: 'Wave 3', classification: 'Adapted', variants: '8 · BOOLEAN icon', states: 'Default, Selected, Pressed, Focused, Disabled', specStatus: 'Cataloged' },
  { name: 'List Item', wave: 'Wave 3', classification: 'Adapted', variants: '8 (was 36) · BOOLEAN slots', states: 'Default, Pressed, Focused, Selected, Disabled', specStatus: 'Cataloged' },
  { name: 'Slider & Seekbar', wave: 'Wave 3', classification: 'Shared', variants: '8 + gesture exclusion', states: 'Default, Dragging, Focused, Disabled', specStatus: 'Cataloged' },
  { name: 'Card / Avatar / Empty', wave: 'Wave 3', classification: 'Shared', variants: '3 surfaces + slot composition', states: 'Resting, Pressed, Loading', specStatus: 'Cataloged' },
];

export interface AdrEntry {
  id: string;
  kind: 'ADR' | 'Lesson Learned';
  title: string;
  summary: string;
  guardrail: string;
  verification: string;
}

export const GOVERNANCE_LOG: AdrEntry[] = [
  { id: 'ADR-001', kind: 'ADR', title: 'Selective Cross-Platform Parity (Approach 3)', summary: 'Share semantic token names and component contracts across Android and iOS while allowing <= 2pt type delta and OS-native scaling/navigation.', guardrail: 'Tag every component Shared, Adapted, or Native.', verification: '01-platform-standards/m3-vs-hig-mapping.md' },
  { id: 'ADR-002', kind: 'ADR', title: 'Two-Tier Token Architecture & Curtis >= 3 Guardrail', summary: 'Maintain Global -> Theme (max alias depth 2). Defer 3rd component-token tier until >= 3 components share the same custom value.', guardrail: 'Components bind Theme tokens only.', verification: 'verify-tokens.ps1' },
  { id: 'ADR-003', kind: 'ADR', title: 'Decouple Platform Axis from Figma Typography Modes', summary: 'Keep Figma Typography modes for scale/brand (<= 4/10 modes) and resolve Android vs. iOS via Code Syntax and DTCG Resolver.', guardrail: 'Max 4 modes in Figma Typography collection.', verification: 'figma-pre-release-audit.js' },
  { id: 'ADR-004', kind: 'ADR', title: 'Unified 48x48 Minimum Touch Target', summary: 'Adopt 48dp / 48pt minimum hit target across both OSes (exceeding HIG 44pt floor), with 56x56 optional outdoor preset.', guardrail: 'target-min = 48px on all interactive controls.', verification: 'On-device & UI target overlay check' },
  { id: 'ADR-005', kind: 'ADR', title: 'Solid Disabled Tokens Instead of Opacity Hacks', summary: 'Use explicit solid surface-disabled + on-surface-disabled tokens instead of 38%/50% layer opacity.', guardrail: 'Zero opacity-based disabled states.', verification: '04-tokens/tokens.json' },
  { id: 'LL-001', kind: 'Lesson Learned', title: 'Text Clips Under 200% / AX5 Scaling', summary: 'Fixed container heights (height: 48dp) clipped wrapped labels when users enabled 200% or AX5 font scale.', guardrail: 'Mandate Hug + minHeight on all text-bearing containers.', verification: 'Live Scaling Sandbox + Device QA' },
  { id: 'LL-002', kind: 'Lesson Learned', title: 'Composited Pressed States Failed WCAG 1.4.11', summary: 'Resting color pairs passed contrast checks while 10% pressed overlays dropped below thresholds on elevated surfaces.', guardrail: 'Verify alpha-composited state layers in pre-release script.', verification: 'verify-tokens.ps1 (50/50 pairs)' },
  { id: 'LL-003', kind: 'Lesson Learned', title: 'Cartesian Product Variant Explosion in Figma', summary: 'Modeling binary icon/label toggles as VARIANT axes inflated sets to 32-36 variants and slowed down files.', guardrail: 'Use BOOLEAN for toggles and INSTANCE_SWAP for icons.', verification: 'figma-pre-release-audit.js (>20 warning)' },
  { id: 'LL-004', kind: 'Lesson Learned', title: 'Unpublished DS Stuck Inside Product Screen File', summary: 'Design system could not scale to a second app because collections were unpublished inside a >115k-node screen file.', guardrail: 'Separate standalone Figma Library files & publish 100%.', verification: 'Library publish gate' },
];
