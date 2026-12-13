import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';

export interface NavRoute {
  path: string;
  label: string;
}

export const NAV_ROUTES: NavRoute[] = [
  { path: '/', label: 'Reveal' },
  { path: '/ecosystem', label: 'Connections' },
  { path: '/intelligence', label: 'Patterns' },
  { path: '/problems', label: 'Friction' },
  { path: '/coordination', label: 'Sync' },
  { path: '/opportunities', label: 'Possibility' },
  { path: '/impact', label: 'Memory' },
];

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#05070B]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
            <rect width="32" height="32" rx="8" fill="#0B0F17" stroke="rgba(255,255,255,0.12)" />
            <circle cx="10" cy="16" r="2.5" fill="#2DD4BF" />
            <circle cx="16" cy="10" r="2.5" fill="#38BDF8" />
            <circle cx="22" cy="16" r="2.5" fill="#10B981" />
            <circle cx="16" cy="22" r="2.5" fill="#8B5CF6" />
            <path d="M12 14L14 12M18 12L20 14M20 18L18 20M14 20L12 18" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
          </svg>
          <div>
            <div className="font-display font-bold text-base tracking-tight text-white leading-none">
              DigiSynq
            </div>
            <div className="font-mono text-[10px] tracking-wider text-slate-400 mt-0.5">
              ECOSYSTEM INTELLIGENCE
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ROUTES.map((route) => {
            const active = currentPath === route.path;
            return (
              <button
                key={route.path}
                type="button"
                onClick={() => handleNav(route.path)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/10 text-white border border-white/15'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/25 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#2DD4BF]" />
            <span>Explore Anything</span>
            <span className="font-mono text-[10px] text-slate-500 border border-white/10 rounded px-1">
              ⌘K
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080B12] px-4 py-3 space-y-1">
          {NAV_ROUTES.map((route) => {
            const active = currentPath === route.path;
            return (
              <button
                key={route.path}
                type="button"
                onClick={() => handleNav(route.path)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                  active ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
