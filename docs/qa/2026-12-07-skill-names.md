# QA: consistent skill names (#65)

Date: 2026-12-07. Branch `fix/skill-names`, against `master`.

## Verdict

✅ **Ready to deploy.** No bugs; one design choice to confirm.

## What changed

- `NuxtJS`, `NodeJS`, `Vue`/`VueJS` and `JQuery` are now `Nuxt`, `Node.js`, `Vue.js` and `jQuery` (`app/data/skills.ts`, `app/data/career.ts`).
- Skills lists Jest, Vitest and Playwright under Tools, without logos.
- The Skills meta description says `Vue.js`.

Indirectly affected: the Skills page and the career timeline on About. No debug logs, TODOs or leftover files.

## Automated checks (local Node 22; CI uses Node 26)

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

| ID  | Scenario                                                               | Priority  | Type   | Status                  |
| --- | ---------------------------------------------------------------------- | --------- | ------ | ----------------------- |
| T1  | No old spellings on Skills, About or Projects                          | must-pass | auto   | Pass: Chromium, Firefox |
| T2  | No horizontal overflow or clipped skill names at 320, 375, 768, 1280px | must-pass | auto   | Pass: Chromium, Firefox |
| T3  | Skills layout with the three new cards (375 and 1280px screenshots)    | should    | auto   | Pass                    |
| T4  | No console errors or axe violations                                    | must-pass | auto   | Pass (e2e)              |
| T5  | Safari: Skills and About                                               | nice      | manual | Not run                 |

Skipped: input, async and error states, navigation, auth, dark mode (data and copy changes only).

## Bugs found

None.

## Manual checklist

1. Look at `/skills/`: the Tools group and its three cards without logos.

## Unrelated or pre-existing

- Design: the testing tools shared the AI skills' sparkle icon; they now show a flask, added after the cases above ran.
