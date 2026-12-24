import { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, Search, Users } from 'lucide-react';
import {
  STAKEHOLDER_COUNT,
  STAKEHOLDER_CROSS_CUTTING_TAGS,
  STAKEHOLDER_FAMILIES,
  STAKEHOLDER_REGISTRY,
  STAKEHOLDER_SCOPE_NOTE,
  STAKEHOLDER_SOURCE_NOTE,
  STAKEHOLDER_SOURCE_REFERENCES,
  STAKEHOLDER_USAGE_NOTE,
  type ParticipationKind,
} from '../data/stakeholderRegistry';
import { CopyButton } from './CopyButton';
import { MaturityBadge } from './MaturityBadge';

const KINDS: Array<'All' | ParticipationKind> = [
  'All',
  'Direct',
  'Indirect',
  'Supporting',
  'Interconnected',
];

const KIND_DOT: Record<ParticipationKind, string> = {
  Direct: 'bg-[#2DD4BF]',
  Indirect: 'bg-sky-400',
  Supporting: 'bg-amber-400',
  Interconnected: 'bg-violet-400',
};

const MAX_VISIBLE = 60;

export function StakeholderRegistryPanel() {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'All' | ParticipationKind>('All');
  const [familyId, setFamilyId] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(STAKEHOLDER_REGISTRY[0].id);
  const [showMeta, setShowMeta] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STAKEHOLDER_REGISTRY.filter((entry) => {
      const matchKind = kind === 'All' || entry.kind === kind;
      const matchFam = familyId === 'all' || entry.familyId === familyId;
      const matchQ =
        !q ||
        entry.name.toLowerCase().includes(q) ||
        entry.familyName.toLowerCase().includes(q) ||
        entry.challenges.toLowerCase().includes(q);
      return matchKind && matchFam && matchQ;
    });
  }, [query, kind, familyId]);

  const selected =
    filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? STAKEHOLDER_REGISTRY[0];
  const visibleList = filtered.slice(0, MAX_VISIBLE);

  return (
    <section
      className="glass-surface rounded-[28px] p-6 md:p-8 space-y-6"
      aria-labelledby="stakeholder-registry-heading"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2DD4BF]">
              <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Working Stakeholder Atlas · {STAKEHOLDER_COUNT.toLocaleString()} Entries
            </span>
            <MaturityBadge label="Implemented Locally" />
          </div>
          <h2
            id="stakeholder-registry-heading"
            className="font-display text-2xl font-semibold text-white"
          >
            {STAKEHOLDER_COUNT.toLocaleString()} Role &amp; Participant Types Across {STAKEHOLDER_FAMILIES.length} Ecosystem Groups
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            Working framework spanning direct, indirect, supporting, and interconnected participants
            across film, episodic, music, live, gaming, VFX, rights, finance, governance, regional
            languages, and communities. Roles may overlap across markets; select any entry to
            inspect its context-specific perspective.
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <label htmlFor="stakeholder-registry-search" className="sr-only">
            Search all {STAKEHOLDER_COUNT} stakeholder roles
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="stakeholder-registry-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${STAKEHOLDER_COUNT.toLocaleString()} roles...`}
            className="w-full pl-9 pr-3 min-h-[42px] rounded-xl border border-white/12 bg-[#070A10] text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2DD4BF]"
          />
        </div>
      </div>

      {/* Kind & Family Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter stakeholders by participation type"
        >
          {KINDS.map((k) => {
            const active = kind === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => setKind(k)}
                className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                }`}
              >
                {k !== 'All' && (
                  <span className={`w-1.5 h-1.5 rounded-full ${KIND_DOT[k]}`} aria-hidden="true" />
                )}
                <span>{k}</span>
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-72">
          <label htmlFor="stakeholder-family-filter" className="sr-only">
            Filter by industry domain
          </label>
          <select
            id="stakeholder-family-filter"
            value={familyId}
            onChange={(e) => setFamilyId(e.target.value)}
            className="w-full px-3 py-3 leading-4 rounded-xl border border-white/12 bg-[#070A10] text-xs text-slate-100 [color-scheme:dark] focus:outline-none focus:border-[#2DD4BF] cursor-pointer"
          >
            <option value="all">All {STAKEHOLDER_FAMILIES.length} ecosystem groups</option>
            {STAKEHOLDER_FAMILIES.map((fam) => (
              <option key={fam.id} value={fam.id}>
                {fam.number}. {fam.name} ({fam.roles.length})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div aria-live="polite" className="font-mono text-[11px] text-slate-400 tabular-nums">
        Showing {visibleList.length} of {filtered.length.toLocaleString()} matching entries ({STAKEHOLDER_COUNT.toLocaleString()} total in working atlas)
      </div>

      {/* Master-Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-5 max-h-[420px] overflow-y-auto pr-1 space-y-1.5"
          role="group"
          aria-label="Matching stakeholder roles"
        >
          {visibleList.map((entry) => {
            const active = entry.id === selected.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(entry.id)}
                className={`w-full text-left rounded-xl border px-3.5 py-2.5 min-h-[48px] transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'border-[#2DD4BF] bg-[#2DD4BF]/12'
                    : 'border-white/[0.08] bg-[#080B12] hover:border-white/25'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{entry.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">{entry.familyName}</div>
                </div>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${KIND_DOT[entry.kind]}`}
                  aria-label={entry.kind}
                />
              </button>
            );
          })}
          {filtered.length > MAX_VISIBLE && (
            <div className="text-center text-[11px] font-mono text-slate-400 py-2">
              +{(filtered.length - MAX_VISIBLE).toLocaleString()} more roles — refine search or domain filter
            </div>
          )}
          {filtered.length === 0 && (
            <div className="text-xs text-slate-300 p-4 border border-white/10 rounded-xl space-y-2">
              <p>No roles match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setKind('All');
                  setFamilyId('all');
                }}
                className="text-[#2DD4BF] underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <div
          key={selected.id}
          aria-live="polite"
          className="lg:col-span-7 rounded-[20px] instrument-well p-6 space-y-5 animate-panel-reveal"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-slate-300">
                <span className={`w-1.5 h-1.5 rounded-full ${KIND_DOT[selected.kind]}`} aria-hidden="true" />
                {selected.kind} · {selected.familyName}
              </div>
              <h3 className="font-display text-xl font-semibold text-white mt-1">
                {selected.name}
              </h3>
            </div>
            <CopyButton
              label="Copy Context"
              getText={() =>
                `DIGISYNQ Stakeholder Perspective\nRole: ${selected.name} (${selected.kind} — ${selected.familyName})\nWhy Involved: ${selected.whyInvolved}\nHow Participates: ${selected.howParticipates}\nConnections: ${selected.connections}\nChallenges: ${selected.challenges}\nHow DIGISYNQ Helps: ${selected.digisynqHelp}\nValue Gained: ${selected.valueGained}\nEffect on Others: ${selected.affectsOthers}`
              }
            />
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-xs leading-relaxed">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                Why Involved
              </dt>
              <dd className="text-slate-200">{selected.whyInvolved}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                How They Participate
              </dt>
              <dd className="text-slate-200">{selected.howParticipates}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300 mb-1">
                Connections &amp; Dependencies
              </dt>
              <dd className="text-slate-200">{selected.connections}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300 mb-1">
                Challenges Faced
              </dt>
              <dd className="text-slate-200">{selected.challenges}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-1">
                How DIGISYNQ Could Help
              </dt>
              <dd className="text-slate-200">{selected.digisynqHelp}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 mb-1">
                Practical Value Gained
              </dt>
              <dd className="text-slate-200">{selected.valueGained}</dd>
            </div>
          </dl>

          <div className="pt-3 border-t border-white/[0.08] text-xs leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 mr-2">
              Effect on Wider Ecosystem
            </span>
            <span className="text-slate-200">{selected.affectsOthers}</span>
          </div>

          <div className="pt-2 border-t border-white/[0.06] space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {selected.valueChainPhases.map((phase) => (
                <span
                  key={phase}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[#2DD4BF]/10 border border-[#2DD4BF]/25 text-[#5EEAD4]"
                >
                  Phase: {phase}
                </span>
              ))}
              {selected.relationships.map((rel) => (
                <span
                  key={rel}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-sky-400/10 border border-sky-400/25 text-sky-300"
                >
                  {rel}
                </span>
              ))}
              {selected.impactAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-amber-400/10 border border-amber-400/20 text-amber-300"
                >
                  Impact: {area}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.scenarioIds.map((sid) => (
                <span
                  key={sid}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300"
                >
                  Scenario: {sid.replace(/-/g, ' ')}
                </span>
              ))}
              {selected.hypothesisIds.map((hid) => (
                <span
                  key={hid}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300"
                >
                  Hypothesis: {hid.replace(/-/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Scope Note, Cross-Cutting Tags & Source References */}
      <div className="border-t border-white/[0.08] pt-4">
        <button
          type="button"
          aria-expanded={showMeta}
          onClick={() => setShowMeta((v) => !v)}
          className="w-full flex items-center justify-between gap-3 text-left rounded-xl px-3.5 py-2.5 min-h-[42px] border border-white/[0.08] bg-white/[0.02] hover:border-white/20 transition-colors cursor-pointer"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">
            Scope Note, Cross-Cutting Tags &amp; Source References ({STAKEHOLDER_SOURCE_REFERENCES.length})
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${showMeta ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {showMeta && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-[20px] instrument-well p-5 text-xs leading-relaxed animate-panel-reveal">
            <div className="lg:col-span-7 space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 mb-1">
                  Scope Note
                </div>
                <p className="text-slate-300">{STAKEHOLDER_SCOPE_NOTE}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-1">
                  How This Atlas Is Used
                </div>
                <p className="text-slate-300">{STAKEHOLDER_USAGE_NOTE}</p>
              </div>
              <div className="space-y-2 pt-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Cross-Cutting Tag Dimensions
                </div>
                <dl className="space-y-1.5">
                  {STAKEHOLDER_CROSS_CUTTING_TAGS.map((tag) => (
                    <div key={tag.dimension} className="text-[11px]">
                      <dt className="inline font-medium text-slate-200">{tag.dimension}: </dt>
                      <dd className="inline text-slate-400">{tag.values.join(', ')}.</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2.5 lg:border-l lg:border-white/[0.08] lg:pl-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300">
                Source References &amp; Methodology
              </div>
              <p className="text-[11px] text-slate-400">{STAKEHOLDER_SOURCE_NOTE}</p>
              <ul className="space-y-1.5 pt-1">
                {STAKEHOLDER_SOURCE_REFERENCES.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-[11px] text-slate-200 hover:text-[#2DD4BF] transition-colors underline underline-offset-2 decoration-white/20"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
