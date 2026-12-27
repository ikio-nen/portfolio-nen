import { useEffect, useRef, useState } from "react";
import GooeyPreloader from "@/components/annnimate/gooey-preloader/gooey-preloader";

const HERO_DRAGON =
  "/assets/art/seedhe-maut/bd91d6e925b2b679cff3978420377d31df88addd79884a5d1dd1521ea5aa9d1c.jpg";

interface PreloaderOverlayProps {
  onDone: () => void;
}

export function PreloaderOverlay({ onDone }: PreloaderOverlayProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem("ikio_gp_seen") !== "1";
  });

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }

    const host = hostRef.current;
    const finish = () => {
      sessionStorage.setItem("ikio_gp_seen", "1");
      setVisible(false);
      onDone();
    };

    const onPreloaderDone = () => finish();
    host?.addEventListener("anm:preloader-done", onPreloaderDone);

    // Safety cap so the user is never blocked on slow connections.
    const safety = window.setTimeout(finish, 4200);

    return () => {
      host?.removeEventListener("anm:preloader-done", onPreloaderDone);
      window.clearTimeout(safety);
    };
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div ref={hostRef} className="fixed inset-0 z-[9999] bg-[#0E0C0B]">
      <GooeyPreloader
        className="ikio-preloader-overlay"
        minDuration={1.4}
        revealDuration={0.95}
        goo={14}
        blobs={5}
        brand="IKIO"
        links={["Work", "Videos", "Contact"]}
        pageImage={{
          src: HERO_DRAGON,
          alt: "Supplied dragon poster artwork",
        }}
        headline={[
          { text: "SASWATA", dim: false },
          { text: "HOWLADAR", dim: true },
        ]}
      />
      <button
        type="button"
        onClick={() => {
          sessionStorage.setItem("ikio_gp_seen", "1");
          setVisible(false);
          onDone();
        }}
        className="fixed bottom-5 right-5 z-[10000] min-h-[44px] px-4 bg-[#0E0C0B]/90 border border-[#EFE6D2]/60 text-[#EFE6D2] font-body text-[14px] uppercase tracking-[0.08em] hover:border-[#E8AD2F] hover:text-[#E8AD2F] cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
