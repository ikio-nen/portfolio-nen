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
        <div className="font-mono-label text-[10.5px] text-[#A3A098] flex items-center gap-2">
          <span className="text-[#C41E3A]">●</span>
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
                "px-3 py-1.5 border font-mono-label text-[9.5px] transition-colors cursor-pointer",
                activeKey === k
                  ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/12"
                  : "border-white/15 text-[#A3A098] hover:border-white/40 hover:text-[#F5F5F0]"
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
                "text-left border p-3.5 transition-all cursor-pointer relative",
                isActive
                  ? node.accent === "crimson"
                    ? "border-[#C41E3A] bg-[#C41E3A]/16"
                    : "border-[#D4AF37] bg-[#D4AF37]/12"
                  : "border-white/15 bg-black/70 hover:border-white/35"
              )}
            >
              <div className="flex items-center justify-between font-mono-label text-[9px] text-[#A3A098] mb-1">
                <span>{node.label}</span>
                {node.accent === "gold" && <span className="text-[#D4AF37]">✓</span>}
                {node.accent === "crimson" && <span className="text-[#C41E3A]">●</span>}
              </div>
              <div className="font-display text-2xl leading-tight tracking-wide text-[#F5F5F0]">
                {node.title}
              </div>
              <div className="font-mono text-[9.5px] text-[#A3A098] mt-1">{node.meta}</div>
            </button>
          );
        })}
      </div>

      {/* Active node detail console readout */}
      {selected && (
        <div className="border border-white/15 border-l-2 border-l-[#D4AF37] bg-black/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="font-mono text-xs text-[#F5F5F0]">
            <span className="text-[#C41E3A] mr-2">&gt;</span>
            <span className="text-[#D4AF37] mr-2">[{selected.label}]</span>
            {selected.detail}
          </div>
          <span className="font-mono-label text-[9.5px] text-[#A3A098] shrink-0">
            {activeKey.toUpperCase()} · {selected.meta}
          </span>
        </div>
      )}
    </div>
  );
}
