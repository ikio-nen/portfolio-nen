import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import type { BootstrapData } from "@/lib/types";
import { ZentryNavbar } from "@/components/zentry/ZentryNavbar";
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
        const el = document.getElementById(id);
        if (!el) return;
        const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 2;
        el.scrollIntoView({ behavior: far ? "auto" : "smooth", block: "start" });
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
  const [cmdOpen, setCmdOpen] = useState(false);
  const [totalViews, setTotalViews] = useState(0);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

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

  const isHome = location.pathname === "/";

  return (
    <div className={`min-h-screen flex flex-col relative ${isHome ? "bg-[#DFDFF0]" : "bg-[#010101] text-[#F0F2FA]"}`}>
      <ScrollManager />
      {!isAdmin && <ZentryNavbar onOpenCmd={() => setCmdOpen(true)} />}

      <main className={`flex-1 ${!isHome && !isAdmin ? "pt-24" : ""}`}>
        {!loaded && !isAdmin ? (
          <div className="min-h-screen flex items-center justify-center bg-[#010101] text-[#EDFF66] font-zdisplay text-4xl tracking-wider">
            IKIO…
          </div>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<HomePage data={data} loaderDone={true} totalViews={totalViews} />}
            />
            <Route path="/projects/:slug" element={<ProjectDetailPage data={data} />} />
            <Route path="/admin/*" element={<AdminPage onDataChanged={refreshBootstrap} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>

      {!isAdmin && (
        <footer className="w-full bg-[#5724FF] text-[#010101]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] font-medium">
              <span>
                © 2026 <strong>Saswata Howladar</strong> · aka <strong>IKIO</strong> · Bandel, WB
              </span>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://github.com/ikio-nen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center hover:underline"
                >
                  GitHub
                </a>
                <a
                  href="https://github.com/ikio-nen/portfolio-nen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center hover:underline"
                >
                  Source
                </a>
                <a
                  href="mailto:saswatahowladar@gmail.com"
                  className="min-h-[40px] inline-flex items-center hover:underline"
                >
                  Email
                </a>
                <span className="rounded-full bg-[#010101] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66] tabular-nums">
                  ● {totalViews} views
                </span>
                <Link
                  to="/admin"
                  className="min-h-[40px] inline-flex items-center font-semibold hover:underline"
                >
                  /admin CMS
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
                  className="min-h-[40px] inline-flex items-center font-semibold hover:underline cursor-pointer"
                >
                  ↑ Top
                </button>
              </div>
            </div>
            <p className="text-[12px] text-[#010101]/75 border-t border-[#010101]/15 pt-3">
              Art credits: supplied posters &amp; Indian stamp prints from{" "}
              <code>assets/art/</code> (Seedhe Maut, Nanku &amp; traditional prints). Devfolio stats
              from <code>devfolio-recapped.jpg</code>.
            </p>
          </div>
        </footer>
      )}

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
