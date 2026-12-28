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
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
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
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-paper text-ink overflow-x-clip"
    >
      <div className="relative pt-24 pb-12 flex flex-col items-center gap-5 px-5 text-center">
        <p className="type-eyebrow text-violet">
          Origin of Ikio · Bandel, West Bengal
        </p>

        <AnimatedTitle
          lines={["BUILDING SYSTEMS", "FILMS & PRINT ART", "FROM BENGAL TO THE WEB"]}
          className="type-h2 text-ink"
        />

        <div className="type-body measure space-y-2 text-ink/80">
          <p>
            2nd-year Computer Science student at <strong>HETC (MAKAUT)</strong> shipping real web
            products across Falacy Labs, Team Nivox (SIH), Team Mentalist &amp; Dead Wallets.
          </p>
          <p className="text-ink/65">
            Scroll to step inside the studio portrait frame.
          </p>
        </div>
      </div>

      {/* Scroll-pinned expanding portal frame */}
      <div className="h-[100dvh] w-full relative" id="clip">
        <div className="mask-clip-path about-image bg-ink">
          <img
            src="/assets/hero.jpg"
            alt="Saswata Howladar (aka Ikio) portrait"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/20" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-ice">
            <div>
              <p className="type-eyebrow text-lime">
                Saswata Howladar · @ikio-nen
              </p>
              <p className="type-h3 mt-1">
                CODE × KAIZO × ART
              </p>
            </div>
            <span className="type-label rounded-full border border-white/25 bg-ink/50 px-4 py-1.5">
              Bandel · India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
