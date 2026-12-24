import { useState } from 'react';
import { ArrowRight, Info, Waves } from 'lucide-react';
import { RIPPLE_SCENARIOS } from '../data/livingContextData';
import { MaturityBadge } from './MaturityBadge';

export function RippleSimulator() {
  const [scenarioId, setScenarioId] = useState<string>(RIPPLE_SCENARIOS[0].id);
  const [mode, setMode] = useState<'fragmented' | 'synchronized'>('fragmented');

  const scenario = RIPPLE_SCENARIOS.find((s) => s.id === scenarioId) ?? RIPPLE_SCENARIOS[0];
  const isSync = mode === 'synchronized';

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              <Waves className="w-3.5 h-3.5" aria-hidden="true" />
              Ripple Walkthrough
            </span>
            <MaturityBadge label="Interactive Demo" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            How Small Delays Spread Across Interconnected Teams
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Compare an uncoordinated handoff against one with shared alerts and clearer rules.
            Responses illustrate qualitative reasoning—not live simulation data.
          </p>
        </div>

        {/* Mode Toggle */}
        <div
          className="inline-flex p-1 rounded-xl border border-white/12 bg-[#070A10] shrink-0"
          role="group"
          aria-label="Compare coordination state"
        >
          <button
            type="button"
            aria-pressed={!isSync}
            onClick={() => setMode('fragmented')}
            className={`px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !isSync
                ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
                : 'text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            Uncoordinated
          </button>
          <button
            type="button"
            aria-pressed={isSync}
            onClick={() => setMode('synchronized')}
            className={`px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isSync
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                : 'text-slate-300 hover:text-white border border-transparent'
            }`}
          >
            With Shared Handoffs
          </button>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Select ripple example">
        {RIPPLE_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              onClick={() => setScenarioId(s.id)}
              className={`px-4 min-h-[40px] rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                active
                  ? 'border-white/35 bg-white/12 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      {/* Trigger Banner */}
      <div
        aria-live="polite"
        className={`rounded-2xl border p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isSync
            ? 'border-emerald-500/25 bg-emerald-500/[0.05]'
            : 'border-rose-500/25 bg-rose-500/[0.05]'
        }`}
      >
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
            Triggering Situation
          </span>
          <div className="text-sm font-semibold text-white mt-0.5">{scenario.trigger}</div>
        </div>
        <div
          className={`text-xs font-medium px-3 py-1.5 rounded-lg border shrink-0 max-w-sm ${
            isSync
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
          }`}
        >
          {isSync ? 'State: Shared visibility' : 'State: Separate silos'}
        </div>
      </div>

      {/* Ripple Cards */}
      <div
        key={`${scenario.id}-${mode}`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.07] rounded-[18px] overflow-hidden border border-white/[0.08] animate-panel-reveal"
        aria-live="polite"
      >
        {scenario.nodes.map((node, idx) => (
          <div
            key={node.id}
            className={`p-5 transition-colors ${
              isSync
                ? 'bg-[#081113]'
                : 'bg-[#120A0E]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-[10.5px] font-semibold tracking-[0.12em] tabular-nums ${
                  isSync ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                0{idx + 1}
              </span>
              {idx < scenario.nodes.length - 1 && (
                <ArrowRight
                  className={`w-3.5 h-3.5 hidden lg:block ${
                    isSync ? 'text-emerald-400/60' : 'text-rose-400/60'
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="text-sm font-semibold text-white mt-2">{node.label}</div>
            <p className="text-xs text-slate-200 mt-2 leading-relaxed">
              {isSync ? node.synchronizedEffect : node.fragmentedEffect}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
        <Info className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="text-white">{scenario.summaryNote}</strong> Limit: {scenario.caveat}
        </span>
      </div>
    </div>
  );
}
