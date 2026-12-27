import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Play } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import CurtainSlider from "@/components/annnimate/curtain-slider/curtain-slider";
import ScaleSlider from "@/components/annnimate/scale-slider/scale-slider";
import DualScramble from "@/components/annnimate/dual-scramble/dual-scramble";
import { StampVideoCard } from "@/components/site/StampVideoCard";
import { VideoModal } from "@/components/site/VideoModal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Verified poster ratios: portrait/vertical clips vs landscape 16:9 clips.
const PORTRAIT_KEYS = ["showreel-2", "hardware-tft", "hardware-build"];

function isPortraitVideo(item: MediaItem): boolean {
  return PORTRAIT_KEYS.some((k) => item.imagePath.toLowerCase().includes(k));
}

export function VideosShowcase({
  kaizo,
  hardware,
}: {
  kaizo: MediaItem[];
  hardware: MediaItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const allVideos = useMemo(() => {
    const merged = [...kaizo, ...hardware];
    return merged.sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0));
  }, [kaizo, hardware]);

  const portraitVideos = useMemo(() => allVideos.filter(isPortraitVideo), [allVideos]);
  const landscapeVideos = useMemo(() => allVideos.filter((v) => !isPortraitVideo(v)), [allVideos]);

  const visiblePortrait = showAll ? portraitVideos : portraitVideos.slice(0, 8);
  const visibleLandscape = showAll ? landscapeVideos : landscapeVideos.slice(0, 8);
  const hasMore = allVideos.length > 8;

  const curtainSlides = useMemo(
    () =>
      landscapeVideos.map((v) => ({
        src: v.imagePath,
        alt: v.title,
        title: v.title,
        label: v.subtitle || "Kaizo · 16:9",
      })),
    [landscapeVideos]
  );

  const scaleSliderImages = useMemo(
    () => [
      ...portraitVideos.map((v) => v.imagePath),
      "/assets/stage-pitch.jpg",
      ...landscapeVideos.slice(0, 3).map((v) => v.imagePath),
    ],
    [portraitVideos, landscapeVideos]
  );

  const activeLandscape = landscapeVideos[activeSlideIdx] ?? landscapeVideos[0] ?? null;

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = gsap.utils.toArray<HTMLElement>(".video-batch-card", sectionRef.current);
      if (!cards.length) return;
      gsap.set(cards, { opacity: 0, y: 24 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform",
          }),
      });
    },
    { scope: sectionRef, dependencies: [allVideos.length] }
  );

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="band-ink py-16 md:py-24 scroll-mt-16"
    >
      <div className="container-ikio space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EFE6D2]/20 pb-4">
          <div className="space-y-2">
            <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
              Kaizo Studio &amp; Hardware Lab · 動画
            </p>
            <DualScramble
              as="h2"
              text="VIDEOS"
              className="text-[44px] md:text-[80px] text-[#EFE6D2]"
            />
            <p className="font-body text-[16px] md:text-[18px] text-[#EFE6D2]/80 max-w-2xl">
              Swipe the 12-column curtain slider for featured landscape edits, drag the reels
              strip, or tap any stamp-framed video below to play right in place.
            </p>
          </div>
          <a
            href="https://github.com/ikio-nen/kaizo"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 border border-[#EFE6D2]/40 text-[#E8AD2F] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:border-[#E8AD2F]"
          >
            github.com/ikio-nen/kaizo <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* 1) CURTAIN SLIDER — Featured 16:9 Video Slider */}
        {curtainSlides.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                Featured Showreel Slider · Drag / Arrows / Keyboard
              </p>
              {activeLandscape && (
                <button
                  type="button"
                  onClick={() => setModalItem(activeLandscape)}
                  className="min-h-[44px] px-5 bg-[#8E121D] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#E8AD2F] hover:text-[#0E0C0B] cursor-pointer"
                >
                  <Play className="w-4 h-4" fill="currentColor" />
                  Play &ldquo;{activeLandscape.title}&rdquo;
                </button>
              )}
            </div>
            <CurtainSlider
              images={curtainSlides}
              columns={12}
              duration={1.0}
              auto={6}
              drag={true}
              onChange={({ index }) => setActiveSlideIdx(index)}
            />
          </div>
        )}

        {/* 2) SCALE SLIDER — Draggable / Scroll-Boosted Reels Strip */}
        {scaleSliderImages.length >= 3 && (
          <div className="space-y-4 pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFE6D2]/15 pb-2">
              <p className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F]">
                Reels Scale Slider · Drag, Throw or Scroll
              </p>
              <span className="font-body text-[14px] text-[#EFE6D2]/70">
                Click any quick chip below to watch
              </span>
            </div>
            <div className="overflow-hidden border border-[#EFE6D2]/20 bg-[#0E0C0B]">
              <ScaleSlider
                images={scaleSliderImages}
                direction="rtl"
                minScale={0.34}
                autoplay={0.0012}
                scroll={0.0003}
                parallax={0.08}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {portraitVideos.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setModalItem(reel)}
                  className="min-h-[44px] px-4 border border-[#EFE6D2]/30 text-[#EFE6D2] font-body text-[14px] font-semibold inline-flex items-center gap-2 hover:border-[#E8AD2F] hover:text-[#E8AD2F] cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" fill="currentColor" />
                  {reel.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 3) UNIFORM STAMP-FRAMED GRID — Ratios strictly separated */}
        {visiblePortrait.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F] border-b border-[#EFE6D2]/20 pb-2">
              Reels (9:16) · {portraitVideos.length} items
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-6 items-start">
              {visiblePortrait.map((item) => (
                <StampVideoCard
                  key={item.id}
                  item={item}
                  ratio="9/16"
                  onExpand={(v) => setModalItem(v)}
                />
              ))}
            </div>
          </div>
        )}

        {visibleLandscape.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="font-body text-[14px] font-semibold uppercase tracking-[0.08em] text-[#E8AD2F] border-b border-[#EFE6D2]/20 pb-2">
              Landscape (16:9) · {landscapeVideos.length} items
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6 items-start">
              {visibleLandscape.map((item) => (
                <StampVideoCard
                  key={item.id}
                  item={item}
                  ratio="16/9"
                  onExpand={(v) => setModalItem(v)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-[#EFE6D2]/20 pt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-[14px] text-[#EFE6D2]/80">
            <strong className="text-[#E8AD2F]">Showing {allVideos.length} videos</strong> · sorted
            newest first from D1 CMS. Only one clip plays at a time.
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="min-h-[44px] px-5 bg-[#8E121D] text-[#EFE6D2] font-body text-[14px] font-semibold uppercase tracking-[0.08em] hover:bg-[#E8AD2F] hover:text-[#0E0C0B] cursor-pointer"
            >
              {showAll ? "Show first 8 videos" : "Show more videos"}
            </button>
          )}
        </div>
      </div>

      <VideoModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
