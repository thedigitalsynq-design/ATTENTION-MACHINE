import { useState } from 'react';
import { Briefcase, CheckCircle2, FileCheck2, Scale } from 'lucide-react';
import {
  LEGAL_PREREQUISITES,
  PILOT_PHASES,
  PILOT_WEDGES,
  REVENUE_HYPOTHESES,
  STAKEHOLDER_INCENTIVES,
} from '../data/businessReadinessData';
import { CopyButton } from './CopyButton';
import { MaturityBadge } from './MaturityBadge';

export function PilotBlueprint() {
  const [wedgeId, setWedgeId] = useState<string>(PILOT_WEDGES[0].id);
  const wedge = PILOT_WEDGES.find((w) => w.id === wedgeId) ?? PILOT_WEDGES[0];

  const [payerId, setPayerId] = useState<string>(REVENUE_HYPOTHESES[0].id);
  const payer = REVENUE_HYPOTHESES.find((r) => r.id === payerId) ?? REVENUE_HYPOTHESES[0];

  return (
    <section className="space-y-12" aria-labelledby="pilot-blueprint-heading">
      {/* Intro */}
      <div className="glass-surface rounded-[28px] p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2DD4BF]">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              Commercial &amp; Pilot Execution Blueprint
            </div>
            <h2
              id="pilot-blueprint-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1.5"
            >
              From Concept to First Testable Pilot (Zero Fake Traction)
            </h2>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Real market readiness cannot be fabricated on a website—it has to be earned through a
              narrow, willing pilot with clear Go / Pivot / Stop gates. Select a candidate entry
              wedge and payer hypothesis below to assemble a practical 90-day pilot plan.
            </p>
          </div>
          <MaturityBadge label="Requires Real Data / Partners" />
        </div>

        {/* Step 1: Select Initial Wedge */}
        <div className="space-y-3">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
            01 · Choose One Narrow Initial Wedge (Don’t Boil the Ocean)
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-2.5"
            role="tablist"
            aria-label="Candidate initial pilot wedges"
          >
            {PILOT_WEDGES.map((w) => {
              const active = w.id === wedge.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWedgeId(w.id)}
                  className={`text-left rounded-2xl border p-4 min-h-[64px] transition-all cursor-pointer ${
                    active
                      ? 'border-[#2DD4BF] bg-[#2DD4BF]/12'
                      : 'border-white/10 bg-[#080B12] hover:border-white/25'
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                    Wedge Option
                  </div>
                  <div className="text-sm font-semibold text-white mt-1">{w.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Payer Hypothesis */}
        <div className="space-y-3">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
            02 · Select Payer Hypothesis (Untested)
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-2.5"
            role="group"
            aria-label="Select untested revenue hypothesis"
          >
            {REVENUE_HYPOTHESES.map((r) => {
              const active = r.id === payer.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPayerId(r.id)}
                  className={`text-left rounded-2xl border p-4 min-h-[60px] transition-all cursor-pointer ${
                    active
                      ? 'border-white/35 bg-white/10'
                      : 'border-white/10 bg-[#080B12] hover:border-white/25'
                  }`}
                >
                  <div className="text-sm font-semibold text-white">{r.model}</div>
                  <div className="text-xs text-slate-300 mt-1">{r.whoPays}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Generated Honest One-Pager */}
        <div
          key={`${wedge.id}-${payer.id}`}
          aria-live="polite"
          className="rounded-[22px] instrument-well p-6 sm:p-7 space-y-6 animate-panel-reveal"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2DD4BF]">
                Draft 90-Day Pilot Brief · Pre-Validation Plan
              </div>
              <h3 className="font-display text-xl font-semibold text-white mt-1">
                {wedge.label}
              </h3>
            </div>
            <CopyButton
              label="Copy Pilot One-Pager"
              getText={() =>
                `DIGISYNQ — Draft 90-Day Pilot Brief (Pre-Validation Concept)\n\nWedge: ${wedge.label}\nTarget Buyer: ${wedge.targetBuyer}\nEnd Users: ${wedge.endUsers}\nTrigger Event: ${wedge.triggerEvent}\n\nWhy Start Here: ${wedge.whyStartHere}\nBaseline Required: ${wedge.baselineNeeded}\nPilot Scope: ${wedge.pilotScope}\nSuccess Gate (Go): ${wedge.successGate}\nPivot / Stop Gate: ${wedge.killOrPivotGate}\nLegal Prerequisite: ${wedge.legalPrereq}\n\nPayer Hypothesis (Untested): ${payer.model}\nWho Pays: ${payer.whoPays}\nValue Link: ${payer.valueLink}\nNeutrality Risk: ${payer.neutralityRisk}\nMitigation: ${payer.mitigation}\n\nNote: DIGISYNQ has no live pilots, datasets, or revenue yet. This document defines what must be tested.`
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-[16px] overflow-hidden border border-white/[0.07] text-xs leading-relaxed">
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1.5">
                Target Buyer &amp; Users
              </div>
              <p className="text-slate-100 font-medium">{wedge.targetBuyer}</p>
              <p className="text-slate-300 mt-1.5">Users: {wedge.endUsers}</p>
            </div>
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300 mb-1.5">
                Baseline Required First
              </div>
              <p className="text-slate-200">{wedge.baselineNeeded}</p>
            </div>
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-1.5">
                Bounded Pilot Scope
              </div>
              <p className="text-slate-200">{wedge.pilotScope}</p>
            </div>
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 mb-1.5">
                Go Gate (Must Earn)
              </div>
              <p className="text-slate-200">{wedge.successGate}</p>
            </div>
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 mb-1.5">
                Pivot / Stop Gate
              </div>
              <p className="text-slate-200">{wedge.killOrPivotGate}</p>
            </div>
            <div className="bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300 mb-1.5">
                Legal / Scope Prerequisite
              </div>
              <p className="text-slate-200">{wedge.legalPrereq}</p>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                Payer Hypothesis (Untested)
              </div>
              <p className="text-white font-medium">{payer.model}</p>
              <p className="text-slate-300 mt-0.5">{payer.valueLink}</p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 mb-1">
                Neutrality Risk
              </div>
              <p className="text-slate-200">{payer.neutralityRisk}</p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 mb-1">
                Governance Safeguard
              </div>
              <p className="text-slate-200">{payer.mitigation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 90-Day Phased Roadmap */}
      <div className="glass-surface rounded-[28px] p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
          <FileCheck2 className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
          90-Day Execution Sequence (Proposed)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.07] rounded-[18px] overflow-hidden border border-white/[0.08]">
          {PILOT_PHASES.map((ph) => (
            <div key={ph.phase} className="bg-[#080B12] p-5 space-y-3">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#2DD4BF] tabular-nums">
                  {ph.phase}
                </div>
                <h3 className="text-sm font-semibold text-white mt-1">{ph.title}</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                {ph.actions.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Stakeholder Incentive Reality Check */}
      <div className="glass-surface rounded-[28px] p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Incentive Alignment
            </span>
            <h3 className="font-display text-2xl font-semibold text-white mt-1">
              Why Each Side Would Say Yes—or Refuse
            </h3>
          </div>
          <MaturityBadge label="Conceptual Proposal" />
        </div>

        <div className="divide-y divide-white/[0.07]">
          {STAKEHOLDER_INCENTIVES.map((row) => (
            <div
              key={row.party}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start text-xs leading-relaxed"
            >
              <div className="lg:col-span-3 text-sm font-semibold text-white">{row.party}</div>
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 block mb-1">
                  Why Participate
                </span>
                <span className="text-slate-200">{row.whyYes}</span>
              </div>
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300 block mb-1">
                  Why Refuse
                </span>
                <span className="text-slate-200">{row.whyNo}</span>
              </div>
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] block mb-1">
                  Mitigation
                </span>
                <span className="text-slate-200">{row.mitigation}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legal & Operational Readiness Prerequisites */}
      <div className="glass-surface rounded-[28px] p-6 md:p-8 space-y-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300">
          <Scale className="w-3.5 h-3.5" aria-hidden="true" />
          Pre-Launch Legal &amp; Compliance Checklist (Not Yet Completed)
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
          {LEGAL_PREREQUISITES.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-white/[0.08] bg-[#080B12] p-4 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
