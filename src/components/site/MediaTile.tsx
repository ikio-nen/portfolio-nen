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
        item.accent === "gold" && "border-[#D4AF37]/40",
        item.accent === "crimson" && "border-[#C41E3A]/40"
      )}
    >
      <div className="relative aspect-video bg-black overflow-hidden border-b border-white/10">
        {playing && item.videoPath ? (
          <>
            <video
              src={item.videoPath}
              poster={item.imagePath}
              controls
              autoPlay
              playsInline
              controlsList="nodownload"
              className="w-full h-full object-contain bg-black"
              aria-label={`${item.title} video`}
            />
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="absolute top-2.5 right-2.5 z-10 bg-black/85 border border-white/30 p-1.5 text-[#F5F5F0] hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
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
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors flex items-center justify-center">
              <span className="w-12 h-12 border border-[#D4AF37] bg-black/75 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                <Play className="w-5 h-5 ml-0.5" />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl leading-none tracking-wide text-[#F5F5F0]">
            {item.title}
          </h3>
          <span className="font-mono-label text-[9px] text-[#D4AF37]">{item.subtitle}</span>
        </div>
        <p className="text-xs text-[#A3A098] leading-relaxed">{item.description}</p>
      </div>
    </article>
  );
}
