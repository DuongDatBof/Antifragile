import React from 'react';

export type AfCardVariant = 'tonal' | 'outlined' | 'elevated';

export interface AfCardProps {
  /**
   * - `tonal`: Default Docs surface card (tonal fill, zero border, 16px radius).
   * - `outlined`: Bordered card (1px outline-variant) for isolated frames/previews.
   * - `elevated`: Tonal surface card paired with an elevation shadow token.
   */
  variant?: AfCardVariant;
  /** Removes vertical outer margin when placed inside a CSS grid/flex stack. */
  noMargin?: boolean;
  /** Custom box-shadow value for `variant="elevated"`. */
  shadow?: string;
  /** Renders a semantic interactive button with hover/active feedback. */
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function AfCard({
  variant = 'tonal',
  noMargin = false,
  shadow,
  onClick,
  className,
  style,
  children,
}: AfCardProps) {
  const classes = ['af-card'];
  if (variant === 'outlined') classes.push('af-card--outlined');
  if (variant === 'elevated') classes.push('af-card--elevated');
  if (noMargin) classes.push('af-card--flush');
  if (onClick) classes.push('af-card-interactive');
  if (className) classes.push(className);

  const mergedStyle: React.CSSProperties = shadow ? { ...style, boxShadow: shadow } : (style ?? {});

  if (onClick) {
    return (
      <button
        type="button"
        className={classes.join(' ')}
        style={{ textAlign: 'left', ...mergedStyle }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  return (
    <div className={classes.join(' ')} style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined}>
      {children}
    </div>
  );
}
