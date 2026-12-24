import { useState } from 'react';
import { AlertTriangle, ArrowRight, Layers } from 'lucide-react';
import { ECOSYSTEM_LAYERS, type EcosystemLayerNode } from '../data/ecosystemData';
import { STAKEHOLDER_REGISTRY } from '../data/stakeholderRegistry';
import { MaturityBadge } from './MaturityBadge';

const CATEGORY_COLORS: Record<EcosystemLayerNode['category'], { label: string; color: string }> = {
  demand: { label: 'Audience & Market', color: '#38BDF8' },
  creation: { label: 'Creation & IP', color: '#F59E0B' },
  operations: { label: 'Production & Craft', color: '#2DD4BF' },
  foundation: { label: 'Rights, Capital & Rules', color: '#A78BFA' },
};

interface EcosystemGraphProps {
  onNavigate?: (path: string) => void;
}

export function EcosystemGraph({ onNavigate }: EcosystemGraphProps) {
  const [selectedId, setSelectedId] = useState<string>('production');
  const selected = ECOSYSTEM_LAYERS.find((l) => l.id === selectedId) ?? ECOSYSTEM_LAYERS[0];

  const connectedTargetIds = new Set(selected.outgoingFlows.map((f) => f.targetId));
  const incomingLayers = ECOSYSTEM_LAYERS.filter((l) =>
    l.outgoingFlows.some((f) => f.targetId === selected.id)
  );

  return (
    <div className="glass-surface rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Adaptable Reference Model
            </span>
            <MaturityBadge label="Conceptual Proposal" />
          </div>
          <h2 className="font-display text-xl md:text-2xl font-semibold text-white">
            Twelve Illustrative Domains &amp; Flow Breakpoints
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl">
            Not a fixed or exhaustive hierarchy—real projects combine these roles differently.
            Select any domain to highlight what feeds it and where handoffs often break.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          {Object.entries(CATEGORY_COLORS).map(([key, meta]) => (
            <div key={key} className="flex items-center gap-1.5 text-xs text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: meta.color }} aria-hidden="true" />
              {meta.label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Domain Grid */}
        <div
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          role="group"
          aria-label="Select ecosystem domain"
        >
          {ECOSYSTEM_LAYERS.map((layer) => {
            const isSelected = layer.id === selected.id;
            const isOutgoingTarget = connectedTargetIds.has(layer.id);
            const isIncomingSource = incomingLayers.some((inc) => inc.id === layer.id);
            const cat = CATEGORY_COLORS[layer.category];

            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(layer.id)}
                style={{
                  borderColor: isSelected
                    ? cat.color
                    : isOutgoingTarget || isIncomingSource
                    ? `${cat.color}88`
                    : 'rgba(255,255,255,0.09)',
                  backgroundColor: isSelected ? `${cat.color}1C` : 'rgba(9,13,20,0.88)',
                }}
                className="text-left rounded-xl border p-3.5 min-h-[76px] transition-all cursor-pointer hover:border-white/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold" style={{ color: cat.color }}>
                    {String(layer.order).padStart(2, '0')} · {cat.label}
                  </span>
                  {isOutgoingTarget && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                      Receives →
                    </span>
                  )}
                  {isIncomingSource && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">
                      ← Feeds
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{layer.shortName}</div>
                <div className="text-xs text-slate-300 mt-0.5 leading-snug">
                  {layer.actors.slice(0, 3).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Domain Details */}
        <div
          aria-live="polite"
          className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#070A10] p-5 flex flex-col justify-between gap-5"
        >
          <div>
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: `${CATEGORY_COLORS[selected.category].color}1A`,
                color: CATEGORY_COLORS[selected.category].color,
              }}
            >
              {CATEGORY_COLORS[selected.category].label}
            </span>
            <h3 className="font-display text-lg font-semibold text-white mt-3">{selected.name}</h3>
            <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{selected.holds}</p>

            <div className="mt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                Example Participants (Non-Exhaustive ·{' '}
                {STAKEHOLDER_REGISTRY.filter((r) => r.ecosystemLayerIds.includes(selected.id)).length}{' '}
                mapped in index)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selected.actors.map((actor) => (
                  <span
                    key={actor}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-200"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Outgoing Flows &amp; Common Friction Hypotheses
            </div>
            {selected.outgoingFlows.map((flow) => {
              const target = ECOSYSTEM_LAYERS.find((l) => l.id === flow.targetId);
              return (
                <div
                  key={flow.targetId + flow.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#2DD4BF]">
                    <span>{selected.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{target?.shortName}</span>
                    <span className="text-slate-300 font-normal">({flow.label})</span>
                  </div>
                  <div className="flex items-start gap-2 mt-2 text-xs text-amber-200">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{flow.friction}</span>
                  </div>
                </div>
              );
            })}

            {onNavigate && (
              <button
                type="button"
                onClick={() => {
                  onNavigate(selected.relatedRoute);
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] hover:text-[#5EEAD4] pt-1 cursor-pointer min-h-[36px]"
              >
                {selected.relatedLabel}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
