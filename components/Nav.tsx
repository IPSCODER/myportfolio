"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import Arrow from "./Arrow";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#why", label: "About" },
  { href: "/apps", label: "Apps" },
  { href: "/blog", label: "Blog" },
  { href: "/#process", label: "Process" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "nav-open" : ""}`}>
      <div className="nav-inner wrap">
        <Link href="/" className="nav-logo" aria-label={`${site.name}, home`}>
          {site.firstName.toLowerCase()}
          <span className="nav-logo-dot" aria-hidden="true">
            .
          </span>
        </Link>
        <nav id="nav-menu" className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              aria-current={pathname === l.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a className="btn btn-ink nav-cta-mobile" href="/#contact" onClick={() => setOpen(false)}>
            Book a call <Arrow />
          </a>
        </nav>
        <a className="btn btn-ink btn-sm nav-cta" href="/#contact">
          Book a call <Arrow />
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
