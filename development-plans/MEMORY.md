# Codebase Memory

## Purpose

This is the durable technical snapshot after the 2026-10-30 editorial-platform and
Prisma migration implementation. The full compliance audit is in
`COMPLIANCE-AUDIT.md`; recurring production work is in `COMPLIANCE-OPERATIONS.md`;
the active release sequence is in `development-plan-06.md`.

## Repository Snapshot

Local machine files and generated output are consolidated under Git-ignored `.local/`: environment snapshots in `env/`, Next.js output in `next/`, TypeScript state in `cache/`, and Playwright/coverage artifacts in their named subdirectories. `node_modules`, `next-env.d.ts`, and the generated Prisma client retain conventional toolchain paths.

After relocation, both credential files retained their original SHA-256 hashes. Lint, strict types, 32 unit tests, production build, Markdown lint, and 12 cross-browser smoke checks passed; the three database-backed editorial browser checks were intentionally skipped during this filesystem-only verification.

- Project: recruiter-focused full-stack software-engineering portfolio.
- Branch: `pre-production`.
- Audit baseline commit: `2013a90981f4db2e07b29299313e02f060a71272`.
- Package manager/runtime: npm on Node.js 24 with a committed lockfile.
- Rendering model: Next.js App Router with server rendering by default and narrow
  client boundaries.
- Public origin: `https://faraz-hussain-portfolio.vercel.app` returns HTTP 200 without
  authentication. Standard Protection intentionally gates generated deployment and
  preview URLs. PR #11 deployed the Prisma-backed release at this origin and passed live verification.

## Technical Baseline

| Area              | Current implementation                                            |
| ----------------- | ----------------------------------------------------------------- |
| Framework         | Next.js 16.4.6 with App Router and Turbopack                      |
| UI runtime        | React and React DOM 19.3.1                                        |
| Language          | TypeScript 5.9 with `strict` and `noEmit`                         |
| Styling           | Tailwind CSS 4.3.5 with tested semantic tokens                    |
| Theme             | `next-themes` with system, light, and dark modes                  |
| Animation         | `motion` with reduced-motion-aware primitives                     |
| Fonts             | Self-hosted Geist Sans and Geist Mono                             |
| Icons             | Lucide interface icons and React Icons brand components           |
| Testing           | Vitest, Testing Library, axe-core, Playwright, and GitHub Actions |
| Compiler          | React Compiler enabled                                            |
| Persistence       | Prisma ORM 7.10.1 with PostgreSQL and committed migrations        |
| Editorial content | Zod-validated Markdown with per-post SEO controls                 |

## Application Architecture

1. `src/app/layout.tsx` owns fonts, metadata, viewport behavior, skip navigation,
   theme context, and privacy-aware analytics.
2. `src/app/page.tsx` composes Navbar, Hero, About, Skills, Projects, Experience,
   Contact, and Footer around `#main-content`.
3. `/privacy` publishes data practices and reversible analytics choices.
4. `/quality` publishes dated engineering evidence and explicit limitations.
5. `/blog`, `/blog/[slug]`, and `/rss.xml` publish database-backed editorial content.
6. `/studio` is a signed-session-protected authoring and on-page SEO workspace.
7. `/resume` embeds and downloads the approved same-origin resume PDF.
8. `src/data/siteConfig.ts` remains the typed source of truth for portfolio content.
9. `/api/contact` validates body type, size, and fields; handles a honeypot; enforces
   HMAC-pseudonymous Prisma-backed production throttling; escapes HTML; applies an
   outbound timeout; and delivers through Resend.
10. If delivery is unavailable, the client offers a blank email draft without placing
    submitted personal content in a URL.

## Privacy and Security Decisions

- Vercel Web Analytics defaults on for public pages, with a persistent opt-out and GPC/DNT handling. Historical opt-in statements are superseded by the October 30 policy.
- Withdrawal uses an event filter so an already-loaded script cannot send later events.
- Routine contact retention is capped at 12 months after the last substantive exchange,
  subject to narrow published exceptions and an operations runbook.
- Production contact delivery fails closed unless Resend, Prisma Postgres, and a
  unique HMAC salt are configured.
- Local rate-limit state is bounded and pruned; production counters expire after ten
  minutes.
