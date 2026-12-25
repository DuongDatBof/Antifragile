import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Shared Semantics, Native Craft',
    summary:
      'Keep task flow and role names identical across apps and websites while respecting native Android, iOS, and web navigation, alerts, and sheets.',
  },
  {
    num: '02',
    title: 'Subtractive Clarity & Affordance',
    summary:
      'Build hierarchy with type scale, spacing, and tonal surfaces; cap decorative brand accents around 5% of screen area.',
  },
  {
    num: '03',
    title: 'Smart Defaults & Safe Recovery',
    summary:
      'Pre-select sensible defaults, confirm state changes immediately, and pair destructive actions with undo or explicit confirmation.',
  },
  {
    num: '04',
    title: 'Antifragile Through Real Friction',
    summary:
      'Test against real scaling, contrast, and platform drift, then turn every logged lesson into a reusable guardrail.',
  },
  {
    num: '05',
    title: 'Accessibility Built In',
    summary:
      'Encode contrast pairs, 48×48 targets, flexible heights, and Reduce Motion support into tokens and base components.',
  },
  {
    num: '06',
    title: 'Lean Combinatorics, High Reuse',
    summary:
      'Prefer boolean toggles and instance swaps over large variant matrices; reuse core patterns before adding custom controls.',
  },
];

const TONE_SPECTRUM = [
  {
    context: 'Routine Navigation & Labels',
    state: 'Focused, scanning',
    tone: 'Neutral, concise',
    example: 'Account settings · Save changes',
  },
  {
    context: 'Success & Confirmation',
    state: 'Relieved, moving on',
    tone: 'Brief, reassuring',
    example: 'Changes saved · Photo uploaded',
  },
  {
    context: 'Empty State',
    state: 'Needs direction',
    tone: 'Helpful, direct',
    example: 'No saved items yet. Bookmark items to find them here.',
  },
  {
    context: 'Validation & System Errors',
    state: 'Blocked, frustrated',
    tone: 'Empathetic, constructive',
    example: 'Enter a valid email address. · Connection lost. Retry when online.',
  },
  {
    context: 'Destructive Confirmation',
    state: 'High stakes',
    tone: 'Serious, explicit',
    example: 'Delete 3 photos? This action cannot be undone.',
  },
];

const MICROCOPY_RULES = [
  {
    component: 'Action Buttons',
    good: 'Save changes · Delete draft',
    bad: 'Submit · Yes / No · Click here',
    rule: 'Name the exact verb and object; keep labels to 1–3 words.',
  },
  {
    component: 'Input & System Errors',
    good: 'Password must be at least 8 characters.',
    bad: 'Invalid input (ERR_402).',
    rule: 'State what failed and how to fix it in up to 2 short lines; pair with an error icon.',
  },
  {
    component: 'Destructive Dialogs',
    good: 'Title: Delete 3 items? · Actions: Cancel, Delete',
    bad: 'Title: Are you sure? · Actions: No, Yes',
    rule: 'State the exact impact and item count; match the confirm button verb to the title.',
  },
  {
    component: 'Empty States',
    good: 'No downloads yet + Browse library',
    bad: 'Nothing here.',
    rule: 'Explain why the view is empty and offer one primary next action.',
  },
  {
    component: 'Snackbars & Toasts',
    good: 'Item archived + Undo',
    bad: 'Your item has been successfully moved to the archive folder.',
    rule: 'Fit on 1–2 short lines; keep actions single-word (Undo, Retry, View).',
  },
];

const UI_TERMINOLOGY = [
  {
    preferred: 'Sign in / Sign out',
    avoid: 'Log in / Login / Log out',
    note: 'Use Sign in as a verb for actions and Sign-in only as a modifier.',
  },
  {
    preferred: 'Delete',
    avoid: 'Erase, Trash, Remove (when permanent)',
    note: 'Use Delete for permanent destruction; use Remove when detaching an item from a group while keeping the underlying object.',
  },
  {
    preferred: 'Cancel',
    avoid: 'Abort, Nevermind',
    note: 'Use Cancel to discard an in-progress flow; use Close or Done to dismiss read-only sheets.',
  },
  {
    preferred: 'Retry',
    avoid: 'Try again later (on buttons)',
    note: 'Short, scannable button label for failed network or sync actions.',
  },
  {
    preferred: 'Settings',
    avoid: 'Preferences, Options, Config',
    note: 'Standard label for app-level configuration on both Android and iOS.',
  },
  {
    preferred: 'Select',
    avoid: 'Choose, Pick',
    note: 'Consistent verb for dropdowns, radio groups, and multi-select lists.',
  },
];

