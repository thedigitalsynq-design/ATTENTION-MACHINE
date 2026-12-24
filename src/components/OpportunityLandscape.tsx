import { useState } from 'react';
import { OPPORTUNITY_PATHWAYS } from '../data/opportunityAndImpactData';
import { MaturityBadge } from './MaturityBadge';

export function OpportunityLandscape() {
  const [selectedId, setSelectedId] = useState<string>(OPPORTUNITY_PATHWAYS[0].id);
  const selected =
    OPPORTUNITY_PATHWAYS.find((o) => o.id === selectedId) ?? OPPORTUNITY_PATHWAYS[0];

  const toX = (readiness: number) => 70 + (readiness / 100) * 560;
  const toY = (leverage: number) => 270 - (leverage / 100) * 220;

  return (
    <div className="glass-surface rounded-[28px] p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-7">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Conceptual Opportunity Map · Not Measured Scores
          </span>
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white mt-1.5">
            Relative Readiness vs. Potential Leverage
          </h2>
          <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
            Positions reflect qualitative hypotheses about how straightforward each area may be to
            pilot first—not empirically scored data.
          </p>
        </div>
        <MaturityBadge label="Conceptual Proposal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-[20px] instrument-well p-4 sm:p-5 flex items-center">
          {/* Desktop SVG */}
          <div className="hidden md:block w-full">
            <svg
              viewBox="0 0 680 326"
              className="w-full h-auto select-none"
              role="group"
              aria-label="Conceptual opportunity map plotting qualitative implementation readiness versus potential leverage."
            >
              <defs>
                <radialGradient id="oppFocusGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={selected.accent} stopOpacity="0.16" />
                  <stop offset="100%" stopColor={selected.accent} stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle
                cx={toX(selected.readiness)}
                cy={toY(selected.leverage)}
                r="76"
                fill="url(#oppFocusGlow)"
              />

              {/* Subtle quadrant crosshair & frame */}
              <line x1="70" y1="270" x2="630" y2="270" stroke="rgba(255,255,255,0.14)" />
              <line x1="70" y1="40" x2="70" y2="270" stroke="rgba(255,255,255,0.14)" />
              <line x1="350" y1="40" x2="350" y2="270" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
              <line x1="70" y1="155" x2="630" y2="155" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />

              <text x="630" y="294" textAnchor="end" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
                QUALITATIVE PILOT READINESS →
              </text>
              <text x="80" y="34" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
                ↑ POTENTIAL LEVERAGE
              </text>

              {OPPORTUNITY_PATHWAYS.map((opp) => {
                const x = toX(opp.readiness);
                const y = toY(opp.leverage);
                const active = opp.id === selected.id;
                const pillWidth = Math.max(opp.category.length * 6.8 + 18, 92);

                return (
                  <g
                    key={opp.id}
                    transform={`translate(${x}, ${y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${opp.category}: ${opp.title}`}
                    aria-pressed={active}
                    onClick={() => setSelectedId(opp.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(opp.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect x={-pillWidth / 2} y="-26" width={pillWidth} height="74" fill="transparent" />
                    {active && (
                      <circle
                        r="21"
                        fill="none"
                        stroke={opp.accent}
                        strokeOpacity="0.4"
                        strokeWidth="1.25"
                        className="animate-soft-pulse"
                      />
                    )}
                    <circle
                      r={active ? 9.5 : 6.5}
                      fill={active ? opp.accent : '#131926'}
                      stroke={active ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                      strokeWidth="1.5"
                    />
                    <rect
                      x={-pillWidth / 2}
                      y="24"
                      width={pillWidth}
                      height="23"
                      rx="7"
                      fill="#0B101A"
                      stroke={active ? opp.accent : 'rgba(255,255,255,0.1)'}
                      strokeWidth="0.9"
                    />
                    <text
                      y="39"
                      textAnchor="middle"
                      fill={active ? '#FFFFFF' : '#CBD5E1'}
                      fontSize="10.5"
                      fontWeight={active ? '600' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {opp.category}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Accessible Selector */}
          <div className="md:hidden w-full space-y-2">
            {OPPORTUNITY_PATHWAYS.map((opp) => {
              const active = opp.id === selected.id;
              return (
                <button
                  key={opp.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(opp.id)}
                  style={{
                    borderColor: active ? opp.accent : 'rgba(255,255,255,0.09)',
                    backgroundColor: active ? `${opp.accent}14` : '#0A0F18',
                  }}
                  className="w-full text-left rounded-xl border p-3.5 min-h-[48px] cursor-pointer flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-medium text-white">{opp.category}</span>
                  <span className="font-mono text-[10px] text-slate-400">Inspect →</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Calm Editorial Detail Panel (no rainbow border soup) */}
        <div
          key={selected.id}
          aria-live="polite"
          className="lg:col-span-5 rounded-[20px] instrument-well p-6 sm:p-7 flex flex-col justify-between gap-6 animate-panel-reveal"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-300">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: selected.accent }} aria-hidden="true" />
              {selected.category}
            </div>
            <h3 className="font-display text-xl font-semibold text-white leading-[1.22]">
              {selected.title}
            </h3>
          </div>

          <dl className="divide-y divide-white/[0.06] text-xs leading-relaxed">
            <div className="pb-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                Underused Resource
              </dt>
              <dd className="text-slate-200">{selected.untappedResource}</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                Proposed Mechanism
              </dt>
              <dd className="text-slate-200">{selected.unlockMechanism}</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-400/90 mb-1">
                Potential Value
              </dt>
              <dd className="text-slate-100">{selected.potentialValue}</dd>
            </div>
            <div className="pt-3.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300/90 mb-1">
                Key Risk
              </dt>
              <dd className="text-slate-300">{selected.keyRisk}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
