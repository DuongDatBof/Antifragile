import { useEffect, useMemo, useRef, useState } from 'react';
import { FoundationDomainId } from '../pages/FoundationDomainPage';
import { MOBILE_COMPONENTS_MENU, MobileComponentMenuItem } from '../pages/InProgressComponentPage';
import { getSemanticColorKeys, toCamelCase } from '../tokens/tokenEngine';

export type RouteId =
  | 'overview'
  | 'language'
  | 'tokens'
  | 'foundations'
  | FoundationDomainId
  | 'accessibility'
  | 'cross-platform'
  | MobileComponentMenuItem['id'];

interface SearchEntry {
  group: 'Pages' | 'Components' | 'Tokens';
  label: string;
  sub: string;
  route: RouteId;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
}

const PAGE_ENTRIES: SearchEntry[] = [
  { group: 'Pages', label: 'Introduction', sub: 'Get Started', route: 'overview' },
  { group: 'Pages', label: 'Design Language', sub: 'Get Started · Principles, Voice & Glossary', route: 'language' },
  { group: 'Pages', label: 'Tokens & Theming', sub: 'Get Started · Philosophy, Naming & Usage', route: 'tokens' },
  { group: 'Pages', label: 'Color', sub: 'Foundations · 4 Pillars, Solid States & Builder', route: 'foundations' },
  { group: 'Pages', label: 'Elevation', sub: 'Foundations · Shadow Levels & Dark Tonal Depth', route: 'foundation-elevation' },
  { group: 'Pages', label: 'Icons', sub: 'Foundations · Material Symbols & SF Symbols', route: 'foundation-icons' },
  { group: 'Pages', label: 'Motion', sub: 'Foundations · Duration, Easing & Springs', route: 'foundation-motion' },
  { group: 'Pages', label: 'Shape', sub: 'Foundations · Corner Radius & Stroke Width', route: 'foundation-shape' },
  { group: 'Pages', label: 'Spacing', sub: 'Foundations · 4px Grid, Breakpoints & Targets', route: 'foundation-spacing' },
  { group: 'Pages', label: 'Typography', sub: 'Foundations · Android sp & iOS Dynamic Type', route: 'foundation-typography' },
  { group: 'Pages', label: 'Accessibility', sub: 'Standards & Parity · WCAG 2.2 Matrix & Focus Ring', route: 'accessibility' },
  { group: 'Pages', label: 'Cross-Platform Parity', sub: 'Standards & Parity · Compose & SwiftUI', route: 'cross-platform' },
];

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const compEntries: SearchEntry[] = MOBILE_COMPONENTS_MENU.map((c) => ({
      group: 'Components',
      label: c.label,
      sub: 'In Progress · MD3 & HIG',
      route: c.id,
    }));
    const colorEntries: SearchEntry[] = getSemanticColorKeys('light').map((k) => ({
      group: 'Tokens',
      label: k,
      sub: `AfTheme.colors.${toCamelCase(k)}`,
      route: 'foundations',
    }));
    return [...PAGE_ENTRIES, ...compEntries, ...colorEntries];
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!q) return PAGE_ENTRIES;
    return entries
      .filter(
        (e) =>
          e.label.toLowerCase().includes(q) ||
          e.sub.toLowerCase().includes(q) ||
          e.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [entries, q]);

  useEffect(() => {
    setActiveIdx(0);
  }, [q, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      return;
    }
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && dialogRef.current) {
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length === 0 ? 0 : (i + 1) % filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length === 0 ? 0 : (i - 1 + filtered.length) % filtered.length));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      onNavigate(filtered[activeIdx].route);
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette search"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'var(--af-scrim)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '72px 16px 16px',
      }}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        style={{
          width: '100%',
          maxWidth: '540px',
          background: 'var(--af-surface-container-high)',
          border: '1px solid var(--af-outline-variant)',
          borderRadius: 'var(--af-corner-medium, 16px)',
          overflow: 'hidden',
          boxShadow: 'var(--af-shadow-level-4)',
        }}
      >
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--af-outline-variant)', display: 'flex', gap: '8px' }}>
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, tokens, or mobile components... (↑/↓ + Enter)"
            style={{
              width: '100%',
              background: 'var(--af-surface-container-highest)',
              color: 'var(--af-on-surface)',
              border: '1px solid var(--af-outline)',
              borderRadius: 'var(--af-corner-small, 8px)',
              padding: '8px 12px',
              fontSize: '14px',
            }}
          />
          <button type="button" className="af-chip-btn" onClick={onClose}>
            Esc
          </button>
        </div>
        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '8px' }}>
          {filtered.length === 0 ? (
            <p className="af-search-empty">
              No matching pages, tokens, or components found.
            </p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={`${item.route}-${item.label}-${idx}`}
                type="button"
                className={`af-nav-link ${idx === activeIdx ? 'active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
              >
                <span>
                  <span className="af-text-meta" style={{ marginRight: '8px' }}>
                    {item.group}
                  </span>
                  {item.label}
                </span>
                <span className="af-text-meta">{item.sub}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
