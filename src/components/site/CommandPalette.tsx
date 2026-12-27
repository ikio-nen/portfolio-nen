import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowUpRight, Lock, X } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
}

// Targets must match the real section ids on HomePage.tsx
// (#hero, #work, #videos, #hackathons, #github, #art, #collab, #contact).
const SECTIONS = [
  { label: "01 / Origin of Ikio", href: "/#hero" },
  { label: "02 / Verified Work Index", href: "/#work" },
  { label: "03 / Kaizo Reels & Hardware Lab", href: "/#videos" },
  { label: "04 / Devfolio & Hackathons", href: "/#hackathons" },
  { label: "05 / GitHub Index", href: "/#github" },
  { label: "06 / Wall of Art", href: "/#art" },
  { label: "07 / Collab Scopes & FAQ", href: "/#collab" },
  { label: "08 / Contact Console", href: "/#contact" },
];

export function CommandPalette({ open, onClose, projects }: Props) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.credit.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );
  const filteredSections = SECTIONS.filter((s) => !q || s.label.toLowerCase().includes(q));

  const go = (path: string) => {
    onClose();
    if (path.startsWith("/#")) {
      const id = path.slice(2);
      navigate(path);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      navigate(path);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl bg-[#070709] border border-[#D4AF37]/45 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/15">
          <Search className="w-4 h-4 text-[#D4AF37]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, section, or /admin..."
            className="flex-1 bg-transparent text-sm text-[#F5F5F0] placeholder:text-[#78756E] focus:outline-none font-mono"
          />
          <button
            onClick={onClose}
            className="text-[#A3A098] hover:text-[#F5F5F0] p-1 cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-2.5 py-1 font-mono-label text-[9.5px] text-[#D4AF37]">Projects</div>
              {filteredProjects.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => go(`/projects/${p.slug}`)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="font-display text-xl tracking-wide text-[#F5F5F0]">{p.title}</span>
                    <span className="ml-2 font-mono text-[10px] text-[#A3A098]">{p.credit}</span>
                  </div>
                  <span className="font-mono-label text-[9px] text-[#D4AF37] flex items-center gap-1">
                    {p.status} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredSections.length > 0 && (
            <div>
              <div className="px-2.5 py-1 font-mono-label text-[9.5px] text-[#A3A098]">Sections</div>
              {filteredSections.map((s) => (
                <button
                  key={s.href}
                  onClick={() => go(s.href)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-xs font-mono text-[#F5F5F0] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>{s.label}</span>
                  <span className="text-[#A3A098]">↵</span>
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-white/10 pt-2">
            <button
              onClick={() => go("/admin")}
              className="w-full flex items-center justify-between px-3 py-2 text-left text-xs font-mono text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" /> Open D1 CMS Admin (/admin)
              </span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
