import { ExperienceItem, ProjectItem, TechItem, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact me", href: "#contact" },
];

export const experienceItems: ExperienceItem[] = [
  {
    period: "Oct 2026 - Dec 2026",
    company: "Eko Open",
    role: "Backend Developer",
    type: "Remote · Contract",
    bullets: [
      "Architected multi-tenant staff management and RBAC in Laravel 13, Filament 5, and PostgreSQL with UUID identities, owner-protection guardrails, permission cache invalidation, and a hardened invitation lifecycle.",
      "Built the Unpaid Ticket Buyers operational queue in Filament 5 to recover failed and expired pending payments with buyer deduplication, active hold exclusions, formula-safe CSV exports, and queued follow-up emails.",
      "Hardened live ticketing checkout and transactional communications with UUID reservation fallbacks, minor-unit (kobo) precision on order totals, edition-timezone event derivation, and branded HTML email templates.",
      "Integrated and tenant-scoped the LaraZeus Sky CMS in the staff admin panel with role-based publishing controls, PostgreSQL runtime grants, and public newsroom rendering.",
      "Authored PHPUnit feature test suites covering multi-tenancy, role permissions, invitation flows, and ticketing/newsroom edge cases.",
    ],
  },
  {
    period: "Mar 2025 — Present",
    company: "Spent (SpentNow, Spent Business, Giftas, Boloso)",
    role: "Backend Developer",
    type: "Nigeria . Remote",
    bullets: [
      "Maintain and enhance backend systems powering live fintech platforms serving real users.",
      "Develop and ship features using Laravel, Inertia.js, and Filament.",
      "Optimize transaction-based systems for performance, reliability, and data integrity.",
      "Collaborate in Agile teams to deliver secure production updates.",
      "Support financial workflows across consumer and business-facing products.",
    ],
  },
  {
    period: "Oct 2023 — Dec 2025",
    company: "Aptiw Ltd (Clientforce)",
    role: "Full-Stack Developer",
    type: "Nigeria · Remote",
    bullets: [
      "Built and maintained SaaS applications using Laravel, Express.js, and GraphQL.",
      "Developed frontend interfaces using Next.js and Vue.js.",
      "Designed scalable REST and GraphQL APIs.",
      "Implemented authentication systems and role-based access control.",
      "Architected backend services supporting enterprise clients.",
    ],
  },
  {
    period: "Sept 2023 — Oct 2023",
    company: "HNG Internship",
    role: "Full-Stack Developer",
    type: "Remote · Internship",
    bullets: [
      "Designed database schemas and API specifications for collaborative projects.",
      "Built backend features using Laravel.",
      "Worked within an Agile team environment using Linear.",
      "Delivered production-ready features under tight deadlines.",
    ],
  },
  {
    period: "Dec 2022 — Apr 2023",
    company: "Internet Brands (HGM Team – The Car Connection)",
    role: "Full Stack Developer (Contract)",
    type: "USA · Remote",
    bullets: [
      "Developed and maintained enterprise web applications using Zend Framework and JavaScript.",
      "Contributed to production features and technical documentation.",
      "Collaborated with distributed engineering teams in a large-scale organization.",
      "Worked on high-traffic automotive platforms.",
    ],
  },
  {
    period: "Feb 2021 — Sept 2022",
    company: "New Devz",
    role: "Project Manager / Full Stack Developer",
    type: "Nigeria . Remote",
    bullets: [
      "Led delivery of 10+ web projects from conception to deployment.",
      "Built fintech applications integrating Paystack and Flutterwave payment systems.",
      "Developed backend microservices using ASP.NET Core.",
      "Mentored developers and managed Agile workflows.",
      "Oversaw architecture decisions and production releases.",
    ],
  },
];

export const techStack: TechItem[] = [
  { line: 1, name: "<Laravel />", color: "#ff4433" },
  { line: 2, name: "<PHP />", color: "#0885FD" },
  { line: 3, name: "<React.js />", color: "#61dafb" },
  { line: 4, name: "<Vue />", color: "#42b883" },
  { line: 5, name: "<Next.js />", color: "#C02FFF" },
  { line: 6, name: "<NestJS />", color: "#e0234e" },
  { line: 7, name: "<Node.js />", color: "#4ade80" },
  { line: 8, name: "<Express.js />", color: "#38bdf8" },
  { line: 9, name: "<GraphQL />" },
  { line: 10, name: "...and many more //" },
];

