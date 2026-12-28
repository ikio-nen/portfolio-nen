// Adapt to the repo's stack. Requires: npm i gsap
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, SplitText);

export function initMotion() {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    document.querySelectorAll("[data-title]").forEach((el) => {
      SplitText.create(el, { type: "words", autoSplit: true, onSplit: (s) =>
        gsap.from(s.words, { yPercent: 100, rotateX: -60, opacity: 0, stagger: 0.05,
          duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true } }) });
    });
  });
  return () => mm.revert();
}
