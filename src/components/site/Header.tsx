import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Terminal, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { num: "01/", label: "Origin", href: "/#origin" },
  { num: "02/", label: "Work", href: "/#work" },
  { num: "03/", label: "Pipeline", href: "/#pipeline" },
  { num: "05/", label: "Kaizo", href: "/#kaizo" },
  { num: "06/", label: "Wall", href: "/#wall" },
  { num: "07/", label: "Sound", href: "/#sound" },
];

export function Header({
  onOpenCmd,
  theme,
  onToggleTheme,
}: {
  onOpenCmd: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-black/90 backdrop-blur-md border-[#D4AF37]/30 py-2.5 px-4 lg:px-7"
          : "bg-black/75 backdrop-blur-sm border-white/15 py-3.5 px-4 lg:px-7"
      )}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/" className="font-display text-[32px] leading-none tracking-wider text-[#F5F5F0]">
            IKIO<span className="text-[#C41E3A] cursor-blink">_</span>
          </Link>
          <div className="hidden md:flex items-center gap-2 border-l border-white/15 pl-4 font-mono text-[10.5px] text-[#A3A098] truncate">
            <span>sys://</span>
            <span className="text-[#F5F5F0]">bandel.hetc</span>
            <span>{location.pathname === "/" ? "/portfolio" : location.pathname}</span>
            <span className="font-deva text-[#C41E3A] ml-1">इकिओ</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-label text-[10.5px] text-[#A3A098] hover:text-[#F5F5F0] transition-colors"
            >
              <span className="text-[#C41E3A] mr-0.5">{item.num}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 border border-white/20 bg-black/70 px-2.5 py-1.5 font-mono-label text-[10px] text-[#F5F5F0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            aria-label={theme === "dark" ? "Switch to light zine mode" : "Switch to dark obsidian mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Moon className="w-3.5 h-3.5 text-[#8E6706]" />}
            <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button
            onClick={onOpenCmd}
            className="hidden sm:inline-flex items-center gap-1.5 border border-white/20 bg-black/70 px-2.5 py-1.5 font-mono text-[10px] text-[#A3A098] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            aria-label="Open command palette"
          >
            <Terminal className="w-3 h-3" />
            <span>⌘K</span>
          </button>
          <a
            href="/#contact"
            className="border border-[#D4AF37] bg-[#D4AF37]/10 px-3.5 py-1.5 font-mono-label text-[10px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
          >
            Contact →
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden border border-white/20 p-1.5 text-[#F5F5F0] cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          className="lg:hidden mt-3 border-t border-white/15 pt-3 pb-2 grid grid-cols-2 gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border border-white/15 bg-black/80 px-3 py-2.5 font-mono-label text-[11px] text-[#F5F5F0] hover:border-[#D4AF37]"
            >
              <span className="text-[#C41E3A] mr-1">{item.num}</span>
              {item.label}
            </a>
          ))}
          <Link
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className="col-span-2 border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3 py-2.5 font-mono-label text-[11px] text-[#D4AF37] text-center"
          >
            Open /admin CMS →
          </Link>
        </nav>
      )}
    </header>
  );
}
