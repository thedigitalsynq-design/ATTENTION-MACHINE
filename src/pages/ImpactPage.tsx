import { KnowledgeGalaxy } from '../components/KnowledgeGalaxy';
import {
  IMPACT_BENCHMARKS,
  KNOWLEDGE_GOVERNANCE_PRINCIPLES,
} from '../data/opportunityAndImpactData';
import { PROBLEM_DOSSIERS } from '../data/problemData';
import { Award, BookOpen, ShieldCheck } from 'lucide-react';

export function ImpactPage() {
  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#10B981]">
          <Award className="w-3.5 h-3.5" />
          Memory · Audited Outcomes &amp; Trust
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Turning Temporary Projects Into Shared Ecosystem Memory
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          When shoots wrap, hard-won lessons usually disappear with the crew. DigiSynq measures
          interventions against audited baselines and preserves both successes and failures openly.
        </p>
      </div>

      {/* Knowledge Galaxy */}
      <KnowledgeGalaxy />

      {/* Measured Benchmarks */}
      <section>
        <div className="mb-5">
          <span className="font-mono text-xs uppercase tracking-widest text-[#10B981]">
            Audited Shifts
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            What Changes When Nodes Synchronize
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMPACT_BENCHMARKS.map((m) => (
            <div key={m.label} className="glass-surface rounded-2xl p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {m.domain}
              </div>
              <div className="font-display text-3xl font-bold text-white mt-2">{m.value}</div>
              <div className="text-sm font-semibold text-[#10B981] mt-1">{m.label}</div>
              <p className="text-xs text-slate-400 mt-2">{m.baseline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Archive */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8] mb-1">
          <BookOpen className="w-3.5 h-3.5" />
          Open Archive
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Documented Interventions &amp; Outcomes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {PROBLEM_DOSSIERS.map((d) => (
            <div key={d.id} className="rounded-2xl border border-white/10 bg-[#070A10] p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#2DD4BF]">{d.sector}</span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                  {d.evidenceTier}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white">{d.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{d.solutions[0]}</p>
              <div className="pt-2 border-t border-white/10 font-mono text-xs text-emerald-400">
                Outcome: {d.measuredOutcome}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Commitments */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8B5CF6] mb-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          Trust Commitments
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Operating Rules That Protect Honest Participation
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl mb-6">
          Trust is not a policy page—it is the set of operating decisions that determine whether
          anyone will share truth in the first place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {KNOWLEDGE_GOVERNANCE_PRINCIPLES.map((p) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-[#080B12] p-4">
              <div className="text-sm font-semibold text-white">{p.title}</div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
