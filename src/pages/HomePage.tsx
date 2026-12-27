import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ExternalLink, Github, Mail } from "lucide-react";
import type { BootstrapData } from "@/lib/types";
import { projectCover } from "@/lib/covers";

import TextReveal from "@/components/annnimate/text-reveal/text-reveal";
import RotatingWords from "@/components/annnimate/rotating-words/rotating-words";
import AsciiOverlay from "@/components/annnimate/ascii-overlay/ascii-overlay";
import EchoHeadline from "@/components/annnimate/echo-headline/echo-headline";
import DualScramble from "@/components/annnimate/dual-scramble/dual-scramble";
import StackingCards from "@/components/annnimate/stacking-cards/stacking-cards";
import FeatureDialog from "@/components/annnimate/feature-dialog/feature-dialog";
import ElasticDivider from "@/components/annnimate/elastic-divider/elastic-divider";
import SplitFlapBoard from "@/components/annnimate/split-flap-board/split-flap-board";
import ProcessRail from "@/components/annnimate/process-rail/process-rail";
import HoverIndex from "@/components/annnimate/hover-index/hover-index";
import DiagonalGallery from "@/components/annnimate/diagonal-gallery/diagonal-gallery";
import ImageFlyIn from "@/components/annnimate/image-fly-in/image-fly-in";
import MagneticTagCloud from "@/components/annnimate/magnetic-tag-cloud/magnetic-tag-cloud";
import Accordion from "@/components/annnimate/accordion/accordion";
import Pricing from "@/components/annnimate/pricing/pricing";

import { VideosShowcase } from "@/components/site/VideosShowcase";
import { ContactConsole } from "@/components/site/ContactConsole";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_DRAGON =
  "/assets/art/seedhe-maut/bd91d6e925b2b679cff3978420377d31df88addd79884a5d1dd1521ea5aa9d1c.jpg";
const KOI_STAMP =
  "/assets/art/indian-artworks/1d64e6979af5a158ddd330ae43f626424e7ffef8fcdd5c4256536f049d0b0a2d.jpg";

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Bandel · HETC CSE",
    text: "2nd-year Computer Science student building full-stack web apps, hardware prototypes, and design systems from West Bengal.",
    image: "/assets/hero.jpg",
    alt: "Saswata Howladar portrait",
  },
  {
    num: "02",
    title: "Kaizo Studio · 2024",
    text: "Started Kaizo for high-energy showreels, event aftermovies, anime kinetic cuts, and motion-first studio landing pages.",
    image: "/assets/kaizo-site.jpg",
    alt: "Kaizo studio website preview",
  },
  {
    num: "03",
    title: "HackNex S2 · 26 Sep 2026",
    text: "First verified Devfolio ship at HackNex Season 2. Logged 7 hackathons, 8 teammates, and 37h of hacking (Top 9%).",
    image: "/assets/stage-pitch.jpg",
    alt: "Stage pitch at hackathon",
  },
  {
    num: "04",
    title: "Falacy Labs & SIH Teams",
    text: "Collaborating across Falacy Labs (MERLIN, lumos.), Team Nivox (Arambh Health, KAVACH), Team Mentalist (Solhustle), and Dead Wallets (HUNCHFALL).",
    image: "/assets/sites/merlin.png",
    alt: "MERLIN product screenshot",
  },
];

