# CLAUDE.md

Personal portfolio website, published at https://josefinaestevez.github.io/work-portfolio/. See `README.md`.

## Stack

- Nuxt 4 (Vue 3), statically generated.
- Tailwind CSS (`@nuxtjs/tailwindcss`) plus SCSS in `app/assets/css/`.
- Heroicons (`@heroicons/vue`).
- ESLint 9 (`@nuxt/eslint-config`, flat config in `eslint.config.mjs`) with `eslint-config-prettier`; Prettier runs as its own check.
- Deployed to GitHub Pages by `.github/workflows/pages.yml` from `master`.
- `overrides` in `package.json` force `tar` 8 and, under `readdir-glob`, `minimatch` 11 to clear audit findings (#32); Nuxt 4 still pulls in vulnerable versions through `nitropack` and `archiver`. Remove them once upstream packages require patched versions.

## Run, test, build

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck      # vue-tsc over the whole app (nuxi typecheck)
npm run format         # Prettier (write)
npm run format:check   # Prettier (check, as in CI)
NUXT_APP_BASE_URL=/work-portfolio/ npm run generate     # same output as the Pages workflow
NUXT_APP_BASE_URL=/work-portfolio/ npm run check:site   # routes, internal links and assets in .output/public
npx playwright install chromium   # once, and after upgrading Playwright
npm run test:e2e       # browser smoke tests on .output/public (generate with the base URL first); serves on port 4327
npm run lighthouse     # builds, then audits every page with Lighthouse CI (needs Node 26+ and Chrome)
```

- Test: no unit tests. `check:site` (`scripts/check-site.mjs`) checks the generated output: every prerendered route exists, `sitemap.xml` lists exactly those routes, and every internal link and asset resolves under the base URL. Playwright smoke tests (`e2e/`, desktop and mobile Chromium) run against the same output, served by `scripts/serve-site.mjs`: pages render without console errors or axe violations, the mobile menu works, the CV downloads. Select elements by role and text, not by CSS class or component.
- CI: `pages.yml` (job `check`; `check` and `lighthouse` are the required status checks in the `master` ruleset, so renaming a job means re-running `scripts/apply-repo-settings.sh` from project-template) runs lint, `format:check`, `typecheck`, `generate`, `check:site` and `test:e2e` on every PR to `master`, and deploys on push if they pass. `links.yml` checks external links weekly (lychee), without blocking PRs. `lighthouse.yml` audits every page on each PR and fails below the minimums in `lighthouserc.json` (performance 85, accessibility 95, best practices 95, SEO 95); scores go to the job summary.

## Structure

```
app/          The Nuxt source directory (`~` points here): app.vue, error.vue and
  pages/        Routes: index, about, projects, skills, feedback, contact (all prerendered)
  components/   PageIntro and section components; art/, cards/ and icons/ subfolders
  layouts/      default.vue: shared navigation and footer
  composables/  usePublicPath (prefixes asset paths with the Pages base URL), usePageSeo, useSiteUrl
  data/         Static content (career, feedback, hobbies, projects, skills)
  types/        Shared TypeScript types and the `landing` page meta declaration
  assets/css/   tailwind.scss (palette, typography) and page styles
public/       Images, resume PDF, sitemap.xml
e2e/          Playwright browser smoke tests
```

## Conventions

- Vue SFCs: components with logic use `<script setup lang="ts">` with type-based
  `defineProps<{ ... }>()`; presentational ones (the icons) are template-only. PascalCase file names; single-word component names are allowed.
- Prettier: `.prettierrc` is the source of truth. It is a copy of the shared config in `project-template` (`core/.prettierrc`: double quotes, semicolons, trailing commas (es5), 2 spaces, 120 columns, Markdown code blocks left as written); change it there first.
- Styling: utilities for one-off layout, semantic classes (`surface-card`,
  `project-card`) for anything repeated. Shared palette and typography live in
  `app/assets/css/tailwind.scss`.
- Colours: use the tokens, as utilities (`text-muted`, `bg-tint`) or
  `var(--muted)` in stylesheets. Add new ones as a variable in
  `app/assets/css/tailwind.scss` and a colour in `tailwind.config.mjs`. Colours used
  by a single illustration stay in its component. The tokens don't support
  opacity modifiers: `bg-plum/50` generates nothing.
- Breakpoints: Tailwind's `sm` (640px), `md` (768px, mobile to desktop) and `lg`
  (1024px). Write mobile-first, with `sm:`/`md:`/`lg:` or `@screen md` in
  stylesheets; no custom pixel media queries.
- Images below the fold use `loading="lazy"`. As a guideline, size new image
  files to at most about twice their displayed size (some existing files are
  larger).
- Content lists live in `app/data/`, typed from `app/types/`, without HTML strings or
  `v-html`.
- Page headers use the `PageIntro` component.
- Name, role, email, social links and the default description come from `app/data/site.ts`. Every page sets its title and description with `usePageSeo()`.
- Paths to files in `public/` go through `usePublicPath()` so they work under the `/work-portfolio/` base path.
- New pages must be added to `nitro.prerender.routes` in `nuxt.config.ts` (link crawling is off), to `collect.url` in `lighthouserc.json`, to `pages` in `e2e/pages.spec.ts` and to `public/sitemap.xml`.

## Workflow

Claude Code commands live in `.claude/commands/`:

- `/qa-feature <description>`: run before every deploy.
- `/qa-app`: full QA pass before releases or sharing the project.
- `/codebase-audit [path]`: periodic review of code quality, security and scalability.
- `/readme [focus]`: check the README against the code and rewrite it.

Reports are saved in `docs/codebase-audit.md` and `docs/qa/`.

Findings we keep from these commands become GitHub issues labelled `P0` (exploitable now or breaks the app), `P1` or `P2`; fixes close them (`Closes #N`).
