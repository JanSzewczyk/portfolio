# Review: Accessible In-page Navigation

**Branch:** feature/accessible-page-navigation
**Date:** 2026-12-29
**Verdict:** READY

The AC6 blocker of the previous review is fixed (`1076171`), and its out-of-scope changes are no longer in the diff (base `bfaf00cc7dc4`).

## Spec compliance (spec-verifier)
7/7 AC met
| AC | Status | Evidence |
|----|--------|----------|
| AC1 | met | `lib/scroll-to-section.test.ts:51`; one-step jumps for every control in 3 engines ([report](review/run-2/qa-engineer/report.md), local: `review/run-2/qa-engineer/jump-measurements.json`) |
| AC2 | met | `lib/scroll-to-section.test.ts:60`; intermediate positions for every control ([report](review/run-2/qa-engineer/report.md), local: `review/run-2/qa-engineer/jump-measurements.json`) |
| AC3 | met | `components/layout/footer.stories.tsx:116`, `:124` ([report](review/run-2/qa-engineer/report.md), local: `review/run-2/qa-engineer/footer-1280-light.png`) |
| AC4 | met | `tests/e2e/accessibility-navigation.e2e.ts:233` ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/skip-link-focused-light-1280.png`) |
| AC5 | met | `tests/e2e/accessibility-navigation.e2e.ts:247`, without JavaScript `:398` ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/skip-link-next-tab-light-1280.png`) |
| AC6 | met | `tests/e2e/accessibility-navigation.e2e.ts:430`, 375px with motion `:463`; 84 hero-button jumps at 320 and 375px, minimum gap 2.8px ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/hero-jump-timing.json`) |
| AC7 | met | `README.md:267` |
- Out of scope / non-goal violations: none
- Drift (non-blocking): the "Back to top" focus colour override (`components/layout/footer.tsx:46`) is in neither the plan nor T2; T4 lists six section stories files that the plan's file list does not name; garbled text "its the hero also reserves" (`specs/accessible-page-navigation/plan.md:29`).

## Tests
- root: passed 369/369 (29 files) · coverage 76.87% statements, 77.42% branches (unit and Storybook combined) — pass
- root e2e: passed 96/96 (chromium, firefox, webkit) · coverage n/a — pass
- Coverage targets: §6 has no targets line, so the defaults apply (unit >70%, integration >50%); the numbers are combined, so the two targets cannot be checked separately.

## Constitution rules
- No arrow functions for named functions — respected
- No `&&` for conditional rendering — respected
- No raw Tailwind colors/typography, no direct `@radix-ui/*` — respected
- `import * as React` only — respected
- `Array<Type>`, never `Type[]` — respected
- No barrel files beyond the per-zone barrels — respected (`components/layout/index.ts` existed; one export added)
- No direct Sanity client calls from components — respected
- No `server/` import in client components or stories — respected
- npm only — respected
- `/sdd:review` before the PR — respected (this review)
- `loadData` in pages, no fetch in the component body — respected (page data loading unchanged)

## Audits
- frontend-reviewer (root): PASS — 0 critical, 0 major, 5 minor
  - Minor: regression and edge cases in e2e, §6 says "E2E happy paths only" (`tests/e2e/accessibility-navigation.e2e.ts:285`, `:320`, `:345`, `:460`) ([report](review/run-2/frontend-reviewer.md))
  - Minor: the changed assertion checks a class name (`components/sections/hero-section.stories.tsx:303`) ([report](review/run-2/frontend-reviewer.md))
  - Minor: no story clicks a mobile menu item, a gap that exists at base (`components/layout/navigation.stories.tsx:119`) ([report](review/run-2/frontend-reviewer.md))
  - Minor: duplicated focus callbacks (`components/layout/footer.stories.tsx:190`) ([report](review/run-2/frontend-reviewer.md))
  - Minor: garbled text (`specs/accessible-page-navigation/plan.md:29`) ([report](review/run-2/frontend-reviewer.md))
- qa-engineer (extra check): PASS — 0 critical, 0 major, 1 minor
  - Minor: an early jump on a narrow phone lands low (`components/sections/hero-section.tsx:75`), see Follow-ups
- ui-qa-engineer (extra check): PASS — 0 critical, 4 major, 4 minor (all pre-existing, see Follow-ups, except the `/#experience` load, see Accepted)
- Skill audits: none configured

## Follow-ups
<!-- findings shown to be pre-existing (step 6): one line each, or `- none` -->
- major: WCAG 2.4.11, Shift+Tab leaves the focused control entirely behind the sticky header, 3 controls at 375px and 1 at 768px (`components/layout/navigation.tsx:23`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/shift-tab-focus-under-header-375.png`) — ui-qa-engineer · pre-existing: the sticky header with no `scroll-padding-top` is the cause; the header, global CSS and lockfile are not in the diff, and `scroll-mt-17` on a section does not affect focus scrolling of the controls inside it
- major: WCAG 1.4.3, `text-primary` text is 2.03-2.24:1 in the dark theme, 13 nodes per width (`components/ui/section-heading.tsx:31`, `components/sections/projects/project-card.tsx:90`); the hero title has the same colour (`components/sections/hero-section.tsx:80`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/axe-results.json`) — ui-qa-engineer · pre-existing: the three lines, the global CSS and the design-system version are unchanged, and the diff adds no `text-primary` text
- major: WCAG 2.4.7, the Projects tab panel takes focus with no indicator (`components/sections/projects/projects-section.tsx:96`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/keyboard-results.json`) — ui-qa-engineer · pre-existing: the `TabsContent` line and the design-system version are unchanged; the diff changes only the section's scroll offset in this file
- major: WCAG 2.2.2, the rotating hero title cannot be paused (`components/sections/hero-section.tsx:93`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/misc-results.json`) — ui-qa-engineer · pre-existing: `git show bfaf00cc7dc4:components/sections/hero-section.tsx` line 85 has the same `WordRotate` with `duration={3000}` and no pause control, and the component loops by default; the diff changes only its layout (rotating words are a spec non-goal)
- minor: a hero-button jump right after load on a narrow phone lands 23-47px below the header and shows a strip of the previous section; the target is not covered (`components/sections/hero-section.tsx:75`) ([report](review/run-2/qa-engineer/report.md), local: `review/run-2/qa-engineer/view-projects-early-lands-low-375-no-preference.png`) — qa-engineer, ui-qa-engineer · pre-existing: the typed name wraps mid-scroll and the hero grows; the `TypingText` line is identical at `bfaf00cc7dc4`. At base the sections had no offset, so the same shift was hidden under the header
- minor: WCAG 1.4.11, the focus ring of the header navigation buttons is 1.54:1 and the border 2.58:1 in the light theme (`components/layout/navigation.tsx:33`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/header-nav-focus-light-1280.png`) — ui-qa-engineer · pre-existing: design-system default, header and lockfile unchanged; "Back to top" overrides it, and the skip link appears only on focus (fill 6.83:1 light, border 4.18:1 dark)
- minor: WCAG 2.5.3, seven project cards have an accessible name without their visible text (`components/sections/projects/project-card.tsx:40`) ([report](review/run-2/ui-qa-engineer/report.md), local: `review/run-2/ui-qa-engineer/axe-results.json`) — ui-qa-engineer · pre-existing: the file is not in the diff
- minor: named React import (`components/layout/navigation.tsx:8`) ([report](review/run-2/frontend-reviewer.md)) — frontend-reviewer · pre-existing: the file is not in the diff

## Blockers
<!-- one line per blocker; the task to re-run, or none -->
- none

## Accepted
<!-- blockers the user accepted, with their reason; kept across reviews -->
- direct load of `/#experience` at 375px leaves the section top at 20px; cause not isolated, no site control produces the URL ([report](review/run-1/qa-engineer/report.md), local: `review/run-1/qa-engineer/hash-load-covered-experience-375.png`) — qa-engineer, ui-qa-engineer · T4 — accepted: Przyczyna nieznana, żadna kontrolka strony nie tworzy adresu /#experience (decyzja użytkownika)

## Verdict
READY ✅ — no blocker left
