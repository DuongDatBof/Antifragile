import React from 'react';

export type AfTableVariant = 'baseline' | 'editorial';

export interface AfTableProps {
  /**
   * - `baseline`: Default Antifragile DS table (bordered container + rounded corners).
   * - `editorial`: Docs Override table (borderless container + horizontal bottom dividers only).
   */
  variant?: AfTableVariant;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function AfTable({
  variant = 'editorial',
  ariaLabel,
  className,
  style,
  children,
}: AfTableProps) {
  const wrapVariant = variant === 'baseline' ? 'af-table-wrap--baseline' : 'af-table-wrap--editorial';
  const tableVariant = variant === 'baseline' ? 'af-table--baseline' : 'af-table--editorial';

  return (
    <div
      className={`af-table-wrap ${wrapVariant}${className ? ` ${className}` : ''}`}
      style={style}
    >
      <table className={`af-table ${tableVariant}`} aria-label={ariaLabel}>
        {children}
      </table>
    </div>
  );
}
