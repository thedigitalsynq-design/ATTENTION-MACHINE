import { useEffect, useMemo, useRef, useState } from 'react';
import { ECOSYSTEM_LAYERS } from '../data/ecosystemData';
import { FULL_HANDOFF_ATLAS } from '../data/handoffAtlasData';
import { SYSTEMIC_FEEDBACK_LOOPS } from '../data/intelligenceData';
import { PROBLEM_DOSSIERS } from '../data/problemData';
import { SYNCHRONIZATION_DOMAINS } from '../data/coordinationData';
import { INDUSTRY_SCENARIOS } from '../data/scenariosData';
import { OPPORTUNITY_PATHWAYS } from '../data/opportunityAndImpactData';
import { ArrowRight, Search, X } from 'lucide-react';

interface SearchItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  path: string;
  accent: string;
}

interface EcosystemSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function EcosystemSearchModal({ open, onClose, onNavigate }: EcosystemSearchModalProps) {
  if (!open) return null;
  return <EcosystemSearchDialog onClose={onClose} onNavigate={onNavigate} />;
}

function EcosystemSearchDialog({
  onClose,
  onNavigate,
}: Omit<EcosystemSearchModalProps, 'open'>) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const navigatedRef = useRef<boolean>(false);

  const allItems: SearchItem[] = useMemo(() => {
    return [
      ...INDUSTRY_SCENARIOS.map((s) => ({
        id: `scenario-${s.id}`,
        category: 'Illustrative Scenario',
        title: `${s.code}: ${s.title}`,
        subtitle: s.context,
        path: '/opportunities',
        accent: s.accent,
      })),
      ...ECOSYSTEM_LAYERS.map((l) => ({
        id: `layer-${l.id}`,
        category: 'Ecosystem Domain',
        title: l.name,
        subtitle: l.holds,
        path: '/ecosystem',
        accent: '#38BDF8',
      })),
      ...PROBLEM_DOSSIERS.map((p) => ({
        id: `prob-${p.id}`,
        category: 'Friction Hypothesis',
        title: `${p.code}: ${p.title}`,
        subtitle: p.sector,
        path: '/problems',
        accent: '#FB7185',
      })),
      ...SYSTEMIC_FEEDBACK_LOOPS.map((f) => ({
        id: `loop-${f.id}`,
        category: 'Feedback Loop',
        title: f.title,
        subtitle: f.subtitle,
        path: '/intelligence',
        accent: '#A78BFA',
      })),
      ...FULL_HANDOFF_ATLAS.map((r) => ({
        id: `role-${r.id}`,
        category: 'Role Handoff',
        title: r.role,
        subtitle: r.stewardshipRule,
        path: '/coordination',
        accent: '#2DD4BF',
      })),
      ...SYNCHRONIZATION_DOMAINS.map((s) => ({
        id: `sync-${s.id}`,
        category: 'Coordination Domain',
        title: s.domain,
        subtitle: s.targetIndicator,
        path: '/coordination',
        accent: '#2DD4BF',
      })),
      ...OPPORTUNITY_PATHWAYS.map((o) => ({
        id: `opp-${o.id}`,
        category: 'Opportunity Idea',
        title: o.title,
        subtitle: o.potentialValue,
        path: '/opportunities',
        accent: '#F59E0B',
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [allItems, query]);

  // Save/restore focus and focus trap inside dialog
  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => inputRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (navigatedRef.current) {
        setTimeout(() => document.getElementById('main-content')?.focus(), 0);
      } else {
        const prev = previousFocusRef.current;
        setTimeout(() => prev?.focus(), 0);
      }
    };
  }, [onClose]);

  const handleSelect = (item: SearchItem) => {
    navigatedRef.current = true;
    onNavigate(item.path);
    onClose();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search ecosystem concepts, roles, scenarios, and hypotheses"
        className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#090D16] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
          <label htmlFor="ecosystem-search-input" className="sr-only">
            Search roles, frictions, scenarios, feedback loops, or coordination ideas
          </label>
          <input
            ref={inputRef}
            id="ecosystem-search-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && results.length > 0) {
                e.preventDefault();
                setActiveIndex((prev) => (prev + 1) % results.length);
              } else if (e.key === 'ArrowUp' && results.length > 0) {
                e.preventDefault();
                setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
              } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                handleSelect(results[activeIndex]);
              }
            }}
            placeholder="Search roles, scenarios, frictions, or coordination ideas..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none min-h-[36px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 py-2 border-b border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span aria-live="polite">
            {results.length === 0
              ? 'No matching items'
              : `Showing ${results.length} of ${allItems.length} local items`}
          </span>
          <span className="hidden sm:inline">↑↓ to move · Enter to open · Esc to close</span>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-white/[0.06]">
          {results.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full text-left px-4 py-3 transition-colors flex items-center justify-between gap-4 cursor-pointer min-h-[56px] ${
                  isActive ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: item.accent }}
                  >
                    {item.category}
                  </div>
                  <div className="text-sm font-medium text-white truncate mt-0.5">{item.title}</div>
                  <div className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            );
          })}
          {results.length === 0 && (
            <div className="px-4 py-10 text-center text-sm text-slate-400">
              No items match “{query}”. Try terms like <span className="text-slate-200">distribution</span>,{' '}
              <span className="text-slate-200">escrow</span>, <span className="text-slate-200">sound</span>, or{' '}
              <span className="text-slate-200">cue</span>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
