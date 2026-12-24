import { useState } from 'react';
import { KNOWLEDGE_GALAXY_NODES } from '../data/aboutData';
import { MaturityBadge } from './MaturityBadge';

export function KnowledgeGalaxy() {
  const [selectedId, setSelectedId] = useState<string>('hypothesis');
  const selected =
    KNOWLEDGE_GALAXY_NODES.find((n) => n.id === selectedId) ?? KNOWLEDGE_GALAXY_NODES[0];

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
            Proposed Learning Loop · Concept Diagram
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            How Shared Understanding Would Compound Over Time
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Today, DIGISYNQ sits at the <strong className="text-white">Hypothesis</strong> stage.
            This loop illustrates how future evidence, bounded pilots, and recorded failures could
            feed back into shared industry memory.
          </p>
        </div>
        <MaturityBadge label="Conceptual Proposal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 rounded-[20px] instrument-well p-4 sm:p-5">
          {/* Desktop Interactive SVG with non-overlapping label pills */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 690 380"
              className="w-full h-auto select-none"
              role="group"
              aria-label="Conceptual learning loop connecting Lived Signal, Cross-Check, Hypothesis, Bounded Pilot, Measured Result, and Shared Memory."
            >
              <ellipse
                cx="345"
                cy="188"
                rx="222"
                ry="116"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 6"
              />

              {KNOWLEDGE_GALAXY_NODES.map((node) =>
                node.connectsTo.map((targetId) => {
                  const target = KNOWLEDGE_GALAXY_NODES.find((n) => n.id === targetId);
                  if (!target) return null;
                  const lit = node.id === selected.id || target.id === selected.id;
                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={lit ? selected.color : 'rgba(148,163,184,0.22)'}
                      strokeWidth={lit ? 2 : 1}
                      className={lit ? 'animate-dash-flow' : ''}
                    />
                  );
                })
              )}

              {KNOWLEDGE_GALAXY_NODES.map((node) => {
                const active = node.id === selected.id;
                const pillWidth = Math.max(node.label.length * 7 + 20, 96);
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label} (${node.status}): ${node.essence}`}
                    aria-pressed={active}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Generous transparent hit target covering circle + label */}
                    <rect x={-pillWidth / 2} y="-22" width={pillWidth} height="68" fill="transparent" />
                    {active && (
                      <circle
                        r="20"
                        fill="none"
                        stroke={node.color}
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                        className="animate-soft-pulse"
                      />
                    )}
                    <circle
                      r={active ? 10 : 7.5}
                      fill={active ? node.color : '#0F172A'}
                      stroke={active ? '#FFFFFF' : node.color}
                      strokeWidth="2"
                    />
                    <rect
                      x={-pillWidth / 2}
                      y="22"
                      width={pillWidth}
                      height="24"
                      rx="7"
                      fill="#0B0F17"
                      stroke={active ? node.color : 'rgba(255,255,255,0.14)'}
                      strokeWidth="1"
                    />
                    <text
                      y="38"
                      textAnchor="middle"
                      fill={active ? '#FFFFFF' : '#E2E8F0'}
                      fontSize="11.5"
                      fontWeight={active ? '600' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Accessible Grid */}
          <div className="md:hidden grid grid-cols-2 gap-2">
            {KNOWLEDGE_GALAXY_NODES.map((node) => {
              const active = node.id === selected.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(node.id)}
                  style={{
                    borderColor: active ? node.color : 'rgba(255,255,255,0.1)',
                    backgroundColor: active ? `${node.color}18` : '#0B0F17',
                  }}
                  className="text-left rounded-xl border p-3 min-h-[52px] cursor-pointer"
                >
                  <div className="text-xs font-semibold text-white">{node.label}</div>
                  <div className="font-mono text-[10px] mt-0.5" style={{ color: node.color }}>
                    {node.status}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={selected.id}
          aria-live="polite"
          className="lg:col-span-5 rounded-[20px] instrument-well p-6 sm:p-7 space-y-4 animate-panel-reveal"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${selected.color}1A`, color: selected.color }}
            >
              {selected.label}
            </span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-white/15 text-slate-300">
              {selected.status}
            </span>
          </div>
          <h3 className="font-display text-xl font-bold text-white">{selected.label}</h3>
          <p className="text-sm text-slate-200 leading-relaxed">{selected.essence}</p>
          <div className="pt-3 border-t border-white/10 text-xs text-slate-400">
            Click or press Enter on any stage to inspect its role and current maturity.
          </div>
        </div>
      </div>
    </div>
  );
}
