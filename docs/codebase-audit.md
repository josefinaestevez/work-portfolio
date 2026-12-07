# Codebase audit: work-portfolio (2026-12-07)

Branch `master` @ `ba7c45d`. Scope: whole project. Replaces the 2026-12-05 report, triaged in #50.

Checked: `lint`, `format:check`, `typecheck`, `generate`, `check:site` and `test:e2e` (20 passed, 4 skipped) ran locally with `NUXT_APP_BASE_URL=/work-portfolio/` on Node 22 (CI uses 26); `npm audit` with and without the overrides; the generated HTML; a Playwright probe of the mobile menu and of the home page without JavaScript. Not checked: Lighthouse (CI runs it), Firefox and Safari, a visual pass of every page (that is #52).

## 1. Snapshot

**Stack:** Nuxt 4.7 (Vue 3, TypeScript), static generation, Tailwind plus SCSS, Playwright and axe, GitHub Actions to GitHub Pages. **Size:** 6 routes and an error page; the generated site is 1.8 MB.

A small, tidy, typed static site with more CI than most projects its size. The earlier findings are fixed apart from the CV (#15) and skill naming (#57). What is left is minor, with one exception: a CI check that reports success without checking what it claims to.

**What an interviewer would notice first:**

1. Good: typed content in `app/data/`, browser and accessibility tests on the built site, Lighthouse budgets.
2. Bad: the CI log says `Site check passed: 0 routes`.
3. Bad: page titles say "Web Developer Portfolio" while the page says "Senior Software Engineer".

## 2. Findings

| ID  | Area        | Finding                                                        | Location                       | Severity | Effort |
| --- | ----------- | -------------------------------------------------------------- | ------------------------------ | -------- | ------ |
| A1  | Testing     | `check:site` checks 0 routes and passes                        | `scripts/check-site.mjs:25`    | High     | S      |
| A2  | UI          | Mobile menu stays open when the current page is chosen         | `app/components/NavBar.vue:31` | Med      | S      |
| A3  | SEO         | Titles contradict the role and use three formats               | `app/data/site.ts:11`          | Med      | S      |
| A4  | Duplication | Home repeats the Veyra project data                            | `app/pages/index.vue`          | Low      | S      |
| A5  | Performance | The Neptu Goods screenshot is larger than the guideline allows | `public/projects/`             | Low      | S      |

Already tracked, not repeated below: outdated CV and download name without `.pdf` (#15), skill naming (#57).

Triage: A1 (#58), A2 (#59), A3 (#60) and A5 (#61) kept; A4 dropped.

## 3. Details

### A1. `check:site` checks 0 routes

The script reads the routes from `nuxt.config.ts` with a pattern that only matches single quotes:

```js
// scripts/check-site.mjs:25
const routes = [...routesMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
```

The Prettier change in #46 switched the config to double quotes, so the list is empty and the output is `Site check passed: 0 routes, 140 internal URLs`. Internal links are still checked, and `failOnError` and the e2e tests cover part of the gap, but the README and `CLAUDE.md` promise a route check that does not happen.

Fix: accept both quote styles and fail on an empty list.

```js
const routes = [...routesMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
if (routes.length === 0) {
  console.error("No routes found in nitro.prerender.routes");
  process.exit(1);
}
```

While there, compare `public/sitemap.xml` with the same list: it is maintained by hand and nothing checks it.

### A2. Mobile menu stays open on the current page

Opening `/work-portfolio/about/` directly (the URL GitHub Pages serves, with a trailing slash), then choosing "About" in the menu, leaves the menu open. `route.path` is `/about/` and the link is `/about`, so the comparison fails and the route does not change either. Confirmed in Chromium on About and Skills. The e2e test only covers Home, where the paths match.

```ts
function onLinkClick(path: string) {
  const current = route.path.toLowerCase().replace(/(.)\/+$/, "$1");
  if (current === path) closeMenu();
}
```

Add an e2e case that loads an inner page directly and chooses it again.

### A3. Titles

- `titleTemplate` is `Web Developer Portfolio | %s`, so the home tab and search result read `Web Developer Portfolio | Josefina Estevez`.
- `app/error.vue:18` uses `%s | Josefina Estevez`.
- The JSON-LD in `app/pages/index.vue` says `Software Engineer Portfolio | Josefina Estevez`.

Search results truncate from the end, so the part that tells pages apart comes last. Suggested: `%s | Josefina Estevez` for inner pages and `Josefina Estevez · Senior Software Engineer` for the home page, built once in `site.ts` and reused by the error page and the JSON-LD.

### A4. Veyra is written twice

The home card hard-codes the URL, image and a description that also live in `app/data/projects.ts`. A new URL has to be changed in two places. Read the URL and image from the data and keep the shorter home description in the template.

### A5. Image size

`neptu-goods.webp` is 1920px wide (128 KB) in a card about 550px wide. `CLAUDE.md` asks for at most about twice the displayed size: resize to 1100px.

## 4. Quick wins

1. A1: one pattern and one guard.
2. A2: normalise the path, add a test.
3. A3: one title format.
4. A5: resize one image.

## 5. Security summary

- **Secrets and config:** 🟢 No secrets in the code or in a pattern search of the git history; `.env*` is ignored. No `.env.example`, as there is nothing secret to configure. The email address is public on purpose.
- **Dependencies:** 🟢 `npm audit --omit=dev`: 0. With dev dependencies, 7 moderate (build and Lighthouse tooling only). The `overrides` are still needed: without them there are 17, one high (`tar`). Dependabot is on; the third-party action is pinned by SHA and workflow permissions are least-privilege.
- **Authentication and authorization:** ➖ No accounts, server or database.
- **Untrusted input:** ➖ No forms, query parameters or `v-html`. The JSON-LD `innerHTML` is built from constants.
- **Browser hardening:** 🟢 External links use `rel="noopener noreferrer"`. GitHub Pages does not allow custom headers; a `<meta>` CSP would need hashes for Nuxt's inline scripts and is not worth it for a site with no input.
- **Errors and data exposure:** 🟢 The error page shows a status code and a generic message. No analytics or logging. No endpoints to rate-limit.

Repository settings: secret scanning, push protection, Dependabot security updates, private vulnerability reporting and a `master` ruleset are enabled.

## 6. Strengths

- Tests run against the built site under the production base path, with axe on every page and assertions by role and text.
- `usePublicPath` and `usePageSeo` are small, typed and used consistently.
- Content is typed data; no `v-html`.
- Skip link, route announcer, Escape and focus handling, 44px targets, reduced motion respected.
- CI gates the deploy; external links are checked on a schedule without blocking pull requests.

**Scalability:** content is static and small, so data and traffic are not a concern. The first friction is adding a page: its route is listed in `nuxt.config.ts`, `lighthouserc.json`, `e2e/pages.spec.ts`, `sitemap.xml` and the navigation. `CLAUDE.md` documents three of these; the A1 sitemap check covers a fourth.

## 7. Proposed plan

| Batch | Commit                                           | IDs    |
| ----- | ------------------------------------------------ | ------ |
| 1     | `fix: check every prerendered route`             | A1     |
| 2     | `fix: close the mobile menu on the current page` | A2     |
| 3     | `fix: use one page title format`                 | A3     |
| 4     | `fix: align skill names`                         | #57    |
| 5     | `refactor: reuse project data and resize image`  | A4, A5 |

The CV (#15) waits for the new PDF.
