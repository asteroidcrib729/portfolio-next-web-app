# Portfolio Site Project Documentation & Governance

## 1. Technical Baseline

- **Framework:** Next.js 16.5.3 (App Router, Turbopack)
- **Runtime & UI Library:** React 19.3.1 & React DOM 19.3.1
- **Compiler:** React Compiler enabled (`reactCompiler: true` in `next.config.ts`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tailwindcss: ^4`)
- **Language:** TypeScript 5.9 (`strict` mode)
- **Theme System:** `next-themes` v0.4.6 (`class` dark/light mode with zero-flicker hydration)
- **Icons & Motion:** `lucide-react` v1.96.0, `react-icons` v5.7.0, `motion` v15.0.3
- **Fonts:** Self-hosted Geist Sans and Geist Mono via `geist` v1.10.0
- **Persistence:** Prisma ORM/Client v7.10.1 with isolated PostgreSQL database projects
- **Testing & CI:** Vitest v5, Testing Library, jsdom, axe-core, Playwright, GitHub Actions

---

## 2. Planning & Governance Standard

All project planning documents reside in the `development-plans/` directory and follow the naming convention `development-plan-xx.md`. Analysis artifacts use `MEMORY.md`, `ISSUES.md`, and `SOLUTIONS.md` in `development-plans/`. The directory is versioned and must not be added to `.gitignore`.

Prettier 3.10.3 supplies whole-project formatting through `npm run format` and read-only verification through `npm run format:check`, enforced in `npm run check` and GitHub Actions with LF line endings.

Use standard ASCII hyphens in prose and page metadata instead of typographic dashes or doubled-hyphen punctuation. Preserve required syntax in CLI options, CSS custom properties, SQL comments, and Markdown/Mermaid structures. `src/test/hyphenation.test.ts` scans tracked authored text, excluding binary files and the approved PDF.

Build-time lint matching uses native npm resolution without custom workspace adapters: `eslint@9` and its legacy plugins resolve to `minimatch@3.1.5`, while `typescript-eslint@8.76.0` (`@typescript-eslint/typescript-estree`) resolves to patched `minimatch@11.0.13`. Keep `src/test/minimatchCompatibility.test.ts` regression coverage and the moderate dependency-audit threshold intact without forcing incompatible registry exports into legacy lint plugins.

Markdown files follow markdownlint spacing rules (**MD022**, **MD032**, **MD012**).

---

## 3. Recent Work & Archived History

- **Milestones 1-15:** Archived cleanly in [development-plans/MILESTONE-LOG.md](development-plans/MILESTONE-LOG.md).
- **Milestone 16 (Audit Remediation & Showcase Launch):** Deleted the three stale Dependabot branches and merged local tracking branch, replaced placeholder self-cards in `src/data/siteConfig.ts` with 8 verified shipped repositories and category filtering in `src/components/sections/Projects.tsx`, added an accessible HTML resume section above the PDF preview on `/resume`, overhauled `README.md` with light/dark desktop screenshots, and streamlined this root file while preserving governance rules.
- **Milestone 17 (Dependabot Resolution & `mysql2` Security Override):** Merged Dependabot PRs `#47` (`next` and `eslint-config-next` `16.5.3`) and `#48` (`lucide-react` `^1.94.0` and `@playwright/test` `1.66.1`) with stale branch deletion, and added a scoped `"prisma": { "mysql2": "3.27.0" }` override in `package.json` to remediate `GHSA-f763-mv98-7rv9` (Dependabot alert `#52`) while retaining stable `prisma@7.10.1`.
- **Milestone 18 (Compatible Updates & Prisma 8 Hold):** Merged Dependabot PR `#51` (`lucide-react` `^1.96.0`, `@vitejs/plugin-react` `^6.4.0`, `vite` `^8.4.6`), closed breaking PR `#50` (`prisma` `8.0.1`, which failed Vercel preview and `Quality Gate` on removed `prisma generate` and introduced vulnerable `tar@7.5.24`), removed both stale Dependabot branches, and ignored `prisma` / `@prisma/*` major bumps in `.github/dependabot.yml`.

---

## 4. Directory Layout

Local consolidated artifacts stay under Git-ignored `.local/` (`env/`, `next/`, `cache/`, `test-results/`, `playwright-report/`).

- `content/articles/` - Versioned journal article source and metadata
- `development-plans/` - Plans, audit notes, `MEMORY.md`, `ISSUES.md`, `SOLUTIONS.md`, `MILESTONE-LOG.md`, and README screenshots
- `e2e/` - Playwright cross-browser, editorial, and accessibility checks
- `prisma/` & `prisma.config.ts` - Prisma 7 schema and committed migrations
- `public/resume/faraz-hussain-resume.pdf` & `public/signature-logo.svg` - Static public resume PDF and signature brand mark
- `src/` - App Router routes (`/`, `/blog`, `/privacy`, `/quality`, `/resume`, `/studio`), components, typed config (`src/data/siteConfig.ts`), Prisma/SEO/auth helpers, and Vitest specs
- `.github/workflows/` - `quality.yml`, `security.yml`, `codeql.yml`, `secret-scanning.yml`, `workflow-lint.yml`, and `public-release.yml`

---

## 5. Verification & Operational Standards

- Standard local check: `npm run check` (`format:check`, `lint`, `typecheck`, `test`, `build`)
- Full cross-browser suite: `npm run check:full` (includes `test:e2e`; CI runs Chromium, Firefox, WebKit, mobile Chromium, plus Postgres migration and concurrency tests)
- Security & dependency checks: `npm run security:secrets`, `npm run lint:workflows`, `npm audit --package-lock-only --audit-level=moderate`
- Production live check: `npm run verify:public -- https://faraz-hussain-portfolio.vercel.app`
- Known limitations kept explicit on `/quality`: automated accessibility scans do not substitute for human screen-reader (NVDA/VoiceOver) sessions.
