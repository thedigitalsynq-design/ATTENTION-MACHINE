import { useState } from 'react';
import { Activity, RefreshCw, ShieldCheck } from 'lucide-react';
import { MaturityBadge } from '../components/MaturityBadge';
import {
  EVIDENCE_TIERS,
  PROPOSED_LISTENING_STAGES,
  SYSTEMIC_FEEDBACK_LOOPS,
} from '../data/intelligenceData';

export function IntelligencePage() {
  const [selectedLoopId, setSelectedLoopId] = useState<string>(SYSTEMIC_FEEDBACK_LOOPS[0].id);
  const [breakLoop, setBreakLoop] = useState<boolean>(false);
  const selectedLoop =
    SYSTEMIC_FEEDBACK_LOOPS.find((l) => l.id === selectedLoopId) ?? SYSTEMIC_FEEDBACK_LOOPS[0];

  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
          <Activity className="w-3.5 h-3.5" aria-hidden="true" />
          How It Works · Proposed Analytical Approach
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          From Observation to Evidence—Without Overstating Certainty
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          DIGISYNQ proposes a simple sequence: recognize recurring loops, design consent-bound
          intake, check claims against operational records, and label confidence honestly. None of
          the data-collection stages are running live on this site today.
        </p>
      </div>

      {/* Interactive Feedback Loop Explorer */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Five Illustrative Feedback Loops
              </span>
              <MaturityBadge label="Interactive Demo" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Why Certain Patterns Repeat Across Projects
            </h2>
          </div>

          <button
            type="button"
            aria-pressed={breakLoop}
            onClick={() => setBreakLoop((prev) => !prev)}
            className={`px-4 min-h-[42px] rounded-xl text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
              breakLoop
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                : 'border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/30'
            }`}
          >
            {breakLoop ? 'Showing Proposed Loop-Breaker' : 'Show Proposed Loop-Breaker'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Select feedback loop">
          {SYSTEMIC_FEEDBACK_LOOPS.map((loop) => {
            const active = loop.id === selectedLoop.id;
            return (
              <button
                key={loop.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedLoopId(loop.id)}
                style={{
                  borderColor: active ? loop.accent : 'rgba(255,255,255,0.1)',
                  backgroundColor: active ? `${loop.accent}1A` : 'rgba(9,13,20,0.85)',
                }}
                className="px-3.5 py-2 min-h-[48px] rounded-xl border text-left transition-all cursor-pointer"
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
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg
              viewBox="0 0 320 320"
              className="w-full max-w-[280px] h-auto select-none"
              role="img"
              aria-label={`${selectedLoop.title}: ${selectedLoop.cycleSteps.join(' → ')}`}
            >
              <circle
                cx="160"
                cy="160"
                r="105"
                fill="none"
                stroke={breakLoop ? '#10B981' : selectedLoop.accent}
                strokeOpacity={breakLoop ? 0.6 : 0.45}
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
                      r="14"
                      fill="#0B0F17"
                      stroke={breakLoop ? '#10B981' : selectedLoop.accent}
                      strokeWidth="1.8"
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.5"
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
                fontSize="12"
                fontWeight="600"
              >
                {breakLoop ? 'Interruption Idea' : 'Reinforcing Loop'}
              </text>
              <text
                x="160"
                y="174"
                textAnchor="middle"
                fill={breakLoop ? '#6EE7B7' : '#CBD5E1'}
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {breakLoop ? 'CONCEPT TO TEST' : 'ILLUSTRATIVE CYCLE'}
              </text>
            </svg>
          </div>

          <div aria-live="polite" className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">{selectedLoop.title}</h3>
              <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{selectedLoop.summary}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedLoop.cycleSteps.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2.5"
                >
                  <span
                    className="font-mono text-[11px] font-bold shrink-0"
                    style={{ color: breakLoop ? '#34D399' : selectedLoop.accent }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-xs text-slate-200 leading-snug">{step}</span>
                </div>
              ))}
            </div>

            {breakLoop ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Proposed Intervention to Test
                </div>
                <p className="text-sm text-white mt-1">{selectedLoop.loopBreaker}</p>
              </div>
            ) : (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                  Plausible Structural Driver
                </div>
                <p className="text-sm text-slate-200 mt-1">{selectedLoop.structuralCause}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Proposed Listening Stages */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <div className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Proposed Signal Intake Design
          </div>
          <MaturityBadge label="Requires Real Data / Partners" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          How Future Signals Would Be Handled Responsibly
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {PROPOSED_LISTENING_STAGES.map((st) => (
            <div key={st.stage} className="rounded-2xl border border-white/10 bg-[#080B12] p-4">
              <div className="font-mono text-xs font-semibold text-[#2DD4BF]">{st.stage}</div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Tier Evidence Ladder */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Proposed Evidence Standard
          </div>
          <MaturityBadge label="Conceptual Proposal" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Five Tiers to Keep Confidence Honest
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl mb-6">
          Notice: Every hypothesis on this prototype sits <em>below</em> Tier 3 because DIGISYNQ has
          not yet collected live field samples or run audited pilots.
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
                    border: `1px solid ${tier.badgeColor}55`,
                  }}
                >
                  Tier {tier.level} · {tier.label}
                </span>
                <p className="text-xs text-slate-200 mt-2 leading-relaxed">{tier.definition}</p>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Permitted Claim
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{tier.permittedClaim}</p>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                  Prohibited Overclaim
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{tier.prohibitedClaim}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
