import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import type { BootstrapData } from "@/lib/types";
import { Header } from "@/components/site/Header";
import { CommandPalette } from "@/components/site/CommandPalette";
import { ScrollProgressBar } from "@/components/site/ScrollProgressBar";
import { PreloaderOverlay } from "@/components/site/PreloaderOverlay";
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

  const handleLoaderDone = useCallback(() => setLoaderDone(true), []);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#0E0C0B] text-[#EFE6D2]">
      <ScrollManager />
      {!isAdmin && <ScrollProgressBar />}
      {!isAdmin && <PreloaderOverlay onDone={handleLoaderDone} />}

      <div className="relative z-10 flex flex-col min-h-screen">
        {!isAdmin && <Header onOpenCmd={() => setCmdOpen(true)} />}

        <main className="flex-1">
          {!loaded && !isAdmin ? (
            <div className="container-ikio py-32 font-body text-[16px] text-[#EFE6D2]/80">
              Loading portfolio from Cloudflare D1…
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
          <footer className="band-ink border-t border-[#EFE6D2]/20">
            <div className="container-ikio py-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 font-body text-[14px] text-[#EFE6D2]/85">
                <span>
                  © 2026 <strong className="text-[#EFE6D2]">Saswata Howladar</strong> · aka{" "}
                  <strong className="text-[#E8AD2F]">IKIO</strong> · Bandel, West Bengal
                </span>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="https://github.com/ikio-nen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8AD2F] hover:underline min-h-[44px] inline-flex items-center"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://github.com/ikio-nen/portfolio-nen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8AD2F] hover:underline min-h-[44px] inline-flex items-center"
                  >
                    Source
                  </a>
                  <a
                    href="mailto:saswatahowladar@gmail.com"
                    className="text-[#E8AD2F] hover:underline min-h-[44px] inline-flex items-center"
                  >
                    Email
                  </a>
                  <span className="border border-[#E8AD2F]/60 px-2.5 py-1 text-[#E8AD2F] tabular-nums">
                    ● {totalViews} views
                  </span>
                  <Link
                    to="/admin"
                    className="text-[#EFE6D2]/80 hover:text-[#E8AD2F] min-h-[44px] inline-flex items-center"
                  >
                    /admin CMS
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="text-[#EFE6D2] hover:text-[#E8AD2F] min-h-[44px] inline-flex items-center cursor-pointer"
                  >
                    ↑ Top
                  </button>
                </div>
              </div>
              <p className="font-body text-[14px] text-[#EFE6D2]/65 border-t border-[#EFE6D2]/12 pt-4">
                Art credits: supplied posters &amp; Indian stamp artworks from{" "}
                <code className="text-[#EFE6D2]/85">assets/art/</code> (Seedhe Maut, Nanku &amp; traditional Indian
                mudra/lotus prints — credited as supplied reference art). Devfolio stats sourced verbatim from{" "}
                <code className="text-[#EFE6D2]/85">devfolio-recapped.jpg</code>.
              </p>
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
