import { useState } from 'react';
import { RIPPLE_SCENARIOS } from '../data/livingContextData';
import { ArrowRight, Sparkles, Waves } from 'lucide-react';

export function RippleSimulator() {
  const [scenarioId, setScenarioId] = useState<string>(RIPPLE_SCENARIOS[0].id);
  const [mode, setMode] = useState<'fragmented' | 'synchronized'>('fragmented');

  const scenario = RIPPLE_SCENARIOS.find((s) => s.id === scenarioId) ?? RIPPLE_SCENARIOS[0];
  const isSync = mode === 'synchronized';

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            <Waves className="w-3.5 h-3.5" />
            Ripple Effect Simulator
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mt-1.5">
            See How One Decision Ripples Across the Ecosystem
          </h2>
          <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
            Small inefficiencies rarely stay local. Toggle between a fragmented system and a
            synchronized one to watch how outcomes transform across every connected participant.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="inline-flex p-1 rounded-xl border border-white/10 bg-[#070A10] shrink-0">
          <button
            type="button"
            onClick={() => setMode('fragmented')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !isSync
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Fragmented Cascade
          </button>
          <button
            type="button"
            onClick={() => setMode('synchronized')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isSync
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Synchronized (DigiSynq)
          </button>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {RIPPLE_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setScenarioId(s.id)}
              className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                active
                  ? 'border-white/30 bg-white/10 text-white'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      {/* Trigger Event Banner */}
      <div
        className={`rounded-2xl border p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
          isSync
            ? 'border-emerald-500/25 bg-emerald-500/[0.05]'
            : 'border-rose-500/25 bg-rose-500/[0.05]'
        }`}
      >
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Originating Event
          </span>
          <div className="text-sm font-semibold text-white mt-0.5">{scenario.trigger}</div>
        </div>
        <div
          className={`font-mono text-xs font-medium px-3 py-1.5 rounded-lg border ${
            isSync
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
          }`}
        >
          {scenario.summaryMetric}
        </div>
      </div>

      {/* Animated Ripple Track */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
        {scenario.nodes.map((node, idx) => (
          <div key={node.id} className="relative flex items-stretch">
            <div
              className={`w-full rounded-2xl border p-4 transition-all ${
                isSync
                  ? 'border-emerald-500/25 bg-[#080F12]'
                  : 'border-rose-500/25 bg-[#12090D]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    isSync ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  RIPPLE 0{idx + 1}
                </span>
                {idx < scenario.nodes.length - 1 && (
                  <ArrowRight
                    className={`w-3.5 h-3.5 hidden md:block ${
                      isSync ? 'text-emerald-400/70' : 'text-rose-400/70'
                    }`}
                  />
                )}
              </div>
              <div className="text-sm font-semibold text-white mt-1.5">{node.label}</div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {isSync ? node.synchronizedEffect : node.fragmentedEffect}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
        <span>
          {isSync
            ? 'Synchronization does not require owning any node—only sharing readiness signals and pre-agreed handoff rules.'
            : 'In an uncoordinated system, each corner reacts blindly, multiplying a minor variance into an industry-wide loss.'}
        </span>
      </div>
    </div>
  );
}