const SHARED_GLOSSARY = [
  { af: 'Top App Bar', android: 'TopAppBar / CenterAlignedTopAppBar', ios: 'NavigationStack + .navigationTitle', scope: 'Adapted' },
  { af: 'Bottom Navigation', android: 'NavigationBar', ios: 'TabView (Tab Bar)', scope: 'Native' },
  { af: 'Bottom Sheet', android: 'ModalBottomSheet', ios: '.sheet() + .presentationDetents', scope: 'Adapted' },
  { af: 'Dialog / Alert', android: 'AlertDialog / AfDialog', ios: '.alert() / AfDialog', scope: 'Adapted' },
  { af: 'Text Field', android: 'OutlinedTextField', ios: 'TextField + custom container', scope: 'Adapted' },
  { af: 'Switch', android: 'Switch', ios: 'Toggle', scope: 'Adapted' },
  { af: 'Snackbar / Toast', android: 'SnackbarHost', ios: 'Custom overlay toast banner', scope: 'Shared' },
  { af: 'Chip', android: 'FilterChip / AssistChip', ios: 'Custom pill toggle / button', scope: 'Adapted' },
  { af: 'Touch Target', android: '48dp minimum hit box', ios: '48pt unified hit box (exceeds 44pt HIG)', scope: 'Shared' },
];

