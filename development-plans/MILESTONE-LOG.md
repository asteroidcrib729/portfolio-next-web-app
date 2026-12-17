# Chronological Milestone Log

Historical implementation log archived from [AGENTS.md](../AGENTS.md) so the root agent guide remains concise. Current baseline rules and active verification standards live in [AGENTS.md](../AGENTS.md) and [MEMORY.md](MEMORY.md).

## Milestone 1: Planning Foundation & Standardization

- Created directory: `development-plans/`
- Created **`development-plan-01.md`**: Master roadmap covering tech stack selection, core page sections, directory layout, and 6-phase rollout schedule.
- Resolved markdownlint formatting warnings (**MD022** and **MD032**) across all headings and list items.

## Milestone 2: Project Setup & Package Integrations

- Verified project initialization with Next.js 16, React 19, Tailwind CSS v4, and React Compiler.
- Confirmed installation of core packages: `clsx`, `tailwind-merge`, `lucide-react`, and `next-themes`.
- Evaluated `motion` vs `framer-motion`: adopted `motion` (v13.2.0) as the official React 19 compatible standard. Verified production build compiles cleanly.
- Sourced and analyzed 6 iconic developer portfolios from `emmabostian/developer-portfolios`:
  1. **Bruno Simon (`bruno-simon.com`):** 3D WebGL physics playground / car driving simulation.
  2. **Brittany Chiang (`brittanychiang.com`):** Two-column editorial layout with sticky nav, scrollspy, and cursor spotlight.
  3. **Adham Dannaway (`adhamdannaway.com`):** Designer vs Coder split-avatar visual metaphor.
  4. **Paco Coursey (`paco.fyi`):** Minimalist craft, tactile micro-interactions, and command menu (`cmdk`).
  5. **Gil Itzhaky (`gilitz.com`):** 3D cosmic space journey and gamified milestones.
  6. **Henry Heffernan (`henryheffernan.com`):** Retro 90s desktop OS simulation with draggable windows.
- Created **`development-plan-03.md`**: Detailed comparative matrix, UX tradeoffs, and recommended "Modern Craft Hybrid" strategy.

## Milestone 3: Theme System, Class Helper & Data Scaffolding

- **`src/lib/utils.ts`:** Created class-name utility helper `cn()` using `clsx` and `tailwind-merge`.
- **`src/components/providers/ThemeProvider.tsx`:** Built client-side wrapper using `next-themes`.
- **`src/app/globals.css`:**
  - Configured `@custom-variant dark (&:where(.dark, .dark *))` for Tailwind CSS v4.
  - Defined color tokens for `--background`, `--foreground`, `--card`, `--muted`, `--border`, and `--accent`.
  - Added smooth scrolling and color transition animations.
- **`src/app/layout.tsx`:** Integrated `ThemeProvider` with `attribute="class"`, `suppressHydrationWarning`, and Geist font variables.
- **`src/types/index.ts`:** Defined TypeScript schemas for `Project`, `SkillCategory`, `Experience`, `SocialLink`, and `NavLink`.
- **`src/data/siteConfig.ts`:** Structured initial portfolio data including profile details, bio, navigation links, categorized skills, and featured projects.

## Milestone 4: Layout Shell & Common Components

- **`src/components/common/Container.tsx`:** Standard responsive container with adaptive max-width and horizontal padding.
- **`src/components/common/ThemeToggle.tsx`:** Light/dark mode toggle button built using React 19 `useSyncExternalStore` for hydration safety (preventing `react-hooks/set-state-in-effect` compiler warnings).
- **`src/components/common/Icons.tsx`:** Reusable SVG icons for brand logos (GitHub, LinkedIn, X/Twitter).
- **`src/components/layout/Navbar.tsx`:** Sticky glassmorphic header with monogram logo, navigation links, theme toggle, and mobile menu trigger.
- **`src/components/layout/MobileNav.tsx`:** Responsive mobile slide-down drawer with scroll-lock.
- **`src/components/layout/Footer.tsx`:** Clean footer with dynamic copyright year and social media links.
- **`src/app/page.tsx`:** Replaced boilerplate starter template with full layout shell, status badge ("Available for new opportunities"), hero headline, CTA buttons, social links, and anchor placeholders (`#about`, `#skills`, `#projects`, `#experience`, `#contact`).
- Created **`development-plan-02.md`** and updated its phased execution checklist.

## Milestone 5: Phase 3 Planning & Section Specifications

- Created **`development-plan-04.md`**: Architectural blueprint and step-by-step implementation plan for Phase 3 (Core Page Sections & Content Architecture).
- Defined component specifications for `SectionHeading`, `Hero`, `About`, `Skills`, `Projects`, `Experience`, and `Contact`.
- Verified strict markdownlint compliance (**MD022**, **MD032**, **MD012**).

## Milestone 6: Phase 3 Scaffolding & UI Primitives (Steps 3.1 & 3.2)

