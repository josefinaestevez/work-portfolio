# QA: Phase shown as Marea Astrology (2026-12-20)

PR #85. Content-only change: the Phase project card becomes Marea Astrology at https://mareaastrology.com/, with a new screenshot (`public/projects/marea.webp`, replacing `phase.webp`), an updated description and stack; the hobbies text and the Projects page description use the new name.

## Changes and reach

- `app/data/projects.ts`: title, image, description, tech stack and site URL of the card. The repository link stays on `josefinaestevez/phase`, which kept its name.
- `app/data/hobbies.ts`: About page hobby text.
- `app/pages/projects.vue`: meta description.
- No component, style or route changed, so the reach is the Projects page card and the About hobbies section.
- Nothing unintended in the diff.

## Automated checks

| Check                               | Result                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm ci`                            | pass                                                                                            |
| `lint`, `format:check`, `typecheck` | pass                                                                                            |
| `generate` + `check:site`           | pass (6 routes, 140 internal URLs)                                                              |
| `test:e2e`                          | not run locally (the pinned Playwright's browser isn't installed in this container); runs in CI |

## Test cases

| ID  | Scenario                                                               | Priority  | Type | Status |
| --- | ---------------------------------------------------------------------- | --------- | ---- | ------ |
| T1  | Projects card shows "Marea Astrology (MVP)", new description and stack | must-pass | auto | pass   |
| T2  | "Visit site" goes to https://mareaastrology.com/, "Code" to the repo   | must-pass | auto | pass   |
| T3  | Card image loads (1280×720, under the base URL)                        | must-pass | auto | pass   |
| T4  | No horizontal scroll at 375px and 1280px                               | should    | auto | pass   |
| T5  | About page hobby text and Projects meta description use the new name   | should    | auto | pass   |
| T6  | No console errors or failed requests on Projects and About             | must-pass | auto | pass   |
| T7  | Smoke and axe checks on every page                                     | must-pass | auto | CI     |

Edge cases, async states and navigation were skipped: the change is static content.

## Verdict

Ready to deploy once CI is green.

## Manual checklist

- [ ] Open the live Projects page after deploy and follow "Visit site" on the Marea card.
