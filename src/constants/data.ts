export const GITHUB_USERNAME = 'dev-malay';

export const NAVIGATION_LINKS = [
  { label: 'Experiences', href: '/#experience' },
  { label: 'Open Source', href: '/#open-source' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Blogs', href: '/blogs' },
];

export const SOCIAL_LINKS = [
  { label: 'github', icon: 'https://img.icons8.com/ios-filled/50/000000/github.png', href: 'https://github.com/dev-malay' },
  { label: 'linkedIn', icon: 'https://img.icons8.com/ios-filled/50/000000/linkedin.png', href: '#' },
  { label: 'mail', icon: 'https://img.icons8.com/ios-filled/50/000000/mail.png', href: 'mailto:malayworkz@gmail.com' },
];

export const EXPERIENCE_DATA = [
  {
    company: 'Prologiciel Consulting',
    role: 'Software Engineer',
    date: 'May 2026 - Present',
    sections: [
      {
        heading: 'Bol - Leidener digital book system',
        points: [
          'Built Journal Publisher backend APIs in C# with a TypeScript frontend for secure PDF publishing, Stripe payments, and encrypted .ldb downloads.',
          'Developed book-sampling algorithms across TXT, DOCX, ToC, HTML, and .ldb formats.',
          'Engineered .ldb distribution with auth codes, device binding, and access verification — books open only in BOL Browser.',
          'Contributed to the BOL Browser desktop app (C#, MySQL) with keyboard navigation, nested pages, and a 7-step InR workflow for device migration and book replacement.',
        ],
      },
      {
        heading: 'CELER - Health Care',
        points: [
          'Built route optimization with Google Maps integration; validated addresses across Florida hubs, lifting deliveries per shift by 20–30%.',
          'Fixed package idempotency in the driver app with barcode-based state management; deduplicated same-day multi-orders into single routes.',
          'Designed multi-tenant admin dashboard (Angular, TypeScript) for hubs, drivers, vehicles, routes, and billing with realtime asset tracking.',
        ],
      },
    ],
  },
  {
    company: 'Dione Apps',
    role: 'Backend Engineer',
    date: 'Dec 2025 - April 2026',
    sections: [
      {
        points: [
          'Built Instagram-like feed ranking on Qdrant Cloud embeddings with interaction-based scoring; optimized Node.js/Express backend with PostgreSQL and Redis.',
          'Engineered eShop feature turning social accounts into shops; product APIs on normalized schemas cutting query complexity by 40%.',
        ],
      },
    ],
  },
];

export const PROJECTS_DATA = [
  { 
    name: 'substrate', 
    tagline: 'distributed agent memory',
    desc: 'Distributed memory and retrieval system for AI agents with short-term plus vector memory, token-budgeted context assembly, knowledge graphs, Raft consensus across three nodes with a persistent log, and an Outcome Verification Layer that reweights memory from real-world results.',
    stack: 'Bun, TypeScript, Turborepo, SQLite, Redis, gRPC, Cosine Vectors',
    link: 'https://substrate-bay.vercel.app/',
    github: 'https://github.com/dev-malay/substrate',
    video: '/projects/substrate-clip.mp4',
    poster: '/projects/substrate-clip.jpg',
    status: 'Live'
  },
  { 
    name: 'proclus', 
    tagline: 'AI powered development environment',
    desc: 'Built an AI-powered prompt-to-app builder using Bun, TypeScript, and React, featuring agentic workflows, multi-LLM orchestration, automated retries, self-healing TypeScript validation, live previews, and snapshot-based recovery.',
    stack: 'TypeScript, Express, NeonDB, Redis, React, Drizzle',
    link: 'https://proclus.onrender.com/',
    github: 'https://github.com/dev-malay/proclus',
    video: '/projects/proclus-clip.mp4',
    poster: '/projects/proclus-clip.jpg',
    status: 'Live'
  },
  { 
    name: 'octane', 
    tagline: 'perpetuals futures exchange',
    desc: 'Perpetuals trading platform with an in-memory matching engine - limit/market orders, margin and liquidation engine, Binance-fed index prices over WebSockets, Redis Streams, Postgres persistence, and a realtime Hyperliquid-style trading.',
    stack: 'Bun, TypeScript, Express, Redis Streams, PostgreSQL, Prisma, React, WebSockets, Turborepo',
    link: 'https://octane-frontend-h2vz.vercel.app/',
    github: 'https://github.com/dev-malay/octane',
    video: '/projects/exchange-clip.mp4',
    poster: '/projects/exchange-clip.jpg',
    status: 'Live'
  },
  { 
    name: 'monarch', 
    tagline: 'the AI engineering field guide',
    desc: 'Curated AI engineering learning and discovery platform with structured roadmaps, a selective resource library, original field notes and comparisons, GitHub project discovery, videos, a student hub, and accounts for per-roadmap progress, bookmarks, and private collections.',
    stack: 'Next.js, TypeScript, React, Bun, Tailwind CSS, NeonDB, Drizzle',
    github: 'https://github.com/dev-malay/monarch',
    video: '/projects/monarch-clip.mp4',
    poster: '/projects/monarch-clip.jpg'
  },
];

export const PROJECT_CATEGORIES = ['All projects', 'Web projects', 'AI projects', 'Fun projects'];

export const SKILLS_DATA = [
  { label: 'JavaScript' },
  { label: 'TypeScript' },
  { label: 'Python' },
  { label: 'React' },
  { label: 'NextJs' },
  { label: 'Tailwind' },
  { label: 'shadcn/ui' },
  { label: 'Nodejs' },
  { label: 'Bun' },
  { label: 'Express' },
  { label: 'WebSockets' },
  { label: 'MongoDB' },
  { label: 'Postgres' },
  { label: 'MySQL' },
  { label: 'Redis' },
  { label: 'Prisma' },
  { label: 'Git' },
  { label: 'GitHub' },
  { label: 'Docker' },
  { label: 'AWS' },
  { label: 'Vercel' },
  { label: 'Render' },
  { label: 'OpenAI' },
  { label: 'Claude Code' },
  { label: 'Cursor' },
  { label: 'Codex' },
];

export const BLOGS_DATA = [
  {
    id: '1',
    slug: 'working-on-it',
    title: 'working on it',
    date: 'coming soon',
    content: ''
  },
];
