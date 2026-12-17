import type { Experience, NavLink, Project, SkillCategory, SocialLink, StatItem } from "@/types";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteConfig = {
  name: "Faraz Hussain",
  siteName: "Faraz Hussain",
  description:
    "I'm Faraz Hussain, a full-stack software engineer building accessible web applications. Explore my projects, engineering articles, skills, and resume.",
  shortName: "FH",
  title: "Full-Stack Engineer",
  tagline:
    "I turn complex product ideas into responsive, accessible products that feel inevitable.",
  bio: "My work sits at the intersection of product thinking, design systems, and rigorous full-stack engineering. Every interaction is intentional, every component earns its place, and quality is treated as a feature.",
  aboutParagraphs: [
    "I care about the part of software people actually experience: clarity of information, speed of the response, and confidence created by thoughtful interaction design.",
    "My approach connects typed React and Next.js interfaces with Node.js and Python services, REST APIs, and SQL and NoSQL data systems. Accessibility, maintainability, and measured performance guide the work from browser to backend.",
    "I am Faraz Hussain, a full-stack software engineer building accessible web applications with React, Next.js, Node.js, and Python. This portfolio brings together my projects, engineering articles, skills, and resume, backed by typed components and automated quality checks.",
  ],
  location: "Pakistan · Available worldwide",
  email: "farazhussain5000@gmail.com",
  status: "Available for ambitious projects",
  url: configuredUrl ?? "http://localhost:3000",
  keywords: [
    "Software Engineer",
    "Full-Stack Engineer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "Python",
    "Django",
    "REST APIs",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Azure",
    "Design Systems",
    "Web Accessibility",
  ],
};

export const stats: StatItem[] = [
  {
    value: "19",
    label: "React runtime",
    description: "Modern server and client composition",
  },
  {
    value: "Strict",
    label: "Type safety",
    description: "Compiler-verified component contracts",
  },
  {
    value: "AA",
    label: "Accessibility target",
    description: "Contrast, keyboard, and motion-aware UX",
  },
  {
    value: "4",
    label: "Release gates",
    description: "Lint, types, tests, and production build",
  },
];

export const navLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#skills" },
  { label: "Work", href: "/#projects" },
  { label: "Approach", href: "/#experience" },
  { label: "Journal", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

const optionalSocialLinks: Array<SocialLink | undefined> = [
  process.env.NEXT_PUBLIC_GITHUB_URL
    ? {
        label: "GitHub",
        href: process.env.NEXT_PUBLIC_GITHUB_URL,
        icon: "github",
      }
    : undefined,
  process.env.NEXT_PUBLIC_LINKEDIN_URL
    ? {
        label: "LinkedIn",
        href: process.env.NEXT_PUBLIC_LINKEDIN_URL,
        icon: "linkedin",
      }
    : undefined,
  process.env.NEXT_PUBLIC_X_URL
    ? {
        label: "X",
        href: process.env.NEXT_PUBLIC_X_URL,
        icon: "twitter",
      }
    : undefined,
];

export const socialLinks: SocialLink[] = [
  ...optionalSocialLinks.filter((link): link is SocialLink => Boolean(link)),
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: "mail",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "C#" },
      { name: "Java" },
    ],
  },
  {
    category: "Frontend Engineering",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "HTML & CSS" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Node.js" },
      { name: "Django" },
      { name: "Flask" },
      { name: "FastAPI" },
      { name: "REST APIs" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Microsoft SQL Server" },
      { name: "SQLite" },
      { name: "MongoDB" },
    ],
  },
  {
    category: "Cloud & Developer Tools",
    items: [{ name: "Git" }, { name: "GitHub" }, { name: "AWS" }, { name: "Azure" }],
  },
];

