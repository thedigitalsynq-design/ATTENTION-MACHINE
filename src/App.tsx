import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { EcosystemSearchModal } from './components/EcosystemSearchModal';
import { EcosystemThread } from './components/EcosystemThread';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NAV_ROUTES, resolveRoute } from './data/routes';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes so initial landing JS stays lean
const EcosystemPage = lazy(() =>
  import('./pages/EcosystemPage').then((m) => ({ default: m.EcosystemPage }))
);
const IntelligencePage = lazy(() =>
  import('./pages/IntelligencePage').then((m) => ({ default: m.IntelligencePage }))
);
const ProblemIntelligencePage = lazy(() =>
  import('./pages/ProblemIntelligencePage').then((m) => ({ default: m.ProblemIntelligencePage }))
);
const CoordinationPage = lazy(() =>
  import('./pages/CoordinationPage').then((m) => ({ default: m.CoordinationPage }))
);
const OpportunityPage = lazy(() =>
  import('./pages/OpportunityPage').then((m) => ({ default: m.OpportunityPage }))
);
const ImpactPage = lazy(() =>
  import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);

function getInitialPath(): string {
  const hash = window.location.hash;
  if (hash) return resolveRoute(hash);
  return resolveRoute(window.location.pathname);
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="py-24 text-center font-mono text-xs text-slate-400"
    >
      Loading section…
    </div>
  );
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  // Single global Ctrl+K / Cmd+K shortcut listener (avoids duplicate toggles)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync route on browser back/forward or hash edits
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(resolveRoute(window.location.hash || '/'));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Per-route SEO document title and meta description
  useEffect(() => {
    const meta = NAV_ROUTES.find((r) => r.path === currentPath) ?? NAV_ROUTES[0];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const navigate = useCallback((path: string) => {
    const target = resolveRoute(path);
    setCurrentPath(target);
    window.location.hash = target === '/' ? '' : target;
  }, []);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const renderPage = () => {
    switch (currentPath) {
      case '/ecosystem':
        return <EcosystemPage onNavigate={navigate} />;
      case '/intelligence':
        return <IntelligencePage />;
      case '/problems':
        return <ProblemIntelligencePage />;
      case '/coordination':
        return <CoordinationPage />;
      case '/opportunities':
        return <OpportunityPage />;
      case '/impact':
        return <ImpactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] bg-ecosystem-field text-[#F1F5F9]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('main-content');
          main?.focus();
          main?.scrollIntoView({ behavior: 'auto' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#2DD4BF] focus:text-[#05070B] focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <EcosystemSearchModal open={searchOpen} onClose={closeSearch} onNavigate={navigate} />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 focus:outline-none"
      >
        <ErrorBoundary onReset={() => navigate('/')}>
          <Suspense fallback={<RouteFallback />}>
            <div key={currentPath} className="animate-panel-reveal">
              {renderPage()}
            </div>
          </Suspense>
        </ErrorBoundary>
        <EcosystemThread currentPath={currentPath} onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
