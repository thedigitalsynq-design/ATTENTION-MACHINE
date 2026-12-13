import { RoleHandoffExplorer } from '../components/RoleHandoffExplorer';
import {
  HANDOFF_CHAIN,
  NEED_CAPABILITY_MATRIX,
  SYNCHRONIZATION_DOMAINS,
} from '../data/coordinationData';
import { ArrowRight, GitMerge, Shield } from 'lucide-react';

export function CoordinationPage() {
  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
          <GitMerge className="w-3.5 h-3.5" />
          Sync · Coordination Without Ownership
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          We Do Not Own the Nodes. We Make Them Work in Sync.
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          Collaboration fails when corners cannot see each other’s needs, capabilities, or handoff
          rules. DigiSynq aligns independent participants around shared clarity and neutral covenants.
        </p>
      </div>

      {/* Need / Provider / Gap / Collaboration Resonance */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Resonance Bridge
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Where Unmet Needs Meet Dormant Capabilities
          </h2>
        </div>

        <div className="space-y-4">
          {NEED_CAPABILITY_MATRIX.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl border border-white/10 bg-[#070A10] p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  Who Needs It
                </div>
                <div className="text-sm font-semibold text-white mt-1">{row.needSide}</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{row.needDescription}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                  Who Can Provide It
                </div>
                <div className="text-sm font-semibold text-white mt-1">{row.providerSide}</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{row.providerDescription}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                  Why They Miss Each Other
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{row.gap}</p>
              </div>

              <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                  What Synchronizes Them
                </div>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">{row.collaborationMechanism}</p>
                <div className="mt-2 font-mono text-[11px] text-emerald-400">✓ {row.outcome}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Role-by-Role Handoff Stewardship */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 mb-1">
          <Shield className="w-3.5 h-3.5" />
          Handoff Stewardship
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Keeping Context Intact Between Hands
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl mb-6">
          Most breakdowns happen at boundaries between people. Protecting every handoff ensures
          upstream uncertainty is never silently dumped onto downstream workers.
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
              <div className="lg:col-span-3 text-xs text-slate-300">
                <span className="font-mono text-[10px] uppercase text-slate-500 block">Receives → Passes On</span>
                {step.receives} <ArrowRight className="inline w-3 h-3 text-[#2DD4BF] mx-1" /> {step.handsOff}
              </div>
              <div className="lg:col-span-3 text-xs text-amber-200/90">
                <span className="font-mono text-[10px] uppercase text-rose-400 block">Where It Breaks</span>
                {step.commonBreak}
              </div>
              <div className="lg:col-span-3 text-xs text-emerald-300">
                <span className="font-mono text-[10px] uppercase text-emerald-400 block">Stewardship Rule</span>
                {step.stewardshipRule}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete 30-Role Handoff Stewardship Atlas */}
      <RoleHandoffExplorer />

      {/* 8 Synchronization Corridors */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            Synchronization Corridors
          </span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Eight Ways Independent Nodes Align
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SYNCHRONIZATION_DOMAINS.map((dom) => (
            <div key={dom.id} className="glass-surface rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs font-semibold text-[#2DD4BF]">{dom.domain}</div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{dom.purpose}</p>
                <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                  {dom.protocols.map((p) => (
                    <li key={p} className="text-xs text-slate-200 leading-snug">
                      • {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-emerald-400">
                {dom.benchmark}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