const ART_DIAGONAL = [
  {
    title: "Indian Stamp Print 01",
    text: "Mudra &amp; heritage motif from the <b>supplied assets/art/</b> collection.",
    image:
      "/assets/art/indian-artworks/2e19d349c03267347809f16df37aed5d7327df39212f0a0f819de4b975b7c565.jpg",
    alt: "Indian heritage stamp artwork",
  },
  {
    title: "Seedhe Maut Poster Energy",
    text: "Loud Indian hip-hop print influence paired with <b>ink &amp; paper zine cuts</b>.",
    image:
      "/assets/art/seedhe-maut/0294f793255ef41b1f55887a902818262d7a428ed114bb864a25f3f870b0b3b6.jpg",
    alt: "Seedhe Maut poster artwork",
  },
  {
    title: "Nanku Genre Collage",
    text: "Graphic poster layers pulled directly from <b>supplied reference prints</b>.",
    image:
      "/assets/art/nanku/2443330778b8fb5d26211ee784a4e9ee085678ca33983de784a39856b032272d.jpg",
    alt: "Nanku poster artwork",
  },
  {
    title: "Indian Print 02",
    text: "Traditional ink linework anchoring the <b>stamp album direction</b>.",
    image:
      "/assets/art/indian-artworks/6126aa782eea17fc7c3fe56d8858b132db8945fee54054ff3e85d2513daef0f9.jpg",
    alt: "Indian stamp illustration",
  },
  {
    title: "Seedhe Maut Print 02",
    text: "Bold contrast frames separating <b>projects, reels &amp; GitHub rows</b>.",
    image:
      "/assets/art/seedhe-maut/7f1b8d089ec38e30876a7c33089b085b17ae62c606776faf4864c3dfa0227caa.jpg",
    alt: "Seedhe Maut supplied poster",
  },
];

const FLY_IN_IMAGES = [
  {
    src: "/assets/art/indian-artworks/42633e3360bddc0473140c8e74ddff497d7d9be5d24ce34f8b85e0cbceb7328b.jpg",
    alt: "Indian artwork print",
    aspect: "portrait_lg",
  },
  {
    src: "/assets/art/seedhe-maut/a6dd5a6471d925497d653abe8a1a2117e7b70dc881c7767bc74e136f3ccbe543.jpg",
    alt: "Seedhe Maut poster",
    aspect: "portrait_md",
  },
  {
    src: "/assets/art/nanku/2ba350c41abedd2e6c4cd62c3c2c59b6d6da97808c11331cc11af52a2e41a367.jpg",
    alt: "Nanku poster",
    aspect: "portrait_sm",
  },
  {
    src: "/assets/art/indian-artworks/8d0b57de09c43db5376f93e302e2b1359bf2fee9dead009acf2528fd965cf116.jpg",
    alt: "Indian print motif",
    aspect: "portrait_lg",
    hideMobile: true,
  },
  {
    src: "/assets/art/seedhe-maut/2800588d23f648888632dd866b978109ab3bb20d8a3dd9f2d2aa1a80d562b9b7.jpg",
    alt: "Seedhe Maut graphic",
    aspect: "square_lg",
  },
  {
    src: "/assets/art/nanku/9faf8528bd8ba3154548bed89acea9fe95b1381a79c2488fa2947c2c475af0c3.jpg",
    alt: "Nanku collage",
    aspect: "portrait_sm",
    hideMobile: true,
  },
  {
    src: "/assets/art/indian-artworks/9001deeb4bcdc313022200df9a714ef762f81b588875554f0142e83a634c7981.jpg",
    alt: "Indian stamp art",
    aspect: "landscape_lg",
  },
  {
    src: "/assets/art/seedhe-maut/b77142914a0468c98ba8b2106d74aadae174c09c6928f9743d4ae11a1552ff50.jpg",
    alt: "Seedhe Maut poster art",
    aspect: "square_sm",
  },
  {
    src: "/assets/art/nanku/a0d235ee32d328df47dd347bc573c24ee17463b52a32eeec46361cea987e4e88.jpg",
    alt: "Nanku artwork",
    aspect: "landscape_sm",
    hideMobile: true,
  },
  {
    src: "/assets/art/indian-artworks/913f1b23138a3a20edbcc3877aaf4f19e4242d80d884b80f46fb1d56940f0871.jpg",
    alt: "Indian mudra print",
    aspect: "portrait_md",
  },
  {
    src: "/assets/art/seedhe-maut/020fe0731987cf57351c6bc044d4bc7a22f221f2be836aa2b5a401135c4acb99.jpg",
    alt: "Seedhe Maut art",
    aspect: "square_sm",
    hideMobile: true,
  },
  {
    src: "/assets/art/indian-artworks/a028a0009b5a34a68c2e4570fc73a89e7f4d4fa268879ae2b6a0208ac28137ab.jpg",
    alt: "Indian print",
    aspect: "square_sm",
  },
];

