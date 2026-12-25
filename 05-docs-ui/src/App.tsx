import ArrowLeftRegular from '@mingcute/react/core-regular/arrow-left';
import ArrowRightRegular from '@mingcute/react/core-regular/arrow-right';
import DownSmallRegular from '@mingcute/react/core-regular/down-small';
import MenuRegular from '@mingcute/react/core-regular/menu';
import MoonRegular from '@mingcute/react/core-regular/moon';
import RightSmallRegular from '@mingcute/react/core-regular/right-small';
import SearchRegular from '@mingcute/react/core-regular/search';
import SunRegular from '@mingcute/react/core-regular/sun';
import { useEffect, useMemo, useState } from 'react';
import { RouteId, SearchModal } from './components/SearchModal';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { CrossPlatformPage } from './pages/CrossPlatformPage';
import { DesignLanguageGuidePage } from './pages/DesignLanguageGuidePage';
import { FoundationDomainId, FoundationDomainPage } from './pages/FoundationDomainPage';
import { FoundationsPage } from './pages/FoundationsPage';
import { InProgressComponentPage, MOBILE_COMPONENTS_MENU } from './pages/InProgressComponentPage';
import { OverviewPage } from './pages/OverviewPage';
import { TokensPage } from './pages/TokensPage';
import { applyThemeCssVars, PlatformView, ThemeMode } from './tokens/tokenEngine';

const FOUNDATION_DOMAIN_IDS: FoundationDomainId[] = [
  'foundation-elevation',
  'foundation-icons',
  'foundation-motion',
  'foundation-shape',
  'foundation-spacing',
  'foundation-typography',
];

const NAV_GROUPS: Array<{ label: string; items: Array<{ id: RouteId; label: string }> }> = [
  {
    label: 'Get Started',
    items: [
      { id: 'overview', label: 'Introduction' },
      { id: 'language', label: 'Design Language' },
      { id: 'tokens', label: 'Tokens & Theming' },
    ],
  },
  {
    label: 'Foundations',
    items: [
      { id: 'foundations', label: 'Color' },
      { id: 'foundation-typography', label: 'Typography' },
      { id: 'foundation-elevation', label: 'Elevation' },
      { id: 'foundation-icons', label: 'Icons' },
      { id: 'foundation-motion', label: 'Motion' },
      { id: 'foundation-shape', label: 'Shape' },
      { id: 'foundation-spacing', label: 'Spacing' },
    ],
  },
  {
    label: 'Standards & Parity',
    items: [
      { id: 'accessibility', label: 'Accessibility' },
      { id: 'cross-platform', label: 'Cross-Platform Parity' },
    ],
  },
  {
    label: 'Mobile Components (In Progress)',
    items: MOBILE_COMPONENTS_MENU.map((c) => ({ id: c.id, label: c.label })),
  },
];

