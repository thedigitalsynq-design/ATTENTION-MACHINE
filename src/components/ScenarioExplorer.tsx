import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { INDUSTRY_SCENARIOS } from '../data/scenariosData';
import { CopyButton } from './CopyButton';
import { MaturityBadge } from './MaturityBadge';
import { StakeholderPerspectivesPanel } from './StakeholderPerspectivesPanel';
import { SCENARIO_PERSPECTIVES } from '../data/stakeholderPerspectives';
import { STAKEHOLDER_REGISTRY } from '../data/stakeholderRegistry';

const STATUS_STYLE = {
  Contained: {
    classes: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
    icon: CheckCircle2,
  },
  Strained: {
    classes: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
    icon: AlertTriangle,
  },
  'High Risk': {
    classes: 'border-rose-500/35 bg-rose-500/10 text-rose-300',
    icon: ShieldAlert,
  },
};

function getInitialScenarioId(): string {
  const hash = window.location.hash;
  const qIndex = hash.indexOf('?');
  if (qIndex !== -1) {
    const param = new URLSearchParams(hash.slice(qIndex + 1)).get('s');
    if (param && INDUSTRY_SCENARIOS.some((s) => s.id === param)) return param;
  }
  return INDUSTRY_SCENARIOS[0].id;
}

