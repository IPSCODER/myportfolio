"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatDate, type Post } from "@/lib/posts";
import Inline from "./Inline";

type Item = Pick<Post, "slug" | "title" | "excerpt" | "date" | "tags"> & { minutes: number };

export default function PostList({ posts, filter = false }: { posts: Item[]; filter?: boolean }) {
  const tags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts]);
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <div>
      {filter && (
        <div className="tags" role="group" aria-label="Filter posts by topic">
          <button className="tag" aria-pressed={tag === null} onClick={() => setTag(null)}>
            All posts
          </button>
          {tags.map((t) => (
            <button key={t} className="tag" aria-pressed={tag === t} onClick={() => setTag(t)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <ul className="posts">
        {shown.map((p) => (
          <li key={p.slug} className="post-row">
            <Link href={`/blog/${p.slug}`} className="post-link">
              <span className="post-date">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span>{p.minutes} min read</span>
              </span>
              <span className="post-main">
                <span className="post-title">{p.title}</span>
                <span className="post-excerpt">
                  <Inline text={p.excerpt} />
                </span>
              </span>
              <span className="post-tags">{p.tags.join(", ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
