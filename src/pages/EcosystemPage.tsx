import { Globe2, Network } from 'lucide-react';
import { EcosystemGraph } from '../components/EcosystemGraph';
import { PerspectivePrism } from '../components/PerspectivePrism';
import { ECOSYSTEM_FEDERATION } from '../data/ecosystemData';

interface EcosystemPageProps {
  onNavigate?: (path: string) => void;
}

export function EcosystemPage({ onNavigate }: EcosystemPageProps) {
  return (
    <div className="space-y-14 pb-12 pt-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
          <Network className="w-3.5 h-3.5" aria-hidden="true" />
          The Ecosystem · Adaptable Map
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          How Participants, Resources &amp; Dependencies Connect
        </h1>
        <p className="text-base text-slate-200 mt-3 leading-relaxed">
          Entertainment is not a single pipeline or a closed list of roles. Every participant sees
          their own corner clearly, while handoff gaps emerge where information, rights, or cash
          must cross between teams.
        </p>
      </div>

      <EcosystemGraph onNavigate={onNavigate} />

      <PerspectivePrism />

      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F59E0B] mb-2">
          <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
          Context Matters
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Distinct Regional Economies &amp; Sectors
        </h2>
        <p className="text-sm text-slate-300 mt-1.5 max-w-3xl leading-relaxed">
          {ECOSYSTEM_FEDERATION.note}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {ECOSYSTEM_FEDERATION.regionalRealities.map((reg) => (
            <div key={reg.name} className="rounded-2xl border border-white/10 bg-[#070A10] p-5">
              <h3 className="text-sm font-semibold text-white">{reg.name}</h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{reg.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
            Example Connected Sectors (Non-Exhaustive)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ECOSYSTEM_FEDERATION.sectorsList.map((sec) => (
              <span
                key={sec}
                className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-200"
              >
                {sec}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
