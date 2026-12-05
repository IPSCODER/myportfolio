import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import Arrow from "./Arrow";

// Words blur in one after another; the small tiles float gently.
const d = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-light" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="pill hero-pill">
          <span className="pulse" aria-hidden="true" />
          Available for new projects
        </p>

        <h1 className="hero-title">
          <span className="hl">
            <span className="hw" style={d(0)}>
              Pixel-perfect
            </span>{" "}
            <span className="chip chip-dark" style={d(1)} aria-hidden="true">
              <span className="chip-float">{"</>"}</span>
            </span>
          </span>{" "}
          <span className="hl">
            <span className="hw" style={d(2)}>
              web apps
            </span>{" "}
            <span className="hw" style={d(3)}>
              for
            </span>
          </span>{" "}
          <span className="hl">
            <span className="chip chip-orange" style={d(4)} aria-hidden="true">
              <span className="chip-float">✦</span>
            </span>{" "}
            <span className="hw" style={d(5)}>
              ambitious teams
            </span>
          </span>
        </h1>

        <p className="hero-intro hw" style={d(6)}>
          {site.intro}
        </p>

        <div className="hero-actions hw" style={d(7)}>
          <a className="btn btn-ink btn-ring" href="#contact">
            Book a call <Arrow />
          </a>
          <Link className="btn btn-glass" href="/apps">
            See my apps
          </Link>
        </div>

        <p className="hero-meta hw" style={d(8)}>
          {site.role} · {site.experience} · {site.location}
        </p>
      </div>
    </section>
  );
}