- Contact responses are non-cacheable and provider calls have timeouts.
- CSP, HSTS, MIME, frame, referrer, permissions, and cross-origin headers are enforced;
  `X-Powered-By` is disabled.
- The CSP retains inline script/style allowances required by the current static
  Next.js/theme architecture and must be reassessed when that architecture changes.

## Accessibility Decisions

- Foreground text tokens meet at least 4.5:1 and default control boundaries meet at
  least 3:1 in both themes through automated tests.
- The layout supplies a focus-visible skip link and stable main target.
- Interactive targets, focus treatment, mobile-menu containment/restoration, labels,
  status semantics, and reduced motion are covered by regression tests.
- Forced-colors behavior is present and decorative icons use coherent hidden semantics.
- External-context links announce the new tab in their accessible name.
- Automated checks are evidence, not a claim of WCAG certification.

## Licensing and Evidence

- `LICENSE` records an all-rights-reserved policy for original source and signature art.
- `ASSET-PROVENANCE.md` records signature, preview, icon, and trademark provenance.
- `THIRD_PARTY_NOTICES.md` records direct runtime dependency licenses.
- `/quality` narrows public claims to retained evidence and publishes limitations.

## Search Discovery

- The production origin publishes canonical metadata and explicit `index, follow`
  directives with expanded Googlebot preview permissions.
- Root `robots.txt` allows public pages, blocks `/api/`, declares the canonical host,
  and references the absolute sitemap.
- Root `robots.txt` also blocks `/studio/`; studio pages independently emit `noindex`.
- The homepage publishes `ProfilePage`, `Person`, and `WebSite` JSON-LD generated from
  the same typed public configuration as the visible portfolio.
- Published articles emit canonical and social metadata plus safe `BlogPosting`
  JSON-LD. Indexable posts are added to the dynamic sitemap and RSS feed.
- Optional `GOOGLE_SITE_VERIFICATION` metadata supports Search Console URL-prefix
  verification without committing an account-specific token.
- Search Console verification, sitemap submission, and indexing requests remain
  production account operations rather than repository actions.

## CI Security Automation

- `.github/dependabot.yml` schedules weekly npm and GitHub Actions updates into `pre-production`; native security updates follow `main`. Coupled Prisma packages are grouped and unsupported compiler/linter/runtime-type major updates stay behind explicit review.
- Six workflows cover quality, redacted full-history/current-source Gitleaks scanning, npm audit/dependency review, CodeQL security analysis, Actionlint validation, and daily/post-Production public-domain verification.
- External Actions use verified commit SHAs. Gitleaks 8.30.1 and Actionlint 1.7.12 use checksum-pinned binaries extracted into private temporary directories under `.local/tools/`, with exit-time cleanup; redacted scanner reports stay in `.local/security/`.
- Native vulnerability alerts and automated security updates were enabled on October 30, 2026; native secret scanning and push protection were already enabled and were verified again.
- Local checks passed for workflow syntax, Dependabot's schema, full Git history/source scanning, dependency audit, and a synthetic token rejection/redaction test. Hosted quality, CodeQL, dependency review/audit, scanning, workflow lint and Production public verification now pass. Branch-rule requirements are configured separately.

## October 30 Acceptance Update

- The owner confirmed the resume and Search Console setup and authorized `pre-production` delivery, a PR, and merge to `main` after passing checks. A human assistive-technology listening session remains outstanding and is accepted as a release limitation.
- Studio review corrected error associations/focus, skip targets, named actions, keyboard-scrollable preview, saved feedback, and a reproduced WebKit hydration input-loss race.
- Current local results: 37 unit tests, 2 Preview PostgreSQL tests, and 19 browser checks pass; two duplicate keyboard-only configurations are skipped. Light/dark axe scans and screenshots were reviewed. No NVDA/VoiceOver listening test was performed.
- The researched first article is `shipping-less-javascript-nextjs-16-4`, inserted as `PUBLISHED` in Production on October 30 at 15:44 UTC. Versioned source cites official React/Next.js material and makes no unmeasured performance claims.
- Default-on analytics is requested and documented, with persistent opt-out, existing denials, GPC/DNT, fail-closed storage, private-path exclusion, and query/fragment redaction. Historical opt-in compliance ratings are not current legal approval of this model.
- Vercel's Git integration points to `asteroidcrib729/portfolio-next-web-app`, Production branch `main`; Web Analytics is already enabled. `NEXT_PUBLIC_SITE_URL` now covers Preview and Production with the sole canonical origin.
- See `RELEASE-06-VERIFICATION.md` for completed live release evidence and scoped Upstash retirement.

