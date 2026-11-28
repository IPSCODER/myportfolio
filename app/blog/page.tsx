import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { posts, readingTime } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on front-end engineering, CSS, React, performance and the craft of building for the web.",
};

export default function BlogPage() {
  const list = posts.map(({ body, ...p }) => ({ ...p, minutes: readingTime({ ...p, body }) }));
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="h1">Blog</h1>
        <p className="lede">
          Notes from building for the web: CSS, React, performance, accessibility and the tools
          that make front-end work faster.
        </p>
      </header>
      <PostList posts={list} filter />
    </div>
  );
}
