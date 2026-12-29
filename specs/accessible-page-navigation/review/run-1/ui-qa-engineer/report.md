<!-- qa-team:ui-qa-engineer · run 1 · 2026-12-28 · 0fa3829 -->
Result: FAIL

AC unmet: AC6

One feature finding (minor) drives the result. AC1-AC5 and AC7 are met. The other findings are pre-existing or outside the site's own controls.

Evidence folder, all file names below are inside it: ``

**Rules loaded**: `testing:accessibility-audit`, `design:review-ui`. `playwright-cli` is not installed on PATH, so I drove the repository's `playwright` library and `axe-core` from scripts in the scratchpad. There is no design mockup: the baseline is the spec, the design system and the rest of the app. `ds:check`: 0 errors, 27 warnings.

**Acceptance criteria**

| AC | Result | What was seen |
| --- | --- | --- |
| AC1 | met | Reduced motion: no intermediate scroll positions for header nav (desktop and mobile), hero buttons and "Back to top" (all in Chromium; a subset in WebKit and Firefox). Changing the preference with the page open applies to the next jump. |
| AC2 | met | No preference: the same controls scroll through intermediate positions. |
| AC3 | met | "Back to top" with an up arrow (hidden from assistive tech). Click, Enter and Space end at scroll 0. |
| AC4 | met | The link is 1x1 and clipped until focused; it takes the first Tab. |
| AC5 | met | Enter focuses `main`; the next Tab reaches "Get in Touch". Also without JavaScript, in WebKit (Option+Tab) and Firefox, and on repeat activation. |
| AC6 | **unmet** | Finding 1. |
| AC7 | met | README "Accessibility" section covers all three (read in the diff). |

**Screens** (route `/`)

| # | Screen and state | Width | Visual | A11y | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | Initial load, header and hero | 375, 768, 1280 | pass | pre-existing fail (3, 7) | `home-initial-*.png`, `a11y-results.json` |
| 2 | Skip link hidden, focused, hovered; light and dark | 375, 768, 1280 | pass | pass | `skip-link-hidden-*.png`, `skip-link-focused-*.png`, `contrast-results.json` |
| 3 | Skip link activated, next Tab | 375, 768, 1280 | pass | pass | `skip-link-activated-*.png`, `skip-link-next-tab-*.png`, `keyboard-results.json` |
| 4 | Mobile menu open | 375 | pass | pass for the menu | `mobile-menu-open-light-375.png`, `mobile-menu-open-dark-375.png` |
| 5 | Section jumps from nav and hero | 375 | **fail** (1) | n/a | `covered-contact-after-get-in-touch-*.png`, `shrink-during-jump-*.json` |
| 5 | Section jumps from nav and hero | 768, 1280 | pass | n/a | `scroll-measurements-chromium.json`, `jump-chromium-*.png` |
| 6 | Footer, "Back to top" resting and keyboard focus; light and dark | 375, 768, 1280 | pass | pass | `footer-*.png`, `back-to-top-keyboard-focus-*.png`, `contrast-results.json` |
| 7 | Projects to Education, keyboard pass | 375, 768, 1280 | not compared (no reference) | pre-existing fail (2, 3, 4, 5) | `keyboard-results.json` |
| 8 | Direct load with a `#hash` | 375 fail (6), 1280 pass | see finding 6 | n/a | `hash-load-experience-covered-375.png` |
| 9 | 200% zoom (640x400) and reflow at 320 | 640, 320 | pass | pass | `zoom200-*.png`, `reflow320-*.png` |
| 10 | JavaScript disabled, skip link | 375, 1280 | pass | pass | `no-js-*.png` |

**Findings**

