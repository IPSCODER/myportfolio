"use client";

import { useEffect, useRef } from "react";

// Each letter's weight and width respond to the pointer's distance.
// On load the letters sweep from thin to their resting weight once.
const REST = { w: 560, s: 88 };
const NEAR = { w: 800, s: 100 };
const FAR = { w: 260, s: 75 };
const RADIUS = 260;

export default function HeroType({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-l]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const set = (el: HTMLSpanElement, w: number, s: number) => {
      el.style.fontWeight = String(Math.round(w));
      el.style.fontStretch = `${s.toFixed(1)}%`;
    };

    if (reduce) {
      letters.forEach((el) => set(el, REST.w, REST.s));
      root.dataset.ready = "true";
      return;
    }

    // Intro sweep
    letters.forEach((el, i) => {
      el.style.transitionDelay = `${i * 45}ms`;
      set(el, REST.w, REST.s);
    });
    root.dataset.ready = "true";
    const clearDelay = window.setTimeout(() => {
      letters.forEach((el) => (el.style.transitionDelay = "0ms"));
    }, letters.length * 45 + 700);

    if (!fine) return () => window.clearTimeout(clearDelay);

    let frame = 0;
    let px = -9999;
    let py = -9999;
    const update = () => {
      frame = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / RADIUS); // 1 near, 0 far
        if (px < -9000) {
          set(el, REST.w, REST.s);
        } else {
          const e = t * t * (3 - 2 * t); // smoothstep
          set(el, FAR.w + (NEAR.w - FAR.w) * e, FAR.s + (NEAR.s - FAR.s) * e);
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      px = py = -9999;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const zone = root.closest("section") ?? root;
    zone.addEventListener("pointermove", onMove as EventListener);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      window.clearTimeout(clearDelay);
      cancelAnimationFrame(frame);
      zone.removeEventListener("pointermove", onMove as EventListener);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <h1 ref={ref} className="hero-type" aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span className="hero-line" key={li} aria-hidden="true">
          {Array.from(line).map((ch, i) => (
            <span data-l key={i} className="hero-letter">
              {ch === " " ? " " : ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
