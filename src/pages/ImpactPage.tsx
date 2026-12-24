import { AlertCircle, Award, ExternalLink, MessageSquare, ShieldCheck } from 'lucide-react';
import { KnowledgeGalaxy } from '../components/KnowledgeGalaxy';
import { MaturityBadge } from '../components/MaturityBadge';
import { PilotBlueprint } from '../components/PilotBlueprint';
import {
  ADOPTION_CONSTRAINTS,
  KNOWLEDGE_GOVERNANCE_PRINCIPLES,
  MATURITY_LEGEND,
} from '../data/aboutData';

export function ImpactPage() {
  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#10B981]">
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          About, Maturity &amp; Boundaries
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Honest Status, Open Constraints &amp; Next Steps
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          DIGISYNQ is currently an early-stage conceptual prototype. It has no active backend, no
          live industry data feeds, no formal commercial partnerships, and no validated pilot
          outcomes. This page separates what exists from what still has to be earned.
        </p>
      </div>

      {/* Explicit Maturity Taxonomy */}
      <section className="glass-surface rounded-3xl p-6 md:p-8 space-y-5">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Status Legend
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Distinguishing Working Code From Conceptual Proposals
          </h2>
        </div>

        <div className="space-y-3">
          {MATURITY_LEGEND.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-[#070A10] p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-3">
                <MaturityBadge label={item.label} />
              </div>
              <div className="lg:col-span-4 text-xs text-slate-200 leading-relaxed">
                {item.definition}
              </div>
              <div className="lg:col-span-5 text-xs text-slate-300 leading-relaxed border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <strong className="font-mono text-[10px] uppercase text-slate-400 block mb-0.5">
                  Where You See This Here
                </strong>
                {item.examplesInSite}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conceptual Learning Loop */}
      <KnowledgeGalaxy />

      {/* Commercial Wedge, Revenue Hypotheses & 90-Day Pilot Blueprint */}
      <PilotBlueprint />

      {/* Realistic Adoption & Business-Model Constraints */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300 mb-1">
          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
          Business &amp; Feasibility Reality Check
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Hard Constraints That Could Block Adoption
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl mb-6">
          Any serious stakeholder should question why participants would share information or adopt
          coordination rules. These six constraints remain open problems.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADOPTION_CONSTRAINTS.map((c) => (
            <div key={c.title} className="rounded-2xl border border-white/10 bg-[#080B12] p-5 space-y-2.5">
              <h3 className="text-sm font-semibold text-white">{c.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{c.challenge}</p>
              <div className="pt-2 border-t border-white/[0.08] text-xs text-amber-200 leading-relaxed">
                {c.implication}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Governance Principles */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#A78BFA] mb-1">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Proposed Trust Principles
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Operating Rules Needed Before Sensitive Data Intake
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl mb-6">
          These are design commitments for a future operational phase—not certifications claimed for
          the static site today.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {KNOWLEDGE_GOVERNANCE_PRINCIPLES.map((p) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-[#080B12] p-4">
              <h3 className="text-sm font-semibold text-white">{p.title}</h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Honest Participation Pathway (No fake form!) */}
      <section className="glass-surface-strong rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            Participate or Critique
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Feedback Without Fake Forms
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            This prototype deliberately omits a submission form because no secure backend or
            consent-handling service is deployed yet. To flag inaccurate assumptions, propose a
            scenario, or discuss the concept publicly, open an issue in the repository.
          </p>
        </div>

        <a
          href="https://github.com/thedigitalsynq-design/ATTENTION-MACHINE/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-xl bg-[#2DD4BF] text-[#05070B] font-semibold text-sm hover:bg-[#5EEAD4] transition-colors shrink-0"
        >
          Open GitHub Issues
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
