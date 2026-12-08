# QA: project repository links (#74)

Date: 2026-12-08. Branch `feat/repo-links`, against `master`.

## Verdict

✅ **Ready to deploy.**

## What changed

- The Veyra, Phase and JOCHI cards have a "Code" link to their repository; Neptu Goods has none.
- `Project` gains an optional `repoLink`.
- Browser tests for the career detail links and the 404 "Back to home" button.

Indirectly affected: only the Projects page. No debug logs, TODOs or leftover files.

## Automated checks (local Node 22; CI uses Node 26)

| Check                                | Result                                                           |
| ------------------------------------ | ---------------------------------------------------------------- |
| `npm ci`                             | Pass (7 moderate audit findings, dev dependencies)               |
| `lint`, `format:check`, `typecheck`  | Pass                                                             |
| `generate` (base `/work-portfolio/`) | Pass                                                             |
| `check:site`                         | Pass: 6 routes, 140 internal URLs                                |
| `test:e2e`                           | 29 passed, 5 skipped (menu tests on desktop)                     |
| `lighthouse`                         | Pass: performance 99–100; accessibility, best practices, SEO 100 |
| Unit tests                           | None in the project                                              |

## Test cases

| ID  | Scenario                                                              | Priority  | Type   | Status                  |
| --- | --------------------------------------------------------------------- | --------- | ------ | ----------------------- |
| T1  | Each "Code" link points to a public repository that answers 200       | must-pass | auto   | Pass                    |
| T2  | Links open in a new tab with `noopener noreferrer`, named per project | must-pass | auto   | Pass: Chromium, Firefox |
| T3  | No overflow from 320 to 1280px, including 200% text; 44px targets     | should    | auto   | Pass: Chromium, Firefox |
| T4  | Career links and 404 "Back to home"                                   | must-pass | auto   | Pass (new e2e)          |
| T5  | Safari                                                                | nice      | manual | Not run                 |

Skipped: input, async and error states, auth, dark mode (static links).

## Bugs found

None.

## Manual checklist

1. On `/projects/`, click each "Code" link.
2. Skim the three repositories' READMEs, since visitors will now land on them.
