import { useRef, useState } from "react";
import { Maximize2, Play, X } from "lucide-react";
import type { MediaItem } from "@/lib/types";

interface StampVideoCardProps {
  item: MediaItem;
  ratio: "9/16" | "16/9";
  onExpand?: (item: MediaItem) => void;
}

export function StampVideoCard({ item, ratio, onExpand }: StampVideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const playClip = () => {
    if (!item.videoPath) {
      onExpand?.(item);
      return;
    }
    document.querySelectorAll("video").forEach((v) => {
      if (v !== videoRef.current && !v.paused) {
        v.pause();
      }
    });
    setPlaying(true);
  };

  const stopClip = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  const aspectClass = ratio === "9/16" ? "aspect-[9/16]" : "aspect-video";

  return (
    <article className="video-batch-card flex flex-col">
      <div className="stamp-frame">
        <div className={`relative w-full overflow-hidden bg-[#0E0C0B] ${aspectClass}`}>
          {playing && item.videoPath ? (
            <>
              <video
                ref={videoRef}
                src={item.videoPath}
                poster={item.imagePath}
                controls
                playsInline
                preload="none"
                controlsList="nodownload"
                className="w-full h-full object-contain bg-[#0E0C0B]"
                aria-label={`${item.title} video`}
              />
              <button
                type="button"
                onClick={stopClip}
                className="absolute top-2 right-2 z-20 min-w-[36px] min-h-[36px] bg-[#0E0C0B] border border-[#EFE6D2] text-[#EFE6D2] flex items-center justify-center hover:bg-[#8E121D] cursor-pointer"
                aria-label={`Close ${item.title}`}
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={playClip}
              className="group relative w-full h-full block cursor-pointer text-left"
              aria-label={`Play ${item.title}`}
            >
              <img
                src={item.imagePath}
                alt={item.title}
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-[#0E0C0B]/35 group-hover:bg-[#0E0C0B]/15 transition-colors flex items-center justify-center">
                <span className="w-12 h-12 bg-[#0E0C0B] border-2 border-[#EFE6D2] text-[#EFE6D2] flex items-center justify-center group-hover:bg-[#8E121D] group-hover:border-[#E8AD2F] transition-colors">
                  <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-body font-semibold text-[16px] leading-[1.25] text-[#EFE6D2] h-[40px] line-clamp-2 overflow-hidden">
            {item.title}
          </h3>
          <p className="font-body text-[14px] text-[#E8AD2F] mt-1 leading-tight truncate">
            {item.section === "hardware" ? "Hardware" : "Kaizo"} · {ratio === "9/16" ? "9:16" : "16:9"}
          </p>
        </div>
        {onExpand && (
          <button
            type="button"
            onClick={() => onExpand(item)}
            className="shrink-0 min-w-[36px] min-h-[36px] border border-[#EFE6D2]/30 text-[#EFE6D2] flex items-center justify-center hover:border-[#E8AD2F] hover:text-[#E8AD2F] cursor-pointer"
            aria-label={`Open ${item.title} in theater modal`}
            title="Expand"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </article>
  );
}
