# Recommended Codebase Solutions

## Purpose

Each solution below maps directly to an issue in `ISSUES.md`. The order reflects the recommended implementation sequence: make the portfolio truthful and complete first, then close accessibility and reliability gaps, establish automated quality gates, and finish documentation cleanup.

Compliance-specific remedies implemented on 2026-09-21 are documented in
`COMPLIANCE-AUDIT.md`; operational controls are documented in
`COMPLIANCE-OPERATIONS.md`.

## Implementation Status

All twelve solution groups were implemented on 2026-09-10. Owner confirmation of the public biography and final production environment values remains a launch prerequisite rather than a source-code defect. The newest feature roadmap is documented in `development-plan-05.md`.

## Solution Summary

| Solution | Resolves | Priority  | Recommended outcome                                                                        |
| -------- | -------- | --------- | ------------------------------------------------------------------------------------------ |
| SOL-001  | ISS-001  | Immediate | Replace all sample identity, URLs, history, projects, and claims with verified owner data. |
| SOL-002  | ISS-002  | Immediate | Implement and assemble all six planned section components.                                 |
| SOL-003  | ISS-003  | High      | Add component, interaction, end-to-end, and CI coverage.                                   |
| SOL-004  | ISS-004  | High      | Make the mobile menu keyboard-safe, stateful, and non-destructive.                         |
| SOL-005  | ISS-005  | High      | Adopt an accessible light accent and verify every token pairing.                           |
| SOL-006  | ISS-006  | High      | Add a shared reduced-motion policy in CSS and Motion components.                           |
| SOL-007  | ISS-007  | Medium    | Self-host fonts or deliberately use system fonts for hermetic builds.                      |
| SOL-008  | ISS-008  | Medium    | Implement owner-specific metadata, crawler files, and preview assets.                      |
| SOL-009  | ISS-009  | Medium    | Version the development-plans directory or explicitly document local-only intent.          |
| SOL-010  | ISS-010  | Medium    | Replace boilerplate docs and reconcile all roadmap terminology and status.                 |
| SOL-011  | ISS-011  | Low       | Normalize external-link behavior, touch targets, focus rings, and icon semantics.          |
| SOL-012  | ISS-012  | Low       | Centralize icon rendering and clean unused assets/dependency state.                        |

## Detailed Solutions

### SOL-001: Replace and Validate Portfolio Content

Collect approved source-of-truth content from the portfolio owner and update `siteConfig.ts` in one pass:

- Real name, title, location, status, email, and biography.
- Profile-specific GitHub, LinkedIn, and X URLs.
- Real project repository/demo URLs, screenshots, responsibilities, and outcomes.
- Accurate employment history, employer URLs, dates, locations, and technologies.
- Quantified claims backed by evidence; remove any metric that cannot be substantiated.

Add a lightweight content validation test that rejects `example.com`, root social domains, empty strings, duplicate IDs, and unsupported URL protocols.

Acceptance criteria:

- No placeholder domain, identity, company, project, or unsupported claim remains.
- Every visible link reaches its intended destination.
- The owner has reviewed all public claims.

### SOL-002: Complete the Section Architecture

Follow `development-plan-04.md` and create:

- `src/components/sections/Hero.tsx`
- `src/components/sections/About.tsx`
- `src/components/sections/Skills.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/sections/Experience.tsx`
- `src/components/sections/Contact.tsx`

Move hero markup out of `page.tsx`, consume all typed datasets, use `SectionHeading` consistently, and keep `page.tsx` as a simple assembly layer. Give each section a stable ID and `scroll-mt-16` or equivalent so sticky navigation does not cover its heading. For the contact form, choose and document a real delivery mechanism, server-side validation, spam protection, error handling, and privacy behavior before enabling submission.

Acceptance criteria:

- All navigation targets render substantive content instead of phase placeholders.
- All current data exports are intentionally consumed or removed.
- Contact submission has a verified success and failure path.

