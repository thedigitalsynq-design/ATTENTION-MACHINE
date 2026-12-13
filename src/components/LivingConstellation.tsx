import { useState } from 'react';
import { ECOSYSTEM_LAYERS } from '../data/ecosystemData';

interface LivingConstellationProps {
  highlightedIds?: string[];
  accentColor?: string;
  onSelectNode?: (id: string) => void;
}

// Organic constellation coordinates in a 680x420 viewBox
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  audiences: { x: 340, y: 46 },
  exhibition: { x: 495, y: 82 },
  marketing: { x: 185, y: 82 },
  commerce: { x: 575, y: 182 },
  ip: { x: 105, y: 182 },
  creators: { x: 225, y: 175 },
  sectors: { x: 340, y: 205 },
  production: { x: 455, y: 245 },
  talent: { x: 225, y: 278 },
  rights: { x: 120, y: 335 },
  finance: { x: 560, y: 325 },
  governance: { x: 340, y: 374 },
};

const CONNECTIONS: [string, string][] = [
  ['audiences', 'exhibition'],
  ['audiences', 'marketing'],
  ['marketing', 'audiences'],
  ['exhibition', 'commerce'],
  ['exhibition', 'ip'],
  ['commerce', 'finance'],
  ['commerce', 'rights'],
  ['ip', 'sectors'],
  ['ip', 'rights'],
  ['creators', 'audiences'],
  ['creators', 'ip'],
  ['sectors', 'production'],
  ['sectors', 'exhibition'],
  ['production', 'talent'],
  ['production', 'finance'],
  ['talent', 'sectors'],
  ['rights', 'commerce'],
  ['finance', 'sectors'],
  ['governance', 'production'],
  ['governance', 'talent'],
];

export function LivingConstellation({
  highlightedIds = [],
  accentColor = '#2DD4BF',
  onSelectNode,
}: LivingConstellationProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeSet = new Set(hoveredId ? [hoveredId] : highlightedIds);

  const hoveredLayer = hoveredId
    ? ECOSYSTEM_LAYERS.find((l) => l.id === hoveredId)
    : highlightedIds.length > 0
    ? ECOSYSTEM_LAYERS.find((l) => l.id === highlightedIds[0])
    : null;

  return (
    <div className="relative rounded-3xl glass-surface p-4 sm:p-6 overflow-hidden">
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
          Living Ecosystem Constellation · Hover or select any node
        </span>
        {hoveredLayer && (
          <span className="font-mono text-[11px] text-[#2DD4BF] truncate max-w-[240px]">
            {hoveredLayer.shortName}
          </span>
        )}
      </div>

      <svg
        viewBox="0 0 680 420"
        className="w-full h-auto max-h-[400px] select-none"
        role="img"
        aria-label="Interactive DigiSynq Living Ecosystem Constellation"
      >
        <defs>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="340" cy="210" r="185" fill="url(#centerGlow)" />

        {/* Flowing Connections */}
        {CONNECTIONS.map(([from, to]) => {
          const p1 = NODE_POSITIONS[from];
          const p2 = NODE_POSITIONS[to];
          if (!p1 || !p2) return null;
          const isLit =
            activeSet.size === 0 || activeSet.has(from) || activeSet.has(to);
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - 14;

          return (
            <path
              key={`${from}-${to}`}
              d={`M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`}
              fill="none"
              stroke={isLit ? accentColor : 'rgba(148,163,184,0.16)'}
              strokeOpacity={activeSet.size === 0 ? 0.25 : isLit ? 0.65 : 0.12}
              strokeWidth={isLit && activeSet.size > 0 ? 1.6 : 1}
              className={isLit ? 'animate-dash-flow' : ''}
            />
          );
        })}

        {/* Nodes */}
        {ECOSYSTEM_LAYERS.map((layer) => {
          const pos = NODE_POSITIONS[layer.id];
          if (!pos) return null;
          const isHighlighted = activeSet.has(layer.id);
          const isDimmed = activeSet.size > 0 && !isHighlighted;

          return (
            <g
              key={layer.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              onMouseEnter={() => setHoveredId(layer.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectNode?.(layer.id)}
              className="cursor-pointer transition-opacity duration-300"
              style={{ opacity: isDimmed ? 0.35 : 1 }}
            >
              {isHighlighted && (
                <circle
                  r="19"
                  fill="none"
                  stroke={accentColor}
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                  className="animate-soft-pulse"
                />
              )}
              <circle
                r={isHighlighted ? 9 : 6.5}
                fill={isHighlighted ? accentColor : '#0F172A'}
                stroke={isHighlighted ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                strokeWidth="1.5"
              />
              <text
                y="21"
                textAnchor="middle"
                fill={isHighlighted ? '#FFFFFF' : '#94A3B8'}
                fontSize="10.5"
                fontWeight={isHighlighted ? '600' : '500'}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {layer.shortName}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Subtle contextual footer */}
      <div className="mt-2 pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 min-h-[40px]">
        {hoveredLayer ? (
          <>
            <span className="text-slate-200">{hoveredLayer.holds}</span>
            <span className="font-mono text-[11px] text-[#2DD4BF] shrink-0">
              {hoveredLayer.actors.slice(0, 2).join(' · ')}
            </span>
          </>
        ) : (
          <span>
            Every node depends on upstream clarity and downstream execution—yet each currently sees only its own corner.
          </span>
        )}
      </div>
    </div>
  );
}
