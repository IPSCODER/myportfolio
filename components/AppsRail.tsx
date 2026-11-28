"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AppItem } from "@/lib/apps";

// Vertical scroll drives a horizontal track while the section is pinned.
// Falls back to a native horizontal scroller on small screens or reduced motion.
export default function AppsRail({ apps }: { apps: AppItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState<number | undefined>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (!pinned) {
      track.style.transform = "";
      return;
    }

    let distance = 0;
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      setHeight(window.innerHeight + distance);
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / (distance || 1)));
      track.style.transform = `translate3d(${-p * distance}px,0,0)`;
      setActive(Math.min(apps.length - 1, Math.round(p * (apps.length - 1))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned, apps.length]);

  return (
    <section
      ref={sectionRef}
      id="apps"
      className={`rail ${pinned ? "is-pinned" : ""}`}
      style={pinned && height ? { height } : undefined}
      aria-label="Apps"
    >
      <div className="rail-sticky">
        <div className="rail-head wrap">
          <h2 className="h2">Apps I&rsquo;m building</h2>
          <p className="rail-count" aria-hidden="true">
            {active + 1} of {apps.length}
          </p>
        </div>
        <div ref={trackRef} className="rail-track">
          {apps.map((app) => (
            <article
              key={app.slug}
              className="rail-panel"
              style={{ background: app.color, color: app.ink }}
            >
              <div className="rail-panel-top">
                <span className={`status status-${app.status.replace(" ", "-").toLowerCase()}`}>
                  {app.status}
                </span>
              </div>
              <h3 className="rail-name">{app.name}</h3>
              <p className="rail-tagline">{app.tagline}</p>
              <p className="rail-desc">{app.description}</p>
              <div className="rail-foot">
                <ul className="rail-stack">
                  {app.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {app.url ? (
                  <a className="rail-link" href={app.url} target="_blank" rel="noreferrer">
                    Open {app.name}
                  </a>
                ) : (
                  <Link className="rail-link" href={`/apps#${app.slug}`}>
                    Read more
                  </Link>
                )}
              </div>
            </article>
          ))}
          <div className="rail-end">
            <p>Have an idea for a tool like these?</p>
            <a className="btn btn-ink" href="#contact">
              Let&rsquo;s build it together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
