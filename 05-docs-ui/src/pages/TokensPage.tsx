import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';
import { CodeBlock } from '../components/CodeBlock';
import { RouteId } from '../components/SearchModal';
import { TokenFormulaDiagram, TwoTierFlowDiagram } from '../components/TokenFormulaDiagram';

export function TokensPage({ onNavigate }: { onNavigate?: (route: RouteId) => void }) {
  const [usageTab, setUsageTab] = useState<'android' | 'ios' | 'web' | 'figma'>('android');

  return (
    <div>
      <p className="af-eyebrow">GET STARTED · TOKENS &amp; THEMING</p>
      <h1 className="af-h1">Token Philosophy, Naming &amp; Usage</h1>
      <p className="af-lead">
        A two-tier aliasing model separates raw palette primitives (Tier 1) from functional UI roles (Tier 2) across Light, Dark,
        Android, iOS, and the web.
      </p>

      <h2 id="md3-vs-hig" className="af-h2">Why Material Design 3 Naming Over Apple HIG</h2>
      <p>
        Antifragile adopts role-pair naming across both platforms so contrast pairing, depth, and brand neutrality read directly
        from the token name:
      </p>
      <AfTable>
        <thead>
          <tr>
            <th>Axis</th>
            <th>Material Design 3 Style (Adopted)</th>
            <th>Apple HIG Style</th>
            <th>Cross-Platform Advantage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Contrast Pairing</strong></td>
            <td>Explicit <span className="af-code">role</span> + <span className="af-code">on-role</span> pairs (<span className="af-code">primary / on-primary</span>)</td>
            <td>Unpaired <span className="af-code">label</span> vs. <span className="af-code">systemBackground</span></td>
            <td>Designers and engineers read valid foreground/background pairs directly from the name.</td>
          </tr>
          <tr>
            <td><strong>Surface Depth</strong></td>
            <td>Unified 6-step ladder (<span className="af-code">surface-container-lowest → highest</span>)</td>
            <td>Split <span className="af-code">standard</span> vs. <span className="af-code">grouped</span> + Base/Elevated</td>
            <td>One linear surface scale covers cards, sheets, dialogs, and Dark Mode elevation on both OSes.</td>
          </tr>
          <tr>
            <td><strong>Brand Neutrality</strong></td>
            <td>Pure functional roles (<span className="af-code">primary</span>, <span className="af-code">error</span>)</td>
            <td>Physical hue names (<span className="af-code">systemBlue</span>, <span className="af-code">systemRed</span>)</td>
            <td>Swapping a project brand changes Tier 1/Tier 2 values with zero token renames.</td>
          </tr>
          <tr>
            <td><strong>Code Mapping</strong></td>
            <td>1:1 in Compose <span className="af-code">ColorScheme</span> &amp; SwiftUI <span className="af-code">AfTheme</span></td>
            <td>UIKit/SwiftUI-specific; awkward in Compose</td>
            <td>Identical <span className="af-code">camelCase</span> identifiers across Kotlin and Swift.</td>
          </tr>
        </tbody>
      </AfTable>

      <h2 id="naming-and-tiers" className="af-h2">Naming Formula &amp; Token Tiering Rules</h2>
      <p>
        Each token name is built from ordered blocks distinguished by neutral tonal steps: darker tonal fills mark required
        segments, lighter fills mark optional modifiers, and mid-tone fills mark isolated brand segments.
      </p>
      <TokenFormulaDiagram />

      <h3 className="af-h3">5 Guardrails for Managing Token Tiers</h3>
      <ol>
        <li><strong>Max alias depth = 2:</strong> Components bind Tier 2 only; Tier 2 aliases Tier 1.</li>
        <li><strong>Defer Tier 3:</strong> Add component tokens only when ≥ 3 components share the same override (ADR-002).</li>
        <li><strong>No mode or hue names:</strong> Avoid names like <span className="af-code">dark-card</span> or <span className="af-code">blue-cta</span> in Tier 2.</li>
        <li><strong>Scoped Figma variables:</strong> Lock fills, text, and strokes to their matching scope; avoid <span className="af-code">ALL_SCOPES</span>.</li>
        <li><strong>Solid state tokens:</strong> Bind one solid token per interactive or disabled state (<span className="af-code">*-hovered</span>, <span className="af-code">*-pressed</span>, <span className="af-code">*-disabled</span>).</li>
      </ol>

      <h2 id="architecture" className="af-h2">How Two-Tier Resolution Works</h2>
      <TwoTierFlowDiagram />

      <h2 id="usage-theming" className="af-h2">Token Handoff: Figma to Code</h2>
      <p>
        Developers read the semantic role chosen in Figma and bind the matching <span className="af-code">AfTheme</span> identifier;
        theme mode and platform units resolve automatically.
      </p>

      <AfTable>
        <thead>
          <tr>
            <th>Layer</th>
            <th>Designer in Figma</th>
            <th>Auto-Resolves On</th>
            <th>Developer Calls in Code</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Color &amp; Surface</strong></td>
            <td>Binds <span className="af-code">color/surface-container-low</span> and <span className="af-code">color/on-surface</span></td>
            <td>Light / Dark mode switch</td>
            <td><span className="af-code">AfTheme.colors.surfaceContainerLow</span>, <span className="af-code">onSurface</span></td>
          </tr>
          <tr>
            <td><strong>Typography</strong></td>
            <td>Applies <span className="af-code">type/title-medium</span></td>
            <td>Android <span className="af-code">sp</span> / iOS <span className="af-code">pt</span></td>
            <td><span className="af-code">AfTypography.titleMedium</span> / <span className="af-code">MaterialTheme.typography.titleMedium</span></td>
          </tr>
          <tr>
            <td><strong>Spacing &amp; Shape</strong></td>
            <td>Applies <span className="af-code">space/16</span> and <span className="af-code">corner/medium</span></td>
            <td>Shared <span className="af-code">4dp / 4pt</span> grid</td>
            <td><span className="af-code">AfTheme.spacing.space16</span>, <span className="af-code">AfTheme.corners.cornerMedium</span></td>
          </tr>
        </tbody>
      </AfTable>

      <AfCard>
        <div className="af-segmented" role="group" aria-label="Platform usage example" style={{ marginBottom: '12px' }}>
          <button type="button" className={`af-seg-btn ${usageTab === 'android' ? 'active' : ''}`} onClick={() => setUsageTab('android')}>
            Android (Compose)
          </button>
          <button type="button" className={`af-seg-btn ${usageTab === 'ios' ? 'active' : ''}`} onClick={() => setUsageTab('ios')}>
            iOS (SwiftUI)
          </button>
          <button type="button" className={`af-seg-btn ${usageTab === 'web' ? 'active' : ''}`} onClick={() => setUsageTab('web')}>
            Web (CSS)
          </button>
          <button type="button" className={`af-seg-btn ${usageTab === 'figma' ? 'active' : ''}`} onClick={() => setUsageTab('figma')}>
            Figma Variables
          </button>
        </div>

        {usageTab === 'android' && (
          <CodeBlock
            label="Android · AfTheme.kt"
            code={`AfTheme(darkTheme = isSystemInDarkTheme()) {
    Surface(
        color = AfTheme.colors.surfaceContainerLow,
        shape = RoundedCornerShape(AfTheme.corners.cornerMedium)
    ) {
        Text(
            text = "Order confirmed",
            style = MaterialTheme.typography.titleMedium,
            color = AfTheme.colors.onSurface,
            modifier = Modifier.padding(AfTheme.spacing.space16)
        )
    }
}`}
          />
        )}

        {usageTab === 'ios' && (
          <CodeBlock
            label="iOS · AfTheme.swift"
            code={`struct OrderCard: View {
    @Environment(\\.afTheme) private var theme

    var body: some View {
        Text("Order confirmed")
            .font(AfTypography.titleMedium)
            .foregroundStyle(theme.colors.onSurface)
            .padding(AfSpacing.space16)
            .background(theme.colors.surfaceContainerLow)
            .clipShape(RoundedRectangle(cornerRadius: AfCorners.cornerMedium))
    }
}`}
          />
        )}

        {usageTab === 'web' && (
          <CodeBlock
            label="Web · af-tokens.css"
            code={`.order-card {
  background: var(--af-surface-container-low);
  color: var(--af-on-surface);
  padding: var(--af-space-16);
  border-radius: var(--af-corner-medium);
}`}
          />
        )}

        {usageTab === 'figma' && (
          <CodeBlock
            label="Figma Variables Workflow"
            code={`1. Bind components ONLY to the Theme collection (never Global primitives).
2. Use "/" grouped names in Figma:
   - color/surface-container-low
   - color/on-surface
   - space/16
   - corner/medium
3. Switch Light / Dark on the parent screen frame—semantic bindings resolve automatically.`}
          />
        )}
      </AfCard>

      {onNavigate && (
        <AfCard style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <strong className="af-card-title" style={{ marginBottom: '4px' }}>
              Explore Concrete Token Values in Foundations
            </strong>
            <span className="af-card-desc">
              Inspect live color swatches, token builders, elevation shadows, icons, motion curves, shapes, spacing, and typography scales.
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(['foundations', 'foundation-typography', 'foundation-elevation', 'foundation-icons', 'foundation-motion', 'foundation-shape', 'foundation-spacing'] as RouteId[]).map((r) => (
              <button key={r} type="button" className="af-chip-btn" onClick={() => onNavigate(r)}>
                {r === 'foundations' ? 'Color →' : `${r.replace('foundation-', '').replace(/^./, (c) => c.toUpperCase())} →`}
              </button>
            ))}
          </div>
        </AfCard>
      )}
    </div>
  );
}
