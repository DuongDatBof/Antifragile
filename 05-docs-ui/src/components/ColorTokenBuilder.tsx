import { useMemo, useState } from 'react';
import {
  getAliasTarget,
  getSemanticColorKeys,
  rawTokens,
  resolveColorHex,
  ThemeMode,
  toCamelCase,
} from '../tokens/tokenEngine';

type BuilderTab = 'semantic' | 'global';

interface ParsedSemanticToken {
  key: string;
  context: '' | 'inverse';
  layer: '' | 'on';
  role: string;
  modifier: string;
}

const ROLE_ORDER = [
  'surface',
  'primary',
  'secondary',
  'tertiary',
  'error',
  'warning',
  'success',
  'info',
  'selected',
  'outline',
  'brand',
  'decorative-purple',
  'decorative-teal',
  'decorative-magenta',
  'decorative-orange',
  'decorative-indigo',
  'decorative-lime',
  'focus-ring',
  'scrim',
];

function parseSemanticKey(key: string): ParsedSemanticToken {
  if (key === 'scrim' || key === 'focus-ring') {
    return { key, context: '', layer: '', role: key, modifier: '' };
  }

  let rest = key;
  let context: '' | 'inverse' = '';
  let layer: '' | 'on' = '';

  if (rest.startsWith('inverse-')) {
    context = 'inverse';
    rest = rest.slice('inverse-'.length);
  }
  if (rest.startsWith('on-')) {
    layer = 'on';
    rest = rest.slice('on-'.length);
  }

  // Match decorative-<hue> as a single role slot
  const decMatch = rest.match(/^(decorative-[a-z]+)(?:-(.+))?$/);
  if (decMatch) {
    return { key, context, layer, role: decMatch[1], modifier: decMatch[2] ?? '' };
  }

  const firstDash = rest.indexOf('-');
  if (firstDash === -1) {
    return { key, context, layer, role: rest, modifier: '' };
  }
  return {
    key,
    context,
    layer,
    role: rest.slice(0, firstDash),
    modifier: rest.slice(firstDash + 1),
  };
}

function getFigmaPath(key: string): string {
  if (key.startsWith('brand-')) return `brand/${key.slice('brand-'.length)}`;
  if (key === 'on-brand') return 'brand/on-brand';
  if (key.startsWith('decorative-')) return `decorative/${key.slice('decorative-'.length)}`;
  if (key.startsWith('on-decorative-')) return `decorative/on-${key.slice('on-decorative-'.length)}`;
  if (key.startsWith('inverse-')) return `inverse/${key}`;
  if (key.startsWith('outline') || key === 'focus-ring') return `border/${key}`;
  if (
    key.startsWith('surface') ||
    key.startsWith('on-surface') ||
    key === 'selected-container' ||
    key === 'on-selected-container' ||
    key === 'scrim'
  ) {
    return `surface/${key}`;
  }
  if (
    key.startsWith('primary') || key.startsWith('on-primary') ||
    key.startsWith('secondary') || key.startsWith('on-secondary') ||
    key.startsWith('tertiary') || key.startsWith('on-tertiary')
  ) {
    return `accent/${key}`;
  }
  if (
    key.startsWith('error') || key.startsWith('on-error') ||
    key.startsWith('warning') || key.startsWith('on-warning') ||
    key.startsWith('success') || key.startsWith('on-success') ||
    key.startsWith('info') || key.startsWith('on-info')
  ) {
    return `status/${key}`;
  }
  return key;
}

