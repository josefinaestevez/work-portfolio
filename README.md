# Josefina Estevez · Portfolio

My personal portfolio: selected work, career timeline, skills, side projects and
feedback from colleagues.

## Demo

**Live:** [josefinaestevez.github.io/work-portfolio](https://josefinaestevez.github.io/work-portfolio/)

![Home page of the portfolio](docs/screenshot.jpg)

## Stack

- **Framework:** [Nuxt 4](https://nuxt.com/) (Vue 3), statically generated
- **Language:** TypeScript
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) and [Sass](https://sass-lang.com/), [Heroicons](https://heroicons.com/)
- **Content:** lists such as projects and career as typed files in [`app/data/`](app/data/); no database or CMS
- **Hosting:** GitHub Pages, deployed by GitHub Actions

## Getting started

Requires Node 26 or later (`.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:3000
```

No environment variables or secrets are needed. Two optional ones affect the
build: `NUXT_APP_BASE_URL` (the path the site is served from) and
`NUXT_PUBLIC_SITE_URL` (used for canonical and social links; `public/sitemap.xml`
is written by hand, so `check:site` fails if it doesn't match the canonical URLs).

To reproduce the production build and its checks:

```bash
NUXT_APP_BASE_URL=/work-portfolio/ npm run build
NUXT_APP_BASE_URL=/work-portfolio/ npm run check:site
npx playwright install chromium   # once, and after upgrading Playwright
npm run test:e2e                  # serves the output on port 4327
```

## Scripts and checks

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run lint`         | ESLint                                                |
| `npm run typecheck`    | Type-check the app with vue-tsc                       |
| `npm run format`       | Format with Prettier                                  |
| `npm run format:check` | Check formatting, as in CI                            |
| `npm run build`        | Generate the static site into `.output/public`        |
| `npm run generate`     | Same as `build`                                       |
| `npm run check:site`   | Check routes, sitemap, links and assets of the output |
| `npm run test:e2e`     | Browser tests on the output (Playwright and axe)      |
| `npm run lighthouse`   | Build and audit every page (needs Chrome)             |

On pull requests, the [Pages workflow](.github/workflows/pages.yml) runs lint,
format check, type check, generate, the site check and the browser tests (job
`check`), and the [Lighthouse workflow](.github/workflows/lighthouse.yml) audits
every page (job `lighthouse`). The branch ruleset requires both. Changes that
reach `master` are published if the Pages checks pass. External links are
[checked weekly](.github/workflows/links.yml).

## Structure

```
app/          The Nuxt source directory
  pages/        Routes
  components/   Page intro, section components, illustrations, cards and icons
  layouts/      Shared navigation and footer
  composables/  usePublicPath, usePageSeo, useSiteUrl
  data/         Static content, including name, links and SEO defaults (site.ts)
  types/        Shared TypeScript types
  assets/css/   Palette, typography and page styles
public/       Images, CV, sitemap.xml
e2e/          Playwright browser tests
scripts/      Site check, test server and Lighthouse helpers
docs/         Audit and QA reports
```

## Technical decisions

- **Static generation.** The content changes rarely and nothing is per visitor,
  so every route is prerendered and GitHub Pages serves it. The trade-off: no
  server code or custom response headers. A contact form would need a
  third-party service, so contact is an email link.
- **Serving under a base path.** The site lives under `/work-portfolio/`, so
  paths to files in `public/` go through `usePublicPath()`. Link crawling is off
  because the public links include the base path while the build output is
  relative to it; the price is listing routes by hand in `nuxt.config.ts`. A new
  page also goes in `public/sitemap.xml` (compared with those routes by
  `check:site`), `lighthouserc.json` and `e2e/pages.spec.ts`. There is no
  `robots.txt`, since crawlers only read it at the host root.
- **Content as typed data.** The Projects, Skills, Feedback and career timeline
  lists come from TypeScript files rather than a CMS; the home highlights and the
  About text are written in their pages. The compiler checks the shape of the
  data and no HTML is injected, but every content change is a deploy.
- **Testing the built site.** There are no unit tests: the logic is small, and
  what can break is the output. `check:site` and Playwright run against the
  generated files under the production base path, with axe on every page. That
  catches more than component tests would here, but needs a build first.
- **Budgets on every pull request.** Lighthouse CI fails below performance 85 and
  accessibility, best practices or SEO 95
  ([`lighthouserc.json`](lighthouserc.json)), at the cost of a few extra minutes
  per run. External links are checked on a schedule instead, so another site
  being down doesn't block a change.

## Credits and licence

Forked from [eazypau/portfolio-nuxt3](https://github.com/eazypau/portfolio-nuxt3)
by Po Yi Zhi, and substantially redesigned since. Released under the
[MIT License](LICENSE.md). The React and Next.js icons come from
[Devicon](https://devicon.dev/) (MIT).
