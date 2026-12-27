import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import { BentoTilt } from "@/components/zentry/BentoCard";
import { VideoModal } from "@/components/site/VideoModal";

const PORTRAIT_KEYS = ["showreel-2", "hardware-tft", "hardware-build"];

function isPortrait(item: MediaItem) {
  return PORTRAIT_KEYS.some((k) => item.imagePath.toLowerCase().includes(k));
}

function ReelCard({
  item,
  ratio,
  onExpand,
}: {
  item: MediaItem;
  ratio: "9/16" | "16/9";
  onExpand: (v: MediaItem) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const playClip = () => {
    if (!item.videoPath) {
      onExpand(item);
      return;
    }
    document.querySelectorAll("video").forEach((v) => {
      if (v !== videoRef.current && !v.paused && !v.muted) v.pause();
    });
    setPlaying(true);
  };

  return (
    <BentoTilt className="bento-tilt_1 bg-[#0C0C0F] flex flex-col">
      <div className={`relative w-full overflow-hidden bg-black ${ratio === "9/16" ? "aspect-[9/16]" : "aspect-video"}`}>
        {playing && item.videoPath ? (
          <>
            <video
              ref={videoRef}
              src={item.videoPath}
              poster={item.imagePath}
              controls
              playsInline
              preload="none"
              className="size-full object-contain bg-black"
              aria-label={`${item.title} video`}
            />
            <button
              type="button"
              onClick={() => {
                videoRef.current?.pause();
                setPlaying(false);
              }}
              className="absolute top-2.5 right-2.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/85 text-white hover:bg-[#5724FF] cursor-pointer"
              aria-label={`Close ${item.title}`}
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={playClip}
            className="group relative block size-full cursor-pointer"
            aria-label={`Play ${item.title}`}
          >
            <img
              src={item.imagePath}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/15">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDFF66] text-[#010101] transition-transform group-hover:scale-110">
                <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="font-zsans text-[15px] font-semibold text-[#F0F2FA] h-[42px] line-clamp-2 leading-snug">
            {item.title}
          </h3>
          <p className="mt-1 font-zsans text-[12px] uppercase tracking-widest text-[#EDFF66]">
            {item.section === "hardware" ? "Hardware" : "Kaizo"} · {ratio === "9/16" ? "9:16" : "16:9"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onExpand(item)}
          className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#DFDFF2] hover:border-[#EDFF66] hover:text-[#EDFF66] cursor-pointer"
          aria-label={`Expand ${item.title}`}
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </BentoTilt>
  );
}

export function ZentryReels({
  kaizo,
  hardware,
}: {
  kaizo: MediaItem[];
  hardware: MediaItem[];
}) {
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const allVideos = useMemo(
    () => [...kaizo, ...hardware].sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0)),
    [kaizo, hardware]
  );

  const portrait = useMemo(() => allVideos.filter(isPortrait), [allVideos]);
  const landscape = useMemo(() => allVideos.filter((v) => !isPortrait(v)), [allVideos]);
  const featured = landscape[slideIdx] ?? landscape[0] ?? allVideos[0] ?? null;

  return (
    <section id="videos" className="w-full bg-[#010101] py-20 sm:py-28 text-[#F0F2FA] border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-8 max-w-[1320px] space-y-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
              Kaizo Studio &amp; Hardware Lab · 動画
            </p>
            <h2 className="mt-2 font-zdisplay text-[48px] sm:text-[72px] text-[#F0F2FA]">
              REELS &amp; FILMS
            </h2>
          </div>
          <a
            href="https://github.com/ikio-nen/kaizo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 text-[11px] font-semibold uppercase tracking-widest text-[#DFDFF2] hover:border-[#EDFF66] hover:text-[#EDFF66]"
          >
            github.com/ikio-nen/kaizo
          </a>
        </div>

        {/* Spotlight Video Slider */}
        {featured && landscape.length > 0 && (
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#0C0C0F]">
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-black">
              <img
                src={featured.imagePath}
                alt={featured.title}
                className="size-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EDFF66]">
                    Slide {String(slideIdx + 1).padStart(2, "0")} / {String(landscape.length).padStart(2, "0")} · {featured.subtitle || "Kaizo 16:9"}
                  </p>
                  <h3 className="mt-1 font-zdisplay text-3xl sm:text-5xl text-[#F0F2FA]">
                    {featured.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalItem(featured)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EDFF66] px-5 text-[11px] font-semibold uppercase tracking-widest text-[#010101] hover:bg-[#5724FF] hover:text-white cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" fill="currentColor" /> Play
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i - 1 + landscape.length) % landscape.length)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66] cursor-pointer"
                    aria-label="Previous video"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % landscape.length)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66] cursor-pointer"
                    aria-label="Next video"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Separated Ratio Grids (no mixed sizes in any row!) */}
        {portrait.length > 0 && (
          <div className="space-y-4">
            <p className="font-zsans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#EDFF66] border-b border-white/15 pb-2">
              Vertical Reels (9:16) · {portrait.length} items
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 items-start">
              {portrait.map((item) => (
                <ReelCard key={item.id} item={item} ratio="9/16" onExpand={setModalItem} />
              ))}
            </div>
          </div>
        )}

        {landscape.length > 0 && (
          <div className="space-y-4">
            <p className="font-zsans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#EDFF66] border-b border-white/15 pb-2">
              Landscape Edits (16:9) · {landscape.length} items
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start">
              {landscape.map((item) => (
                <ReelCard key={item.id} item={item} ratio="16/9" onExpand={setModalItem} />
              ))}
            </div>
          </div>
        )}
      </div>

      <VideoModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
