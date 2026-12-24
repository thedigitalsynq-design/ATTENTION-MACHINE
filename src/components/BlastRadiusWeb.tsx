import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLAST_RADIUS_CLUSTERS } from '../data/problemData';
import { MaturityBadge } from './MaturityBadge';

const SYMPTOM_Y = [54, 134, 214, 294];

export function BlastRadiusWeb() {
  const [selectedId, setSelectedId] = useState<string>(BLAST_RADIUS_CLUSTERS[0].rootCauseId);
  const selected =
    BLAST_RADIUS_CLUSTERS.find((c) => c.rootCauseId === selectedId) ?? BLAST_RADIUS_CLUSTERS[0];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FB7185]">
            Dependency Illustration · One Condition, Multiple Symptoms
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            How Four Structural Conditions Can Radiate Across Teams
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Select a root condition to inspect the downstream symptoms it may trigger. This
            diagram illustrates plausible causal links—not a measured industry dataset.
          </p>
        </div>
        <MaturityBadge label="Illustrative Scenario" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Root Condition Selector */}
        <div className="lg:col-span-4 space-y-2.5" role="group" aria-label="Select structural condition">
          {BLAST_RADIUS_CLUSTERS.map((c) => {
            const active = c.rootCauseId === selected.rootCauseId;
            return (
              <button
                key={c.rootCauseId}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(c.rootCauseId)}
                className={`w-full text-left rounded-2xl border p-4 min-h-[56px] transition-all cursor-pointer ${
                  active
                    ? 'border-[#FB7185] bg-[#FB7185]/12'
                    : 'border-white/10 bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#FDA4AF]">
                  {c.category}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{c.rootCause}</div>
              </button>
            );
          })}
        </div>

        {/* Visual Output */}
        <div className="lg:col-span-8 rounded-[20px] instrument-well p-4 sm:p-6">
          {/* Desktop SVG with generous right-side room so labels never clip */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 820 348"
              className="w-full h-auto select-none"
              role="img"
              aria-label={`${selected.rootCause} radiates into: ${selected.symptoms.join(', ')}`}
            >
              <defs>
                <radialGradient id="blastGlow" cx="18%" cy="50%" r="42%">
                  <stop offset="0%" stopColor="#FB7185" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="820" height="348" fill="url(#blastGlow)" rx="16" />

              {SYMPTOM_Y.map((y, idx) => (
                <path
                  key={idx}
                  d={`M 142 174 C 245 174, 275 ${y}, 356 ${y}`}
                  fill="none"
                  stroke="#FB7185"
                  strokeOpacity="0.7"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />
              ))}

              {/* Root Origin Node */}
              <g transform="translate(130, 174)">
                <circle r="34" fill="none" stroke="#FB7185" strokeOpacity="0.35" strokeWidth="1.25" className="animate-soft-pulse" />
                <circle r="13" fill="#FB7185" stroke="#FFFFFF" strokeWidth="2" />
                <text y="-24" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  CONDITION
                </text>
                <text y="32" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  {selected.category}
                </text>
              </g>

              {/* Downstream Symptom Cards (plenty of horizontal room: x=360 to 800) */}
              {selected.symptoms.map((sym, idx) => {
                const y = SYMPTOM_Y[idx];
                return (
                  <g key={sym} transform={`translate(362, ${y - 22})`}>
                    <rect
                      width="436"
                      height="44"
                      rx="11"
                      fill="#0C111B"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="1"
                    />
                    <circle cx="18" cy="22" r="4.5" fill="#FB7185" />
                    <text
                      x="34"
                      y="26"
                      fill="#F1F5F9"
                      fontSize="13"
                      fontWeight="500"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {sym}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Accessible Vertical Flow */}
          <div className="md:hidden space-y-3" aria-live="polite">
            <div className="rounded-xl border border-[#FB7185]/40 bg-[#FB7185]/10 p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#FDA4AF]">
                Root Condition · {selected.category}
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">{selected.rootCause}</div>
            </div>
            <div className="space-y-2 pl-3 border-l border-[#FB7185]/40">
              {selected.symptoms.map((sym) => (
                <div
                  key={sym}
                  className="rounded-xl border border-amber-500/25 bg-[#0C111B] p-3 text-xs text-slate-100 flex items-center gap-2"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>{sym}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300 shrink-0">
              Plausible Ripple Effect
            </span>
            <span className="text-xs text-slate-200">{selected.blastRadius}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
