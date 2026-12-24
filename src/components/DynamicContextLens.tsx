import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Compass, Eye, Sparkles } from 'lucide-react';
import { LIVED_SITUATIONS } from '../data/livingContextData';
import { LivingConstellation } from './LivingConstellation';
import { MaturityBadge } from './MaturityBadge';

interface DynamicContextLensProps {
  onNavigate: (path: string) => void;
}

export function DynamicContextLens({ onNavigate }: DynamicContextLensProps) {
  const [selectedId, setSelectedId] = useState<string>(LIVED_SITUATIONS[0].id);
  const current = LIVED_SITUATIONS.find((s) => s.id === selectedId) ?? LIVED_SITUATIONS[0];

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Context Lens · Start With a Situation
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Find Where a Familiar Problem Sits in the System
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            Pick a situation rather than a job title. This interactive walkthrough highlights
            plausible upstream and downstream connections—without locking anyone into a fixed box.
          </p>
        </div>
        <MaturityBadge label="Interactive Demo" />
      </div>

      {/* Situation Prompts */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
        role="group"
        aria-label="Choose a lived situation"
      >
        {LIVED_SITUATIONS.map((sit) => {
          const active = sit.id === current.id;
          return (
            <button
              key={sit.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(sit.id)}
              style={{
                borderColor: active ? sit.accent : 'rgba(255,255,255,0.09)',
                backgroundColor: active ? `${sit.accent}16` : 'rgba(11,15,23,0.8)',
              }}
              className="text-left rounded-2xl border p-4 min-h-[76px] transition-all cursor-pointer hover:border-white/25 flex flex-col justify-between"
            >
              <span
                className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: sit.accent }}
              >
                {sit.signalTag}
              </span>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">“{sit.prompt}”</p>
            </button>
          );
        })}
      </div>

      {/* Dynamic Reveal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <LivingConstellation
            highlightedIds={current.connectedNodeIds}
            accentColor={current.accent}
          />
        </div>

        <div
          key={current.id}
          aria-live="polite"
          className="lg:col-span-6 glass-surface-strong rounded-[24px] p-6 md:p-7 flex flex-col justify-between gap-5 animate-panel-reveal"
        >
          <div>
            <span
              className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: `${current.accent}1A`, color: current.accent }}
            >
              Illustrative Position
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-3">
              {current.emergentRole}
            </h3>
            <p className="text-sm text-slate-200 mt-2 leading-relaxed">{current.whereYouSit}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                Upstream Influences
              </div>
              <ul className="mt-2 space-y-1">
                {current.upstreamDependsOn.map((u) => (
                  <li key={u} className="text-xs text-slate-200">• {u}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                Downstream Effects
              </div>
              <ul className="mt-2 space-y-1">
                {current.downstreamImpacts.map((d) => (
                  <li key={d} className="text-xs text-slate-200">• {d}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="flex items-start gap-2.5">
              <Eye className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                  Hidden Dependency
                </div>
                <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                  {current.invisibleDependency}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  Possible Response Direction
                </div>
                <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                  {current.possibleDirection}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onNavigate(current.relatedRoute);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#2DD4BF] hover:text-[#5EEAD4] cursor-pointer min-h-[40px]"
            >
              {current.relatedLabel}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
