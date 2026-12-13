import { useState } from 'react';
import { LivingConstellation } from './LivingConstellation';

interface EcosystemFlow {
  id: string;
  name: string;
  accent: string;
  nodeIds: string[];
  whatMoves: string;
  whereItStalls: string;
  whenSynchronized: string;
}

const SIX_FLOWS: EcosystemFlow[] = [
  {
    id: 'value',
    name: 'Value Flow',
    accent: '#2DD4BF',
    nodeIds: ['audiences', 'exhibition', 'commerce', 'finance', 'production'],
    whatMoves: 'Audience attention converts into tickets, subscriptions, brand integrations, and production capital.',
    whereItStalls: '90-to-120 day distributor and studio holdbacks freeze working capital before reaching crew and boutique vendors.',
    whenSynchronized: 'Milestone-linked settlement bridges move liquidity 3.8x faster from receipts to creators.',
  },
  {
    id: 'trust',
    name: 'Trust Flow',
    accent: '#10B981',
    nodeIds: ['talent', 'sectors', 'rights', 'finance', 'governance'],
    whatMoves: 'Verifiable craft credentials, clean chain-of-title, and predictable payment covenants.',
    whereItStalls: 'Historical non-payments and unverified portfolios force parties into defensive contracts and closed WhatsApp circles.',
    whenSynchronized: 'Operational trust scorecards and escrowed gates replace defensive stalling with mutual confidence.',
  },
  {
    id: 'knowledge',
    name: 'Knowledge Flow',
    accent: '#8B5CF6',
    nodeIds: ['audiences', 'marketing', 'creators', 'production', 'talent'],
    whatMoves: 'Audience reception, on-set craft discoveries, and cross-sector workflow innovations.',
    whereItStalls: 'Learnings evaporate when temporary shoot teams disband; platforms keep behavioral telemetry locked.',
    whenSynchronized: 'Neutral data corridors and open playbooks preserve lessons across projects and regions.',
  },
  {
    id: 'influence',
    name: 'Influence Flow',
    accent: '#F59E0B',
    nodeIds: ['audiences', 'exhibition', 'ip', 'sectors', 'governance'],
    whatMoves: 'Commissioning mandates, algorithmic discovery weights, and cultural criticism.',
    whereItStalls: '92% of trade focus and 85%+ of multiplex screens concentrate on 2% of tentpole titles.',
    whenSynchronized: 'Community demand-pooling and regional observatories balance visibility across vernacular and indie work.',
  },
  {
    id: 'resource',
    name: 'Resource Flow',
    accent: '#38BDF8',
    nodeIds: ['ip', 'production', 'talent', 'sectors', 'exhibition'],
    whatMoves: 'Scripts, camera packages, VFX shots, localized dubs, and studio stages.',
    whereItStalls: '27 disconnected software tools drop metadata between set, post, and delivery QC.',
    whenSynchronized: 'Versioned handoff protocols keep specs, color logs, and cue sheets intact end-to-end.',
  },
  {
    id: 'opportunity',
    name: 'Opportunity Flow',
    accent: '#F43F5E',
    nodeIds: ['ip', 'creators', 'talent', 'exhibition', 'audiences'],
    whatMoves: 'Unoptioned regional books, underemployed Tier-2/3 artisans, and empty midweek theatre slots.',
    whereItStalls: 'Dormant resources and urgent industry deficits sit side-by-side without a shared discovery language.',
    whenSynchronized: 'Bilateral signal routing matches dormant capacity directly to active creative and exhibition needs.',
  },
];

export function SixFlowExplorer() {
  const [flowId, setFlowId] = useState<string>(SIX_FLOWS[0].id);
  const current = SIX_FLOWS.find((f) => f.id === flowId) ?? SIX_FLOWS[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Six Ecosystem Currents
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Switch the Lens to See What Actually Moves
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SIX_FLOWS.map((f) => {
            const active = f.id === current.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFlowId(f.id)}
                style={{
                  borderColor: active ? f.accent : 'rgba(255,255,255,0.1)',
                  backgroundColor: active ? `${f.accent}1A` : 'rgba(11,15,23,0.75)',
                  color: active ? '#FFFFFF' : '#94A3B8',
                }}
                className="px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer hover:text-white"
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

        <div className="lg:col-span-5 glass-surface-strong rounded-3xl p-6 flex flex-col justify-center gap-5">
          <div>
            <span
              className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: `${current.accent}1A`, color: current.accent }}
            >
              {current.name}
            </span>
            <h3 className="font-display text-xl font-bold text-white mt-3">What Moves</h3>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{current.whatMoves}</p>
          </div>

          <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
              Where It Currently Stalls
            </div>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">{current.whereItStalls}</p>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              When Synchronized
            </div>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">{current.whenSynchronized}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
