import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import type { BootstrapData } from "@/lib/types";
import { AnimatedBackdrop } from "@/components/site/AnimatedBackdrop";
import { KatanaLoader } from "@/components/site/KatanaLoader";
import { Header } from "@/components/site/Header";
import { CommandPalette } from "@/components/site/CommandPalette";
import { HomePage } from "@/pages/HomePage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { AdminPage } from "@/pages/AdminPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

const EMPTY_BOOTSTRAP: BootstrapData = {
  projects: [],
  pipelines: {},
  media: { kaizo: [], hardware: [], wall: [], sound: [] },
  copy: {},
  totalViews: 0,
  cms: { db: "connecting", r2: false },
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const [data, setData] = useState<BootstrapData>(EMPTY_BOOTSTRAP);
  const [loaded, setLoaded] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [totalViews, setTotalViews] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("ikio_theme") === "light" ? "light" : "dark";
  });
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("theme-light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("theme-light");
      root.classList.add("dark");
    }
    localStorage.setItem("ikio_theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    []
  );

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch("/api/bootstrap");
      if (!res.ok) return;
      const body = (await res.json()) as BootstrapData;
      setData(body);
      setTotalViews(body.totalViews);
      setLoaded(true);
    } catch {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshBootstrap();
  }, [refreshBootstrap]);

  // Anonymous page-view ping
  useEffect(() => {
    if (isAdmin) return;
    fetch("/api/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: location.pathname || "/" }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((b: { totalViews?: number } | null) => {
        if (b && typeof b.totalViews === "number") setTotalViews(b.totalViews);
      })
      .catch(() => {});
  }, [location.pathname, isAdmin]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLoaderDone = useCallback(() => setLoaderDone(true), []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <ScrollManager />
      {!isAdmin && <KatanaLoader onDone={handleLoaderDone} />}
      <AnimatedBackdrop />

      <div className="relative z-10 flex flex-col min-h-screen">
        {!isAdmin && <Header onOpenCmd={() => setCmdOpen(true)} theme={theme} onToggleTheme={toggleTheme} />}

        <main className="flex-1">
          {!loaded && !isAdmin ? (
            <div className="max-w-[1440px] mx-auto px-4 lg:px-7 py-24 font-mono text-xs text-[#A3A098]">
              Loading portfolio from D1...
            </div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={<HomePage data={data} loaderDone={loaderDone} totalViews={totalViews} />}
              />
              <Route path="/projects/:slug" element={<ProjectDetailPage data={data} />} />
              <Route path="/admin/*" element={<AdminPage onDataChanged={refreshBootstrap} />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          )}
        </main>

        {!isAdmin && (
          <footer className="border-t border-white/15 bg-black/90 backdrop-blur-md">
            <div className="max-w-[1440px] mx-auto px-4 lg:px-7 py-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] text-[#A3A098]">
              <span>
                © 2026 <b className="text-[#F5F5F0]">SASWATA HOWLADAR</b> · aka{" "}
                <b className="text-[#D4AF37]">IKIO</b>
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/ikio-nen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37]"
                >
                  GitHub
                </a>
                <a
                  href="https://github.com/ikio-nen/portfolio-nen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37]"
                >
                  Source
                </a>
                <a href="mailto:saswatahowladar@gmail.com" className="hover:text-[#D4AF37]">
                  Email
                </a>
                <span className="border border-[#D4AF37]/40 px-2.5 py-0.5 text-[#D4AF37] tabular-nums">
                  ● {totalViews} views
                </span>
                <span className="text-white/25">|</span>
                <Link to="/admin" className="hover:text-[#D4AF37]">
                  /admin CMS
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="hover:text-[#F5F5F0] cursor-pointer"
                >
                  ↑ Top
                </button>
              </div>
            </div>
          </footer>
        )}
      </div>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} projects={data.projects} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
