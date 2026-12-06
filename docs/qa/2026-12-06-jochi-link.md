# Review and QA: JOCHI link (PR #36)

Date: 2026-12-06. The change points the JOCHI card to `https://josefinaestevez.github.io/jochi-portfolio/`, replacing the dead Netlify address.

## Verdict

✅ **Ready to deploy.** The new address loads and all local checks pass. The diff is one URL in `data/projects.ts`; no review findings.

## Results

| ID  | Scenario                                                                 | Priority | Type   | Status  |
| --- | ------------------------------------------------------------------------ | -------- | ------ | ------- |
| T1  | New address returns 200 with the title "JOCHI — DJ & Producer"           | P0       | auto   | Pass    |
| T2  | Card link opens it in a new tab by keyboard, desktop and mobile Chromium | P0       | auto   | Pass    |
| T3  | `lint`, `format:check`, `typecheck`, `generate`, `check:site`            | P0       | auto   | Pass    |
| T4  | `test:e2e` (20 passed, 4 skipped) and `lighthouse`                       | P0       | auto   | Pass    |
| T5  | Firefox and Safari                                                       | P2       | manual | Not run |

## To confirm

- The card still lists "Netlify Functions" as a technology. The site is now served from GitHub Pages, which does not run them.