### SOL-003: Establish Automated Testing and CI

Add a staged test strategy:

- Vitest and React Testing Library for component behavior, content mapping, and theme/menu state.
- Automated accessibility assertions with `axe-core` or an equivalent test integration.
- Playwright for keyboard navigation, mobile-menu focus, anchor scrolling, theme persistence, broken links, and contact submission.
- A CI workflow that runs a clean install, lint, TypeScript, tests, and production build on pull requests.

Add explicit `typecheck`, `test`, `test:e2e`, and optionally `check` scripts to `package.json` so local and CI commands match.

Acceptance criteria:

- Pull requests cannot merge when lint, typing, tests, or build fail.
- Critical navigation and theme flows have regression coverage.
- CI starts from `npm ci`, not the developer's existing `node_modules` state.

### SOL-004: Harden Mobile Navigation

Treat the overlay as a controlled disclosure or modal navigation:

- Add a stable overlay ID, `aria-expanded`, and `aria-controls` to the trigger.
- Give the navigation an accessible label.
- Close on Escape and after selecting a link.
- Move focus to the first menu item on open, constrain focus while open, and restore focus to the trigger on close.
- Preserve the previous body overflow value and restore that exact value during cleanup.
- Consider a native `dialog` with carefully tested semantics or a small established focus-management primitive if hand-written trapping becomes complex.

Acceptance criteria:

- The entire flow works with keyboard alone and common screen readers.
- Tabbing cannot reach obscured page controls while the overlay is open.
- Opening and closing does not corrupt pre-existing body scroll state.

### SOL-005: Correct the Accent Palette

Replace the light accent with a darker blue that reaches at least 4.5:1 against light surfaces. For example, `#0369a1` has substantially stronger contrast against white and supports white foreground text more reliably than the current cyan. Do not accept a candidate solely by visual inspection.

Audit these combinations with an automated contrast checker:

- Accent text on background, card, and muted surfaces.
- Accent foreground on solid accent controls.
- Focus rings and borders against adjacent colors.
- Muted text in both themes.

Acceptance criteria:

- Normal text reaches at least 4.5:1.
- Large text and meaningful non-text states reach at least 3:1.
- Light and dark token combinations are included in an accessibility regression test.

### SOL-006: Honor Reduced-Motion Preferences

Add a global `@media (prefers-reduced-motion: reduce)` rule that disables smooth scrolling, minimizes non-essential transition duration, and stops continuous decorative animation. In Motion components, use the library's reduced-motion hook or configuration to replace large transforms and staggered movement with an instant or subtle opacity-only state.

Decorative status dots should be static for reduced-motion users. Functional feedback must remain understandable without animation.

Acceptance criteria:

- Enabling reduced motion stops pulsing and smooth scrolling.
- Planned section animations have a no-motion or minimal-motion variant.
- No interaction depends on animation to communicate state.

### SOL-007: Make Font Loading Hermetic

Preferred approach: commit licensed Geist font files and load them with `next/font/local`. If repository size or licensing policy makes that undesirable, remove `next/font/google` and use a documented system-font stack. Keep remote Google fonts only if network access is an explicit, monitored CI prerequisite.

Acceptance criteria:

- A clean production build succeeds without outbound network access.
- Font files and licenses are documented and versioned when self-hosted.
- There is no layout shift caused by an unplanned fallback.

### SOL-008: Complete SEO and Sharing Metadata

Drive metadata from verified site configuration and add:

- Owner-specific default title, title template, and description.
- Production `metadataBase`, canonical URL, keywords only where useful, authorship, and creator data.
- Open Graph and X/Twitter card fields with a purpose-built preview image.
- `src/app/robots.ts`, `src/app/sitemap.ts`, and optionally `manifest.ts`.
- Per-project metadata later if projects receive dedicated routes.

Acceptance criteria:

