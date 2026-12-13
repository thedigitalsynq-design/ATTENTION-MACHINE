import { NAV_ROUTES } from './Navbar';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#04060A] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold text-white">DigiSynq</div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Not an agency, marketplace, or toolset. A living intelligence and coordination layer
              that helps the entertainment ecosystem see itself, align around truth, and evolve.
            </p>
            <div className="font-mono text-xs text-slate-500 pt-1">
              UNDERSTANDING BEFORE SERVICES · TRUST BEFORE TRANSACTION
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Navigate Understanding
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ROUTES.map((r) => (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => {
                    onNavigate(r.path);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Epistemic Commitments
            </div>
            <p className="text-xs text-slate-400">• Consent-bound, de-identified signals</p>
            <p className="text-xs text-slate-400">• Weak claims visibly marked as weak</p>
            <p className="text-xs text-slate-400">• Zero commercialization of vulnerability</p>
            <p className="text-xs text-slate-400">• Open preservation of outcomes &amp; failures</p>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>DigiSynq · Entertainment Ecosystem Intelligence Experience</span>
          <span className="font-mono">Nothing is waste. Disconnected value is.</span>
        </div>
      </div>
    </footer>
  );
}
