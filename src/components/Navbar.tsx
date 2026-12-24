import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { NAV_ROUTES } from '../data/routes';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export function Navbar({ currentPath, onNavigate, onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-white/[0.08] bg-[#05070B]/92 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,255,255,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-left cursor-pointer min-h-[44px] pr-2 group"
          aria-label="DIGISYNQ Home"
        >
          <div className="w-8 h-8 rounded-[10px] bg-gradient-to-b from-white/[0.09] to-white/[0.02] border border-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] flex items-center justify-center transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" aria-hidden="true">
              <path d="M8.5 10.5L10.5 8.5M13.5 8.5L15.5 10.5M15.5 13.5L13.5 15.5M10.5 15.5L8.5 13.5" stroke="rgba(226,232,240,0.45)" strokeWidth="1.2" />
              <circle cx="7" cy="12" r="2" fill="#2DD4BF" />
              <circle cx="12" cy="7" r="2" fill="#38BDF8" />
              <circle cx="17" cy="12" r="2" fill="#10B981" />
              <circle cx="12" cy="17" r="2" fill="#A78BFA" />
            </svg>
          </div>
          <div>
            <div className="font-display font-bold text-[15px] tracking-[0.04em] text-white leading-none">
              DIGISYNQ
            </div>
            <div className="font-mono text-[9.5px] tracking-[0.14em] text-slate-400 mt-1">
              CONCEPT PROTOTYPE
            </div>
          </div>
        </button>

        {/* Precision Segmented Nav Rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-white/[0.08] bg-white/[0.025] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
        >
          {NAV_ROUTES.map((route) => {
            const active = currentPath === route.path;
            return (
              <button
                key={route.path}
                type="button"
                onClick={() => handleNav(route.path)}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white/[0.11] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_2px_8px_rgba(0,0,0,0.35)]'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search ecosystem concepts"
            className="inline-flex items-center justify-center gap-2.5 px-3 min-h-[40px] sm:min-h-[36px] rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/[0.18] text-xs text-slate-200 hover:text-white transition-all cursor-pointer shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          >
            <Search className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
            <span className="hidden sm:inline font-medium">Search</span>
            <kbd className="hidden md:inline font-mono text-[10px] text-slate-400 border border-white/[0.1] bg-black/30 rounded-md px-1.5 py-0.5 leading-none">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-200 hover:bg-white/10 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" aria-hidden="true" /> : <Menu className="w-4.5 h-4.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#070A10]/96 backdrop-blur-2xl px-4 py-3 space-y-1 animate-panel-reveal"
        >
          {NAV_ROUTES.map((route) => {
            const active = currentPath === route.path;
            return (
              <button
                key={route.path}
                type="button"
                onClick={() => handleNav(route.path)}
                aria-current={active ? 'page' : undefined}
                className={`w-full text-left px-4 min-h-[44px] rounded-xl text-sm font-medium cursor-pointer flex items-center justify-between transition-colors ${
                  active
                    ? 'bg-white/[0.09] text-white border border-white/[0.12]'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span>{route.label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSearch();
            }}
            className="w-full text-left px-4 min-h-[44px] rounded-xl text-sm font-medium text-[#2DD4BF] hover:bg-white/[0.04] cursor-pointer flex items-center gap-2.5 border-t border-white/[0.08] mt-2 pt-2"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Search all concepts &amp; scenarios
          </button>
        </nav>
      )}
    </header>
  );
}