- **`src/types/index.ts`:** Added schemas for `StatItem`, `SkillItem`, and enhanced `Project` and `Experience` domain models.
- **`src/data/siteConfig.ts`:** Populated rich data including narrative about paragraphs, 4 key highlight stats, 4 comprehensive skill categories, 5 featured projects, and 3 chronological career experiences.
- **`src/components/common/SectionHeading.tsx`:** Implemented reusable, accessible section heading primitive with animated pill eyebrow badge, responsive headline typography, and descriptive copy.
- Updated **`development-plan-04.md`** execution checklist.

## Milestone 7: Issue Remediation & Production-Quality Frontend

- Replaced the monolithic placeholder page with six focused section components under `src/components/sections/`.
- Replaced fictional identity, employer, and performance claims with repository-owner details and transparent case studies about the implemented frontend system.
- Added reduced-motion-aware viewport reveals, interactive skill filtering, rich case-study cards, and an engineering-method timeline.
- Hardened mobile navigation with ARIA state, focus containment, Escape handling, focus restoration, and non-destructive scroll locking.
- Added a validated contact form, server-side Resend route, spam honeypot, basic rate limiting, and mail-client fallback.
- Adopted accessible light/dark tokens and self-hosted Geist fonts for deterministic offline builds.
- Added canonical metadata, Open Graph image generation, a web manifest, robots rules, and a sitemap.
- Added Vitest and Testing Library coverage plus a GitHub Actions lint/type/test/build quality gate.
- Replaced the starter README, removed unused starter assets, versioned development plans, and reconciled planning status.

## Milestone 8: Signature Brand Mark

- Added `public/signature-logo.svg` as a transparent, scalable trace of the supplied handwritten signature.
- Added `src/components/common/SignatureLogo.tsx` with theme-aware `currentColor` rendering.
- Replaced the navbar monogram and text lockup with the signature logo while preserving the accessible home-link name.
- Reused the adaptive signature SVG as the browser favicon and web-manifest icon.

## Milestone 9: Compliance Audit and Full Remediation

- Completed the 21-point master compliance audit in `development-plans/COMPLIANCE-AUDIT.md` and remediated all repository-controlled findings.
- Added `/privacy` with default-off, reversible Vercel Analytics preference controls and a withdrawal-time event filter.
- Added `/quality` with dated evidence, claim boundaries, and explicit limitations.
- Hardened contact handling with disclosure, a safe email fallback, non-cacheable responses, body/type limits, provider timeouts, and HMAC-pseudonymous distributed production throttling.
- Added a skip link, stronger control-boundary contrast, forced-colors support, coherent SVG semantics, and accessible new-context announcements.
- Added enforced CSP and browser security headers and removed `X-Powered-By`.
- Added root licensing, asset provenance, third-party notices, and maintained brand icon components.
- Added axe-core, contrast, security, privacy, contact, and Playwright cross-browser regression coverage.
- Added anonymous public-release verification and an operations runbook. Confirmed `faraz-hussain-portfolio.vercel.app` as the sole intended public production domain; Standard Protection keeps generated deployment and preview URLs authenticated.

## Milestone 10: Google Search Discovery Readiness

- Added explicit index/follow and Googlebot preview metadata.
- Added optional Search Console HTML-tag verification through the server-only `GOOGLE_SITE_VERIFICATION` build variable.
- Added canonical host discovery to `robots.txt` and retained the absolute sitemap.
- Added safe `ProfilePage`, `Person`, and `WebSite` JSON-LD sourced from typed portfolio configuration.
- Added automated SEO metadata, robots, sitemap, and structured-data tests plus a documented Search Console submission procedure.

## Milestone 11: Editorial Studio, Prisma, and Resume Publishing

- Upgraded the supported framework, React, Tailwind, Motion, icon, test, lint, and browser toolchain while retaining TypeScript 5.9 for lint compatibility.
- Added Prisma ORM 7 with PostgreSQL, a committed initial migration, isolated Production/Preview database projects, and atomic Prisma-backed rate limiting.
- Added a private signed-session editorial studio for Markdown authoring, draft previews, publishing state, and on-page SEO controls.
- Added a public engineering journal, per-article metadata and `BlogPosting` JSON-LD, RSS, and database-aware sitemap entries.
- Added an approved resume PDF, browser viewer, direct view, named download, and narrowly scoped same-origin framing headers.
- Added `development-plan-06.md` with the cloud cutover, verification, rollback, and Upstash retirement sequence.

## Milestone 12: Acceptance, Publishing, and Release Preparation

- The owner confirmed the resume and existing Search Console setup and approved release after checks, with human screen-reader listening still an explicit limitation.
- Agent-operated keyboard review corrected studio skip-link focus, field-error associations/focus, repetitive dashboard link names, preview scrolling, saved feedback, and reproduced WebKit pre-hydration input loss.
- Local evidence includes 37 unit tests, 2 database tests, and 19 passing browser checks; two duplicate keyboard-only configurations are skipped. Firefox remains in Linux CI. These are not NVDA/VoiceOver or WCAG-certification claims.
- The first sourced article, `shipping-less-javascript-nextjs-16-4`, is published in Production Prisma and verified on the public journal, RSS and sitemap. Source and SEO metadata are versioned under `content/articles/`.
- Analytics changes to default-on public-page collection with persistent opt-out, GPC/DNT handling, private-route exclusions, and URL redaction. This supersedes the historical default-off policy; legal applicability is not recertified.
- Search metadata prefers `Faraz Hussain`, with an owner-first introductory description. Google retains control of displayed names and snippets.
- Release evidence is maintained in `development-plans/RELEASE-06-VERIFICATION.md`.

