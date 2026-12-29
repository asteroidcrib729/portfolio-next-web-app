# Codebase Issues and Flaws

## Assessment Basis

This issue register was produced from a full scan of the tracked application source, configuration, package manifest and lockfile, repository documentation, and local development plans on 2026-09-10. It also incorporates live ESLint, TypeScript, Next.js build, dependency-tree, and npm audit results.

The newer 2026-09-21 compliance findings and remediation state are authoritative in
`COMPLIANCE-AUDIT.md`. Recurring external/account work is in
`COMPLIANCE-OPERATIONS.md`.

## Remediation Status

The remediation implementation completed on 2026-09-10. The detailed findings below preserve the original scan evidence; this table records their current disposition.

| ID      | Status                           | Resolution evidence                                                                                                                                                                                                                   |
| ------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ISS-001 | Resolved, owner review required  | Repository-owner identity replaces the fictional profile; generic social links are omitted unless configured; project and experience content now describes implemented work without invented employers or metrics.                    |
| ISS-002 | Resolved                         | Six section components replace every placeholder and consume the typed content datasets.                                                                                                                                              |
| ISS-003 | Resolved                         | Vitest, Testing Library, content/interaction tests, npm scripts, and a GitHub Actions quality gate are present.                                                                                                                       |
| ISS-004 | Resolved                         | Mobile navigation exposes state, contains focus, handles Escape, restores focus, and preserves prior body overflow.                                                                                                                   |
| ISS-005 | Resolved                         | The light accent changed to `#0369a1`, with readable foreground pairings.                                                                                                                                                             |
| ISS-006 | Resolved                         | CSS and Motion components honor `prefers-reduced-motion`.                                                                                                                                                                             |
| ISS-007 | Resolved                         | Geist is self-hosted through the versioned `geist` package; a restricted-network build succeeds.                                                                                                                                      |
| ISS-008 | Resolved                         | Canonical, Open Graph, X/Twitter, manifest, robots, sitemap, and generated preview-image metadata are implemented.                                                                                                                    |
| ISS-009 | Resolved                         | `development-plans/` is no longer ignored and its documents appear in normal Git status.                                                                                                                                              |
| ISS-010 | Resolved                         | README, AGENTS, and active plan status now match the implementation and selected stack.                                                                                                                                               |
| ISS-011 | Resolved                         | Shared social anchors normalize mail/external behavior, focus styles, touch targets, and icon semantics.                                                                                                                              |
| ISS-012 | Resolved with local-install note | Duplicate icon logic and starter assets were removed; previously dormant code is used. npm still labels optional WASM packages as extraneous locally after `npm prune`, so CI uses `npm ci` as the authoritative clean-install check. |

Severity meanings:

- **High:** blocks an honest, complete, or reliably verifiable production portfolio.
- **Medium:** creates an accessibility, reliability, discoverability, or maintainability risk.
- **Low:** produces avoidable friction or technical debt without blocking the current scaffold.

## Summary

| ID      | Severity | Finding                                                                                   |
| ------- | -------- | ----------------------------------------------------------------------------------------- |
| ISS-001 | High     | Public-facing identity, claims, and URLs are placeholder data.                            |
| ISS-002 | High     | Most portfolio sections are placeholders and enriched datasets are not rendered.          |
| ISS-003 | Medium   | There are no automated tests or continuous-integration checks.                            |
| ISS-004 | Medium   | The mobile navigation lacks complete accessible-menu behavior and safe state restoration. |
| ISS-005 | Medium   | The light-theme accent fails WCAG contrast for text.                                      |
| ISS-006 | Medium   | Global and repeated motion does not honor reduced-motion preferences.                     |
| ISS-007 | Medium   | A cold production build depends on access to Google Fonts.                                |
| ISS-008 | Medium   | SEO and social-sharing metadata are generic and incomplete.                               |
| ISS-009 | Medium   | All planning and analysis documents are ignored by Git.                                   |
| ISS-010 | Medium   | Repository documentation and older plans have drifted from the implementation.            |
| ISS-011 | Low      | Social-link behavior, target sizing, and focus treatment are inconsistent.                |
| ISS-012 | Low      | Unused code/assets and an unclean installed dependency tree add maintenance noise.        |

## Original Detailed Findings

### ISS-001: Placeholder Public Content

`src/data/siteConfig.ts` uses the sample identity Alex Morgan, an `example.com` email address, root-domain social URLs, root GitHub URLs, example demo and employer URLs, and apparently illustrative companies, projects, and performance claims. These values are already rendered in the hero, navigation, and footer.

