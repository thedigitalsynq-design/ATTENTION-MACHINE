import { ArrowRight } from 'lucide-react';

interface ThreadLink {
  nextPath: string;
  nextLabel: string;
  prompt: string;
  insight: string;
}

const THREAD_MAP: Record<string, ThreadLink> = {
  '/ecosystem': {
    nextPath: '/problems',
    nextLabel: 'Next: Frictions',
    prompt: 'Once you see how participants link together:',
    insight: 'Explore eight recurring friction hypotheses and inspect what could prove each wrong.',
  },
  '/problems': {
    nextPath: '/intelligence',
    nextLabel: 'Next: How It Works',
    prompt: 'Spotting symptoms is only the starting point:',
    insight: 'See the feedback spirals and evidence ladder designed to prevent overclaiming.',
  },
  '/intelligence': {
    nextPath: '/opportunities',
    nextLabel: 'Next: Scenarios',
    prompt: 'Apply that reasoning to concrete situations:',
    insight: 'Walk through four illustrative cinema and entertainment scenarios with real tradeoffs.',
  },
  '/opportunities': {
    nextPath: '/coordination',
    nextLabel: 'Next: Coordination',
    prompt: 'Turn scenarios into practical handoffs:',
    insight: 'Browse 30 illustrative roles, common friction points, and eight coordination domains.',
  },
  '/coordination': {
    nextPath: '/impact',
    nextLabel: 'Next: About & Maturity',
    prompt: 'Before trusting any concept, check its limits:',
    insight: 'Review what is actually built here, what remains hypothetical, and key adoption constraints.',
  },
  '/impact': {
    nextPath: '/',
    nextLabel: 'Return Home',
    prompt: 'Ready to review the concise overview?',
    insight: 'Go back to the opening summary and interactive context walkthrough.',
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
          Continue Reading
        </div>
        <div className="text-sm text-slate-300">{link.prompt}</div>
        <div className="font-display text-lg font-semibold text-white">{link.insight}</div>
      </div>

      <button
        type="button"
        onClick={() => {
          onNavigate(link.nextPath);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full bg-[#2DD4BF] text-[#05070B] font-semibold text-sm hover:bg-[#5EEAD4] transition-all cursor-pointer shrink-0 shadow-[0_10px_28px_-10px_rgba(45,212,191,0.45)]"
      >
        {link.nextLabel}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
