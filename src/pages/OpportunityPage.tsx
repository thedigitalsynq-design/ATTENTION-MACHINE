import { ArrowRight, Sparkles } from 'lucide-react';
import { OpportunityLandscape } from '../components/OpportunityLandscape';
import { ScenarioExplorer } from '../components/ScenarioExplorer';
import { StakeholderPerspectivesPanel } from '../components/StakeholderPerspectivesPanel';
import { OPPORTUNITY_PATHWAYS } from '../data/opportunityAndImpactData';
import { OPPORTUNITY_PERSPECTIVES } from '../data/stakeholderPerspectives';
import { STAKEHOLDER_REGISTRY } from '../data/stakeholderRegistry';

export function OpportunityPage() {
  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Scenarios &amp; Opportunities · Illustrative Applications
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          How Ecosystem Thinking Applies to Real Industry Decisions
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          Explore four hypothetical cinema and entertainment scenarios—complete with constraints,
          dependencies, response options, tradeoffs, and limits—followed by five broader opportunity
          hypotheses. None represent completed DIGISYNQ projects.
        </p>
      </div>

      {/* Four Concrete Illustrative Industry Scenarios (A-D) */}
      <ScenarioExplorer />

      {/* Conceptual Opportunity Map */}
      <OpportunityLandscape />

      {/* Five Opportunity Pathways */}
      <section className="space-y-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
            Underused Value Hypotheses
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Five Areas Where Better Coordination Could Help
          </h2>
        </div>

        {OPPORTUNITY_PATHWAYS.map((opp) => (
          <div
            key={opp.id}
            className="glass-surface rounded-3xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >
            <div className="lg:col-span-4">
              <span
                className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: `${opp.accent}1A`, color: opp.accent }}
              >
                {opp.category}
              </span>
              <h3 className="font-display text-lg font-bold text-white mt-2.5">{opp.title}</h3>
              <p className="text-xs text-rose-200 mt-2">
                <strong className="font-mono uppercase text-[10px]">Risk / Constraint:</strong>{' '}
                {opp.keyRisk}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-5 space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Underused Resource
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{opp.untappedResource}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  Unmet Need
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{opp.unmetNeed}</p>
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-5 space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  Proposed Mechanism
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{opp.unlockMechanism}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3 flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs text-emerald-200">{opp.potentialValue}</span>
              </div>
            </div>

            <div className="lg:col-span-12">
              <StakeholderPerspectivesPanel
                title={`Who Participates & Benefits — ${opp.category}`}
                perspectives={OPPORTUNITY_PERSPECTIVES[opp.id] ?? []}
                linkedRegistryCount={
                  STAKEHOLDER_REGISTRY.filter((r) => r.opportunityIds.includes(opp.id)).length
                }
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
