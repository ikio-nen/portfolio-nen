import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
}

// Targets must match the real section ids on HomePage.tsx
// (#hero, #origin, #work, #videos, #hackathons, #art, #contact).
const SECTIONS = [
  { label: "01 / Hero Reels", href: "/#hero" },
  { label: "02 / Origin & Portrait", href: "/#origin" },
  { label: "03 / Reels & Films", href: "/#videos" },
  { label: "04 / Into the Builds", href: "/#work" },
  { label: "05 / Devfolio & 7 Hackathons", href: "/#hackathons" },
  { label: "06 / India × Japan Art Wall", href: "/#art" },
  { label: "07 / Contact Console", href: "/#contact" },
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
      className="fixed inset-0 z-[150] bg-ink/85 flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl bg-surface-deep border border-lime/35 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/15">
          <Search className="w-4 h-4 text-lime" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project or section..."
            className="flex-1 bg-transparent text-base text-paper placeholder:text-mist/45 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-mist/60 hover:text-paper p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {filteredProjects.length > 0 && (
            <div>
              <div className="type-label px-2.5 py-1 text-lime">Projects</div>
              {filteredProjects.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => go(`/projects/${p.slug}`)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="font-display text-xl tracking-wide text-paper">{p.title}</span>
                    <span className="type-caption ml-2 text-mist/60">{p.credit}</span>
                  </div>
                  <span className="type-label text-lime flex shrink-0 items-center gap-1">
                    {p.status} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredSections.length > 0 && (
            <div>
              <div className="type-label px-2.5 py-1 text-mist/55">Sections</div>
              {filteredSections.map((s) => (
                <button
                  key={s.href}
                  onClick={() => go(s.href)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left text-base text-paper rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>{s.label}</span>
                  <span className="text-mist/60">↵</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
