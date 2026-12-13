import { useState } from 'react';
import { BlastRadiusWeb } from '../components/BlastRadiusWeb';
import { OperationalSafeguards } from '../components/OperationalSafeguards';
import { PROBLEM_DOSSIERS } from '../data/problemData';
import { AlertOctagon, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';

export function ProblemIntelligencePage() {
  const [selectedId, setSelectedId] = useState<string>(PROBLEM_DOSSIERS[0].id);
  const selected = PROBLEM_DOSSIERS.find((p) => p.id === selectedId) ?? PROBLEM_DOSSIERS[0];

  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F43F5E]">
          <AlertOctagon className="w-3.5 h-3.5" />
          Friction · Symptoms to Root Causes
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          The Problem Is Rarely Where It Appears
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          Surface complaints are usually downstream echoes of structural misalignments. Explore
          how four root conditions radiate into industry-wide friction—and inspect each falsifiable
          investigation.
        </p>
      </div>

      {/* Radial Blast-Radius Web */}
      <BlastRadiusWeb />

      {/* Interactive Operational Safeguards */}
      <OperationalSafeguards />

      {/* Living Investigations */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#F43F5E]">
            Living Investigations
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Uncovering What Lies Beneath Surface Complaints
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-6">
          {PROBLEM_DOSSIERS.map((d) => {
            const active = d.id === selected.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  active
                    ? 'border-[#F43F5E] bg-[#F43F5E]/10'
                    : 'border-white/10 bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#F43F5E]">
                    {d.sector}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                    {d.evidenceTier}
                  </span>
                </div>
                <div className="text-sm font-semibold text-white mt-1.5 leading-snug">{d.title}</div>
              </button>
            );
          })}
        </div>

        {/* Progressive Story View */}
        <div className="rounded-2xl border border-white/10 bg-[#070A10] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-xs text-[#F43F5E]">{selected.sector}</span>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">{selected.title}</h3>
            </div>
            <span className="font-mono text-xs px-3 py-1 rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 text-[#2DD4BF]">
              Confidence: {selected.evidenceTier}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-amber-400">
                What Surfaces
              </div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">{selected.symptom}</p>
            </div>

            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-rose-400">
                Underlying Mechanism
              </div>
              <ul className="mt-2 space-y-1.5">
                {selected.rootCauses.map((rc) => (
                  <li key={rc} className="text-xs text-slate-200 leading-relaxed">
                    • {rc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-teal-500/20 bg-teal-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-[#2DD4BF]">
                Value Unlocked
              </div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">{selected.opportunity}</p>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase text-emerald-400">
                Coordinated Shift
              </div>
              <ul className="mt-2 space-y-1.5">
                {selected.solutions.map((s) => (
                  <li key={s} className="text-xs text-slate-200 leading-relaxed">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Falsification Discipline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 uppercase">
                <CheckCircle2 className="w-3.5 h-3.5" />
                What Strengthens This
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{selected.strengthens}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-rose-400 uppercase">
                <XCircle className="w-3.5 h-3.5" />
                What Would Prove It Wrong
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{selected.weakens}</p>
            </div>
            <div className="rounded-xl border border-[#2DD4BF]/25 bg-[#2DD4BF]/5 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#2DD4BF] uppercase">
                <HelpCircle className="w-3.5 h-3.5" />
                Observed Outcome
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{selected.measuredOutcome}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
