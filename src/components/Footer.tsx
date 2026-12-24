import { ArrowUpRight } from 'lucide-react';
import { NAV_ROUTES } from '../data/routes';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#040609]/90 mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-lg font-bold tracking-[0.04em] text-white">
              DIGISYNQ
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              An early-stage, asset-light coordination and intelligence concept for the
              entertainment industry. It owns no studios, talent, data feeds, or distribution
              channels—and claims no commercial traction or validated outcomes.
            </p>
            <a
              href="https://github.com/thedigitalsynq-design/ATTENTION-MACHINE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#2DD4BF] transition-colors pt-1"
            >
              Source repository on GitHub
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400 mb-3.5">
              Sections
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {NAV_ROUTES.map((r) => (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => {
                    onNavigate(r.path);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className="text-left text-xs text-slate-300 hover:text-white transition-colors cursor-pointer py-1.5 min-h-[36px]"
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400 mb-3.5">
              Prototype Status
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">Static frontend prototype (no backend)</p>
            <p className="text-xs text-slate-400 leading-relaxed">Scenarios &amp; simulations are illustrative</p>
            <p className="text-xs text-slate-400 leading-relaxed">Industry hypotheses await real data</p>
            <p className="text-xs text-slate-400 leading-relaxed">No forms collect personal information</p>
          </div>
        </div>

        <div className="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <span>DIGISYNQ · Conceptual Prototype</span>
          <span className="font-mono tracking-wide">Understanding before intervention. Honesty about maturity.</span>
        </div>
      </div>
    </footer>
  );
}
