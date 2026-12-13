import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export interface FlowchartNode {
  id: string;
  step: string;
  title: string;
  role: string;
  description: string;
  input: string;
  output: string;
  guardrail?: string;
  accent?: string;
}

interface FlowchartDiagramProps {
  title: string;
  subtitle: string;
  nodes: FlowchartNode[];
  isLoop?: boolean;
}

export function FlowchartDiagram({ title, subtitle, nodes, isLoop = false }: FlowchartDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#2DD4BF]">
            System Flowchart {isLoop ? '· Closed Loop' : '· Execution Flow'}
          </span>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white mt-1">{title}</h3>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">{subtitle}</p>
        </div>
        <div className="font-mono text-xs text-slate-500">Click any node to inspect inputs, outputs &amp; guardrails</div>
      </div>

      {/* Horizontal Flow Track */}
      <div className="flex flex-wrap items-center gap-2 md:gap-3 pb-4">
        {nodes.map((node, idx) => {
          const active = node.id === selected.id;
          const accent = node.accent ?? '#2DD4BF';
          return (
            <div key={node.id} className="flex items-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                style={{
                  borderColor: active ? accent : 'rgba(255,255,255,0.09)',
                  backgroundColor: active ? `${accent}14` : 'rgba(11,15,23,0.8)',
                }}
                className="group text-left rounded-xl border px-3.5 py-2.5 transition-all cursor-pointer hover:border-white/25 min-w-[140px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold" style={{ color: accent }}>
                    {node.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: active ? accent : '#475569' }} />
                </div>
                <div className="text-sm font-medium text-white mt-0.5 leading-snug">{node.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{node.role}</div>
              </button>
              {idx < nodes.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 hidden sm:block" />
              )}
              {isLoop && idx === nodes.length - 1 && (
                <span className="font-mono text-[11px] text-[#2DD4BF] border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 rounded-full px-2.5 py-0.5">
                  ↻ Returns to {nodes[0].step}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Inspector */}
      {selected && (
        <div className="mt-4 rounded-xl border border-white/10 bg-[#080B12] p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span
                className="font-mono text-xs font-semibold px-2 py-0.5 rounded"
                style={{
                  backgroundColor: `${selected.accent ?? '#2DD4BF'}1A`,
                  color: selected.accent ?? '#2DD4BF',
                }}
              >
                {selected.step} · {selected.role}
              </span>
            </div>
            <h4 className="text-base font-semibold text-white mt-2">{selected.title}</h4>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{selected.description}</p>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-4 space-y-3">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Input Signal</div>
              <div className="text-xs text-slate-200 mt-1">{selected.input}</div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500">System Output</div>
              <div className="text-xs text-slate-200 mt-1">{selected.output}</div>
            </div>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-4">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amber-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              Epistemic Guardrail
            </div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              {selected.guardrail ?? 'Verify provenance, preserve context, and separate observation from assumption.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
