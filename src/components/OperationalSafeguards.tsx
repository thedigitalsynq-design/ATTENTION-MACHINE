import { useState } from 'react';
import { CheckCircle2, ShieldAlert, Wrench } from 'lucide-react';
import { CopyButton } from './CopyButton';
import { MaturityBadge } from './MaturityBadge';

interface SafeguardCheck {
  id: string;
  title: string;
  shortTitle: string;
  context: string;
  checks: { label: string; why: string }[];
}

const SAFEGUARDS: SafeguardCheck[] = [
  {
    id: 'escrow',
    title: 'Payment Handoff Readiness',
    shortTitle: 'Payment Gate',
    context:
      'Checklist concept illustrating terms that reduce avoidable payment ambiguity prior to wrap.',
    checks: [
      { label: 'Written payment window in the engagement memo', why: 'Clarifies when payment is due instead of leaving timelines open-ended.' },
      { label: 'Single named approval owner per invoice step', why: 'Prevents requests sitting silently across disconnected email threads.' },
      { label: 'Signed wrap log linked to final payout review', why: 'Separates completion verification from unrelated downstream delays.' },
    ],
  },
  {
    id: 'cuesheet',
    title: 'Cue-Sheet Metadata Check',
    shortTitle: 'Cue-Sheet Gate',
    context:
      'Checklist concept illustrating attribution fields checked before a music-bearing master ships.',
    checks: [
      { label: 'Creator & recording IDs attached to every cue (ISRC/ISAN/IPI)', why: 'Helps broadcasters and collecting societies match airplay accurately.' },
      { label: 'Signed split sheet completed at recording stage', why: 'Reduces post-release confusion among collaborators and publishers.' },
      { label: 'Usage type and duration confirmed at delivery QC', why: 'Lowers manual follow-up required for future sync licensing.' },
    ],
  },
  {
    id: 'turnover',
    title: 'Post & VFX Turnover Check',
    shortTitle: 'Turnover Gate',
    context:
      'Checklist concept illustrating upstream inputs that protect finishing schedules from late rework.',
    checks: [
      { label: 'Camera logs, color charts & lens tracking included', why: 'Avoids repetitive guesswork during editorial conform and VFX prep.' },
      { label: 'Written impact note for post-lock scope changes', why: 'Makes schedule and overtime tradeoffs explicit before committing.' },
      { label: 'Audio loudness & localization specs shared upfront', why: 'Catches format mismatches before release week.' },
    ],
  },
];

export function OperationalSafeguards() {
  const [activeTab, setActiveTab] = useState<string>(SAFEGUARDS[0].id);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    'escrow-0': true,
    'cuesheet-0': true,
    'turnover-0': true,
  });

  const current = SAFEGUARDS.find((s) => s.id === activeTab) ?? SAFEGUARDS[0];
  const checkedCount = current.checks.filter((_, idx) => checkedMap[`${current.id}-${idx}`]).length;
  const remainingCount = current.checks.length - checkedCount;
  const allReady = remainingCount === 0;

  const toggle = (idx: number) => {
    const key = `${current.id}-${idx}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="glass-surface rounded-3xl p-6 md:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              Interactive Readiness Checklist
            </span>
            <MaturityBadge label="Interactive Demo" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Walk Through Upstream Checks Before Friction Builds
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Toggle checklist items locally to explore which gaps typically surface later. No data
            leaves your browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Readiness checklist categories">
          {SAFEGUARDS.map((s) => {
            const active = s.id === current.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(s.id)}
                className={`px-3.5 min-h-[40px] rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-white'
                    : 'border-white/10 bg-[#080B12] text-slate-300 hover:text-white'
                }`}
              >
                {s.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#070A10] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs text-slate-300 mb-2">
            <strong className="text-white">{current.title}:</strong> {current.context}
          </div>
          {current.checks.map((chk, idx) => {
            const isChecked = !!checkedMap[`${current.id}-${idx}`];
            return (
              <button
                key={chk.label}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggle(idx)}
                className={`w-full text-left rounded-xl border p-4 min-h-[56px] transition-all cursor-pointer flex items-start gap-3 ${
                  isChecked
                    ? 'border-emerald-500/40 bg-emerald-500/[0.07]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    isChecked
                      ? 'bg-emerald-500 border-emerald-400 text-[#05070B]'
                      : 'border-white/30'
                  }`}
                >
                  {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                </span>
                <span>
                  <span className="block text-sm font-medium text-white">{chk.label}</span>
                  <span className="block text-xs text-slate-300 mt-0.5">{chk.why}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="lg:col-span-4 rounded-2xl border border-white/12 bg-[#0B0F17] p-5 text-center space-y-3"
        >
          {allReady ? (
            <>
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" aria-hidden="true" />
              <div className="font-mono text-xs text-emerald-300 uppercase tracking-wider">
                Checklist Complete ({checkedCount}/{current.checks.length})
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                These upstream clarifications are marked ready in this local demo. Real projects
                still require partner follow-through.
              </p>
            </>
          ) : (
            <>
              <ShieldAlert className="w-8 h-8 text-amber-400 mx-auto" aria-hidden="true" />
              <div className="font-mono text-xs text-amber-300 uppercase tracking-wider">
                {remainingCount} {remainingCount === 1 ? 'Gap' : 'Gaps'} Remaining ({checkedCount}/{current.checks.length} checked)
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Unchecked items represent common spots where ambiguity can turn into downstream
                delay or rework.
              </p>
            </>
          )}
          <div className="pt-2 flex justify-center">
            <CopyButton
              label="Copy Checklist"
              getText={() => {
                const lines = current.checks.map((chk, idx) => {
                  const done = !!checkedMap[`${current.id}-${idx}`];
                  return `${done ? '[x]' : '[ ]'} ${chk.label} — ${chk.why}`;
                });
                return `DIGISYNQ Readiness Checklist (Illustrative Demo)\n${current.title} (${checkedCount}/${current.checks.length} checked, ${remainingCount} remaining)\n\n${lines.join('\n')}`;
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
