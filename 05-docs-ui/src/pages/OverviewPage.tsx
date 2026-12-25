import { AfCard } from '../components/AfCard';
import { RouteId } from '../components/SearchModal';

export function OverviewPage({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  return (
    <div>
      <p className="af-eyebrow">GET STARTED · INTRODUCTION</p>
      <h1 className="af-h1">Introduction</h1>
      <p className="af-lead">
        Antifragile Design System is a personal, token-driven foundation for <strong>Android</strong>, <strong>iOS</strong>, and
        the <strong>web</strong>. I built it to connect Material Design 3, Apple Human Interface Guidelines, and web accessibility
        standards through one shared vocabulary.
      </p>
      <ol>
        <li>Keep raw values in a semantic token layer so designers pick intent and each platform resolves native metrics.</li>
        <li>Share role names across design, Android, iOS, and the web to shorten handoff.</li>
        <li>Stay modular so core rules adapt across functional products.</li>
      </ol>

      <h2 id="open-code" className="af-h2">Designer–Developer Shared Clarity</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', margin: '16px 0' }}>
        <AfCard noMargin>
          <strong className="af-card-title">For Designers</strong>
          <p>
            Apply colors, text styles, and spacing by role. Toggle optional parts with boolean properties.
          </p>
        </AfCard>
        <AfCard noMargin>
          <strong className="af-card-title">For Developers</strong>
          <p>
            Read design intent from the shared role name; each platform maps it to Jetpack Compose, SwiftUI, or CSS custom
            properties automatically.
          </p>
        </AfCard>
      </div>

      <h2 id="how-it-works" className="af-h2">How the System Works</h2>
      <ol>
        <li><strong>Isolate raw values:</strong> Palettes, font sizes, and spacing live separate from screens and components.</li>
        <li><strong>Name by purpose:</strong> Surfaces, text, actions, and status roles keep consistent names across Light, Dark, Android, iOS, and the web.</li>
        <li><strong>Adapt per platform:</strong> Keep one mental model while preserving native scaling, touch ergonomics, and navigation.</li>
      </ol>

      <h2 id="trade-offs" className="af-h2">Trade-offs &amp; Where This System Fits</h2>
      <p>
        This system favors speed, clarity, and consistency on functional products such as mobile apps, dashboards, settings flows,
        and content-driven web apps. Reaching that stability comes with deliberate constraints.
      </p>
      <p>
        Because accent color stays capped near 5% of screen area, layouts follow a 4/8 spacing rhythm, system fonts handle
        default text, and every pair passes WCAG 2.2 AA contrast, visual expression stays restrained. Products driven by strong
        personal voice, bespoke brand art direction, experimental grids, or complex creative motion—such as campaign microsites,
        artistic portfolios, or 3D interactive storytelling—will find these guardrails too tight.
      </p>
      <p>
        If you build a highly expressive product, treat this system as a structural baseline for core utility flows (forms,
        navigation, dialogs, and accessibility) while letting hero layouts and bespoke motion live in a separate creative layer.
      </p>

      <h2 id="next-steps" className="af-h2">Explore the Documentation</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <AfCard noMargin onClick={() => onNavigate('language')}>
          <strong className="af-card-title" style={{ marginBottom: '4px' }}>Design Language →</strong>
          <span className="af-card-desc">
            Review principles, voice, writing rules, shared glossary, and brand guardrails.
          </span>
        </AfCard>
        <AfCard noMargin onClick={() => onNavigate('tokens')}>
          <strong className="af-card-title" style={{ marginBottom: '4px' }}>Tokens &amp; Theming →</strong>
          <span className="af-card-desc">
            Explore the two-tier naming formula, theming usage, and live token lookup.
          </span>
        </AfCard>
        <AfCard noMargin onClick={() => onNavigate('foundations')}>
          <strong className="af-card-title" style={{ marginBottom: '4px' }}>Color System →</strong>
          <span className="af-card-desc">
            Review perceptual contrast formulas, four color pillars, solid interactive states, and tonal/translucent rules.
          </span>
        </AfCard>
      </div>
    </div>
  );
}
