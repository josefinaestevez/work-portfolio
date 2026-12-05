# CLAUDE.md

Personal portfolio website, published at https://josefinaestevez.github.io/work-portfolio/. See `README.md`.

## Stack

- Nuxt 3 (Vue 3), statically generated.
- Tailwind CSS (`@nuxtjs/tailwindcss`) plus SCSS in `assets/css/`.
- Heroicons (`@heroicons/vue`).
- ESLint 9 (`@nuxt/eslint-config`, flat config in `eslint.config.mjs`) with `eslint-config-prettier`; Prettier runs as its own check.
- Deployed to GitHub Pages by `.github/workflows/pages.yml` from `master`.

## Run, test, build

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run format         # Prettier (write)
npm run format:check   # Prettier (check, as in CI)
NUXT_APP_BASE_URL=/work-portfolio/ npm run generate     # same output as the Pages workflow
NUXT_APP_BASE_URL=/work-portfolio/ npm run check:site   # routes, internal links and assets in .output/public
npx playwright install chromium   # once, and after upgrading Playwright
npm run test:e2e       # browser smoke tests on .output/public (generate with the base URL first); serves on port 4327
npm run lighthouse     # builds, then audits every page with Lighthouse CI (needs Node 22.19+ and Chrome)
```

- Test: no unit tests. `check:site` (`scripts/check-site.mjs`) checks the generated output: every prerendered route exists, and every internal link and asset resolves under the base URL. Playwright smoke tests (`e2e/`, desktop and mobile Chromium) run against the same output, served by `scripts/serve-site.mjs`: pages render without console errors or axe violations, the mobile menu works, the CV downloads. Select elements by role and text, not by CSS class or component.
- CI: `pages.yml` runs lint, `format:check`, `generate`, `check:site` and `test:e2e` on every PR to `master`, and deploys on push if they pass. `links.yml` checks external links weekly (lychee), without blocking PRs. `lighthouse.yml` audits every page on each PR and fails below the minimums in `lighthouserc.json` (performance 85, accessibility 95, best practices 95, SEO 95); scores go to the job summary.

## Structure

```
pages/        Routes: index, about, projects, skills, feedback, contact (all prerendered)
components/   Section components; cards/ and icons/ subfolders
layouts/      default.vue: shared navigation and footer
composables/  usePublicPath (prefixes asset paths with the Pages base URL)
data/         Static content (feedback.ts)
types/        Shared TypeScript types
assets/css/   tailwind.scss (palette, typography) and page styles
public/       Images, resume PDF, robots.txt, sitemap.xml
e2e/          Playwright browser smoke tests
```

## Conventions

- Vue SFCs: components with logic use `<script setup>`; presentational ones (icons, `Footer.vue`) are template-only. PascalCase file names; single-word component names are allowed.
- Prettier: single quotes, no semicolons, trailing commas (es5), 2 spaces, 80 columns.
- Styling: shared palette and typography in `assets/css/tailwind.scss`, semantic classes (`surface-card`, `project-card`) with Tailwind utilities. TODO: confirm whether new styles should go in SCSS classes or inline utilities.
- Paths to files in `public/` go through `usePublicPath()` so they work under the `/work-portfolio/` base path.
- New pages must be added to `nitro.prerender.routes` in `nuxt.config.ts` (link crawling is off), to `collect.url` in `lighthouserc.json` and to `pages` in `e2e/pages.spec.ts`.

## Workflow

Claude Code commands live in `.claude/commands/`:

- `/qa-feature <description>`: run before every deploy.
- `/qa-app`: full QA pass before releases or sharing the project.
- `/code-review [path]`: periodic code-quality review.

Reports are saved in `docs/code-review.md` and `docs/qa/`.
