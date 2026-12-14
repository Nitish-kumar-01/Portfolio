import { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';

export default function ArchitectureDiagram({ nodes }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(nodes) || nodes.length === 0) return null;

  const activeNode = nodes[activeIndex] || nodes[0];

  return (
    <section className="mt-8 rounded-2xl border border-line bg-surface p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-accent" />
          <h2 className="font-heading text-lg font-bold text-ink">
            Interactive System Architecture
          </h2>
        </div>
        <span className="font-mono text-xs text-subtle">Click any node to inspect layer</span>
      </div>

      {/* Connected Node Flow */}
      <div className="grid gap-3 md:grid-cols-4">
        {nodes.map((step, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <div key={step.node} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full flex-col justify-between rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-md'
                    : 'border-line bg-elevated/70 hover:border-strong'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isSelected ? 'text-cyan-400' : 'text-subtle'
                    }`}
                  >
                    LAYER 0{idx + 1}
                  </span>
                  {idx < nodes.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-subtle md:block" />
                  )}
                </div>

                <h3 className="mt-2 font-heading text-sm font-bold text-ink">{step.node}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{step.detail}</p>
              </button>
            </div>
          );
        })}
      </div>

      {/* Active Layer Inspector */}
      <div className="mt-4 rounded-xl border border-cyan-500/25 bg-canvas p-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-semibold text-accent">
            Selected: Layer 0{activeIndex + 1}
          </span>
          <span className="font-semibold text-ink">{activeNode.node}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{activeNode.detail}</p>
      </div>
    </section>
  );
}
