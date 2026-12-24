import { useState } from 'react';
import { ECOSYSTEM_LAYERS } from '../data/ecosystemData';

interface LivingConstellationProps {
  highlightedIds?: string[];
  accentColor?: string;
  onSelectNode?: (id: string) => void;
}

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  audiences: { x: 340, y: 44 },
  marketing: { x: 165, y: 90 },
  exhibition: { x: 515, y: 90 },
  ip: { x: 96, y: 185 },
  creators: { x: 224, y: 174 },
  sectors: { x: 340, y: 210 },
  production: { x: 460, y: 238 },
  commerce: { x: 584, y: 185 },
  talent: { x: 215, y: 288 },
  rights: { x: 112, y: 346 },
  finance: { x: 562, y: 332 },
  governance: { x: 340, y: 374 },
};

const CONNECTIONS: [string, string][] = [
  ['audiences', 'exhibition'],
  ['audiences', 'marketing'],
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
  ['governance', 'production'],
  ['governance', 'talent'],
];

export function LivingConstellation({
  highlightedIds = [],
  accentColor = '#2DD4BF',
  onSelectNode,
}: LivingConstellationProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const effectiveSet = new Set(activeId ? [activeId] : highlightedIds);

  const focusedLayer = activeId
    ? ECOSYSTEM_LAYERS.find((l) => l.id === activeId)
    : highlightedIds.length > 0
    ? ECOSYSTEM_LAYERS.find((l) => l.id === highlightedIds[0])
    : null;

  const handleSelect = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
    onSelectNode?.(id);
  };

  return (
    <div className="relative rounded-[22px] instrument-well p-4 sm:p-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
          Illustrative Relationship Map · Select any node
        </span>
        {focusedLayer && (
          <span className="font-mono text-[11px] font-medium" style={{ color: accentColor }}>
            {focusedLayer.name}
          </span>
        )}
      </div>

      {/* Desktop / Tablet Interactive SVG */}
      <div className="hidden md:block">
        <svg
          viewBox="0 0 680 420"
          className="w-full h-auto max-h-[400px] select-none"
          role="group"
          aria-label="Illustrative map of twelve connected entertainment ecosystem domains. Use the keyboard or click any node to inspect its role."
        >
          <defs>
            <radialGradient id="constellationGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.14" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="340" cy="210" r="185" fill="url(#constellationGlow)" />

          {/* Delicate concentric calibration rings */}
          <circle cx="340" cy="210" r="88" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
          <circle cx="340" cy="210" r="154" fill="none" stroke="rgba(255,255,255,0.03)" strokeDasharray="3 7" strokeWidth="1" />
          <circle cx="340" cy="210" r="222" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />

          {/* Connections rendered behind nodes and label plates */}
          {CONNECTIONS.map(([from, to]) => {
            const p1 = NODE_POSITIONS[from];
            const p2 = NODE_POSITIONS[to];
            if (!p1 || !p2) return null;
            const isLit =
              effectiveSet.size === 0 || effectiveSet.has(from) || effectiveSet.has(to);
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2 - 10;

            return (
              <path
                key={`${from}-${to}`}
                d={`M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`}
                fill="none"
                stroke={isLit ? accentColor : 'rgba(148,163,184,0.28)'}
                strokeOpacity={effectiveSet.size === 0 ? 0.3 : isLit ? 0.7 : 0.16}
                strokeWidth={isLit && effectiveSet.size > 0 ? 1.75 : 1}
                className={isLit ? 'animate-dash-flow' : ''}
              />
            );
          })}

          {/* Nodes with dark backing pills so connector lines never slice through text */}
          {ECOSYSTEM_LAYERS.map((layer) => {
            const pos = NODE_POSITIONS[layer.id];
            if (!pos) return null;
            const isHighlighted = effectiveSet.has(layer.id);
            const labelWidth = Math.max(layer.shortName.length * 6.8 + 14, 70);

            return (
              <g
                key={layer.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${layer.name}: ${layer.holds}`}
                aria-pressed={activeId === layer.id}
                onClick={() => handleSelect(layer.id)}
                onMouseEnter={() => setActiveId(layer.id)}
                onMouseLeave={() => setActiveId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(layer.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isHighlighted && (
                  <circle
                    r="16"
                    fill="none"
                    stroke={accentColor}
                    strokeOpacity="0.45"
                    strokeWidth="1.25"
                    className="animate-soft-pulse"
                  />
                )}
                <circle
                  r={isHighlighted ? 8.5 : 6}
                  fill={isHighlighted ? accentColor : '#1E293B'}
                  stroke={isHighlighted ? '#FFFFFF' : '#94A3B8'}
                  strokeWidth="1.5"
                />
                <rect
                  x={-labelWidth / 2}
                  y="11"
                  width={labelWidth}
                  height="19"
                  rx="6"
                  fill="#070A10"
                  fillOpacity="0.92"
                  stroke={isHighlighted ? accentColor : 'rgba(255,255,255,0.12)'}
                  strokeWidth="0.75"
                />
                <text
                  y="24"
                  textAnchor="middle"
                  fill={isHighlighted ? '#FFFFFF' : '#CBD5E1'}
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
      </div>

      {/* Mobile Accessible Node Grid (avoids shrinking SVG labels to unreadable size) */}
      <div className="md:hidden grid grid-cols-2 gap-2" role="group" aria-label="Ecosystem domains">
        {ECOSYSTEM_LAYERS.map((layer) => {
          const isHighlighted = effectiveSet.has(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => handleSelect(layer.id)}
              aria-pressed={activeId === layer.id}
              style={{
                borderColor: isHighlighted ? accentColor : 'rgba(255,255,255,0.1)',
                backgroundColor: isHighlighted ? `${accentColor}18` : 'rgba(8,11,18,0.85)',
              }}
              className="text-left rounded-xl border px-3 py-2.5 min-h-[44px] cursor-pointer flex items-center gap-2"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: isHighlighted ? accentColor : '#94A3B8' }}
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-white leading-tight">{layer.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Contextual Summary Bar */}
      <div
        aria-live="polite"
        className="mt-3 pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300 min-h-[44px]"
      >
        {focusedLayer ? (
          <>
            <span className="text-slate-200 leading-relaxed">{focusedLayer.holds}</span>
            <span className="font-mono text-[11px] text-[#2DD4BF] shrink-0">
              {focusedLayer.actors.slice(0, 2).join(' · ')}
            </span>
          </>
        ) : (
          <span>
            Each domain depends on upstream clarity and downstream execution—yet rarely sees the full picture.
          </span>
        )}
      </div>
    </div>
  );
}