const TOC_MAP: Partial<Record<RouteId, Array<{ id: string; label: string }>>> = {
  overview: [
    { id: 'open-code', label: 'Designer–Dev Clarity' },
    { id: 'how-it-works', label: 'Token Pipeline' },
    { id: 'trade-offs', label: 'Trade-offs & Limits' },
    { id: 'next-steps', label: 'Explore Docs' },
  ],
  language: [
    { id: 'vision-non-goals', label: 'Vision & Non-Goals' },
    { id: 'principles', label: 'Core Principles' },
    { id: 'voice-tone', label: 'Voice & Tone' },
    { id: 'writing-microcopy', label: 'Writing & Microcopy' },
    { id: 'terminology', label: 'Terminology & Glossary' },
    { id: 'brand-assets', label: 'Brand Assets' },
    { id: 'a11y-i18n', label: 'Accessibility & i18n' },
  ],
  tokens: [
    { id: 'md3-vs-hig', label: 'MD3 vs. HIG Naming' },
    { id: 'naming-and-tiers', label: 'Naming Formula & Guardrails' },
    { id: 'architecture', label: 'Two-Tier Resolution' },
    { id: 'usage-theming', label: 'Token Handoff' },
  ],
  foundations: [
    { id: 'color-formula', label: 'Perceptual & WCAG' },
    { id: 'choose-by-role', label: 'Choosing by Role' },
    { id: 'states-materials', label: 'States' },
    { id: 'project-extensions', label: 'Project Extensions' },
    { id: 'color-builder', label: 'Color Token Builder' },
  ],
  'foundation-elevation': [
    { id: 'elevation-scale', label: 'Elevation Levels' },
    { id: 'elevation-rules', label: 'Designer & Dev Rules' },
  ],
  'foundation-icons': [],
  'foundation-motion': [
    { id: 'motion-duration', label: 'Duration Tokens' },
    { id: 'motion-easing', label: 'Easing Curves' },
    { id: 'motion-spring', label: 'Native Springs' },
  ],
  'foundation-shape': [
    { id: 'shape-corners', label: 'Corner Radius Scale' },
    { id: 'shape-strokes', label: 'Stroke Width Tokens' },
  ],
  'foundation-spacing': [
    { id: 'safe-area-shell', label: 'Safe-Area Shell' },
    { id: 'spacing-guidance', label: 'When to Use & Do/Don\'t' },
    { id: 'spacing-scale', label: 'Spacing Scale' },
    { id: 'layout-targets', label: 'Grid & Touch Targets' },
    { id: 'spacing-a11y', label: 'A11y & Mapping' },
  ],
  'foundation-typography': [
    { id: 'type-coupling', label: 'Type & Spacing Coupling' },
    { id: 'type-guidance', label: 'When to Use & Do/Don\'t' },
    { id: 'type-scale', label: 'Cross-Platform Scale' },
    { id: 'type-variants', label: 'Variants & A11y' },
  ],
  accessibility: [
    { id: 'a11y-standards', label: 'WCAG Thresholds' },
    { id: 'contrast-matrix', label: 'Contrast Workflow & Template' },
    { id: 'focus-motor', label: 'Focus, Touch & Gestures' },
    { id: 'readers-os', label: 'Screen Readers & OS Modes' },
    { id: 'figma-handoff', label: 'Figma A11y Handoff' },
  ],
  'cross-platform': [
    { id: 'parity-matrix', label: 'M3 vs. HIG Matrix' },
    { id: 'generated-code', label: 'Generated AfTheme' },
    { id: 'dod', label: 'Dual-OS Definition' },
  ],
};

const VALID_ROUTES = new Set<string>(NAV_GROUPS.flatMap((g) => g.items.map((i) => i.id)));

function initialRoute(): RouteId {
  const param = new URLSearchParams(window.location.search).get('page');
  if (param && VALID_ROUTES.has(param)) return param as RouteId;
  return 'overview';
}

function initialPlatform(): PlatformView {
  const param = new URLSearchParams(window.location.search).get('platform');
  if (param === 'android' || param === 'ios' || param === 'both') return param;
  const saved = localStorage.getItem('af-platform');
  if (saved === 'android' || saved === 'ios' || saved === 'both') return saved;
  return 'both';
}