## Verification Results

| Check                                           | Result | Evidence                                                                       |
| ----------------------------------------------- | ------ | ------------------------------------------------------------------------------ |
| `npm run lint`                                  | Pass   | Zero ESLint errors or warnings                                                 |
| `npm run typecheck`                             | Pass   | Strict TypeScript succeeds                                                     |
| `npm run test`                                  | Pass   | 12 files and 37 tests                                                          |
| `npm run build`                                 | Pass   | 18 static and dynamic route entries compile/generate                           |
| Database integration                            | Pass   | Two tests against Preview validate concurrent quotas and expired windows       |
| `npm run test:e2e` with editorial configuration | Pass   | 19 local checks; 2 duplicate keyboard tests skipped; Linux CI includes Firefox |
| Runtime headers/routes                          | Pass   | Privacy/quality/home 200; security headers present; no `X-Powered-By`          |
| npm audit                                       | Pass   | Zero known vulnerabilities                                                     |
| Public production origin                        | Pass   | New release, article, RSS/sitemap, privacy, resume and studio checked live     |

## Operational Guidance

- Run `npm run check:full` before a release after installing Playwright browsers.
- Run `npm run verify:public -- https://faraz-hussain-portfolio.vercel.app` from a
  signed-out network context after every production release.
- Follow `COMPLIANCE-OPERATIONS.md` monthly and quarterly.
- Keep all Resend, Prisma, studio-authentication, and rate-limit values server-only.
- Keep Preview and Production Prisma connection strings isolated.
- Production and Preview use separate ready Prisma Postgres database projects in Singapore; the initial migration is applied in both.
- Separate sensitive `DATABASE_URL`, `RATE_LIMIT_SALT`, `EDITORIAL_STUDIO_PASSWORD`, and `EDITORIAL_STUDIO_SESSION_SECRET` values are configured in Vercel.
- Private generated credentials are in Git-ignored `.local/env/.env.phase06.production.local` and `.local/env/.env.phase06.preview.local` files; transfer passwords to a password manager.
- Upstash retirement is complete: five live emails delivered, sixth request throttled; the exact obsolete store and unused integration were deleted and all eight old environment records removed.
- Production GitHub/Prisma project linking is active on `main`; the separate Preview project uses scoped Vercel credentials because Prisma allows only one project link per repository.
- Native Chromium PDF rendering and named download were verified. The lightweight headless shell has no PDF viewer; direct links and visible fallback text remain available.
- Release evidence, alert triage and accepted human screen-reader/legal-review limitations are in `RELEASE-06-VERIFICATION.md`.
- Never broaden privacy, accessibility, performance, or professional claims beyond
  retained evidence.
- Re-run contrast, axe, keyboard, mobile, and cross-browser checks after visual or
  interaction changes.

## Dependency Security Maintenance: November 3, 2026

- The uploaded audit run on `main` failed on GHSA-g3hv-75wg-m249: minimatch 3.1.5 and 10.2.6 produced 16 moderate dependency-chain findings. See ISS-013 and SOL-013.
- The local remediation retains the existing direct lint-toolchain versions and uses the private `tooling/minimatch-compat` workspace plus parent-scoped overrides. The official engine is pinned at 11.0.4 through `@portfolio/minimatch-engine`; its registry integrity remains in the lockfile. The facade version reflects the engine baseline and is not an unmodified upstream distribution.
- The adapter forwards callable, named and class contracts. Its legacy `makeRe` surface is a `.test()` predicate only, as documented; no old regex/matching implementation is copied. Remove this layer once all lint consumers support patched APIs natively.
- Initial relative-file overrides were rejected because their installed tree contained invalid links despite a clean audit. The final graph passes a fresh `npm ci`, `npm ls minimatch --all`, and `npm ls --depth=0` with no invalid matching dependencies. A regression assertion rejects the malformed parent-link layout.
- The exact failing CI command, `npm audit --package-lock-only --audit-level=moderate`, now reports zero vulnerabilities. CI workflows and their audit severity threshold are unchanged.
- Five new regression tests cover actual lint-consumer resolution, official-engine version and lockfile integrity, legacy predicates/defaults, known preprocessing amplification bounded to 16 glob parts in a time/memory-limited child, and real import/React/accessibility rule canaries.
- `npm run check:full` passed formatting, lint, strict TypeScript, 46 unit tests and production build. Default local Chromium/WebKit/mobile coverage passed 12 browser checks; nine database/studio-gated checks were skipped without service credentials. Two database integration tests were also skipped in the default unit run. No live contact email or Production database test was performed for this tooling-only change.
- The initial migration checksum remains `4bff4947f76eb3b5e4ef55d519cac007f8aa579d60cf60e8b8e0997304f7516b`. No secrets, database schemas, privacy controls, or application-runtime imports changed.
- ESLint 9.39.5 remains npm-deprecated. A coordinated ESLint 10/plugin migration is separate follow-up work, not bypassed with forced peer dependencies. The current security advisory is resolved without claiming renewed upstream support for ESLint 9.
- This is local implementation evidence, not a claim of hosted CI success or deployment. Commit, push and release require separate owner authorization.

