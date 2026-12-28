import { useState } from "react";
import type { PipelineNode } from "@/lib/types";
import { cn } from "@/lib/utils";

const LABELS: Record<string, string> = {
  solhustle: "Solhustle · Team Mentalist",
  kavach: "KAVACH · Team Nivox",
  merlin: "MERLIN · Falacy Labs",
  hunchfall: "HUNCHFALL · dead Wallets",
};

export function PipelineExplorer({ pipelines }: { pipelines: Record<string, PipelineNode[]> }) {
  const keys = Object.keys(pipelines);
  const [activeKey, setActiveKey] = useState(keys[0] ?? "solhustle");
  const nodes = pipelines[activeKey] ?? [];
  const [activeStep, setActiveStep] = useState(1);

  const selected = nodes.find((n) => n.stepOrder === activeStep) ?? nodes[0];

  if (!keys.length) return null;

  return (
    <div className="glass-deep p-5 md:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="font-mono-label text-[10.5px] text-mist/60 flex items-center gap-2">
          <span className="text-lime">●</span>
          <span>Interactive System Architecture // Click any step</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {keys.map((k) => (
            <button
              key={k}
              onClick={() => {
                setActiveKey(k);
                setActiveStep(1);
              }}
              className={cn(
                "px-3 py-1.5 border font-mono-label text-[10px] transition-colors cursor-pointer",
                activeKey === k
                  ? "border-lime text-lime bg-lime/12"
                  : "border-white/15 text-mist/60 hover:border-white/40 hover:text-paper"
              )}
            >
              {LABELS[k] ?? k}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal stepped process rail */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {nodes.map((node) => {
          const isActive = selected?.stepOrder === node.stepOrder;
          return (
            <button
              key={node.id}
              onClick={() => setActiveStep(node.stepOrder)}
              className={cn(
                "text-left border rounded-lg p-3.5 transition-all cursor-pointer relative",
                isActive
                  ? node.accent === "crimson"
                    ? "border-crimson bg-crimson/15"
                    : "border-lime bg-lime/12"
                  : "border-white/15 bg-ink/70 hover:border-white/35"
              )}
            >
              <div className="font-mono-label text-[10px] text-mist/60 mb-1 flex items-center justify-between">
                <span>{node.label}</span>
                {node.accent === "gold" && <span className="text-lime">✓</span>}
                {node.accent === "crimson" && <span className="text-crimson">●</span>}
              </div>
              <div className="font-display text-2xl leading-tight tracking-wide text-paper">
                {node.title}
              </div>
              <div className="font-mono-label text-[10px] text-mist/60 mt-1.5">{node.meta}</div>
            </button>
          );
        })}
      </div>

      {/* Active node detail console readout */}
      {selected && (
        <div className="border border-white/15 border-l-2 border-l-lime bg-ink/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="type-body text-paper">
            <span className="font-mono text-crimson mr-2">&gt;</span>
            <span className="font-mono-label text-lime mr-2">[{selected.label}]</span>
            {selected.detail}
          </div>
          <span className="font-mono-label text-[10px] text-mist/60 shrink-0">
            {activeKey.toUpperCase()} · {selected.meta}
          </span>
        </div>
      )}
    </div>
  );
}
