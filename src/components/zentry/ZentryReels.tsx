import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import { BentoTilt } from "@/components/zentry/BentoCard";
import { VideoModal } from "@/components/site/VideoModal";

const PORTRAIT_KEYS = ["showreel-2", "hardware-tft", "hardware-build"];
type TabId = "9:16" | "16:9";

function isPortrait(item: MediaItem) {
  return PORTRAIT_KEYS.some((k) => item.imagePath.toLowerCase().includes(k));
}

function ReelCard({
  item,
  ratio,
  onOpen,
}: {
  item: MediaItem;
  ratio: TabId;
  onOpen: (v: MediaItem) => void;
}) {
  return (
    <BentoTilt
      className={`bento-tilt_1 flex shrink-0 snap-start flex-col bg-[#0C0C0F] ${
        ratio === "9:16" ? "w-[220px] sm:w-[248px]" : "w-[290px] sm:w-[380px] lg:w-[440px]"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-black ${
          ratio === "9:16" ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        <button
          type="button"
          onClick={() => onOpen(item)}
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
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </span>
        </button>
      </div>

      <div className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 min-h-[42px] font-zsans text-[15px] font-semibold leading-snug text-[#F0F2FA]">
            {item.title}
          </h3>
          <p className="mt-1 font-zsans text-[12px] uppercase tracking-widest text-[#EDFF66]">
            {item.section === "hardware" ? "Hardware" : "Kaizo"} · {ratio}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(item)}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 text-[#DFDFF2] hover:border-[#EDFF66] hover:text-[#EDFF66]"
          aria-label={`Open ${item.title} in the video lightbox`}
        >
          <Maximize2 className="h-3.5 w-3.5" />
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
  const [tabId, setTabId] = useState<TabId>("9:16");
  const rowRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ "9:16": null, "16:9": null });

  const allVideos = useMemo(
    () => [...kaizo, ...hardware].sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0)),
    [kaizo, hardware]
  );

  const tabs = useMemo(() => {
    const portrait = allVideos.filter(isPortrait);
    const landscape = allVideos.filter((v) => !isPortrait(v));
    return [
      { id: "9:16" as TabId, items: portrait },
      { id: "16:9" as TabId, items: landscape },
    ].filter((t) => t.items.length > 0);
  }, [allVideos]);

  const active = tabs.find((t) => t.id === tabId) ?? tabs[0];
  if (!active) return null;

  const selectTab = (next: TabId) => {
    setTabId(next);
    rowRef.current?.scrollTo({ left: 0 });
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const idx = tabs.findIndex((t) => t.id === active.id);
    const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const scrollRow = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const tabSlug = (id: TabId) => (id === "9:16" ? "portrait" : "landscape");

  return (
    <section
      id="videos"
      className="w-full border-t border-white/10 bg-[#010101] py-20 text-[#F0F2FA] sm:py-28"
    >
      <div className="container mx-auto max-w-[1320px] space-y-10 px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
              Kaizo Studio &amp; Hardware Lab · 動画
            </p>
            <h2 className="mt-2 font-zdisplay text-[48px] text-[#F0F2FA] sm:text-[72px]">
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

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Reel format"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0C0C0F] p-1"
            onKeyDown={onTabKeyDown}
          >
            {tabs.map((t) => {
              const selected = active.id === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[t.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`reel-tab-${tabSlug(t.id)}`}
                  aria-selected={selected}
                  aria-label={`${t.id === "9:16" ? "Vertical reels" : "Landscape reels"} ${t.id}, ${t.items.length} ${t.items.length === 1 ? "reel" : "reels"}`}
                  aria-controls="reel-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(t.id)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-5 font-zsans text-[12px] font-semibold uppercase tracking-widest transition-colors ${
                    selected
                      ? "bg-[#EDFF66] text-[#010101]"
                      : "text-[#DFDFF2] hover:text-[#EDFF66]"
                  }`}
                >
                  {t.id}
                  <span className={selected ? "ml-1 text-[#010101]/70" : "ml-1 text-[#DFDFF2]/60"}>
                    {t.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll reels left"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll reels right"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-[#EDFF66]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          role="tabpanel"
          id="reel-panel"
          aria-labelledby={`reel-tab-${tabSlug(active.id)}`}
          className="-mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <div
            ref={rowRef}
            tabIndex={0}
            role="group"
            aria-label={active.id === "9:16" ? "Vertical reels, 9:16" : "Landscape reels, 16:9"}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-6"
            style={{ justifyContent: "safe center" } as React.CSSProperties}
          >
            {active.items.map((item) => (
              <ReelCard key={item.id} item={item} ratio={active.id} onOpen={setModalItem} />
            ))}
          </div>
        </div>
      </div>

      <VideoModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
