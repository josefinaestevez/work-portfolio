# Review and QA: audit overrides (#32)

Date: 2026-12-06. Branch `chore/audit-fixes`. The review was done by the author of the change, not independently.

## Verdict

⚠️ **Deploy with known issues.** All local checks pass and the built pages match the live site; 11 moderate audit findings remain.

## Changes and review

- `package.json` overrides: `tar` ^8.1.3 and, under `readdir-glob`, `minimatch` ^11.0.10, with the matching lockfile update and a note in `CLAUDE.md`.
- Affects install, build and CI tooling only; no application code changed.
- Both overrides cross a major version that the parent package does not declare. No other review findings.

## Results

| ID  | Scenario                                                      | Priority | Type   | Status                        |
| --- | ------------------------------------------------------------- | -------- | ------ | ----------------------------- |
| T1  | `npm ci` from the lockfile                                    | P0       | auto   | Pass                          |
| T2  | `lint`, `format:check`, `typecheck`, `generate`, `check:site` | P0       | auto   | Pass                          |
| T3  | `test:e2e`                                                    | P0       | auto   | Pass: 20 passed, 4 skipped    |
| T4  | `lighthouse`                                                  | P1       | auto   | Pass: 99–100 in all           |
| T5  | Title, text, links and height of all 6 pages match live       | P0       | auto   | Pass (desktop Chromium)       |
| T6  | `tar` create and extract; `readdir-glob` file search          | P1       | auto   | Pass                          |
| T7  | Dev server starts and returns the home page                   | P1       | auto   | Pass                          |
| T8  | `npm audit`                                                   | P1       | auto   | 16 (1 high) → 11 moderate     |
| T9  | GitHub Actions on the pull request and deploy after merge     | P0       | manual | Not run when this was written |

Skipped: UI, accessibility and cross-browser cases beyond the above, since no application code changed. There are no unit tests.

## Remaining findings

All in development dependencies (`npm audit --omit=dev` reports none): `nuxt` and its packages (fixed in Nuxt 4), and an old `glob` under `@lhci/cli` and `@nuxtjs/tailwindcss`.