Impact:

- Publishing the current page would misrepresent identity and experience.
- Root-domain and example links send visitors to irrelevant destinations.
- Unverified quantified claims can damage credibility.
- The email call to action cannot reach the actual portfolio owner.

### ISS-002: Incomplete Page Sections and Dead Data Path

`src/app/page.tsx` lines 87-120 render five messages ending in "coming in next phase" instead of About, Skills, Projects, Experience, and Contact content. The planned `src/components/sections/` directory does not exist. `stats`, `skillCategories`, `projects`, and `experiences` are exported but unused, and `SectionHeading` is implemented but unused.

Impact:

- Navigation anchors resolve, but visitors receive no substantive portfolio evidence.
- The main value proposition, project proof, career history, and contact workflow are absent.
- The installed animation dependency and most content scaffolding add bundle/development overhead without current value.

### ISS-003: No Automated Tests or CI

`package.json` has only `dev`, `build`, `start`, and `lint` scripts. No test/spec files, test configuration, or `.github` workflow exists.

Impact:

- Theme hydration, menu behavior, anchor integrity, content rendering, and form behavior cannot be regression-tested.
- Lint and compilation cannot detect keyboard, interaction, responsive, or runtime regressions.
- Quality checks rely on a developer remembering to run them locally.

### ISS-004: Mobile Navigation Accessibility and State Handling

`src/components/layout/MobileNav.tsx` toggles a visual overlay but does not expose `aria-expanded` or `aria-controls`, assign an accessible name to the navigation region, close on Escape, move focus into the open menu, trap focus, or restore focus to the trigger. When closing, it writes `document.body.style.overflow = "unset"` instead of restoring the body's prior inline overflow value.

Impact:

- Screen-reader and keyboard users receive incomplete state and focus feedback.
- Keyboard focus can move behind the full-screen overlay.
- The component can overwrite scroll-lock state owned by another feature.

### ISS-005: Insufficient Light-Theme Accent Contrast

The light theme defines `--accent: #0ea5e9` on a white background. The measured contrast is 2.77:1. `text-accent` is used for the hero name, badges, hover/focus states, and navigation accents; white is also used over the accent in the monogram hover state.

Impact:

- The combination fails WCAG 2.1 AA's 4.5:1 requirement for normal text and is below the 3:1 threshold for large text and meaningful graphical states.
- Focus, hover, and branded text can be difficult to perceive in the light theme.

### ISS-006: Reduced Motion Is Not Respected

`src/app/globals.css` enables smooth scrolling and body color transitions globally. The hero status and `SectionHeading` use continuous `animate-pulse`, with more Motion-based animation planned. There is no `prefers-reduced-motion` override.

Impact:

- Users who request reduced motion still receive smooth scrolling, transitions, and continuous pulsing.
- Adding the planned entrance animations without a shared policy will amplify this accessibility gap.

### ISS-007: Network-Dependent Production Build

`src/app/layout.tsx` imports Geist and Geist Mono through `next/font/google`. A restricted-network build failed because it could not reach `fonts.googleapis.com`; the same commit built successfully when outbound access was allowed.

Impact:

- Cold builds fail in offline, restricted, or intermittently connected CI environments.
- Build reproducibility depends on an external service that is not declared as an operational prerequisite.

### ISS-008: Generic and Incomplete SEO Metadata

`src/app/layout.tsx` contains only a generic title and description. There is no `metadataBase`, canonical URL, title template, Open Graph metadata, X/Twitter card metadata, manifest, `robots.ts`, `sitemap.ts`, or social preview image. Metadata is not sourced from `siteConfig`.

Impact:

- Search results and shared links do not identify the actual portfolio owner.
- Crawlers lack explicit canonical, sitemap, and indexing guidance.
- Social previews are incomplete and inconsistent.

### ISS-009: Development Plans Are Ignored by Git

Line 43 of `.gitignore` ignores `development-plans/`. `git check-ignore` confirms that `MEMORY.md`, `ISSUES.md`, and `SOLUTIONS.md` are ignored along with the four existing plans.

Impact:

- Project decisions, roadmaps, scan findings, and remediation guidance are not preserved in normal commits.
- Other clones and collaborators cannot access the documented project state.
- The documented governance policy conflicts with repository persistence behavior.

### ISS-010: Documentation and Plan Drift

