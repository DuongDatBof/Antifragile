import { useState } from 'react';
import { AfCard } from '../components/AfCard';
import { AfTable } from '../components/AfTable';
import { CodeBlock } from '../components/CodeBlock';
import { PARITY_MATRIX } from '../data/dsData';
import { generatedFiles, PlatformView } from '../tokens/tokenEngine';

export function CrossPlatformPage({ platform }: { platform: PlatformView }) {
  const [filterClass, setFilterClass] = useState<'All' | 'Shared' | 'Adapted' | 'Native'>('All');
  const [androidFileIdx, setAndroidFileIdx] = useState(0);
  const [iosFileIdx, setIosFileIdx] = useState(0);

  const rows = PARITY_MATRIX.filter((r) => filterClass === 'All' || r.classification === filterClass);

  return (
    <div>
      <p className="af-eyebrow">STANDARDS &amp; PARITY · CROSS-PLATFORM PARITY</p>
      <h1 className="af-h1">Selective Parity: Android Compose &amp; iOS SwiftUI</h1>
      <p className="af-lead">
        Semantic token names stay identical across Android and iOS while metrics and navigation adapt to Material Design 3 and
        Apple HIG (ADR-001).
      </p>
      <span className="af-badge verified">Verified · M3 &amp; HIG Parity · Compose &amp; SwiftUI</span>

      <h2 id="parity-matrix" className="af-h2">M3 vs. HIG Classification Matrix</h2>
      <AfCard style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--af-on-surface)' }}>
          Active platform view: <strong style={{ color: 'var(--af-on-surface)' }}>{platform === 'both' ? 'Compare (Android + iOS)' : platform.toUpperCase()}</strong>
        </span>
        <div className="af-segmented" role="group" aria-label="Filter parity classification">
          {(['All', 'Shared', 'Adapted', 'Native'] as const).map((c) => (
            <button key={c} type="button" className={`af-seg-btn ${filterClass === c ? 'active' : ''}`} onClick={() => setFilterClass(c)}>
              {c}
            </button>
          ))}
        </div>
      </AfCard>

      <AfTable>
        <thead>
          <tr>
            <th>Component</th>
            <th>Class</th>
            {platform !== 'ios' && <th>Android (Compose M3)</th>}
            {platform !== 'android' && <th>iOS (SwiftUI / HIG)</th>}
            <th>Rationale</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.component}>
              <td><strong>{r.component}</strong></td>
              <td><span className="af-badge verified">{r.classification}</span></td>
              {platform !== 'ios' && <td><span className="af-code">{r.android}</span></td>}
              {platform !== 'android' && <td><span className="af-code">{r.ios}</span></td>}
              <td>{r.rationale}</td>
            </tr>
          ))}
        </tbody>
      </AfTable>

      <h2 id="generated-code" className="af-h2">Generated AfTheme Runtime Code (Zero-Drift Pipeline)</h2>
      <p>
        Generated directly by <span className="af-code">.\04-tokens\scripts\build-tokens.ps1</span> from{' '}
        <span className="af-code">04-tokens/tokens.json</span>.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: platform === 'both' ? 'repeat(auto-fit, minmax(320px, 1fr))' : '1fr', gap: '16px' }}>
        {platform !== 'ios' && (
          <AfCard noMargin>
            <strong className="af-card-title" style={{ marginBottom: '10px' }}>Android Compose (04-tokens/build/android/)</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
              {generatedFiles.android.map((f, idx) => (
                <button
                  key={f.name}
                  type="button"
                  className={`af-chip-btn ${androidFileIdx === idx ? 'active' : ''}`}
                  onClick={() => setAndroidFileIdx(idx)}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <CodeBlock
              code={generatedFiles.android[androidFileIdx].code}
              label={generatedFiles.android[androidFileIdx].name}
              maxHeight="360px"
            />
          </AfCard>
        )}

        {platform !== 'android' && (
          <AfCard noMargin>
            <strong className="af-card-title" style={{ marginBottom: '10px' }}>iOS SwiftUI (04-tokens/build/ios/)</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
              {generatedFiles.ios.map((f, idx) => (
                <button
                  key={f.name}
                  type="button"
                  className={`af-chip-btn ${iosFileIdx === idx ? 'active' : ''}`}
                  onClick={() => setIosFileIdx(idx)}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <CodeBlock
              code={generatedFiles.ios[iosFileIdx].code}
              label={generatedFiles.ios[iosFileIdx].name}
              maxHeight="360px"
            />
          </AfCard>
        )}
      </div>

      <h2 id="dod" className="af-h2">Dual-OS Definition of Done</h2>
      <p>
        A component ships after both platforms consume generated <span className="af-code">AfTheme</span> tokens and pass
        on-device QA (scaling, TalkBack, VoiceOver, and focus order). Hardware verification stays{' '}
        <span className="af-badge pending">Pending</span> until tested on physical devices.
      </p>
    </div>
  );
}
