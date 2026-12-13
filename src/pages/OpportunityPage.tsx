import { OpportunityLandscape } from '../components/OpportunityLandscape';
import { OPPORTUNITY_PATHWAYS } from '../data/opportunityAndImpactData';
import { ArrowRight, Sparkles } from 'lucide-react';

export function OpportunityPage() {
  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
          <Sparkles className="w-3.5 h-3.5" />
          Possibility · Overlooked Value
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Nothing Is Waste. Disconnected Value Is.
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          The entertainment ecosystem does not lack talent, stories, or audience demand. Value sits
          dormant whenever resources and needs cannot see each other across regional, sectoral, or
          contractual divides.
        </p>
      </div>

      {/* Interactive Opportunity Landscape */}
      <OpportunityLandscape />

      {/* 5 High-Leverage Opportunity Landscapes */}
      <section className="space-y-4">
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
              <h2 className="font-display text-lg font-bold text-white mt-2.5">{opp.title}</h2>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-5 space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  Dormant Resource
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{opp.untappedResource}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                  Unmet Ecosystem Need
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{opp.unmetNeed}</p>
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-5 space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  What Connects Them
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{opp.unlockMechanism}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3 flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-emerald-200">{opp.valueCreated}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
