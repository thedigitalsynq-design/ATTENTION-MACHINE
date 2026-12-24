import type { MaturityLabel } from '../data/aboutData';

type BadgeVariant = MaturityLabel | 'Unverified Hypothesis' | 'Conceptual Concern' | 'Target Indicator';

const DOT_COLORS: Record<BadgeVariant, string> = {
  'Implemented Locally': 'bg-emerald-400',
  'Interactive Demo': 'bg-sky-400',
  'Illustrative Scenario': 'bg-amber-400',
  'Conceptual Proposal': 'bg-violet-400',
  'Requires Real Data / Partners': 'bg-rose-400',
  'Unverified Hypothesis': 'bg-amber-400',
  'Conceptual Concern': 'bg-violet-400',
  'Target Indicator': 'bg-teal-400',
};

interface MaturityBadgeProps {
  label: BadgeVariant;
  className?: string;
}

export function MaturityBadge({ label, className = '' }: MaturityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.02em] px-2.5 py-1 rounded-full border border-white/[0.11] bg-white/[0.035] text-slate-200 whitespace-nowrap shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_COLORS[label]}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
