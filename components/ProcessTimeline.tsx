"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; body: string };

// The vertical line fills as you scroll; each step lights up when the line reaches it.
export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.7;
      const p = (start - r.top) / r.height;
      setProgress(Math.min(1, Math.max(0, p)));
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
  }, []);

  return (
    <ol ref={ref} className="timeline" style={{ "--p": progress } as React.CSSProperties}>
      <span className="timeline-line" aria-hidden="true" />
      {steps.map((s, i) => {
        const reached = progress >= (i + 0.15) / steps.length;
        return (
          <li key={s.title} className={`timeline-step ${reached ? "is-reached" : ""}`}>
            <span className="timeline-num" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="h3">{s.title}</h3>
              <p className="muted">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