`README.md` is unchanged Create Next App boilerplate and tells contributors to edit `app/page.tsx` instead of `src/app/page.tsx`. `development-plan-01.md` still requests Framer Motion, `tailwind.config.ts`, and Prettier, while the project uses Motion, Tailwind v4 CSS-first configuration, and has no Prettier setup. Several completed Phase 1 and Phase 2 items remain unchecked in the master plan.

Impact:

- New contributors receive incorrect setup and architecture guidance.
- Multiple planning files disagree about the selected stack and progress.
- Stale instructions encourage unnecessary or conflicting configuration changes.

### ISS-011: Social-Link Ergonomics and Accessibility

Every social link, including `mailto:`, is rendered with `target="_blank"`. Footer links wrap a 16-pixel icon without padding or an explicit focus-visible style, leaving a small pointer/touch target. The custom SVGs do not explicitly inherit `aria-hidden` when their parent link already has an accessible label.

Impact:

- Email may open through an unnecessary blank browsing context.
- Footer targets are smaller than the commonly recommended 44-by-44-pixel touch area.
- Keyboard focus is less visible in the footer than on primary controls.

### ISS-012: Code and Dependency Hygiene

The social-icon selection switch is duplicated in `page.tsx` and `Footer.tsx`, and both accept a generic `string`, losing exhaustive checking from the `SocialLink` icon union. Default Create Next App SVG files are unused. `motion`, `SectionHeading`, and most content arrays are currently unused pending Phase 3. `npm ls --depth=0` also reports seven extraneous optional/WASM-related packages in the local `node_modules` tree, although it exits successfully and `npm audit` reports no vulnerabilities.

Impact:

- Duplicate mapping logic can drift as new social types are introduced.
- Unused files and dependencies obscure what the application actually needs today.
- A non-clean install can make local behavior differ from a fresh `npm ci` environment.

## Checks That Passed

These scan results are historical. Later maintenance evidence is recorded below.

- ESLint completed with zero reported errors or warnings.
- TypeScript strict compilation completed successfully.
- The production build completed successfully with network access.
- The npm registry audit reported zero known vulnerabilities.
- The repository had no tracked modifications at the start of the scan.

## Dependency Security Follow-up: November 3, 2026

### ISS-013: Vulnerable Transitive Lint Matching Dependencies

Status: remediated locally; hosted CI and deployment require a subsequent authorized release.

The uploaded main-branch audit log reported 16 moderate dependency-chain findings from [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249). The lockfile contained minimatch 3.1.5 and 10.2.6 through ESLint, its plugins, and TypeScript-ESLint. The configured moderate-severity threshold correctly returned exit code 1.

The published patch starts at 11.0.1. Current lint-package dependencies still request old APIs, so an unconditional replacement with a modern namespace export is not compatible. The logged `npm audit fix --force` suggestion would instead install ESLint 4.0.0, an inappropriate downgrade.

The local fix removes old registry minimatch packages, pins the official engine at 11.0.4, and uses an explicitly documented private workspace facade for legacy callable imports. Clean install, valid dependency-tree resolution, real lint-rule compatibility tests, and the exact CI audit command are required acceptance evidence. See SOL-013 and the workspace README for the narrow API contract and removal criteria.

The retained ESLint 9.39.5 release is marked deprecated by npm. Its major-version migration is separate compatibility work because the current React, import, and accessibility plugin peer ranges do not accept ESLint 10. This remediation does not claim that the retained toolchain has regained upstream support.

## Dependency Security Follow-up: November 17, 2026

### ISS-014: Next.js Security Advisory Failing Dependency Security Audit

Status: remediated on `pre-production` and queued for `main` release.

