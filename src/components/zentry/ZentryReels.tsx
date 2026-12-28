import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, Volume2, VolumeX, X } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import { VideoModal } from "@/components/site/VideoModal";

const PORTRAIT_KEYS = ["showreel-2", "hardware-tft", "hardware-build"];
type TabId = "9:16" | "16:9";

function isPortrait(item: MediaItem) {
  return PORTRAIT_KEYS.some((k) => item.imagePath.toLowerCase().includes(k));
}

export function ZentryReels({
  kaizo,
  hardware,
}: {
  kaizo: MediaItem[];
  hardware: MediaItem[];
}) {
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [tabId, setTabId] = useState<TabId>(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "9:16" : "16:9"
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; t: number } | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ "9:16": null, "16:9": null });

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onMotion);
    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onMotion);
    };
  }, []);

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

  const activeTab = tabs.find((t) => t.id === tabId) ?? tabs[0];
  const items = activeTab?.items ?? [];
  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));

  if (!activeTab) return null;

  const stopActiveVideo = () => {
    if (activeVideoRef.current) {
      activeVideoRef.current.pause();
    }
    setPlayingId(null);
  };

  const selectTab = (next: TabId) => {
    if (next === tabId) return;
    stopActiveVideo();
    setTabId(next);
    setActiveIndex(0);
    setDragOffset(0);
  };

  const goTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    if (clamped !== safeIndex) stopActiveVideo();
    setActiveIndex(clamped);
    setDragOffset(0);
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const idx = tabs.findIndex((t) => t.id === activeTab.id);
    const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const onStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(safeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(safeIndex - 1);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, video")) return;
    dragStartRef.current = { x: e.clientX, t: performance.now() };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    let dx = e.clientX - dragStartRef.current.x;
    const atStart = safeIndex === 0 && dx > 0;
    const atEnd = safeIndex === items.length - 1 && dx < 0;
    if (atStart || atEnd) dx *= 0.35;
    setDragOffset(dx);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dt = Math.max(1, performance.now() - dragStartRef.current.t);
    const velocity = Math.abs(dx) / dt;
    dragStartRef.current = null;
    setDragging(false);

    if (Math.abs(dx) > 48 || velocity > 0.35) {
      if (dx < 0 && safeIndex < items.length - 1) goTo(safeIndex + 1);
      else if (dx > 0 && safeIndex > 0) goTo(safeIndex - 1);
      else setDragOffset(0);
    } else {
      setDragOffset(0);
    }
  };

  const togglePlay = (item: MediaItem) => {
    if (!item.videoPath) {
      setModalItem(item);
      return;
    }
    if (playingId === item.id) {
      stopActiveVideo();
      return;
    }
    document.querySelectorAll("video").forEach((v) => {
      if (!v.paused && v.closest("#hero") === null) v.pause();
    });
    setPlayingId(item.id);
  };

  const tabSlug = (id: TabId) => (id === "9:16" ? "portrait" : "landscape");
  const isPortraitTab = activeTab.id === "9:16";
  const stageHeight = isPortraitTab
    ? isDesktop
      ? "h-[540px]"
      : "h-[450px]"
    : isDesktop
      ? "h-[400px]"
      : "h-[230px]";

  const cardSizeClass = isPortraitTab
    ? "w-[236px] h-[420px] md:w-[290px] md:h-[516px]"
    : "w-[318px] h-[179px] md:w-[640px] md:h-[360px]";

  const tabActiveIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeTab.id)
  );

  return (
    <section
      id="videos"
      className="w-full border-t border-white/10 bg-ink py-20 text-ice sm:py-28 overflow-x-clip"
    >
      <div className="container mx-auto max-w-[1320px] space-y-10 px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow text-lime">
              Kaizo Studio &amp; Hardware Lab · 動画
            </p>
            <h2 className="type-h2 mt-2 text-ice">
              REELS &amp; FILMS
            </h2>
          </div>
          <a
            href="https://github.com/ikio-nen/kaizo"
            target="_blank"
            rel="noopener noreferrer"
            className="type-label inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 text-mist hover:border-lime hover:text-lime"
          >
            github.com/ikio-nen/kaizo
          </a>
        </div>

        {/* Segmented ratio tabs with sliding active pill */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Reel format"
            className="relative inline-grid grid-cols-2 rounded-full border border-white/18 bg-surface p-1"
            onKeyDown={onTabKeyDown}
          >
            {tabs.length > 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-lime transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${tabActiveIndex * 100}%)`,
                }}
              />
            )}
            {tabs.map((t) => {
              const selected = activeTab.id === t.id;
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
                  aria-controls="reel-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(t.id)}
                  className={`relative z-10 type-label min-h-[44px] cursor-pointer rounded-full px-5 whitespace-nowrap transition-colors ${
                    selected ? "text-ink" : "text-mist hover:text-lime"
                  }`}
                >
                  {t.id === "9:16" ? "9:16 Reels" : "16:9 Edits"}{" "}
                  <span className={selected ? "text-ink/70" : "text-mist/60"}>
                    ({t.items.length})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              disabled={safeIndex === 0}
              aria-label="Previous reel"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice transition-colors hover:border-lime hover:text-lime disabled:opacity-35 disabled:cursor-not-allowed"
              style={{
                background: "rgba(1,1,1,0.55)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="type-label tabular-nums text-mist/80 min-w-[54px] text-center">
              {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              disabled={safeIndex === items.length - 1}
              aria-label="Next reel"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice transition-colors hover:border-lime hover:text-lime disabled:opacity-35 disabled:cursor-not-allowed"
              style={{
                background: "rgba(1,1,1,0.55)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Coverflow Stage */}
        <div
          id="reel-panel"
          role="tabpanel"
          aria-labelledby={`reel-tab-${tabSlug(activeTab.id)}`}
          tabIndex={0}
          onKeyDown={onStageKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`relative w-full select-none overflow-hidden touch-pan-y flex items-center justify-center focus-visible:outline-2 focus-visible:outline-lime ${stageHeight}`}
          style={{ perspective: "1200px" }}
        >
          {items.map((item, idx) => {
            const offset = idx - safeIndex;
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isPlaying = playingId === item.id && isCenter;

            // Hide cards far outside viewport
            if (abs > 2) return null;

            const txPct = offset === 0 ? 0 : offset > 0 ? (abs === 1 ? 72 : 128) : abs === 1 ? -72 : -128;
            const tzPx = offset === 0 ? 0 : abs === 1 ? -140 : -260;
            const scale = offset === 0 ? 1 : abs === 1 ? 0.8 : 0.64;
            const rotateY = reducedMotion
              ? 0
              : offset === 0
                ? 0
                : offset > 0
                  ? abs === 1
                    ? -22
                    : -32
                  : abs === 1
                    ? 22
                    : 32;
            const opacity = offset === 0 ? 1 : abs === 1 ? 0.55 : isDesktop ? 0.25 : 0;
            const dimOpacity = offset === 0 ? 0 : abs === 1 ? 0.45 : 0.65;
            const zIndex = offset === 0 ? 3 : abs === 1 ? 2 : 1;
            const dragPx = dragging ? dragOffset : 0;

            return (
              <div
                key={item.id}
                className={`absolute overflow-hidden rounded-[12px] border bg-surface ${
                  isCenter ? "border-white/25" : "border-white/12 cursor-pointer"
                } ${cardSizeClass}`}
                style={{
                  transform: `translate3d(calc(${txPct}% + ${dragPx}px), 0, ${tzPx}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                  pointerEvents: abs > 1 && !isDesktop ? "none" : "auto",
                  transition: dragging
                    ? "none"
                    : reducedMotion
                      ? "opacity 160ms linear"
                      : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onClick={() => {
                  if (!isCenter) goTo(idx);
                }}
              >
                {isPlaying && item.videoPath ? (
                  <video
                    ref={activeVideoRef}
                    src={item.videoPath}
                    poster={item.imagePath}
                    autoPlay
                    playsInline
                    muted={isMuted}
                    controls
                    preload="none"
                    className="size-full object-contain bg-ink"
                    aria-label={`${item.title} video`}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (isCenter) togglePlay(item);
                      else goTo(idx);
                    }}
                    className="group relative block size-full cursor-pointer"
                    aria-label={isCenter ? `Play ${item.title}` : `Center ${item.title}`}
                  >
                    <img
                      src={item.imagePath}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-center"
                    />
                    {isCenter && (
                      <span className="absolute inset-0 flex items-center justify-center bg-ink/30 transition-colors group-hover:bg-ink/15 pb-12">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                        </span>
                      </span>
                    )}
                  </button>
                )}

                {/* Dim overlay via opacity only (no filter: brightness animation) */}
                {!isCenter && (
                  <div
                    className="pointer-events-none absolute inset-0 bg-ink"
                    style={{ opacity: dimOpacity }}
                    aria-hidden="true"
                  />
                )}

                {/* Active card controls & glass caption */}
                {isCenter && (
                  <>
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                      {isPlaying && (
                        <button
                          type="button"
                          onClick={() => setIsMuted((m) => !m)}
                          aria-pressed={!isMuted}
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice hover:border-lime hover:text-lime"
                          style={{
                            background: "rgba(1,1,1,0.62)",
                            backdropFilter: "blur(14px)",
                            WebkitBackdropFilter: "blur(14px)",
                          }}
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4" />
                          ) : (
                            <Volume2 className="h-4 w-4 text-lime" />
                          )}
                        </button>
                      )}
                      {isPlaying && (
                        <button
                          type="button"
                          onClick={stopActiveVideo}
                          aria-label="Stop video"
                          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice hover:border-lime hover:text-lime"
                          style={{
                            background: "rgba(1,1,1,0.62)",
                            backdropFilter: "blur(14px)",
                            WebkitBackdropFilter: "blur(14px)",
                          }}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setModalItem(item)}
                        aria-label={`Open ${item.title} in theater modal`}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/22 text-ice hover:border-lime hover:text-lime"
                        style={{
                          background: "rgba(1,1,1,0.62)",
                          backdropFilter: "blur(14px)",
                          WebkitBackdropFilter: "blur(14px)",
                        }}
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>

                    {!isPlaying && (
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 border-t border-white/16 px-4 py-3 text-left"
                        style={{
                          background: "rgba(1,1,1,0.62)",
                          backdropFilter: "blur(14px)",
                          WebkitBackdropFilter: "blur(14px)",
                        }}
                      >
                        <h3 className="truncate text-[15px] font-semibold text-ice leading-snug">
                          {item.title}
                        </h3>
                        <p className="type-label mt-0.5 text-lime">
                          {item.section === "hardware" ? "Hardware" : "Kaizo"} · {activeTab.id}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <VideoModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