## Milestone 13: Dependency Security and Dependabot Maintenance

- Upgraded `next` and `eslint-config-next` from `16.4.3` to `16.4.6` to remediate `GHSA-mfr8-8qww-v76h` (along with the `16.4.5` security patches) and resolve the failing `Dependency Security` check.
- Merged `github/codeql-action` `v4.39.3` (PR #22) and `jsdom` `31` (PR #20, updated to `31.0.1`), and applied the compatible updates for `dotenv`, `geist`, `lucide-react`, `motion`, `@tailwindcss/postcss`, `tailwindcss`, `@vitejs/plugin-react`, `prettier`, `vite`, and `vitest`.
- Pinned `@playwright/test` to `1.64.1` and ignored `1.65.x` in `.github/dependabot.yml` because Playwright `1.65.0` and `1.65.1` bundle Firefox `159.0` build `1572`, which crashes on cross-world `ariaLabelledByElements` reads after `axe-core` runs on `/studio/posts/new` (Mozilla Bug 2090055 / Playwright #43967 and #44135, fixed in `1.66`).
- Added the root `SECURITY.md` coordinated disclosure policy tailored to the portfolio's branch model, public origin, protected preview URLs, and studio/contact boundaries, and enabled GitHub Private Vulnerability Reporting (`PUT /repos/{owner}/{repo}/private-vulnerability-reporting`) on `asteroidcrib729/portfolio-next-web-app`.

## Milestone 14: December 2026 Security Remediation and Dependency Currency

- Resolved the `Dependency Security` failures on `main`, `Dependabot Updates` failures on `minimatch`, and all 10 open Dependabot alerts (`cross-spawn` `7.0.6` updated to `7.1.2` in the lockfile; `@prisma/config` `effect` `3.20.0` scoped-overridden to `3.22.6` against `GHSA-7589-6fvf-x4pw` while retaining latest stable Prisma `7.10.1`; `tooling/minimatch-compat`, root `minimatch`, and `@typescript-eslint/typescript-estree` aligned to `11.0.13` against `GHSA-cf2h-pxjq-68xw`, `GHSA-c859-jr93-m5j4`, and `GHSA-hqmv-qgp3-jx75`).
- Upgraded application and test dependencies to latest compatible stable releases: `next` and `eslint-config-next` `16.5.2`, `geist` `1.10.0`, `lucide-react` `1.93.0`, `motion` `15.0.3`, `tailwind-merge` `3.7.3`, `@playwright/test` `1.66.0` (retiring the `.github/dependabot.yml` `1.65.x` ignore rule now that Firefox 159 build issues are resolved), `@testing-library/jest-dom` `8.0.0`, `@types/node` `24.19.5`, `@types/react` `19.3.4`, `@vitejs/plugin-react` `6.3.1`, `axe-core` `4.14.1`, `jsdom` `31.3.0`, `prettier` `3.10.3`, `vite` `8.4.4`, and `vitest` `5.1.2`.
- Retained `eslint@9.39.5`, `typescript@5.9.3`, and `@types/node@24.x` per `.github/dependabot.yml` compatibility bounds (`eslint-config-next@16.5.2` and its lint plugins require ESLint 9 and TypeScript `<6.1.0`, and Node.js 24 is the runtime baseline).
- Updated GitHub Actions commit pins across workflows to `actions/setup-node` `v7.2.0`, `actions/dependency-review-action` `v5.0.1`, and `github/codeql-action` `v4.39.7`.

## Milestone 15: Retirement of the Custom minimatch Compatibility Workspace

- Removed the temporary `tooling/minimatch-compat` workspace, root `"workspaces"`, root `"minimatch"`, and the seven parent-scoped `$minimatch` overrides in `package.json`, while retaining the scoped `"@prisma/config": { "effect": "3.22.6" }` override.
- Upgraded `typescript-eslint` from `8.69.0` to `8.76.0` so `@typescript-eslint/typescript-estree` resolves `minimatch@11.0.13` directly via `^11.0.1`, while ESLint 9 and its legacy plugins resolve `minimatch@3.1.5` natively (no longer flagged after `GHSA-g3hv-75wg-m249` was narrowed upstream to `>= 7.0.0, < 11.0.1`).
- Updated `src/test/minimatchCompatibility.test.ts`, `development-plans/THIRD_PARTY_NOTICES.md`, `development-plans/ISSUES.md`, `development-plans/SOLUTIONS.md`, and `development-plans/MEMORY.md` to verify native resolution, absence of override links, and real lint rule execution.
