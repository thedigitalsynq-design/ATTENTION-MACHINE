import { ArrowRight } from 'lucide-react';

interface ThreadLink {
  nextPath: string;
  nextLabel: string;
  prompt: string;
  insight: string;
}

const THREAD_MAP: Record<string, ThreadLink> = {
  '/ecosystem': {
    nextPath: '/intelligence',
    nextLabel: 'Explore Patterns',
    prompt: 'Once you see how every node connects, a deeper question emerges:',
    insight: 'Why do the same breakdowns keep repeating—and how do we separate signal from noise?',
  },
  '/intelligence': {
    nextPath: '/problems',
    nextLabel: 'Trace Friction',
    prompt: 'Patterns reveal where the system loops. Now look beneath the surface:',
    insight: 'Watch how dozens of industry symptoms radiate from just four structural root conditions.',
  },
  '/problems': {
    nextPath: '/coordination',
    nextLabel: 'Enter Sync',
    prompt: 'Once a root cause is clear, coordination replaces blame:',
    insight: 'Explore how 30 roles, 8 corridors, and neutral handoff covenants align without ownership.',
  },
  '/coordination': {
    nextPath: '/opportunities',
    nextLabel: 'Uncover Possibility',
    prompt: 'When friction clears, dormant value becomes visible:',
    insight: 'See how unoptioned IP, regional craft, and idle screens unlock compounding growth.',
  },
  '/opportunities': {
    nextPath: '/impact',
    nextLabel: 'Enter Memory',
    prompt: 'Opportunity only compounds when lessons stay alive:',
    insight: 'Explore the Knowledge Galaxy, audited outcome shifts, and the trust rules that protect truth.',
  },
  '/impact': {
    nextPath: '/',
    nextLabel: 'Return to Reveal',
    prompt: 'Ecosystem memory returns to lived experience—closing the loop:',
    insight: 'Re-enter the living constellation with a sharper view of where you fit and what comes next.',
  },
};

interface EcosystemThreadProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function EcosystemThread({ currentPath, onNavigate }: EcosystemThreadProps) {
  const link = THREAD_MAP[currentPath];
  if (!link) return null;

  return (
    <div className="mt-16 glass-surface rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="space-y-1.5 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
          Continue the Ecosystem Thread
        </div>
        <div className="text-sm text-slate-400">{link.prompt}</div>
        <div className="font-display text-lg font-semibold text-white">{link.insight}</div>
      </div>

      <button
        type="button"
        onClick={() => {
          onNavigate(link.nextPath);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2DD4BF] text-[#05070B] font-semibold text-sm hover:bg-[#5EEAD4] transition-colors cursor-pointer shrink-0"
      >
        {link.nextLabel}
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
