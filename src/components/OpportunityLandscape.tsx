import { useState } from 'react';
import { OPPORTUNITY_PATHWAYS } from '../data/opportunityAndImpactData';

const LANDSCAPE_COORDS: Record<string, { x: number; y: number }> = {
  'opp-ip': { x: 185, y: 120 },
  'opp-talent': { x: 460, y: 95 },
  'opp-exhibition': { x: 320, y: 175 },
  'opp-royalty': { x: 540, y: 205 },
  'opp-cross-sector': { x: 220, y: 250 },
};

export function OpportunityLandscape() {
  const [selectedId, setSelectedId] = useState<string>(OPPORTUNITY_PATHWAYS[0].id);
  const selected =
    OPPORTUNITY_PATHWAYS.find((o) => o.id === selectedId) ?? OPPORTUNITY_PATHWAYS[0];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          Interactive Opportunity Landscape
        </span>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          Where Dormant Resources Sit Relative to Ecosystem Leverage
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Select any node in the landscape to inspect what sits unused, who needs it, and the
          exact coordination mechanism that unlocks value.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#070A10] p-4">
          <svg viewBox="0 0 680 320" className="w-full h-auto select-none">
            {/* Axes */}
            <line x1="60" y1="280" x2="640" y2="280" stroke="rgba(255,255,255,0.12)" />
            <line x1="60" y1="30" x2="60" y2="280" stroke="rgba(255,255,255,0.12)" />
            <text x="640" y="300" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
              IMPLEMENTATION READINESS →
            </text>
            <text x="70" y="42" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
              ↑ SYSTEMIC LEVERAGE
            </text>

            {/* Nodes */}
            {OPPORTUNITY_PATHWAYS.map((opp) => {
              const pos = LANDSCAPE_COORDS[opp.id] ?? { x: 300, y: 150 };
              const active = opp.id === selected.id;
              return (
                <g
                  key={opp.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedId(opp.id)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      r="26"
                      fill="none"
                      stroke={opp.accent}
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-soft-pulse"
                    />
                  )}
                  <circle
                    r={active ? 11 : 8}
                    fill={active ? opp.accent : '#0F172A'}
                    stroke={active ? '#FFFFFF' : opp.accent}
                    strokeWidth="2"
                  />
                  <text
                    y="24"
                    textAnchor="middle"
                    fill={active ? '#FFFFFF' : '#CBD5E1'}
                    fontSize="11"
                    fontWeight={active ? '600' : '500'}
                  >
                    {opp.category}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#080B12] p-6 space-y-4">
          <span
            className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ backgroundColor: `${selected.accent}1A`, color: selected.accent }}
          >
            {selected.category}
          </span>
          <h3 className="font-display text-xl font-bold text-white">{selected.title}</h3>
          <div className="space-y-2.5 text-xs">
            <div>
              <span className="font-mono text-[10px] uppercase text-amber-400 block">Dormant Resource</span>
              <span className="text-slate-200">{selected.untappedResource}</span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-[#2DD4BF] block">Unlock Mechanism</span>
              <span className="text-slate-200">{selected.unlockMechanism}</span>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.05] p-3 text-emerald-200">
              {selected.valueCreated}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
