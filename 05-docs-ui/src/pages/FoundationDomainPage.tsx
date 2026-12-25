import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';
import { TokenCopyModal, TokenCopyTarget } from '../components/TokenCopyModal';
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
  mode: _mode,
  platform,
}: {
  domain: FoundationDomainId;
  mode: ThemeMode;
  platform: PlatformView;
}) {
  const [copyTarget, setCopyTarget] = useState<TokenCopyTarget | null>(null);

  if (domain === 'foundation-elevation') {
    const levels = Object.entries(rawTokens.elevation).filter(([k]) => k !== '$type') as Array<
      [string, { $value: { color: string; offsetX: string; offsetY: string; blur: string; spread: string }; $description?: string }]
    >;

    return (
      <div>
        <h1 className="af-h1">Elevation</h1>
        <p className="af-lead">
          Antifragile expresses depth through two coordinated layers: soft drop shadows in Light mode and stepped tonal surface
          luminance in Dark mode, keeping hierarchy legible across Android and iOS.
        </p>

        <h2 id="elevation-scale" className="af-h2">Shadow &amp; Tonal Elevation Levels</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', margin: '16px 0 24px' }}>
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
              <th>Usage</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {durations.map(([key, entry]) => {
              const camel = toCamelCase(key);
              const ms = entry.$value.replace('ms', '');
              return (
                <tr key={key}>
                  <td><span className="af-code">{key}</span></td>
                  <td><strong>{entry.$value}</strong></td>
                  <td>{entry.$description ?? ''}</td>
                  <td>
                    <button
                      type="button"
                      className="af-chip-btn af-copy-btn"
                      onClick={() =>
                        setCopyTarget({
                          tokenName: key,
                          summary: entry.$value,
                          snippets: [
                            { platform: 'Token ID (JSON / Docs)', code: key },
                            { platform: 'Android (Compose)', code: `AfMotion.${camel} // ${ms} ms` },
                            { platform: 'iOS (SwiftUI)', code: `AfMotion.${camel} // ${(Number(ms) / 1000).toFixed(2)}s` },
                            { platform: 'Web (CSS)', code: `var(--af-${key})` },
                          ],
                        })
                      }
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>

        <h2 id="motion-easing" className="af-h2">Easing Curves</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Cubic Bezier</th>
              <th>Usage</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {easings.map(([key, entry]) => {
              const bez = entry.$value.join(', ');
              return (
                <tr key={key}>
                  <td><span className="af-code">{key}</span></td>
                  <td><span className="af-code">cubic-bezier({bez})</span></td>
                  <td>{entry.$description ?? ''}</td>
                  <td>
                    <button
                      type="button"
                      className="af-chip-btn af-copy-btn"
                      onClick={() =>
                        setCopyTarget({
                          tokenName: key,
                          summary: `cubic-bezier(${bez})`,
                          snippets: [
                            { platform: 'Token ID (JSON / Docs)', code: key },
                            { platform: 'Android (Compose)', code: `CubicBezierEasing(${bez.split(', ').map((n) => `${n}f`).join(', ')})` },
                            { platform: 'iOS (SwiftUI)', code: `.timingCurve(${bez})` },
                            { platform: 'Web (CSS)', code: `var(--af-${key}) /* cubic-bezier(${bez}) */` },
                          ],
                        })
                      }
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>

        <h2 id="motion-spring" className="af-h2">Native Spring Presets (Compose &amp; SwiftUI)</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Android Compose (Spring)</th>
              <th>iOS SwiftUI Preset</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {springs.map(([key, sp]) => (
              <tr key={key}>
                <td><span className="af-code">{key}</span></td>
                <td><span className="af-code">damping={sp.androidDamping}, stiffness={sp.androidStiffness}</span></td>
                <td><span className="af-code">{sp.iosPreset}</span></td>
                <td>
                  <button
                    type="button"
                    className="af-chip-btn af-copy-btn"
                    onClick={() =>
                      setCopyTarget({
                        tokenName: key,
                        snippets: [
                          { platform: 'Token ID (JSON / Docs)', code: key },
                          { platform: 'Android (Compose)', code: `spring(dampingRatio = ${sp.androidDamping}f, stiffness = ${sp.androidStiffness}f)` },
                          { platform: 'iOS (SwiftUI)', code: sp.iosPreset },
                        ],
                      })
                    }
                  >
                    Copy
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </AfTable>
        <TokenCopyModal target={copyTarget} onClose={() => setCopyTarget(null)} />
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
        <h1 className="af-h1">Shape &amp; Stroke</h1>
        <p className="af-lead">
          Corner radius and stroke width tokens define container geometry and focus boundaries consistently across Android
          RoundedCornerShape and iOS RoundedRectangle.
        </p>

        <h2 id="shape-corners" className="af-h2">Corner Radius Scale</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', margin: '16px 0 24px' }}>
          {corners.map(([key, entry]) => (
            <AfCard key={key} noMargin style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
              <th>Usage</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {strokes.map(([key, entry]) => {
              const camel = toCamelCase(key.replace(/^stroke-/, ''));
              const num = entry.$value.replace('px', '');
              return (
                <tr key={key}>
                  <td><span className="af-code">{key}</span></td>
                  <td><strong>{entry.$value}</strong></td>
                  <td>
                    <div style={{ width: '56px', height: entry.$value, background: 'var(--af-primary)', borderRadius: '99px' }} />
                  </td>
                  <td>{entry.$description ?? ''}</td>
                  <td>
                    <button
                      type="button"
                      className="af-chip-btn af-copy-btn"
                      onClick={() =>
                        setCopyTarget({
                          tokenName: key,
                          summary: entry.$value,
                          snippets: [
                            { platform: 'Token ID (JSON / Docs)', code: key },
                            { platform: 'Android (Compose)', code: `AfDimensions.stroke${camel.charAt(0).toUpperCase() + camel.slice(1)} // ${num}.dp` },
                            { platform: 'iOS (SwiftUI)', code: `AfDimensions.stroke${camel.charAt(0).toUpperCase() + camel.slice(1)} // ${num}pt` },
                            { platform: 'Web (CSS)', code: `var(--af-${key})` },
                          ],
                        })
                      }
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>
        <TokenCopyModal target={copyTarget} onClose={() => setCopyTarget(null)} />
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
        <h1 className="af-h1">Spacing &amp; Layout</h1>
        <p className="af-lead">
          A four-unit spacing rhythm governs padding, gaps, screen margins, and touch targets across Android, iOS, and the web.
          Shared rules keep layouts predictable from a 320-pixel phone screen up to an ultrawide desktop monitor.
        </p>

        <h2 id="safe-area-shell" className="af-h2">Safe-Area Shell &amp; Spatial Rhythm</h2>
        <div className="af-diagram-head">
          <h3 className="af-h3">Two-Layer Safe-Area Shell</h3>
        </div>
        <div className="af-shell-diagram">
          <div className="af-micro-label">Layer 1 · Full-Bleed Background (Pinned to all 4 viewport edges)</div>
          <div className="af-shell-inner">
            <div className="af-micro-label">Layer 2 · Safe-Area Shell (Runtime inset spacers + 16 / 20 / 24 margin)</div>
            <p>Interactive controls, text, and toolbars stay clear of cutouts, gesture bars, and keyboards.</p>
          </div>
        </div>

        <h2 id="spacing-guidance" className="af-h2">When to Use &amp; Do / Don&apos;t</h2>
        <p>
          Use multiples of eight for macro separation between cards, sections, and screen edges. Use four for tight relationships
          such as an icon beside its label or a field caption below an input. Reserve two for hairlines, focus offsets, and minor
          optical icon nudges.
        </p>
        <AfTable>
          <thead>
            <tr>
              <th>Do</th>
              <th>Don&apos;t</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="af-cell-do">Apply spacing through Auto Layout and layout gaps so wrapped text expands smoothly.</td>
              <td className="af-cell-dont">Lock text-bearing buttons or rows to a fixed pixel height.</td>
            </tr>
            <tr>
              <td className="af-cell-do">Keep inner group spacing smaller than the space separating neighboring groups.</td>
              <td className="af-cell-dont">Place equal vertical gaps above and below section headings.</td>
            </tr>
            <tr>
              <td className="af-cell-do">Read system safe-area insets at runtime on every platform.</td>
              <td className="af-cell-dont">Hardcode notch, Dynamic Island, or home indicator heights in production code.</td>
            </tr>
            <tr>
              <td className="af-cell-do">Keep horizontal screen margins wider than or equal to column gutters.</td>
              <td className="af-cell-dont">Stretch single-column body text across all twelve desktop columns.</td>
            </tr>
          </tbody>
        </AfTable>

        <h2 id="spacing-scale" className="af-h2">Spacing Scale</h2>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Visual Bar</th>
              <th>Notes</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {spaces.map(([key, entry]) => {
              const px = parseInt(entry.$value, 10) || 0;
              const camel = toCamelCase(key);
              const rem = px === 0 ? '0' : `${px / 16}rem`;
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
                        borderRadius: '4px',
                      }}
                    />
                  </td>
                  <td>{entry.$description ?? '—'}</td>
                  <td>
                    <button
                      type="button"
                      className="af-chip-btn af-copy-btn"
                      onClick={() =>
                        setCopyTarget({
                          tokenName: key,
                          summary: `${entry.$value} (${rem})`,
                          snippets: [
                            { platform: 'Token ID (JSON / Docs)', code: key },
                            { platform: 'Android (Compose)', code: `AfDimensions.${camel} // ${px}.dp` },
                            { platform: 'iOS (SwiftUI)', code: `AfDimensions.${camel} // ${px}pt` },
                            { platform: 'Web (CSS)', code: `var(--af-${key}) /* ${rem} */` },
                          ],
                        })
                      }
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>

        <h2 id="layout-targets" className="af-h2">Grid Tiers, Margins &amp; Touch Targets</h2>
        <p>
          The core system applies a five-tier responsive grid ranging from four columns on compact phones to twelve columns on
          wide screens. Single-column prose stops at 840 pixels (roughly 65 characters per line) to prevent eye fatigue.
        </p>
        <AfTable>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Purpose</th>
              <th>Copy</th>
            </tr>
          </thead>
          <tbody>
            {layouts.map(([key, entry]) => {
              const camel = toCamelCase(key);
              const px = parseInt(entry.$value, 10) || 0;
              return (
                <tr key={key}>
                  <td><span className="af-code">{key}</span></td>
                  <td><strong>{entry.$value}</strong></td>
                  <td>{entry.$description ?? ''}</td>
                  <td>
                    <button
                      type="button"
                      className="af-chip-btn af-copy-btn"
                      onClick={() =>
                        setCopyTarget({
                          tokenName: key,
                          summary: entry.$value,
                          snippets: [
                            { platform: 'Token ID (JSON / Docs)', code: key },
                            { platform: 'Android (Compose)', code: `AfDimensions.${camel} // ${px}.dp` },
                            { platform: 'iOS (SwiftUI)', code: `AfDimensions.${camel} // ${px}pt` },
                            { platform: 'Web (CSS)', code: `var(--af-${key}) /* ${entry.$value} */` },
                          ],
                        })
                      }
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </AfTable>

        <h2 id="spacing-a11y" className="af-h2">Accessibility &amp; Platform Mapping</h2>
        <p>
          Every interactive touch control reserves at least a 48×48 hit area with 8 units of clearance from neighboring controls.
          On narrow web screens, pages reflow into a single column at 320 CSS pixels with zero horizontal scrolling. Keyboard
          focus never slides beneath sticky headers because the document sets top and bottom scroll padding matching fixed chrome
          heights.
        </p>
        <p>
          Keep logical axes (<span className="af-code">start</span> and <span className="af-code">end</span>) everywhere so
          right-to-left languages mirror automatically. Android uses <span className="af-code">dp</span> and{' '}
          <span className="af-code">WindowInsets.safeDrawing</span> (with <span className="af-code">systemGestureExclusion</span>{' '}
          capped at 200dp per edge). iOS uses <span className="af-code">pt</span>,{' '}
          <span className="af-code">.safeAreaInset(edge:)</span>, and symmetric landscape insets. Web uses{' '}
          <span className="af-code">rem</span>, CSS <span className="af-code">gap</span>,{' '}
          <span className="af-code">viewport-fit=cover</span>, <span className="af-code">env(safe-area-inset-*)</span>, and{' '}
          <span className="af-code">100dvh</span> for full-height shells.
        </p>
        <TokenCopyModal target={copyTarget} onClose={() => setCopyTarget(null)} />
      </div>
    );
  }

  // foundation-typography
  const androidType = getTypographyTokens('android');
  const iosType = getTypographyTokens('ios');
  const webType = getTypographyTokens('web');

  return (
    <div>
      <h1 className="af-h1">Typography</h1>
      <p className="af-lead">
        Shared semantic type roles map directly to native system fonts across Android, iOS, and the web. Each platform uses its
        own optical sizing and accessibility scaling engine while keeping visual hierarchy aligned within a two-unit tolerance.
      </p>

      <h2 id="type-coupling" className="af-h2">Type &amp; Spacing Coupling</h2>
      <div className="af-diagram-head">
        <h3 className="af-h3">Three Rules Connecting Type to Layout</h3>
      </div>
      <div className="af-coupling-grid">
          <div className="af-coupling-tile">
            <span className="af-micro-label">Control Height</span>
            <strong>Min Height = LH + 2 × Py</strong>
            <p>
              <strong>LH</strong> is text line-height and <strong>Py</strong> is top/bottom padding. Adding padding around line-height keeps hit areas balanced and lets wrapped labels grow naturally.
            </p>
          </div>
          <div className="af-coupling-tile">
            <span className="af-micro-label">Reading Measure</span>
            <strong>50–75ch (Max 840px)</strong>
            <p>
              <strong>ch</strong> equals the width of the character &quot;0&quot; in the active font. Capping lines around 65ch prevents eye fatigue on wide monitors.
            </p>
          </div>
          <div className="af-coupling-tile">
            <span className="af-micro-label">Scale Boundary</span>
            <strong>Fixed Outer Margins</strong>
            <p>
              Line-height, paragraph gaps, and inline icons scale with text size. Screen margins, safe-area insets, and grid gutters stay fixed so enlarged text keeps readable width.
            </p>
          </div>
        </div>

      <h2 id="type-guidance" className="af-h2">When to Use &amp; Do / Don&apos;t</h2>
      <p>
        Keep system fonts as the default for speed, zero download weight, and broad multilingual script coverage. When a product
        requires a branded typeface, apply a hybrid strategy by placing the brand font on display and headline roles while
        keeping body and label text on native UI fonts. Enable tabular numerals on prices, timers, and data tables so updating
        digits stay aligned.
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Do</th>
            <th>Don&apos;t</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="af-cell-do">Use 1.5× body line-height so tall diacritics and dense scripts stay clear across languages.</td>
            <td className="af-cell-dont">Apply negative letter spacing to dense scripts or clip lines with fixed heights.</td>
          </tr>
          <tr>
            <td className="af-cell-do">Bind custom iOS fonts with <span className="af-code">relativeTo</span> and honor the system Bold Text preference.</td>
            <td className="af-cell-dont">Set custom iOS text with a fixed point size that blocks Dynamic Type.</td>
          </tr>
          <tr>
            <td className="af-cell-do">Ship custom web fonts as WOFF2 with <span className="af-code">unicode-range</span> subsets and metric-matched fallbacks.</td>
            <td className="af-cell-dont">Load multiple static weights without <span className="af-code">font-display: swap</span> or fallback metrics.</td>
          </tr>
          <tr>
            <td className="af-cell-do">Include a <span className="af-code">rem</span> term inside CSS <span className="af-code">clamp()</span> so browser zoom continues to scale headings.</td>
            <td className="af-cell-dont">Size headings with pure <span className="af-code">vw</span> units that ignore user zoom settings.</td>
          </tr>
        </tbody>
      </AfTable>

      <h2 id="type-scale" className="af-h2">Cross-Platform Type Scale</h2>
      <AfTable>
        <thead>
          <tr>
            <th>Semantic Role</th>
            {platform !== 'ios' && <th>Android (sp · Roboto)</th>}
            {platform !== 'android' && <th>iOS (pt · SF Pro)</th>}
            <th>Web (rem · system-ui)</th>
            <th>Copy</th>
          </tr>
        </thead>
        <tbody>
          {androidType.map((a) => {
            const ios = iosType.find((i) => i.key === a.key);
            const web = webType.find((w) => w.key === a.key);
            const webPx = web ? parseFloat(web.fontSize) : 16;
            const webRem = (webPx / 16).toString();
            const camel = toCamelCase(a.key);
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
                {web && (
                  <td>
                    <span className="af-code">{webRem}rem / {web.lineHeight}</span> · w{web.fontWeight}
                  </td>
                )}
                <td>
                  <button
                    type="button"
                    className="af-chip-btn af-copy-btn"
                    onClick={() =>
                      setCopyTarget({
                        tokenName: a.key,
                        summary: 'Semantic type role across Android, iOS, and Web',
                        snippets: [
                          { platform: 'Token ID (JSON / Docs)', code: a.key },
                          { platform: 'Android (Compose)', code: `AfTypography.${camel} // ${a.fontSize.replace('px', 'sp')} / ${a.lineHeight.replace('px', 'sp')}` },
                          ...(ios
                            ? [{ platform: 'iOS (SwiftUI)', code: `AfTypography.${camel} // ${ios.fontSize.replace('px', 'pt')} / ${ios.lineHeight.replace('px', 'pt')}` }]
                            : []),
                          ...(web
                            ? [{ platform: 'Web (CSS)', code: `font-size: ${webRem}rem; line-height: ${web.lineHeight}; font-weight: ${web.fontWeight};` }]
                            : []),
                        ],
                      })
                    }
                  >
                    Copy
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </AfTable>

      <h2 id="type-variants" className="af-h2">Platform Defaults &amp; Accessibility</h2>
      <p>
        Choosing native system fonts delegates per-language font selection directly to the operating system. Designers pick
        semantic roles and weights; the OS automatically loads the matching script fallback for each locale.
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Default Typeface</th>
            <th>Multilingual &amp; Optical Behavior</th>
            <th>Accessibility &amp; Scaling</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Android</strong></td>
            <td><span className="af-code">Roboto</span></td>
            <td>OS selects script fallback automatically.</td>
            <td><span className="af-code">sp</span> units; nonlinear scaling up to 200%.</td>
          </tr>
          <tr>
            <td><strong>iOS</strong></td>
            <td><span className="af-code">SF Pro</span></td>
            <td>Auto-switches Text/Display at 20pt; OS handles script fallbacks.</td>
            <td>Dynamic Type (AX1–AX5) + <span className="af-code">@ScaledMetric</span> for icons.</td>
          </tr>
          <tr>
            <td><strong>Web (Default)</strong></td>
            <td><span className="af-code">system-ui</span></td>
            <td>Resolves to each device&apos;s native UI font and language fallbacks.</td>
            <td>Root 100%, <span className="af-code">rem</span> sizing, <span className="af-code">tabular-nums</span>, script-aware wrapping.</td>
          </tr>
          <tr>
            <td><strong>Docs Site (Override)</strong></td>
            <td><span className="af-code">Inter</span> / <span className="af-code">Jost</span></td>
            <td>Declared docs-only editorial override; OS fallback for non-Latin scripts.</td>
            <td>Follows same <span className="af-code">rem</span> and zoom rules.</td>
          </tr>
        </tbody>
      </AfTable>
      <p>
        Readable UI text never drops below 11 units on any platform or scale setting. Horizontal rows reflow into vertical stacks
        at Android 200% font scale and iOS accessibility sizes (AX1 through AX5).
      </p>
      <TokenCopyModal target={copyTarget} onClose={() => setCopyTarget(null)} />
    </div>
  );
}
