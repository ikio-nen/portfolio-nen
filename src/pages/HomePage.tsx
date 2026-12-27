import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ExternalLink, Github, Mail, X } from "lucide-react";
import type { BootstrapData, MediaItem } from "@/lib/types";
import { Badge, Button } from "@/components/ui/primitives";
import { TypewriterAlias } from "@/components/site/TypewriterAlias";
import { PipelineExplorer } from "@/components/site/PipelineExplorer";
import { MediaTile } from "@/components/site/MediaTile";
import { ElasticDivider } from "@/components/site/ElasticDivider";
import { ContactConsole } from "@/components/site/ContactConsole";
import { ScrambleText } from "@/components/annnimate/ScrambleText";
import { MagneticTagCloud } from "@/components/annnimate/MagneticTagCloud";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const ORIGIN_TEAMS = [
  { tag: "Studio · est. 2024", name: "Kaizo", desc: "Video editing studio — showreels, event aftermovies, kinetic cuts." },
  { tag: "Team · systems", name: "Falacy Labs", desc: "MERLIN & lumos. — distributed edge fabric and synced lyrics." },
  { tag: "Team · SIH 2026", name: "Team Nivox", desc: "KAVACH (SIH26188) & Arambh Health — healthcare & verification." },
  { tag: "Team · Web3", name: "Team Mentalist", desc: "Solhustle — Solana freelance escrow for HackNex Season 2." },
];

type ArchiveTab = "ALL" | "STAMPS" | "MOTIFS" | "SOUND";

function classifyWall(item: MediaItem): "STAMPS" | "MOTIFS" {
  const t = `${item.title} ${item.subtitle}`.toLowerCase();
  if (t.includes("stamp") || t.includes("15p") || t.includes("50p") || t.includes("kolkata")) {
    return "STAMPS";
  }
  return "MOTIFS";
}