- Search snippets and link previews show the correct owner and production URL.
- Sitemap and robots endpoints build and return valid content.
- Preview assets are tested at their target aspect ratio.

### SOL-009: Resolve the Git Ignore Conflict

Remove `development-plans/` from `.gitignore` so plans and analysis reports can be reviewed and committed. If the directory intentionally contains private material, split it into a versioned public planning directory and a clearly named ignored private-notes directory rather than silently ignoring everything.

Acceptance criteria:

- `git status --short` shows changes to the three requested analysis files.
- A fresh clone contains the plans needed to understand project decisions.
- Any confidential planning content has a separate, explicit storage policy.

### SOL-010: Reconcile Documentation

Replace the default README with project-specific documentation covering purpose, current maturity, prerequisites, npm commands, source layout, content editing, testing, build network/font behavior, and deployment. Update older plans to use Motion rather than Framer Motion, Tailwind v4 CSS-first configuration rather than `tailwind.config.ts`, and the actual formatter policy. Check completed master-roadmap tasks and reference the detailed phase plans instead of duplicating stale instructions.

Acceptance criteria:

- README commands and paths work from a clean clone.
- All plans agree on the selected libraries and configuration model.
- Roadmap checkboxes accurately reflect completed work.

### SOL-011: Normalize Link Interaction

Create a shared social-link component that:

- Uses `target="_blank"` and `rel="noopener noreferrer"` only for HTTP(S) destinations intended to open separately.
- Leaves `mailto:` links in the current browsing context.
- Provides at least a 44-by-44-pixel interactive area in the hero and footer.
- Adds a visible `focus-visible` ring consistent with buttons.
- Marks decorative nested SVGs `aria-hidden="true"` and keeps the accessible name on the anchor.

Acceptance criteria:

- Email launches without creating an unnecessary blank tab.
- Pointer and keyboard targets are consistent and clearly visible.
- Automated accessibility checks report no unnamed or duplicate graphic announcements.

### SOL-012: Clean Code and Installed Dependencies

Replace duplicated icon switches with an exhaustive typed map keyed by `SocialLink["icon"]`, ideally inside the shared social-link component. Remove unused starter SVGs once confirmed unnecessary. Retain `motion` and the enriched data only while Phase 3 implementation is active; otherwise remove dormant dependencies and exports until needed.

Recreate dependency state with `npm ci` in a clean environment. Use `npm prune` only if the existing local installation must be repaired, then confirm `npm ls --depth=0` no longer reports extraneous packages.

Acceptance criteria:

- Social icon handling has one typed implementation with exhaustive coverage.
- No unexplained starter assets or dormant production dependencies remain.
- A clean install, lint, typecheck, test suite, and production build all pass.

## Recommended Execution Order

1. Approve and install truthful production content.
2. Implement the missing sections and contact delivery path.
3. Fix contrast, reduced motion, mobile navigation, and link accessibility.
4. Self-host fonts and complete SEO assets.
5. Add tests and enforce all checks in CI.
6. Version and reconcile the repository documentation.
7. Finish low-risk cleanup and rerun every quality gate.

## Dependency Security Follow-up: November 3, 2026

### SOL-013: Use the Patched Matching Engine Without Disabling Lint Rules

- Keep the existing ESLint, Next.js lint configuration, React, import, and accessibility rule packages rather than forcing incompatible major upgrades or downgrades.
- Supply the private `tooling/minimatch-compat` workspace as the root development matching dependency. Parent-scoped overrides cover the seven known lint consumers without changing CI's moderate-severity audit threshold.
- Pin the actual official matching implementation to minimatch 11.0.4 through `@portfolio/minimatch-engine`, an explicit npm alias with a registry integrity hash in the lockfile. The local workspace shares the engine baseline version but is explicitly a compatibility facade, not an unmodified upstream package. No old matching code is bundled or relabelled.
- Forward callable, named-helper, and class APIs. Supply only the `.test()` predicate required by the legacy import rule's `makeRe` use; do not claim general RegExp compatibility.
- Verify old consumers and modern parser consumers independently, execute real import/React/accessibility lint canaries, and bound the advisory's preprocessing case in a memory- and time-limited child process.
- Validate `npm ci`, `npm ls minimatch --all`, `npm ls --depth=0`, and the exact `npm audit --package-lock-only --audit-level=moderate` command. Reject an audit-only result if the dependency tree is invalid.
- Re-run formatting, lint, strict types, the full unit suite, production build, and local browser regression coverage. Hosted success must not be claimed before the changed code is released and its workflows run.

