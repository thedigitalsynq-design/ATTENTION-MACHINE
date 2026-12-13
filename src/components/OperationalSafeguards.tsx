import { useState } from 'react';
import { CheckCircle2, ShieldAlert, Wrench } from 'lucide-react';

interface SafeguardCheck {
  id: string;
  title: string;
  context: string;
  checks: { label: string; why: string }[];
}

const SAFEGUARDS: SafeguardCheck[] = [
  {
    id: 'escrow',
    title: 'Crew & Vendor Payment Readiness Gate',
    context: 'Prevents 90–120 day payment freezes by verifying contract & wrap clarity before shoot.',
    checks: [
      { label: 'Written payment due date (e.g. 14 days post-wrap)', why: 'Eliminates open-ended net-after-receipt ambiguity.' },
      { label: 'Single named invoice approval owner', why: 'Prevents invoices stalling across four disconnected inboxes.' },
      { label: 'Signed technical wrap log tied to milestone escrow', why: 'Decouples crew pay from unrelated distributor delays.' },
    ],
  },
  {
    id: 'cuesheet',
    title: 'Broadcast & Streaming Cue-Sheet Validator',
    context: 'Prevents 40%+ royalty leakage by catching missing music attribution prior to master delivery.',
    checks: [
      { label: 'ISRC / ISAN / IPI identifiers attached to every cue', why: 'Allows automated PRO matching across 12,000+ broadcast hours.' },
      { label: 'Pre-cleared split sheet signed at first recording', why: 'Eliminates post-release label vs. composer disputes.' },
      { label: 'Duration & usage type verified at QC gate', why: 'Cuts sync licensing clearance from 8 weeks to 72 hours.' },
    ],
  },
  {
    id: 'turnover',
    title: 'Post & VFX Turnover Readiness Gate',
    context: 'Prevents 40% finishing-window compression and unpaid 24-hour VFX crunch.',
    checks: [
      { label: 'Camera logs, color charts & lens tracking included', why: 'Eliminates costly VFX conform guesswork.' },
      { label: 'Picture-lock freeze or signed change-order rule', why: 'Ties late directorial changes to schedule & cost adjustments.' },
      { label: 'Platform loudness & localization specs attached upfront', why: 'Prevents last-minute QC rejections days before release.' },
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
  const allReady = checkedCount === current.checks.length;

  const toggle = (idx: number) => {
    const key = `${current.id}-${idx}`;
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="glass-surface rounded-3xl p-6 md:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            <Wrench className="w-3.5 h-3.5" />
            Interactive Operational Safeguards
          </div>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Test Handoff Readiness Before Friction Compounds
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Toggle the readiness checks below to see how simple upstream verification prevents
            downstream crises.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAFEGUARDS.map((s) => {
            const active = s.id === current.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveTab(s.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-white'
                    : 'border-white/10 bg-[#080B12] text-slate-400 hover:text-white'
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#070A10] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="text-xs text-slate-300 mb-3">{current.context}</div>
          {current.checks.map((chk, idx) => {
            const isChecked = !!checkedMap[`${current.id}-${idx}`];
            return (
              <button
                key={chk.label}
                type="button"
                onClick={() => toggle(idx)}
                className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer flex items-start gap-3 ${
                  isChecked
                    ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    isChecked
                      ? 'bg-emerald-500 border-emerald-400 text-[#05070B]'
                      : 'border-white/25'
                  }`}
                >
                  {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{chk.label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{chk.why}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0B0F17] p-5 text-center space-y-3">
          {allReady ? (
            <>
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <div className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
                Handoff Synchronized ({checkedCount}/{current.checks.length})
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                All critical upstream fields are verified. Downstream cascade risk is contained.
              </p>
            </>
          ) : (
            <>
              <ShieldAlert className="w-8 h-8 text-amber-400 mx-auto" />
              <div className="font-mono text-xs text-amber-400 uppercase tracking-wider">
                Vulnerability Detected ({checkedCount}/{current.checks.length})
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Missing handoff fields will propagate downstream as payment delays, lost royalties,
                or schedule crunch.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
