import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ZentryButton } from "@/components/zentry/ZentryButton";

const NAV_ITEMS = [
  { label: "Origin", href: "/#origin" },
  { label: "Reels", href: "/#videos" },
  { label: "Builds", href: "/#work" },
  { label: "Devfolio", href: "/#hackathons" },
  { label: "Art", href: "/#art" },
  { label: "Contact", href: "/#contact" },
];

interface ZentryNavbarProps {
  onOpenCmd: () => void;
}

export function ZentryNavbar({ onOpenCmd }: ZentryNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIsNavVisible(true);
        lastScrollY.current = y;
        return;
      }
      if (y <= 16) {
        setIsNavVisible(true);
      } else if (y > lastScrollY.current + 6) {
        setIsNavVisible(false);
      } else if (y < lastScrollY.current - 6) {
        setIsNavVisible(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navContainerRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -110,
      opacity: isNavVisible ? 1 : 0,
      duration: reduce ? 0 : 0.25,
      ease: "power2.out",
    });
  }, [isNavVisible]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <div
        ref={navContainerRef}
        className="floating-nav fixed inset-x-3 sm:inset-x-6 top-4 z-50 h-16"
      >
        <header className="w-full h-full">
          <nav
            className="flex size-full items-center justify-between px-4 sm:px-6"
            aria-label="Primary"
          >
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2.5 text-mist hover:opacity-90 min-h-[44px]"
                aria-label="IKIO home"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-lime font-zdisplay text-lg text-ink">
                  I
                </span>
                <span className="font-zdisplay text-2xl tracking-wider text-ice">
                  IKIO
                </span>
              </Link>

              <ZentryButton
                id="nav-work-btn"
                title="Builds"
                href="/#work"
                className="hidden sm:inline-flex lg:hidden bg-ice text-ink py-2 px-5 min-h-[38px]"
              />
            </div>

            <div className="flex items-center">
              <div className="hidden lg:flex items-center">
                {NAV_ITEMS.map((item) => (
                  <a key={item.label} href={item.href} className="nav-hover-btn">
                    {item.label}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenCmd}
                className="type-label ms-4 sm:ms-6 inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-ink/50 px-3 text-mist hover:border-lime hover:text-lime cursor-pointer"
                aria-label="Open command palette"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">⌘K</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="ms-2 inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-ice hover:border-lime cursor-pointer"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </header>
      </div>

      {/* Mobile full-screen navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] bg-ink/98 backdrop-blur-lg flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <span className="font-zdisplay text-3xl text-lime">IKIO</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              autoFocus
              className="h-11 w-11 rounded-full border border-white/25 text-ice flex items-center justify-center cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-zdisplay text-5xl text-ice hover:text-lime min-h-[52px] inline-flex items-center"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="type-label flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-mist/75">
            <a
              href="https://github.com/ikio-nen"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-lime"
            >
              GitHub
            </a>
            <a
              href="mailto:saswatahowladar@gmail.com"
              className="min-h-[44px] inline-flex items-center text-lime"
            >
              Email
            </a>
          </div>
        </div>
      )}
    </>
  );
}
