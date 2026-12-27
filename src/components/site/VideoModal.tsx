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
      className="fixed inset-0 z-[120] bg-[#0E0C0B]/92 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="w-full max-w-4xl bg-[#0E0C0B] border-2 border-[#EFE6D2] p-4 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EFE6D2]/20 pb-3">
          <div>
            <p className="font-body text-[14px] uppercase tracking-[0.08em] text-[#E8AD2F]">
              {item.subtitle || item.section}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#EFE6D2] leading-none mt-1">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] bg-[#8E121D] text-[#EFE6D2] flex items-center justify-center hover:bg-[#E8AD2F] hover:text-[#0E0C0B] cursor-pointer"
            aria-label="Close video dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-black border border-[#EFE6D2]/25 overflow-hidden aspect-video">
          {item.videoPath ? (
            <video
              src={item.videoPath}
              poster={item.imagePath}
              controls
              playsInline
              preload="none"
              className="w-full h-full object-contain bg-black"
              aria-label={`${item.title} video`}
            />
          ) : (
            <img
              src={item.imagePath}
              alt={item.title}
              className="w-full h-full object-contain bg-black"
            />
          )}
        </div>

        {item.description && (
          <p className="font-body text-[16px] text-[#EFE6D2]/85 leading-relaxed">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}
