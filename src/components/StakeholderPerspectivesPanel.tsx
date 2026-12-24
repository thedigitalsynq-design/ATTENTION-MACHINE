import { useState } from 'react';
import { ChevronDown, ChevronUp, Users } from 'lucide-react';
import type { StakeholderPerspective } from '../data/stakeholderPerspectives';

interface StakeholderPerspectivesPanelProps {
  title?: string;
  perspectives: StakeholderPerspective[];
  linkedRegistryCount?: number;
  defaultOpen?: boolean;
}

const KIND_DOT: Record<StakeholderPerspective['kind'], string> = {
  Direct: 'bg-[#2DD4BF]',
  Indirect: 'bg-sky-400',
  Supporting: 'bg-amber-400',
  Interconnected: 'bg-violet-400',
};

export function StakeholderPerspectivesPanel({
  title = 'Stakeholder Perspectives (Direct, Indirect & Supporting)',
  perspectives,
  linkedRegistryCount,
  defaultOpen = false,
}: StakeholderPerspectivesPanelProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (perspectives.length === 0) return null;
  const active = perspectives[Math.min(selectedIdx, perspectives.length - 1)];

  return (
    <div className="pt-4 border-t border-white/[0.08]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 text-left py-2 min-h-[42px] cursor-pointer group"
      >
        <span className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-200 group-hover:text-white transition-colors">
          <Users className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" aria-hidden="true" />
          <span>{title}</span>
          <span className="font-mono text-[10px] text-slate-400 border border-white/[0.1] rounded-full px-2 py-0.5 tabular-nums">
            {perspectives.length} key perspectives
            {linkedRegistryCount ? ` · ${linkedRegistryCount} mapped roles` : ''}
          </span>
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="mt-3 space-y-4 animate-panel-reveal">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Select relevant stakeholder perspective"
          >
            {perspectives.map((p, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={p.stakeholder}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`inline-flex items-center gap-2 px-3 min-h-[38px] rounded-full border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#2DD4BF] bg-[#2DD4BF]/12 text-white'
                      : 'border-white/[0.1] bg-white/[0.025] text-slate-300 hover:text-white hover:border-white/25'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${KIND_DOT[p.kind]}`} aria-hidden="true" />
                  <span>{p.stakeholder}</span>
                </button>
              );
            })}
          </div>

          <div
            key={active.stakeholder}
            aria-live="polite"
            className="rounded-2xl border border-white/[0.08] bg-[#070A10] p-5 space-y-4 animate-panel-reveal"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
              <h4 className="text-sm font-semibold text-white">{active.stakeholder}</h4>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 px-2.5 py-0.5 rounded-full border border-white/[0.1]">
                <span className={`w-1.5 h-1.5 rounded-full ${KIND_DOT[active.kind]}`} aria-hidden="true" />
                {active.kind} Participant
              </span>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-xs leading-relaxed">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                  Why Involved
                </dt>
                <dd className="text-slate-200">{active.why}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-1">
                  How They Participate
                </dt>
                <dd className="text-slate-200">{active.how}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300 mb-1">
                  Connections &amp; Dependencies
                </dt>
                <dd className="text-slate-200">{active.connections}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300 mb-1">
                  Stakeholder Challenge
                </dt>
                <dd className="text-slate-200">{active.challenge}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-1">
                  How DIGISYNQ Could Help
                </dt>
                <dd className="text-slate-200">{active.digisynqHelp}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 mb-1">
                  Practical Value Gained
                </dt>
                <dd className="text-slate-200">{active.value}</dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-white/[0.06] text-xs leading-relaxed">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300 mr-2">
                Effect on Others
              </span>
              <span className="text-slate-200">{active.affectsOthers}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
