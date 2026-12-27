import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play } from "lucide-react";
import { ZentryButton } from "@/components/zentry/ZentryButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_REELS = [
  {
    title: "Showreel 05 · Anime Kinetic",
    src: "/assets/showreel-5.mp4",
    poster: "/assets/showreel-5.jpg",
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

export function ZentryHero({ totalViews }: { totalViews: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasClicked, setHasClicked] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const nextVideoRef = useRef<HTMLVideoElement>(null);

  const upcomingIndex = (currentIndex + 1) % HERO_REELS.length;
  const activeReel = HERO_REELS[currentIndex];
  const nextReel = HERO_REELS[upcomingIndex];

  const handleMiniClick = () => {
    setHasClicked(true);
    setCurrentIndex(upcomingIndex);
  };

  // Click-expand transition for next reel portal
  useGSAP(
    () => {
      if (!hasClicked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (nextVideoRef.current) {
        gsap.set(nextVideoRef.current, { visibility: "visible" });
        gsap.fromTo(
          nextVideoRef.current,
          { scale: 0.45, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.inOut",
          }
        );
      }
      gsap.from("#current-mini-preview", {
        scale: 0,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
      });
    },
    { dependencies: [currentIndex], scope: wrapperRef, revertOnUpdate: true }
  );

  // Scroll-driven polygon clip-path morph — signature Zentry hero exit
  useGSAP(
    () => {
      const frame = wrapperRef.current?.querySelector("#video-frame");
      if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.set(frame, {
        clipPath: "polygon(12% 0, 74% 0, 90% 92%, 0% 98%)",
        borderRadius: "0% 0% 34% 8%",
      });

      gsap.from(frame, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        borderRadius: "0% 0% 0% 0%",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: frame,
          start: "center center",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: wrapperRef }
  );

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="relative h-[100dvh] w-full overflow-x-hidden bg-[#DFDFF0]"
    >
      {/* Clipped Hero Video Frame */}
      <div
        id="video-frame"
        className="relative z-10 h-[100dvh] w-full overflow-hidden bg-[#010101]"
      >
        {/* Active Background Video */}
        <video
          ref={nextVideoRef}
          key={activeReel.src}
          src={activeReel.src}
          poster={activeReel.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover object-center"
        />

        {/* Crisp cinematic scrim for text contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#010101]/70 via-[#010101]/35 to-[#010101]/80"
          aria-hidden="true"
        />

        {/* Centered Interactive Mini-Video Portal (click to switch background reel!) */}
        <div className="absolute-center z-30 hidden md:block">
          <button
            type="button"
            onClick={handleMiniClick}
            className="group relative size-56 lg:size-64 cursor-pointer overflow-hidden rounded-2xl border border-white/25 bg-black/50 opacity-75 transition-all duration-500 hover:scale-105 hover:opacity-100 hover:border-[#EDFF66]"
            aria-label={`Switch hero reel to ${nextReel.title}`}
          >
            <img
              id="current-mini-preview"
              src={nextReel.poster}
              alt={nextReel.title}
              className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center p-3 transition-colors group-hover:bg-black/25">
              <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#EDFF66] text-[#010101]">
                <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
              </span>
              <span className="font-zsans text-[10px] font-semibold uppercase tracking-widest text-[#F0F2FA]">
                Next Reel
              </span>
              <span className="font-zsans text-[11px] text-[#EDFF66] mt-0.5 line-clamp-1">
                {nextReel.title}
              </span>
            </span>
          </button>
        </div>

        {/* Hero Typography — Top-left */}
        <div className="pointer-events-none relative z-40 size-full flex flex-col justify-between pt-24 pb-10 sm:pt-28 px-5 sm:px-10">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EDFF66]">
              <span>Bandel · HETC CSE</span>
              <span className="font-jp normal-case text-[#F0F2FA]" aria-hidden="true">
                龍と印
              </span>
            </p>

            <h1 className="hero-heading text-[54px] sm:text-[84px] lg:text-[118px] text-[#F0F2FA]">
              SASWATA
              <br />
              HOWLADAR
            </h1>

            <p className="mt-4 max-w-md font-zsans text-[15px] sm:text-[17px] leading-relaxed text-[#DFDFF2]/90">
              aka <strong className="text-[#EDFF66]">Ikio</strong> — building full-stack systems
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
                className="min-h-[44px] rounded-full border border-white/30 bg-black/50 px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F0F2FA] hover:border-[#EDFF66] hover:text-[#EDFF66] cursor-pointer md:hidden"
              >
                Next Reel ({currentIndex + 1}/{HERO_REELS.length})
              </button>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <p className="font-zsans text-[12px] uppercase tracking-[0.12em] text-[#DFDFF2]/75">
              Playing: <span className="text-[#EDFF66]">{activeReel.title}</span> · ● {totalViews}{" "}
              views
            </p>

            {/* Monumental wordmark inside clipped video frame */}
            <p
              className="hero-heading text-[56px] sm:text-[104px] lg:text-[156px] text-[#DFDFF2] leading-[0.82] select-none"
              aria-hidden="true"
            >
              IKIO
            </p>
          </div>
        </div>
      </div>

      {/* Twin wordmark sitting BEHIND the clipped video frame (revealed as frame morphs on scroll!) */}
      <p
        className="hero-heading pointer-events-none absolute bottom-10 right-5 sm:right-10 text-[56px] sm:text-[104px] lg:text-[156px] text-[#010101] leading-[0.82] select-none"
        aria-hidden="true"
      >
        IKIO
      </p>
    </section>
  );
}
