import { useEffect, useState } from "react";

const PHRASES = ["aka IKIO", "from Bandel", "aka IKIO"];

export function TypewriterAlias({ ready }: { ready: boolean }) {
  const [text, setText] = useState("aka IKIO");

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText("aka IKIO");
      return;
    }

    let cancelled = false;
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer = 0;

    setText("");

    const step = () => {
      if (cancelled) return;
      const target = PHRASES[phraseIdx];

      if (!deleting) {
        charIdx += 1;
        setText(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          if (phraseIdx === PHRASES.length - 1) return; // settle cleanly on "aka IKIO"
          deleting = true;
          timer = window.setTimeout(step, 1250);
          return;
        }
        timer = window.setTimeout(step, 95);
      } else {
        charIdx -= 1;
        setText(target.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx += 1;
          timer = window.setTimeout(step, 260);
          return;
        }
        timer = window.setTimeout(step, 52);
      }
    };

    timer = window.setTimeout(step, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ready]);

  return (
    <span className="inline-flex items-baseline text-[#D4AF37]">
      <span>{text}</span>
      <span className="text-[#C41E3A] cursor-blink ml-0.5" aria-hidden="true">
        _
      </span>
    </span>
  );
}
