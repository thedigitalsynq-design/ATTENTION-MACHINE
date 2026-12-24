import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { DynamicContextLens } from '../components/DynamicContextLens';
import { LivingConstellation } from '../components/LivingConstellation';
import { MaturityBadge } from '../components/MaturityBadge';
import { RippleSimulator } from '../components/RippleSimulator';
import { SixFlowExplorer } from '../components/SixFlowExplorer';
import { POSITIONING_CONTRAST } from '../data/aboutData';
import { TARGET_INDICATORS } from '../data/opportunityAndImpactData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const EXPLORE_CARDS = [
  {
    index: '01',
    path: '/ecosystem',
    tag: 'Ecosystem',
    title: 'Participants & Resource Flows',
    description: 'An adaptable map of 12 illustrative domains, regional contexts, and how four corners read the same release differently.',
  },
  {
    index: '02',
    path: '/problems',
    tag: 'Frictions',
    title: 'Hypotheses & Readiness Checks',
    description: 'Inspect eight recurring coordination hypotheses, plausible ripple paths, and what evidence would disprove each claim.',
  },
  {
    index: '03',
    path: '/intelligence',
    tag: 'How It Works',
    title: 'Feedback Loops & Evidence Ladder',
    description: 'See how DIGISYNQ proposes separating a single lived account from a corroborated pattern without overclaiming.',
  },
  {
    index: '04',
    path: '/opportunities',
    tag: 'Scenarios',
    title: 'Four Practical Walkthroughs',
    description: 'Explore film distribution, idle resources, revenue clarity, and creative alignment—complete with tradeoffs and limits.',
  },
  {
    index: '05',
    path: '/coordination',
    tag: 'Coordination',
    title: '30-Role Handoff Guide',
    description: 'Search illustrative role handoffs, common friction points, and eight proposed coordination domains.',
  },
  {
    index: '06',
    path: '/impact',
    tag: 'About',
    title: 'Maturity Status & Constraints',
    description: 'Review exactly what is built locally, what remains conceptual, and why stakeholder adoption is hard.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToContextLens = () => {
    document.getElementById('context-lens')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-28 pb-16">
      {/* Architectural Split Hero */}
      <section className="pt-10 md:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-2">
              <MaturityBadge label="Conceptual Proposal" />
              <MaturityBadge label="Interactive Demo" />
            </div>

            <h1 className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.03] text-luminous">
              Better coordination for entertainment starts with seeing the whole system.
            </h1>

            <p className="text-base sm:text-[17px] text-slate-300 leading-[1.68] max-w-[56ch]">
              DIGISYNQ is an early-stage, asset-light concept exploring how producers, crews,
              rights holders, exhibitors, financiers, and audiences can spot shared dependencies
              and evaluate practical options—without owning anyone’s assets or claiming proven
              commercial results.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('/opportunities');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-full bg-[#2DD4BF] text-[#05070B] font-semibold text-sm hover:bg-[#5EEAD4] transition-all cursor-pointer shadow-[0_0_0_1px_rgba(45,212,191,0.35),0_10px_30px_-10px_rgba(45,212,191,0.5)]"
              >
                Explore 4 Industry Scenarios
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={scrollToContextLens}
                className="inline-flex items-center gap-2 px-5 min-h-[46px] rounded-full border border-white/[0.12] bg-white/[0.03] text-slate-100 font-medium text-sm hover:bg-white/[0.07] hover:border-white/[0.22] transition-all cursor-pointer shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
              >
                Start With a Situation
              </button>
            </div>
          </div>

          {/* Framed Live Instrument Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] p-2 border border-white/[0.08] bg-white/[0.02] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_32px_64px_-28px_rgba(0,0,0,0.8)]">
              <LivingConstellation
                highlightedIds={['ip', 'production', 'talent', 'exhibition']}
                accentColor="#2DD4BF"
              />
            </div>
          </div>
        </div>

        {/* Calm Hairline Maturity Notice */}
        <div className="mt-14 pt-6 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-[13px] text-slate-400">
          <p className="max-w-3xl leading-relaxed">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-amber-300/90 mr-2.5">
              Status
            </span>
            Static client-side concept demonstration—not an operating platform, consultancy, or
            verified industry dataset. All scenarios and simulations are illustrative examples
            awaiting real stakeholder data and testing.
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigate('/impact');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className="inline-flex items-center gap-1 text-slate-200 hover:text-[#2DD4BF] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            Read full maturity &amp; limits
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Open Editorial Contrast (No Heavy Nested Boxes) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div className="space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2DD4BF]">
              What DIGISYNQ Is
            </h2>
            <ul className="divide-y divide-white/[0.06]">
              {POSITIONING_CONTRAST.is.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5 text-sm text-slate-200 leading-relaxed">
                  <Check className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              What DIGISYNQ Is Not
            </h2>
            <ul className="divide-y divide-white/[0.06]">
              {POSITIONING_CONTRAST.isNot.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5 text-sm text-slate-400 leading-relaxed">
                  <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Indicators a Future Pilot Would Need to Measure */}
      <section className="space-y-8 pt-4 hairline-t">
        <div className="flex flex-wrap items-end justify-between gap-4 pt-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Evidence Discipline · Zero Fabricated Benchmarks
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-2">
              Indicators a Future Pilot Would Need to Measure
            </h2>
          </div>
          <MaturityBadge label="Requires Real Data / Partners" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07] rounded-[24px] overflow-hidden border border-white/[0.08]">
          {TARGET_INDICATORS.map((m, idx) => (
            <div
              key={m.label}
              className="bg-[#080B12] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:bg-[#0C111B] transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                  <span>{m.domain}</span>
                  <span className="tabular-nums text-slate-400">0{idx + 1}</span>
                </div>
                <h3 className="text-[15px] font-semibold text-white tracking-[-0.01em]">{m.label}</h3>
                <p className="text-xs text-slate-200 leading-relaxed">{m.whatItMeasures}</p>
              </div>
              <p className="text-[11px] text-slate-300 pt-3 border-t border-white/[0.08] leading-relaxed">
                <span className="text-slate-400 font-mono uppercase text-[10px] mr-1.5">Requires</span>
                {m.baselineNeeded}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Context Lens */}
      <div id="context-lens" className="scroll-mt-24 pt-4 hairline-t">
        <div className="pt-10">
          <DynamicContextLens onNavigate={onNavigate} />
        </div>
      </div>

      {/* Six Analytical Lenses */}
      <div className="pt-4 hairline-t">
        <div className="pt-10">
          <SixFlowExplorer />
        </div>
      </div>

      {/* Ripple Walkthrough */}
      <div className="pt-4 hairline-t">
        <div className="pt-10">
          <RippleSimulator />
        </div>
      </div>

      {/* Precision Section Index */}
      <section className="pt-4 hairline-t">
        <div className="max-w-2xl pt-10 mb-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Directory
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-2">
            Six Focused Sections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPLORE_CARDS.map((card) => (
            <button
              key={card.path}
              type="button"
              onClick={() => {
                onNavigate(card.path);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="glass-surface rounded-[22px] p-6 text-left hover:border-white/[0.18] transition-all cursor-pointer group flex flex-col justify-between min-h-[158px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400 tabular-nums">
                    {card.index} · {card.tag}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#2DD4BF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mt-3 tracking-[-0.015em]">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{card.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