function getLuminance(hex: string): number | null {
  const h = hex.replace('#', '');
  if (h.length !== 6) return null;
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function getContrastRatio(hexA: string, hexB: string): number | null {
  const l1 = getLuminance(hexA);
  const l2 = getLuminance(hexB);
  if (l1 === null || l2 === null) return null;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getPairedPreviewKeys(key: string, allKeys: Set<string>): { bgKey: string; fgKey: string } {
  if (key === 'inverse-on-surface') return { bgKey: 'inverse-surface', fgKey: 'inverse-on-surface' };
  if (key === 'inverse-surface') return { bgKey: 'inverse-surface', fgKey: 'inverse-on-surface' };
  if (key === 'inverse-primary' || key === 'inverse-error') return { bgKey: 'inverse-surface', fgKey: key };
  if (key === 'on-brand') return { bgKey: 'brand-default', fgKey: 'on-brand' };
  if (key === 'brand-default') return { bgKey: 'brand-default', fgKey: 'on-brand' };
  if (key === 'brand-subtle') return { bgKey: 'brand-subtle', fgKey: 'brand-deep' };
  if (key === 'brand-deep') return { bgKey: 'brand-deep', fgKey: 'on-brand' };
  if (key === 'outline' || key === 'outline-variant' || key === 'outline-disabled' || key === 'focus-ring') {
    return { bgKey: 'surface', fgKey: key };
  }
  if (key === 'scrim' || key === 'surface-translucent') {
    return { bgKey: key, fgKey: 'on-primary' };
  }
  if (key.startsWith('on-surface')) {
    return { bgKey: key === 'on-surface-disabled' ? 'surface-disabled' : 'surface', fgKey: key };
  }
  if (key.startsWith('on-')) {
    const base = key.slice(3);
    if (allKeys.has(base)) return { bgKey: base, fgKey: key };
    return { bgKey: 'surface', fgKey: key };
  }
  // Base / container / hovered / pressed / disabled background
  if (key.startsWith('surface')) {
    return { bgKey: key, fgKey: key === 'surface-disabled' ? 'on-surface-disabled' : 'on-surface' };
  }
  const strippedState = key.replace(/-(hovered|pressed)$/, '');
  const matchingOn = `on-${strippedState}`;
  if (allKeys.has(matchingOn)) {
    return { bgKey: key, fgKey: matchingOn };
  }
  return { bgKey: key, fgKey: 'on-surface' };
}

function getDescription(mode: ThemeMode, key: string): string {
  const map = rawTokens.theme[mode].color as Record<string, { $description?: string } | string>;
  const item = map[key];
  if (item && typeof item !== 'string' && item.$description) return item.$description;
  return '';
}

const GLOBAL_FAMILIES = [
  'neutral',
  'blue',
  'slate',
  'teal',
  'red',
  'amber',
  'green',
  'cyan',
  'purple',
  'magenta',
  'orange',
  'indigo',
  'lime',
] as const;

export function ColorTokenBuilder({ mode }: { mode: ThemeMode }) {
  const [tab, setTab] = useState<BuilderTab>('semantic');
  const [copiedId, setCopiedId] = useState('');

  // Parse all 81 semantic color tokens live from tokens.json
  const parsedTokens = useMemo(() => {
    const keys = getSemanticColorKeys('light');
    return keys.map(parseSemanticKey);
  }, []);

  const allKeySet = useMemo(() => new Set(parsedTokens.map((t) => t.key)), [parsedTokens]);

  // Semantic builder state (default: primary-pressed to showcase Solid State immediately)
  const [role, setRole] = useState<string>('primary');
  const [context, setContext] = useState<'' | 'inverse'>('');
  const [layer, setLayer] = useState<'' | 'on'>('');
  const [modifier, setModifier] = useState<string>('pressed');

  // Available roles sorted by ROLE_ORDER
  const availableRoles = useMemo(() => {
    const set = new Set(parsedTokens.map((t) => t.role));
    return ROLE_ORDER.filter((r) => set.has(r));
  }, [parsedTokens]);

  // Tokens matching current role
  const roleTokens = useMemo(() => parsedTokens.filter((t) => t.role === role), [parsedTokens, role]);

  // Available contexts, layers, modifiers for the active role
  const validContexts = useMemo(
    () => Array.from(new Set(roleTokens.map((t) => t.context))),
    [roleTokens]
  );
  const validLayers = useMemo(
    () => Array.from(new Set(roleTokens.filter((t) => t.context === context).map((t) => t.layer))),
    [roleTokens, context]
  );
  const validModifiers = useMemo(
    () =>
      Array.from(
        new Set(roleTokens.filter((t) => t.context === context && t.layer === layer).map((t) => t.modifier))
      ),
    [roleTokens, context, layer]
  );

  // Resolve exact active token (always guaranteed valid)
  const activeToken = useMemo(() => {
    const exact = roleTokens.find((t) => t.context === context && t.layer === layer && t.modifier === modifier);
    return exact ?? roleTokens[0];
  }, [roleTokens, context, layer, modifier]);

  const handleSelectRole = (nextRole: string) => {
    setRole(nextRole);
    const candidates = parsedTokens.filter((t) => t.role === nextRole);
    const exact = candidates.find((t) => t.context === context && t.layer === layer && t.modifier === modifier);
    if (exact) return;
    const first = candidates[0];
    if (first) {
      setContext(first.context);
      setLayer(first.layer);
      setModifier(first.modifier);
    }
  };

  const handleSelectContext = (nextCtx: '' | 'inverse') => {
    setContext(nextCtx);
    const candidates = roleTokens.filter((t) => t.context === nextCtx);
    if (!candidates.some((t) => t.layer === layer && t.modifier === modifier) && candidates[0]) {
      setLayer(candidates[0].layer);
      setModifier(candidates[0].modifier);
    }
  };

  const handleSelectLayer = (nextLayer: '' | 'on') => {
    setLayer(nextLayer);
    const candidates = roleTokens.filter((t) => t.context === context && t.layer === nextLayer);
    if (!candidates.some((t) => t.modifier === modifier) && candidates[0]) {
      setModifier(candidates[0].modifier);
    }
  };

  // Global primitive builder state
  const [globalFamily, setGlobalFamily] = useState<(typeof GLOBAL_FAMILIES)[number]>('blue');
  const globalTones = useMemo(() => {
    const entries = Object.entries(rawTokens.global.color as Record<string, { $value?: string; $description?: string } | string>);
    const prefix = `${globalFamily}-`;
    return entries
      .filter(([k]) => k.startsWith(prefix))
      .map(([k, v]) => ({
        key: k,
        tone: k.slice(prefix.length),
        hex: typeof v === 'string' ? '' : (v.$value ?? ''),
        desc: typeof v === 'string' ? '' : (v.$description ?? ''),
      }))
      .sort((a, b) => Number(a.tone) - Number(b.tone));
  }, [globalFamily]);

  const [selectedTone, setSelectedTone] = useState<string>('40');
  const activeGlobal = useMemo(
    () => globalTones.find((t) => t.tone === selectedTone) ?? globalTones[0],
    [globalTones, selectedTone]
  );

  // Reverse alias lookup for Global primitive
  const reverseAliases = useMemo(() => {
    if (!activeGlobal) return { light: [] as string[], dark: [] as string[] };
    const targetRef = `global.color.${activeGlobal.key}`;
    const light = getSemanticColorKeys('light').filter((k) => getAliasTarget('light', k) === targetRef);
    const dark = getSemanticColorKeys('dark').filter((k) => getAliasTarget('dark', k) === targetRef);
    return { light, dark };
  }, [activeGlobal]);

  const copyText = (text: string, id: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1200);
  };

  // Semantic preview calculations
  const activeKey = activeToken.key;
  const paired = getPairedPreviewKeys(activeKey, allKeySet);
  const lightHex = resolveColorHex('light', activeKey);
  const darkHex = resolveColorHex('dark', activeKey);
  const lightBg = resolveColorHex('light', paired.bgKey);
  const lightFg = resolveColorHex('light', paired.fgKey);
  const darkBg = resolveColorHex('dark', paired.bgKey);
  const darkFg = resolveColorHex('dark', paired.fgKey);
  const lightRatio = getContrastRatio(lightFg, lightBg);
  const darkRatio = getContrastRatio(darkFg, darkBg);

  const figmaVar = getFigmaPath(activeKey);
  const codeSyntax = `AfTheme.colors.${toCamelCase(activeKey)}`;
  const desc = getDescription(mode, activeKey);

  return (
    <div style={{ margin: '16px 0 32px' }}>
      {/* Mode Switch (Borderless editorial header) */}
      <div style={{ marginBottom: '20px' }}>
        <div className="af-segmented" role="group" aria-label="Color token tier">
          <button
            type="button"
            className={`af-seg-btn ${tab === 'semantic' ? 'active' : ''}`}
            onClick={() => setTab('semantic')}
          >
            Tier 2 · Semantic ({parsedTokens.length})
          </button>
          <button
            type="button"
            className={`af-seg-btn ${tab === 'global' ? 'active' : ''}`}
            onClick={() => setTab('global')}
          >
            Tier 1 · Global Primitives
          </button>
        </div>
      </div>

      {tab === 'semantic' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'start' }}>
          {/* LEFT COLUMN: Borderless stacked selectors */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--af-on-surface)', marginBottom: '8px' }}>
                1. Pick Role (Required) · {roleTokens.length} valid
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {availableRoles.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`af-chip-btn ${role === r ? 'active' : ''}`}
                    onClick={() => handleSelectRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                2. Context (Optional)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(['', 'inverse'] as const).map((ctx) => {
                  const enabled = validContexts.includes(ctx);
                  return (
                    <button
                      key={ctx || 'none'}
                      type="button"
                      disabled={!enabled}
                      className={`af-chip-btn ${context === ctx && enabled ? 'active' : ''}`}
                      onClick={() => handleSelectContext(ctx)}
                    >
                      {ctx ? `${ctx}-` : '(default)'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                3. Foreground (Optional)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(['', 'on'] as const).map((ly) => {
                  const enabled = validLayers.includes(ly);
                  return (
                    <button
                      key={ly || 'fill'}
                      type="button"
                      disabled={!enabled}
                      className={`af-chip-btn ${layer === ly && enabled ? 'active' : ''}`}
                      onClick={() => handleSelectLayer(ly)}
                    >
                      {ly ? 'on-' : '(fill)'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                4. Layer / State
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {validModifiers.map((mod) => (
                  <button
                    key={mod || 'base'}
                    type="button"
                    className={`af-chip-btn ${modifier === mod ? 'active' : ''}`}
                    onClick={() => setModifier(mod)}
                  >
                    {mod ? `-${mod}` : '(base)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Large Token Name + Stacked Light/Dark Previews + Translation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div className="af-h2" style={{ margin: 0 }}>
                {activeKey}
              </div>
              {desc && (
                <div style={{ fontSize: '13px', color: 'var(--af-on-surface)', marginTop: '6px' }}>{desc}</div>
              )}
            </div>

            {/* Stacked Light & Dark Previews */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                {
                  label: 'Light Mode Preview',
                  bg: lightBg,
                  fg: lightFg,
                  hex: lightHex,
                  ratio: lightRatio,
                  alias: getAliasTarget('light', activeKey),
                  footerBg: resolveColorHex('light', 'surface'),
                  footerFg: resolveColorHex('light', 'on-surface'),
                  footerMuted: resolveColorHex('light', 'on-surface-variant'),
                },
                {
                  label: 'Dark Mode Preview',
                  bg: darkBg,
                  fg: darkFg,
                  hex: darkHex,
                  ratio: darkRatio,
                  alias: getAliasTarget('dark', activeKey),
                  footerBg: resolveColorHex('dark', 'surface'),
                  footerFg: resolveColorHex('dark', 'on-surface'),
                  footerMuted: resolveColorHex('dark', 'on-surface-variant'),
                },
              ].map((pv) => (
                <div
                  key={pv.label}
                  style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid var(--af-outline-variant)',
                  }}
                >
                  <div
                    style={{
                      background: pv.bg,
                      color: pv.fg,
                      padding: '16px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <strong style={{ fontSize: '13px', color: pv.fg }}>Aa · {activeKey}</strong>
                    {pv.ratio !== null && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '9999px',
                          background: 'var(--af-surface-translucent)',
                          color: 'var(--af-on-surface-translucent)',
                        }}
                      >
                        {pv.ratio.toFixed(2)}:1
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      background: pv.footerBg,
                      padding: '10px 14px',
                      fontSize: '11px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: pv.footerFg }}>{pv.label}</span>
                    <span style={{ fontFamily: 'var(--af-font-mono)', color: pv.footerMuted }}>
                      {pv.hex} · {pv.alias.replace('global.color.', '')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Figma & Dev Translation */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--af-surface-container)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ minWidth: 0 }}>
                  <div className="af-micro-label">
                    Figma Variable
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--af-font-mono)', fontWeight: 600, color: 'var(--af-on-surface)', marginTop: '2px', wordBreak: 'break-all' }}>
                    {figmaVar}
                  </div>
                </div>
                <button type="button" className="af-chip-btn af-copy-btn" onClick={() => copyText(figmaVar, 'figma')}>
                  {copiedId === 'figma' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--af-surface-container)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ minWidth: 0 }}>
                  <div className="af-micro-label">
                    Compose &amp; SwiftUI
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--af-font-mono)', fontWeight: 600, color: 'var(--af-on-surface)', marginTop: '2px', wordBreak: 'break-all' }}>
                    {codeSyntax}
                  </div>
                </div>
                <button type="button" className="af-chip-btn af-copy-btn" onClick={() => copyText(codeSyntax, 'code')}>
                  {copiedId === 'code' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: GLOBAL PRIMITIVE BUILDER (Borderless 2-column split) */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--af-on-surface)', marginBottom: '8px' }}>
                1. Pick Family (Hue Pool)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {GLOBAL_FAMILIES.map((fam) => (
                  <button
                    key={fam}
                    type="button"
                    className={`af-chip-btn ${globalFamily === fam ? 'active' : ''}`}
                    onClick={() => {
                      setGlobalFamily(fam);
                      const prefix = `${fam}-`;
                      const first = Object.keys(rawTokens.global.color).find((k) => k.startsWith(prefix));
                      if (first) setSelectedTone(first.slice(prefix.length));
                    }}
                  >
                    {fam}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="af-micro-label" style={{ marginBottom: '8px' }}>
                2. Pick Perceptual Tone (HCT 0–100)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {globalTones.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className={`af-chip-btn ${activeGlobal?.tone === t.tone ? 'active' : ''}`}
                    onClick={() => setSelectedTone(t.tone)}
                  >
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '9999px',
                        background: t.hex,
                        border: '1px solid var(--af-outline)',
                        display: 'inline-block',
                      }}
                    />
                    <span>-{t.tone}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeGlobal && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '10px',
                    background: activeGlobal.hex,
                    border: '1px solid var(--af-outline)',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div className="af-h2" style={{ margin: 0 }}>{activeGlobal.key}</div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--af-font-mono)', color: 'var(--af-on-surface)' }}>
                    {activeGlobal.hex} · Figma: {globalFamily}/{activeGlobal.tone}
                  </div>
                </div>
              </div>
              {activeGlobal.desc && (
                <div style={{ fontSize: '13px', color: 'var(--af-on-surface)' }}>{activeGlobal.desc}</div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--af-surface-container)' }}>
                  <div className="af-micro-label" style={{ marginBottom: '4px' }}>
                    Aliased in Light
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--af-font-mono)', color: 'var(--af-on-surface)' }}>
                    {reverseAliases.light.length > 0 ? reverseAliases.light.join(', ') : 'None'}
                  </div>
                </div>
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--af-surface-container)' }}>
                  <div className="af-micro-label" style={{ marginBottom: '4px' }}>
                    Aliased in Dark
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--af-font-mono)', color: 'var(--af-on-surface)' }}>
                    {reverseAliases.dark.length > 0 ? reverseAliases.dark.join(', ') : 'None'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
