import { useState } from 'react';
import { LIVED_SITUATIONS } from '../data/livingContextData';
import { LivingConstellation } from './LivingConstellation';
import { ArrowDownRight, ArrowUpRight, Compass, Eye, Sparkles } from 'lucide-react';

export function DynamicContextLens() {
  const [selectedId, setSelectedId] = useState<string>(LIVED_SITUATIONS[0].id);
  const current = LIVED_SITUATIONS.find((s) => s.id === selectedId) ?? LIVED_SITUATIONS[0];

  return (
    <section className="space-y-8">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
          <Compass className="w-3.5 h-3.5" />
          Dynamic Context Lens · No Predefined Boxes
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
          Begin With What You Experience, Not a Job Title
        </h2>
        <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
          Select a reality you recognize. DigiSynq dynamically maps where you sit in the living
          ecosystem, what invisible dependencies surround you, and where coordination unlocks value.
        </p>
      </div>

      {/* Situation Prompts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {LIVED_SITUATIONS.map((sit) => {
          const active = sit.id === current.id;
          return (
            <button
              key={sit.id}
              type="button"
              onClick={() => setSelectedId(sit.id)}
              style={{
                borderColor: active ? sit.accent : 'rgba(255,255,255,0.08)',
                backgroundColor: active ? `${sit.accent}14` : 'rgba(11,15,23,0.75)',
              }}
              className="text-left rounded-2xl border p-4 transition-all cursor-pointer hover:border-white/25 flex flex-col justify-between"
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

      {/* Dynamic Reveal: Constellation + Emergent Context */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <LivingConstellation
            highlightedIds={current.connectedNodeIds}
            accentColor={current.accent}
          />
        </div>

        <div className="lg:col-span-6 glass-surface-strong rounded-3xl p-6 md:p-7 flex flex-col justify-between gap-5">
          <div>
            <span
              className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: `${current.accent}1A`, color: current.accent }}
            >
              Emergent Ecosystem Position
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-3">
              {current.emergentRole}
            </h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">{current.whereYouSit}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.07] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-400">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Upstream Influences
              </div>
              <ul className="mt-2 space-y-1">
                {current.upstreamDependsOn.map((u) => (
                  <li key={u} className="text-xs text-slate-200">• {u}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/[0.02] border border-white/[0.07] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-400">
                <ArrowDownRight className="w-3.5 h-3.5" />
                Downstream Impact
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
              <Eye className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                  Invisible Dependency
                </div>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  {current.invisibleDependency}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  Overlooked Opportunity · {current.syncShift}
                </div>
                <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                  {current.overlookedOpportunity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
