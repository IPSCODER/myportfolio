import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="h1">This page doesn&rsquo;t exist</h1>
        <p className="lede">The link may be old or mistyped. Try the blog or head back home.</p>
        <div className="hero-actions">
          <Link className="btn btn-ink" href="/">
            Go home
          </Link>
          <Link className="btn btn-ghost" href="/blog">
            Read the blog
          </Link>
        </div>
      </header>
    </div>
  );
}
