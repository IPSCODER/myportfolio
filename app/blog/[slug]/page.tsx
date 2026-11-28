import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Inline from "@/components/Inline";
import { formatDate, getPost, posts, readingTime } from "@/lib/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt.replace(/`/g, ""),
    openGraph: { type: "article", title: post.title, publishedTime: post.date },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === slug);
  const next = posts[index + 1] ?? posts[0];

  return (
    <article className="article">
      <div className="progress" aria-hidden="true" />
      <header className="article-head wrap">
        <Link href="/blog" className="text-link back-link">
          Back to all posts
        </Link>
        <h1 className="article-title">{post.title}</h1>
        <p className="article-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{readingTime(post)} min read</span>
          <span>{post.tags.join(", ")}</span>
        </p>
      </header>

      <div className="prose wrap">
        {post.body.map((b, i) => {
          switch (b.type) {
            case "p":
              return (
                <p key={i}>
                  <Inline text={b.text} />
                </p>
              );
            case "h2":
              return <h2 key={i}>{b.text}</h2>;
            case "h3":
              return <h3 key={i}>{b.text}</h3>;
            case "list":
              return (
                <ul key={i}>
                  {b.items.map((it, j) => (
                    <li key={j}>
                      <Inline text={it} />
                    </li>
                  ))}
                </ul>
              );
            case "code":
              return (
                <figure key={i} className="code">
                  <figcaption>{b.lang}</figcaption>
                  <pre>
                    <code>{b.code}</code>
                  </pre>
                </figure>
              );
            case "quote":
              return (
                <blockquote key={i}>
                  <Inline text={b.text} />
                </blockquote>
              );
          }
        })}

        <aside className="article-cta">
          <p>
            Need a front-end developer who thinks this way about your product? I&rsquo;m available for
            freelance work.
          </p>
          <a className="btn btn-ink" href={`mailto:${site.email}`}>
            Email me about your project
          </a>
        </aside>

        {next && next.slug !== post.slug && (
          <Link href={`/blog/${next.slug}`} className="next-post">
            <span className="muted">Next post</span>
            <span className="next-title">{next.title}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
