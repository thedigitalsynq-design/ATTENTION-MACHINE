import { DynamicContextLens } from '../components/DynamicContextLens';
import { RippleSimulator } from '../components/RippleSimulator';
import { SixFlowExplorer } from '../components/SixFlowExplorer';
import { IMPACT_BENCHMARKS } from '../data/opportunityAndImpactData';
import { ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const DISCOVERY_SPACES = [
  {
    path: '/ecosystem',
    tag: 'Connections',
    title: 'Invisible Dependencies & Four Perspectives',
    description: 'Trace how stories, craft, rights, capital, and attention move—and see why four corners interpret the same event differently.',
    accent: '#38BDF8',
  },
  {
    path: '/intelligence',
    tag: 'Patterns',
    title: 'Feedback Spirals & Signal-to-Truth',
    description: 'Inspect the 5 self-reinforcing traps that keep repeating, and see how every claim is graded without overstating certainty.',
    accent: '#8B5CF6',
  },
  {
    path: '/problems',
    tag: 'Friction',
    title: 'Radial Blast Radius & Root Investigations',
    description: 'Watch how dozens of surface complaints trace back to four structural conditions—and what evidence would prove each hypothesis wrong.',
    accent: '#F43F5E',
  },
  {
    path: '/coordination',
    tag: 'Sync',
    title: 'Coordination Without Ownership',
    description: 'See how unmet needs meet dormant capabilities, how handoffs stay intact from script to release, and how neutral covenants keep nodes in sync.',
    accent: '#2DD4BF',
  },
  {
    path: '/opportunities',
    tag: 'Possibility',
    title: 'Overlooked Value & Cross-Sector Transfer',
    description: 'Uncover dormant regional IP, unrecognized craft capacity, empty screen inventory, and workflows ready to travel across sectors.',
    accent: '#F59E0B',
  },
  {
    path: '/impact',
    tag: 'Memory',
    title: 'Ecosystem Memory & Trust Commitments',
    description: 'Explore the Knowledge Galaxy, audited outcome shifts, and the commitments that protect every contributor.',
    accent: '#10B981',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-24 pb-16">
      {/* Opening Narrative — Instant Clarity */}
      <section className="pt-14 md:pt-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[11px] tracking-wider text-[#2DD4BF] mb-6">
            <span>AN ECOSYSTEM REVEALING ITSELF</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
            Entertainment is one connected organism.{' '}
            <span className="text-slate-400">Its intelligence isn’t.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mt-6 leading-relaxed max-w-3xl">
            What does the entertainment ecosystem need before it needs services?{' '}
            <span className="text-white font-medium">Shared legibility.</span> DigiSynq reveals
            hidden relationships, invisible dependencies, and overlooked opportunities—so participants
            understand where they fit, coordinate around truth, and evolve together without anyone
            owning the nodes.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <a
              href="#context-lens"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2DD4BF] text-[#05070B] font-semibold text-sm hover:bg-[#5EEAD4] transition-colors"
            >
              Discover Your Place in the Ecosystem
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/ecosystem')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-white font-medium text-sm hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              Explore Connections
            </button>
          </div>
        </div>

        {/* Quiet Evidence Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-16">
          {IMPACT_BENCHMARKS.map((m) => (
            <div key={m.label} className="glass-surface rounded-2xl p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {m.domain}
              </div>
              <div className="font-display text-2xl font-bold text-white mt-1">{m.value}</div>
              <div className="text-xs font-medium text-[#2DD4BF] mt-0.5">{m.label}</div>
              <div className="text-[11px] text-slate-400 mt-1 leading-snug">{m.baseline}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Context Lens — No Predefined Boxes */}
      <div id="context-lens" className="scroll-mt-24">
        <DynamicContextLens />
      </div>

      {/* Six-Flow Ecosystem Explorer */}
      <SixFlowExplorer />

      {/* Interactive Ripple Simulator */}
      <RippleSimulator />

      {/* Progressive Exploration Pathways */}
      <section>
        <div className="max-w-2xl mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Navigate Understanding
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Six Lenses Into the Living System
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DISCOVERY_SPACES.map((space) => (
            <button
              key={space.path}
              type="button"
              onClick={() => {
                onNavigate(space.path);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="glass-surface rounded-2xl p-6 text-left hover:border-white/25 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-wider"
                    style={{ color: space.accent }}
                  >
                    {space.tag}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mt-2.5">
                  {space.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{space.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
