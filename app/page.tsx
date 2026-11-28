import Link from "next/link";
import HeroType from "@/components/HeroType";
import Reveal from "@/components/Reveal";
import AppsRail from "@/components/AppsRail";
import ProcessTimeline from "@/components/ProcessTimeline";
import PostList from "@/components/PostList";
import CopyEmail from "@/components/CopyEmail";
import { site, services, process, skills } from "@/lib/site";
import { apps } from "@/lib/apps";
import { posts, readingTime } from "@/lib/posts";

export default function Home() {
  const latest = posts.slice(0, 3).map(({ body, ...p }) => ({ ...p, minutes: readingTime({ ...p, body }) }));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <HeroType lines={[site.firstName, site.lastName]} />
          <div className="hero-copy">
            <p className="hero-role">{site.role}</p>
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-light" href="#contact">
                Start a project
              </a>
              <Link className="btn btn-ghost-light" href="/blog">
                Read the blog
              </Link>
            </div>
          </div>
          <p className="hero-hint" aria-hidden="true">
            Move your cursor over my name
          </p>
        </div>
      </section>

      <section id="services" className="section wrap">
        <Reveal className="section-head">
          <h2 className="h2">What I can do for you</h2>
          <p className="lede">
            I work with startups, agencies and product teams who need a senior front-end developer
            without a long hiring process.
          </p>
        </Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} className="service" delay={i * 80}>
              <h3 className="h3">{s.title}</h3>
              <p>{s.body}</p>
              <p className="service-stack">{s.stack}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <AppsRail apps={apps} />

      <section className="section wrap split">
        <Reveal className="section-head sticky-head">
          <h2 className="h2">How a project runs</h2>
          <p className="lede">Four steps, no surprises. Most projects go from first call to launch in four to eight weeks.</p>
        </Reveal>
        <ProcessTimeline steps={process} />
      </section>

      <section className="section wrap split">
        <Reveal className="section-head">
          <h2 className="h2">Tools I use every day</h2>
          <p className="lede">
            I pick boring, proven tools for client work and save the experiments for my own apps.
          </p>
        </Reveal>
        <Reveal as="dl" className="skills">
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
          <h2 className="h2">From the blog</h2>
          <Link className="text-link" href="/blog">
            All posts
          </Link>
        </Reveal>
        <PostList posts={latest} />
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          <Reveal>
            <h2 className="contact-title">Have a project in mind?</h2>
            <p className="contact-lede">
              Tell me what you&rsquo;re building and when you need it. I reply within one working day.
            </p>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="hero-actions">
              <CopyEmail email={site.email} />
              {site.socials.map((s) => (
                <a key={s.label} className="btn btn-ghost-light" href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="contact-meta">{site.location}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
