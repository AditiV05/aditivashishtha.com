export type Project = {
  slug: string;
  title: string;
  blurb: string;
  status?: string;
  stack: string[];
  body: string[];
  note: { label: string; body: string };
  links: { label: string; href: string }[];
  shot?: { src: string; alt: string; wide?: boolean };
  metric?: { value: string; label: string };
};

export const about = {
  heading: "Every project says what it doesn't do.",
  body: "The limitation sits on the card next to the stack, because that is the real state of the thing. A page that only lists what works is describing a good day.",
  examples: [
    {
      source: "a11y Agent",
      text: "73 to 76% is the share of axe-detected violations of the four targeted types. It is not a claim about the whole page.",
    },
    {
      source: "Familiar",
      text: "Built as a client-rendered SPA, so shared article links preview blank and Google struggles to index it. Wrong architecture for a publishing platform.",
    },
  ],
  counts: [
    { n: "5", label: "projects, built solo" },
    { n: "4", label: "live in production" },
    { n: "1", label: "open source, MIT" },
  ],
  ship: [
    "axe-core verifies every fix, so the model never grades its own work",
    "Per-IP rate limits and a global daily cost cap on the LLM endpoints",
    "Uploads are ephemeral and auto-delete after 30 minutes",
    "Auth replies identically whether or not the account exists",
  ],
  hello: {
    eyebrow: "hello",
    name: "Hi, I'm Aditi Vashishtha.",
    line: "I build alone, which means I break things alone too. That's mostly how I've learned anything.",
    portrait: {
      src: "/halo.webp",
      alt: "Pixel-art portrait of Aditi Vashishtha",
    },
  },
};

export const projects: Project[] = [
  {
    slug: "a11y-agent",
    title: "a11y Agent",
    blurb:
      "An accessibility agent that isn't allowed to grade its own homework.",
    metric: {
      value: "73–76%",
      label: "of axe-detected violations fixed and re-verified, across four live sites",
    },
    stack: ["Python", "Playwright", "axe-core", "GPT-4o-mini"],
    body: [
      "Scans a live page, proposes a context-aware fix for one of four issue types, applies it, re-scans to confirm the violation actually cleared, and retries once with the axe error as feedback before failing honestly.",
      "The model only makes judgment calls. axe-core owns detection and verification. Deterministic contrast fixes sit in the pipeline as a control case, and they caught two real bugs I would otherwise have shipped.",
    ],
    note: {
      label: "denominator",
      body: "73 to 76% is the share of axe-detected violations of the four supported types, across four live sites. Light text on a mid-tone background can't be fixed by changing text colour alone, so those get skipped rather than quietly counted as passes.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/AditiV05/a11y-agent" },
    ],
    shot: {
      src: "/shots/a11y-agent-2.webp",
      alt: "The agent's HTML report, showing resolution rates split across three verification tiers",
    },
  },
  {
    slug: "documind",
    title: "DocuMind",
    blurb: "Document Q&A that has to survive two retrievers before it answers.",
    status: "live",
    metric: {
      value: "27 / 27",
      label: "top-1 recall on a hand-labelled eval, tied with plain vector search",
    },
    stack: ["Next.js", "FastAPI", "Postgres + pgvector", "Langfuse"],
    body: [
      "Postgres full-text search and pgvector run side by side, and reciprocal rank fusion merges the two rankings. A passage has to place well on keyword match and on semantic similarity before it gets cited.",
      "The unglamorous half: PDFs are byte-validated before parsing, requests are rate limited per IP, there's a global daily cost cap so a bad day can't become a bad bill, and uploads delete themselves after thirty minutes.",
    ],
    note: {
      label: "trade-off",
      body: "Nothing is saved. One document at a time, no scanned PDFs, 120 page ceiling. Answers come from retrieved passages rather than the whole file, so it finds things better than it summarises them.",
    },
    links: [
      { label: "Live", href: "https://documind-web-mu.vercel.app" },
      { label: "Web", href: "https://github.com/AditiV05/documind-web" },
      { label: "API", href: "https://github.com/AditiV05/documind-api" },
      {
        label: "Read the retrieval eval →",
        href: "/writing/hybrid-retrieval-eval",
      },
    ],
    shot: {
      src: "/shots/documind.webp",
      alt: "The DocuMind home screen: a drop zone to upload a PDF of up to 10 MB and 120 pages, with a note that documents are deleted after 30 minutes",
    },
  },
  {
    slug: "familiar",
    title: "Familiar",
    blurb: "A publishing platform with the boring parts done properly.",
    status: "live",
    stack: [
      "React",
      "Vite",
      "Node",
      "Express",
      "MongoDB",
      "JWT",
      "Google OAuth",
    ],
    body: [
      "Rich-text editor, infinite feed, threaded comments, likes, bookmarks, follows and in-app notifications. Frontend, backend and deployment, all mine.",
      "The auth surface is the part I'd point at: JWT sessions, Google OAuth with account linking, and single-use expiring tokens for email verification and password reset. Notifications are isolated on purpose, so one failing never breaks the like or comment that triggered it.",
    ],
    note: {
      label: "would change",
      body: "Built as a client-rendered SPA, so shared article links preview blank and Google struggles to index it. Wrong architecture for a publishing platform. Server rendered next time.",
    },
    links: [
      { label: "Live", href: "https://familiar-blog.vercel.app" },
      { label: "GitHub", href: "https://github.com/AditiV05/Familiar" },
    ],
    shot: {
      src: "/shots/familiar-feed.webp",
      alt: "The Familiar home feed in dark mode, with recent essays, their cover images and a trending sidebar",
    },
  },
  {
    slug: "cafe-Finder",
    title: "Café Scrapbook",
    blurb: "Cafe discovery for Jaipur, ranked so new places can't game it.",
    status: "live",
    metric: {
      value: "45",
      label: "Jaipur cafés, ranked from 44,717 reviews",
    },
    stack: ["React 19", "Vite", "Tailwind", "GPT-4o-mini", "Gemini fallback"],
    body: [
      "45 Jaipur cafes drawn from a public Zomato dataset, with natural language search. GPT-4o-mini parses the query, Gemini takes over when it doesn't.",
      "Ranking is a Bayesian weighted score rather than a raw average, so a cafe with four five-star reviews doesn't outrank one with two hundred good ones. Hand-built scrapbook interface, designed and deployed solo.",
    ],
    note: {
      label: "two vintages",
      body: "All Zomato, but through two doors. 40 rows from a Kaggle dump, 5 transcribed from live pages much later. Same source, different timestamps, both frozen on arrival. The list isn't wrong, it just gets quietly incomplete.",
    },
    links: [
      { label: "Live", href: "https://cafe-scrapbook.vercel.app" },
      { label: "GitHub", href: "https://github.com/AditiV05/cafe-scrapbook" },
    ],
    shot: {
      src: "/shots/cafe-scrapbook.webp",
      alt: "The Jaipur cafe scrapbook: natural language search, area, type and budget filters, and ranked cafe cards pinned to the page",
    },
  },
  {
    slug: "asci-2026",
    title: "ASCI 2026",
    blurb: "The official site for an international academic conference.",
    status: "live",
    stack: ["React", "Vite", "React Router", "AOS", "Swiper"],
    body: [
      "Multi-page site for a conference at Manipal University Jaipur, with scroll-triggered animations and responsive carousels, serving attendees and organisers.",
    ],
    note: {
      label: "cost",
      body: "Content is hardcoded, no CMS. Every new speaker or moved date is a code edit and a redeploy, which only works while someone technical is attached to the project.",
    },
    links: [
      { label: "asciconference.in", href: "https://asciconference.in" },
      { label: "GitHub", href: "https://github.com/AditiV05/ASCI-aditi" },
    ],
    shot: {
      src: "/shots/asci-home.webp",
      wide: true,
      alt: "The conference homepage, with navigation across five sections and the hero showing dates and venue",
    },
  },
];

