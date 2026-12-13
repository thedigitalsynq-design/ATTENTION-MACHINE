import { useEffect, useMemo, useState } from 'react';
import { ECOSYSTEM_LAYERS } from '../data/ecosystemData';
import { FULL_HANDOFF_ATLAS } from '../data/handoffAtlasData';
import { SYSTEMIC_FEEDBACK_LOOPS } from '../data/intelligenceData';
import { PROBLEM_DOSSIERS } from '../data/problemData';
import { SYNCHRONIZATION_DOMAINS } from '../data/coordinationData';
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
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allItems: SearchItem[] = useMemo(() => {
    return [
      ...ECOSYSTEM_LAYERS.map((l) => ({
        id: `layer-${l.id}`,
        category: 'Connection Layer',
        title: l.name,
        subtitle: l.holds,
        path: '/ecosystem',
        accent: '#38BDF8',
      })),
      ...SYSTEMIC_FEEDBACK_LOOPS.map((f) => ({
        id: `loop-${f.id}`,
        category: 'Feedback Spiral',
        title: f.title,
        subtitle: f.subtitle,
        path: '/intelligence',
        accent: '#8B5CF6',
      })),
      ...PROBLEM_DOSSIERS.map((p) => ({
        id: `prob-${p.id}`,
        category: 'Friction Investigation',
        title: p.title,
        subtitle: p.sector,
        path: '/problems',
        accent: '#F43F5E',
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
        category: 'Sync Corridor',
        title: s.domain,
        subtitle: s.benchmark,
        path: '/coordination',
        accent: '#2DD4BF',
      })),
      ...OPPORTUNITY_PATHWAYS.map((o) => ({
        id: `opp-${o.id}`,
        category: 'Possibility',
        title: o.title,
        subtitle: o.valueCreated,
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
      .slice(0, 14);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#090D16] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-[#2DD4BF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Explore any role, friction, feedback loop, sync corridor, or opportunity..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto divide-y divide-white/[0.05]">
          {results.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.path);
                onClose();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-4 py-3 hover:bg-white/[0.04] transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: item.accent }}
                  >
                    {item.category}
                  </span>
                </div>
                <div className="text-sm font-medium text-white truncate mt-0.5">{item.title}</div>
                <div className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
            </button>
          ))}
          {results.length === 0 && (
            <div className="px-4 py-8 text-center text-xs text-slate-400">
              No ecosystem nodes match "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
