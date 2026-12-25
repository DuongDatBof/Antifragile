import { AfTable } from './AfTable';

type BlockStatus = 'required' | 'optional' | 'brand';

interface BlockSpec {
  slot: string;
  status: BlockStatus;
  meaning: string;
  role: string;
  examples: string;
}

const TIER1_BLOCKS: BlockSpec[] = [
  {
    slot: 'FAMILY',
    status: 'required',
    meaning: 'Base color hue pool in the primitive palette.',
    role: 'Groups tonal stops that share the same hue without UI meaning.',
    examples: 'neutral, blue, slate, teal, red, amber, green, cyan, purple, magenta, orange, indigo, lime',
  },
  {
    slot: 'TONE',
    status: 'required',
    meaning: 'Perceptual lightness stop from 0 (black) to 100 (white).',
    role: 'Predicts WCAG contrast directly from tone difference.',
    examples: '0, 4, 6, 10, 30, 40, 80, 90, 98, 100',
  },
];

const TIER2_SEMANTIC_BLOCKS: BlockSpec[] = [
  {
    slot: 'FOREGROUND',
    status: 'optional',
    meaning: 'Text, icon, or glyph placed on top of a matching fill.',
    role: 'Pairs every foreground explicitly with its container role.',
    examples: 'on- (on-surface, on-primary, on-error-container)',
  },
  {
    slot: 'ROLE',
    status: 'required',
    meaning: 'Functional purpose of the color in the interface.',
    role: 'Keeps names independent from Light/Dark mode and physical hue.',
    examples: 'surface, primary, secondary, tertiary, error, warning, success, info, outline, selected, decorative-<hue>',
  },
  {
    slot: 'LAYER',
    status: 'optional',
    meaning: 'Tonal container fill behind grouped content or tonal actions.',
    role: 'Separates subtle tonal fills from high-emphasis solid fills.',
    examples: '-container (primary-container, surface-container, error-container)',
  },
  {
    slot: 'EMPHASIS',
    status: 'optional',
    meaning: 'Relative hierarchy, elevation step, or text prominence.',
    role: 'Shows depth in Dark mode and separates primary from secondary copy.',
    examples: '-lowest, -low, -high, -highest, -variant, -muted',
  },
  {
    slot: 'STATE',
    status: 'optional',
    meaning: 'Explicit interactive or availability state.',
    role: 'Uses solid contrast-verified tokens per state.',
    examples: '-hovered, -pressed, -disabled (primary-pressed, surface-hovered, outline-disabled)',
  },
];

const TIER2_BRAND_BLOCKS: BlockSpec[] = [
  {
    slot: 'NAMESPACE',
    status: 'brand',
    meaning: 'Isolated boundary for swappable project identity tokens.',
    role: 'Keeps decorative brand hues separate from functional status roles.',
    examples: 'brand, on-brand',
  },
  {
    slot: 'VARIANT',
    status: 'brand',
    meaning: 'Visual weight of the brand accent (~5% screen budget).',
    role: 'Balances logos, hero highlights, and tinted badges across modes.',
    examples: 'default, deep, subtle',
  },
];

