import InformationRegular from '@mingcute/react/core-regular/information';
import { useId, useState } from 'react';

interface AfInfoTipProps {
  label: string;
  content: string;
}

export function AfInfoTip({ label, content }: AfInfoTipProps) {
  const [open, setOpen] = useState(false);
  const tipId = useId();

  return (
    <span
      className="af-info-tip-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="af-info-btn"
        aria-label={label}
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
      >
        <InformationRegular size={18} color="currentColor" aria-hidden="true" />
      </button>
      {open && (
        <span id={tipId} role="tooltip" className="af-info-popover">
          {content}
        </span>
      )}
    </span>
  );
}
