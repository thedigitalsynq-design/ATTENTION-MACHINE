import { useState } from 'react';
import { ECOSYSTEM_LAYERS, type EcosystemLayerNode } from '../data/ecosystemData';
import { AlertTriangle, ArrowRight, Layers } from 'lucide-react';

const CATEGORY_COLORS: Record<EcosystemLayerNode['category'], { label: string; color: string }> = {
  demand: { label: 'Audience & Market Demand', color: '#38BDF8' },
  creation: { label: 'IP & Content Creation', color: '#F59E0B' },
  operations: { label: 'Production & Craft Operations', color: '#2DD4BF' },
  foundation: { label: 'Rights, Capital & Governance', color: '#8B5CF6' },
};

export function EcosystemGraph() {
  const [selectedId, setSelectedId] = useState<string>('production');
  const selected = ECOSYSTEM_LAYERS.find((l) => l.id === selectedId) ?? ECOSYSTEM_LAYERS[0];

  const connectedTargetIds = new Set(selected.outgoingFlows.map((f) => f.targetId));
  const incomingLayers = ECOSYSTEM_LAYERS.filter((l) =>
    l.outgoingFlows.some((f) => f.targetId === selected.id)
  );

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            <Layers className="w-3.5 h-3.5" />
            Interactive 12-Layer Ecosystem Map
          </div>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white mt-1">
            Stakeholder Networks, Resource Flows &amp; Breakpoints
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {Object.entries(CATEGORY_COLORS).map(([key, meta]) => (
            <div key={key} className="flex items-center gap-1.5 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }} />
              {meta.label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 12-Layer Interactive Node Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ECOSYSTEM_LAYERS.map((layer) => {
            const isSelected = layer.id === selected.id;
            const isOutgoingTarget = connectedTargetIds.has(layer.id);
            const isIncomingSource = incomingLayers.some((inc) => inc.id === layer.id);
            const cat = CATEGORY_COLORS[layer.category];

            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                style={{
                  borderColor: isSelected
                    ? cat.color
                    : isOutgoingTarget || isIncomingSource
                    ? `${cat.color}66`
                    : 'rgba(255,255,255,0.08)',
                  backgroundColor: isSelected ? `${cat.color}18` : 'rgba(9,13,20,0.85)',
                }}
                className="text-left rounded-xl border p-3.5 transition-all cursor-pointer hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold" style={{ color: cat.color }}>
                    LAYER {String(layer.order).padStart(2, '0')}
                  </span>
                  {isOutgoingTarget && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                      Receives Flow
                    </span>
                  )}
                  {isIncomingSource && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">
                      Feeds Node
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{layer.shortName}</div>
                <div className="text-xs text-slate-400 mt-1 line-clamp-1">
                  {layer.actors.slice(0, 3).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Layer Telemetry & Breakpoints */}
        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#070A10] p-5 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between">
              <span
                className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${CATEGORY_COLORS[selected.category].color}1A`,
                  color: CATEGORY_COLORS[selected.category].color,
                }}
              >
                Layer {selected.order} · {CATEGORY_COLORS[selected.category].label}
              </span>
            </div>
            <h4 className="font-display text-lg font-semibold text-white mt-3">{selected.name}</h4>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{selected.holds}</p>

            <div className="mt-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Key Stakeholders in Layer
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selected.actors.map((actor) => (
                  <span
                    key={actor}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Outgoing Resource Flows &amp; Current Breakpoints
            </div>
            {selected.outgoingFlows.map((flow) => {
              const target = ECOSYSTEM_LAYERS.find((l) => l.id === flow.targetId);
              return (
                <div
                  key={flow.targetId + flow.label}
                  className="rounded-lg border border-white/10 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF]">
                    <span>{selected.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>{target?.shortName}</span>
                    <span className="text-slate-400 font-normal ml-1">({flow.label})</span>
                  </div>
                  <div className="flex items-start gap-2 mt-2 text-xs text-amber-200/90">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{flow.friction}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