## Dependency Security and Dependabot Maintenance: November 17, 2026

- The scheduled `Dependency Security` run on `main` failed on `GHSA-mfr8-8qww-v76h` (`next` 16.3.0 to 16.4.4), which also triggered Dependabot security PR #24 (`next` 16.4.6 on `main`) and superseded PR #19 (`next` and `eslint-config-next` 16.4.5 on `pre-production`).
- Upgrading both `next` and `eslint-config-next` to `16.4.6` keeps the framework and lint stack aligned while eliminating all open npm audit advisories (`found 0 vulnerabilities`).
- Dependabot PR #22 (`github/codeql-action` `v4.39.3`) and PR #20 (`jsdom` `31.0.0`, patched to `31.0.1`) merged into `pre-production`.
- Dependabot PR #23 (and its recreated successor PR #25) failed `Quality Gate` in Firefox (`e2e/studio-accessibility.spec.ts` on `/studio/posts/new`: `locator.ariaSnapshot: Page crashed`). Playwright `1.65.0` and `1.65.1` ship Firefox `159.0` build `1572`, which crashes on cross-world `ariaLabelledByElements` evaluation after `axe-core` scans (Mozilla Bug 2090055 / Playwright #43967 and #44135; fixed in `1.66`).
- `@playwright/test` is pinned to `1.64.1` in `package.json` and `1.65.x` is ignored in `.github/dependabot.yml` until `1.66.0` ships, while the remaining compatible updates (`dotenv` `18.0.10`, `geist` `1.9.2`, `lucide-react` `1.74.0`, `motion` `14.14.0`, `@tailwindcss/postcss` `4.3.5`, `tailwindcss` `4.3.5`, `@vitejs/plugin-react` `6.3.0`, `prettier` `3.10.1`, `vite` `8.3.8`, `vitest` `5.1.0`, and `jsdom` `31.0.1`) are applied and verified. See ISS-014, ISS-015, SOL-014, and SOL-015.
- Root `SECURITY.md` defines supported branches (`main` and `pre-production`), disclosure channels (GitHub Private Vulnerability Reporting and email fallback), scope/out-of-scope boundaries, and best-effort handling; GitHub Private Vulnerability Reporting is enabled on `asteroidcrib729/portfolio-next-web-app`.

## Dependency Security and Currency Update: December 17, 2026

