# Faraz Hussain - Portfolio & Engineering Workspace

**[Live Portfolio](https://faraz-hussain-portfolio.vercel.app)** · [Resume (`/resume`)](https://faraz-hussain-portfolio.vercel.app/resume) · [Engineering Journal (`/blog`)](https://faraz-hussain-portfolio.vercel.app/blog) · [Quality Evidence (`/quality`)](https://faraz-hussain-portfolio.vercel.app/quality)

[![Quality Gate](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/quality.yml)
[![Dependency Security](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/security.yml)
[![CodeQL](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/asteroidcrib729/portfolio-next-web-app/actions/workflows/codeql.yml)

Personal software engineering portfolio for **Faraz Hussain**, built with **Next.js 16 (App Router & Turbopack), React 19 (React Compiler), strict TypeScript, Tailwind CSS 4, Motion, Prisma Postgres, Resend, Playwright, and Vitest**.

## Interface Previews

|                                            Light Theme (Desktop)                                            |                                            Dark Theme (Desktop)                                             |
| :---------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------: |
|         ![Portfolio home page in light theme](development-plans/screenshots/home-desktop-light.png)         |          ![Portfolio home page in dark theme](development-plans/screenshots/home-desktop-dark.png)          |
|                                   **Shipped Work Showcase (`#projects`)**                                   |                                      **HTML + PDF Resume (`/resume`)**                                      |
| ![Shipped projects section with category filters](development-plans/screenshots/projects-desktop-light.png) | ![Accessible HTML resume and PDF download controls](development-plans/screenshots/resume-desktop-light.png) |

## Shipped Projects Highlighted

| Project                                                                                     | Stack                                                                      | Scope                                                                       | Links                                                                     |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **[Havenfield Real Estate](https://github.com/asteroidcrib729/havenfield-next-web-app)**    | Next.js, React, TypeScript, Tailwind CSS, Prisma Postgres, Vercel Blob     | Property discovery, home comparison, printable brochures, and editorial CMS | [Live Demo](https://havenfieldre.vercel.app)                              |
| **[Digital Horizon Systems](https://github.com/asteroidcrib729/dhs-next-web-app)**          | Next.js, TypeScript, Tailwind CSS, Chakra UI, Prisma Postgres, Better Auth | Corporate platform, private `/studio` CMS, PKR/USD intake, and SEO metadata | [Live Demo](https://digitalhorizonsystems.vercel.app)                     |
| **[CataNova LMS](https://github.com/asteroidcrib729/catanova-lms)**                         | Python 3.14, FastAPI, Next.js 16, TypeScript, PostgreSQL, OpenAPI          | Library cataloging, circulation, finance, CLI, and OpenAPI-typed UI         | [Live Demo](https://catanova.vercel.app)                                  |
| **[8x.life Redesign](https://github.com/asteroidcrib729/8x-life-redesign)**                 | Next.js 16, TypeScript, Tailwind CSS 4, Prisma 7, Rough.js                 | Candidate-first architectural grid redesign and Prisma proof signals        | [Live Demo](https://8x-life-faraz.vercel.app)                             |
| **[Weather Glint](https://github.com/asteroidcrib729/weather-glint)**                       | FastAPI, Python 3.14, Next.js, TypeScript, MET Norway                      | Keyless real-time weather forecasts, request coalescing, and POST search    | [Live Demo](https://weather-glint.vercel.app)                             |
| **[Smart Road Vision System](https://github.com/asteroidcrib729/smart-road-vision-system)** | Python 3.12, FastAPI, YOLOv8, DeepOCSORT, PaddleOCR, Next.js, CUDA         | Computer-vision ANPR and traffic violation telemetry over SSE (FYP)         | [Repository](https://github.com/asteroidcrib729/smart-road-vision-system) |
| **[Job Finder Engine](https://github.com/asteroidcrib729/job-finder-app)**                  | Python 3.14, uv, Matcher 2.1, GitHub Actions, Discord Webhooks             | Scheduled 3-hour job scraper, deterministic scorer, 152 unit tests          | [Repository](https://github.com/asteroidcrib729/job-finder-app)           |
| **[Pakistan Urban AQI](https://github.com/asteroidcrib729/urban-aqi-prediction)**           | Python 3.14, scikit-learn, Open-Meteo CAMS, ERA5, Folium                   | Next-day PM2.5 & winter smog forecasting across 30 Pakistani cities         | [Repository](https://github.com/asteroidcrib729/urban-aqi-prediction)     |

## Architecture & Data Flow

```mermaid
flowchart LR
  Visitor["Visitor Browser"] -->|HTTPS| NextApp["Next.js App Router (Vercel)"]
  Editor["Authenticated Editor"] -->|"/studio (HMAC Cookie Session)"| NextApp
  NextApp -->|"/blog, /studio Posts, /rss.xml & /sitemap.xml"| Postgres["PostgreSQL (Prisma + @prisma/adapter-pg)"]
  NextApp -->|"POST /api/contact (RateLimitBucket)"| Postgres
  NextApp -->|"Post-validation Email"| Resend["Resend API"]
  Visitor -->|"Opt-out & GPC/DNT Events"| Analytics["Vercel Web Analytics"]
```

## Key Engineering Features

- **Project & Resume Presentation:** Interactive project category filters (`All work`, `Full Stack`, `Frontend`, `AI / Systems`), accessible full HTML resume at `/resume`, one-click named PDF download, and an inline same-origin PDF preview.
- **Database-Backed Blog & Private Studio:** Prisma Postgres persistence supporting `/blog`, `/rss.xml`, database-aware `/sitemap.xml`, `BlogPosting` JSON-LD, and signed-session authoring under `/studio` with SEO controls.
- **Privacy & Security Controls:** Strict CSP (`frame-ancestors 'none'` globally; `SAMEORIGIN` scoped strictly to `/resume/faraz-hussain-resume.pdf`), HMAC-pseudonymous PostgreSQL rate limiting on `/api/contact` with Resend delivery, and opt-out Vercel Web Analytics respecting GPC and Do Not Track.
- **Accessible & Deterministic UI:** Skip links, keyboard focus management, `prefers-reduced-motion` support, theme-aware handwritten signature logo, and self-hosted Geist Sans/Mono typography with zero external runtime font downloads.

## Local Quickstart

Requires **Node.js 24** and **npm 11+** (use `npm.cmd` in Windows PowerShell if execution policy blocks `npm.ps1`). Public portfolio pages render without database or email secrets.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Configure optional environment variables from [.env.example](.env.example) for Resend contact delivery, PostgreSQL/editorial authoring, or `GOOGLE_SITE_VERIFICATION`. Production and Preview secrets and build artifacts stay isolated inside Git-ignored `.local/`.

## Quality Gates & Security Checks

```bash
npm run check          # Prettier check, ESLint, strict tsc, Vitest + axe-core, production build
npm run check:full     # Includes cross-browser Playwright checks (local Chromium/WebKit; Firefox in CI)
npm run security:secrets
npm run lint:workflows
npm audit --package-lock-only --audit-level=moderate
npm run verify:public -- https://faraz-hussain-portfolio.vercel.app
```

Six GitHub Actions workflows enforce continuous verification across `pre-production` and `main`: **Quality Gate**, **Dependency Security**, **CodeQL**, **Secret Scanning**, **Workflow Validation**, and **Public Release Verification**. Vulnerability reporting guidance lives in [SECURITY.md](SECURITY.md).

## Documentation & Licensing

- **Governance & Baseline:** [AGENTS.md](AGENTS.md)
- **Architecture & Records:** [Technical Memory](development-plans/MEMORY.md) · [Milestone History](development-plans/MILESTONE-LOG.md) · [Release Verification](development-plans/RELEASE-06-VERIFICATION.md)
- **Operations & Compliance:** [Compliance Operations](development-plans/COMPLIANCE-OPERATIONS.md) · [Resume Update Guide](development-plans/RESUME-UPDATE-GUIDE.md) · [Asset Provenance](development-plans/ASSET-PROVENANCE.md) · [Third-Party Notices](development-plans/THIRD_PARTY_NOTICES.md)
- **Licensing:** Original source code and signature assets remain all rights reserved under [LICENSE](LICENSE). Third-party packages retain their respective licenses.
