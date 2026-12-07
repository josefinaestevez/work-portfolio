# QA: PR #29, code review batches 1–5 (2026-12-05)

Branch `chore/code-review-batches-1-5` @ `17d9f55`, compared with `master` @ `977f656`.

## 1. Verdict

✅ **Ready to deploy:** every automated case passes after the fix for B1; the manual cases (T14–T16) have not been run.

## What changed

- Unused components, assets, `tailwind.config.js`, `sass-loader`, `build.transpile`, the GitHub-link block and the `start` script were removed.
- The default layout is now applied in `app.vue`; the home page selects the landing style through `definePageMeta`. This touches every route and the error page.
- Skip link, focusable `main` and route announcer added; home link arrows changed; Veyra opens in a new tab.
- Skills page grouped by area, with React, Next.js and AI entries.
- README rewritten with a screenshot; licence line added; package name typo fixed.

Indirectly affected: mobile menu (the header now persists), scroll position on navigation, `error.vue`. No debug logs, TODOs or leftover files were added.

## 2. Automated checks

Run on a fresh clone.

| Check                            | Result                            |
| -------------------------------- | --------------------------------- |
| `npm ci`                         | pass                              |
| `npm run lint`                   | pass                              |
| `npm run format:check`           | pass                              |
| Type-check                       | not set up (#24)                  |
| Unit, integration, e2e tests     | none (#27)                        |
| `generate` (Pages base path)     | pass, no warnings                 |
| `check:site`                     | pass: 6 routes, 112 internal URLs |
| `npm audit --omit=dev`           | 0 vulnerabilities                 |
| CI on the PR (build, Lighthouse) | pass                              |

Output size, `master` → PR: site 2208 → 1936 KB; JS 86.5 → 88.3 KB gzipped; CSS 7.3 → 7.5 KB.

## 3. Test cases

Browser cases ran in Chrome against the generated site served under `/work-portfolio/` with a local server that returns `404.html` for unknown paths. Widths were set with same-origin frames.

| ID  | Scenario                                                                                                                          | Priority | Type   | Status                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------- | -------- | ------ | -------------------------------------- |
| T1  | All routes and 404 at 375, 768, 1280: one header, footer, `main`, `h1`; no horizontal overflow; no broken images or missing `alt` | P0       | auto   | pass                                   |
| T2  | Client navigation through all routes, back and forward; landing style only on home; header persists                               | P0       | auto   | pass                                   |
| T3  | Mobile menu: open, Escape (focus returns), navigate, same-page click, double toggle, browser back with menu open                  | P0       | auto   | pass                                   |
| T4  | 404 page: "Back to home" and "Projects" link lead to correctly styled pages                                                       | P0       | auto   | pass                                   |
| T5  | CV and new skill icons return 200                                                                                                 | P0       | auto   | pass                                   |
| T6  | Skip link: first Tab stop, visible on focus, Enter moves focus to `main`, next Tab continues after it, Back stays on the page     | P1       | auto   | pass                                   |
| T7  | Home tab order: skip link, wordmark, nav, hero actions                                                                            | P1       | auto   | pass                                   |
| T8  | Footer link from the bottom of a page lands at the top of Contact                                                                 | P1       | auto   | pass                                   |
| T9  | "Career details" and a direct `/about/#career-timeline` load scroll to the timeline                                               | P1       | auto   | pass                                   |
| T10 | Six rapid navigation clicks leave one page rendered                                                                               | P2       | auto   | pass                                   |
| T11 | Arrows: `→` internal, `↗` external; Veyra has `target="_blank"` and `rel`                                                         | P1       | auto   | pass                                   |
| T12 | Dev server: no Vue or hydration warnings while navigating                                                                         | P1       | auto   | pass                                   |
| T13 | Unexpected (non-404) error on the home page keeps page padding                                                                    | P2       | auto   | pass after fix (B1)                    |
| T14 | Screen reader announces the new page title after navigation                                                                       | P1       | manual | not run (live region text was checked) |
| T15 | Firefox and Safari smoke test                                                                                                     | P1       | manual | not run                                |
| T16 | Real phone: menu, skip link, Skills grid                                                                                          | P2       | manual | not run                                |

Skipped: forms, async and API states, persisted state, login, dark mode (none exist).

### Proposed test (not added)

No behaviour tests exist. This would cover the main risk of this PR (T2, T6) under #27; it needs `@playwright/test`.

```ts
import { test, expect } from '@playwright/test'

test('header persists and landing style follows the route', async ({
  page,
}) => {
  await page.goto('./')
  const header = await page.locator('.site-bar').elementHandle()
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page.locator('main')).toHaveClass(/inner-page/)
  expect(await header!.evaluate((el) => el.isConnected)).toBe(true)
})

test('skip link moves focus to the content', async ({ page }) => {
  await page.goto('./skills/')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})
```

## 4. Bugs found

B1 was found at `17d9f55` and fixed afterwards. Retested on a new build: forced 500 on the home page, "Back to home", navigation to About, and the 404 page all show the correct padding. Lint, format check, generate and `check:site` pass. The other cases were not rerun.

### B1. Error screen on the home page has no padding (Low, introduced by this PR)

- **Reproduce:** on the home page, trigger a non-404 error (done here by setting `useNuxtApp().payload.error = { statusCode: 500 }`).
- **Expected:** "Something went wrong" with the inner-page padding.
- **Actual:** `main` has no `inner-page` class.
- **Cause:** `layouts/default.vue:9` reads `$route.meta.landing`, and the route is still `/`.
- **Fix:** also apply `inner-page` when `useError().value` is set. Same as P2 in the [PR review](https://github.com/josefinaestevez/work-portfolio/blob/ba7c45d/docs/codebase-audit.md).

## 5. Manual checklist

1. Safari and Firefox: open each page, use the nav, Tab once and press Enter on "Skip to content".
2. VoiceOver (`Cmd+F5`): navigate between two pages and listen for the title.
3. Phone: open the menu, go to Skills, go back.
4. After deploy: open the live site, one deep link and an unknown URL.

## 6. Unrelated or already known

- Six links in the About timeline open a new tab without `rel` (`pages/about.vue`, rendered by `v-html`); F2, #23.
- Skill naming and the repeated AI icon: P3, P4 in the PR review.
- The CV is outdated (#15).
