import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrambleTextPlugin);

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/._◆";

/**
 * Adapted from annnimate-starter-pack/dual-scramble for Ikio's portfolio.
 * Scrambles cleanly through gold/crimson accent colors on scroll or hover.
 * Respects prefers-reduced-motion and preserves screen-reader text.
 */
export function ScrambleText({
  text,
  className = "",
  trigger = "scroll, hover",
  duration = 0.55,
}: {
  text: string;
  className?: string;
  trigger?: string;
  duration?: number;
}) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const wrap = wrapRef.current;
      const layer = layerRef.current;
      if (!wrap || !layer) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const fire = contextSafe
        ? contextSafe(() => {
            gsap.killTweensOf(layer);
            const tl = gsap.timeline();
            tl.to(layer, {
              duration: duration * 0.45,
              scrambleText: {
                text,
                chars: CHARS,
                speed: 1,
                revealDelay: 0.05,
                newClass: "scramble-mid",
              },
              ease: "none",
            }).to(layer, {
              duration: duration * 0.65,
              scrambleText: {
                text,
                chars: CHARS,
                speed: 1,
                revealDelay: 0.08,
                newClass: "scramble-end",
              },
              ease: "none",
            });
          })
        : () => {};

      const triggers = trigger.split(",").map((t) => t.trim());
      if (triggers.includes("scroll")) {
        ScrollTrigger.create({
          trigger: wrap,
          start: "top 88%",
          once: true,
          onEnter: fire,
        });
      }
      if (triggers.includes("load")) {
        fire();
      }
      const onEnter = () => fire();
      if (triggers.includes("hover")) {
        wrap.addEventListener("mouseenter", onEnter);
      }
      return () => {
        wrap.removeEventListener("mouseenter", onEnter);
      };
    },
    { scope: wrapRef, dependencies: [text, trigger, duration] }
  );

  return (
    <span ref={wrapRef} className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible pointer-events-none select-none whitespace-nowrap">
        {text}
      </span>
      <span ref={layerRef} aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
        {text}
      </span>
    </span>
  );
}
