import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';
import { runBrowserContrastAudit, ThemeMode } from '../tokens/tokenEngine';

const CONTRAST_CHECKLIST = [
  { id: 'c1', code: 'C1', label: 'Normal text and input placeholders reach ≥ 4.5:1 against their actual surface.' },
  { id: 'c2', code: 'C2–C3', label: 'Large text, meaningful icons, control borders, and focus rings reach ≥ 3.0:1.' },
  { id: 'c3', code: 'LL-002', label: 'Hover and pressed states maintain required contrast after compositing.' },
  { id: 'c4', code: 'C5', label: 'Text over photos or video uses a scrim tested on both white and black worst-case bases.' },
  { id: 'c5', code: 'C6', label: 'Error, status, and selected states pair color with an icon, shape, or text label.' },
  { id: 'c6', code: 'Modes', label: 'Light and Dark themes are audited independently with computed contrast ratios.' },
];

const MARKDOWN_MATRIX_TEMPLATE = `| Foreground Role | Background Surface | Category | Ratio | Min Threshold | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| \`on-surface\` | \`surface\` | Normal text | _:1 | ≥ 4.5:1 | Pass / Fail |
| \`on-surface-variant\` | \`surface-container-low\` | Secondary label | _:1 | ≥ 4.5:1 | Pass / Fail |
| \`outline\` | \`surface\` | Control border | _:1 | ≥ 3.0:1 | Pass / Fail |
| \`focus-ring\` | \`surface\` | Keyboard focus | _:1 | ≥ 3.0:1 | Pass / Fail |
| \`on-primary\` | \`primary\` / \`primary-pressed\` | Action + Pressed | _:1 | ≥ 4.5:1 | Pass / Fail |
| \`on-error-container\` | \`error-container\` | Status feedback | _:1 | ≥ 4.5:1 | Pass / Fail |`;

const ANNOTATION_STAMPS = [
  {
    step: '01',
    title: 'Reading Order',
    sample: '1 → 2 → 3',
    bg: 'var(--af-primary-container)',
    fg: 'var(--af-on-primary-container)',
    designer: 'Number complex screens to lock swipe and focus traversal.',
    output: 'Logical screen-reader and keyboard order',
  },
  {
    step: '02',
    title: 'Role & Name',
    sample: 'Button · Save',
    bg: 'var(--af-surface-container-highest)',
    fg: 'var(--af-on-surface)',
    designer: 'Specify role and short label without repeating the word "button".',
    output: 'Native role/trait and accessible label',
  },
  {
    step: '03',
    title: 'Heading Level',
    sample: 'H1 / H2 / H3',
    bg: 'var(--af-tertiary-container)',
    fg: 'var(--af-on-tertiary-container)',
    designer: 'Tag screen and section titles so assistive users jump quickly.',
    output: 'Semantic heading trait',
  },
  {
    step: '04',
    title: 'Key States',
    sample: 'Focus · Error',
    bg: 'var(--af-error-container)',
    fg: 'var(--af-on-error-container)',
    designer: 'Include Focused, Error, Selected, and Disabled frames.',
    output: 'Verified ≥ 3:1 focus ring and non-color cues',
  },
];

