import { useState } from 'react';

interface GalaxyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  essence: string;
  connectsTo: string[];
}

const GALAXY_NODES: GalaxyNode[] = [
  {
    id: 'lived',
    label: 'Lived Signal',
    x: 140,
    y: 120,
    color: '#F59E0B',
    essence: 'A practitioner, creator, or audience member shares a real breakdown under revocable consent—never treated as prevalence alone.',
    connectsTo: ['corroboration', 'memory'],
  },
  {
    id: 'corroboration',
    label: 'Corroborated Pattern',
    x: 310,
    y: 75,
    color: '#38BDF8',
    essence: 'Independent accounts cluster alongside operational logs, separating isolated noise from recurring structural friction.',
    connectsTo: ['lived', 'hypothesis'],
  },
  {
    id: 'hypothesis',
    label: 'Causal Hypothesis',
    x: 490,
    y: 110,
    color: '#F43F5E',
    essence: 'Every causal explanation explicitly states what would strengthen it and what evidence would prove it wrong.',
    connectsTo: ['corroboration', 'coalition'],
  },
  {
    id: 'coalition',
    label: 'Aligned Pilot',
    x: 560,
    y: 235,
    color: '#2DD4BF',
    essence: 'Willing practitioners, capability holders, and underwriters test a bounded intervention against an audited baseline.',
    connectsTo: ['hypothesis', 'outcome'],
  },
  {
    id: 'outcome',
    label: 'Audited Outcome',
    x: 380,
    y: 295,
    color: '#10B981',
    essence: 'Measured shifts—and unexpected side effects or failed pilots—are documented without cherry-picking metrics.',
    connectsTo: ['coalition', 'memory'],
  },
  {
    id: 'memory',
    label: 'Ecosystem Memory',
    x: 195,
    y: 255,
    color: '#8B5CF6',
    essence: 'Validated lessons and failures stay accessible with their originating regional context intact, feeding the next cycle of awareness.',
    connectsTo: ['outcome', 'lived'],
  },
];

export function KnowledgeGalaxy() {
  const [selectedId, setSelectedId] = useState<string>('memory');
  const selected = GALAXY_NODES.find((n) => n.id === selectedId) ?? GALAXY_NODES[0];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-[#8B5CF6]">
          Living Knowledge Galaxy · Continuous Evolution
        </span>
        <h2 className="font-display text-2xl font-bold text-white mt-1">
          How Ecosystem Understanding Compounds Over Time
        </h2>
        <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
          Instead of learning evaporating when a project wraps, every signal, test, outcome, and
          failure orbits into shared ecosystem memory.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#070A10] p-4">
          <svg viewBox="0 0 700 360" className="w-full h-auto select-none">
            {/* Orbital ring */}
            <ellipse
              cx="350"
              cy="185"
              rx="220"
              ry="115"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 6"
            />

            {/* Threads */}
            {GALAXY_NODES.map((node) =>
              node.connectsTo.map((targetId) => {
                const target = GALAXY_NODES.find((n) => n.id === targetId);
                if (!target) return null;
                const lit = node.id === selected.id || target.id === selected.id;
                return (
                  <line
                    key={`${node.id}-${target.id}`}
                    x1={node.x}
                    y1={node.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={lit ? selected.color : 'rgba(148,163,184,0.2)'}
                    strokeWidth={lit ? 1.8 : 1}
                    className={lit ? 'animate-dash-flow' : ''}
                  />
                );
              })
            )}

            {/* Galaxy Nodes */}
            {GALAXY_NODES.map((node) => {
              const active = node.id === selected.id;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      r="22"
                      fill="none"
                      stroke={node.color}
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-soft-pulse"
                    />
                  )}
                  <circle
                    r={active ? 10 : 7}
                    fill={active ? node.color : '#0F172A'}
                    stroke={active ? '#FFFFFF' : node.color}
                    strokeWidth="2"
                  />
                  <text
                    y="24"
                    textAnchor="middle"
                    fill={active ? '#FFFFFF' : '#CBD5E1'}
                    fontSize="11.5"
                    fontWeight={active ? '600' : '500'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#080B12] p-6 space-y-4">
          <span
            className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ backgroundColor: `${selected.color}1A`, color: selected.color }}
          >
            Active Orbit · {selected.label}
          </span>
          <h3 className="font-display text-xl font-bold text-white">{selected.label}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{selected.essence}</p>
          <div className="pt-3 border-t border-white/10 font-mono text-xs text-slate-400">
            Select any node in the galaxy to trace how ecosystem memory evolves.
          </div>
        </div>
      </div>
    </div>
  );
}
