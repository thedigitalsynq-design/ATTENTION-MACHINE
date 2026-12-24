import { useMemo, useState } from 'react';
import { Search, Shield } from 'lucide-react';
import { FULL_HANDOFF_ATLAS, type RoleHandoff } from '../data/handoffAtlasData';
import { CopyButton } from './CopyButton';
import { MaturityBadge } from './MaturityBadge';

const ORBITS: Array<'All' | RoleHandoff['orbit']> = [
  'All',
  'Origin & Story',
  'Production & Set',
  'Craft & Facilities',
  'Capital, Rights & Risk',
  'Post & Delivery',
  'Audience & Exhibition',
];

export function RoleHandoffExplorer() {
  const [orbit, setOrbit] = useState<'All' | RoleHandoff['orbit']>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(FULL_HANDOFF_ATLAS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_HANDOFF_ATLAS.filter((item) => {
      const matchOrbit = orbit === 'All' || item.orbit === orbit;
      const matchQuery =
        !q ||
        item.role.toLowerCase().includes(q) ||
        item.friction.toLowerCase().includes(q) ||
        item.stewardshipRule.toLowerCase().includes(q);
      return matchOrbit && matchQuery;
    });
  }, [orbit, query]);

  const selected =
    filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? FULL_HANDOFF_ATLAS[0];

  return (
    <section className="glass-surface rounded-3xl p-6 md:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-amber-300">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Illustrative Role Handoff Guide (Non-Exhaustive)
            </span>
            <MaturityBadge label="Implemented Locally" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Explore 30 Common Roles, Handoff Risks &amp; Practical Guardrails
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Entertainment work spans more roles than any fixed list. Use these 30 common examples
            to inspect where context often drops between collaborators.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="role-handoff-search" className="sr-only">
            Filter roles by title, friction, or stewardship rule
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="role-handoff-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or friction..."
            className="w-full pl-9 pr-3 min-h-[42px] rounded-xl border border-white/12 bg-[#070A10] text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2DD4BF]"
          />
        </div>
      </div>

      {/* Orbit Filter Pills */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter roles by workflow area">
        {ORBITS.map((o) => {
          const active = orbit === o;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => setOrbit(o)}
              className={`px-3.5 min-h-[40px] rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="font-mono text-[11px] text-slate-400">
        Showing {filtered.length} of {FULL_HANDOFF_ATLAS.length} illustrative role examples
      </div>

      {/* Master-Detail Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-5 max-h-[420px] overflow-y-auto pr-1 space-y-2"
          role="group"
          aria-label="Select role example"
        >
          {filtered.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left rounded-xl border p-3.5 min-h-[56px] transition-all cursor-pointer ${
                  active
                    ? 'border-[#2DD4BF] bg-[#2DD4BF]/12'
                    : 'border-white/10 bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {item.orbit}
                </div>
                <div className="text-sm font-semibold text-white mt-0.5">{item.role}</div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-xs text-slate-300 p-4 border border-white/10 rounded-xl space-y-2">
              <p>No roles match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setOrbit('All');
                }}
                className="text-[#2DD4BF] underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <div
          aria-live="polite"
          className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#070A10] p-6 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#2DD4BF]">{selected.orbit}</span>
              <h3 className="font-display text-xl font-bold text-white mt-1">{selected.role}</h3>
              <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                {selected.functionSummary}
              </p>
            </div>
            <CopyButton
              label="Copy Rule"
              getText={() =>
                `DIGISYNQ Role Handoff Note (Illustrative Guide)\nRole: ${selected.role} (${selected.orbit})\nFriction: ${selected.friction}\nEnabler: ${selected.whatsNeeded}\nProposed Rule: ${selected.stewardshipRule}\nConnected: ${selected.connectedParties.join(', ')}`
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-4">
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                Common Friction Point
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.friction}</p>
            </div>
            <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.04] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                Helpful Enabler
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.whatsNeeded}</p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
              Proposed Handoff Rule
            </div>
            <p className="text-sm text-white mt-1">{selected.stewardshipRule}</p>
            <p className="text-xs text-slate-300 mt-1.5">Underlying tension: {selected.rootCause}</p>
          </div>

          <div className="pt-2 border-t border-white/10">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
              Frequently Connected Participants
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.connectedParties.map((cp) => (
                <span
                  key={cp}
                  className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-200"
                >
                  {cp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