export function AccessibilityPage({ mode }: { mode: ThemeMode }) {
  const [filterKind, setFilterKind] = useState<'All' | 'Resting' | 'Composited 10% Pressed'>('All');
  const [showTemplateMatrix, setShowTemplateMatrix] = useState(false);
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const auditRows = runBrowserContrastAudit(mode);
  const filtered = auditRows.filter((r) => filterKind === 'All' || r.kind === filterKind);
  const passCount = auditRows.filter((r) => r.passAA).length;
  const checkedCount = Object.values(checkedIds).filter(Boolean).length;

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyMarkdownTemplate = () => {
    void navigator.clipboard.writeText(MARKDOWN_MATRIX_TEMPLATE);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 1400);
  };

  return (
    <div>
      <p className="af-eyebrow">FOUNDATIONS · ACCESSIBILITY</p>
      <h1 className="af-h1">Accessibility &amp; Focus Standards</h1>
      <p className="af-lead">
        WCAG 2.2 A/AA and KWCAG 2.2 compliance lives directly inside token contrast pairs, focus indicators, dynamic text
        scaling, and screen-reader behavior across Android and iOS.
      </p>

      <h2 id="a11y-standards" className="af-h2">Locked Verification Thresholds</h2>
      <p>
        All color pairs pass unrounded WCAG 2.2 contrast checks on resting and pressed states.
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Category</th>
            <th>Locked Minimum</th>
            <th>Cross-Platform Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Normal Text</strong></td>
            <td><strong>≥ 4.5:1</strong> (unrounded)</td>
            <td>Verified on resting surfaces and after compositing 10% pressed/focus overlays.</td>
          </tr>
          <tr>
            <td><strong>Large Text &amp; Non-Text UI</strong></td>
            <td><strong>≥ 3.0:1</strong> (unrounded)</td>
            <td>Large text uses ≥ 24pt/sp regular or ≥ 19pt/sp bold; applies to icons, <span className="af-code">outline</span>, and <span className="af-code">focus-ring</span>.</td>
          </tr>
          <tr>
            <td><strong>Disabled Controls</strong></td>
            <td><strong>3.0–4.0:1</strong> text · <strong>1.1–1.3:1</strong> fill</td>
            <td>Solid neutral tokens (<span className="af-code">surface-disabled</span> / <span className="af-code">on-surface-disabled</span>) satisfy Apple Sufficient Contrast.</td>
          </tr>
          <tr>
            <td><strong>Outdoor / High-Glare Preset</strong></td>
            <td><strong>≥ 7.0:1</strong> key text · <strong>56dp/pt</strong> targets</td>
            <td>Opt-in preset for sunlit or gloved mobile workflows.</td>
          </tr>
        </tbody>
      </AfTable>

      <h2 id="contrast-matrix" className="af-h2">Color Contrast Workflow &amp; Verification Template</h2>
      <p>
        Follow four practical steps to assemble an accessible color palette and verify every pair before handoff:
      </p>
      <ol>
        <li><strong>Pair by UI role:</strong> Match text, icon, and border roles directly against their real surfaces.</li>
        <li><strong>Verify thresholds in context:</strong> Confirm ≥ 4.5:1 for body text and placeholders, ≥ 3.0:1 for borders, icons, and focus rings (≥ 7.0:1 for outdoor critical cues).</li>
        <li><strong>Check states, scrims, and color vision:</strong> Test hover/pressed states, worst-case white/black bases under scrims, and grayscale legibility.</li>
        <li><strong>Audit Light and Dark independently:</strong> Record both themes separately in the contrast matrix using computed ratios.</li>
      </ol>

      <AfCard>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <strong className="af-card-title">
            Pre-Handoff Color Checklist ({checkedCount}/{CONTRAST_CHECKLIST.length})
          </strong>
          {checkedCount > 0 && (
            <button type="button" className="af-chip-btn af-copy-btn" onClick={() => setCheckedIds({})}>
              Reset
            </button>
          )}
        </div>
        <div className="af-checklist">
          {CONTRAST_CHECKLIST.map((item) => (
            <label key={item.id} className="af-check-row">
              <input
                type="checkbox"
                checked={Boolean(checkedIds[item.id])}
                onChange={() => toggleCheck(item.id)}
              />
              <span>
                <span className="af-code" style={{ marginRight: '8px' }}>{item.code}</span>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </AfCard>

      <AfCard style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <strong className="af-card-title" style={{ marginBottom: '4px' }}>
            Sample Contrast Matrix Template ({mode.toUpperCase()})
          </strong>
          <span className="af-text-meta">
            Antifragile reference: {passCount}/{auditRows.length} pairs pass WCAG 2.2 AA (resting + 10% pressed).
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button type="button" className="af-chip-btn" onClick={copyMarkdownTemplate}>
            {copiedTemplate ? 'Copied Markdown Template' : 'Copy Markdown Template'}
          </button>
          <button
            type="button"
            className={`af-chip-btn ${showTemplateMatrix ? 'active' : ''}`}
            aria-expanded={showTemplateMatrix}
            onClick={() => setShowTemplateMatrix((v) => !v)}
          >
            {showTemplateMatrix ? 'Hide Sample Matrix' : `Show Sample Matrix (${auditRows.length} pairs)`}
          </button>
        </div>
      </AfCard>

      {showTemplateMatrix && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
            <div className="af-segmented" role="group" aria-label="Filter contrast matrix pairs">
              {(['All', 'Resting', 'Composited 10% Pressed'] as const).map((k) => (
                <button key={k} type="button" className={`af-seg-btn ${filterKind === k ? 'active' : ''}`} onClick={() => setFilterKind(k)}>
                  {k}
                </button>
              ))}
            </div>
          </div>

          <AfTable>
            <thead>
              <tr>
                <th>Pair</th>
                <th>Type</th>
                <th>Unrounded Ratio</th>
                <th>Gate</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 28,
                          height: 22,
                          borderRadius: 4,
                          background: r.bgHex,
                          color: r.fgHex,
                          border: '1px solid var(--af-outline-variant)',
                          fontSize: '11px',
                          fontWeight: 700,
                        }}
                      >
                        Aa
                      </span>
                      <div>
                        <div className="af-code">{r.fgToken}</div>
                        <div className="af-text-meta">on {r.bgToken}</div>
                      </div>
                    </div>
                  </td>
                  <td>{r.kind}</td>
                  <td><strong>{r.ratio.toFixed(2)}:1</strong> (min {r.minRatio}:1)</td>
                  <td>
                    <span className={`af-badge ${r.passAA ? 'verified' : 'error'}`}>
                      {r.passAA ? 'Pass AA' : 'Fail'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </AfTable>
        </div>
      )}

      <h2 id="focus-motor" className="af-h2">Focus, Touch &amp; Motor Access</h2>
      <p>
        Text entry uses an internal <strong>Focus Border</strong>; keyboard and assistive navigation use an external{' '}
        <strong>Focus Ring</strong>.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', margin: '16px 0 20px' }}>
        <AfCard noMargin>
          <strong className="af-card-title" style={{ marginBottom: '8px' }}>
            A. Input Focus Border (Typing)
          </strong>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--af-corner-small, 8px)',
              background: 'var(--af-surface)',
              border: '2px solid var(--af-primary)',
              marginBottom: '12px',
              fontSize: '14px',
              color: 'var(--af-on-surface)',
            }}
          >
            Active text input (2dp primary border)
          </div>
          <p>
            Escalates from resting <span className="af-code">outline</span> (1dp) to <span className="af-code">primary</span>{' '}
            (2dp). When both focused and invalid, <span className="af-code">error</span> (2dp) takes precedence.
          </p>
        </AfCard>

        <AfCard noMargin>
          <strong className="af-card-title" style={{ marginBottom: '8px' }}>
            B. Assistive Focus Ring (2dp Offset Gap)
          </strong>
          <div style={{ padding: '6px 0 14px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 20px',
                borderRadius: '9999px',
                background: 'var(--af-primary)',
                color: 'var(--af-on-primary)',
                fontSize: '13px',
                fontWeight: 600,
                outline: '2px solid var(--af-focus-ring)',
                outlineOffset: '2px',
              }}
            >
              Focused primary button
            </span>
          </div>
          <p>
            Uses <span className="af-code">focus-ring</span> (≥ 3:1) with <span className="af-code">stroke-focus</span> (2dp) and
            a <strong>2dp surface gap</strong> so the ring stays clear on filled buttons.
          </p>
        </AfCard>
      </div>

      <ul>
        <li><strong>Focus Visibility &amp; Obstruction (`2.4.7`, `2.4.11`):</strong> Preserve native focus rings and keep focused controls clear of sticky bars, toasts, and keyboards.</li>
        <li><strong>Touch Targets (`2.5.8`):</strong> Keep a unified <span className="af-code">48×48</span> minimum hit area (<span className="af-code">56</span> for outdoor primary actions).</li>
        <li><strong>Gesture Alternatives (`2.5.1`, `2.5.7`):</strong> Pair drag, swipe, or pinch actions (sliders, reorder lists, zoom) with a single-tap button alternative.</li>
      </ul>

      <h2 id="readers-os" className="af-h2">Screen Readers, Scaling &amp; OS Preferences</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', margin: '16px 0 24px' }}>
        <AfCard noMargin>
          <strong className="af-card-title" style={{ marginBottom: '8px' }}>
            Screen Reader Semantics (TalkBack &amp; VoiceOver)
          </strong>
          <ul>
            <li>Give each control a concise accessible name and skip redundant role words such as &ldquo;button&rdquo;.</li>
            <li>Announce dynamic states (Checked, Expanded, Selected, Disabled) programmatically.</li>
            <li>Group related list rows into one focus stop; hide decorative icons from screen readers.</li>
            <li>Pause auto-dismiss timers on toasts and overlays while assistive focus is active.</li>
          </ul>
        </AfCard>

        <AfCard noMargin>
          <strong className="af-card-title" style={{ marginBottom: '8px' }}>
            Scaling &amp; OS Preferences
          </strong>
          <ul>
            <li>Support Android <span className="af-code">0.85×–2.0×</span> and iOS <span className="af-code">xSmall–AX5</span> with flexible <span className="af-code">Hug + minHeight</span> containers.</li>
            <li>Honor <strong>Reduce Motion</strong> with an instant opacity fallback; avoid flashing above 3 times per second.</li>
            <li>Honor <strong>Reduce Transparency</strong> with solid backing surfaces over media and bars.</li>
            <li>Preserve visible borders and hierarchy under <strong>High Contrast</strong> and <strong>Bold Text</strong> modes.</li>
          </ul>
        </AfCard>
      </div>

      <h2 id="figma-handoff" className="af-h2">Figma Accessibility Annotation Handoff</h2>
      <p>
        Add four lightweight annotation stamps on Figma screens and components before handoff so accessibility intent transfers
        cleanly to Android and iOS engineers:
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', margin: '16px 0 20px' }}>
        {ANNOTATION_STAMPS.map((stamp) => (
          <div
            key={stamp.step}
            style={{
              height: '68px',
              padding: '10px 14px',
              borderRadius: 'var(--af-corner-medium, 12px)',
              background: stamp.bg,
              color: stamp.fg,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '4px',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {stamp.step} · {stamp.title}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {stamp.sample}
            </span>
          </div>
        ))}
      </div>

      <AfTable>
        <thead>
          <tr>
            <th>Annotation Stamp</th>
            <th>What Designer Marks</th>
            <th>Android / iOS Output</th>
          </tr>
        </thead>
        <tbody>
          {ANNOTATION_STAMPS.map((stamp) => (
            <tr key={stamp.step}>
              <td><strong>{stamp.title}</strong></td>
              <td>{stamp.designer}</td>
              <td>{stamp.output}</td>
            </tr>
          ))}
        </tbody>
      </AfTable>
    </div>
  );
}
