import { useState } from 'react';
import { BLAST_RADIUS_CLUSTERS } from '../data/problemData';

const SYMPTOM_POSITIONS = [
  { x: 520, y: 55 },
  { x: 560, y: 135 },
  { x: 560, y: 225 },
  { x: 520, y: 305 },
];

export function BlastRadiusWeb() {
  const [selectedId, setSelectedId] = useState<string>(BLAST_RADIUS_CLUSTERS[0].rootCauseId);
  const selected =
    BLAST_RADIUS_CLUSTERS.find((c) => c.rootCauseId === selectedId) ?? BLAST_RADIUS_CLUSTERS[0];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#F43F5E]">
          Radial Dependency Web · One Condition, Many Symptoms
        </span>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          Why Dozens of Industry Crises Trace Back to Four Structural Conditions
        </h2>
        <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
          Select a root condition on the left to watch how a single structural gap radiates outward
          into seemingly unrelated breakdowns across the ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Root Condition Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {BLAST_RADIUS_CLUSTERS.map((c) => {
            const active = c.rootCauseId === selected.rootCauseId;
            return (
              <button
                key={c.rootCauseId}
                type="button"
                onClick={() => setSelectedId(c.rootCauseId)}
                className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  active
                    ? 'border-[#F43F5E] bg-[#F43F5E]/12'
                    : 'border-white/10 bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#F43F5E]">
                  {c.category}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{c.rootCause}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Radial SVG Web */}
        <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#070A10] p-4 sm:p-6">
          <svg viewBox="0 0 760 360" className="w-full h-auto select-none">
            <defs>
              <radialGradient id="blastGlow" cx="22%" cy="50%" r="45%">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="760" height="360" fill="url(#blastGlow)" rx="16" />

            {/* Filaments from root to symptoms */}
            {SYMPTOM_POSITIONS.map((pos, idx) => (
              <path
                key={idx}
                d={`M 165 180 C 310 180, 360 ${pos.y}, ${pos.x} ${pos.y}`}
                fill="none"
                stroke="#F43F5E"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                className="animate-dash-flow"
              />
            ))}

            {/* Root Origin Node */}
            <g transform="translate(155, 180)">
              <circle r="38" fill="none" stroke="#F43F5E" strokeOpacity="0.35" strokeWidth="1.2" className="animate-soft-pulse" />
              <circle r="14" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="2" />
              <text y="-26" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                ROOT CONDITION
              </text>
              <text y="32" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
                {selected.category}
              </text>
            </g>

            {/* Downstream Symptom Nodes */}
            {selected.symptoms.map((sym, idx) => {
              const pos = SYMPTOM_POSITIONS[idx];
              if (!pos) return null;
              return (
                <g key={sym} transform={`translate(${pos.x}, ${pos.y})`}>
                  <circle r="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
                  <text
                    x="14"
                    y="4"
                    fill="#E2E8F0"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {sym.length > 44 ? sym.slice(0, 44) + '…' : sym}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-3 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
              Systemic Blast Radius
            </span>
            <span className="text-xs text-slate-200">{selected.blastRadius}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