Initial relative-file override attempts were rejected after clean-install or installed-tree checks exposed invalid links. The final workspace lockfile contains only the intentional workspace link and official patched registry implementations. It performs no install-time third-party source patches and adds no application-runtime imports.

Remove this compatibility layer when every lint consumer supports patched APIs natively. Review ESLint 10 together with plugin peer compatibility as separate maintenance; do not suppress the existing deprecation warning or use `--force` to bypass it.

## Dependency Security Follow-up: November 17, 2026

### SOL-014: Upgrade Next.js and ESLint Config Next Together to 16.4.6

- Upgrade both `next` and `eslint-config-next` from `16.4.3` to `16.4.6` in `package.json` and `package-lock.json` via `pre-production` and release through a pull request to `main`, matching the repository's `next-react` grouping and release gate.
- Validate that `tooling/minimatch-compat`, `npm ls minimatch --all`, `npm audit --package-lock-only --audit-level=moderate`, and the full quality gate pass after upgrading.

### SOL-015: Hold Playwright at 1.64.1 Until 1.66 While Accepting Safe Updates

- Keep `@playwright/test` pinned at `"1.64.1"` in `package.json` so Firefox `e2e/studio-accessibility.spec.ts` retains complete `axe-core`, `ariaSnapshot`, and `aria-labelledby` coverage without degrading ARIA semantics or weakening accessibility checks.
- Add an explicit `ignore` rule for `@playwright/test` `versions: ["1.65.x"]` in `.github/dependabot.yml` referencing Mozilla Bug 2090055 and Playwright #44135 so Dependabot skips `1.65.x` and resumes automatically with `1.66.0`.
- Apply all safe compatible updates (`dotenv`, `geist`, `lucide-react`, `motion`, `@tailwindcss/postcss`, `tailwindcss`, `@vitejs/plugin-react`, `prettier`, `vite`, `vitest`, and `jsdom`), refresh `package-lock.json`, and run `npm ci`, `npm audit`, `npm run check`, and cross-browser E2E gates.

## Dependency Security Follow-up: December 17, 2026

### SOL-016: Synchronize Security Overrides and Upgrade Toolchain to Latest Stable Releases

