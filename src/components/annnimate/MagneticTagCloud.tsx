import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import "./magnetic-tag-cloud.css";

gsap.registerPlugin(useGSAP, Draggable);

export interface CloudTag {
  label: string;
  tone?: "gold" | "crimson" | "white" | "outline";
}

const DEFAULT_TAGS: CloudTag[] = [
  { label: "TypeScript", tone: "gold" },
  { label: "Python", tone: "white" },
  { label: "React", tone: "outline" },
  { label: "Cloudflare D1", tone: "gold" },
  { label: "Solana", tone: "crimson" },
  { label: "FastAPI", tone: "outline" },
  { label: "OpenCV", tone: "outline" },
  { label: "ESP32", tone: "white" },
  { label: "C / C++", tone: "outline" },
  { label: "GSAP", tone: "crimson" },
  { label: "Workers", tone: "outline" },
  { label: "n8n", tone: "outline" },
  { label: "Video Editing", tone: "gold" },
  { label: "Pitch Decks", tone: "outline" },
];

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  a: number;
  va: number;
  hx: number;
  hy: number;
  ha: number;
  w: number;
  h: number;
  ew: number;
  eh: number;
  held: boolean;
  src: { x: number; y: number } | null;
}

/**
 * Interactive MagneticTagCloud adapted from annnimate-starter-pack.
 * Sweep the mouse or drag/throw any tag — neighbours bump and magnetize home.
 * Disabled cleanly under prefers-reduced-motion.
 */
