import { useState } from 'react';
import { PERSPECTIVE_PRISM_EVENT } from '../data/livingContextData';
import { Eye, EyeOff } from 'lucide-react';

export function PerspectivePrism() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const selected = PERSPECTIVE_PRISM_EVENT.perspectives[activeIdx];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
          Perspective Prism · Same Event, Four Realities
        </span>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          {PERSPECTIVE_PRISM_EVENT.eventTitle}
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          {PERSPECTIVE_PRISM_EVENT.context}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 space-y-2.5">
          {PERSPECTIVE_PRISM_EVENT.perspectives.map((p, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={p.actor}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  borderColor: active ? p.color : 'rgba(255,255,255,0.08)',
                  backgroundColor: active ? `${p.color}16` : 'rgba(9,13,20,0.8)',
                }}
                className="w-full text-left rounded-xl border p-4 transition-all cursor-pointer flex items-center justify-between"
              >
                <span className="text-sm font-semibold text-white">{p.actor}</span>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#070A10] p-6 flex flex-col justify-center gap-5">
          <div>
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${selected.color}1A`, color: selected.color }}
            >
              {selected.actor}
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              <Eye className="w-3.5 h-3.5" />
              What Is Visible From This Corner
            </div>
            <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{selected.sees}</p>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-400">
              <EyeOff className="w-3.5 h-3.5" />
              What Remains Invisible Without Coordination
            </div>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{selected.misses}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