function FormulaBlock({ slot, status }: { slot: string; status: BlockStatus }) {
  const stylesByStatus: Record<
    BlockStatus,
    { bg: string; fg: string; tag: string; tagBg: string; tagFg: string }
  > = {
    required: {
      bg: 'var(--af-surface-container-highest)',
      fg: 'var(--af-on-surface)',
      tag: 'Required',
      tagBg: 'var(--af-inverse-surface)',
      tagFg: 'var(--af-inverse-on-surface)',
    },
    optional: {
      bg: 'var(--af-surface-container)',
      fg: 'var(--af-on-surface)',
      tag: 'Optional',
      tagBg: 'var(--af-surface-container-lowest)',
      tagFg: 'var(--af-on-surface-variant)',
    },
    brand: {
      bg: 'var(--af-surface-container-high)',
      fg: 'var(--af-on-surface)',
      tag: 'Brand',
      tagBg: 'var(--af-surface-container-lowest)',
      tagFg: 'var(--af-on-surface)',
    },
  };

  const s = stylesByStatus[status];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        minWidth: '116px',
        height: '68px',
        padding: '12px 16px',
        borderRadius: 'var(--af-corner-medium, 12px)',
        border: 'none',
        background: s.bg,
        color: s.fg,
        textAlign: 'center',
        flex: '1 1 116px',
        maxWidth: '176px',
      }}
    >
      <span
        style={{
          fontSize: '11px',
          fontWeight: 600,
          lineHeight: 1,
          padding: '4px 8px',
          borderRadius: '9999px',
          background: s.tagBg,
          color: s.tagFg,
        }}
      >
        {s.tag}
      </span>
      <span
        style={{
          fontSize: '13px',
          fontWeight: 700,
          letterSpacing: '0.04em',
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
          color: s.fg,
        }}
      >
        {slot}
      </span>
    </div>
  );
}

function Connector({ symbol = '+' }: { symbol?: string }) {
  return (
    <span aria-hidden="true" className="af-connector">
      {symbol}
    </span>
  );
}

function BlockDescriptions({ blocks }: { blocks: BlockSpec[] }) {
  return (
    <AfTable className="af-diagram-table">
      <thead>
        <tr>
          <th style={{ width: '160px' }}>Slot</th>
          <th>Meaning &amp; Role</th>
          <th>Examples</th>
        </tr>
      </thead>
      <tbody>
        {blocks.map((b) => (
          <tr key={b.slot}>
            <td>
              <strong style={{ display: 'block', fontSize: '13px', letterSpacing: '0.04em' }}>{b.slot}</strong>
              <span className="af-text-meta">
                {b.status === 'optional' ? 'Optional' : b.status === 'brand' ? 'Brand' : 'Required'}
              </span>
            </td>
            <td>{b.meaning} {b.role}</td>
            <td><span className="af-code">{b.examples}</span></td>
          </tr>
        ))}
      </tbody>
    </AfTable>
  );
}

export function TokenFormulaDiagram() {
  return (
    <div className="af-diagram-stack">
      {/* Legend */}
      <div className="af-text-secondary" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12px', marginBottom: '-16px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: 14, height: 14, borderRadius: 4, background: 'var(--af-surface-container-highest)' }} />
          Required block
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: 14, height: 14, borderRadius: 4, background: 'var(--af-surface-container)' }} />
          Optional block
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: 14, height: 14, borderRadius: 4, background: 'var(--af-surface-container-high)' }} />
          Isolated brand block
        </span>
      </div>

      {/* Tier 1: Global Primitive */}
      <section>
        <div className="af-diagram-head">
          <h3 className="af-h3">Tier 1 · Global Primitive Formula</h3>
          <span className="af-text-meta">Raw palette pool · never bound directly to UI</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <FormulaBlock slot="FAMILY" status="required" />
          <Connector symbol="-" />
          <FormulaBlock slot="TONE" status="required" />
        </div>
        <BlockDescriptions blocks={TIER1_BLOCKS} />
      </section>

      {/* Tier 2: Semantic Color */}
      <section>
        <div className="af-diagram-head">
          <h3 className="af-h3">Tier 2 · Semantic Color Formula (MD3 Style)</h3>
          <span className="af-text-meta">Consumed by Figma components, Android Compose &amp; iOS SwiftUI</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <FormulaBlock slot="FOREGROUND" status="optional" />
          <Connector symbol="+" />
          <FormulaBlock slot="ROLE" status="required" />
          <Connector symbol="+" />
          <FormulaBlock slot="LAYER" status="optional" />
          <Connector symbol="+" />
          <FormulaBlock slot="EMPHASIS" status="optional" />
          <Connector symbol="+" />
          <FormulaBlock slot="STATE" status="optional" />
        </div>
        <BlockDescriptions blocks={TIER2_SEMANTIC_BLOCKS} />
      </section>

      {/* Tier 2: Isolated Brand */}
      <section>
        <div className="af-diagram-head">
          <h3 className="af-h3">Tier 2 · Isolated Brand Formula</h3>
          <span className="af-text-meta">Swappable per project · ~5% screen budget</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <FormulaBlock slot="NAMESPACE" status="brand" />
          <Connector symbol="-" />
          <FormulaBlock slot="VARIANT" status="brand" />
        </div>
        <BlockDescriptions blocks={TIER2_BRAND_BLOCKS} />
      </section>
    </div>
  );
}

