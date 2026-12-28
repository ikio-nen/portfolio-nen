import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ZentryButton } from "@/components/zentry/ZentryButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const HERO_REELS = [
  {
    title: "Showreel 05 · Anime Kinetic",
    src: "/assets/showreel-5.mp4",
    poster: "/assets/showreel-5.jpg",
  },
  {
    title: "Mumbai Vlog 2026 · 38s Edit",
    src: "/assets/ikio-work-reel-38s.mp4",
    poster: "/assets/ikio-work-reel-38s.jpg",
  },
  {
    title: "Showreel 01 · Jodias Presents",
    src: "/assets/showreel-1.mp4",
    poster: "/assets/showreel-1.jpg",
  },
  {
    title: "Showreel 03 · Space Monochrome",
    src: "/assets/showreel-3.mp4",
    poster: "/assets/showreel-3.jpg",
  },
  {
    title: "Showreel 04 · DRIFT? Edit",
    src: "/assets/showreel-4.mp4",
    poster: "/assets/showreel-4.jpg",
  },
  {
    title: "Kaizo Studio Walkthrough",
    src: "/assets/kaizo-site.mp4",
    poster: "/assets/kaizo-site.jpg",
  },
];

export function ZentryHero({
  totalViews,
  ready = true,
}: {
  totalViews: number;
  ready?: boolean;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasClicked, setHasClicked] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const introRef = useRef<HTMLDivElement>(null);
  const headlineDoneRef = useRef(false);

  const upcomingIndex = (currentIndex + 1) % HERO_REELS.length;
  const activeReel = HERO_REELS[currentIndex];
  const nextReel = HERO_REELS[upcomingIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsPaused(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sync play/pause state with active <video> across reel switches
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPaused) {
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, [isPaused, currentIndex]);

  const handleMiniClick = () => {
    setHasClicked(true);
    setCurrentIndex(upcomingIndex);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  // Word-by-word masked headline reveal (runs once after preloader exit)
  useGSAP(
    () => {
      if (!ready || headlineDoneRef.current) return;
      const words = wordRefs.current.filter(Boolean);
      const intro = introRef.current;

      if (reducedMotion) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        if (intro) gsap.set(intro, { y: 0, opacity: 1 });
        headlineDoneRef.current = true;
        return;
      }

      headlineDoneRef.current = true;
      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.075,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "willChange",
        }
      );

      if (intro) {
        gsap.fromTo(
          intro,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            delay: 0.32,
            ease: "power3.out",
          }
        );
      }
    },
    { scope: wrapperRef, dependencies: [ready, reducedMotion] }
  );

  // Reel switch animation
  useGSAP(
    () => {
      if (!hasClicked || !videoRef.current) return;
      if (reducedMotion) {
        gsap.fromTo(
          videoRef.current,
          { opacity: 0.25 },
          { opacity: 1, duration: 0.16, ease: "none" }
        );
        return;
      }
      gsap.fromTo(
        videoRef.current,
        { scale: 0.86, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power2.inOut" }
      );
    },
    { scope: wrapperRef, dependencies: [currentIndex], revertOnUpdate: true }
  );

  // Scroll-scrubbed polygon clip-path morph — desktop (>=768px) only, NO border-radius morph
  useGSAP(
    () => {
      const frame = wrapperRef.current?.querySelector("#video-frame");
      if (!frame) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          frame,
          { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
          {
            clipPath: "polygon(10% 0%, 82% 0%, 94% 90%, 0% 98%)",
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="relative h-[100dvh] w-full overflow-x-hidden bg-paper"
    >
      {/* Clipped Hero Video Frame */}
      <div
        id="video-frame"
        className="relative z-10 h-[100dvh] w-full overflow-hidden bg-ink"
      >
        {/* Eager high-priority poster behind video for instant paint */}
        <img
          src={activeReel.poster}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-center"
        />

        {/* Active Background Video */}
        <video
          ref={videoRef}
          key={activeReel.src}
          src={activeReel.src}
          poster={activeReel.poster}
          autoPlay={!reducedMotion && !isPaused}
          loop
          muted
          playsInline
          preload={reducedMotion ? "none" : "metadata"}
          className="absolute inset-0 size-full object-cover object-center"
        />

        {/* Two-layer readability scrim over video */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(1,1,1,0.86) 0%, rgba(1,1,1,0.58) 44%, rgba(1,1,1,0.18) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1,1,1,0.55) 0%, rgba(1,1,1,0) 28%, rgba(1,1,1,0) 64%, rgba(1,1,1,0.84) 100%)",
          }}
          aria-hidden="true"
        />

        {/* NEXT REEL Card — Desktop (>=768px), bottom-right above IKIO mark */}
        <button
          type="button"
          onClick={handleMiniClick}
          className="group absolute right-10 bottom-[164px] z-40 hidden md:block h-[136px] w-[216px] cursor-pointer overflow-hidden rounded-[12px] border border-white/22 bg-ink/80 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] hover:border-lime focus-visible:outline-2 focus-visible:outline-lime focus-visible:outline-offset-[3px]"
          aria-label={`Switch hero reel to ${nextReel.title}`}
        >
          <img
            src={nextReel.poster}
            alt={nextReel.title}
            className="size-full object-cover object-center"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-ink/25 pb-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-ink">
              <Play className="h-4 w-4 ml-0.5" fill="currentColor" />
            </span>
          </span>
          <span
            className="absolute inset-x-0 bottom-0 flex h-[40px] flex-col justify-center px-2.5 text-left"
            style={{
              background: "rgba(1,1,1,0.68)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ice/75 leading-none">
              Next Reel ({upcomingIndex + 1}/{HERO_REELS.length})
            </span>
            <span className="mt-1 truncate text-[11px] font-medium text-lime leading-none">
              {nextReel.title}
            </span>
          </span>
        </button>

        {/* Hero Typography Overlay — pointer-events-none so card stays clickable */}
        <div className="pointer-events-none relative z-30 size-full flex flex-col justify-between pt-24 pb-5 sm:pb-9 sm:pt-28 px-4 sm:px-10">
          <div className="max-w-[350px] md:max-w-[680px]">
            <p className="type-eyebrow mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/55 px-3.5 py-1 text-lime">
              <span>Bandel · HETC CSE</span>
              <span className="font-jp normal-case tracking-normal text-ice" aria-hidden="true">
                龍と印
              </span>
            </p>

            <h1 className="font-zdisplay text-[52px] md:text-[118px] leading-[0.9] text-ice uppercase">
              <span className="block overflow-hidden pb-[6px]">
                <span
                  ref={(el) => {
                    wordRefs.current[0] = el;
                  }}
                  className="inline-block will-change-transform"
                  style={reducedMotion ? undefined : { opacity: 0 }}
                >
                  SASWATA
                </span>
              </span>
              <span className="block overflow-hidden pb-[6px]">
                <span
                  ref={(el) => {
                    wordRefs.current[1] = el;
                  }}
                  className="inline-block will-change-transform"
                  style={reducedMotion ? undefined : { opacity: 0 }}
                >
                  HOWLADAR
                </span>
              </span>
            </h1>

            <div
              ref={introRef}
              style={reducedMotion ? undefined : { opacity: 0 }}
            >
              <p className="type-lead mt-3 max-w-[44ch] text-mist/90">
                aka <strong className="text-lime">Ikio</strong> — building full-stack systems
                with Falacy Labs, Team Nivox &amp; Team Mentalist, plus Kaizo video edits.
              </p>

              <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                <ZentryButton
                  id="hero-explore-btn"
                  title="See Builds"
                  href="#work"
                  rightIcon={<ArrowUpRight className="w-4 h-4" />}
                />
                <button
                  type="button"
                  onClick={handleMiniClick}
                  className="type-label min-h-[44px] rounded-full border border-white/30 bg-ink/55 px-[18px] text-ice hover:border-lime hover:text-lime cursor-pointer md:hidden"
                >
                  Next Reel ({currentIndex + 1}/{HERO_REELS.length})
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div className="pointer-events-auto flex items-center gap-3 max-w-[calc(100%-128px)] md:max-w-[60%]">
              <button
                type="button"
                onClick={togglePause}
                aria-pressed={isPaused}
                aria-label={isPaused ? "Play background reel" : "Pause background reel"}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice transition-transform duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-lime focus-visible:outline-offset-[3px]"
                style={{
                  background: "rgba(1,1,1,0.55)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                }}
              >
                {isPaused ? (
                  <Play className="h-4 w-4 ml-0.5" fill="currentColor" />
                ) : (
                  <Pause className="h-4 w-4" fill="currentColor" />
                )}
              </button>

              <p className="type-label truncate text-mist/85">
                {isPaused ? "Paused: " : "Playing: "}
                <span className="text-lime">{activeReel.title}</span>
                <span className="hidden sm:inline"> · ● {totalViews} views</span>
              </p>
            </div>

            {/* Monumental wordmark inside clipped video frame */}
            <p
              className="font-zdisplay text-[48px] md:text-[136px] leading-[0.82] text-mist select-none shrink-0"
              aria-hidden="true"
            >
              IKIO
            </p>
          </div>
        </div>
      </div>

      {/* Twin wordmark sitting BEHIND clipped video frame (revealed on desktop scroll morph) */}
      <p
        className="font-zdisplay pointer-events-none absolute bottom-5 right-4 sm:bottom-9 sm:right-10 text-[48px] md:text-[136px] leading-[0.82] text-ink select-none"
        aria-hidden="true"
      >
        IKIO
      </p>
    </section>
  );
}
