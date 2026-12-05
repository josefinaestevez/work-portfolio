# CLAUDE.md

Personal portfolio website, published at https://josefinaestevez.github.io/work-portfolio/. See `README.md`.

## Stack

- Nuxt 3 (Vue 3), statically generated.
- Tailwind CSS (`@nuxtjs/tailwindcss`) plus SCSS in `assets/css/`.
- Heroicons (`@heroicons/vue`).
- ESLint (`plugin:nuxt`, `plugin:vue/vue3-recommended`) with Prettier.
- Deployed to GitHub Pages by `.github/workflows/pages.yml` from `master`.

## Run, test, build

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run format     # Prettier
NUXT_APP_BASE_URL=/work-portfolio/ npm run generate   # same output as the Pages workflow
```

- Test: no automated tests are set up.
- The Pages workflow builds the site on every PR to `master` (the closest thing to CI).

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
```

## Conventions

- Vue SFCs: components with logic use `<script setup>`; presentational ones (icons, `Footer.vue`) are template-only. PascalCase file names; single-word component names are allowed.
- Prettier: single quotes, no semicolons, trailing commas (es5), 2 spaces, 80 columns.
- Styling: shared palette and typography in `assets/css/tailwind.scss`, semantic classes (`surface-card`, `project-card`) with Tailwind utilities. TODO: confirm whether new styles should go in SCSS classes or inline utilities.
- Paths to files in `public/` go through `usePublicPath()` so they work under the `/work-portfolio/` base path.
- New pages must be added to `nitro.prerender.routes` in `nuxt.config.ts` (link crawling is off).

## Workflow

Claude Code commands live in `.claude/commands/`:

- `/qa-feature <description>`: run before every deploy.
- `/qa-app`: full QA pass before releases or sharing the project.
- `/code-review [path]`: periodic code-quality review.

Reports are saved in `docs/code-review.md` and `docs/qa/`.
