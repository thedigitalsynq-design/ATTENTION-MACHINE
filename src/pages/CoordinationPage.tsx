import { ArrowRight, GitMerge, Shield } from 'lucide-react';
import { MaturityBadge } from '../components/MaturityBadge';
import { RoleHandoffExplorer } from '../components/RoleHandoffExplorer';
import { StakeholderRegistryPanel } from '../components/StakeholderRegistryPanel';
import {
  HANDOFF_CHAIN,
  NEED_CAPABILITY_MATRIX,
  SYNCHRONIZATION_DOMAINS,
} from '../data/coordinationData';

export function CoordinationPage() {
  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
          <GitMerge className="w-3.5 h-3.5" aria-hidden="true" />
          Coordination · Asset-Light Approach
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Coordinating Existing Capabilities Without Owning Them
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          DIGISYNQ does not operate studios, manage talent, or process payroll. It outlines how
          independent participants could align around clearer handoffs, shared specs, and realistic
          covenants—if they choose to participate.
        </p>
      </div>

      {/* Need / Provider / Gap */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Conceptual Matching Map
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Where Unmet Needs and Existing Capabilities Miss Each Other
            </h2>
          </div>
          <MaturityBadge label="Conceptual Proposal" />
        </div>

        <div className="space-y-4">
          {NEED_CAPABILITY_MATRIX.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl border border-white/10 bg-[#070A10] p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Who Needs It
                </div>
                <div className="text-sm font-semibold text-white mt-1">{row.needSide}</div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{row.needDescription}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  Who Could Provide It
                </div>
                <div className="text-sm font-semibold text-white mt-1">{row.providerSide}</div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{row.providerDescription}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                  Coordination Gap
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{row.gap}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  Proposed Mechanism
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{row.proposedMechanism}</p>
                <div className="mt-2 font-mono text-[11px] text-teal-200">
                  Measure: {row.indicatorToTrack}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* High-Level Handoff Chain */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300 mb-1">
          <Shield className="w-3.5 h-3.5" aria-hidden="true" />
          Summary Handoff Sequence
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Keeping Context Intact Between Stages
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl mb-6">
          Many production disputes begin at boundaries between stages where upstream assumptions go
          undocumented.
        </p>

        <div className="space-y-3">
          {HANDOFF_CHAIN.map((step, i) => (
            <div
              key={step.role}
              className="rounded-2xl border border-white/10 bg-[#080B12] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
            >
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-white/5 text-[#2DD4BF]">
                  0{i + 1}
                </span>
                <span className="text-sm font-semibold text-white">{step.role}</span>
              </div>
              <div className="lg:col-span-3 text-xs text-slate-200">
                <span className="font-mono text-[10px] uppercase text-slate-400 block">Receives → Passes On</span>
                {step.receives}{' '}
                <ArrowRight className="inline w-3 h-3 text-[#2DD4BF] mx-1" aria-hidden="true" />{' '}
                {step.handsOff}
              </div>
              <div className="lg:col-span-3 text-xs text-amber-200">
                <span className="font-mono text-[10px] uppercase text-rose-300 block">Common Break</span>
                {step.commonBreak}
              </div>
              <div className="lg:col-span-3 text-xs text-emerald-200">
                <span className="font-mono text-[10px] uppercase text-emerald-300 block">Proposed Rule</span>
                {step.stewardshipRule}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable 30-Role Handoff Guide */}
      <RoleHandoffExplorer />

      {/* Extended 1,000+ Genuine Stakeholder Ecosystem Index */}
      <StakeholderRegistryPanel />

      {/* Eight Proposed Coordination Domains */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
              Proposed Coordination Scope
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Eight Domains &amp; Target Indicators
            </h2>
          </div>
          <MaturityBadge label="Target Indicator" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SYNCHRONIZATION_DOMAINS.map((dom) => (
            <div key={dom.id} className="glass-surface rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-semibold text-[#2DD4BF]">{dom.domain}</div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{dom.purpose}</p>
                <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                  {dom.proposedMechanisms.map((p) => (
                    <li key={p} className="text-xs text-slate-200 leading-snug">
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-teal-200">
                To measure: {dom.targetIndicator}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
