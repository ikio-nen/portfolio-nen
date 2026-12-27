import { useRef } from "react";
import gsap from "gsap";
import { AnimatedTitle } from "@/components/zentry/AnimatedTitle";
import { BentoTilt } from "@/components/zentry/BentoCard";

const ART_WALL = [
  {
    src: "/assets/art/seedhe-maut/bd91d6e925b2b679cff3978420377d31df88addd79884a5d1dd1521ea5aa9d1c.jpg",
    title: "Dragon Poster",
    group: "Seedhe Maut · supplied",
  },
  {
    src: "/assets/art/indian-artworks/1d64e6979af5a158ddd330ae43f626424e7ffef8fcdd5c4256536f049d0b0a2d.jpg",
    title: "Lotus Stamp",
    group: "Indian Print · supplied",
  },
  {
    src: "/assets/art/nanku/2443330778b8fb5d26211ee784a4e9ee085678ca33983de784a39856b032272d.jpg",
    title: "Nanku Collage",
    group: "Nanku · supplied",
  },
  {
    src: "/assets/art/indian-artworks/2e19d349c03267347809f16df37aed5d7327df39212f0a0f819de4b975b7c565.jpg",
    title: "Heritage Stamp",
    group: "Indian Print · supplied",
  },
];

const STATS = [
  { value: "7", label: "Hackathons" },
  { value: "37h", label: "Hacking Hours" },
  { value: "Top 9%", label: "Devfolio Rank" },
  { value: "8", label: "Teammates" },
];

export function ZentryStory() {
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
      className="w-full bg-[#010101] text-[#F0F2FA] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-8 max-w-[1320px] space-y-20">
        {/* Devfolio 3D Perspective Card */}
        <div className="flex flex-col items-center text-center gap-6">
          <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
            Devfolio Recapped 2026 · Vanguard (@Ikio)
          </p>

          <AnimatedTitle
            lines={["THE CRAFT BEHIND", "7 HACKATHONS"]}
            className="text-[44px] sm:text-[72px] lg:text-[96px] text-[#F0F2FA]"
          />

          <div className="w-full max-w-4xl pt-4">
            <div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="story-img-mask cursor-pointer"
            >
              <img
                src="/assets/art/devfolio-recapped.jpg"
                alt="Devfolio Recapped 2026 card — 7 hackathons, 37h, Top 9%, @Ikio"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl pt-2">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/15 bg-[#0C0C0F] p-5 text-center"
              >
                <p className="font-zdisplay text-4xl sm:text-5xl text-[#EDFF66]">{s.value}</p>
                <p className="mt-1 font-zsans text-[12px] uppercase tracking-widest text-[#DFDFF2]/75">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <p className="font-zsans text-[13px] text-[#DFDFF2]/60 max-w-xl">
            Verified verbatim from <code>devfolio-recapped.jpg</code> — HackNex Season 2 (26 Sep
            2026), 1 project logged (Solhustle · In Progress), Since 2026.
          </p>
        </div>

        {/* Indian × Japanese Art Wall */}
        <div id="art" className="space-y-8 pt-6 border-t border-white/10 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5724FF]">
                Supplied Reference Prints · 印と音
              </p>
              <h2 className="mt-2 font-zdisplay text-[44px] sm:text-[64px] text-[#F0F2FA]">
                INDIA × JAPAN ART WALL
              </h2>
            </div>
            <p className="font-zsans text-[14px] text-[#DFDFF2]/70 max-w-sm">
              Stamp prints &amp; rap poster energy pulled exclusively from{" "}
              <code>assets/art/</code>.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ART_WALL.map((art) => (
              <BentoTilt key={art.title} className="bento-tilt_1 bg-[#0C0C0F]">
                <div className="aspect-[3/4] overflow-hidden bg-black">
                  <img
                    src={art.src}
                    alt={art.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-zsans text-[14px] font-semibold text-[#F0F2FA]">
                    {art.title}
                  </p>
                  <p className="font-zsans text-[12px] text-[#EDFF66]">{art.group}</p>
                </div>
              </BentoTilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