const FAQ_ITEMS = [
  {
    q: "Who is Saswata Howladar (aka Ikio)?",
    a: "A 2nd-year Computer Science student at HETC (MAKAUT) in Bandel, West Bengal. I build full-stack web applications, experiment with ESP32 hardware, edit high-energy reels under Kaizo Studio, and collaborate across Falacy Labs, Team Nivox, Team Mentalist, and Dead Wallets.",
  },
  {
    q: "Which sites are verified live right now?",
    a: "Four builds return verified HTTP 200 screenshots: MERLIN (merlin.745482.xyz) and lumos. (lumos.745482.xyz) made with Falacy Labs, Jodiac Studio (jodiac.pages.dev), and Arambh Health (arambh-health-application.vercel.app, Ikio × Team Nivox). Solhustle, KAVACH, and HUNCHFALL are honestly marked In Progress.",
  },
  {
    q: "How is this portfolio powered?",
    a: "React 19 + Vite + TypeScript + Tailwind CSS on Cloudflare Pages/Workers with a Cloudflare D1 SQLite CMS (no R2 bucket). All copy, projects, pipeline nodes, and media rows load dynamically from /api/bootstrap and are editable at /admin.",
  },
  {
    q: "Are the supplied artworks and music references original?",
    a: "No AI-generated artwork is used in this redesign. All stamp prints and Seedhe Maut / Nanku poster artworks come directly from the supplied assets/art/ collection and are credited in the footer. Devfolio stats are sourced verbatim from devfolio-recapped.jpg.",
  },
];

