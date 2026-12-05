import Link from "next/link";
import Hero from "@/components/Hero";
import Ribbons from "@/components/Ribbons";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import ServiceWords from "@/components/ServiceWords";
import AppsRail from "@/components/AppsRail";
import ProcessTimeline from "@/components/ProcessTimeline";
import PostList from "@/components/PostList";
import CopyEmail from "@/components/CopyEmail";
import Arrow from "@/components/Arrow";
import { site, services, process, skills, highlights } from "@/lib/site";
import { apps } from "@/lib/apps";
import { posts, readingTime } from "@/lib/posts";

const orbit = ["React", "Next.js", "TypeScript", "Node.js"];
const tools = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "PostgreSQL", "Figma", "Vercel"];

export default function Home() {
  const latest = posts.slice(0, 3).map(({ body, ...p }) => ({ ...p, minutes: readingTime({ ...p, body }) }));

  return (
    <>
      <Hero />

      <Ribbons top={highlights.services} bottom={highlights.facts} />

      {/* Why me: bento grid */}
      <section id="why" className="section wrap">
        <Reveal className="center-head">
          <p className="script">(hello)</p>
          <h2 className="display display-fade">Why me</h2>
        </Reveal>

        <div className="bento">
          <Reveal className="card card-dark bento-stats">
            <div className="stat">
              <CountUp to={site.years} suffix="+" />
              <span>Years building for the web</span>
            </div>
            <div className="stat">
              <CountUp to={apps.length} />
              <span>Apps in the works</span>
            </div>
            <div className="stat stat-wide">
              <span className="stat-num">24h</span>
              <span>Reply time on working days</span>
            </div>
          </Reveal>

          <Reveal className="card bento-orbit" delay={80}>
            <p className="card-label">India · working with clients worldwide</p>
            <div className="orbit" aria-hidden="true">
              <span className="orbit-ring orbit-ring-1" />
              <span className="orbit-ring orbit-ring-2" />
              <span className="orbit-ring orbit-ring-3" />
              <span className="orbit-name">
                {site.firstName.toLowerCase()}
                <span className="nav-logo-dot">.</span>
              </span>
              {orbit.map((t, i) => (
                <span key={t} className={`orbit-chip orbit-chip-${i + 1}`}>
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="card bento-tools" delay={0}>
            <h3 className="card-title">Built for the modern web</h3>
            <p className="muted">From a Figma frame to a production app, typed end to end.</p>
            <ul className="tool-chips">
              {tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="card card-orange bento-quality" delay={80}>
            <h3 className="card-big">
              Fast &amp;
              <br />
              accessible
            </h3>
            <p>Core Web Vitals and WCAG 2.2 checked on every build.</p>
          </Reveal>

          <Reveal className="card bento-chat" delay={160}>
            <h3 className="card-big">1 day</h3>
            <p className="muted">Reply time, every time</p>
            <div className="bubbles" aria-hidden="true">
              <span className="bubble bubble-in">Hey there! 👋</span>
              <span className="bubble bubble-out">Can you build our dashboard?</span>
              <span className="bubble bubble-in">Let&rsquo;s talk tomorrow.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="services-section">
        <ServiceWords services={services} />
      </section>

      <AppsRail apps={apps} />

      <section id="process" className="section wrap split">
        <Reveal className="section-head sticky-head">
          <p className="eyebrow">(Process)</p>
          <h2 className="h2">How a project runs</h2>
          <p className="lede">Four steps, no surprises. Most projects go from first call to launch in four to eight weeks.</p>
        </Reveal>
        <ProcessTimeline steps={process} />
      </section>

      <section className="section wrap split">
        <Reveal className="section-head">
          <p className="eyebrow">(Toolbox)</p>
          <h2 className="h2">Tools I use every day</h2>
          <p className="lede">
            I pick boring, proven tools for client work and save the experiments for my own apps.
          </p>
        </Reveal>
        <Reveal as="dl" className="skills card">
          {skills.map((s) => (
            <div key={s.group} className="skill-row">
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="section wrap">
        <Reveal className="section-head row-head">
          <div>
            <p className="eyebrow">(Writing)</p>
            <h2 className="h2">From the blog</h2>
          </div>
          <Link className="btn btn-glass btn-sm" href="/blog">
            All posts <Arrow />
          </Link>
        </Reveal>
        <PostList posts={latest} />
      </section>

      <section id="contact" className="section-tight wrap">
        <Reveal className="contact-card">
          <div className="contact-top">
            <p className="eyebrow eyebrow-light">(Let&rsquo;s connect)</p>
            <h2 className="contact-title">Got a project in mind?</h2>
            <p className="contact-lede">
              Tell me what you&rsquo;re building and when you need it. I reply within one working day.
            </p>
            <div className="hero-actions">
              <a className="btn btn-light btn-ring-dark" href={`mailto:${site.email}`}>
                Email me <Arrow />
              </a>
              <CopyEmail email={site.email} />
              {site.socials.map((s) => (
                <a key={s.label} className="btn btn-ghost-light" href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <a className="email-marquee" href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>
            <span className="email-track" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i}>
                  {site.email}
                  <span className="ribbon-star">✕</span>
                </span>
              ))}
            </span>
          </a>
          <p className="contact-meta">{site.location}</p>
        </Reveal>
      </section>
    </>
  );
}
