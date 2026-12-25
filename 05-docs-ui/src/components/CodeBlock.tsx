import CheckRegular from '@mingcute/react/core-regular/check';
import CopyRegular from '@mingcute/react/core-regular/copy';
import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  label?: string;
  maxHeight?: string;
}

export function CodeBlock({ code, label, maxHeight }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="af-codeblock">
      <div className="af-codeblock-header">
        <span className="af-codeblock-label">{label ?? 'Code'}</span>
        <button type="button" className="af-codeblock-copy" onClick={handleCopy}>
          <span className="af-inline-icon">
            {copied ? (
              <CheckRegular size={12} color="currentColor" aria-hidden="true" />
            ) : (
              <CopyRegular size={12} color="currentColor" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </span>
        </button>
      </div>
      <pre className="af-pre af-codeblock-pre" style={maxHeight ? { maxHeight } : undefined}>
        {code}
      </pre>
    </div>
  );
}
