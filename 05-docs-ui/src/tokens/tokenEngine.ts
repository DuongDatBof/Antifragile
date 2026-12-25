import tokensJson from '@tokens/tokens.json';
import resolverJson from '@tokens/tokens.resolver.json';

import afColorsKt from '@tokens/build/android/AfColors.kt?raw';
import afTypographyKt from '@tokens/build/android/AfTypography.kt?raw';
import afDimensionsKt from '@tokens/build/android/AfDimensions.kt?raw';
import afMotionKt from '@tokens/build/android/AfMotion.kt?raw';
import afThemeKt from '@tokens/build/android/AfTheme.kt?raw';

import afColorsSwift from '@tokens/build/ios/AfColors.swift?raw';
import afTypographySwift from '@tokens/build/ios/AfTypography.swift?raw';
import afDimensionsSwift from '@tokens/build/ios/AfDimensions.swift?raw';
import afMotionSwift from '@tokens/build/ios/AfMotion.swift?raw';
import afThemeSwift from '@tokens/build/ios/AfTheme.swift?raw';

export type ThemeMode = 'light' | 'dark';
export type PlatformView = 'both' | 'android' | 'ios';
export type ScaleFactor = 0.85 | 1 | 1.5 | 2;

export const rawTokens = tokensJson;
export const rawResolver = resolverJson;

export const generatedFiles = {
  android: [
    { name: 'AfTheme.kt', code: afThemeKt },
    { name: 'AfColors.kt', code: afColorsKt },
    { name: 'AfTypography.kt', code: afTypographyKt },
    { name: 'AfDimensions.kt', code: afDimensionsKt },
    { name: 'AfMotion.kt', code: afMotionKt },
  ],
  ios: [
    { name: 'AfTheme.swift', code: afThemeSwift },
    { name: 'AfColors.swift', code: afColorsSwift },
    { name: 'AfTypography.swift', code: afTypographySwift },
    { name: 'AfDimensions.swift', code: afDimensionsSwift },
    { name: 'AfMotion.swift', code: afMotionSwift },
  ],
};

export function toCamelCase(kebab: string): string {
  return kebab.replace(/-([a-z0-9])/g, (_, ch: string) => ch.toUpperCase());
}

export function resolveColorHex(mode: ThemeMode, key: string): string {
  const modeColors = tokensJson.theme[mode].color as Record<string, { $value?: string } | string>;
  const entry = modeColors[key];
  if (!entry || typeof entry === 'string') return '#000000'; // unresolved token fallback
  const val = entry.$value ?? '';
  const match = val.match(/^\{global\.color\.(.+)\}$/);
  if (match) {
    const primitives = tokensJson.global.color as Record<string, { $value?: string } | string>;
    const p = primitives[match[1]];
    if (p && typeof p !== 'string' && p.$value) return p.$value;
  }
  return val;
}

export function getAliasTarget(mode: ThemeMode, key: string): string {
  const modeColors = tokensJson.theme[mode].color as Record<string, { $value?: string } | string>;
  const entry = modeColors[key];
  if (!entry || typeof entry === 'string') return '';
  return (entry.$value ?? '').replace(/[{}]/g, '');
}

export function getSemanticColorKeys(mode: ThemeMode): string[] {
  const modeColors = tokensJson.theme[mode].color as Record<string, unknown>;
  return Object.keys(modeColors).filter((k) => k !== '$type');
}

export interface ResolvedTypography {
  key: string;
  fontFamily: string[];
  fontSize: string;
  fontWeight: number;
  lineHeight: string;
  letterSpacing: string;
  sizeRef: string;
  familyRef: string;
  higStyle?: string;
}

function resolveTypographyPrimitive<T>(ref: string): T {
  const match = ref.match(/^\{global\.typography\.([^.]+)\.([^}]+)\}$/);
  if (match) {
    const grp = (tokensJson.global.typography as unknown as Record<string, Record<string, { $value: T }>>)[match[1]];
    if (grp && grp[match[2]]) return grp[match[2]].$value;
  }
  return ref as unknown as T;
}