export function App() {
  const [route, setRoute] = useState<RouteId>(initialRoute);
  const [mode, setMode] = useState<ThemeMode>(() => (localStorage.getItem('af-mode') === 'dark' ? 'dark' : 'light'));
  const [platform, setPlatform] = useState<PlatformView>(initialPlatform);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string>('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'Get Started': true,
    Foundations: true,
    'Standards & Parity': true,
    'Mobile Components (In Progress)': false,
  });

  const flatNav = useMemo(
    () => NAV_GROUPS.flatMap((g) => g.items.map((item) => ({ ...item, group: g.label }))),
    []
  );
  const currentIdx = flatNav.findIndex((item) => item.id === route);
  const currentMeta = flatNav[currentIdx] ?? flatNav[0];
  const prevPage = currentIdx > 0 ? flatNav[currentIdx - 1] : null;
  const nextPage = currentIdx < flatNav.length - 1 ? flatNav[currentIdx + 1] : null;

  useEffect(() => {
    applyThemeCssVars(mode, 1, false);
    localStorage.setItem('af-mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('af-platform', platform);
    const url = new URL(window.location.href);
    url.searchParams.set('platform', platform);
    url.searchParams.set('page', route);
    window.history.replaceState({}, '', url.toString());
  }, [platform, route]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll-Spy for Sticky TOC
  useEffect(() => {
    const tocItems = TOC_MAP[route] ?? [];
    setActiveAnchor(tocItems[0]?.id ?? '');
    const headings = tocItems
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveAnchor(visible.target.id);
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.1 }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [route]);

  const navigate = (next: RouteId) => {
    setRoute(next);
    setMobileNavOpen(false);
    const grp = NAV_GROUPS.find((g) => g.items.some((item) => item.id === next));
    if (grp) {
      setOpenGroups((prev) => (prev[grp.label] ? prev : { ...prev, [grp.label]: true }));
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const grp = NAV_GROUPS.find((g) => g.items.some((item) => item.id === route));
    if (grp) {
      setOpenGroups((prev) => (prev[grp.label] ? prev : { ...prev, [grp.label]: true }));
    }
  }, [route]);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const renderSidebarGroups = () =>
    NAV_GROUPS.map((grp) => {
      const isOpen = Boolean(openGroups[grp.label]);
      const panelId = `nav-group-${grp.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      return (
        <div key={grp.label} className="af-nav-group">
          <button
            type="button"
            className="af-nav-group-toggle"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleGroup(grp.label)}
          >
            <span>{grp.label}</span>
            {isOpen ? (
              <DownSmallRegular size={16} color="currentColor" aria-hidden="true" />
            ) : (
              <RightSmallRegular size={16} color="currentColor" aria-hidden="true" />
            )}
          </button>
          {isOpen && (
            <div id={panelId} className="af-nav-group-items">
              {grp.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`af-nav-link ${route === item.id ? 'active' : ''}`}
                  aria-current={route === item.id ? 'page' : undefined}
                  onClick={() => navigate(item.id)}
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      );
    });

  return (
    <div className="af-shell">
      <a
        href="#main-content"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '8px',
          background: 'var(--af-primary)',
          color: 'var(--af-on-primary)',
          padding: '8px 12px',
          borderRadius: '8px',
          zIndex: 100,
        }}
        onFocus={(e) => {
          e.currentTarget.style.left = '8px';
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = '-9999px';
        }}
      >
        Skip to main content
      </a>

      <header className="af-header">
        <div className="af-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              className="af-chip-btn af-mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              <MenuRegular size={16} color="currentColor" aria-hidden="true" />
              <span>Menu</span>
            </button>
            <div className="af-brand">
              <span className="af-wordmark">ANTIFRAGILE</span>
              <span className="af-version-pill">v0.1.0</span>
            </div>
          </div>

          <div className="af-toolbar">
            <button type="button" className="af-search-trigger" onClick={() => setSearchOpen(true)}>
              <span className="af-inline-icon">
                <SearchRegular size={14} color="currentColor" aria-hidden="true" />
                <span>Search docs...</span>
              </span>
              <span className="af-text-secondary" style={{ fontWeight: 600 }}>Ctrl K</span>
            </button>

            <div className="af-segmented" role="group" aria-label="Platform switcher">
              {([
                { id: 'both', label: 'Compare' },
                { id: 'android', label: 'Android' },
                { id: 'ios', label: 'iOS' },
              ] as const).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`af-seg-btn ${platform === p.id ? 'active' : ''}`}
                  onClick={() => setPlatform(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="af-segmented" role="group" aria-label="Color theme">
              <button type="button" className={`af-seg-btn ${mode === 'light' ? 'active' : ''}`} onClick={() => setMode('light')}>
                <span className="af-inline-icon">
                  <SunRegular size={14} color="currentColor" aria-hidden="true" />
                  <span>Light</span>
                </span>
              </button>
              <button type="button" className={`af-seg-btn ${mode === 'dark' ? 'active' : ''}`} onClick={() => setMode('dark')}>
                <span className="af-inline-icon">
                  <MoonRegular size={14} color="currentColor" aria-hidden="true" />
                  <span>Dark</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileNavOpen && (
        <div
          style={{
            background: 'var(--af-surface-container-low)',
            borderBottom: '1px solid var(--af-outline-variant)',
            padding: '12px 16px',
          }}
        >
          {renderSidebarGroups()}
        </div>
      )}

      <div className="af-main-grid">
        <nav className="af-sidebar" aria-label="Documentation sections">
          {renderSidebarGroups()}
        </nav>

        <main id="main-content" className="af-content">
          <div className="af-breadcrumb-row">
            <nav aria-label="Breadcrumb" className="af-inline-icon">
              <span>Docs</span>
              <RightSmallRegular size={14} color="currentColor" aria-hidden="true" />
              <span>{currentMeta.group}</span>
              <RightSmallRegular size={14} color="currentColor" aria-hidden="true" />
              <strong style={{ color: 'var(--af-on-surface)' }}>{currentMeta.label}</strong>
            </nav>
          </div>

          {route === 'overview' && <OverviewPage onNavigate={navigate} />}
          {route === 'language' && <DesignLanguageGuidePage />}
          {route === 'tokens' && <TokensPage onNavigate={navigate} />}
          {route === 'foundations' && <FoundationsPage mode={mode} />}
          {FOUNDATION_DOMAIN_IDS.includes(route as FoundationDomainId) && (
            <FoundationDomainPage domain={route as FoundationDomainId} mode={mode} platform={platform} />
          )}
          {route === 'accessibility' && <AccessibilityPage mode={mode} />}
          {route === 'cross-platform' && <CrossPlatformPage platform={platform} />}
          {MOBILE_COMPONENTS_MENU.some((c) => c.id === route) && (
            <InProgressComponentPage item={MOBILE_COMPONENTS_MENU.find((c) => c.id === route)!} />
          )}

          <div className="af-pager" aria-label="Page pagination">
            {prevPage ? (
              <button type="button" className="af-pager-btn" style={{ alignItems: 'flex-start' }} onClick={() => navigate(prevPage.id)}>
                <span className="af-text-meta af-inline-icon">
                  <ArrowLeftRegular size={12} color="currentColor" aria-hidden="true" />
                  <span>Previous</span>
                </span>
                <strong style={{ fontSize: '13px' }}>{prevPage.label}</strong>
              </button>
            ) : (
              <div />
            )}
            {nextPage ? (
              <button type="button" className="af-pager-btn" style={{ alignItems: 'flex-end' }} onClick={() => navigate(nextPage.id)}>
                <span className="af-text-meta af-inline-icon">
                  <span>Next</span>
                  <ArrowRightRegular size={12} color="currentColor" aria-hidden="true" />
                </span>
                <strong style={{ fontSize: '13px' }}>{nextPage.label}</strong>
              </button>
            ) : (
              <div />
            )}
          </div>
        </main>

        <aside className="af-toc" aria-label="On this page">
          <div className="af-micro-label" style={{ fontSize: '11px', letterSpacing: '0.06em', marginBottom: '10px' }}>
            On This Page
          </div>
          {(TOC_MAP[route] ?? []).map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className={`af-toc-link ${activeAnchor === anchor.id ? 'active' : ''}`}
            >
              {anchor.label}
            </a>
          ))}
        </aside>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
    </div>
  );
}

export default App;
