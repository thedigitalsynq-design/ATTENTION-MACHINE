import { useState } from 'react';
import { LivingConstellation } from './LivingConstellation';
import { MaturityBadge } from './MaturityBadge';

interface EcosystemFlow {
  id: string;
  name: string;
  accent: string;
  nodeIds: string[];
  whatMoves: string;
  whereItStalls: string;
  possibleImprovement: string;
}

const SIX_FLOWS: EcosystemFlow[] = [
  {
    id: 'value',
    name: 'Value',
    accent: '#2DD4BF',
    nodeIds: ['audiences', 'exhibition', 'commerce', 'finance', 'production'],
    whatMoves: 'Audience demand converts into tickets, licensing, sponsorships, and project capital.',
    whereItStalls: 'Long settlement and approval chains delay cash flowing back to smaller producers and crew.',
    possibleImprovement: 'Clearer payment calendars, shared invoice status, and milestone agreements where partners support them.',
  },
  {
    id: 'trust',
    name: 'Trust',
    accent: '#10B981',
    nodeIds: ['talent', 'sectors', 'rights', 'finance', 'governance'],
    whatMoves: 'Credible capability proof, clean rights documentation, and predictable commitments.',
    whereItStalls: 'Past payment disputes and unverified records push parties toward closed circles and defensive terms.',
    possibleImprovement: 'Plain-language deal memos, opt-in completion references, and named escalation contacts.',
  },
  {
    id: 'knowledge',
    name: 'Knowledge',
    accent: '#A78BFA',
    nodeIds: ['audiences', 'marketing', 'creators', 'production', 'talent'],
    whatMoves: 'Audience reception, on-set lessons, and transferable practices between formats.',
    whereItStalls: 'Temporary crews disband at wrap, while platforms keep detailed viewing context private.',
    possibleImprovement: 'De-identified wrap checklists and respectful sharing agreements that protect confidentiality.',
  },
  {
    id: 'influence',
    name: 'Influence',
    accent: '#F59E0B',
    nodeIds: ['audiences', 'exhibition', 'ip', 'sectors', 'governance'],
    whatMoves: 'Commissioning priorities, screen allocation, feed ranking, and press visibility.',
    whereItStalls: 'Risk aversion concentrates budgets and slots around familiar tentpoles and major hubs.',
    possibleImprovement: 'Regional context tracking and advance community screening signals for smaller works.',
  },
  {
    id: 'resource',
    name: 'Resources',
    accent: '#38BDF8',
    nodeIds: ['ip', 'production', 'talent', 'sectors', 'exhibition'],
    whatMoves: 'Scripts, soundstages, camera gear, VFX turnovers, and localized delivery files.',
    whereItStalls: 'Disconnected tools and unstandardized specs drop critical details between departments.',
    possibleImprovement: 'Shared technical spec packs and straightforward handoff checklists before work begins.',
  },
  {
    id: 'opportunity',
    name: 'Opportunity',
    accent: '#FB7185',
    nodeIds: ['ip', 'creators', 'talent', 'exhibition', 'audiences'],
    whatMoves: 'Unadapted regional stories, underused off-peak screens, and non-metro specialist capacity.',
    whereItStalls: 'Available capacity and unmet project needs sit in separate networks with no shared visibility.',
    possibleImprovement: 'Permissioned catalogs, timed booking holds, and format-based readiness samples.',
  },
];

export function SixFlowExplorer() {
  const [flowId, setFlowId] = useState<string>(SIX_FLOWS[0].id);
  const current = SIX_FLOWS.find((f) => f.id === flowId) ?? SIX_FLOWS[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Six Analytical Lenses
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Different Flows Stall in Different Places
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select ecosystem flow lens">
          {SIX_FLOWS.map((f) => {
            const active = f.id === current.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFlowId(f.id)}
                style={{
                  borderColor: active ? f.accent : 'rgba(255,255,255,0.12)',
                  backgroundColor: active ? `${f.accent}1A` : 'rgba(11,15,23,0.8)',
                  color: active ? '#FFFFFF' : '#CBD5E1',
                }}
                className="px-3.5 min-h-[40px] rounded-full border text-xs font-medium transition-all cursor-pointer hover:text-white"
              >
                {f.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          <LivingConstellation highlightedIds={current.nodeIds} accentColor={current.accent} />
        </div>

        <div
          key={current.id}
          aria-live="polite"
          className="lg:col-span-5 glass-surface-strong rounded-[24px] p-6 sm:p-7 flex flex-col justify-center gap-5 animate-panel-reveal"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${current.accent}1A`, color: current.accent }}
            >
              {current.name} Flow
            </span>
            <MaturityBadge label="Conceptual Proposal" />
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-white">What Moves</h3>
            <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{current.whatMoves}</p>
          </div>

          <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
              Common Stall Point (Hypothesis)
            </div>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">{current.whereItStalls}</p>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
              Possible Direction to Test
            </div>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">{current.possibleImprovement}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
