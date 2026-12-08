# QA: smaller Neptu Goods screenshot (#66)

Date: 2026-12-08. Branch `perf/neptu-image`, against `master`.

## Verdict

✅ **Ready to deploy.**

## What changed

- `public/projects/neptu-goods.webp`: 1920×1080, 130 KB to 1100×619, 30 KB.
- Used only by the Neptu Goods card on Projects (`app/data/projects.ts`); path unchanged. No other files.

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

| ID  | Scenario                                                          | Priority  | Type   | Status                  |
| --- | ----------------------------------------------------------------- | --------- | ------ | ----------------------- |
| T1  | The card image loads with the same 2:1 crop at 375–1280px         | must-pass | auto   | Pass: Chromium, Firefox |
| T2  | Image looks sharp in the desktop card (2× screenshot, 548px wide) | should    | auto   | Pass: Chromium          |
| T3  | Sharpness on a tablet-width single column and in Safari           | nice      | manual | Not run                 |

Skipped: input, async and error states, navigation, accessibility, auth, dark mode (one image changed).

## Bugs found

None.

## Manual checklist

1. Look at the Neptu Goods card on `/projects/` on a phone.

## Notes

At 767px, the widest single-column layout, the card is 725px wide, so a 2× screen gets about 1.5 image pixels per point. Slightly softer than before there, and not noticeable elsewhere.