export const projects: Project[] = [
  {
    id: "havenfield-real-estate",
    title: "Havenfield Real Estate",
    description:
      "Independent luxury real estate collection and publishing platform featuring property search, up-to-three home comparison, printable brochures, and an authenticated editorial studio.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma Postgres", "Vercel Blob"],
    category: "Full Stack",
    featured: true,
    demoUrl: "https://havenfieldre.vercel.app",
    githubUrl: "https://github.com/asteroidcrib729/havenfield-next-web-app",
    highlights: [
      "Full property discovery, comparison, and public studio tour isolated from private admin records and inquiry exports",
      "28 original architectural assets and 6 published journal stories managed with revisions and media-reference checks",
      "Recorded 3-run lab mobile median LCP improved from 2.92s to 2.13s alongside automated PostgreSQL and E2E gates",
    ],
  },
  {
    id: "digital-horizon-systems",
    title: "Digital Horizon Systems",
    description:
      "Corporate marketing platform and private editorial CMS supporting multimedia project showcases, currency-aware inquiry delivery, and opt-out-aware analytics.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Chakra UI", "Prisma Postgres", "Better Auth"],
    category: "Full Stack",
    featured: true,
    demoUrl: "https://digitalhorizonsystems.vercel.app",
    githubUrl: "https://github.com/asteroidcrib729/dhs-next-web-app",
    highlights: [
      "Better Auth editorial studio with draft/published snapshot isolation, HTTP 409 version locking, and revision history",
      "PostgreSQL WebP media storage, automatic slug redirects, dynamic sitemap, and escaped BlogPosting JSON-LD",
      "PKR/USD contact intake persisted in PostgreSQL with Resend notifications and cross-tab analytics opt-out controls",
    ],
  },
  {
    id: "catanova-lms",
    title: "CataNova Library Management System",
    description:
      "Connected library workspace pairing a Python 3.14 FastAPI backend and CLI with a Next.js 16 React Compiler dashboard backed by PostgreSQL.",
    tags: ["Python 3.14", "FastAPI", "Next.js 16", "TypeScript", "PostgreSQL", "OpenAPI"],
    category: "Full Stack",
    featured: true,
    demoUrl: "https://catanova.vercel.app",
    githubUrl: "https://github.com/asteroidcrib729/catanova-lms",
    highlights: [
      "Contract-first workflow validating backend OpenAPI definitions against typed openapi-fetch client bindings in CI",
      "HttpOnly session cookies, CSRF header tokens, and Idempotency-Key enforcement across mutation routes",
      "Bounded Psycopg connection pool (0-5 connections) powering catalog, circulation, finance, and analytics modules",
    ],
  },
  {
    id: "eight-x-life-redesign",
    title: "8x.life Editorial Redesign",
    description:
      "Candidate-first engineering redesign of 8x.life built over a 4-column architectural grid to clarify Core Team roles and interactive builder signals.",
    tags: ["Next.js 16", "React", "TypeScript", "Tailwind CSS 4", "Prisma 7", "Rough.js"],
    category: "Frontend",
    featured: true,
    demoUrl: "https://8x-life-faraz.vercel.app",
    githubUrl: "https://github.com/asteroidcrib729/8x-life-redesign",
    highlights: [
      "100% native scrolling without scroll-jacking, paired with GPU-only transitions and reduced-motion safeguards",
      "PostgreSQL + Prisma 7 persistence for Vertical showcases, CoreRole filtering, and CandidateSignal self-checks",
      "Touch-first horizontal snap strips and full-screen menu navigation engineered to resolve mobile fold clipping",
    ],
  },
  {
    id: "weather-glint",
    title: "Weather Glint",
    description:
      "Keyless public weather application delivering real-time conditions, 24-hour forecasts, 12-hour trend charts, and 7-day outlooks from MET Norway and Open-Meteo.",
    tags: ["Next.js", "FastAPI", "Python 3.14", "TypeScript", "Tailwind CSS", "MET Norway"],
    category: "Full Stack",
    featured: false,
    demoUrl: "https://weather-glint.vercel.app",
    githubUrl: "https://github.com/asteroidcrib729/weather-glint",
    highlights: [
      "FastAPI proxy layer implementing httpx lifespan pooling, in-flight request coalescing, and If-Modified-Since caching",
      "Privacy-preserving POST location queries so coordinates and search text never appear in browser history URLs",
      "Instant client C/F unit conversion and stale-data preservation when an upstream forecast refresh fails",
    ],
  },
  {
    id: "smart-road-vision-system",
    title: "Smart Road Vision System (SRVS V4)",
    description:
      "Final Year Project computer-vision traffic enforcement platform detecting missing helmets, unpermitted rickshaws, and unreadable plates with live telemetry.",
    tags: ["Python 3.12", "FastAPI", "YOLOv8", "PaddleOCR", "Next.js", "Docker CUDA"],
    category: "AI / Systems",
    featured: true,
    githubUrl: "https://github.com/asteroidcrib729/smart-road-vision-system",
    highlights: [
      "Asynchronous dual-stream pipeline integrating YOLOv8, DeepOCSORT tracking, TransReID, Real-ESRGAN, and PaddleOCR",
      "Server-Sent Events (SSE) publisher streaming SQLite logs to a Next.js split-slider dashboard with offline simulation",
      "Containerized GPU inference deployment profile targeting AWS EC2 G5 instances with NVIDIA Container Toolkit",
    ],
  },
  {
    id: "job-finder-engine",
    title: "Job Finder Engine",
    description:
      "Scheduled Python automation pipeline collecting graduate software roles across LinkedIn, Indeed, Google Jobs, Rozee.pk, and remote feeds with Discord digests.",
    tags: ["Python 3.14", "GitHub Actions", "Matcher 2.1", "Discord Webhooks", "uv"],
    category: "AI / Systems",
    featured: false,
    githubUrl: "https://github.com/asteroidcrib729/job-finder-app",
    highlights: [
      "Runs every 3 hours in GitHub Actions with canonical URL deduplication, 31-day SerpApi credit guards, and .bak recovery",
      "Deterministic Matcher 2.1 rule engine separating internship evidence from stretch roles and incompatible listings",
      "Verified by 152 offline unit tests, 54/54 synthetic benchmark cases passing, Ruff, Pyrefly, and CodeQL",
    ],
  },
  {
    id: "urban-aqi-prediction",
    title: "Pakistan Urban AQI & Smog Forecasting",
    description:
      "End-to-end environmental forecasting workflow predicting next-day (t+1) PM2.5 concentrations and winter smog episodes across 30 Pakistani cities.",
    tags: ["Python 3.14", "scikit-learn", "Open-Meteo CAMS", "ERA5", "Folium"],
    category: "AI / Systems",
    featured: false,
    githubUrl: "https://github.com/asteroidcrib729/urban-aqi-prediction",
    highlights: [
      "Curated 47,190 daily pollutant and weather rows across 29 columns and 88 leak-free city-grouped lag/rolling features",
      "Holdout test performance reached R2 0.7723 (RMSE 13.35) for PM2.5 and ROC-AUC 0.9372 / PR-AUC 0.8598 for smog alerts",
      "Includes interactive 30-city Folium risk mapping and automated unittest regression checks for dataset invariants",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "practice-product-thinking",
    role: "Start with the product signal",
    company: "01 · Product thinking",
    period: "Clarity before complexity",
    description: [
      "Define the audience, the decision they need to make, and the evidence the interface must provide.",
      "Shape content hierarchy and interaction flow before committing to decorative treatments.",
    ],
    technologies: ["Information Architecture", "UX Strategy", "Content Design"],
  },
  {
    id: "practice-system-design",
    role: "Build the product as a system",
    company: "02 · Full-stack architecture",
    period: "Composable by default",
    description: [
      "Create durable component and service contracts instead of one-off implementation paths.",
      "Keep server and client boundaries explicit, and introduce state only where the product requires it.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "API Design"],
  },
  {
    id: "practice-verification",
    role: "Verify the experience, not just the build",
    company: "03 · Quality engineering",
    period: "Evidence over assumption",
    description: [
      "Test keyboard behavior, motion preferences, responsive layouts, content integrity, and failure states.",
      "Treat linting, strict types, component tests, and production compilation as a single release gate.",
    ],
    technologies: ["Accessibility", "Vitest", "Testing Library", "CI"],
  },
];
