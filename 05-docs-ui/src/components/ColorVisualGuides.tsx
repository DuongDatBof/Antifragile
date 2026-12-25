import CheckRegular from '@mingcute/react/core-regular/check';
import { useMemo, useState } from 'react';
import { resolveColorHex, ThemeMode } from '../tokens/tokenEngine';
import { AfCard } from './AfCard';
import { AfInfoTip } from './AfInfoTip';

interface RampStop {
  tone: number;
  cssColor: string;
}

interface ZoneSpec {
  id: string;
  label: string;
  range: string;
  swatchHex: string;
  fgHex: string;
  info: string;
}

const UNIFORM_TONES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100] as const;

function buildUniformOklchRamp(chroma: number, hue: number): RampStop[] {
  return UNIFORM_TONES.map((tone) => ({
    tone,
    cssColor: `oklch(${tone}% ${tone === 0 || tone === 100 ? 0 : chroma} ${hue})`,
  }));
}

export function PaletteZoneDiagram({ mode }: { mode: ThemeMode }) {
  const neutralStops = useMemo(() => buildUniformOklchRamp(0.012, 255), []);
  const accentStops = useMemo(() => buildUniformOklchRamp(0.15, 255), []);

  const neutralZones: ZoneSpec[] = mode === 'light'
    ? [
        {
          id: 'n-text',
          label: 'Text / Foreground',
          range: 'Tone 10–40',
          swatchHex: resolveColorHex('light', 'on-surface'),
          fgHex: resolveColorHex('light', 'surface'),
          info: 'Primary text uses Tone 10, secondary labels Tone 30, and muted metadata Tone 40 for ≥ 4.5:1 contrast on light surfaces.',
        },
        {
          id: 'n-border',
          label: 'Borders & Dividers',
          range: 'Tone 50 / 80',
          swatchHex: resolveColorHex('light', 'outline'),
          fgHex: resolveColorHex('light', 'surface'),
          info: 'Use Tone 50 (outline, ≥ 3:1) for interactive input/control borders and Tone 80 (outline-variant) for decorative dividers.',
        },
        {
          id: 'n-surface',
          label: 'Surfaces & Canvas',
          range: 'Tone 90–100',
          swatchHex: resolveColorHex('light', 'surface'),
          fgHex: resolveColorHex('light', 'on-surface'),
          info: 'Covers ~85–90% of the screen. Canvas sits at Tone 98 with containers stepping down 96 → 90.',
        },
      ]
    : [
        {
          id: 'n-surface',
          label: 'Surfaces & Canvas',
          range: 'Tone 4–22',
          swatchHex: resolveColorHex('dark', 'surface'),
          fgHex: resolveColorHex('dark', 'on-surface'),
          info: 'Dark mode keeps canvas at Tone 6 (avoiding pure black) and lifts cards/dialogs via surface steps 10 → 22.',
        },
        {
          id: 'n-border',
          label: 'Borders & Dividers',
          range: 'Tone 30 / 60',
          swatchHex: resolveColorHex('dark', 'outline'),
          fgHex: resolveColorHex('dark', 'surface'),
          info: 'Use Tone 60 (outline, ≥ 3:1) for interactive borders and Tone 30 (outline-variant) for subtle dividers.',
        },
        {
          id: 'n-text',
          label: 'Text / Foreground',
          range: 'Tone 70–95',
          swatchHex: resolveColorHex('dark', 'on-surface'),
          fgHex: resolveColorHex('dark', 'surface'),
          info: 'Primary text uses Tone 95, secondary labels Tone 80, and muted metadata Tone 70 for ≥ 4.5:1 readability on dark.',
        },
      ];

  const accentZones: ZoneSpec[] = mode === 'light'
    ? [
        {
          id: 'a-on',
          label: 'Container Text',
          range: 'Tone 10',
          swatchHex: resolveColorHex('light', 'on-primary-container'),
          fgHex: resolveColorHex('light', 'primary-container'),
          info: 'High-contrast foreground paired on top of Tone 90 tonal containers.',
        },
        {
          id: 'a-solid',
          label: 'Solid Accents (Filled)',
          range: 'Tone 35–40',
          swatchHex: resolveColorHex('light', 'primary'),
          fgHex: resolveColorHex('light', 'on-primary'),
          info: 'Used for primary CTAs and key status indicators (~5–10% of screen area), paired with Tone 100 foreground.',
        },
        {
          id: 'a-tonal',
          label: 'Tonal Containers',
          range: 'Tone 90',
          swatchHex: resolveColorHex('light', 'primary-container'),
          fgHex: resolveColorHex('light', 'on-primary-container'),
          info: 'Medium-emphasis backgrounds for tonal buttons, selected chips, and category tags.',
        },
      ]
    : [
        {
          id: 'a-tonal',
          label: 'Tonal Containers',
          range: 'Tone 20–25',
          swatchHex: resolveColorHex('dark', 'primary-container'),
          fgHex: resolveColorHex('dark', 'on-primary-container'),
          info: 'Dark tonal fills for medium-emphasis actions, selected rows, and non-semantic tags.',
        },
        {
          id: 'a-solid',
          label: 'Solid Accents (Filled)',
          range: 'Tone 80',
          swatchHex: resolveColorHex('dark', 'primary'),
          fgHex: resolveColorHex('dark', 'on-primary'),
          info: 'Lighter accent fill on dark canvases, paired with dark Tone 15–20 foreground text.',
        },
        {
          id: 'a-on',
          label: 'Container Text',
          range: 'Tone 90',
          swatchHex: resolveColorHex('dark', 'on-primary-container'),
          fgHex: resolveColorHex('dark', 'primary-container'),
          info: 'Bright accent foreground paired on top of Tone 20–25 tonal containers.',
        },
      ];

  const renderRampCard = (title: string, tip: string, stops: RampStop[], zones: ZoneSpec[]) => (
    <section>
      <div className="af-diagram-head">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <h3 className="af-h3">{title}</h3>
          <AfInfoTip label={`About ${title}`} content={tip} />
        </div>
        <span className="af-text-meta">{mode.toUpperCase()} zones</span>
      </div>

      <div className="af-ramp-bar" role="img" aria-label={`${title} showing 11 uniform OKLCH steps`}>
        {stops.map((s) => (
          <div
            key={s.tone}
            className="af-ramp-cell"
            style={{ background: s.cssColor }}
            title={`Tone ${s.tone} (${s.cssColor})`}
          >
            <span
              className="af-ramp-tone"
              style={{
                color: s.tone >= 55 ? resolveColorHex('light', 'on-surface') : resolveColorHex('dark', 'on-surface'),
              }}
            >
              {s.tone}
            </span>
          </div>
        ))}
      </div>

      <div className="af-zone-grid">
        {zones.map((z) => (
          <div key={z.id} className="af-zone-item">
            <span className="af-zone-dot" style={{ background: z.swatchHex }} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <strong className="af-card-title" style={{ margin: 0, fontSize: '14px' }}>{z.label}</strong>
                <AfInfoTip label={`Details for ${z.label}`} content={z.info} />
              </div>
              <div className="af-text-meta">{z.range}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="af-diagram-stack">
      {renderRampCard(
        'Neutral Ramp (0 → 100)',
        'All neutral surfaces, borders, and body text come from one balanced ramp so Light and Dark modes invert predictably.',
        neutralStops,
        neutralZones
      )}
      {renderRampCard(
        'Accent Ramp (0 → 100)',
        'Swap the seed hue to generate any brand or status palette while keeping the exact same pick zones for filled actions and tonal containers.',
        accentStops,
        accentZones
      )}
    </div>
  );
}

type MockupStyle = 'filled' | 'tonal' | 'outlined';

interface StateMockup {
  id: string;
  label: string;
  token: string;
  info: string;
}

export function ColorStatesShowcase({ mode }: { mode: ThemeMode }) {
  const [activeStyle, setActiveStyle] = useState<MockupStyle>('filled');

  const states: StateMockup[] = useMemo(() => {
    if (activeStyle === 'tonal') {
      return [
        { id: 'default', label: 'Default', token: 'primary-container', info: 'Resting medium-emphasis tonal fill with high-contrast on-primary-container text.' },
        { id: 'hover', label: 'Hover', token: 'primary-container-hovered', info: 'Solid hover stop for pointer devices while keeping text contrast verified.' },
        { id: 'pressed', label: 'Pressed', token: 'primary-container-pressed', info: 'Deeper solid pressed tone; Compose may pair with native ripple.' },
        { id: 'selected', label: 'Selected', token: 'selected-container', info: 'Persistent active choice (tabs, filter chips, nav items) distinct from press.' },
        { id: 'focus', label: 'Focus', token: 'focus-ring', info: '2px ring (≥ 3:1) offset 2px outside the control for keyboard and assistive focus.' },
        { id: 'disabled', label: 'Disabled', token: 'surface-disabled', info: 'Solid neutral fill and text with hue removed to avoid double-dimming opacity.' },
      ];
    }
    if (activeStyle === 'outlined') {
      return [
        { id: 'default', label: 'Default', token: 'outline', info: 'Transparent surface framed by a ≥ 3:1 interactive border.' },
        { id: 'hover', label: 'Hover', token: 'surface-hovered', info: 'Adds subtle neutral fill inside the border on pointer hover.' },
        { id: 'pressed', label: 'Pressed', token: 'surface-pressed', info: 'Stronger neutral press fill while keeping border visible.' },
        { id: 'selected', label: 'Selected', token: 'selected-container', info: 'Combines tonal selected fill with a primary border cue.' },
        { id: 'focus', label: 'Focus', token: 'focus-ring', info: 'External 2px focus ring separated by a 2px gap.' },
        { id: 'disabled', label: 'Disabled', token: 'outline-disabled', info: 'Low-emphasis neutral border and text without interactivity.' },
      ];
    }
    return [
      { id: 'default', label: 'Default', token: 'primary', info: 'High-emphasis solid CTA paired with on-primary foreground.' },
      { id: 'hover', label: 'Hover', token: 'primary-hovered', info: 'Solid tone shifted darker (Light) or slightly adjusted (Dark) on hover.' },
      { id: 'pressed', label: 'Pressed', token: 'primary-pressed', info: 'Solid pressed tone pre-verified for WCAG AA contrast.' },
      { id: 'selected', label: 'Selected', token: 'selected-container', info: 'Persistent selected state using tonal container and accent text.' },
      { id: 'focus', label: 'Focus', token: 'focus-ring', info: '2px ring (≥ 3:1) with mandatory 2px gap so it stands out on filled buttons.' },
      { id: 'disabled', label: 'Disabled', token: 'surface-disabled', info: 'Solid neutral container and text; removes hue and elevation.' },
    ];
  }, [activeStyle]);

  const getButtonStyle = (styleKind: MockupStyle, stateId: string): React.CSSProperties => {
    const base: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '108px',
      padding: '12px 16px',
      borderRadius: '9999px',
      fontSize: '13px',
      fontWeight: 600,
      lineHeight: 1.2,
      border: '1.5px solid transparent',
    };

    if (stateId === 'disabled') {
      return {
        ...base,
        background: styleKind === 'outlined' ? 'transparent' : 'var(--af-surface-disabled)',
        color: 'var(--af-on-surface-disabled)',
        borderColor: styleKind === 'outlined' ? 'var(--af-outline-disabled)' : 'transparent',
      };
    }

    if (stateId === 'selected') {
      return {
        ...base,
        background: 'var(--af-selected-container)',
        color: 'var(--af-on-selected-container)',
        borderColor: styleKind === 'outlined' ? 'var(--af-primary)' : 'transparent',
      };
    }

    const focusRing: React.CSSProperties = stateId === 'focus'
      ? { outline: '2px solid var(--af-focus-ring)', outlineOffset: '2px' }
      : {};

    if (styleKind === 'tonal') {
      const bg = stateId === 'hover'
        ? 'var(--af-primary-container-hovered)'
        : stateId === 'pressed'
          ? 'var(--af-primary-container-pressed)'
          : 'var(--af-primary-container)';
      return { ...base, background: bg, color: 'var(--af-on-primary-container)', ...focusRing };
    }

    if (styleKind === 'outlined') {
      const bg = stateId === 'hover'
        ? 'var(--af-surface-hovered)'
        : stateId === 'pressed'
          ? 'var(--af-surface-pressed)'
          : 'transparent';
      return { ...base, background: bg, color: 'var(--af-on-surface)', borderColor: 'var(--af-outline)', ...focusRing };
    }

    const bg = stateId === 'hover'
      ? 'var(--af-primary-hovered)'
      : stateId === 'pressed'
        ? 'var(--af-primary-pressed)'
        : 'var(--af-primary)';
    return { ...base, background: bg, color: 'var(--af-on-primary)', ...focusRing };
  };

  const stylesList = [
    {
      id: 'filled' as const,
      label: 'Filled',
      token: 'primary / on-primary',
      info: 'Highest emphasis for the single main action on a screen.',
      kind: 'filled' as const,
    },
    {
      id: 'tonal' as const,
      label: 'Tonal',
      token: 'primary-container',
      info: 'Medium emphasis at 0dp elevation for supporting buttons, chips, and layered cards.',
      kind: 'tonal' as const,
    },
    {
      id: 'outlined' as const,
      label: 'Outlined',
      token: 'outline / on-surface',
      info: 'Secondary alternative actions anchored by a ≥ 3:1 interactive border.',
      kind: 'outlined' as const,
    },
    {
      id: 'translucent' as const,
      label: 'Translucent',
      token: 'surface-translucent',
      info: 'Restricted to floating bars and media pills; fall back to solid fills when Reduce Transparency is enabled.',
      kind: 'translucent' as const,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', margin: '16px 0 24px' }}>
      {/* Part 1: Interactive States */}
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <h3 className="af-h3" style={{ margin: 0 }}>Interactive States</h3>
          <div className="af-segmented" role="group" aria-label="Preview button style">
            {([
              { id: 'filled', label: 'Filled' },
              { id: 'tonal', label: 'Tonal' },
              { id: 'outlined', label: 'Outlined' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`af-seg-btn ${activeStyle === tab.id ? 'active' : ''}`}
                onClick={() => setActiveStyle(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
          {states.map((st) => (
            <AfCard key={`${activeStyle}-${st.id}-${mode}`} noMargin style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong className="af-card-title" style={{ margin: 0 }}>{st.label}</strong>
                <AfInfoTip label={`About ${st.label} state`} content={st.info} />
              </div>
              <div className="af-mockup-stage">
                <span style={getButtonStyle(activeStyle, st.id)}>
                  {st.id === 'selected' ? (
                    <span className="af-inline-icon">
                      <CheckRegular size={14} color="currentColor" aria-hidden="true" />
                      <span>Selected</span>
                    </span>
                  ) : (
                    'Action'
                  )}
                </span>
              </div>
              <div style={{ marginTop: '10px' }}>
                <span className="af-code">{st.token}</span>
              </div>
            </AfCard>
          ))}
        </div>
      </div>

      {/* Part 2: Visual Styles */}
      <div>
        <h3 className="af-h3" style={{ marginTop: 0 }}>Visual Styles</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
          {stylesList.map((st) => (
            <AfCard key={`${st.id}-${mode}`} noMargin style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong className="af-card-title" style={{ margin: 0 }}>{st.label}</strong>
                <AfInfoTip label={`About ${st.label} style`} content={st.info} />
              </div>
              {st.kind === 'translucent' ? (
                <div className="af-mockup-media">
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      background: 'var(--af-surface-translucent)',
                      color: 'var(--af-on-surface-translucent)',
                      fontSize: '13px',
                      fontWeight: 600,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    Overlay pill
                  </span>
                </div>
              ) : (
                <div className="af-mockup-stage">
                  <span style={getButtonStyle(st.kind, 'default')}>{st.label}</span>
                </div>
              )}
              <div style={{ marginTop: '10px' }}>
                <span className="af-code">{st.token}</span>
              </div>
            </AfCard>
          ))}
        </div>
      </div>
    </div>
  );
}
