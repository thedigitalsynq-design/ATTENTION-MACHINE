import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { PERSPECTIVE_PRISM_EVENT } from '../data/livingContextData';
import { MaturityBadge } from './MaturityBadge';

export function PerspectivePrism() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const selected = PERSPECTIVE_PRISM_EVENT.perspectives[activeIdx];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            Perspective Prism · Same Release, Four Views
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            {PERSPECTIVE_PRISM_EVENT.eventTitle}
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            {PERSPECTIVE_PRISM_EVENT.context}
          </p>
        </div>
        <MaturityBadge label="Illustrative Scenario" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 space-y-2.5" role="group" aria-label="Select participant perspective">
          {PERSPECTIVE_PRISM_EVENT.perspectives.map((p, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={p.actor}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveIdx(idx)}
                style={{
                  borderColor: active ? p.color : 'rgba(255,255,255,0.09)',
                  backgroundColor: active ? `${p.color}18` : 'rgba(9,13,20,0.85)',
                }}
                className="w-full text-left rounded-xl border p-4 min-h-[52px] transition-all cursor-pointer flex items-center justify-between"
              >
                <span className="text-sm font-semibold text-white">{p.actor}</span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: p.color }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#070A10] p-6 flex flex-col justify-center gap-5"
        >
          <div>
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${selected.color}1A`, color: selected.color }}
            >
              {selected.actor}
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              What Is Visible From This Corner
            </div>
            <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{selected.sees}</p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              What Often Stays Hidden
            </div>
            <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{selected.misses}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