interface FlowLine {
  prefix?: string;
  token: string;
  suffix?: string;
}

interface FlowRow {
  domain: string;
  tier1: FlowLine[];
  tier2: FlowLine[];
  resolvedTitle: string;
  resolved: FlowLine[];
}

const FLOW_ROWS: FlowRow[] = [
  {
    domain: 'Color (Mode Switch)',
    tier1: [
      { token: 'global.color.neutral-98', suffix: '#F8F9FB' },
      { token: 'global.color.neutral-6', suffix: '#0E1116' },
    ],
    tier2: [
      { token: 'surface' },
      { token: 'AfTheme.colors.surface' },
    ],
    resolvedTitle: '3. Resolved per Theme Mode',
    resolved: [
      { prefix: 'Light →', token: 'neutral-98' },
      { prefix: 'Dark →', token: 'neutral-6' },
    ],
  },
  {
    domain: 'Typography (OS Switch)',
    tier1: [
      { token: 'global.typography.font-size.16', suffix: 'Android' },
      { token: 'global.typography.font-size.17', suffix: 'iOS' },
    ],
    tier2: [
      { token: 'body-large' },
      { token: 'AfTypography.bodyLarge' },
    ],
    resolvedTitle: '3. Resolved per Native OS',
    resolved: [
      { prefix: 'Android →', token: '16sp', suffix: 'Roboto' },
      { prefix: 'iOS →', token: '17pt', suffix: 'SF Pro Text' },
    ],
  },
];

export function TwoTierFlowDiagram() {
  return (
    <div className="af-diagram-stack">
      {FLOW_ROWS.map((r) => (
        <section key={r.domain}>
          <div className="af-diagram-head">
            <h3 className="af-h3">{r.domain}</h3>
          </div>
          <div className="af-flow-row">
            <div className="af-flow-step" style={{ background: 'var(--af-surface-container)' }}>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                1. Tier 1 · Global Primitives
              </div>
              {r.tier1.map((l) => (
                <div key={l.token} className="af-flow-line">
                  <span className="af-code" style={{ background: 'var(--af-surface-container-lowest)' }}>{l.token}</span>
                  {l.suffix && <span>{l.suffix}</span>}
                </div>
              ))}
            </div>

            <div className="af-flow-arrow">
              <Connector symbol="→" />
            </div>

            <div className="af-flow-step" style={{ background: 'var(--af-surface-container-highest)' }}>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                2. Tier 2 · Semantic Alias
              </div>
              {r.tier2.map((l) => (
                <div key={l.token} className="af-flow-line">
                  <span className="af-code" style={{ background: 'var(--af-surface-container-lowest)' }}>{l.token}</span>
                </div>
              ))}
            </div>

            <div className="af-flow-arrow">
              <Connector symbol="→" />
            </div>

            <div className="af-flow-step" style={{ background: 'var(--af-surface-container-high)' }}>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                {r.resolvedTitle}
              </div>
              {r.resolved.map((l) => (
                <div key={`${l.prefix}-${l.token}`} className="af-flow-line">
                  {l.prefix && <strong>{l.prefix}</strong>}
                  <span className="af-code" style={{ background: 'var(--af-surface-container-lowest)' }}>{l.token}</span>
                  {l.suffix && <span>{l.suffix}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
