import { useEffect, useState } from 'react';
import { EcosystemSearchModal } from './components/EcosystemSearchModal';
import { EcosystemThread } from './components/EcosystemThread';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CoordinationPage } from './pages/CoordinationPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { IntelligencePage } from './pages/IntelligencePage';
import { OpportunityPage } from './pages/OpportunityPage';
import { ProblemIntelligencePage } from './pages/ProblemIntelligencePage';

const VALID_PATHS = new Set([
  '/',
  '/ecosystem',
  '/intelligence',
  '/problems',
  '/coordination',
  '/opportunities',
  '/impact',
]);

function getInitialPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (VALID_PATHS.has(hash)) return hash;
  const pathname = window.location.pathname;
  if (VALID_PATHS.has(pathname)) return pathname;
  return '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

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

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') || '/';
      if (VALID_PATHS.has(next)) setCurrentPath(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path: string) => {
    const target = VALID_PATHS.has(path) ? path : '/';
    setCurrentPath(target);
    window.location.hash = target === '/' ? '' : target;
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/ecosystem':
        return <EcosystemPage />;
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
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <EcosystemSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {renderPage()}
        <EcosystemThread currentPath={currentPath} onNavigate={navigate} />
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
