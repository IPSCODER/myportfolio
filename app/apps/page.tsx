import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { apps } from "@/lib/apps";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apps",
  description: "Small, useful tools for developers and freelancers, designed and built by " + site.name + ".",
};

export default function AppsPage() {
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="h1">Apps</h1>
        <p className="lede">
          Small, focused tools for developers and freelancers. Each one starts as something I needed
          on a client project.
        </p>
      </header>
      <div className="app-list">
        {apps.map((app) => (
          <Reveal key={app.slug} as="article" className="app-item">
            <div id={app.slug} className="app-swatch" style={{ background: app.color, color: app.ink }}>
              <span className="app-swatch-name">{app.name}</span>
            </div>
            <div className="app-body">
              <span className={`status status-${app.status.replace(" ", "-").toLowerCase()}`}>{app.status}</span>
              <h2 className="h3">{app.name}</h2>
              <p className="app-tagline">{app.tagline}</p>
              <p className="muted">{app.description}</p>
              <p className="service-stack">{app.stack.join(", ")}</p>
              <div className="hero-actions">
                {app.url && (
                  <a className="btn btn-ink" href={app.url} target="_blank" rel="noreferrer">
                    Open {app.name}
                  </a>
                )}
                {app.repo && (
                  <a className="btn btn-ghost" href={app.repo} target="_blank" rel="noreferrer">
                    View source
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
