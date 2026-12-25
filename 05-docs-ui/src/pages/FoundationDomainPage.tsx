import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';
import { getTypographyTokens, PlatformView, rawTokens, ThemeMode, toCamelCase } from '../tokens/tokenEngine';

export type FoundationDomainId =
  | 'foundation-elevation'
  | 'foundation-icons'
  | 'foundation-motion'
  | 'foundation-shape'
  | 'foundation-spacing'
  | 'foundation-typography';

export function FoundationDomainPage({
  domain,
  mode,
  platform,
}: {
  domain: FoundationDomainId;
  mode: ThemeMode;
  platform: PlatformView;
}) {
  const [copiedKey, setCopiedKey] = useState('');

  const copyText = (val: string, id: string) => {
    void navigator.clipboard.writeText(val);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(''), 1200);
  };

  if (domain === 'foundation-elevation') {
    const levels = Object.entries(rawTokens.elevation).filter(([k]) => k !== '$type') as Array<
      [string, { $value: { color: string; offsetX: string; offsetY: string; blur: string; spread: string }; $description?: string }]
    >;

    return (
      <div>
        <p className="af-eyebrow">FOUNDATIONS · ELEVATION ({mode.toUpperCase()})</p>
        <h1 className="af-h1">Elevation</h1>
        <p className="af-lead">
          Antifragile expresses depth through two coordinated layers: soft drop shadows in Light mode and stepped tonal surface
          luminance in Dark mode, keeping hierarchy legible across Android and iOS.
        </p>

        <h2 id="elevation-scale" className="af-h2">Shadow &amp; Tonal Elevation Levels</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', margin: '16px 0 24px' }}>
          {levels.map(([key, entry]) => {
            const v = entry.$value;
            const shadowCss = `${v.offsetX} ${v.offsetY} ${v.blur} ${v.spread} ${v.color}`;
            return (
              <AfCard
                key={key}
                variant="elevated"
                noMargin
                shadow={shadowCss}
                style={{ padding: '16px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong style={{ color: 'var(--af-on-surface)' }}>{key}</strong>
                  <span className="af-code">elevation/{key}</span>
                </div>
                <p>{entry.$description ?? ''}</p>
                <div className="af-text-meta" style={{ marginTop: '10px', fontFamily: 'var(--af-font-mono)' }}>
                  AfTheme.elevation.{toCamelCase(key)}
                </div>
              </AfCard>
            );
          })}
        </div>

        <h2 id="elevation-rules" className="af-h2">Designer &amp; Dev Rules</h2>
        <ul>
          <li><strong>Light Mode:</strong> Pair resting containers with <span className="af-code">level-0</span> or <span className="af-code">level-1</span>; reserve <span className="af-code">level-3</span> to <span className="af-code">level-5</span> for floating menus, dialogs, and modals.</li>
          <li><strong>Dark Mode:</strong> Rely primarily on tonal steps (<span className="af-code">surface-container-low → highest</span>) because dark drop shadows lose visibility over dark canvases.</li>
        </ul>
      </div>
    );
  }

  if (domain === 'foundation-icons') {
    return (
      <div>
        <p className="af-eyebrow">FOUNDATIONS · ICONS</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <h1 className="af-h1" style={{ margin: 0 }}>Icons</h1>
          <span className="af-badge pending">In Progress</span>
        </div>
        <p className="af-lead">
          Icon guidelines are queued to be written later. Antifragile remains icon-family agnostic across Android, iOS, and web.
        </p>
      </div>
    );
  }

  if (domain === 'foundation-motion') {
    const durations = Object.entries(rawTokens.motion.duration).filter(([k]) => k !== '$type') as Array<
      [string, { $value: string; $description?: string }]
    >;
    const easings = Object.entries(rawTokens.motion.easing).filter(([k]) => k !== '$type') as Array<
      [string, { $value: number[]; $description?: string }]
    >;
    const springs = Object.entries(rawTokens.motion.spring.$extensions['antifragile.spring']) as Array<
      [string, { androidDamping: number; androidStiffness: number; iosPreset: string }]
    >;

    return (
      <div>
        <p className="af-eyebrow">FOUNDATIONS · MOTION</p>
        <h1 className="af-h1">Motion</h1>
        <p className="af-lead">
          Motion tokens standardize duration, easing curves, and native spring physics while honoring OS Reduce Motion settings
          with an instant 0ms fallback.
        </p>

        <h2 id="motion-duration" className="af-h2">Duration Tokens</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Code Syntax</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            {durations.map(([key, entry]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><strong>{entry.$value}</strong></td>
                <td><span className="af-code">AfTheme.motion.{toCamelCase(key)}</span></td>
                <td>{entry.$description ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </AfTable>

        <h2 id="motion-easing" className="af-h2">Easing Curves</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Cubic Bezier</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            {easings.map(([key, entry]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><span className="af-code">cubic-bezier({entry.$value.join(', ')})</span></td>
                <td>{entry.$description ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </AfTable>

        <h2 id="motion-spring" className="af-h2">Native Spring Presets (Compose &amp; SwiftUI)</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Android Compose (Spring)</th>
              <th>iOS SwiftUI Preset</th>
            </tr>
          </thead>
          <tbody>
            {springs.map(([key, sp]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><span className="af-code">damping={sp.androidDamping}, stiffness={sp.androidStiffness}</span></td>
                <td><span className="af-code">{sp.iosPreset}</span></td>
              </tr>
            ))}
          </tbody>
        </AfTable>
      </div>
    );
  }

  if (domain === 'foundation-shape') {
    const corners = Object.entries(rawTokens.corner).filter(([k]) => k !== '$type') as Array<
      [string, { $value: string; $description?: string }]
    >;
    const strokes = Object.entries(rawTokens.stroke).filter(([k]) => k !== '$type') as Array<
      [string, { $value: string; $description?: string }]
    >;

    return (
      <div>
        <p className="af-eyebrow">FOUNDATIONS · SHAPE</p>
        <h1 className="af-h1">Shape &amp; Stroke</h1>
        <p className="af-lead">
          Corner radius and stroke width tokens define container geometry and focus boundaries consistently across Android
          RoundedCornerShape and iOS RoundedRectangle.
        </p>

        <h2 id="shape-corners" className="af-h2">Corner Radius Scale</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', margin: '14px 0 24px' }}>
          {corners.map(([key, entry]) => (
            <AfCard key={key} noMargin style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    background: 'var(--af-primary-container)',
                    border: '2px solid var(--af-primary)',
                    borderRadius: entry.$value,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <strong style={{ display: 'block', color: 'var(--af-on-surface)' }}>{key}</strong>
                  <span className="af-code">{entry.$value}</span>
                </div>
              </div>
              {entry.$description && <p>{entry.$description}</p>}
              <div className="af-text-meta" style={{ fontFamily: 'var(--af-font-mono)' }}>
                AfTheme.shapes.{toCamelCase(key)}
              </div>
            </AfCard>
          ))}
        </div>

        <h2 id="shape-strokes" className="af-h2">Stroke Width Tokens</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Width</th>
              <th>Preview</th>
              <th>Code Syntax</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            {strokes.map(([key, entry]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><strong>{entry.$value}</strong></td>
                <td>
                  <div style={{ width: '56px', height: entry.$value, background: 'var(--af-primary)', borderRadius: '99px' }} />
                </td>
                <td><span className="af-code">AfTheme.strokes.{toCamelCase(key.replace(/^stroke-/, ''))}</span></td>
                <td>{entry.$description ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </AfTable>
      </div>
    );
  }

  if (domain === 'foundation-spacing') {
    const spaces = Object.entries(rawTokens.spacing).filter(([k]) => k !== '$type') as Array<
      [string, { $value: string; $description?: string }]
    >;
    const layouts = Object.entries(rawTokens.layout).filter(([k]) => k !== '$type') as Array<
      [string, { $value: string; $description?: string }]
    >;

    return (
      <div>
        <p className="af-eyebrow">FOUNDATIONS · SPACING &amp; LAYOUT</p>
        <h1 className="af-h1">Spacing &amp; Layout</h1>
        <p className="af-lead">
          A 4dp / 4pt base grid governs component padding, element gaps, responsive screen margins, and unified 48×48 minimum touch
          targets across Android and iOS.
        </p>

        <h2 id="spacing-scale" className="af-h2">Spacing Scale</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Visual Bar</th>
              <th>Code Syntax</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {spaces.map(([key, entry]) => {
              const px = parseInt(entry.$value, 10) || 0;
              return (
                <tr key={key}>
                  <td><span className="af-code">{key}</span></td>
                  <td><strong>{entry.$value}</strong></td>
                  <td>
                    <div
                      style={{
                        width: `${Math.max(px * 2, 2)}px`,
                        height: '12px',
                        background: 'var(--af-primary)',
                        borderRadius: '3px',
                      }}
                    />
                  </td>
                  <td><span className="af-code">AfTheme.spacing.{toCamelCase(key)}</span></td>
                  <td>{entry.$description ?? '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>

        <h2 id="layout-targets" className="af-h2">Layout Breakpoints, Margins &amp; Touch Targets</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Code Syntax</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            {layouts.map(([key, entry]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><strong>{entry.$value}</strong></td>
                <td><span className="af-code">AfTheme.layout.{toCamelCase(key)}</span></td>
                <td>{entry.$description ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </AfTable>
      </div>
    );
  }

  // foundation-typography
  const androidType = getTypographyTokens('android');
  const iosType = getTypographyTokens('ios');

  return (
    <div>
      <p className="af-eyebrow">FOUNDATIONS · TYPOGRAPHY ({platform.toUpperCase()})</p>
      <h1 className="af-h1">Typography</h1>
      <p className="af-lead">
        Shared semantic role names resolve to native system typefaces and optical sizes: Android uses Roboto in sp with nonlinear
        scaling up to 200%, while iOS uses SF Pro Text / Display in pt with Dynamic Type.
      </p>

      <h2 id="type-scale" className="af-h2">Cross-Platform Type Scale</h2>
      <AfTable>
        <thead>
          <tr>
            <th>Semantic Role</th>
            {platform !== 'ios' && <th>Android (sp · Roboto)</th>}
            {platform !== 'android' && <th>iOS (pt · SF Pro)</th>}
            <th>Code Syntax</th>
            <th>Copy</th>
          </tr>
        </thead>
        <tbody>
          {androidType.map((a) => {
            const ios = iosType.find((i) => i.key === a.key);
            const codeName = `AfTypography.${toCamelCase(a.key)}`;
            return (
              <tr key={a.key}>
                <td>
                  <strong style={{ display: 'block', color: 'var(--af-on-surface)' }}>{a.key}</strong>
                  <span className="af-text-meta">type/{a.key}</span>
                </td>
                {platform !== 'ios' && (
                  <td>
                    <span className="af-code">{a.fontSize.replace('px', 'sp')} / {a.lineHeight.replace('px', 'sp')}</span> · w{a.fontWeight}
                  </td>
                )}
                {platform !== 'android' && ios && (
                  <td>
                    <span className="af-code">{ios.fontSize.replace('px', 'pt')} / {ios.lineHeight.replace('px', 'pt')}</span> · w{ios.fontWeight}
                    {ios.higStyle && <span className="af-text-meta" style={{ marginLeft: '6px' }}>(.{ios.higStyle})</span>}
                  </td>
                )}
                <td><span className="af-code">{codeName}</span></td>
                <td>
                  <button
                    type="button"
                    className="af-chip-btn af-copy-btn"
                    onClick={() => copyText(codeName, a.key)}
                  >
                    {copiedKey === a.key ? 'Copied' : 'Copy'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </AfTable>

      <h2 id="type-rules" className="af-h2">Scaling &amp; Layout Guardrails</h2>
      <ul>
        <li><strong>Ban Fixed Heights (LL-001):</strong> Always use <span className="af-code">Hug</span> height with <span className="af-code">minHeight ≥ 48</span> so labels wrap without clipping at 200% (Android) and AX5 (iOS).</li>
        <li><strong>Decoupled Platform Modes (ADR-003):</strong> Figma Typography modes track scale (<span className="af-code">0.85× / 1.0× / 1.5× / 2.0×</span>) while Android vs. iOS values resolve via Code Syntax and the DTCG Resolver.</li>
      </ul>
    </div>
  );
}
