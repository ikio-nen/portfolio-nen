import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { AnimatedTitle } from "@/components/zentry/AnimatedTitle";
import { BentoTilt } from "@/components/zentry/BentoCard";

const STATS = [
  { value: "7", label: "Hackathons" },
  { value: "37h", label: "Hacking Hours" },
  { value: "Top 9%", label: "Devfolio Rank" },
  { value: "8", label: "Teammates" },
];

export function ZentryHackathons() {
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;

    gsap.to(el, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 650,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!frameRef.current) return;
    gsap.to(frameRef.current, {
      duration: 0.45,
      rotateX: 0,
      rotateY: 0,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="hackathons"
      className="w-full border-t border-white/10 bg-[#010101] py-20 text-[#F0F2FA] sm:py-28"
    >
      <div className="container mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
            Devfolio Recapped 2026 · Vanguard (@Ikio)
          </p>

          <AnimatedTitle
            lines={["THE CRAFT BEHIND", "7 HACKATHONS"]}
            className="text-[44px] text-[#F0F2FA] sm:text-[72px] lg:text-[96px]"
          />

          <div className="w-full max-w-4xl pt-2">
            <div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="story-img-mask"
            >
              <img
                src="/assets/art/devfolio-recapped.jpg"
                alt="Devfolio Recapped 2026 card — 7 hackathons, 37h, Top 9%, @Ikio"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </div>

          <dl className="grid w-full max-w-4xl grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-xl border border-white/15 bg-[#0C0C0F] sm:grid-cols-4 sm:divide-y-0">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse items-center px-3 py-4">
                <dt className="mt-1.5 font-zsans text-[11px] uppercase tracking-widest text-[#DFDFF2]/75">
                  {s.label}
                </dt>
                <dd className="font-zdisplay text-[26px] leading-none text-[#EDFF66] sm:text-[32px]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="max-w-xl font-zsans text-[13px] text-[#DFDFF2]/60">
            HackNex Season 2 (26 Sep 2026) · 1 project logged (
            <Link
              to="/projects/solhustle"
              className="text-[#EDFF66] underline underline-offset-2 hover:text-[#F0F2FA]"
            >
              Solhustle
            </Link>{" "}
            · In Progress) · since 2026.
          </p>
        </div>
      </div>
    </section>
  );
}
