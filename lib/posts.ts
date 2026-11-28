// Blog posts. To add a post, copy one object below and change its fields.
// Block types: p, h2, h3, list, code, quote. Wrap inline code in `backticks`.
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "scroll-driven-animations-css",
    title: "Scroll-driven animations with nothing but CSS",
    excerpt:
      "The `animation-timeline` property lets you tie any keyframe animation to scroll position, without a single scroll listener. Here is how to use it safely today.",
    date: "2026-11-20",
    tags: ["CSS", "Animation", "Performance"],
    body: [
      {
        type: "p",
        text: "For years, scroll-linked effects meant a `scroll` event listener, a `requestAnimationFrame` loop and a lot of care to avoid layout thrashing. Scroll-driven animations move that work into the browser: you write normal `@keyframes`, then tell the browser that the animation's progress comes from scrolling instead of time.",
      },
      { type: "h2", text: "Two kinds of timeline" },
      {
        type: "list",
        items: [
          "`scroll()` follows the scroll position of a container, from top to bottom. A reading-progress bar is the classic example.",
          "`view()` follows an element as it travels through the viewport. Use it for reveals, parallax and anything that reacts to an element entering the screen.",
        ],
      },
      { type: "h2", text: "A reading-progress bar in six lines" },
      {
        type: "code",
        lang: "css",
        code: `.progress {
  position: fixed; inset: 0 0 auto 0; height: 3px;
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(root);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }`,
      },
      {
        type: "p",
        text: "Because the animation only touches `transform`, it runs on the compositor and stays smooth even when the main thread is busy.",
      },
      { type: "h2", text: "Reveal elements as they enter" },
      {
        type: "code",
        lang: "css",
        code: `.card {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
@keyframes reveal {
  from { opacity: 0; translate: 0 2rem; }
  to   { opacity: 1; translate: 0 0; }
}`,
      },
      {
        type: "p",
        text: "`animation-range` decides which slice of the element's journey drives the animation. `entry 0% cover 30%` means: start when the element first peeks in, finish when it is about a third of the way up the screen.",
      },
      { type: "h2", text: "Ship it as progressive enhancement" },
      {
        type: "p",
        text: "Not every browser supports scroll timelines yet, so wrap them in a feature query and respect users who have asked for less motion. Everyone gets the content; supporting browsers get the motion.",
      },
      {
        type: "code",
        lang: "css",
        code: `@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .card { /* animation rules here */ }
  }
}`,
      },
      {
        type: "quote",
        text: "The best scroll animation is one that explains the page. If it only decorates, cut it.",
      },
    ],
  },
  {
    slug: "react-server-components-mental-model",
    title: "A practical mental model for React Server Components",
    excerpt:
      "Stop thinking about server versus client as two apps. Think of one component tree with a boundary you place deliberately.",
    date: "2026-11-08",
    tags: ["React", "Next.js", "Architecture"],
    body: [
      {
        type: "p",
        text: "Most confusion about Server Components comes from treating them as a new kind of server-side rendering. They are better understood as a way to split one component tree across two environments, with the split decided by you.",
      },
      { type: "h2", text: "The rule of thumb" },
      {
        type: "list",
        items: [
          "Server Components fetch data and render markup. They never ship their code to the browser.",
          "Client Components handle state, effects and event handlers. Mark them with `\"use client\"`.",
          "Everything a Client Component imports becomes client code too, so keep the boundary low in the tree.",
        ],
      },
      { type: "h2", text: "Push interactivity to the leaves" },
      {
        type: "p",
        text: "A product page does not need to be a Client Component because it has one Add to cart button. Keep the page on the server, and make only the button a client island.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// app/product/[id]/page.tsx (Server Component)
export default async function Page({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const product = await getProduct(id);
  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <AddToCart id={product.id} /> {/* the only client code */}
    </article>
  );
}`,
      },
      { type: "h2", text: "Pass server output into client components" },
      {
        type: "p",
        text: "Client Components can receive Server Components as `children`. That lets an interactive wrapper, like a tab panel or a modal, hold content that was rendered on the server and never hydrated.",
      },
      { type: "h2", text: "What this buys you" },
      {
        type: "p",
        text: "Smaller bundles, data fetching next to the component that needs it, and secrets that cannot leak to the browser. The cost is that you have to think about where the boundary sits. Once you do it on purpose, it becomes the most useful architectural decision in the app.",
      },
    ],
  },
  {
    slug: "what-actually-moves-inp",
    title: "Core Web Vitals: what actually moves INP",
    excerpt:
      "Interaction to Next Paint punishes slow event handlers. These are the fixes that made the biggest difference on real projects.",
    date: "2026-10-27",
    tags: ["Performance", "JavaScript"],
    body: [
      {
        type: "p",
        text: "INP measures how long the page takes to visibly respond after a user clicks, taps or types. A good score is under 200 milliseconds at the 75th percentile. The causes are almost always the same: too much JavaScript running at the wrong moment.",
      },
      { type: "h2", text: "1. Yield before heavy work" },
      {
        type: "p",
        text: "Paint the immediate feedback first, then do the expensive part. `scheduler.yield()` hands control back to the browser so it can render the pressed state before your handler continues.",
      },
      {
        type: "code",
        lang: "ts",
        code: `button.addEventListener("click", async () => {
  button.dataset.loading = "true";   // visible feedback
  await scheduler.yield();           // let the browser paint
  runExpensiveFilter();              // then do the work
});`,
      },
      { type: "h2", text: "2. Mark non-urgent React updates" },
      {
        type: "p",
        text: "Typing into a search box should update the input instantly, while the filtered list can wait. Wrap the slow update in `startTransition` or read the value through `useDeferredValue`.",
      },
      { type: "h2", text: "3. Ship less JavaScript" },
      {
        type: "list",
        items: [
          "Audit third-party scripts. Chat widgets and tag managers are frequent offenders.",
          "Move static UI to Server Components so it never hydrates.",
          "Lazy-load anything below the fold that is interactive.",
        ],
      },
      { type: "h2", text: "4. Measure in the field" },
      {
        type: "p",
        text: "Lab tools miss the slow phones your real users carry. Collect INP with the `web-vitals` library and look at which interactions are slow, not only the overall score.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}

export function readingTime(post: Post) {
  const words = post.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : b.code))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
