# Josefina Estevez · Portfolio

My personal portfolio: selected work, career timeline, skills, side projects and
feedback from colleagues.

**Live:** [josefinaestevez.github.io/work-portfolio](https://josefinaestevez.github.io/work-portfolio/)

![Home page of the portfolio](docs/screenshot.jpg)

## Stack

- [Nuxt 4](https://nuxt.com/) (Vue 3) and TypeScript, statically generated
- [Tailwind CSS](https://tailwindcss.com/) and [Sass](https://sass-lang.com/)
- [Heroicons](https://heroicons.com/)
- [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/)
- GitHub Actions and GitHub Pages

## Technical decisions

- **Static generation.** The site has no server endpoints, so every route is
  prerendered and served by GitHub Pages.
- **Base path.** The site lives under `/work-portfolio/`. Paths to files in
  `public/` go through the `usePublicPath()` composable.
- **Styling tokens.** Colours are CSS variables exposed as Tailwind colours, and
  layouts are mobile-first on Tailwind's `sm`, `md` and `lg` breakpoints.
- **Explicit prerender routes.** Link crawling is off because the public links
  include the base path while the build output is relative to it. Routes are
  listed in `nuxt.config.ts`.
- **Site metadata.** Name, role, email, social links and the default
  description live in [`app/data/site.ts`](app/data/site.ts). Every page sets its
  title and description with `usePageSeo()`.
- **No `robots.txt`.** Crawlers only read it at the host root, which a project
  site under `/work-portfolio/` doesn't control.
- **Checks on the built site.** `check:site` verifies that every route exists,
  `sitemap.xml` lists them, and every internal link and asset resolves under the
  base path.
- **Browser smoke tests.** Playwright runs against the built site: every page
  renders without console errors or axe violations, the mobile menu works and
  the CV downloads.
- **Quality budgets.** Lighthouse CI audits every page on each pull request and
  fails below performance 85, accessibility 95, best practices 95 or SEO 95
  (see [`lighthouserc.json`](lighthouserc.json)).
- **External links** are checked weekly, without blocking pull requests.

## Running locally

Requires Node 26 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command                | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run lint`         | ESLint                                         |
| `npm run typecheck`    | Type-check the app with vue-tsc                |
| `npm run format`       | Format with Prettier                           |
| `npm run format:check` | Check formatting, as in CI                     |
| `npm run generate`     | Generate the static site into `.output/public` |
| `npm run check:site`   | Check routes, links and assets of the output   |
| `npm run test:e2e`     | Browser smoke tests on the output (Playwright) |
| `npm run lighthouse`   | Build and audit every page (needs Chrome)      |

To reproduce the production build and its checks:

```bash
NUXT_APP_BASE_URL=/work-portfolio/ npm run generate
NUXT_APP_BASE_URL=/work-portfolio/ npm run check:site
npx playwright install chromium   # once, and after upgrading Playwright
npm run test:e2e                  # serves the output on port 4327
```

## Deployment

The [Pages workflow](.github/workflows/pages.yml) runs lint, format check,
type check, generate, the site check and the browser tests on pull requests, and
publishes `.output/public` when changes reach `master` and those checks pass. Its job is called `check`, the name the branch ruleset requires.

## Structure

```
app/          The Nuxt source directory
  pages/        Routes
  components/   Page intro, section components, illustrations, cards and icons
  layouts/      Shared navigation and footer
  composables/  usePublicPath, usePageSeo
  data/         Static content
  types/        Shared TypeScript types
  assets/css/   Palette, typography and page styles
public/       Images, CV, sitemap.xml
e2e/          Playwright browser smoke tests
```

## Credits and licence

Forked from [eazypau/portfolio-nuxt3](https://github.com/eazypau/portfolio-nuxt3)
by Po Yi Zhi, and substantially redesigned since. Released under the
[MIT License](LICENSE.md). The React and Next.js icons come from
[Devicon](https://devicon.dev/) (MIT).
