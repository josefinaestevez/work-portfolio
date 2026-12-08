# QA: feedback names, profile card and large text (#72)

Date: 2026-12-08. Branch `fix/visual-polish`, against `master`.

## Verdict

✅ **Ready to deploy.**

## What changed

- Feedback names are headings (`h3` on Home, `h2` on Feedback) and, when space is short, move below the initials.
- The About profile card ends below its caption; the About skill list no longer forces a wide column.
- `h1`–`h3` break long words rather than overflow. This applies to every page.
- Adds a 200% text overflow test and the full app QA report.

Indirectly affected: every heading, and the Home and Feedback cards. No debug logs, TODOs or leftover files.

## Automated checks (local Node 22; CI uses Node 26)

| Check                                | Result                                                           |
| ------------------------------------ | ---------------------------------------------------------------- |
| `npm ci`                             | Pass (7 moderate audit findings, dev dependencies)               |
| `lint`, `format:check`, `typecheck`  | Pass                                                             |
| `generate` (base `/work-portfolio/`) | Pass                                                             |
| `check:site`                         | Pass: 6 routes, 140 internal URLs                                |
| `test:e2e`                           | 25 passed, 5 skipped (menu tests on desktop)                     |
| `lighthouse`                         | Pass: performance 99–100; accessibility, best practices, SEO 100 |
| Unit tests                           | None in the project                                              |

## Test cases

| ID  | Scenario                                                        | Priority  | Type   | Status                  |
| --- | --------------------------------------------------------------- | --------- | ------ | ----------------------- |
| T1  | Names use the card title font; heading levels have no gaps      | must-pass | auto   | Pass                    |
| T2  | Profile card height on About at 1280px                          | must-pass | auto   | Pass (screenshot)       |
| T3  | No sideways scroll or spilling text at 320 and 375px, 200% text | must-pass | auto   | Pass: Chromium          |
| T4  | No overflow, broken images or console errors, 320–1920px        | must-pass | auto   | Pass: Chromium, Firefox |
| T5  | Name stays beside the initials at normal size, 320–1024px       | should    | auto   | Pass                    |
| T6  | Keyboard order, skip link and career anchors                    | should    | auto   | Pass                    |
| T7  | Safari, and a phone with large text turned on                   | should    | manual | Not run                 |

Skipped: input, async and error states, auth, dark mode (markup and style changes only).

## Bugs found

None introduced.

## Manual checklist

1. On a phone, look at Home, Feedback and About.

## Unrelated or pre-existing

- `body` text is fixed at `16px` (`app/assets/css/tailwind.scss`), so a larger browser font size enlarges headings but not that text. The 200% test therefore covers rem-sized text only.
- At 200% on a phone, long headings break mid-word. Accepted: the alternative was text off screen.
