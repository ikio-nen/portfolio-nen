import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import { BentoTilt } from "@/components/zentry/BentoCard";

export function ZentryArtWall({ items }: { items: MediaItem[] }) {
  const rowRef = useRef<HTMLDivElement>(null);

  if (!items.length) return null;

  const scrollRow = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section
      id="art"
      className="w-full border-t border-white/10 bg-[#010101] py-20 text-[#F0F2FA] sm:py-28"
    >
      <div className="container mx-auto max-w-[1320px] space-y-8 px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
              Reference Prints · 印と音
            </p>
            <h2 className="mt-2 font-zdisplay text-[44px] text-[#F0F2FA] sm:text-[64px]">
              INDIA × JAPAN ART WALL
            </h2>
            <p className="mt-3 max-w-md font-zsans text-[14px] leading-relaxed text-[#DFDFF2]/70">
              A wall of stamp prints and poster art in ink, paper and gold.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll art wall left"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll art wall right"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={rowRef}
          tabIndex={0}
          role="group"
          aria-label="India and Japan art wall"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-6 sm:px-0"
        >
          {items.map((art) => (
            <BentoTilt
              key={art.id}
              className="bento-tilt_1 w-[220px] shrink-0 snap-start bg-[#0C0C0F] sm:w-[260px]"
            >
              <div className="aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={art.imagePath}
                  alt={art.title}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="font-zsans text-[14px] font-semibold text-[#F0F2FA]">{art.title}</p>
                <p className="mt-0.5 font-zsans text-[12px] text-[#EDFF66]">
                  {art.subtitle || art.credit}
                </p>
              </div>
            </BentoTilt>
          ))}
        </div>
      </div>
    </section>
  );
}
