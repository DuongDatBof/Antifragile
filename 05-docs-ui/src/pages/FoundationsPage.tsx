import { AfCard } from '../components/AfCard';
import { ColorTokenBuilder } from '../components/ColorTokenBuilder';
import { ColorStatesShowcase, PaletteZoneDiagram } from '../components/ColorVisualGuides';
import { resolveColorHex, ThemeMode } from '../tokens/tokenEngine';

const DECORATIVE_HUES = ['purple', 'teal', 'magenta', 'orange', 'indigo', 'lime'] as const;

export function FoundationsPage({ mode }: { mode: ThemeMode }) {
  return (
    <div>
      <p className="af-eyebrow">FOUNDATIONS · COLOR ({mode.toUpperCase()})</p>
      <h1 className="af-h1">Color</h1>
      <p className="af-lead">
        Choose accessible colors by role using perceptual tone steps, predictable WCAG contrast pairs, and solid interactive states.
      </p>

      {/* SECTION 1: PERCEPTUAL SPACE & WCAG PAIRING */}
      <h2 id="color-formula" className="af-h2">Perceptual Lightness &amp; WCAG Pairing</h2>
      <p>
        Build ramps in a perceptually uniform space (<strong>OKLCH</strong> or <strong>HCT</strong>, Tone 0–100) so tone gaps
        predict contrast consistently across hues:
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', margin: '16px 0 24px' }}>
        <AfCard noMargin>
          <div className="af-code" style={{ display: 'inline-block', marginBottom: '10px', fontWeight: 700, padding: '4px 10px' }}>
            ΔTone ≥ 40 → ≥ 3.17:1
          </div>
          <p>Borders, icons, focus rings, and large text.</p>
        </AfCard>
        <AfCard noMargin>
          <div className="af-code" style={{ display: 'inline-block', marginBottom: '10px', fontWeight: 700, padding: '4px 10px' }}>
            ΔTone ≥ 51 → ≥ 4.50:1
          </div>
          <p>Standard WCAG 2.2 AA body text.</p>
        </AfCard>
        <AfCard noMargin>
          <div className="af-code" style={{ display: 'inline-block', marginBottom: '10px', fontWeight: 700, padding: '4px 10px' }}>
            ΔTone ≥ 63 → ≥ 7.00:1
          </div>
          <p>WCAG AAA and high-glare outdoor text.</p>
        </AfCard>
      </div>

      {/* SECTION 2: HOW TO CHOOSE COLORS BY ROLE */}
      <h2 id="choose-by-role" className="af-h2">Choosing Colors by Role (Any Palette)</h2>
      <p>
        Pick tokens from fixed tone zones so contrast stays consistent across Light and Dark modes. Hover or focus any{' '}
        <strong>i</strong> icon for details.
      </p>
      <PaletteZoneDiagram mode={mode} />

      {/* Decorative live preview strip */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '10px 0 20px' }}>
        {DECORATIVE_HUES.map((hue) => {
          const bg = resolveColorHex(mode, `decorative-${hue}-container`);
          const fg = resolveColorHex(mode, `on-decorative-${hue}-container`);
          return (
            <div
              key={hue}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 12px',
                borderRadius: '9999px',
                background: bg,
                color: fg,
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              <span>{hue}</span>
              <span style={{ opacity: 0.85, fontFamily: 'var(--af-font-mono)', fontSize: '11px' }}>{bg}</span>
            </div>
          );
        })}
      </div>

      {/* SECTION 3: STATES & STYLES */}
      <h2 id="states-materials" className="af-h2">States</h2>
      <p>
        Antifragile binds one solid token per interactive state (ADR-006). Switch between button styles below to compare state
        feedback and visual emphasis.
      </p>
      <ColorStatesShowcase mode={mode} />

      {/* SECTION 4: PROJECT EXTENSIONS */}
      <h2 id="project-extensions" className="af-h2">Extending for a Specific Project</h2>
      <p>
        Keep Core brand-neutral. When a project needs custom brand hues or domain-specific roles (such as recording or VIP
        indicators), layer them outside Core in three steps:
      </p>
      <ol>
        <li>
          <strong>Generate contrast-first ramps:</strong> Build 10 tone stops (interactive roles with hover/pressed) or 5 stops
          (static roles) in HCT or Adobe Leonardo.
        </li>
        <li>
          <strong>Package as a 4-role quartet:</strong> Always define base, foreground, tonal container, and container foreground
          together (adding hover/pressed if clickable).
        </li>
        <li>
          <strong>Isolate in Figma &amp; Code:</strong> Keep custom primitives and extended roles in the project file, and expose
          them in Compose (CompositionLocal) and SwiftUI (Environment) with identical camelCase names.
        </li>
      </ol>

      {/* SECTION 5: INTERACTIVE BUILDER */}
      <h2 id="color-builder" className="af-h2">Interactive Color Token Builder</h2>
      <p>
        Explore exact semantic token names, Figma groups, Light/Dark contrast ratios, and Compose / SwiftUI identifiers below:
      </p>
      <ColorTokenBuilder mode={mode} />
    </div>
  );
}