export function ScenarioExplorer() {
  const [scenarioId, setScenarioId] = useState<string>(getInitialScenarioId);
  const scenario = INDUSTRY_SCENARIOS.find((s) => s.id === scenarioId) ?? INDUSTRY_SCENARIOS[0];
  const [assumptionId, setAssumptionId] = useState<string>(scenario.assumptions[0].id);

  const activeAssumption =
    scenario.assumptions.find((a) => a.id === assumptionId) ?? scenario.assumptions[0];
  const statusMeta = STATUS_STYLE[activeAssumption.bottleneckStatus];
  const StatusIcon = statusMeta.icon;

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    const next = INDUSTRY_SCENARIOS.find((s) => s.id === id);
    if (next) setAssumptionId(next.assumptions[0].id);
    window.history.replaceState(null, '', `#/opportunities?s=${id}`);
  };

  return (
    <section className="glass-surface rounded-3xl p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            Practical Industry Walkthroughs
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Four Realistic Scenarios—Constraints, Tradeoffs &amp; Uncertainties
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            These hypothetical examples demonstrate how coordination thinking works in practice—including
            what remains uncertain and why no single workflow magically fixes complex industry economics.
          </p>
        </div>
        <MaturityBadge label="Illustrative Scenario" />
      </div>

      {/* Scenario Selector Tabs */}
      <div
        role="tablist"
        aria-label="Illustrative industry scenarios"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
      >
        {INDUSTRY_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectScenario(s.id)}
              style={{
                borderColor: active ? s.accent : 'rgba(255,255,255,0.1)',
                backgroundColor: active ? `${s.accent}18` : '#080B12',
              }}
              className="text-left rounded-2xl border p-4 min-h-[60px] transition-all cursor-pointer hover:border-white/25"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: s.accent }}>
                {s.code}
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">{s.title}</div>
            </button>
          );
        })}
      </div>

      {/* Interactive Assumption Sensitivity Strip */}
      <div className="rounded-2xl border border-white/12 bg-[#070A10] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-medium text-slate-200">{scenario.assumptionPrompt}</div>
          <MaturityBadge label="Interactive Demo" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5" role="group" aria-label="Change scenario assumption">
          {scenario.assumptions.map((opt) => {
            const active = opt.id === activeAssumption.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setAssumptionId(opt.id)}
                className={`text-left rounded-xl border p-3.5 min-h-[48px] text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-white/35 bg-white/12 text-white'
                    : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className={`rounded-xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 ${statusMeta.classes}`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider">
              <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              Simulated Status: {activeAssumption.bottleneckStatus}
            </div>
            <div className="text-sm font-semibold text-white">{activeAssumption.shiftSummary}</div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeAssumption.practicalEffect}</p>
          </div>
          <div className="md:max-w-xs border-t md:border-t-0 md:border-l border-white/15 pt-3 md:pt-0 md:pl-4 text-[11px] text-slate-200 leading-relaxed">
            <strong className="font-mono uppercase text-[10px] block mb-0.5">Assumption Limit</strong>
            {activeAssumption.caveat}
          </div>
        </div>
      </div>

      {/* Full 10-Dimension Breakdown */}
      <div
        key={scenario.id}
        className="rounded-[22px] instrument-well p-6 sm:p-7 space-y-7 animate-panel-reveal"
      >
        <div className="border-b border-white/10 pb-4 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="font-mono text-xs" style={{ color: scenario.accent }}>
              {scenario.code} · Hypothetical Context
            </div>
            <h3 className="font-display text-xl font-bold text-white mt-1">{scenario.title}</h3>
            <p className="text-sm text-slate-200 mt-2 leading-relaxed">{scenario.context}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton
              label="Copy Brief"
              getText={() =>
                `DIGISYNQ Illustrative Scenario Brief (Hypothetical)\n${scenario.code}: ${scenario.title}\n\nContext: ${scenario.context}\nAssumption: ${activeAssumption.label}\nSimulated Status: ${activeAssumption.bottleneckStatus} — ${activeAssumption.shiftSummary}\n\nAnalytical Approach: ${scenario.analyticalApproach}\nTradeoffs: ${scenario.tradeoffs.join(' | ')}\nLimits: ${scenario.limitations.join(' | ')}\nIndicators to Measure: ${scenario.outcomeIndicators.join(' | ')}`
              }
            />
            <CopyButton
              label="Copy Link"
              copiedLabel="Link copied"
              getText={() => `${window.location.origin}${window.location.pathname}#/opportunities?s=${scenario.id}`}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 -mt-3">
          {scenario.participants.map((p) => (
            <span
              key={p}
              className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-200"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-[16px] overflow-hidden border border-white/[0.07] text-xs leading-relaxed">
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 mb-2.5">Existing Constraints</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.constraints.map((c) => <li key={c}>• {c}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300/90 mb-2.5">Relevant Dependencies</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.dependencies.map((d) => <li key={d}>• {d}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-2.5">Available Resources</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.availableResources.map((r) => <li key={r}>• {r}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300/90 mb-2.5">Coordination Gaps</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.coordinationGaps.map((g) => <li key={g}>• {g}</li>)}
            </ul>
          </div>
        </div>

        <div className="border-l-2 border-[#2DD4BF] pl-5 py-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2DD4BF] mb-1.5">
            Proposed Analytical Approach
          </div>
          <p className="text-sm text-slate-100 leading-relaxed max-w-4xl">{scenario.analyticalApproach}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-[16px] overflow-hidden border border-white/[0.07] text-xs leading-relaxed">
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300/90 mb-2.5">Response Options</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.responseOptions.map((r) => <li key={r}>• {r}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300/90 mb-2.5">Expected Tradeoffs</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.tradeoffs.map((t) => <li key={t}>• {t}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-rose-300/90 mb-2.5">Limitations &amp; Uncertainties</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.limitations.map((l) => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div className="bg-[#080B12] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300/90 mb-2.5">Outcome Indicators</div>
            <ul className="space-y-2 text-slate-200">
              {scenario.outcomeIndicators.map((o) => <li key={o}>• {o}</li>)}
            </ul>
          </div>
        </div>

        <StakeholderPerspectivesPanel
          key={`persp-${scenario.id}`}
          title={`Stakeholder Perspectives for ${scenario.code}`}
          perspectives={SCENARIO_PERSPECTIVES[scenario.id] ?? []}
          linkedRegistryCount={
            STAKEHOLDER_REGISTRY.filter((r) => r.scenarioIds.includes(scenario.id)).length
          }
        />
      </div>
    </section>
  );
}
