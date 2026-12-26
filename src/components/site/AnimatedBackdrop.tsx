import { useEffect, useRef } from "react";

export function AnimatedBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - curX) > 0.1 || Math.abs(targetY - curY) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = ((e.clientX / window.innerWidth) - 0.5) * -18;
      targetY = ((e.clientY / window.innerHeight) - 0.5) * -14;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="theme-bg-root fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black transition-colors duration-300">
      {/* Pure black + crisp white & gold Japanese waves / contours drifting slowly */}
      <div ref={layerRef} className="absolute -inset-[6%] will-change-transform">
        <div
          className="bg-waves-animated w-full h-full bg-center bg-cover opacity-95 transition-all duration-300"
          style={{ backgroundImage: "url('/assets/bg/site-waves-bwgold.jpg')" }}
        />
      </div>
      {/* Subtle Swiss drafting grid */}
      <div className="bg-grid-overlay absolute inset-0" />
      {/* Gentle edge vignette keeping depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  );
}