export const experience = {
  period: "June — October 2026",
  role: "Software engineering intern",
  org: "Indraprastha Power Generation & Pragati Power Corporation",
  meta: "Govt. of NCT Delhi · IT department",
  body: [
    "Maintained and shipped features on the company's live internal web portals, frontend and backend, for a power utility that serves Delhi.",
    "Was directly accountable to the IT department for uptime, functionality and production stability of systems people use to do their jobs.",
  ],
  note: {
    label: "context",
    body: "Government infrastructure, so the constraint isn't move fast. It's don't break the thing that's already working.",
  },
};

export const toolkit = [
  {
    group: "languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
  },
  { group: "frontend", items: ["React", "Next.js", "Tailwind", "Vite"] },
  {
    group: "backend",
    items: ["FastAPI", "Node", "Express", "SSE", "JWT", "OAuth 2.0"],
  },
  {
    group: "data",
    items: ["PostgreSQL", "pgvector / HNSW", "MongoDB", "Supabase", "MySQL"],
  },
  {
    group: "ai & retrieval",
    items: [
      "RAG",
      "hybrid retrieval",
      "RRF",
      "OpenAI API",
      "Gemini",
      "Langfuse",
    ],
  },
  {
    group: "tools",
    items: ["Git", "Playwright", "axe-core", "Vercel", "Railway", "Render"],
  },
];

export const writing: {
  slug: string;
  href: string;
  date: string;
  title: string;
  blurb: string;
  results?: { label: string; value: number; lead?: boolean }[];
}[] = [
  {
    slug: "hybrid-retrieval-eval",
    href: "/writing/hybrid-retrieval-eval",
    date: "September 2026",
    title: "I built hybrid retrieval, then measured it. It tied.",
    blurb:
      "A 27-question eval where hybrid search tied with plain vector search, and why the test set was the problem.",
    results: [
      { label: "keyword only", value: 48 },
      { label: "vector only", value: 100 },
      { label: "hybrid (RRF)", value: 100, lead: true },
    ],
  },
];

export const writingNote = {
  label: "caveat",
  body: "One post. I write these up when a measurement contradicts what I expected, which so far has happened once.",
};
