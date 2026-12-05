"use client";

import { useEffect, useRef, useState } from "react";

type Service = { word: string; title: string; body: string; stack: string };

// While pinned, scrolling lights up one big word at a time and swaps the detail card.
// On small screens or with reduced motion it becomes a plain list.
export default function ServiceWords({ services }: { services: Service[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const n = services.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pinned) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const distance = r.height - window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -r.top / (distance || 1)));
      setActive(Math.floor(p * n));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, n]);

  const pad = (i: number) => String(i).padStart(2, "0");

  return (
    <div
      ref={ref}
      className={`sw ${pinned ? "is-pinned" : ""}`}
      style={pinned ? { height: `calc(100vh + ${n * 45}vh)` } : undefined}
    >
      <div className="sw-sticky wrap">
        <p className="eyebrow sw-eyebrow">(What I build)</p>
        <div className="sw-grid">
          <div className="sw-card card" aria-live="polite">
            {services.map((s, i) => (
              <div key={s.word} className={`sw-detail ${i === active ? "is-active" : ""}`} hidden={i !== active}>
                <span className="sw-num">
                  {pad(i + 1)} <span className="muted">/ {pad(n)}</span>
                </span>
                <h3 className="sw-title">{s.title}</h3>
                <p>{s.body}</p>
                <p className="sw-stack">{s.stack}</p>
              </div>
            ))}
          </div>
          <ul className="sw-words">
            {services.map((s, i) => (
              <li key={s.word} className={i === active ? "is-active" : ""}>
                <span className="sw-word">{s.word}</span>
                <div className="sw-inline">
                  <h3 className="sw-title">{s.title}</h3>
                  <p>{s.body}</p>
                  <p className="sw-stack">{s.stack}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