The scheduled `Dependency Security` workflow on `main` (`npm audit --package-lock-only --audit-level=moderate`) failed on [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h) affecting `next` `16.3.0 - 16.4.4` (and triggered Dependabot alerts #37 and #38). Dependabot PR #19 targeted `16.4.5` on `pre-production`, while PR #24 targeted `16.4.6` on `main` without updating `eslint-config-next`.

### ISS-015: Playwright 1.65.x Firefox 159 Accessibility Crash

Status: remediated via version hold and Dependabot ignore rule.

Dependabot `compatible-updates` PR #23 (and recreated PR #25) failed `Quality Gate` in `e2e/studio-accessibility.spec.ts` (`[firefox] exposes studio landmarks, labels and descriptions without axe violations`) with `locator.ariaSnapshot: Page crashed` on `/studio/posts/new`.

Playwright `1.65.0` and `1.65.1` bundle Firefox `159.0` build `1572`, which triggers an upstream null-pointer crash (Mozilla Bug 2090055 / Playwright #43967 and #44135) when `ariaLabelledByElements` is read in both the page main world (`axe.run`) and Playwright's isolated world (`ariaSnapshot` on `PostEditor`'s `aria-labelledby` preview section). The upstream fix is targeted for Playwright `1.66`.

## Dependency Security Follow-up: December 17, 2026

### ISS-016: Transitive cross-spawn, effect, and minimatch Advisories Breaking Audits and Dependabot Updates

Status: remediated via synchronized dependency, override, and lockfile updates on `pre-production`.

Scheduled `Dependency Security` on `main` (and PR checks on #30, #35, #37, #38, #39) failed with `npm audit --package-lock-only --audit-level=moderate` reporting five vulnerabilities: `cross-spawn` `7.0.6` (`GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f`), `effect` `3.20.0` pinned by `@prisma/config@7.10.1` (`GHSA-7589-6fvf-x4pw`), and `minimatch` `11.0.4` (`GHSA-cf2h-pxjq-68xw`, `GHSA-c859-jr93-m5j4`, `GHSA-hqmv-qgp3-jx75`) across `@portfolio/minimatch-engine` and `@typescript-eslint/typescript-estree`. `Dependabot Updates` also failed (`security_update_dependency_not_found`) because Dependabot cannot automatically advance the custom `tooling/minimatch-compat` alias and parent-scoped `$minimatch` overrides.

### ISS-017: Retire Temporary minimatch Compatibility Workspace After Upstream Advisory Scope Narrowing

Status: resolved; `tooling/minimatch-compat` and custom `$minimatch` overrides removed on `pre-production`.

Upstream narrowed `GHSA-g3hv-75wg-m249` to `>= 7.0.0, < 11.0.1`, removing `3.1.5` from `npm audit` findings, while `typescript-eslint@8.76.0` moved `@typescript-eslint/typescript-estree` from `minimatch@^10.2.2` to `^11.0.1` (`11.0.13`). Retaining `tooling/minimatch-compat` and its `$minimatch` overrides was no longer necessary to pass `--audit-level=moderate` cleanly and caused `Dependabot Updates` failures on `minimatch`.

## Dependency Security Follow-up: December 22, 2026

### ISS-018: Transitive mysql2 Advisory Pinned by Prisma 7.10.1

Status: resolved via scoped `overrides` in `package.json`; released through `pre-production` to `main`.

Both scheduled `Dependency Security` (run `#87` on `main`, `npm audit --package-lock-only --audit-level=moderate`) and `Dependabot Updates` (run `#59` on `main`, `npm_and_yarn in /. for mysql2 - Update #1811218121`) failed on [GHSA-f763-mv98-7rv9](https://github.com/advisories/GHSA-f763-mv98-7rv9) (High severity SQL injection under `NO_BACKSLASH_ESCAPES`, Dependabot alert `#52` affecting `mysql2 <= 3.24.6`).

`prisma@7.10.1` pins exact `"mysql2": "3.24.4"` (and Prisma 8 remains a release candidate at `8.0.0-rc.45`), so `npm audit` offered only a breaking downgrade to `prisma@6.19.3`, which Dependabot rejected with `security_update_not_possible` (`downgrades_dependencies`). See SOL-018.

## Dependency Security Follow-up: December 29, 2026

### ISS-019: Prisma 8.0.1 Major Bump Breaking postinstall, Vercel Preview, and Dependency Security

Status: resolved by closing PR `#50`, deleting its branch, and ignoring Prisma major bumps in `.github/dependabot.yml`.

Dependabot PR `#50` bumped only `prisma` from `7.10.1` to `8.0.1` while `@prisma/client` and `@prisma/adapter-pg` remained at `7.10.1` (`latest`). Both Vercel preview deployment `dpl_8u6jRbtM7Af587DxiiXqRKXJZnbU` and `Quality Gate` run `52222946752` failed in `postinstall` (`npm error code 2`) with `[CLI.V7_COMMAND] prisma generate is a Prisma 7 command and is not available in Prisma 8`. `Dependency Security` run `52222946618` also failed because `prisma@8.0.1` introduced `tar@7.5.24` (`<= 8.0.1`, 22 high-severity advisories). See SOL-019.
