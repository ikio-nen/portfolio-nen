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
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 6;
    const tiltY = (relativeX - 0.5) * -6;
    setTransformStyle(
      `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(0.985, 0.985, 0.985)`
    );
  };

  const handleMouseLeave = () => setTransformStyle("");

  return (
    <div
      ref={itemRef}
      className={cn("relative transition-transform duration-200 ease-out", className)}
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
        background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(87,36,255,0.34), transparent 75%)`,
      }}
      aria-hidden="true"
    />
  );
}
