import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedTitle } from "@/components/zentry/AnimatedTitle";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ZentryAbout() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#clip",
          start: "center center",
          end: "+=750 center",
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
        },
      });

      tl.to(".mask-clip-path", {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        ease: "power2.inOut",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#DFDFF0] text-[#010101] overflow-x-clip"
    >
      <div className="relative pt-24 pb-12 flex flex-col items-center gap-5 px-5 text-center">
        <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5724FF]">
          Origin of Ikio · Bandel, West Bengal
        </p>

        <AnimatedTitle
          lines={["BUILDING SYSTEMS", "FILMS & PRINT ART", "FROM BENGAL TO THE WEB"]}
          className="text-[44px] sm:text-[68px] lg:text-[92px] text-[#010101]"
        />

        <div className="max-w-xl space-y-1.5 font-zsans text-[15px] sm:text-[17px] text-[#010101]/75 leading-relaxed">
          <p>
            2nd-year Computer Science student at <strong>HETC (MAKAUT)</strong> shipping real web
            products across Falacy Labs, Team Nivox (SIH), Team Mentalist &amp; Dead Wallets.
          </p>
          <p className="text-[#010101]/60 text-[14px]">
            Scroll to step inside the studio portrait frame.
          </p>
        </div>
      </div>

      {/* Scroll-pinned expanding portal frame */}
      <div className="h-[100dvh] w-full relative" id="clip">
        <div className="mask-clip-path about-image bg-[#010101]">
          <img
            src="/assets/hero.jpg"
            alt="Saswata Howladar (aka Ikio) portrait"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-[#F0F2FA]">
            <div>
              <p className="font-zsans text-[11px] uppercase tracking-[0.18em] text-[#EDFF66]">
                Saswata Howladar · @ikio-nen
              </p>
              <p className="font-zdisplay text-3xl sm:text-5xl mt-1">
                CODE × KAIZO × ART
              </p>
            </div>
            <span className="rounded-full border border-white/25 bg-black/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest">
              Bandel · India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
