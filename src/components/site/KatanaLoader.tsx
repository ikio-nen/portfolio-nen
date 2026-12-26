import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const SESSION_KEY = "ikio_katana_loaded_v2";

export function KatanaLoader({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  });
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || !rootRef.current) {
      onDone?.();
      return;
    }

    sessionStorage.setItem(SESSION_KEY, "1");
    const safety = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 3100);

    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safety);
          setVisible(false);
          onDone?.();
        },
      });

      // Beat 1: Katana unsheathes horizontally (0–35%)
      tl.fromTo(
        ".katana-assembly",
        { xPercent: -68, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.72, ease: "power3.out" },
        0
      )
        .fromTo(
          ".katana-glint",
          { xPercent: -120, opacity: 0 },
          { xPercent: 180, opacity: 0.9, duration: 0.55, ease: "power2.inOut" },
          0.32
        )
        // Progress counter beats
        .to(
          counter,
          {
            val: 100,
            duration: 1.65,
            ease: "power2.inOut",
            onUpdate: () => setProgress(Math.round(counter.val)),
          },
          0
        )
        // Beat 2: Rap Cuban-link chains lock in with rhythmic drop (35–75%)
        .fromTo(
          ".chain-link",
          { scale: 0.7, y: 14, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.055,
            ease: "back.out(1.7)",
          },
          0.62
        )
        .fromTo(
          ".chain-gold-bar",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.45, ease: "power3.out" },
          1.15
        )
        // Beat 3: Katana flash slice splits top/bottom curtains open (75–100%)
        .fromTo(
          ".slice-seam",
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, opacity: 1, duration: 0.24, ease: "power4.out" },
          1.62
        )
        .to(
          ".loader-center",
          { opacity: 0, scale: 1.04, duration: 0.22, ease: "power2.in" },
          1.78
        )
        .to(
          ".curtain-top",
          { yPercent: -102, duration: 0.58, ease: "expo.inOut" },
          1.84
        )
        .to(
          ".curtain-bottom",
          { yPercent: 102, duration: 0.58, ease: "expo.inOut" },
          1.84
        );
    }, rootRef);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] pointer-events-auto overflow-hidden select-none"
    >
      {/* Top & bottom curtains */}
      <div className="curtain-top absolute inset-x-0 top-0 h-1/2 bg-black border-b border-[#D4AF37]/30" />
      <div className="curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-black border-t border-[#D4AF37]/30" />

      {/* Center blade slice seam */}
      <div className="slice-seam absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent origin-center opacity-0" />

      {/* Center stage: Katana + Rap Chains + Counter */}
      <div className="loader-center absolute inset-0 flex flex-col items-center justify-center px-6 gap-7">
        <div className="flex items-center gap-3 font-mono-label text-[10px] text-[#A3A098]">
          <span className="text-[#C41E3A]">●</span>
          <span className="font-jp text-[#D4AF37]">刀 · 鎖</span>
          <span>BANDEL · KOLKATA · SYSTEM BOOT</span>
        </div>

        {/* Japanese Katana SVG */}
        <div className="relative w-full max-w-[640px] overflow-hidden">
          <svg
            className="katana-assembly w-full h-auto"
            viewBox="0 0 640 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Blade body (bone white + steel edge) */}
            <path
              d="M170 30 L578 24 C600 24 618 28 632 34 L578 39 L170 39 Z"
              fill="#F5F5F0"
            />
            <path d="M170 35 L578 34 L632 34 L578 39 L170 39 Z" fill="#D4AF37" fillOpacity="0.55" />
            {/* Hamon temper line */}
            <path
              d="M180 34 Q210 31 240 34 T300 34 T360 34 T420 34 T480 33 T540 33 T600 33"
              stroke="#000000"
              strokeWidth="0.9"
              strokeOpacity="0.35"
              fill="none"
            />
            {/* Habaki (gold collar) */}
            <rect x="150" y="28" width="22" height="13" fill="#D4AF37" />
            {/* Tsuba (crimson + gold guard) */}
            <rect x="142" y="13" width="9" height="44" rx="2" fill="#C41E3A" stroke="#D4AF37" strokeWidth="1.5" />
            {/* Tsuka (wrapped hilt) */}
            <rect x="18" y="28" width="124" height="14" fill="#121215" stroke="#D4AF37" strokeWidth="1.2" />
            {/* Tsuka-ito diamond wrap */}
            {[28, 46, 64, 82, 100, 118].map((x) => (
              <path
                key={x}
                d={`M${x} 28 L${x + 9} 35 L${x} 42 L${x - 9} 35 Z`}
                fill="#F5F5F0"
                fillOpacity="0.88"
              />
            ))}
            {/* Kashira pommel */}
            <rect x="10" y="27" width="9" height="16" fill="#D4AF37" />
          </svg>
          {/* Animated metallic glint */}
          <div className="katana-glint pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />
        </div>

        {/* Cuban-link rap chains locking in */}
        <div className="flex flex-col items-center gap-3 w-full max-w-[520px]">
          <svg
            className="w-full h-auto"
            viewBox="0 0 520 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {Array.from({ length: 11 }).map((_, idx) => {
              const x = 16 + idx * 44;
              const isGold = idx % 2 === 0;
              return (
                <g key={idx} className="chain-link">
                  <rect
                    x={x}
                    y={idx % 2 === 0 ? 11 : 17}
                    width="48"
                    height="22"
                    rx="11"
                    fill="#09090B"
                    stroke={isGold ? "#D4AF37" : "#F5F5F0"}
                    strokeWidth="4.2"
                  />
                  <rect
                    x={x + 8}
                    y={idx % 2 === 0 ? 16 : 22}
                    width="32"
                    height="12"
                    rx="6"
                    stroke={isGold ? "#F5F5F0" : "#D4AF37"}
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </svg>

          {/* Thin progress bar + numeric readout */}
          <div className="w-full flex items-center justify-between gap-4">
            <div className="flex-1 h-[2px] bg-white/10 overflow-hidden">
              <div
                className="chain-gold-bar h-full bg-gradient-to-r from-[#C41E3A] via-[#D4AF37] to-[#F5F5F0] origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#D4AF37] tabular-nums w-12 text-right">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
          <p className="font-mono-label text-[10px] text-[#7D7A72]">
            FORGING KATANA · LOCKING CHAINS · LOADING D1 CMS
          </p>
        </div>
      </div>
    </div>
  );
}
