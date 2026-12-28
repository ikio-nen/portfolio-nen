import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AnimatedTitleProps {
  lines: string[];
  className?: string;
  align?: "center" | "left";
}

export function AnimatedTitle({ lines, className, align = "center" }: AnimatedTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      const words = el.querySelectorAll(".animated-word");
      if (!words.length) return;

      // Words stay visible by default (no CSS hidden state). Only hide them in JS
      // when motion is allowed, so a failed script never leaves a blank heading.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.set(words, { opacity: 0, y: 48, z: -40, rotationY: 45, rotationX: -25 });
      gsap.to(words, {
        opacity: 1,
        y: 0,
        z: 0,
        rotationY: 0,
        rotationX: 0,
        ease: "power3.out",
        duration: 0.7,
        stagger: 0.035,
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "animated-title",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          className={cn(
            "flex flex-wrap gap-x-2.5 md:gap-x-3.5",
            align === "center" ? "justify-center" : "justify-start"
          )}
        >
          {line.split(" ").map((word, j) => (
            <span key={j} className="animated-word">
              {word}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