export function HomePage({
  data,
  loaderDone,
  totalViews,
}: {
  data: BootstrapData;
  loaderDone: boolean;
  totalViews: number;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("ALL");
  const [archiveTab, setArchiveTab] = useState<ArchiveTab>("ALL");
  const [hoverSlug, setHoverSlug] = useState<string>(data.projects[0]?.slug ?? "merlin");
  const [lightbox, setLightbox] = useState<MediaItem | null>(null);

  const liveProjects = useMemo(() => data.projects.filter((p) => p.isLive), [data.projects]);
  const otherProjects = useMemo(() => data.projects.filter((p) => !p.isLive), [data.projects]);

  const categories = useMemo(() => {
    const set = new Set<string>(["ALL"]);
    for (const p of data.projects) set.add(p.category.toUpperCase());
    return Array.from(set);
  }, [data.projects]);

  const filteredLive = useMemo(
    () =>
      filter === "ALL"
        ? liveProjects
        : liveProjects.filter((p) => p.category.toUpperCase() === filter),
    [liveProjects, filter]
  );

  const filteredOther = useMemo(
    () =>
      filter === "ALL"
        ? otherProjects
        : otherProjects.filter((p) => p.category.toUpperCase() === filter),
    [otherProjects, filter]
  );

  const activeHover =
    liveProjects.find((p) => p.slug === hoverSlug) ?? liveProjects[0] ?? data.projects[0];

  const archiveItems = useMemo(() => {
    const wall = data.media.wall;
    const sound = data.media.sound;
    if (archiveTab === "STAMPS") return wall.filter((w) => classifyWall(w) === "STAMPS");
    if (archiveTab === "MOTIFS") return wall.filter((w) => classifyWall(w) === "MOTIFS");
    if (archiveTab === "SOUND") return sound;
    return [...wall, ...sound];
  }, [data.media.wall, data.media.sound, archiveTab]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((sec) => {
          gsap.fromTo(
            sec,
            { y: 20, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });
    },
    { scope: scopeRef }
  );

  const copy = data.copy;
  const email = copy.email ?? "saswatahowladar@gmail.com";
  const github = copy.github ?? "https://github.com/ikio-nen";

  return (
    <div ref={scopeRef} className="max-w-[1440px] mx-auto px-4 lg:px-7 pb-16">
      {/* ============================================================= 01 / HERO */}
      <section className="mt-4 grid grid-cols-1 lg:grid-cols-[1fr_268px] border border-white/15">
        <div className="grid grid-cols-1 xl:grid-cols-[1.12fr_0.88fr] lg:border-r lg:border-white/15">
          {/* Left hero copy */}
          <div className="glass-panel border-0 xl:border-r xl:border-white/15 p-6 md:p-9 flex flex-col justify-between gap-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono-label text-[10.5px] text-[#A3A098] mb-5">
                <span className="inline-block w-2 h-2 bg-[#C41E3A]" />
                <span>{copy.location ?? "Bandel, West Bengal · India"}</span>
                <span className="font-jp text-[#D4AF37]">黒白金</span>
                <span className="font-deva text-[#C41E3A]">बंडेल</span>
              </div>

              <h1 className="font-display text-[clamp(3.6rem,7.6vw,6rem)] leading-[0.86] tracking-tight text-[#F5F5F0]">
                <span className="block">SASWATA</span>
                <span className="block text-[#C41E3A]">HOWLADAR</span>
                <span className="block">
                  <TypewriterAlias ready={loaderDone} />
                </span>
              </h1>

              <div className="mt-5 bg-black/80 border border-white/15 border-l-2 border-l-[#C41E3A] px-3.5 py-2.5 font-mono text-[11px] text-[#F5F5F0] max-w-xl">
                <span className="text-[#F26378]">console.log(</span>
                <span>"systems × mandala × Kaizo reels"</span>
                <span className="text-[#F26378]">)</span>
                <span className="text-[#A3A098]"> // {liveProjects.length} verified live</span>
              </div>

              <p className="mt-4 text-sm md:text-[15px] text-[#CFCBC2] leading-relaxed max-w-xl">
                {copy.tagline ??
                  "2nd-year CSE @ HETC (MAKAUT), Bandel. Building systems across Falacy Labs, Team Nivox, Team Mentalist & Kaizo Studio."}
              </p>

              {/* Clean restored links */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="#work"
                  className="cta-primary-btn inline-flex items-center gap-2 bg-[#F5F5F0] text-black px-5 py-2.5 font-mono-label text-[11px] font-semibold hover:bg-[#D4AF37] transition-colors"
                >
                  See the work →
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 bg-black/60 text-[#F5F5F0] px-4 py-2.5 font-mono-label text-[11px] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 border border-white/20 bg-black/60 text-[#CFCBC2] px-4 py-2.5 font-mono-label text-[11px] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-4 gap-y-1 font-mono-label text-[9.5px] text-[#A3A098]">
              <span className="text-[#D4AF37]">Teams:</span>
              <span>Falacy Labs</span>
              <span>·</span>
              <span>Team Nivox (SIH)</span>
              <span>·</span>
              <span>Team Mentalist</span>
              <span>·</span>
              <span>dead Wallets</span>
            </div>
          </div>

          {/* Right hero: Ikio's REAL portrait framed cleanly over white & gold mandala wall */}
          <div className="wall-section-bg relative overflow-hidden p-5 md:p-7 border-t xl:border-t-0 border-white/15 bg-black flex items-center justify-center min-h-[380px]">
            <div
              aria-hidden="true"
              className="bg-mandala-animated absolute inset-0 bg-center bg-cover pointer-events-none"
              style={{ backgroundImage: "url('/assets/bg/mandala-bwgold.png')" }}
            />
            <figure className="relative z-10 w-full max-w-[380px] aspect-[4/4.35] border border-[#D4AF37]/55 bg-black/80 overflow-hidden group shadow-2xl">
              <img
                src="/assets/hero.jpg"
                alt="Saswata Howladar (Ikio) portrait"
                className="w-full h-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pt-10 pb-3 flex items-center justify-between font-mono-label text-[9.5px]">
                <span className="text-[#F5F5F0]">Ikio · Bandel, WB</span>
                <span className="text-[#D4AF37] border border-[#D4AF37]/60 bg-black/70 px-2 py-0.5">
                  HETC · CSE
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Ethiack live console.log telemetry sidebar rail */}
        <aside className="glass-deep border-0 border-t lg:border-t-0 p-4 font-mono text-[10.5px] leading-relaxed flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-[#D4AF37] tracking-[0.14em] text-[10px]">
                <span className="text-[#C41E3A] mr-1">●</span>CONSOLE.LOG
              </span>
              <span className="text-[#A3A098] text-[9px]">LIVE</span>
            </div>

            <div className="space-y-1 text-[10px]">
              <div className="flex justify-between">
                <span className="text-[#A3A098]">cms_db</span>
                <span className="text-[#D4AF37]">d1:connected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A098]">media</span>
                <span className="text-[#F5F5F0]">repo (no-r2)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A098]">live_sites</span>
                <span className="text-[#D4AF37]">{liveProjects.length} verified</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A098]">views</span>
                <span className="text-[#F5F5F0] tabular-nums">{totalViews}</span>
              </div>
            </div>

            <div className="border-t border-white/15 pt-3 space-y-1">
              <div className="text-[9px] tracking-[0.14em] text-[#A3A098]">QUICK LINKS</div>
              <a
                href="https://merlin.745482.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between text-[10px] hover:text-[#D4AF37]"
              >
                <span>merlin.745482.xyz</span>
                <span className="text-[#D4AF37]">200</span>
              </a>
              <a
                href="https://lumos.745482.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between text-[10px] hover:text-[#D4AF37]"
              >
                <span>lumos.745482.xyz</span>
                <span className="text-[#D4AF37]">200</span>
              </a>
              <a
                href="https://jodiac.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between text-[10px] hover:text-[#D4AF37]"
              >
                <span>jodiac.pages.dev</span>
                <span className="text-[#D4AF37]">200</span>
              </a>
              <a
                href="https://arambh-health-application.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between text-[10px] hover:text-[#D4AF37]"
              >
                <span>arambh-health.vercel</span>
                <span className="text-[#D4AF37]">200</span>
              </a>
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A3A098]">solhustle.xyz</span>
                <span className="text-[#F26378]">WIP</span>
              </div>
            </div>

            <div className="border-t border-white/15 pt-3 space-y-1.5">
              <div className="text-[9px] tracking-[0.14em] text-[#A3A098]">DEVFOLIO RECAPPED</div>
              <img
                src="/assets/art/devfolio-recapped.jpg"
                alt="Devfolio Recapped card"
                className="w-full border border-white/20 block object-cover"
              />
            </div>
          </div>

          <Link
            to="/admin"
            className="block border-t border-white/15 pt-2.5 font-mono-label text-[9.5px] text-[#D4AF37] hover:underline"
          >
            Open /admin D1 CMS →
          </Link>
        </aside>
      </section>

      {/* Ticker bar */}
      <div className="overflow-hidden border-x border-b border-white/15 bg-black/80 py-2.5">
        <div className="marquee-track flex w-max items-center gap-8 font-mono-label text-[10.5px] text-[#F5F5F0]">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Falacy Labs</span>
              <span className="text-[#D4AF37]">◆</span>
              <span>Team Nivox · SIH 2026</span>
              <span className="text-[#C41E3A]">◆</span>
              <span>Team Mentalist</span>
              <span className="text-[#D4AF37]">◆</span>
              <span>Kaizo Studio est. 2024</span>
              <span className="text-[#C41E3A]">◆</span>
              <span>7 Hackathons · 37h · Top 9%</span>
              <span className="text-[#D4AF37]">◆</span>
              <span>Cloudflare Workers + D1 CMS</span>
              <span className="text-[#C41E3A]">◆</span>
            </div>
          ))}
        </div>
      </div>

      <ElasticDivider />

      {/* ================================================== 01 / ORIGIN OF IKIO */}
      <section id="origin" className="reveal-section scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">01 /</span>
            <ScrambleText text="Origin of Ikio" />
          </h2>
          <span className="font-mono-label text-[10px] text-[#D4AF37]">Bandel · Kolkata · HETC (MAKAUT)</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5">
          <div className="glass-panel p-6 md:p-8 flex flex-col justify-between gap-6">
            <p className="text-base md:text-lg text-[#E4E0D8] leading-relaxed">
              {copy.origin_bio ??
                "Started building from Bandel, West Bengal — 2nd-year CSE @ Hooghly Engineering & Technology College (MAKAUT)."}
            </p>
            <blockquote className="border-l-2 border-[#D4AF37] pl-4">
              <span className="font-mono-label text-[9.5px] text-[#D4AF37] block mb-1">Standard</span>
              <p className="font-display text-3xl text-[#F5F5F0]">
                “{copy.philosophy ?? "Nothing simulated, presented as real."}”
              </p>
            </blockquote>
          </div>

          {/* Real stage pitch photo — restored cleanly */}
          <figure className="glass-panel overflow-hidden flex flex-col group">
            <div className="flex-1 min-h-[240px] overflow-hidden">
              <img
                src="/assets/stage-pitch.jpg"
                alt="Saswata Howladar (Ikio) pitching on stage with a microphone"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-4 py-2.5 border-t border-white/15 flex items-center justify-between font-mono-label text-[9.5px] text-[#A3A098]">
              <span>Live stage pitch</span>
              <span className="text-[#D4AF37]">Demo-first</span>
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ORIGIN_TEAMS.map((t) => (
            <div key={t.name} className="glass-panel p-5 flex flex-col justify-between gap-2 hover:border-[#D4AF37]/50 transition-colors">
              <span className="font-mono-label text-[9.5px] text-[#C41E3A]">{t.tag}</span>
              <h3 className="font-display text-3xl text-[#F5F5F0] leading-none">{t.name}</h3>
              <p className="text-xs text-[#A3A098] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Real Annnimate Starter Pack component: Magnetic Tag Cloud */}
        <MagneticTagCloud />
      </section>

      <ElasticDivider />

      {/* ================================================== 02 / VERIFIED WORK INDEX */}
      <section id="work" className="reveal-section scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">02 /</span>
            <ScrambleText text="Verified Work Index" />
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-2.5 py-1 border font-mono-label text-[9.5px] transition-colors cursor-pointer",
                  filter === cat
                    ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/12"
                    : "border-white/15 text-[#A3A098] hover:border-white/40"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Ethiack Hover-Index pairing real live screenshots */}
        {filteredLive.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] border border-white/20 glass-panel overflow-hidden">
            <div className="border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col">
              <div className="px-4 py-2.5 border-b border-white/15 font-mono-label text-[9.5px] text-[#D4AF37] flex justify-between">
                <span>Hover / Click Live Site</span>
                <span>HTTP 200</span>
              </div>
              {filteredLive.map((p) => {
                const isAct = activeHover?.slug === p.slug;
                return (
                  <Link
                    key={p.slug}
                    to={`/projects/${p.slug}`}
                    onMouseEnter={() => setHoverSlug(p.slug)}
                    onFocus={() => setHoverSlug(p.slug)}
                    className={cn(
                      "px-4 py-4 border-b last:border-b-0 border-white/10 flex items-center justify-between gap-3 transition-colors",
                      isAct
                        ? "bg-white/10 border-l-2 border-l-[#D4AF37]"
                        : "hover:bg-white/5"
                    )}
                  >
                    <div>
                      <div className="font-display text-3xl leading-none text-[#F5F5F0]">{p.title}</div>
                      <div className="font-mono text-[9.5px] text-[#D4AF37] mt-1">{p.credit}</div>
                    </div>
                    <Badge tone="live">LIVE</Badge>
                  </Link>
                );
              })}
            </div>

            {activeHover && (
              <div className="p-4 md:p-6 flex flex-col justify-between gap-4 bg-black/50">
                <Link
                  to={`/projects/${activeHover.slug}`}
                  className="block aspect-[16/10] bg-black border border-white/20 overflow-hidden group"
                >
                  {activeHover.imagePath && (
                    <img
                      src={activeHover.imagePath}
                      alt={`${activeHover.title} live website screenshot`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </Link>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-label text-[10px] text-[#D4AF37]">{activeHover.credit}</span>
                      <span className="text-white/25">·</span>
                      <span className="font-mono-label text-[10px] text-[#A3A098]">{activeHover.subtitle}</span>
                    </div>
                    <p className="text-sm text-[#CFCBC2]">{activeHover.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeHover.liveUrl && (
                      <a
                        href={activeHover.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#D4AF37] bg-[#D4AF37]/10 px-3.5 py-2 font-mono-label text-[10px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
                      >
                        Visit live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <Link
                      to={`/projects/${activeHover.slug}`}
                      className="cta-primary-btn inline-flex items-center gap-1.5 bg-[#F5F5F0] text-black px-3.5 py-2 font-mono-label text-[10px] font-semibold hover:bg-[#D4AF37] transition-colors"
                    >
                      Details <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Honest In Progress / Repo / Studio rows */}
        {filteredOther.length > 0 && (
          <div className="glass-panel divide-y divide-white/10">
            <div className="px-5 py-2.5 font-mono-label text-[9.5px] text-[#F26378] flex justify-between">
              <span>In Progress, Local-First &amp; Studio Repos</span>
              <span>No fake live badges</span>
            </div>
            {filteredOther.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <span className="font-mono text-xs text-[#A3A098] w-6 shrink-0">{p.number}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-2xl leading-none text-[#F5F5F0]">{p.title}</h3>
                      <span className="font-mono text-[9.5px] text-[#D4AF37]">{p.credit}</span>
                    </div>
                    <p className="text-xs text-[#A3A098] mt-1">{p.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <Badge tone={p.status === "In Progress" ? "wip" : "neutral"}>{p.status}</Badge>
                  <ArrowUpRight className="w-4 h-4 text-[#A3A098]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <ElasticDivider />

      {/* ================================================== 03 / SYSTEM PIPELINE */}
      <section id="pipeline" className="reveal-section scroll-mt-20 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">03 /</span>
            <ScrambleText text="System Pipeline" />
          </h2>
          <span className="font-mono-label text-[10px] text-[#A3A098]">Interactive · D1 driven</span>
        </div>
        <PipelineExplorer pipelines={data.pipelines} />
      </section>

      <ElasticDivider />

      {/* ================================================== 04 / DEVFOLIO & HACKATHONS */}
      <section id="devfolio" className="reveal-section scroll-mt-20 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">04 /</span>
            <ScrambleText text="Devfolio & Hackathons" />
          </h2>
          <span className="font-mono-label text-[10px] text-[#D4AF37]">HackNex Season 2 · 26 Sep 2026</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-5 items-stretch">
          <div className="glass-deep overflow-hidden">
            <img
              src="/assets/art/devfolio-recapped.jpg"
              alt="Devfolio Recapped card — 7 hackathons, 1 project, 8 teammates, 37h hacking, Top 9%, Vanguard, Solhustle, HackNex Season 2, 26 Sep 2026"
              className="w-full h-full object-cover block"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { val: "7", label: "Hackathons", tone: "text-[#F5F5F0]" },
              { val: "37H", label: "Hacking Hours", tone: "text-[#F5F5F0]" },
              { val: "TOP 9%", label: "By Hours", tone: "text-[#D4AF37]" },
              { val: "8", label: "Teammates", tone: "text-[#F5F5F0]" },
              { val: "1", label: "Project · Solhustle", tone: "text-[#F5F5F0]" },
              { val: "VANGUARD", label: "Badge · Since 2026", tone: "text-[#C41E3A]" },
            ].map((s) => (
              <div key={s.label} className="glass-panel p-5 flex flex-col justify-between">
                <span className={cn("font-display text-4xl md:text-5xl leading-none", s.tone)}>
                  {s.val}
                </span>
                <span className="font-mono-label text-[9.5px] text-[#A3A098] mt-3">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ElasticDivider />

      {/* ================================================== 05 / KAIZO & HARDWARE */}
      <section id="kaizo" className="reveal-section scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">05 /</span>
            <ScrambleText text="Kaizo Studio & Hardware" />
          </h2>
          <a
            href="https://github.com/ikio-nen/kaizo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-label text-[10px] text-[#D4AF37] hover:underline inline-flex items-center gap-1"
          >
            github.com/ikio-nen/kaizo <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.media.kaizo.map((item) => (
            <MediaTile key={item.id} item={item} />
          ))}
        </div>

        {data.media.hardware.length > 0 && (
          <div className="pt-4 space-y-3">
            <div className="font-mono-label text-[10px] text-[#A3A098]">Hardware Lab · ESP32 Touch-TFT</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.media.hardware.map((item) => (
                <MediaTile key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </section>

      <ElasticDivider />

      {/* ================================================== 06 / CURATED ARCHIVE (WALL + SOUND) */}
      <section
        id="wall"
        className="wall-section-bg reveal-section scroll-mt-20 relative overflow-hidden border border-[#D4AF37]/30 p-5 md:p-8 bg-black"
      >
        <div
          aria-hidden="true"
          className="bg-mandala-animated absolute inset-0 bg-center bg-cover pointer-events-none"
          style={{ backgroundImage: "url('/assets/bg/mandala-bwgold.png')" }}
        />
        <div id="sound" className="relative z-10 space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/20 pb-3">
            <div>
              <h2 className="font-display text-4xl md:text-5xl leading-none">
                <span className="text-[#C41E3A] mr-2">06 /</span>
                <ScrambleText text="Wall of Art & Sound" />
              </h2>
              <p className="text-xs text-[#CFCBC2] mt-1.5 max-w-2xl">
                Organized collection of Indian &amp; Japanese print references plus listening rotation (<strong>Seedhe Maut</strong> &amp; <strong>Nanku</strong> — strictly hobbies, full credit to the artists). Hover for full color; click to expand.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["ALL", "STAMPS", "MOTIFS", "SOUND"] as ArchiveTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setArchiveTab(tab)}
                  className={cn(
                    "px-2.5 py-1 border font-mono-label text-[9.5px] transition-colors cursor-pointer",
                    archiveTab === tab
                      ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/15"
                      : "border-white/20 bg-black/60 text-[#A3A098] hover:border-white/40 hover:text-[#F5F5F0]"
                  )}
                >
                  {tab === "SOUND" ? "SOUND & HOBBIES" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {archiveItems.map((art) => (
              <button
                key={`${art.section}-${art.id}`}
                onClick={() => setLightbox(art)}
                className={cn(
                  "group theme-surface text-left bg-black/75 backdrop-blur-sm border flex flex-col cursor-pointer transition-colors hover:border-[#D4AF37] overflow-hidden",
                  art.accent === "crimson"
                    ? "border-[#C41E3A]/60"
                    : art.accent === "gold"
                    ? "border-[#D4AF37]/60"
                    : "border-white/20"
                )}
              >
                <div className="aspect-[4/5] w-full overflow-hidden relative bg-black">
                  <img
                    src={art.imagePath}
                    alt={art.title}
                    decoding="async"
                    className="w-full h-full object-cover object-center art-plate-filter"
                  />
                  <div className="art-halftone absolute inset-0 pointer-events-none opacity-30" />
                </div>
                <div className="px-2.5 py-2 border-t border-white/10">
                  <div className="font-mono text-[10px] text-[#F5F5F0] truncate">{art.title}</div>
                  <div className="font-mono text-[8.5px] text-[#A3A098] truncate">{art.credit}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ElasticDivider />

      {/* ================================================== 07 / CONTACT CONSOLE */}
      <section id="contact" className="reveal-section scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3">
          <h2 className="font-display text-4xl md:text-5xl leading-none">
            <span className="text-[#C41E3A] mr-2">07 /</span>
            <ScrambleText text="Contact Console" />
          </h2>
          <span className="font-mono-label text-[10px] text-[#D4AF37]">
            {copy.availability ?? "Open to hackathons, collabs & Kaizo edits"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 items-start">
          <div className="glass-panel p-6 md:p-8 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/assets/hero.jpg"
                alt="Ikio"
                className="w-16 h-16 object-cover object-[center_20%] border border-[#D4AF37]/50 shrink-0"
              />
              <h3 className="font-display text-4xl md:text-5xl leading-[0.88] text-[#F5F5F0]">
                START A <span className="text-[#D4AF37]">BUILD.</span>
              </h3>
            </div>
            <p className="text-sm text-[#CFCBC2] leading-relaxed">
              Based in {copy.location ?? "Bandel, West Bengal"}. Open to hackathons, engineering collabs, and Kaizo video editing work.
            </p>
            <div className="grid gap-2.5 pt-2 font-mono text-xs border-t border-white/15">
              <a href={`mailto:${email}`} className="flex items-center justify-between text-[#D4AF37] hover:underline">
                <span>{email}</span>
                <span>Email →</span>
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#F5F5F0] hover:text-[#D4AF37]"
              >
                <span>github.com/ikio-nen</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/ikio-nen/portfolio-nen"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#A3A098] hover:text-[#D4AF37]"
              >
                <span>View portfolio source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <ContactConsole />
        </div>
      </section>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[160] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-2xl w-full bg-[#09090B] border border-[#D4AF37]/50 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl text-[#F5F5F0]">{lightbox.title}</h3>
                <span className="font-mono-label text-[9.5px] text-[#D4AF37]">{lightbox.credit}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setLightbox(null)} aria-label="Close preview">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="max-h-[70vh] flex items-center justify-center overflow-hidden bg-black">
              <img
                src={lightbox.imagePath}
                alt={lightbox.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <p className="text-xs text-[#A3A098]">{lightbox.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