export function getTypographyTokens(plat: 'android' | 'ios' | 'web'): ResolvedTypography[] {
  const typoMap = tokensJson.theme[plat].typography as Record<
    string,
    | {
        $value: {
          fontFamily: string;
          fontSize: string;
          fontWeight: string;
          lineHeight: string;
          letterSpacing: string;
        };
        $extensions?: { 'antifragile.hig'?: string };
      }
    | string
  >;
  return Object.entries(typoMap)
    .filter(([k]) => k !== '$type')
    .map(([key, entry]) => {
      const e = entry as {
        $value: {
          fontFamily: string;
          fontSize: string;
          fontWeight: string;
          lineHeight: string;
          letterSpacing: string;
        };
        $extensions?: { 'antifragile.hig'?: string };
      };
      return {
        key,
        fontFamily: resolveTypographyPrimitive<string[]>(e.$value.fontFamily),
        fontSize: resolveTypographyPrimitive<string>(e.$value.fontSize),
        fontWeight: resolveTypographyPrimitive<number>(e.$value.fontWeight),
        lineHeight: resolveTypographyPrimitive<string>(e.$value.lineHeight),
        letterSpacing: resolveTypographyPrimitive<string>(e.$value.letterSpacing),
        sizeRef: e.$value.fontSize.replace(/[{}]/g, ''),
        familyRef: e.$value.fontFamily.replace(/[{}]/g, ''),
        higStyle: e.$extensions?.['antifragile.hig'],
      };
    });
}

function parseRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function compositeOver(fgHex: string, alpha: number, bgHex: string): string {
  const [fr, fg, fb] = parseRgb(fgHex);
  const [br, bg, bb] = parseRgb(bgHex);
  const r = Math.round(fr * alpha + br * (1 - alpha));
  const g = Math.round(fg * alpha + bg * (1 - alpha));
  const b = Math.round(fb * alpha + bb * (1 - alpha));
  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = parseRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function computeContrast(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface ContrastAuditRow {
  id: string;
  fgToken: string;
  bgToken: string;
  fgHex: string;
  bgHex: string;
  kind: 'Resting' | 'Composited 10% Pressed';
  minRatio: number;
  ratio: number;
  passAA: boolean;
  passOutdoor: boolean;
}

const RESTING_PAIRS: Array<[string, string, number]> = [
  ['on-surface', 'surface', 4.5],
  ['on-surface', 'surface-container-high', 4.5],
  ['on-surface', 'surface-hovered', 4.5],
  ['on-surface', 'surface-pressed', 4.5],
  ['on-surface-variant', 'surface', 4.5],
  ['on-surface-variant', 'surface-container-high', 4.5],
  ['on-surface-muted', 'surface', 4.5],
  ['on-surface-muted', 'surface-container-high', 4.5],
  ['on-selected-container', 'selected-container', 4.5],
  ['outline', 'surface', 3.0],
  ['outline', 'surface-container-high', 3.0],
  ['on-primary', 'primary', 4.5],
  ['on-primary', 'primary-hovered', 4.5],
  ['on-primary', 'primary-pressed', 4.5],
  ['on-primary-container', 'primary-container', 4.5],
  ['on-primary-container', 'primary-container-hovered', 4.5],
  ['on-primary-container', 'primary-container-pressed', 4.5],
  ['primary', 'surface', 4.5],
  ['primary', 'surface-container-high', 4.5],
  ['on-secondary', 'secondary', 4.5],
  ['on-secondary', 'secondary-hovered', 4.5],
  ['on-secondary', 'secondary-pressed', 4.5],
  ['on-secondary-container', 'secondary-container', 4.5],
  ['on-secondary-container', 'secondary-container-hovered', 4.5],
  ['on-secondary-container', 'secondary-container-pressed', 4.5],
  ['on-tertiary', 'tertiary', 4.5],
  ['on-tertiary', 'tertiary-hovered', 4.5],
  ['on-tertiary', 'tertiary-pressed', 4.5],
  ['on-tertiary-container', 'tertiary-container', 4.5],
  ['tertiary', 'surface-container-high', 4.5],
  ['on-error', 'error', 4.5],
  ['on-error', 'error-hovered', 4.5],
  ['on-error', 'error-pressed', 4.5],
  ['on-error-container', 'error-container', 4.5],
  ['error', 'surface-container-high', 4.5],
  ['warning', 'surface-container-high', 4.5],
  ['success', 'surface-container-high', 4.5],
  ['info', 'surface-container-high', 4.5],
  ['inverse-on-surface', 'inverse-surface', 4.5],
  ['inverse-primary', 'inverse-surface', 4.5],
  ['inverse-error', 'inverse-surface', 4.5],
  ['on-brand', 'brand-default', 4.5],
  ['brand-deep', 'brand-subtle', 4.5],
  ['on-decorative-purple-container', 'decorative-purple-container', 4.5],
  ['on-decorative-teal-container', 'decorative-teal-container', 4.5],
  ['on-decorative-magenta-container', 'decorative-magenta-container', 4.5],
  ['on-decorative-orange-container', 'decorative-orange-container', 4.5],
  ['on-decorative-indigo-container', 'decorative-indigo-container', 4.5],
  ['on-decorative-lime-container', 'decorative-lime-container', 4.5],
];

const COMPOSITED_PAIRS: Array<[string, string, number, number]> = [
  ['on-primary', 'primary', 0.1, 4.5],
  ['on-primary-container', 'primary-container', 0.1, 4.5],
  ['on-surface', 'surface-container-low', 0.1, 4.5],
  ['on-surface', 'surface-container-high', 0.1, 4.5],
  ['on-error', 'error', 0.1, 4.5],
  ['outline', 'surface-container-high', 0.1, 3.0],
];

export function runBrowserContrastAudit(mode: ThemeMode): ContrastAuditRow[] {
  const rows: ContrastAuditRow[] = [];
  for (const [fg, bg, minRatio] of RESTING_PAIRS) {
    const fgHex = resolveColorHex(mode, fg);
    const bgHex = resolveColorHex(mode, bg);
    const ratio = computeContrast(fgHex, bgHex);
    rows.push({
      id: `${mode}-rest-${fg}-${bg}`,
      fgToken: fg,
      bgToken: bg,
      fgHex,
      bgHex,
      kind: 'Resting',
      minRatio,
      ratio,
      passAA: ratio >= minRatio,
      passOutdoor: minRatio >= 4.5 ? ratio >= 7.0 : ratio >= 3.0,
    });
  }
  for (const [fg, bg, alpha, minRatio] of COMPOSITED_PAIRS) {
    const fgHex = resolveColorHex(mode, fg);
    const bgHex = resolveColorHex(mode, bg);
    const compBg = compositeOver(fgHex, alpha, bgHex);
    const ratio = computeContrast(fgHex, compBg);
    rows.push({
      id: `${mode}-comp-${fg}-${bg}`,
      fgToken: fg,
      bgToken: `${bg} + 10% ${fg}`,
      fgHex,
      bgHex: compBg,
      kind: 'Composited 10% Pressed',
      minRatio,
      ratio,
      passAA: ratio >= minRatio,
      passOutdoor: minRatio >= 4.5 ? ratio >= 7.0 : ratio >= 3.0,
    });
  }
  return rows;
}

export function applyThemeCssVars(mode: ThemeMode, scale: ScaleFactor, outdoor: boolean): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', mode);

  const keys = getSemanticColorKeys(mode);
  for (const k of keys) {
    root.style.setProperty(`--af-${k}`, resolveColorHex(mode, k));
  }

  for (const [k, v] of Object.entries(tokensJson.spacing)) {
    if (k !== '$type' && v && typeof v === 'object' && '$value' in v && typeof v.$value === 'string') {
      root.style.setProperty(`--af-${k}`, v.$value);
    }
  }
  for (const [k, v] of Object.entries(tokensJson.corner)) {
    if (k !== '$type' && v && typeof v === 'object' && '$value' in v && typeof v.$value === 'string') {
      root.style.setProperty(`--af-${k}`, v.$value);
    }
  }
  for (const [k, v] of Object.entries(tokensJson.stroke)) {
    if (k !== '$type' && v && typeof v === 'object' && '$value' in v && typeof v.$value === 'string') {
      root.style.setProperty(`--af-${k}`, v.$value);
    }
  }
  for (const [k, v] of Object.entries(tokensJson.elevation)) {
    if (k !== '$type' && v && typeof v === 'object' && '$value' in v && v.$value && typeof v.$value === 'object') {
      const s = v.$value as { offsetX: string; offsetY: string; blur: string; spread: string; color: string };
      root.style.setProperty(`--af-shadow-${k}`, `${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${s.color}`);
    }
  }

  root.style.setProperty('--af-scale', String(scale));
  root.style.setProperty('--af-target-min', outdoor ? tokensJson.layout['target-outdoor'].$value : tokensJson.layout['target-min'].$value);
}
