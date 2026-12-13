import { EcosystemGraph } from '../components/EcosystemGraph';
import { PerspectivePrism } from '../components/PerspectivePrism';
import { ECOSYSTEM_FEDERATION } from '../data/ecosystemData';
import { Globe2, Network } from 'lucide-react';

export function EcosystemPage() {
  return (
    <div className="space-y-16 pb-16 pt-10">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
          <Network className="w-3.5 h-3.5" />
          Connections · Invisible Dependencies
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          How Everything Connects—And Where Value Leaks
        </h1>
        <p className="text-base text-slate-300 mt-3 leading-relaxed">
          Every participant in entertainment knows their own corner intimately. Yet the system
          breaks in the spaces between corners—where context, rights, approvals, and demand fail
          to travel.
        </p>
      </div>

      {/* Interactive 12-Layer Map */}
      <EcosystemGraph />

      {/* Perspective Prism: Same Event, Four Realities */}
      <PerspectivePrism />

      {/* Federated Realities */}
      <section className="glass-surface rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F59E0B] mb-2">
          <Globe2 className="w-3.5 h-3.5" />
          One Ecosystem · Many Realities
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          {ECOSYSTEM_FEDERATION.sectorsCount} Sectors &amp; Distinct Regional Economies
        </h2>
        <p className="text-sm text-slate-400 mt-1.5 max-w-3xl">
          An approach that treats entertainment as a single homogenous market produces insights that
          are true nowhere. Regional languages, union rules, and financing realities shape every
          connection.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {ECOSYSTEM_FEDERATION.regionalRealities.map((reg) => (
            <div key={reg.name} className="rounded-2xl border border-white/10 bg-[#070A10] p-5">
              <div className="text-sm font-semibold text-white">{reg.name}</div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{reg.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-3">
            Connected Sectors
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ECOSYSTEM_FEDERATION.sectorsList.map((sec) => (
              <span
                key={sec}
                className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-slate-300"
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
