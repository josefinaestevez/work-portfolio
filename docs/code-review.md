# Code review: work-portfolio (2026-12-05)

Branch `fix/about-page-title` @ `149d9ae`. Scope: whole project.

Checked: `lint`, `format:check`, `generate` and `check:site` all pass; `npm audit --omit=dev` reports 0 vulnerabilities; the generated HTML was inspected. Not checked: the UI was not clicked through in a browser (see [the QA report](qa/2026-12-05-full-app.md) for the last browser pass, on an older commit), Lighthouse was not run, and there is no type-check to run.

## 1. Snapshot

**Stack:** Nuxt 3.21 (Vue 3), static generation, Tailwind plus SCSS, ESLint 9, Prettier, GitHub Actions to GitHub Pages. **Size:** 6 routes and an error page, 13 components, about 2,000 lines of source; the generated site is 2.2 MB.

This is a small, tidy static site with unusually good CI for its size. The visual system is coherent and the markup is mostly semantic. The weak spots are idiom and consistency in the Vue code: layouts are applied by hand, content lives inside pages, TypeScript is only partly adopted, and template leftovers remain. None of it is hard to fix, but all of it is easy to ask about in an interview.

**What an interviewer would notice first:**

1. Good: CI runs lint, format, a custom built-site check, Lighthouse budgets and a weekly link check.
2. Bad: HTML strings in data rendered with `v-html`, and every page wrapping itself in `<NuxtLayout>`.
3. Bad: leftovers (another person's name in `LICENSE.md`, unused components and assets, a README that mentions a nonexistent analytics script).

## 2. Findings

| ID  | Area          | Finding                                                                 | Location                                        | Severity | Effort |
| --- | ------------- | ----------------------------------------------------------------------- | ----------------------------------------------- | -------- | ------ |
| F1  | Architecture  | Layout applied inside every page, so it remounts                        | `app.vue:19`, `pages/*.vue`                     | High     | S      |
| F2  | Correctness   | HTML strings in data, rendered with `v-html`                            | `pages/about.vue:22`, `cards/Career.vue:26`     | High     | M      |
| F3  | Content       | CV predates the current role; filename has no `.pdf`                    | `components/Contact.vue:23-24`                  | High     | S      |
| F4  | Presentation  | README is stale and thin                                                | `README.md`                                     | High     | S      |
| F5  | Dead code     | Unused components, assets, config and dependencies                      | several                                         | Med      | S      |
| F6  | Types         | TypeScript only partly adopted, no type-check                           | `components/*.vue`, `pages/*.vue`               | Med      | M      |
| F7  | Architecture  | Content mixed into pages; inconsistent page/component split             | `pages/about.vue`, `projects.vue`, `skills.vue` | Med      | M      |
| F8  | Duplication   | Identity, links and SEO strings repeated                                | `nuxt.config.ts`, `pages/*.vue`                 | Med      | M      |
| F9  | Content       | Skills page omits the current stack                                     | `pages/skills.vue:2-101`                        | Med      | S      |
| F10 | Accessibility | No skip link or route announcement                                      | `app.vue`, `layouts/default.vue`                | Med      | S      |
| F11 | UX            | "Career details" links all land on the same spot; `↗` on internal links | `pages/index.vue:81-170,214`                    | Med      | S      |
| F12 | Styling       | Two styling styles, four breakpoints, duplicated headings               | `assets/css/*`, component styles                | Med      | M      |
| F13 | Testing       | No behaviour tests                                                      | repo                                            | Med      | M      |
| F14 | Data          | Data quirks worked around in the view                                   | `data/feedback.ts`, `cards/Feedback.vue`        | Low      | S      |
| F15 | SEO           | Same description everywhere, no Twitter card, ineffective `robots.txt`  | `nuxt.config.ts`, `public/robots.txt`           | Low      | S      |
| F16 | Performance   | Oversized and eagerly loaded images                                     | `components/Hobbies.vue:21-25`, `public/`       | Low      | S      |
| F17 | Legal         | `LICENSE.md` names only another author                                  | `LICENSE.md:3`                                  | Med      | S      |

## 3. Details

### F1. Layout applied inside every page

`app.vue` renders only `<NuxtPage />`, and each page (and `index.vue` with `definePageMeta({ layout: false })`) wraps itself in `<NuxtLayout name="default">`. The header and footer are therefore destroyed and rebuilt on each navigation, which can drop keyboard focus and makes the route watcher in `NavBar.vue:16-21` largely redundant. It is also the first thing a Nuxt reviewer would question.

```vue
<!-- app.vue -->
<NuxtLayout>
  <NuxtPage />
</NuxtLayout>

<!-- pages/index.vue -->
definePageMeta({ landing: true })

<!-- layouts/default.vue -->
<main class="page-width flex-grow" :class="{ 'inner-page': !$route.meta.landing }">
```

Remove the wrapper from the other pages. `error.vue` keeps its explicit `<NuxtLayout>`. Re-test the mobile menu afterwards, since the watcher becomes the thing that closes it.

### F2. HTML in data, rendered with `v-html`

The data is trusted, so this is not an exploitable hole. The problems: it needs a lint suppression, the injected links have `target='_blank'` without `rel`, styling needs `:deep(a)`, and the HTML string is used as the `v-for` key.

```ts
// before
companyName: "<a href='https://www.bmat.com/' target='_blank'>BMAT Music Innovators</a>"
// after
id: 'bmat',
company: [{ name: 'BMAT Music Innovators', url: 'https://www.bmat.com/' }],
```

Render with `v-for` and `<a rel="noopener noreferrer">`, keeping the connecting text ("full-time with", "Acquired by", the parentheses) as plain fields. This also fixes the wording "Acquired after by" (`about.vue:83`).

### F3. CV download

`CV_2025.pdf` was committed before the October 2025 role (tracked as issue #15). `download="CV Josefina 2025 - Software Engineer"` has no extension. Replace the file and use `download="Josefina-Estevez-CV.pdf"`; a year-free file name avoids the next rename.

### F4. README

`README.md:86` asks readers to remove a Google Analytics script that does not exist. `npm run start` (`README.md:43-45`) runs a server that this static deployment does not use. "porfolio" is misspelled (also `package.json:3`). There is no screenshot, no technical-decisions section, no mention of `lint`, `format:check` or `check:site`, and a long tutorial list that reads as course notes.

Suggested outline: one-line description, live link, screenshot, stack, decisions (static prerender, base path handling, why crawling is off, CI checks), scripts, structure.

### F5. Dead code and leftovers

- Unused: `components/icons/UserSvg.vue`, `HiIcon.vue`; `public/hobbies/family.webp`, `veggie.jpeg`, `public/skills/postgresql.png`, `public/favicon-wb.png`.
- Never read: `logoBorderColor` (`about.vue:81`), `runtimeConfig.public.NUXT_GTM_ID` (`nuxt.config.ts:82`), skill `alt` (`skills.vue`).
- Never set: `githubLink` (`cards/Project.vue:49-58`). Either add repository links to projects (worth it for interviews) or delete the block.
- `tailwind.config.js`: `darkMode`, the whole `theme.extend` (including its TODO) and the `plugins` content path appear unused.
- Commented-out verification tag (`nuxt.config.ts:52-56`).
- Probably unnecessary with Nuxt 3 and Vite: `build.transpile` for Heroicons, the `sass-loader` dependency. Confirm with a build after removing.
- `start` script in `package.json`; replace with `"preview": "nuxi preview"`.

### F6. Partial TypeScript

Only `feedback.vue`, `Feedback.vue`, the composable and data are typed. Elsewhere props are `Object` or `Array` with no shape, and `error.vue` types `error` as `Object`.

```ts
// before
defineProps({ projectDetails: { type: Object, required: true } })
// after (<script setup lang="ts">)
defineProps<{ project: Project }>()
```

Add `Project`, `CareerEntry`, `Skill`, `Hobby` to `types/`, use `NuxtError` in `error.vue`, add `vue-tsc` with `"typecheck": "nuxi typecheck"`, and run it in `pages.yml`.

### F7. Content and component boundaries

`about.vue` is 248 lines, mostly data. `Projects.vue`, `Skills.vue` and `Contact.vue` are used once and hold their page's heading, while `feedback.vue` and `about.vue` build theirs inline.

Move content to `data/` (as `feedback.ts` already does). Keep reusable pieces as components (cards, plus a `PageIntro` for the repeated eyebrow/title/lead header) and let pages compose them. Drop the three single-use wrappers. In `skills.vue`, the data shrinks to `{ name, icon }`; fixed width and height belong in the template.

### F8. Repeated strings

The email appears in `Contact.vue:18` and `index.vue:27`; the description three times (`nuxt.config.ts:25,45`, `index.vue:17`) with drift; every page repeats a title plus `og:title` block. Titles are also inconsistent: `Web Developer Portfolio | About` against `Page not found | Josefina Estevez`, and "Web Developer" against "Senior Software Engineer" elsewhere.

```ts
// data/site.ts holds name, email, role, description, social links
// app.vue
useHead({
  titleTemplate: (t) =>
    t
      ? `${t} | Josefina Estevez`
      : 'Josefina Estevez · Senior Software Engineer',
})
// pages/about.vue
useSeoMeta({ title: 'About', ogTitle: 'About | Josefina Estevez' })
```

Remove the static `title` from `nuxt.config.ts` if the template supplies the default. In `index.vue:33,37`, prefer `innerHTML` to the legacy `children` key (it renders today, but newer Unhead drops it).

### F9. Skills page is out of step

About and the career timeline lead with React, Next.js and LLM agents; the Skills page shows none of them. An interviewer comparing the two will notice. Add them, and consider grouping (Frontend, Backend and data, AI, Tools) instead of one unordered grid.

### F10. Keyboard and screen reader navigation

Add `<NuxtRouteAnnouncer />` in `app.vue`, and a visually hidden, focusable "Skip to content" link before `NavBar` pointing at `<main id="main">`. Without JavaScript the mobile menu cannot open; footer links cover only Contact, so this is a known limit to accept or fix.

### F11. Link behaviour

All "Career details" links go to `/about#career-timeline`, although two are labelled for a specific company. After F2 gives entries an `id`, link to `/about#tidal` and add `scroll-mt-6` to the card. Use `→` for internal links and keep `↗` for external ones. Home's Veyra link opens in the same tab while Projects opens it in a new one: pick one.

### F12. Styling consistency

- Breakpoints 700, 760/759 and 850px sit alongside Tailwind's `sm`, `md`, `lg`. Pick two or three and name them.
- `portfolio-home.scss` is used by one page through `<style src>`; its `.home-section h2` repeats `.section-title` with slightly different values.
- Colours are tokens in CSS but arbitrary values in templates (`text-[var(--muted)]`, repeated). Map them in `theme.extend.colors` to write `text-muted`.
- Hard-coded hex in the inline SVGs (`index.vue:89-153`) and `portfolio-home.scss:86`. Moving each SVG to its own component would also shorten the 229-line home page.
- `.social-links` is declared twice (`Footer.vue:55-76`).

Suggested rule, which also resolves the TODO in `CLAUDE.md`: utilities for one-off layout, semantic classes for anything repeated.

### F13. Testing

`check:site` covers routes and links. Nothing covers behaviour. A small Playwright suite would be enough: each page renders with no console errors and no axe violations, the mobile menu opens, closes on Escape and navigates, and the CV downloads. The QA report (section 7) has a draft. Unit tests would add little here beyond `usePublicPath`.

### F14. Feedback data

`lastName: ' Negussie Hailu'` (`feedback.ts:38`) is why names are trimmed at render time; multi-line template literals need `.trim()` too. Clean the data, drop the trims, and move the ternary at `Feedback.vue:56-60` into a `computed`. Store `givenAt` as an ISO string to avoid `toISOString().slice(0, 10)`. Keys built from names (`feedback.vue:29`, `index.vue:220`) would be simpler as an `id`. Each `excerpt` duplicates part of the full text, so edit both together.

### F15. SEO and sharing

Only `og:title` changes per page; give each a `description` and `og:description`. Add `twitter:card=summary_large_image` and `og:type`. Crawlers read `robots.txt` only at the host root, so the file under `/work-portfolio/` has no effect, including its CV `Disallow`.

### F16. Images

Hobby art is a CSS background, so it cannot lazy-load, and `tarot-astrology.webp` (1500px) and `travel.webp` (1200px) are far larger than the card. Use `<img loading="lazy" alt="">` with `object-cover` and resize to about 800px. `devsar.jpeg` (500px) is shown at 48px. `@nuxt/image` is not worth adding for this few files.

### F17. Licence

`LICENSE.md` reads "Copyright (c) 2022 Po Yi Zhi", presumably the template this started from. MIT requires keeping that notice, so do not delete it: add your own copyright line and credit the original in the README, so you can explain it before someone asks.

### Content to check yourself

`about.vue:181-183` says you are "currently looking for opportunities" while the timeline shows a current full-time role.

## 4. Quick wins

1. F3: new CV and filename.
2. F4 and F17: README and licence credit.
3. F5: delete leftovers.
4. F1: layout in `app.vue`.
5. F10: skip link and route announcer.
6. F9: update skills.
7. F11: arrows and Veyra tab behaviour.

## 5. Strengths

- **CI:** lint, format, generate and a purpose-built output checker on every PR; Lighthouse budgets with a job summary; external links checked weekly without blocking PRs.
- **Base path handling:** one small, typed composable (`usePublicPath`), verified by `check:site`.
- **Accessibility basics:** labelled sections, real headings, `aria-expanded` and `aria-controls` on the menu, Escape returns focus, 44px targets, reduced-motion respected.
- **Performance habits:** image dimensions set, `fetchpriority` on the hero, lazy loading below the fold, light inline SVG art.
- **Design tokens** and a consistent editorial look; branded 404 page.
- **Static, simple architecture** with no unnecessary state library or backend, and 0 runtime dependency vulnerabilities.

Loading, error and form states were not assessed as findings: the site has no async views or forms.

## 6. Proposed plan

Each batch is one commit.

| Batch | Commit                                               | IDs                        |
| ----- | ---------------------------------------------------- | -------------------------- |
| 1     | `chore: remove unused code, assets and config`       | F5                         |
| 2     | `docs: rewrite README and credit the template`       | F4, F17                    |
| 3     | `fix: update CV and content`                         | F3, F9                     |
| 4     | `refactor: apply the layout in app.vue`              | F1                         |
| 5     | `fix: improve keyboard navigation and links`         | F10, F11 (arrows, tabs)    |
| 6     | `refactor: move content to typed data files`         | F2, F7, F14, F11 (anchors) |
| 7     | `chore: add type-checking`                           | F6                         |
| 8     | `refactor: centralise site metadata`                 | F8, F15                    |
| 9     | `style: unify tokens and breakpoints; resize images` | F12, F16                   |
| 10    | `test: add browser smoke tests`                      | F13                        |

Batch 3 needs the new CV from you. Batch 10 adds a dev dependency (Playwright).