export function DesignLanguageGuidePage() {
  const [termTab, setTermTab] = useState<'ui' | 'glossary'>('ui');

  return (
    <div>
      <p className="af-eyebrow">GET STARTED · DESIGN LANGUAGE</p>
      <h1 className="af-h1">Design Language</h1>
      <p className="af-lead">
        Defines system scope, principles, tone, copy standards, and shared glossary for Android, iOS, and the web.
      </p>

      <h2 id="vision-non-goals" className="af-h2">Vision &amp; Non-Goals</h2>
      <p>
        Plug in a <span className="af-code">brand/*</span> layer for each project while keeping semantic roles, component behavior,
        and accessibility baselines unchanged.
      </p>
      <h3 className="af-h3">Explicit Non-Goals</h3>
      <ul>
        <li><strong>No forced pixel identity:</strong> Android, iOS, and the web keep native type scaling, ergonomics, and navigation.</li>
        <li><strong>No bespoke art-directed creative sites:</strong> Experimental layouts, heavy brand expression, or complex creative motion sit outside core scope (see Trade-offs in Introduction).</li>
        <li><strong>No brand-status coupling:</strong> Functional roles stay independent from <span className="af-code">brand/*</span>.</li>
      </ul>

      <h2 id="principles" className="af-h2">Core Design Principles</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {PRINCIPLES.map((p) => (
          <AfCard key={p.num} noMargin>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="af-code">{p.num}</span>
              <strong style={{ color: 'var(--af-on-surface)' }}>{p.title}</strong>
            </div>
            <p>{p.summary}</p>
          </AfCard>
        ))}
      </div>

      <h2 id="voice-tone" className="af-h2">Voice &amp; Tone</h2>
      <p>
        Default UI copy stays <strong>Clear, Calm, and Practical</strong> so any product domain can inherit it safely. Voice stays
        constant across the app while tone adjusts to what the person is experiencing.
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Context</th>
            <th>User State</th>
            <th>Tone Adjustment</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          {TONE_SPECTRUM.map((row) => (
            <tr key={row.context}>
              <td><strong>{row.context}</strong></td>
              <td>{row.state}</td>
              <td>{row.tone}</td>
              <td><span className="af-code">{row.example}</span></td>
            </tr>
          ))}
        </tbody>
      </AfTable>

      <h2 id="writing-microcopy" className="af-h2">Writing &amp; Microcopy Guidelines</h2>
      <ul>
        <li>
          <strong>Unified Sentence case (Android &amp; iOS):</strong> Capitalize only the first word and proper nouns across
          screen titles, tabs, buttons, labels, and dialogs (<span className="af-code">Save changes</span>,{' '}
          <span className="af-code">Notification settings</span>).
        </li>
        <li>
          <strong>Punctuation:</strong> Omit trailing periods on buttons, tabs, chips, and single-sentence tooltips. Use periods
          on multi-sentence helper or dialog text. Never use exclamation marks in functional UI copy.
        </li>
        <li>
          <strong>Active voice &amp; numerals:</strong> Lead actions with a concrete verb (<span className="af-code">Save</span>,{' '}
          <span className="af-code">Retry</span>). Use numerals (<span className="af-code">3 items</span>) and OS locale formatters
          for dates and currencies.
        </li>
      </ul>

      <AfTable>
        <thead>
          <tr>
            <th>Component</th>
            <th>Do</th>
            <th>Don&apos;t</th>
            <th>Rule</th>
          </tr>
        </thead>
        <tbody>
          {MICROCOPY_RULES.map((m) => (
            <tr key={m.component}>
              <td><strong>{m.component}</strong></td>
              <td className="af-cell-do">{m.good}</td>
              <td className="af-cell-dont">{m.bad}</td>
              <td>{m.rule}</td>
            </tr>
          ))}
        </tbody>
      </AfTable>

      <h2 id="terminology" className="af-h2">Terminology &amp; Shared Glossary</h2>
      <div className="af-segmented" role="group" aria-label="Terminology table view" style={{ marginBottom: '12px' }}>
        <button type="button" className={`af-seg-btn ${termTab === 'ui' ? 'active' : ''}`} onClick={() => setTermTab('ui')}>
          Product UI Terms
        </button>
        <button type="button" className={`af-seg-btn ${termTab === 'glossary' ? 'active' : ''}`} onClick={() => setTermTab('glossary')}>
          Designer ↔ Android ↔ iOS Glossary
        </button>
      </div>

      {termTab === 'ui' ? (
        <AfTable>
          <thead>
            <tr>
              <th>Preferred Term</th>
              <th>Avoid</th>
              <th>Usage Distinction</th>
            </tr>
          </thead>
          <tbody>
            {UI_TERMINOLOGY.map((t) => (
              <tr key={t.preferred}>
                <td><strong>{t.preferred}</strong></td>
                <td><span className="af-code">{t.avoid}</span></td>
                <td>{t.note}</td>
              </tr>
            ))}
          </tbody>
        </AfTable>
      ) : (
        <AfTable>
          <thead>
            <tr>
              <th>Antifragile Term</th>
              <th>Android (M3 / Compose)</th>
              <th>iOS (HIG / SwiftUI)</th>
              <th>Scope</th>
            </tr>
          </thead>
          <tbody>
            {SHARED_GLOSSARY.map((g) => (
              <tr key={g.af}>
                <td><strong>{g.af}</strong></td>
                <td><span className="af-code">{g.android}</span></td>
                <td><span className="af-code">{g.ios}</span></td>
                <td><span className="af-code">{g.scope}</span></td>
              </tr>
            ))}
          </tbody>
        </AfTable>
      )}

      <h2 id="brand-assets" className="af-h2">Brand Assets &amp; Multi-Brand Frame</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <AfCard noMargin>
          <strong className="af-card-title">Swappable brand/* Layer</strong>
          <p>
            Keep brand colors inside <span className="af-code">brand-default</span>, <span className="af-code">brand-deep</span>,
            and <span className="af-code">brand-subtle</span>. Cap decorative brand accents at roughly 5% of visible screen area.
          </p>
        </AfCard>
        <AfCard noMargin>
          <strong className="af-card-title">Logo &amp; Mark Rules</strong>
          <p>
            Keep clearspace at <span className="af-code">≥ space-8</span>, icon mark min size <span className="af-code">24dp/24pt</span>,
            and wordmark min width <span className="af-code">80dp/80pt</span>. Supply dedicated Light and Dark monochrome assets;
            never stretch or recolor marks with status tokens.
          </p>
        </AfCard>
        <AfCard noMargin>
          <strong className="af-card-title">Imagery &amp; Illustrations</strong>
          <p>
            Standardize containers to <span className="af-code">16:9</span>, <span className="af-code">4:3</span>, and{' '}
            <span className="af-code">1:1</span>. Back overlaid text with <span className="af-code">scrim</span> (≥ 4.5:1). Build
            empty-state illustrations from neutral surface tokens plus at most one <span className="af-code">brand-default</span> accent.
          </p>
        </AfCard>
      </div>

      <h2 id="a11y-i18n" className="af-h2">Internationalization &amp; RTL Guardrails</h2>
      <p>
        Accessibility contrast, focus, scaling, and touch-target thresholds live on the <strong>Accessibility</strong> page.
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Dimension</th>
            <th>Locked Baseline</th>
            <th>Extension / Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Locales &amp; Wrapping</strong></td>
            <td>EN + KO system font stacks (Roboto / Noto Sans KR · SF Pro / Apple SD Gothic Neo)</td>
            <td>Reserve ≥ 30% expansion room; keep 1.5× body line-height</td>
          </tr>
          <tr>
            <td><strong>RTL &amp; Formatting</strong></td>
            <td>Logical start/end padding; OS locale date and currency formatters</td>
            <td>Mirror directional arrows and chevrons; keep checkmarks and media controls unmirrored</td>
          </tr>
        </tbody>
      </AfTable>
    </div>
  );
}
