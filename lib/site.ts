// Edit this file to change your personal details across the whole site.
export const site = {
  name: "Pravin Sawant",
  firstName: "Pravin",
  lastName: "Sawant",
  role: "Senior front-end developer",
  years: 5,
  experience: "5+ years",
  intro:
    "I design and build fast, accessible web apps with React, Next.js and TypeScript — from the first Figma frame to production. Currently taking on freelance projects.",
  location: "India, working with clients worldwide",
  email: "psawant0015@gmail.com", // TODO: replace with your real email
  url: "https://pravinsawant.in", // TODO: replace with your domain
  socials: [
    { label: "GitHub", href: "https://github.com/IPSCODER" }, // TODO: add your profile URLs
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pravin-sawant-dev/" },
    { label: "X", href: "https://x.com/pravin25sawant" },
  ],
};

// Words on the two crossed scrolling ribbons under the hero.
export const highlights = {
  services: ["Web Apps", "Design Systems", "Performance Audits", "Full-stack Features"],
  facts: ["5+ Years of Experience", "React · Next.js · TypeScript", "Freelance Worldwide"],
};

// `word` is the big scroll-lit word in the "What I build" section.
export const services = [
  {
    word: "Web Apps",
    title: "Front-end builds",
    body: "Production React and Next.js apps built from your designs: responsive, accessible, typed end to end and easy for your team to extend.",
    stack: "React, Next.js, TypeScript, Tailwind",
  },
  {
    word: "Audits",
    title: "Performance and accessibility audits",
    body: "A clear report on what slows your site down or locks users out, ranked by impact, plus the fixes shipped as pull requests.",
    stack: "Core Web Vitals, Lighthouse, WCAG 2.2",
  },
  {
    word: "Design Systems",
    title: "Design systems",
    body: "Component libraries with tokens, documentation and tests, so designers and developers stop rebuilding the same button.",
    stack: "Storybook, Radix, CSS variables",
  },
  {
    word: "Full-stack",
    title: "Full-stack features",
    body: "When the front end needs a back end: APIs, auth, databases and deployment, kept simple and well documented.",
    stack: "Node.js, PostgreSQL, Prisma, Vercel",
  },
];

export const process = [
  {
    title: "Discovery call",
    body: "We talk through your goals, users and deadline. You get a written scope and a fixed quote within two days.",
  },
  {
    title: "Plan and prototype",
    body: "I map the screens and data, then build a clickable prototype so we agree on how it feels before the real build starts.",
  },
  {
    title: "Build in the open",
    body: "Weekly demos on a live preview link. You see progress as it happens and can change direction early.",
  },
  {
    title: "Launch and hand over",
    body: "Deployment, monitoring and documentation. Your team gets a codebase they can own, plus 30 days of support.",
  },
];

export const skills = [
  { group: "Languages", items: "TypeScript, JavaScript, HTML, CSS, SQL" },
  { group: "Front end", items: "React, Next.js, Redux, TanStack Query, Tailwind, Framer Motion" },
  { group: "Back end", items: "Node.js, Express, REST, GraphQL, PostgreSQL, MongoDB" },
  { group: "Quality", items: "Jest, Vitest, Playwright, Testing Library, Storybook" },
  { group: "Tooling", items: "Git, Vite, Turbopack, Docker, GitHub Actions, Vercel" },
];
