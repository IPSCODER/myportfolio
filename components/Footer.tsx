import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-name">{site.name}</p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/apps">Apps</Link>
          <Link href="/blog">Blog</Link>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
        <p className="footer-note">Designed and built by me with Next.js. No templates.</p>
      </div>
    </footer>
  );
}
