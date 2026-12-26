import { useRef } from "react";
import gsap from "gsap";

export function ElasticDivider() {
  const pathRef = useRef<SVGPathElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pathRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1000;
    const y = Math.max(-18, Math.min(18, (e.clientY - rect.top - rect.height / 2) * 0.9));
    gsap.to(pathRef.current, {
      attr: { d: `M 0 24 Q ${x.toFixed(0)} ${(24 + y).toFixed(0)} 1000 24` },
      duration: 0.16,
      ease: "power2.out",
    });
  };

  const handleLeave = () => {
    if (!pathRef.current) return;
    gsap.to(pathRef.current, {
      attr: { d: "M 0 24 Q 500 24 1000 24" },
      duration: 0.9,
      ease: "elastic.out(1.2, 0.25)",
    });
  };

  return (
    <div
      className="w-full h-12 flex items-center cursor-ns-resize select-none"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1000 48" preserveAspectRatio="none" className="w-full h-full overflow-visible">
        <path
          ref={pathRef}
          d="M 0 24 Q 500 24 1000 24"
          fill="none"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
