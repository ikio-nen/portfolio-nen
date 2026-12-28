import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoTiltProps {
  children: ReactNode;
  className?: string;
}

export function BentoTilt({ children, className }: BentoTiltProps) {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;
    setTransformStyle(
      `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(0.99, 0.99, 0.99)`
    );
  };

  const handleMouseLeave = () => setTransformStyle("");

  return (
    <div
      ref={itemRef}
      className={cn(
        "relative transition-transform duration-[220ms] ease-[cubic-bezier(0.25,1,0.5,1)]",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
}

interface SpotlightOverlayProps {
  active: boolean;
  pos: { x: number; y: number };
}

export function SpotlightGlow({ active, pos }: SpotlightOverlayProps) {
  return (
    <div
      className="pointer-events-none absolute -inset-px transition-opacity duration-300"
      style={{
        opacity: active ? 1 : 0,
        background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(87,36,255,0.28), transparent 75%)`,
      }}
      aria-hidden="true"
    />
  );
}