- Refresh transitive `cross-spawn` to `7.1.2` in `package-lock.json`.
- Add `"@prisma/config": { "effect": "3.22.6" }` under root `overrides` to resolve `GHSA-7589-6fvf-x4pw` with the latest patched `3.22.x` release while preserving latest stable Prisma `7.10.1` (`8.0.0-rc.43` remains a release candidate).
- Synchronize `tooling/minimatch-compat` (`version` and `@portfolio/minimatch-engine`), root `minimatch`, and `src/test/minimatchCompatibility.test.ts` to `11.0.13`, keeping `@typescript-eslint/typescript-estree` deduped onto the same patched baseline without modifying lint rules or audit thresholds.
- Upgrade application and test dependencies to latest compatible stable versions (`next` and `eslint-config-next` `16.5.2`, `geist` `1.10.0`, `lucide-react` `1.93.0`, `motion` `15.0.3`, `tailwind-merge` `3.7.3`, `@playwright/test` `1.66.0`, `@testing-library/jest-dom` `8.0.0`, `@types/node` `24.19.5`, `@types/react` `19.3.4`, `@vitejs/plugin-react` `6.3.1`, `axe-core` `4.14.1`, `jsdom` `31.3.0`, `prettier` `3.10.3`, `vite` `8.4.4`, and `vitest` `5.1.2`), and remove the now-resolved Playwright `1.65.x` ignore rule from `.github/dependabot.yml`.
- Update workflow Action commit pins (`actions/setup-node` `v7.2.0`, `actions/dependency-review-action` `v5.0.1`, `github/codeql-action` `v4.39.7`) and release via `pre-production` to `main`, resolving open PRs (#30, #35, #37, #38, #39).

### SOL-017: Retire `tooling/minimatch-compat` via `typescript-eslint@8.76.0` and Native Resolution (Supersedes `SOL-013`)

- Remove `tooling/minimatch-compat/`, `"workspaces"`, root `"minimatch"`, and the seven `$minimatch` override blocks from `package.json`, keeping `"@prisma/config": { "effect": "3.22.6" }`.
- Update `typescript-eslint` to `8.76.0` in `package-lock.json` so `@typescript-eslint/typescript-estree` resolves directly to patched `minimatch@11.0.13`, while ESLint 9 and its plugins resolve naturally to `minimatch@3.1.5`.
- Update `src/test/minimatchCompatibility.test.ts` to enforce native contract compatibility, absence of workspace/override links and vulnerable `minimatch` versions in `package-lock.json`, memory-bounded `11.0.13` preprocessing checks, and real ESLint rule execution.
- Validate `npm ci`, `npm ls minimatch --all`, `npm audit --package-lock-only --audit-level=moderate`, and `npm run check:full`, then release through `pre-production` to `main`.

## Dependency Security Follow-up: December 22, 2026

### SOL-018: Scoped mysql2 Override for Prisma CLI Without Downgrading Prisma

- Merge Dependabot PRs `#47` (`next` and `eslint-config-next` `16.5.3`) and `#48` (`lucide-react` `^1.94.0` and `@playwright/test` `1.66.1`) into `pre-production` and delete their remote Dependabot branches.
- Add `"prisma": { "mysql2": "3.27.0" }` under root `overrides` in `package.json` alongside `"@prisma/config": { "effect": "3.22.6" }` so `prisma@7.10.1` resolves patched `mysql2@3.27.0` instead of vulnerable `3.24.4` without downgrading to `prisma@6.19.3` or adopting `8.0.0-rc.45`.
- Note that this portfolio uses PostgreSQL (`@prisma/adapter-pg`), keeping `mysql2` scoped strictly to `prisma` dev CLI dependencies. Revisit or remove the override once a stable Prisma release natively requires `mysql2 >= 3.25.0`.
- Validate `npm audit --package-lock-only --audit-level=moderate`, `npm ls mysql2`, `npx prisma validate`, `npx prisma generate`, `npm run lint:workflows`, `npm run security:secrets`, and `npm run check:full`, then release from `pre-production` to `main`.

## Dependency Security Follow-up: December 29, 2026

### SOL-019: Hold Prisma on 7.x and Merge Compatible Updates

- Merge Dependabot PR `#51` (`lucide-react` `^1.96.0`, `@vitejs/plugin-react` `^6.4.0`, `vite` `^8.4.6`) into `pre-production` and delete its remote branch.
- Close Dependabot PR `#50` (`prisma` `7.10.1 -> 8.0.1`) and delete its remote branch rather than merging a breaking CLI rewrite or vulnerable `tar@7.5.24` dependency tree.
- Add `version-update:semver-major` ignore rules for `prisma` and `@prisma/*` in `.github/dependabot.yml` so Dependabot stays on `7.x` until an intentional Prisma 8 migration when client/adapter packages support it.
- Verify `npm ci`, `npm audit --package-lock-only --audit-level=moderate`, `npm run lint:workflows`, `npm run security:secrets`, and `npm run check`, then release from `pre-production` to `main`.
