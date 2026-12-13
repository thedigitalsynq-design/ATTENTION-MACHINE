import { useState } from 'react';
import {
  EVIDENCE_TIERS,
  LISTENING_ENGINE_STAGES,
  SYSTEMIC_FEEDBACK_LOOPS,
} from '../data/intelligenceData';
import { Activity, RefreshCw, ShieldCheck } from 'lucide-react';

export function IntelligencePage() {
  const [selectedLoopId, setSelectedLoopId] = useState<string>(SYSTEMIC_FEEDBACK_LOOPS[0].id);
  const [breakLoop, setBreakLoop] = useState<boolean>(false);
  const selectedLoop =
    SYSTEMIC_FEEDBACK_LOOPS.find((l) => l.id === selectedLoopId) ?? SYSTEMIC_FEEDBACK_LOOPS[0];

  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8B5CF6]">
          <Activity className="w-3.5 h-3.5" />
          Patterns · Signals &amp; Feedback Spirals
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Intelligence Is Only Useful When People Can Trust It
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          An intelligence layer that overstates its own confidence destroys honest participation.
          DigiSynq separates lived signals, corroborated patterns, self-reinforcing loops, and
          tested interventions under strict epistemic rules.
        </p>
      </div>

      {/* 5 Systemic Feedback Loops with Break-the-Spiral Toggle */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8B5CF6]">
              <RefreshCw className="w-3.5 h-3.5" />
              System Dynamics · Five Reinforcing Spirals
            </div>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Why the Same Crises Keep Repeating
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setBreakLoop(!breakLoop)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
              breakLoop
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/30'
            }`}
          >
            {breakLoop ? '✓ Showing Loop-Breaker Intervention' : 'Simulate Breaking the Spiral'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {SYSTEMIC_FEEDBACK_LOOPS.map((loop) => {
            const active = loop.id === selectedLoop.id;
            return (
              <button
                key={loop.id}
                type="button"
                onClick={() => setSelectedLoopId(loop.id)}
                style={{
                  borderColor: active ? loop.accent : 'rgba(255,255,255,0.1)',
                  backgroundColor: active ? `${loop.accent}1A` : 'rgba(9,13,20,0.8)',
                }}
                className="px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer"
              >
                <div className="text-xs font-semibold text-white">{loop.title}</div>
                <div className="font-mono text-[10px]" style={{ color: loop.accent }}>
                  {loop.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#070A10] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Circular SVG Spiral */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg viewBox="0 0 320 320" className="w-full max-w-[300px] h-auto select-none">
              <circle
                cx="160"
                cy="160"
                r="105"
                fill="none"
                stroke={breakLoop ? '#10B981' : selectedLoop.accent}
                strokeOpacity={breakLoop ? 0.55 : 0.45}
                strokeWidth="2"
                className="animate-dash-flow"
              />
              {selectedLoop.cycleSteps.map((step, i) => {
                const angle = (i / selectedLoop.cycleSteps.length) * Math.PI * 2 - Math.PI / 2;
                const x = 160 + Math.cos(angle) * 105;
                const y = 160 + Math.sin(angle) * 105;
                return (
                  <g key={step} transform={`translate(${x}, ${y})`}>
                    <circle
                      r="13"
                      fill="#0B0F17"
                      stroke={breakLoop ? '#10B981' : selectedLoop.accent}
                      strokeWidth="1.8"
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      0{i + 1}
                    </text>
                  </g>
                );
              })}
              <text
                x="160"
                y="156"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="600"
              >
                {breakLoop ? 'Loop Broken' : 'Reinforcing Trap'}
              </text>
              <text
                x="160"
                y="174"
                textAnchor="middle"
                fill={breakLoop ? '#34D399' : '#94A3B8'}
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {breakLoop ? 'COORDINATION ACTIVE' : 'UNCOORDINATED'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">{selectedLoop.title}</h3>
              <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{selectedLoop.summary}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedLoop.cycleSteps.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2"
                >
                  <span
                    className="font-mono text-[11px] font-bold shrink-0"
                    style={{ color: breakLoop ? '#10B981' : selectedLoop.accent }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-xs text-slate-200">{step}</span>
                </div>
              ))}
            </div>

            {breakLoop ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Loop-Breaker Intervention
                </div>
                <p className="text-sm text-white mt-1">{selectedLoop.loopBreaker}</p>
              </div>
            ) : (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                  Underlying Structural Cause
                </div>
                <p className="text-sm text-slate-200 mt-1">{selectedLoop.structuralCause}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Listening Engine */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="font-mono text-xs uppercase tracking-widest text-[#38BDF8] mb-2">
          How Signals Enter Without Exposure
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          From Lived Experience to De-Identified Signal
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {LISTENING_ENGINE_STAGES.map((st) => (
            <div key={st.stage} className="rounded-2xl border border-white/10 bg-[#080B12] p-4">
              <div className="font-mono text-xs font-semibold text-[#2DD4BF]">{st.stage}</div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Tier Evidence Spectrum */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          Epistemic Discipline
        </div>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          Making Weak Claims Look Weak
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl mb-6">
          Every insight carries an explicit confidence tier so certainty can be read at a glance
          rather than inferred from persuasive language.
        </p>

        <div className="space-y-3">
          {EVIDENCE_TIERS.map((tier) => (
            <div
              key={tier.level}
              className="rounded-2xl border border-white/10 bg-[#070A10] p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-4">
                <span
                  className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${tier.badgeColor}1F`,
                    color: tier.badgeColor,
                    border: `1px solid ${tier.badgeColor}44`,
                  }}
                >
                  Tier {tier.level} · {tier.label}
                </span>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{tier.definition}</p>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Permitted Claim
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{tier.permittedClaim}</p>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                  Prohibited Overclaim
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{tier.prohibitedClaim}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
