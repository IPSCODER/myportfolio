// Your apps. Add a `url` when an app is live and set status to "Live".
export type AppItem = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: "Live" | "In progress" | "Planned";
  url?: string;
  repo?: string;
  color: string; // panel background
  ink: string; // panel text color
};

export const apps: AppItem[] = [
  {
    slug: "contrast-lab",
    name: "Contrast Lab",
    tagline: "Check color pairs against WCAG and get accessible alternatives.",
    description:
      "Paste two colors and see their contrast ratio for every text size. When a pair fails, Contrast Lab suggests the nearest shades that pass, so you keep your brand and your users.",
    stack: ["Next.js", "TypeScript", "OKLCH color math"],
    status: "In progress",
    color: "#C8C1FF",
    ink: "#0D1321",
  },
  {
    slug: "easing-studio",
    name: "Easing Studio",
    tagline: "Design animation curves visually and copy the CSS.",
    description:
      "Drag the handles of a cubic-bezier curve and preview it on real UI: a modal, a toast, a page transition. Export to CSS, Framer Motion or the Web Animations API.",
    stack: ["React", "Canvas", "Web Animations API"],
    status: "In progress",
    color: "#0D1321",
    ink: "#F4F6F9",
  },
  {
    slug: "snippetbox",
    name: "Snippetbox",
    tagline: "Save, tag and share code snippets with your team.",
    description:
      "A fast, keyboard-first snippet manager with syntax highlighting, full-text search and shareable links. Works offline and syncs when you are back online.",
    stack: ["Next.js", "PostgreSQL", "Service Workers"],
    status: "Planned",
    color: "#FFFFFF",
    ink: "#0D1321",
  },
  {
    slug: "invoice-desk",
    name: "Invoice Desk",
    tagline: "Simple invoicing for freelancers.",
    description:
      "Create a branded invoice in under a minute, track what has been paid and send polite reminders automatically. Built for people who would rather be coding.",
    stack: ["Next.js", "Prisma", "PDF rendering"],
    status: "Planned",
    color: "#DDE3EE",
    ink: "#0D1321",
  },
];
