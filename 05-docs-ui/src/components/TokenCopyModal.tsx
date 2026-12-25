import { useEffect, useState } from 'react';

export interface CopySnippet {
  platform: string;
  code: string;
}

export interface TokenCopyTarget {
  tokenName: string;
  summary?: string;
  snippets: CopySnippet[];
}

interface TokenCopyModalProps {
  target: TokenCopyTarget | null;
  onClose: () => void;
}

export function TokenCopyModal({ target, onClose }: TokenCopyModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    setCopiedIndex(null);
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const handleCopy = (code: string, idx: number) => {
    navigator.clipboard?.writeText(code);
    setCopiedIndex(idx);
    window.setTimeout(() => setCopiedIndex(null), 1400);
  };

  return (
    <div
      className="af-copy-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="af-copy-modal-title"
      onClick={onClose}
    >
      <div className="af-copy-modal" onClick={(e) => e.stopPropagation()}>
        <div className="af-copy-modal-header">
          <div>
            <p className="af-micro-label">COPY TOKEN CODE</p>
            <h3 id="af-copy-modal-title" className="af-h3" style={{ margin: '4px 0 0' }}>
              {target.tokenName}
            </h3>
            {target.summary && <p style={{ margin: '4px 0 0' }}>{target.summary}</p>}
          </div>
          <button
            type="button"
            className="af-chip-btn af-copy-btn"
            aria-label="Close copy dialog"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="af-copy-modal-list">
          {target.snippets.map((snippet, idx) => (
            <div key={snippet.platform} className="af-copy-modal-row">
              <div className="af-copy-modal-meta">
                <span className="af-micro-label">{snippet.platform}</span>
                <span className="af-code af-copy-modal-code">{snippet.code}</span>
              </div>
              <button
                type="button"
                className="af-chip-btn af-copy-btn"
                onClick={() => handleCopy(snippet.code, idx)}
              >
                {copiedIndex === idx ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