export const projectItems: ProjectItem[] = [
  {
    slug: "pixelforge-studio",
    title: "Pixelforge Studio",
    category: "Full-Stack / Billing",
    description:
      "AI image generation studio built with an immutable credit ledger, atomic balance holds, signed webhooks, and an operator billing reconciliation report.",
    highlights: [
      "Zero-float nanodollar accounting using bcmath and BigInt with atomic lockForUpdate balance holds.",
      "HMAC-SHA256 verified idempotent webhooks, monotonic state transitions, and rate-aware polling fallback.",
    ],
    techStack: ["Laravel 12", "Vue 3", "Inertia.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Ruthiejayjay/pixelforge-studio",
    liveUrl: "https://pixelforge-studio-production-htgqmq.laravel.cloud/",
  },
  {
    slug: "schemahub",
    title: "SchemaHub",
    category: "DevTools / GraphQL",
    description:
      "GraphQL schema registry, breaking-change gate, and API documentation platform structured as a pnpm monorepo with a dedicated schema-diff engine.",
    highlights: [
      "Shared @schemahub/schema-engine workspace package for AST comparison and breaking-change detection.",
      "NestJS and Apollo GraphQL API powered by Prisma, BullMQ background workers, Redis, and graphql-ws.",
    ],
    techStack: ["NestJS", "GraphQL", "Next.js", "Prisma", "BullMQ", "Redis"],
    githubUrl: "https://github.com/Ruthiejayjay/schemahub",
  },
  {
    slug: "lendloop",
    title: "LendLoop",
    category: "Full-Stack / Automation",
    description:
      "Neighborhood tool-lending board with date-range borrow approvals, strict server-side RBAC, and automated overdue reminders driven by self-hosted n8n workflows.",
    highlights: [
      "Real-time Convex backend with Clerk JWT authentication, ownership guards, and data-minimized public queries.",
      "Bidirectional HMAC-SHA256 signed n8n webhooks with replay protection and idempotent reminder tracking.",
    ],
    techStack: ["Next.js", "Convex", "Clerk", "TypeScript", "n8n", "Docker"],
    githubUrl: "https://github.com/Ruthiejayjay/lendloop",
  },
  {
    slug: "dead-and-injured",
    title: "Dead & Injured",
    category: "Real-Time / WebSockets",
    description:
      "Real-time multiplayer 4-digit code-breaking game supporting Solo practice, 2-player Duel and Race rooms, and 2-to-10 player Grand Prix tournaments.",
    highlights: [
      "Live room broadcasting over Laravel Reverb WebSockets and Echo with a 2-second HTTP polling fallback.",
      "Multi-service Docker Compose architecture coordinating PHP-FPM, Nginx, MySQL, Vite, and Reverb.",
    ],
    techStack: ["Laravel", "Vue 3", "Inertia.js", "Laravel Reverb", "MySQL", "Docker"],
    githubUrl: "https://github.com/Ruthiejayjay/dead-and-injured",
    liveUrl: "https://dead-and-injured-production-dsi7mp.laravel.cloud/"
  },
  {
    slug: "groweasy-csv-importer",
    title: "GrowEasy AI CSV Importer",
    category: "AI / Data Pipeline",
    description:
      "AI-powered CRM lead importer that maps arbitrary CSV exports into a normalized schema with instant client-side preview and row-level validation reporting.",
    highlights: [
      "Schema-constrained Gemini JSON extraction paired with independent server-side re-validation and Vitest tests.",
      "Batched processing with bounded concurrency, retry backoff, and per-batch failure isolation.",
    ],
    techStack: ["Next.js", "Express.js", "TypeScript", "Gemini API", "Vitest", "Docker"],
    githubUrl: "https://github.com/Ruthiejayjay/groweasy-csv-importer",
    liveUrl: "https://groweasy-csv-importer-vert-nine.vercel.app",
  },
  {
    slug: "lite-pay",
    title: "LitePay API",
    category: "Backend / Fintech",
    description:
      "Multi-currency fintech REST API with Sanctum token auth, Google OAuth, account-to-account transfers, email notifications, and interactive OpenAPI documentation.",
    highlights: [
      "Multi-currency accounts and balance-checked transfers with automated sender and receiver alerts.",
      "Full OpenAPI / Swagger specification generated via L5-Swagger alongside verified auth workflows.",
    ],
    techStack: ["Laravel 12", "PHP", "Sanctum", "Socialite", "OpenAPI", "REST"],
    githubUrl: "https://github.com/Ruthiejayjay/lite-pay",
  },
];