1. **Minor, feature, AC6.** A smooth jump at 375 px can end with the section top under the header.
   - Where: hero "Get in Touch" to `#contact`.
   - Expected: top at or below the header bottom (65).
   - Actual: top 45.1 in Chromium, 45.7 in WebKit. Only about 20 px of empty section padding is covered; the eyebrow and heading stay visible.
   - Reproduce: click just before the rotating hero word goes from two lines to one, so the hero shrinks (771 to 748) during the scroll.
   - Trials were timed against that change, so these are not user-facing rates: Chromium 2 of 6, WebKit 1 of 6 in the saved files.
   - 768 and 1280 are unaffected by this cause (hero height constant). Not reproduced with reduced motion.
   - Evidence: `covered-contact-after-get-in-touch-chromium-no-preference-375.png`, `covered-contact-after-get-in-touch-webkit-no-preference-375.png`, `shrink-during-jump-chromium-no-preference.json`, `shrink-during-jump-webkit-no-preference.json`, `hero-height-over-time.json`.

2. **Major, pre-existing, 2.4.11 Focus Not Obscured.** Shift+Tab leaves the focused control entirely behind the blurred sticky header.
   - 375: the footer-area email link, "Idealogic Sp. z o.o", "Key Responsibilities".
   - 768: "Key Achievements", "Cracow University of Technology", "Key Responsibilities", "Jaris, inc.".
   - Reproduce: focus "Back to top", then press Shift+Tab repeatedly.
   - Evidence: `shift-tab-focus-under-header-375.png`, `shift-tab-focus-under-header-768.png`, `other-engines-and-confirmations.json`.

3. **Major, pre-existing, 1.4.3 Contrast.** In dark mode, `text-primary` text is 2.03-2.24:1.
   - Where: the section eyebrows and the "View details" text on project cards (13 nodes at each width). Expected 4.5:1, or 3:1 for large text.
   - Evidence: `a11y-results.json` (the `axe ... dark-*` entries).

4. **Major, pre-existing, 2.4.7 Focus Visible.** The Projects tab panel (`div[role=tabpanel][tabindex=0]`) takes focus with no outline or ring.
   - Reproduce: focus the "Featured" tab, press Tab.
   - Evidence: `projects-tabpanel-focused-no-indicator-1280.png`, `other-engines-and-confirmations.json`.

5. **Major, pre-existing, 2.2.2 Pause, Stop, Hide.** The rotating hero word changes indefinitely, also with reduced motion, and I saw no control to pause it.
   - It is also what triggers finding 1. The spec lists other animations as a non-goal.
   - Evidence: `shrink-during-jump-chromium-reduce.json` (hero height alternates under reduced motion).

6. **Minor, not counted against AC6.** Loading `/#experience` at 375 leaves the section top at 20.4 (3 of 3 loads).
   - No site control produces this URL. The other hashes I tried (about, projects, contact, main-content) were clear.
   - Evidence: `hash-load-experience-covered-375.png`, `keyboard-results.json`.

7. **Minor, pre-existing, 2.5.3 Label in Name.** Seven project cards have an accessible name ("<title> — view details") that omits their visible text.
   - axe rule `label-content-name-mismatch`. The name does contain the title.
   - Evidence: `a11y-results.json`.

**Hand-off for `frontend-developer`**: 1 (and 6, same area). Then, if pre-existing issues are in scope: 2, 3, 4, 5, 7.

**Proposals**
- Reserve the height of the rotating word and the hero heading at narrow widths. This removes the cause of finding 1; it may also fix 6, whose cause I did not isolate.
- Add `scroll-padding-top` equal to the header height for finding 2.

**Not checked**
- Real screen readers.
- A production build: all runs used `next dev`.
- Real Safari or mobile devices (Playwright engines only).
- Finding 1 in Firefox and at 320 px: no trial there had the hero shrink during the scroll.
- axe's 15 "incomplete" contrast nodes, apart from the skip link and footer text, which I measured separately.
- The spacing exception for the 16 px-high company and email links: axe reported no target-size violation, and I did not measure it by hand.
- Project dialogs, accordion contents and form validation states. The contact form was not submitted.

**Repository**: `next dev` rewrote `next-env.d.ts` during the run. It was clean beforehand, so I restored it with `git checkout`; `git status` outside the evidence folder matches its starting state. The dev server I started is stopped. Email addresses are masked in the screenshots.