- `Dependency Security` failed on `main` and open Dependabot PRs (#30, #35, #37, #38, #39) with 5 locked vulnerabilities across `cross-spawn` `7.0.6` (`GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f`), `effect` `3.20.0` via `@prisma/config@7.10.1` (`GHSA-7589-6fvf-x4pw`), and `minimatch` `11.0.4` (`GHSA-cf2h-pxjq-68xw`, `GHSA-c859-jr93-m5j4`, `GHSA-hqmv-qgp3-jx75`). `Dependabot Updates` failed on `minimatch` because of the private `tooling/minimatch-compat` alias and parent-scoped `$minimatch` overrides.
- Fixed all three advisory chains cleanly: refreshed `cross-spawn` to `7.1.2` in the lockfile; added a scoped `overrides["@prisma/config"].effect` pin to `3.22.6` (latest patched 3.22.x release while keeping stable `prisma@7.10.1` over unstable `8.0.0-rc.43`); and synchronized `tooling/minimatch-compat`, `@portfolio/minimatch-engine`, root `minimatch`, and `src/test/minimatchCompatibility.test.ts` to `11.0.13` (which also deduped `@typescript-eslint/typescript-estree` onto `11.0.13`).
- Updated all compatible packages (`next` and `eslint-config-next` `16.5.2`, `geist` `1.10.0`, `lucide-react` `1.93.0`, `motion` `15.0.3`, `tailwind-merge` `3.7.3`, `@playwright/test` `1.66.0`, `@testing-library/jest-dom` `8.0.0`, `@types/node` `24.19.5`, `@types/react` `19.3.4`, `@vitejs/plugin-react` `6.3.1`, `axe-core` `4.14.1`, `jsdom` `31.3.0`, `prettier` `3.10.3`, `vite` `8.4.4`, `vitest` `5.1.2`), retired the `.github/dependabot.yml` Playwright `1.65.x` ignore, and pinned GitHub Actions to `actions/setup-node` `v7.2.0`, `actions/dependency-review-action` `v5.0.1`, and `github/codeql-action` `v4.39.7`. See ISS-016 and SOL-016.

## Compatibility Layer Retirement: December 17, 2026

- Upstream narrowed `GHSA-g3hv-75wg-m249` to `>= 7.0.0, < 11.0.1` (`minimatch@3.1.5` is no longer flagged) and `typescript-eslint@8.76.0` moved `@typescript-eslint/typescript-estree` from `minimatch@^10.2.2` to `^11.0.1` (`11.0.13`).
- Retired `tooling/minimatch-compat`, `"workspaces"`, root `"minimatch"`, and the seven `$minimatch` overrides in `package.json`, keeping `"@prisma/config": { "effect": "3.22.6" }` for `GHSA-7589-6fvf-x4pw`. `npm audit --package-lock-only --audit-level=moderate` reports zero vulnerabilities with native `3.1.5` (ESLint 9 + plugins) and `11.0.13` (`@typescript-eslint/typescript-estree@8.76.0`), eliminating `Dependabot Updates` alias errors while keeping `src/test/minimatchCompatibility.test.ts` lint canaries intact. See ISS-017 and SOL-017.

## Audit Remediation & Real Project Showcase: December 17, 2026

- Deleted all three stale remote Dependabot branches (`dependabot/github_actions/pre-production/github-actions-2661ef2cb7`, `dependabot/npm_and_yarn/multi-063a5f277b`, `dependabot/npm_and_yarn/pre-production/jsdom-31.0.0`), pruned stale remote-tracking refs, and deleted the merged local `maintenance/dependency-review-v5` branch.
- Verified external profile alignment (`x.com/asteroidcrib729` across `siteConfig`, GitHub profile metadata, and live site; `portfolio-next-web-app` already unpinned from the 6 GitHub profile pins).
- Replaced the three self-referential portfolio cards in `src/data/siteConfig.ts` with 8 verified shipped repositories (`Havenfield Real Estate`, `Digital Horizon Systems`, `CataNova Library Management System`, `8x.life Editorial Redesign`, `Weather Glint`, `Smart Road Vision System (SRVS V4)`, `Job Finder Engine`, and `Pakistan Urban AQI & Smog Forecasting`) with HTTP-200 verified live demo URLs for web deployments and GitHub repository links, plus interactive category filtering in `src/components/sections/Projects.tsx` and coverage in `src/components/sections/Projects.test.tsx`.
- Upgraded `/resume` (`src/app/resume/page.tsx`) with an accessible HTML resume section above the PDF iframe preview and prominent side-by-side `Download PDF` and `Open PDF` actions, covered by `src/app/resume/page.test.tsx`.
- Overhauled `README.md` with light/dark desktop, projects, and resume screenshots under `development-plans/screenshots/`, documented screenshot provenance in `development-plans/ASSET-PROVENANCE.md`, and archived Milestones 1-15 into `development-plans/MILESTONE-LOG.md` so root `AGENTS.md` remains concise.

## Search Console Indexing & SEO Remediation: December 17, 2026

- Scoped homepage `ProfilePage` JSON-LD and canonical `/` strictly to `src/app/page.tsx` instead of `src/app/layout.tsx` so subpages and 404 responses do not inherit homepage entity URLs.
- Added `X-Robots-Tag: noindex` headers on `/manifest.webmanifest`, `/opengraph-image`, and `/favicon.ico` in `next.config.ts`, removed deprecated `browsing-topics=()` from `Permissions-Policy`, and removed the unsupported `Host:` directive from `src/app/robots.ts`.
- Added static ICO generation from the signature vector mark at `src/app/favicon.ico/route.ts` (`export const dynamic = "force-static"`) to eliminate recurring `/favicon.ico` 404 crawl errors.
- Restored `openGraph.images` and Twitter metadata on `/blog` and `/resume`, emitted explicit `indexingRobots` metadata on published `/blog/[slug]` articles when `noIndex` is false, replaced `force-dynamic` with `revalidate = 300` (backed by `revalidatePath` in `src/app/studio/actions.ts`, including old slug paths on rename) on `src/app/sitemap.ts`, `src/app/blog/page.tsx`, and `src/app/blog/[slug]/page.tsx`, and updated static `lastModified` to `2026-12-17`.
- Deferred the below-the-fold PDF `<iframe>` mount via `useSyncExternalStore` in `src/components/resume/ResumePdfPreview.tsx` (`loading="lazy"`) so initial HTML/CSS/font rendering never races with embedded PDF fetching during Google Search Console rendering.
- Removed the `; sandbox` token from `resumePdfHeaders` (`Content-Security-Policy: default-src 'none'; frame-ancestors 'self'`) in `next.config.ts` so Chromium's built-in PDF viewer renders `/resume/faraz-hussain-resume.pdf` cleanly inside the same-origin `<iframe>` instead of aborting (`net::ERR_ABORTED` / `about:blank`), and switched the **Open PDF** link in `src/app/resume/page.tsx` from `<Link>` to `<a>` to prevent `404` RSC prefetch requests against the static PDF asset.

## Dependabot PR Resolution & mysql2 Security Override: December 22, 2026

- Resolved open Dependabot PRs `#47` (`next` and `eslint-config-next` `16.5.2` to `16.5.3`) and `#48` (`lucide-react` `^1.93.0` to `^1.94.0` and `@playwright/test` `1.66.0` to `1.66.1`) into `pre-production` and deleted their stale remote Dependabot branches (`dependabot/npm_and_yarn/pre-production/next-react-be32c073b7` and `dependabot/npm_and_yarn/pre-production/compatible-updates-545d4797ac`).
- Diagnosed both same-day failures on `main`: `Dependency Security` run `#87` (`51037199765`) failed `npm audit --package-lock-only --audit-level=moderate` on `mysql2 <= 3.24.6` (`GHSA-f763-mv98-7rv9`, Dependabot alert `#52`), and `Dependabot Updates` run `#59` (`50983157060`) failed with `security_update_not_possible` because `prisma@7.10.1` pins exact `"mysql2": "3.24.4"` while Prisma 8 remains a release candidate (`8.0.0-rc.45`).
- Added `"prisma": { "mysql2": "3.27.0" }` under `overrides` in `package.json`, refreshed `package-lock.json`, and verified `found 0 vulnerabilities` and clean Prisma validation/generation alongside `npm run check`. See ISS-018 and SOL-018.

## Dependabot PR Resolution & Prisma 8 Hold: December 29, 2026

- Merged Dependabot PR `#51` (`lucide-react` `^1.96.0`, `@vitejs/plugin-react` `^6.4.0`, `vite` `^8.4.6`) into `pre-production` and deleted `dependabot/npm_and_yarn/pre-production/compatible-updates-cb973ead2e`.
- Investigated the December 28 Vercel preview failure (`dpl_8u6jRbtM7Af587DxiiXqRKXJZnbU`): PR `#50` bumped `prisma` from `7.10.1` to `8.0.1` while `@prisma/client` and `@prisma/adapter-pg` remained at `7.10.1`. `postinstall` (`prisma generate`) failed with exit code 2 because Prisma 8 removed `prisma generate`, and `Dependency Security` run `52222946618` failed on `tar@7.5.24` (22 high-severity advisories).
- Closed PR `#50`, deleted `dependabot/npm_and_yarn/pre-production/prisma-1d2920c692`, and added `version-update:semver-major` ignores for `prisma` and `@prisma/*` in `.github/dependabot.yml`. See ISS-019 and SOL-019.
