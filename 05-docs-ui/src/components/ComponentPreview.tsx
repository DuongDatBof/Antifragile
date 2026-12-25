import React, { useState } from 'react';
import { PlatformView } from '../tokens/tokenEngine';
import { CodeBlock } from './CodeBlock';

interface ComponentPreviewProps {
  title: string;
  classification?: 'Shared' | 'Adapted' | 'Native';
  kotlinCode: string;
  swiftCode: string;
  platform: PlatformView;
  controls?: React.ReactNode;
  children: React.ReactNode;
}

export function ComponentPreview({
  title,
  classification,
  kotlinCode,
  swiftCode,
  platform,
  controls,
  children,
}: ComponentPreviewProps) {
  const [tab, setTab] = useState<'preview' | 'kotlin' | 'swift'>('preview');

  const activeCode = tab === 'swift' ? swiftCode : kotlinCode;
  const activeLabel = tab === 'swift' ? `${title}.swift` : `${title}.kt`;

  return (
    <div
      style={{
        border: '1px solid var(--af-outline-variant)',
        borderRadius: 'var(--af-corner-medium, 16px)',
        overflow: 'hidden',
        margin: '12px 0 24px',
        background: 'var(--af-surface-container-lowest)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 14px',
          background: 'var(--af-surface-container)',
          borderBottom: '1px solid var(--af-outline-variant)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong className="af-card-title" style={{ margin: 0 }}>{title}</strong>
          <span className="af-badge preview">Web Preview</span>
          {classification && <span className="af-badge verified">{classification}</span>}
        </div>

        <div className="af-segmented" role="tablist" aria-label={`${title} view tabs`}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'preview'}
            className={`af-seg-btn ${tab === 'preview' ? 'active' : ''}`}
            onClick={() => setTab('preview')}
          >
            Preview
          </button>
          {platform !== 'ios' && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'kotlin'}
              className={`af-seg-btn ${tab === 'kotlin' ? 'active' : ''}`}
              onClick={() => setTab('kotlin')}
            >
              Kotlin
            </button>
          )}
          {platform !== 'android' && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'swift'}
              className={`af-seg-btn ${tab === 'swift' ? 'active' : ''}`}
              onClick={() => setTab('swift')}
            >
              SwiftUI
            </button>
          )}
        </div>
      </div>

      {tab === 'preview' ? (
        <div>
          {controls && (
            <div
              style={{
                padding: '10px 14px',
                borderBottom: '1px solid var(--af-outline-variant)',
                background: 'var(--af-surface-container-low)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              {controls}
            </div>
          )}
          <div
            style={{
              padding: '32px 20px',
              minHeight: '148px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--af-surface)',
            }}
          >
            {children}
          </div>
        </div>
      ) : (
        <div style={{ padding: '12px', background: 'var(--af-surface-container-low)' }}>
          <CodeBlock code={activeCode} label={activeLabel} />
        </div>
      )}
    </div>
  );
}