export function MagneticTagCloud({ tags = DEFAULT_TAGS }: { tags?: CloudTag[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    (_ctx, contextSafe) => {
      const container = wrapRef.current;
      const cloud = cloudRef.current;
      const els = tagRefs.current.slice(0, tags.length).filter((e): e is HTMLSpanElement => Boolean(e));
      if (!container || !cloud || !els.length) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const n = els.length;
      const bodies: Body[] = els.map(() => ({
        x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, hx: 0, hy: 0, ha: 0,
        w: 0, h: 0, ew: 0, eh: 0, held: false, src: null,
      }));
      const setX = els.map((t) => gsap.quickSetter(t, "x", "px"));
      const setY = els.map((t) => gsap.quickSetter(t, "y", "px"));
      const setR = els.map((t) => gsap.quickSetter(t, "rotation", "deg"));

      const wall = { a: 300, b: 120 };
      const cursor = { on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0 };
      let cloudX = 0;
      let cloudY = 0;
      let awake = false;
      let restFrames = 0;

      const STIFFNESS = 145;
      const SPRING_C = 2 * 0.45 * Math.sqrt(STIFFNESS);
      const GAP = 10;
      const HOVER_R = 96;

      const render = () => {
        for (let i = 0; i < n; i++) {
          setX[i](bodies[i].x);
          setY[i](bodies[i].y);
          setR[i](bodies[i].a * (180 / Math.PI));
        }
      };

      const layout = () => {
        container.classList.add("is-live");
        const rect = cloud.getBoundingClientRect();
        cloudX = rect.left + window.scrollX + rect.width / 2;
        cloudY = rect.top + window.scrollY + rect.height / 2;
        wall.a = rect.width / 2 - 14;
        wall.b = rect.height / 2 - 14;

        bodies.forEach((b, i) => {
          b.w = els[i].offsetWidth;
          b.h = els[i].offsetHeight;
          b.ew = b.w;
          b.eh = b.h;
        });

        const maxW = Math.max(220, wall.a * 1.9);
        const rows: number[][] = [[]];
        let rowW = 0;
        for (let i = 0; i < n; i++) {
          const w = bodies[i].w + GAP;
          if (rows[rows.length - 1].length > 0 && rowW + w > maxW) {
            rows.push([i]);
            rowW = w;
          } else {
            rows[rows.length - 1].push(i);
            rowW += w;
          }
        }

        const rowH = 42;
        const totalH = rows.length * rowH - GAP;
        rows.forEach((row, rIdx) => {
          const totalW = row.reduce((acc, idx) => acc + bodies[idx].w + GAP, -GAP);
          let x = -totalW / 2;
          const y = -totalH / 2 + rIdx * rowH + 16;
          row.forEach((idx) => {
            const b = bodies[idx];
            b.hx = x + b.w / 2;
            b.hy = y;
            b.ha = ((idx % 3) - 1) * 0.04;
            if (!b.held) {
              b.x = b.hx;
              b.y = b.hy;
              b.a = b.ha;
              b.vx = 0;
              b.vy = 0;
              b.va = 0;
            }
            x += b.w + GAP;
          });
        });

        render();
      };

      const sleep = () => {
        awake = false;
        gsap.ticker.remove(tick);
      };

      const wake = () => {
        restFrames = 0;
        if (awake || reduced) return;
        awake = true;
        gsap.ticker.add(tick);
      };

      const tick = (_time: number, deltaMs: number) => {
        const dt = Math.min(deltaMs / 1000, 1 / 30);
        if (dt <= 0) return;

        for (let i = 0; i < n; i++) {
          const b = bodies[i];
          if (b.held && b.src) {
            b.vx = (b.src.x - b.x) / dt;
            b.vy = (b.src.y - b.y) / dt;
            b.x = b.src.x;
            b.y = b.src.y;
            continue;
          }
          let fx = -STIFFNESS * (b.x - b.hx) - SPRING_C * b.vx;
          let fy = -STIFFNESS * (b.y - b.hy) - SPRING_C * b.vy;
          let ta = -STIFFNESS * (b.a - b.ha) - SPRING_C * b.va;

          if (cursor.on) {
            const spd = Math.hypot(cursor.vx, cursor.vy);
            if (spd > 5) {
              const dx = b.x - cursor.x;
              const dy = b.y - cursor.y;
              const d = Math.hypot(dx, dy);
              if (d < HOVER_R && d > 0.1) {
                const fall = Math.pow(1 - d / HOVER_R, 2);
                const push = Math.min(spd, 2400) * 5.2 * fall;
                fx += (dx / d + cursor.vx / spd * 0.5) * push;
                fy += (dy / d + cursor.vy / spd * 0.5) * push;
                ta += (dx > 0 ? 1 : -1) * fall * 3.5;
              }
            }
          }

          b.vx += fx * dt;
          b.vy += fy * dt;
          b.va += ta * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.a = Math.max(-0.32, Math.min(0.32, b.a + b.va * dt));

          const lx = Math.max(0, wall.a - b.w / 2);
          const ly = Math.max(0, wall.b - b.h / 2);
          if (b.x > lx || b.x < -lx) { b.x = Math.max(-lx, Math.min(lx, b.x)); b.vx *= -0.45; }
          if (b.y > ly || b.y < -ly) { b.y = Math.max(-ly, Math.min(ly, b.y)); b.vy *= -0.45; }
        }

        cursor.vx *= Math.exp(-12 * dt);
        cursor.vy *= Math.exp(-12 * dt);

        const still = bodies.every(
          (b) => !b.held && Math.hypot(b.vx, b.vy) < 3 && Math.abs(b.va) < 0.03
        );
        restFrames = still && Math.hypot(cursor.vx, cursor.vy) < 3 ? restFrames + 1 : 0;
        render();
        if (restFrames > 10) sleep();
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || reduced) return;
        const rect = cloud.getBoundingClientRect();
        cloudX = rect.left + window.scrollX + rect.width / 2;
        cloudY = rect.top + window.scrollY + rect.height / 2;
        const x = e.pageX - cloudX;
        const y = e.pageY - cloudY;
        const now = e.timeStamp;
        if (cursor.on) {
          const dt = Math.max(0.008, (now - cursor.t) / 1000);
          cursor.vx = Math.max(-3000, Math.min(3000, (x - cursor.x) / dt));
          cursor.vy = Math.max(-3000, Math.min(3000, (y - cursor.y) / dt));
        }
        cursor.on = true;
        cursor.x = x;
        cursor.y = y;
        cursor.t = now;
        wake();
      };

      const onLeave = () => {
        cursor.on = false;
        cursor.vx = 0;
        cursor.vy = 0;
      };

      gsap.set(els, { xPercent: -50, yPercent: -50, force3D: true });
      layout();

      const wrapSafe = contextSafe ?? (<T extends (...args: never[]) => unknown>(fn: T) => fn);

      const draggables = reduced
        ? []
        : els.map((el, i) =>
            Draggable.create(el, {
              type: "x,y",
              bounds: cloud,
              cursor: "grab",
              activeCursor: "grabbing",
              onPress: wrapSafe(function (this: Draggable) {
                bodies[i].held = true;
                bodies[i].src = this;
                el.style.zIndex = "5";
                gsap.to(el, { scale: 1.07, duration: 0.25, ease: "power2.out" });
                wake();
              }),
              onRelease: wrapSafe(function () {
                bodies[i].held = false;
                bodies[i].src = null;
                el.style.zIndex = "";
                gsap.to(el, { scale: 1, duration: 0.35, ease: "power2.out" });
                wake();
              }),
            })[0]
          );

      container.addEventListener("pointermove", onMove);
      container.addEventListener("pointerleave", onLeave);
      const ro = new ResizeObserver(layout);
      ro.observe(container);

      return () => {
        sleep();
        ro.disconnect();
        draggables.forEach((d) => d.kill());
        container.removeEventListener("pointermove", onMove);
        container.removeEventListener("pointerleave", onLeave);
        gsap.set(els, { clearProps: "all" });
        container.classList.remove("is-live");
      };
    },
    { scope: wrapRef, dependencies: [tags] }
  );

  return (
    <div ref={wrapRef} className="ikio-mtc-wrap" data-anm-magnetic-tag-cloud>
      <div className="px-4 pt-3 flex items-center justify-between font-mono-label text-[9.5px] text-[#A3A098]">
        <span className="text-[#D4AF37]">/ Tech Stack · Magnetic Tag Cloud</span>
        <span>Sweep or drag tags</span>
      </div>
      <div ref={cloudRef} className="ikio-mtc-cloud">
        <ul className="ikio-mtc-list" role="list">
          {tags.map((tag, i) => (
            <li key={tag.label}>
              <span
                ref={(el) => {
                  tagRefs.current[i] = el;
                }}
                className={
                  tag.tone && tag.tone !== "outline"
                    ? `ikio-mtc-tag ikio-mtc-tag--${tag.tone}`
                    : "ikio-mtc-tag"
                }
              >
                {tag.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
