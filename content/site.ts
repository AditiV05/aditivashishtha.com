type Figure = { label: string; value: string; detail: string };

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  status?: string;
  /** featured projects get the large card; the rest share a compact row */
  featured?: boolean;
  /** what the project is for, in one or two sentences: the card leads with it */
  problem: string;
  metric?: { value: string; label: string };
  /** the technical decisions worth asking about */
  decisions: string[];
  /** a11y Agent only: what a re-scan proves versus what needs a person */
  verification?: { automated: Figure[]; judgment: Figure[] };
  stack: string[];
  /** the one limitation shown for this project, stated once */
  note: { label: string; body: string };
  links: { label: string; href: string }[];
  shot?: { src: string; alt: string; wide?: boolean };
};

export const about = {
  heading: "Every project says what it doesn't do.",
  body: "The limitation sits on the card next to the stack, because that is the real state of the thing. A page that only lists what works is describing a good day.",
  example: {
    label: "limitation",
    text: "Every project card has one of these, in the same place, saying what the project doesn't do.",
  },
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
    featured: true,
    problem:
      "Automated accessibility fixes are easy to apply and hard to trust. A tool that writes a fix and then decides it worked is grading its own homework, so here a fix only counts once axe-core re-scans the page and the violation is gone.",
    metric: {
      value: "73–76%",
      label:
        "of axe-detected violations of four issue types resolved on four live sites, each confirmed by an axe re-scan",
    },
    decisions: [
      "axe-core owns detection and verification. The model only writes the content of a fix: which heading level, what alt text, which label.",
      "Contrast is fixed with WCAG maths and no model, as a control case. When it fails, the bug is in the harness, and it caught two of them.",
      "One retry with the axe error as feedback, then it fails honestly and reports the skip instead of counting it.",
    ],
    verification: {
      automated: [
        {
          label: "Tier 1 · headings, contrast",
          value: "17 / 28",
          detail: "Re-scan proves the violation is gone.",
        },
        {
          label: "Tier 2 · alt text, labels",
          value: "17 / 17",
          detail: "Re-scan proves the attribute exists, not that it's any good.",
        },
      ],
      judgment: [
        {
          label: "Tier 3 · alt-text quality",
          value: "73–87%",
          detail:
            "A vision-model judge catches lazy alt text but passed a logo described as a cat. A person still reads it.",
        },
        {
          label: "Skipped · hard contrast cases",
          value: "flagged",
          detail:
            "Light text on a mid-tone background needs a new background, which is a design call, so these are flagged rather than forced.",
        },
      ],
    },
    stack: ["Python", "Playwright", "axe-core", "GPT-4o-mini"],
    note: {
      label: "scope",
      body: "Fixes patch the rendered page, so they map cleanly to a source change only on static or server-rendered sites. It suggests diffs and never writes to a live site.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/AditiV05/a11y-agent" },
      {
        label: "Read the case study →",
        href: "/writing/a11y-agent-verification",
      },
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
    featured: true,
    problem:
      "Ask a question about a PDF and get an answer you can check: every answer cites the passages and page numbers it came from.",
    metric: {
      value: "27 / 27",
      label: "top-1 recall on a hand-labelled eval, tied with plain vector search",
    },
    decisions: [
      "Postgres full-text search and pgvector run side by side, and reciprocal rank fusion merges the two rankings before anything is cited.",
      "Built a 27-question eval with gold labels before trusting the design. Hybrid tied plain vector search, and the write-up says so.",
      "PDFs are byte-validated before parsing, and the API runs behind per-IP rate limits and a global daily cost cap.",
    ],
    stack: ["Next.js", "FastAPI", "Postgres + pgvector", "Langfuse"],
    note: {
      label: "trade-off",
      body: "Nothing is saved: one document at a time, no scanned PDFs, a 120 page ceiling. Answers come from retrieved passages, so it finds things better than it summarises them.",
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
      src: "/shots/documind-answer.webp",
      alt: "A question answered from an uploaded PDF, with the cited passages and their page numbers listed below",
    },
  },
  {
    slug: "familiar",
    title: "Familiar",
    blurb: "A publishing platform with the boring parts done properly.",
    status: "live",
    problem:
      "A full publishing platform: rich-text editor, infinite feed, threaded comments, likes, bookmarks, follows and notifications.",
    decisions: [
      "JWT sessions, Google OAuth with account linking, and single-use expiring tokens for verification and password reset.",
      "Notifications are isolated, so one failing never breaks the like or comment that triggered it.",
    ],
    stack: ["React", "Node", "Express", "MongoDB", "JWT", "Google OAuth"],
    note: {
      label: "would change",
      body: "Client-rendered, so shared links preview blank and search engines struggle. Server rendered next time.",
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
    problem:
      "Finding a good café in Jaipur without a new place with four five-star reviews outranking one with two hundred good ones.",
    metric: {
      value: "45",
      label: "Jaipur cafés, ranked from 44,717 reviews",
    },
    decisions: [
      "A Bayesian weighted score instead of a raw average.",
      "Natural-language search: GPT-4o-mini parses the query, and Gemini takes over when it fails.",
    ],
    stack: ["React 19", "Tailwind", "GPT-4o-mini", "Gemini"],
    note: {
      label: "data",
      body: "A frozen Zomato snapshot from two dates, so the list slowly goes out of date.",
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
    problem:
      "The official multi-page site for an international conference at Manipal University Jaipur, used by attendees and organisers.",
    decisions: [
      "Five sections with client-side routing, scroll-triggered animations and responsive carousels.",
    ],
    stack: ["React", "React Router", "AOS", "Swiper"],
    note: {
      label: "cost",
      body: "Content is hardcoded with no CMS, so every new speaker or moved date needs a developer.",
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
  resultsLabel?: string;
  results?: { label: string; value: number; lead?: boolean }[];
}[] = [
  {
    slug: "a11y-agent-verification",
    href: "/writing/a11y-agent-verification",
    date: "December 2026",
    title: "My accessibility agent isn't allowed to grade its own homework.",
    blurb:
      "How a11y Agent verifies its fixes in three tiers, what a green re-scan does and doesn't prove, and the higher score I threw away.",
    resultsLabel: "verification tier · 23 july run",
    results: [
      { label: "1 · proven", value: 61 },
      { label: "2 · present", value: 100 },
      { label: "3 · judged", value: 73, lead: true },
    ],
  },
  {
    slug: "hybrid-retrieval-eval",
    href: "/writing/hybrid-retrieval-eval",
    date: "September 2026",
    title: "I built hybrid retrieval, then measured it. It tied.",
    blurb:
      "A 27-question eval where hybrid search tied with plain vector search, and why the test set was the problem.",
    resultsLabel: "top-1 recall · 27 questions",
    results: [
      { label: "keyword only", value: 48 },
      { label: "vector only", value: 100 },
      { label: "hybrid (RRF)", value: 100, lead: true },
    ],
  },
];

export const writingNote = {
  label: "caveat",
  body: "I write these up when a measurement disagrees with what I expected. So far, twice.",
};
