# QA: page titles (#64), with the merged #62 and #63

Date: 2026-12-07. Branch `fix/page-titles` @ `074a761`, against `master`.

## Verdict

✅ **Ready to deploy.** Automated checks and the browser cases pass; Safari was not run.

## What changed

- #64: inner and error pages are titled `Page | Josefina Estevez`, home `Josefina Estevez · Senior Software Engineer`; `og:site_name` and the JSON-LD site name are the name alone. `usePageSeo` now requires a title (`null` for home).
- #63 (live): the mobile menu closes when the current page is chosen on a URL with a trailing slash.
- #62 (live): `check:site` verifies every route and compares `sitemap.xml` with the canonical URLs.

Indirectly affected: every page's head tags and the 404 page. No debug logs, TODOs or leftover files in the diff.

#62 and #63 were merged without this QA pass; they are covered here after the fact.

## Automated checks (local Node 22; CI on the PR uses Node 26 and passes)

| Check                                | Result                                                           |
| ------------------------------------ | ---------------------------------------------------------------- |
| `npm ci`                             | Pass (7 moderate audit findings, dev dependencies)               |
| `lint`, `format:check`, `typecheck`  | Pass                                                             |
| `generate` (base `/work-portfolio/`) | Pass                                                             |
| `check:site`                         | Pass: 6 routes, 140 internal URLs                                |
| `test:e2e`                           | 23 passed, 5 skipped (menu tests on desktop)                     |
| `lighthouse`                         | Pass: performance 99–100; accessibility, best practices, SEO 100 |
| Unit tests                           | None in the project                                              |

## Test cases

| ID  | Scenario                                                           | Priority  | Type   | Status                   |
| --- | ------------------------------------------------------------------ | --------- | ------ | ------------------------ |
| T1  | Title of each page on direct load                                  | must-pass | auto   | Pass (e2e)               |
| T2  | Titles on client navigation, back, forward and reload              | must-pass | auto   | Pass: Chromium, Firefox  |
| T3  | 404 title, then "Back to home" restores the home title             | must-pass | auto   | Pass: Chromium, Firefox  |
| T4  | Menu closes on the current page, all pages, with and without slash | must-pass | auto   | Pass: Chromium, Firefox  |
| T5  | Same by keyboard, with focus back on the menu button               | should    | auto   | Pass: Chromium, Firefox  |
| T6  | JSON-LD and `og:site_name` carry the new values                    | should    | auto   | Pass                     |
| T7  | `check:site` fails on a broken sitemap or an empty route list      | should    | auto   | Pass (run during #62)    |
| T8  | Deploys of #62 and #63 succeeded; menu fix works on the live site  | must-pass | auto   | Pass (Chromium, Pixel 7) |
| T9  | Safari: titles and mobile menu                                     | should    | manual | Not run                  |
| T10 | Link preview shows the new title and site name (after deploy)      | nice      | manual | Not run                  |

Skipped: input validation, async and error states, auth, dark mode (the site has none); visual and responsive review (no markup or style changes).

## Bugs found

None.

## Manual checklist

1. In Safari (iPhone or narrow window), open `/about/`, open the menu and choose "About": it closes.
2. Click through the pages and check the tab title.
3. After deploy, check a link preview (for example LinkedIn Post Inspector).

## Unrelated or pre-existing

- Playwright's WebKit did not finish on this machine, so it was stopped.
- The shell's default Node is 22, while `package.json` requires 26.
