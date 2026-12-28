import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import gsap from "gsap";
import type { MediaItem } from "@/lib/types";

interface VideoModalProps {
  item: MediaItem | null;
  onClose: () => void;
}

export function VideoModal({ item, onClose }: VideoModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (panelRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 28, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-ink/95 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="w-full max-w-4xl bg-surface-deep border border-white/20 rounded-xl p-4 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
          <div>
            <p className="type-label text-lime">
              {item.subtitle || item.section}
            </p>
            <h3 className="type-h3 text-paper mt-1">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] bg-crimson text-paper rounded-full flex items-center justify-center hover:bg-lime hover:text-ink cursor-pointer"
            aria-label="Close video dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-ink border border-white/15 overflow-hidden aspect-video">
          {item.videoPath ? (
            <video
              src={item.videoPath}
              poster={item.imagePath}
              controls
              playsInline
              preload="none"
              className="w-full h-full object-contain bg-ink"
              aria-label={`${item.title} video`}
            />
          ) : (
            <img
              src={item.imagePath}
              alt={item.title}
              className="w-full h-full object-contain bg-ink"
            />
          )}
        </div>

        {item.description && (
          <p className="type-body measure text-mist/85">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}
