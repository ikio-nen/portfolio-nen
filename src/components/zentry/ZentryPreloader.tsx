import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface ZentryPreloaderProps {
  heroPoster: string;
  heroVideo: string;
  onDone: () => void;
}

const SESSION_KEY = "ikio_preloader_done";

export function ZentryPreloader({ heroPoster, heroVideo, onDone }: ZentryPreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const exitedRef = useRef(false);

  const [dismissed, setDismissed] = useState(false);
  const [shouldShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  });

  useEffect(() => {
    if (!shouldShow) {
      onDone();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const isDesktop = window.innerWidth >= 768;
    const minHoldMs = isDesktop ? 450 : 350;
    const maxCapMs = isDesktop ? 2500 : 1400;
    const startTime = performance.now();

    const state = { progress: 0 };
    let posterReady = false;
    let videoReady = !isDesktop;
    let readyToExit = false;

    const setUI = (v: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(v)));
      if (countRef.current) countRef.current.textContent = String(clamped).padStart(3, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${clamped / 100})`;
    };

    const runExit = () => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      sessionStorage.setItem(SESSION_KEY, "1");

      gsap.to(state, {
        progress: 100,
        duration: 0.22,
        ease: "power3.out",
        onUpdate: () => setUI(state.progress),
        onComplete: () => {
          const tl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = prevOverflow;
              setDismissed(true);
              onDone();
            },
          });
          if (countRef.current) {
            tl.to(
              countRef.current,
              { opacity: 0, y: -12, duration: 0.24, ease: "power2.in" },
              0
            );
          }
          if (overlayRef.current) {
            tl.to(
              overlayRef.current,
              {
                clipPath: "inset(0% 0% 100% 0%)",
                duration: 0.65,
                ease: "power3.inOut",
              },
              0
            );
          }
        },
      });
    };

    const checkReady = () => {
      const target = posterReady && videoReady ? 100 : posterReady ? 75 : 40;
      gsap.to(state, {
        progress: target,
        duration: 0.35,
        ease: "power3.out",
        onUpdate: () => setUI(state.progress),
      });

      if (posterReady && videoReady && !readyToExit) {
        readyToExit = true;
        const elapsed = performance.now() - startTime;
        const wait = Math.max(0, minHoldMs - elapsed);
        window.setTimeout(runExit, wait);
      }
    };

    // Kick off initial subtle progress
    gsap.to(state, {
      progress: 28,
      duration: 0.35,
      ease: "power3.out",
      onUpdate: () => setUI(state.progress),
    });

    // 1. Track hero poster decode
    const img = new Image();
    img.src = heroPoster;
    img
      .decode()
      .catch(() => {})
      .finally(() => {
        posterReady = true;
        checkReady();
      });

    // 2. Desktop only: track hero video canplay (never full MP4 download)
    let probeVideo: HTMLVideoElement | null = null;
    const onCanPlay = () => {
      videoReady = true;
      checkReady();
    };
    if (isDesktop) {
      probeVideo = document.createElement("video");
      probeVideo.preload = "metadata";
      probeVideo.muted = true;
      probeVideo.src = heroVideo;
      probeVideo.addEventListener("canplay", onCanPlay, { once: true });
      probeVideo.addEventListener("error", onCanPlay, { once: true });
    }

    // Hard safety cap so slow networks never trap the user
    const capTimer = window.setTimeout(() => {
      posterReady = true;
      videoReady = true;
      runExit();
    }, maxCapMs);

    return () => {
      window.clearTimeout(capTimer);
      if (probeVideo) {
        probeVideo.removeEventListener("canplay", onCanPlay);
        probeVideo.removeEventListener("error", onCanPlay);
        probeVideo.src = "";
      }
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldShow, heroPoster, heroVideo, onDone]);

  if (!shouldShow || dismissed) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[120] h-[100dvh] bg-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="absolute top-6 left-5 sm:top-8 sm:left-10 font-zdisplay text-2xl tracking-wider text-ice">
        IKIO
      </div>

      <span
        ref={countRef}
        className="absolute right-5 bottom-7 sm:right-10 sm:bottom-10 font-zdisplay tabular-nums leading-[0.9] text-lime text-[56px] sm:text-[112px]"
      >
        000
      </span>

      <div
        ref={barRef}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-lime"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />
    </div>
  );
}
