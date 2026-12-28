import { useState } from "react";
import { Play, X } from "lucide-react";
import type { MediaItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MediaTile({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false);

  const playClip = () => {
    if (!item.videoPath) return;
    document.querySelectorAll("video").forEach((v) => {
      if (!v.paused) v.pause();
    });
    setPlaying(true);
  };

  return (
    <article
      className={cn(
        "glass-panel group relative overflow-hidden flex flex-col",
        item.isWide && "md:col-span-2",
        item.accent === "gold" && "border-lime/40",
        item.accent === "crimson" && "border-crimson/40"
      )}
    >
      <div className="relative aspect-video bg-ink overflow-hidden border-b border-white/10">
        {playing && item.videoPath ? (
          <>
            <video
              src={item.videoPath}
              poster={item.imagePath}
              controls
              autoPlay
              playsInline
              controlsList="nodownload"
              className="w-full h-full object-contain bg-ink"
              aria-label={`${item.title} video`}
            />
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="absolute top-2.5 right-2.5 z-10 bg-ink/85 border border-white/30 p-1.5 text-paper hover:border-lime hover:text-lime cursor-pointer"
              aria-label={`Close ${item.title}`}
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={playClip}
            className="relative w-full h-full block cursor-pointer text-left"
            aria-label={`Play ${item.title}`}
          >
            <img
              src={item.imagePath}
              alt={`${item.title} poster`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-ink/35 group-hover:bg-ink/15 transition-colors flex items-center justify-center">
              <span className="w-12 h-12 rounded-full border border-lime bg-ink/75 flex items-center justify-center text-lime group-hover:bg-lime group-hover:text-ink transition-colors">
                <Play className="w-5 h-5 ml-0.5" />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl leading-none tracking-wide text-paper">
            {item.title}
          </h3>
          <span className="type-label text-lime">{item.subtitle}</span>
        </div>
        <p className="type-body text-mist/75">{item.description}</p>
      </div>
    </article>
  );
}
