import { useState } from 'react';
import { AlertOctagon, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { BlastRadiusWeb } from '../components/BlastRadiusWeb';
import { MaturityBadge } from '../components/MaturityBadge';
import { OperationalSafeguards } from '../components/OperationalSafeguards';
import { StakeholderPerspectivesPanel } from '../components/StakeholderPerspectivesPanel';
import { PROBLEM_DOSSIERS } from '../data/problemData';
import { HYPOTHESIS_PERSPECTIVES } from '../data/stakeholderPerspectives';
import { STAKEHOLDER_REGISTRY } from '../data/stakeholderRegistry';

export function ProblemIntelligencePage() {
  const [selectedId, setSelectedId] = useState<string>(PROBLEM_DOSSIERS[0].id);
  const selected = PROBLEM_DOSSIERS.find((p) => p.id === selectedId) ?? PROBLEM_DOSSIERS[0];

  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FB7185]">
          <AlertOctagon className="w-3.5 h-3.5" aria-hidden="true" />
          Industry Frictions · Hypotheses to Test
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Recurring Coordination Frictions Worth Investigating
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          None of the entries below are presented as proven industry statistics. Each is framed as
          a structured hypothesis—naming what would support it, what would disprove it, and what a
          real study would need to measure.
        </p>
      </div>

      <BlastRadiusWeb />

      <OperationalSafeguards />

      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#FB7185]">
              Structured Hypothesis Register
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Eight Friction Hypotheses &amp; Falsification Criteria
            </h2>
          </div>
          <MaturityBadge label="Unverified Hypothesis" />
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
          role="group"
          aria-label="Select friction hypothesis"
        >
          {PROBLEM_DOSSIERS.map((d) => {
            const active = d.id === selected.id;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(d.id)}
                className={`text-left rounded-2xl border p-4 min-h-[82px] transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'border-[#FB7185] bg-[#FB7185]/12'
                    : 'border-white/10 bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#FDA4AF]">
                    {d.code}
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">{d.status}</span>
                </div>
                <div className="text-sm font-semibold text-white mt-1.5 leading-snug">{d.title}</div>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="rounded-2xl border border-white/12 bg-[#070A10] p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-xs text-[#FDA4AF]">
                {selected.code} · {selected.sector}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">{selected.title}</h3>
            </div>
            <MaturityBadge label={selected.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-amber-300">
                Reported Symptom
              </div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">{selected.symptom}</p>
            </div>

            <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-sky-300">
                What to Investigate
              </div>
              <ul className="mt-2 space-y-1.5">
                {selected.analysis.map((a) => (
                  <li key={a} className="text-xs text-slate-200 leading-relaxed">
                    • {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-rose-300">
                Plausible Root Causes
              </div>
              <ul className="mt-2 space-y-1.5">
                {selected.rootCauses.map((rc) => (
                  <li key={rc} className="text-xs text-slate-200 leading-relaxed">
                    • {rc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-emerald-300">
                Possible Responses
              </div>
              <ul className="mt-2 space-y-1.5">
                {selected.possibleResponses.map((s) => (
                  <li key={s} className="text-xs text-slate-200 leading-relaxed">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-300 uppercase">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Evidence That Would Support
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.strengthens}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-rose-300 uppercase">
                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Evidence That Would Disprove
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.weakens}</p>
            </div>
            <div className="rounded-xl border border-[#2DD4BF]/25 bg-[#2DD4BF]/5 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#2DD4BF] uppercase">
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Indicator to Measure
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.whatToMeasure}</p>
            </div>
          </div>

          <StakeholderPerspectivesPanel
            key={`hyp-${selected.id}`}
            title={`Stakeholder Perspectives for ${selected.code}`}
            perspectives={HYPOTHESIS_PERSPECTIVES[selected.id] ?? []}
            linkedRegistryCount={
              STAKEHOLDER_REGISTRY.filter((r) => r.hypothesisIds.includes(selected.id)).length
            }
          />
        </div>
      </section>
    </div>
  );
}