export function HomePage({
  data,
  totalViews,
}: {
  data: BootstrapData;
  loaderDone: boolean;
  totalViews: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);

  const featuredProjects = useMemo(
    () =>
      data.projects
        .filter((p) => p.isPublished && p.slug !== "beamforger")
        .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)),
    [data.projects]
  );

  const liveStackCards = useMemo(() => {
    const withScreenshots = featuredProjects.filter((p) => p.isLive && p.imagePath);
    if (withScreenshots.length >= 2) {
      return withScreenshots.map((p) => ({
        label: `${p.title} · ${p.credit || "Live"}`,
        src: p.imagePath as string,
        alt: `${p.title} live screenshot`,
      }));
    }
    return [
      { label: "MERLIN · Falacy Labs", src: "/assets/sites/merlin.png", alt: "MERLIN live" },
      { label: "lumos. · Falacy Labs", src: "/assets/sites/lumos.png", alt: "lumos. live" },
      { label: "Jodiac Studio · Ikio", src: "/assets/sites/jodiac.png", alt: "Jodiac live" },
      {
        label: "Arambh Health · Team Nivox",
        src: "/assets/sites/arambh-health.png",
        alt: "Arambh Health live",
      },
    ];
  }, [featuredProjects]);

  const githubRows = useMemo(() => {
    const list = featuredProjects.slice(0, 6).map((p) => ({
      name: p.title,
      image: projectCover(p)?.src || "/assets/art/devfolio-recapped.jpg",
      alt: `${p.title} preview`,
      href: `/projects/${p.slug}`,
    }));
    if (list.length >= 2) return list;
    return [
      {
        name: "MERLIN",
        image: "/assets/sites/merlin.png",
        alt: "MERLIN preview",
        href: "https://merlin.745482.xyz",
      },
      {
        name: "lumos.",
        image: "/assets/sites/lumos.png",
        alt: "lumos. preview",
        href: "https://lumos.745482.xyz",
      },
      {
        name: "Jodiac Studio",
        image: "/assets/sites/jodiac.png",
        alt: "Jodiac preview",
        href: "https://jodiac.pages.dev",
      },
      {
        name: "Arambh Health",
        image: "/assets/sites/arambh-health.png",
        alt: "Arambh Health preview",
        href: "https://arambh-health-application.vercel.app",
      },
      {
        name: "Kaizo Studio",
        image: "/assets/kaizo-site.jpg",
        alt: "Kaizo preview",
        href: "https://github.com/ikio-nen/kaizo",
      },
      {
        name: "portfolio-nen",
        image: HERO_DRAGON,
        alt: "portfolio-nen repo",
        href: "https://github.com/ikio-nen/portfolio-nen",
      },
    ];
  }, [featuredProjects]);

  // Global scroll-linked animations: hero parallax + card batch reveals
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 18,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }

      const workCards = gsap.utils.toArray<HTMLElement>(".work-reveal-card", rootRef.current);
      if (workCards.length) {
        gsap.set(workCards, { opacity: 0, y: 28 });
        ScrollTrigger.batch(workCards, {
          start: "top 86%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "transform",
            }),
        });
      }
    },
    { scope: rootRef, dependencies: [featuredProjects.length] }
  );

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* ================================================== 1. HERO (INK + DRAGON + ASCII OVERLAY) */}
      <section
        id="hero"
        className="relative min-h-[100svh] flex items-end lg:items-center band-ink overflow-hidden pt-20"
      >
        <div
          ref={heroBgRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${HERO_DRAGON})` }}
          aria-hidden="true"
        />

        {/* Subtle Three.js ASCII Overlay blooming over bright highlights while preserving the dragon */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
          <AsciiOverlay
            image={HERO_DRAGON}
            cellSize={24}
            opacity={0.4}
            scroll={true}
            whitening={0.18}
            threshLow={0.5}
            threshHigh={0.86}
          />
        </div>

        {/* 60–75% ink overlay per DESIGN-GUIDE.md */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,12,11,0.78) 0%, rgba(14,12,11,0.68) 55%, rgba(14,12,11,0.60) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="container-ikio relative z-10 py-14 lg:py-24">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
            <div className="col-span-4 lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                Bandel · HETC CSE <span className="font-jp normal-case ml-2">龍と印</span>
              </p>

              <h1 className="m-0 p-0 font-display text-[64px] sm:text-[96px] lg:text-[144px] leading-[0.9] tracking-[0.015em] font-normal">
                <TextReveal as="span" type="chars" start="top 99%" duration={0.75} stagger={0.025}>
                  <span className="block text-[#EFE6D2]">SASWATA</span>
                </TextReveal>
                <TextReveal as="span" type="chars" start="top 99%" duration={0.8} stagger={0.025}>
                  <span className="block text-[#FF3B5C]">HOWLADAR</span>
                </TextReveal>
              </h1>

              <div className="text-[16px] md:text-[18px] text-[#EFE6D2] max-w-xl leading-relaxed pt-2">
                <TextReveal type="words" start="top 99%" duration={0.65} stagger={0.03}>
                  aka Ikio — 2nd-year CSE student building systems with Falacy Labs, Team Nivox
                  &amp; Team Mentalist, plus Kaizo video edits.
                </TextReveal>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#work"
                  className="min-h-[48px] px-6 bg-[#8E121D] border-2 border-[#8E121D] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#E8AD2F] hover:border-[#E8AD2F] hover:text-[#0E0C0B] transition-colors"
                >
                  See Work <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="min-h-[48px] px-6 bg-[#0E0C0B]/60 border-2 border-[#EFE6D2] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center hover:border-[#E8AD2F] hover:text-[#E8AD2F] transition-colors"
                >
                  Contact
                </a>
              </div>

              <p className="font-body text-[14px] text-[#EFE6D2]/70 pt-2">
                Supplied poster art · <code>assets/art/seedhe-maut/</code> · ● {totalViews} views
              </p>
              </div>
            </div>

            {/* Rotating role wheel on desktop right side */}
            <div className="col-span-4 lg:col-span-5 hidden lg:flex flex-col items-end justify-end pb-4">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F] mb-2">
                Active roles
              </p>
              <div className="h-[220px] w-full flex items-center justify-end overflow-hidden text-[#EFE6D2]">
                <RotatingWords
                  words={[
                    "Falacy Labs",
                    "Team Nivox",
                    "Team Mentalist",
                    "Kaizo Studio",
                    "HETC CSE",
                  ]}
                  scrub={false}
                  spin={2.2}
                  nav={true}
                  blur={4}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ElasticDivider color="#E8AD2F" weight={2} maxAmplitude={32} />

      {/* ================================================== 2. WORK (PAPER BAND) */}
      <section id="work" className="band-paper py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#0E0C0B] pb-4">
            <div className="space-y-2">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#8E121D]">
                Verified Systems &amp; Collaborations · 作品
              </p>
              <DualScramble
                as="h2"
                text="WORK"
                className="text-[44px] md:text-[80px] text-[#0E0C0B]"
              />
            </div>
            <p className="font-body text-[16px] text-[#0E0C0B]/80 max-w-md">
              Real 16:10 screenshots for verified live sites only. Unverified or auth-gated builds
              are labeled <strong>In Progress</strong>.
            </p>
          </div>

          {/* Uniform 16:10 Project Grid: first full-width, rest 2 per row desktop / 1 phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => {
              const isFirst = idx === 0;
              const cover = projectCover(project);
              return (
                <article
                  key={project.slug}
                  className={`work-reveal-card border-2 border-[#0E0C0B] bg-[#EFE6D2] flex flex-col transition-transform duration-200 hover:-translate-y-1 ${
                    isFirst ? "md:col-span-2" : ""
                  }`}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block relative aspect-[16/10] bg-[#0E0C0B] overflow-hidden border-b-2 border-[#0E0C0B]"
                  >
                    {cover ? (
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        decoding="async"
                        className={`w-full h-full ${cover.concept ? "object-cover object-center" : "object-cover object-top"}`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#0E0C0B] text-[#EFE6D2]">
                        <div>
                          <p className="font-display text-4xl text-[#EFE6D2]">{project.title}</p>
                          <p className="font-body text-[14px] text-[#E8AD2F] mt-2">
                            Screenshot pending — In Progress
                          </p>
                        </div>
                      </div>
                    )}
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 font-body text-[14px] font-semibold uppercase tracking-[0.06em] ${
                        project.isLive
                          ? "bg-[#E8AD2F] text-[#0E0C0B]"
                          : "bg-[#8E121D] text-[#EFE6D2]"
                      }`}
                    >
                      {project.isLive ? "Live" : "In Progress"}
                    </span>
                  </Link>

                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-[28px] md:text-[36px] text-[#0E0C0B] leading-none">
                          {project.title}
                        </h3>
                        <span className="font-body text-[14px] font-semibold text-[#1F4A8A]">
                          {project.credit}
                        </span>
                      </div>
                      <p className="font-body text-[16px] text-[#0E0C0B]/85 leading-snug">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#0E0C0B]/15">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="min-h-[44px] px-4 bg-[#0E0C0B] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#8E121D]"
                      >
                        Case Study <ArrowRight className="w-4 h-4" />
                      </Link>
                      {project.isLive && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-3 font-body text-[14px] font-semibold text-[#8E121D] underline underline-offset-4 inline-flex items-center gap-1.5 hover:text-[#1F4A8A]"
                        >
                          Visit Live <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-3 font-body text-[14px] font-semibold text-[#1F4A8A] inline-flex items-center gap-1.5 hover:underline"
                        >
                          <Github className="w-4 h-4" /> Repo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3D Scroll Echo Headline */}
          <div className="py-6 overflow-hidden border-y-2 border-[#0E0C0B]/20 text-center">
            <EchoHeadline
              copies={7}
              depth={1.2}
              rotateX={18}
              rotateY={-14}
              trigger="onEnter"
              fade="opacity"
              className="text-[64px] md:text-[128px] text-[#0E0C0B]"
            >
              SHIPPED
            </EchoHeadline>
          </div>

          {/* Stacking Cards — Live Builds Deck */}
          <div className="space-y-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#8E121D]">
              Scroll Deck · Verified Live Screenshots
            </p>
            <StackingCards
              cards={liveStackCards}
              ariaLabel="Verified live builds stack"
              stepHeight={48}
              radius={0}
              scrub={0.45}
            />
          </div>

          {/* Feature Dialog Spotlight */}
          <div className="pt-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#8E121D] mb-4">
              Spotlight · Tap To Expand Case Sheet
            </p>
            <FeatureDialog
              label="Falacy Labs · Live"
              title="MERLIN"
              tileImage={{ src: "/assets/sites/merlin.png", alt: "MERLIN screenshot" }}
              sheetTitle="MERLIN — Made with Falacy Labs"
              sheetText="Production web system verified live at merlin.745482.xyz with real deployment telemetry and crisp responsive engineering."
              actionLabel="Explore Case Sheet"
              mediaImages={[
                { src: "/assets/sites/lumos.png", alt: "lumos. live screenshot" },
                { src: "/assets/sites/jodiac.png", alt: "Jodiac Studio screenshot" },
              ]}
              stats={[
                { num: "200 OK", label: "Verified HTTP status" },
                { num: "4 Live", label: "Active web deploys" },
                { num: "7 Hacks", label: "Devfolio 2026" },
              ]}
              sheetImage={{
                src: "/assets/sites/arambh-health.png",
                alt: "Arambh Health screenshot",
              }}
              outro="Built cleanly with TypeScript, React, and Cloudflare edge tooling."
            />
          </div>
        </div>
      </section>

      <ElasticDivider color="#8E121D" weight={2} maxAmplitude={32} />

      {/* ================================================== 3. VIDEOS (INK BAND — SLIDERS + STAMP GRID) */}
      <VideosShowcase kaizo={data.media.kaizo} hardware={data.media.hardware} />

      <ElasticDivider color="#E8AD2F" weight={2} maxAmplitude={32} />

      {/* ================================================== 4. HACKATHONS (PAPER BAND) */}
      <section id="hackathons" className="band-paper py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio space-y-12">
          <div className="space-y-2 border-b-2 border-[#0E0C0B] pb-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#1F4A8A]">
              Devfolio Recapped 2026 · ハッカソン
            </p>
            <DualScramble
              as="h2"
              text="HACKATHONS"
              className="text-[44px] md:text-[80px] text-[#0E0C0B]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="stamp-frame-on-paper">
                <img
                  src="/assets/art/devfolio-recapped.jpg"
                  alt="Devfolio Recapped 2026 card — 7 hackathons, 37h, Top 9%, @Ikio"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#1F4A8A] text-[#EFE6D2] p-6 space-y-3">
                <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                  Verified from devfolio-recapped.jpg
                </p>
                <ul className="font-body text-[16px] space-y-2">
                  <li>
                    <strong>7</strong> Hackathons
                  </li>
                  <li>
                    <strong>1</strong> Project shipped (<strong>Solhustle</strong> · In Progress)
                  </li>
                  <li>
                    <strong>8</strong> Teammates
                  </li>
                  <li>
                    <strong>37h</strong> Hacking
                  </li>
                  <li>
                    <strong>Top 9%</strong> by hackathon hours
                  </li>
                  <li>
                    <strong>Vanguard</strong> (@Ikio · Since 2026)
                  </li>
                  <li>
                    <strong>HackNex Season 2</strong> · 26 Sep 2026
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-3 overflow-x-auto">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#8E121D]">
              Devfolio Split-Flap Board · Click to Flip
            </p>
            <SplitFlapBoard
              sets={[
                ["7 HACKS", "37H LIVE", "TOP 9%"],
                ["8 TEAM", "VANGUARD", "SINCE 26"],
                ["HACKNEX2", "26 SEP", "SOLHUSTL"],
              ]}
              duration={0.32}
              cycles={2}
            />
          </div>

          {/* Process Rail — Journey Timeline */}
          <div className="pt-6 space-y-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#1F4A8A]">
              Build Journey · Scroll Rail
            </p>
            <ProcessRail steps={JOURNEY_STEPS} />
          </div>

          {/* Magnetic Tag Cloud — Teams & Tech */}
          <div className="pt-6 space-y-4 border-t-2 border-[#0E0C0B]/20">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#8E121D]">
              Teams, Stack &amp; Influences · Sweep or Drag Tags
            </p>
            <div className="min-h-[260px] flex items-center justify-center border-2 border-[#0E0C0B] bg-[#EFE6D2] overflow-hidden p-4">
              <MagneticTagCloud
                tags={[
                  { label: "Falacy Labs", color: "ink" },
                  { label: "Team Nivox", color: "accent" },
                  { label: "Team Mentalist", color: "outline" },
                  { label: "Dead Wallets", color: "outline" },
                  { label: "TypeScript", color: "ink" },
                  { label: "React 19", color: "outline" },
                  { label: "Cloudflare D1", color: "accent" },
                  { label: "Workers", color: "ink" },
                  { label: "ESP32", color: "outline" },
                  { label: "GSAP", color: "accent" },
                  { label: "Kaizo Studio", color: "ink" },
                  { label: "Seedhe Maut", color: "outline" },
                  { label: "Nanku", color: "outline" },
                ]}
                maxRows={4}
                gap={8}
              />
            </div>
          </div>
        </div>
      </section>

      <ElasticDivider color="#1F4A8A" weight={2} maxAmplitude={32} />

      {/* ================================================== 5. GITHUB INDEX (INK BAND) */}
      <section id="github" className="band-ink py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EFE6D2]/20 pb-4">
            <div className="space-y-2">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                Selected Repositories &amp; Live Builds
              </p>
              <DualScramble
                as="h2"
                text="GITHUB"
                className="text-[44px] md:text-[80px] text-[#EFE6D2]"
              />
            </div>
            <a
              href="https://github.com/ikio-nen"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 bg-[#1F4A8A] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#E8AD2F] hover:text-[#0E0C0B]"
            >
              <Github className="w-4 h-4" /> github.com/ikio-nen
            </a>
          </div>

          <HoverIndex projects={githubRows} range={2.2} dim={20} follow={9} />
        </div>
      </section>

      <ElasticDivider color="#E8AD2F" weight={2} maxAmplitude={32} />

      {/* ================================================== 6. ART WALL (INK — DIAGONAL + FLY-IN) */}
      <section id="art" className="band-ink py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio space-y-12">
          <div className="space-y-2 border-b border-[#EFE6D2]/20 pb-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
              Supplied Art Only · Stamp Album × Rap Poster
            </p>
            <DualScramble
              as="h2"
              text="ART WALL"
              className="text-[44px] md:text-[80px] text-[#EFE6D2]"
            />
          </div>

          <DiagonalGallery photos={ART_DIAGONAL} step={95} duration={0.85} thumb={22} />

          <div className="border-2 border-[#EFE6D2]/25 overflow-hidden">
            <ImageFlyIn
              images={FLY_IN_IMAGES}
              headline="India × Japan"
              support="Mudra stamps, koi & dragon prints, Seedhe Maut & Nanku poster energy — sourced from supplied assets/art/."
              duration={12}
              speed={0.9}
              scrollBoost={3}
              pan={36}
            />
          </div>
        </div>
      </section>

      <ElasticDivider color="#8E121D" weight={2} maxAmplitude={32} />

      {/* ================================================== 7. COLLAB SCOPE & FAQ (INK) */}
      <section id="collab" className="band-ink py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio space-y-16">
          <div className="space-y-4">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
              Turnaround Estimates · Custom Quotes Only (No Fixed Prices)
            </p>
            <Pricing
              title="Collab Scopes"
              logoSrc=""
              currency="EST "
              savingsLabel="Full Scope"
              showSavingsChip={true}
              plans={[
                {
                  name: "Kaizo Cut",
                  nameClass: "prc_name_silver",
                  monthly: 2,
                  yearly: 5,
                  popular: false,
                  features: [
                    "Short-form 9:16 reel or anime kinetic cut",
                    "Beat-synced transitions & sound design",
                    "1080p/4K master delivery",
                    "Custom scope via Email / DM",
                  ],
                  ctaLabel: "Request Reel",
                  ctaHref:
                    "mailto:saswatahowladar@gmail.com?subject=Kaizo%20Cut%20%E2%80%94%20reel%20request",
                },
                {
                  name: "Web Build",
                  nameClass: "prc_name_champagne",
                  monthly: 4,
                  yearly: 10,
                  popular: true,
                  features: [
                    "React + TypeScript + GSAP animated site",
                    "Cloudflare Pages / Workers + D1 CMS",
                    "Mobile-first responsive QA",
                    "Custom scope via Email / DM",
                  ],
                  ctaLabel: "Start a Build",
                  ctaHref: "mailto:saswatahowladar@gmail.com?subject=Start%20a%20Build",
                },
                {
                  name: "Hackathon",
                  nameClass: "prc_name_ice",
                  monthly: 1,
                  yearly: 3,
                  popular: false,
                  features: [
                    "Rapid MVP prototyping with team",
                    "UI direction & demo deck visuals",
                    "Pitch video edit via Kaizo",
                    "Open to strong student teams",
                  ],
                  ctaLabel: "Team Up",
                  ctaHref: "mailto:saswatahowladar@gmail.com?subject=Hackathon%20team-up",
                },
              ]}
            />
          </div>

          <div className="space-y-6 pt-8 border-t border-[#EFE6D2]/20">
            <DualScramble
              as="h2"
              text="FAQ"
              className="text-[44px] md:text-[64px] text-[#EFE6D2]"
            />
            <Accordion allowMultiple={true}>
              {FAQ_ITEMS.map((item) => (
                <Accordion.Item key={item.q} enableStagger={true}>
                  {({ toggle, isOpen, contentRef, iconRef, verticalBarRef }) => (
                    <div className="py-2">
                      <button
                        type="button"
                        onClick={toggle}
                        aria-expanded={isOpen}
                        className="w-full min-h-[52px] py-3 flex items-center justify-between gap-4 text-left font-display text-[26px] md:text-[32px] text-[#EFE6D2] hover:text-[#E8AD2F] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <svg
                          ref={iconRef}
                          viewBox="0 0 24 24"
                          className="w-6 h-6 shrink-0 text-[#E8AD2F]"
                          aria-hidden="true"
                        >
                          <line
                            x1="4"
                            y1="12"
                            x2="20"
                            y2="12"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <line
                            ref={verticalBarRef}
                            x1="12"
                            y1="4"
                            x2="12"
                            y2="20"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>
                      </button>
                      <div ref={contentRef} className="overflow-hidden">
                        <p className="accordion_text pb-4 font-body text-[16px] text-[#EFE6D2]/85 max-w-3xl leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  )}
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <ElasticDivider color="#E8AD2F" weight={2} maxAmplitude={32} />

      {/* ================================================== 8. CONTACT (INK + KOI STAMP) */}
      <section id="contact" className="band-ink py-16 md:py-24 scroll-mt-16">
        <div className="container-ikio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                Open to hackathons, collabs &amp; Kaizo edits · 連絡
              </p>
              <DualScramble
                as="h2"
                text="CONTACT"
                className="text-[44px] md:text-[80px] text-[#FF3B5C]"
              />
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="mailto:saswatahowladar@gmail.com"
                  className="min-h-[48px] px-6 bg-[#8E121D] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#E8AD2F] hover:text-[#0E0C0B]"
                >
                  <Mail className="w-4 h-4" /> saswatahowladar@gmail.com
                </a>
                <a
                  href="https://github.com/ikio-nen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 border-2 border-[#EFE6D2] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:border-[#E8AD2F] hover:text-[#E8AD2F]"
                >
                  <Github className="w-4 h-4" /> GitHub @ikio-nen
                </a>
              </div>

              <div className="pt-4">
                <ContactConsole />
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
              <div className="stamp-frame w-full max-w-[300px]">
                <img
                  src={KOI_STAMP}
                  alt="Supplied stamp artwork"
                  decoding="async"
                  className="w-full h-auto block object-cover"
                />
              </div>
              <p className="font-body text-[14px] text-[#EFE6D2]/70">
                Bandel, West Bengal · India
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
