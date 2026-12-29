<!-- qa-team:ui-qa-engineer · run 2 · 2026-12-29 · ef868b0 -->
Result: PASS

AC unmet: none

The feature introduces no defect that I found. The findings below have causes that predate it, or (2) sit outside the site's own controls. "Pre-existing" comes from reading the diff and the base code; I did not run the base commit.

Evidence folder, holding every file named below: ``

Personal data is hidden in screenshots by making those elements transparent, so blank areas there are masking, not bugs. Names and emails are redacted in the JSON.

**Rules loaded:** `testing:accessibility-audit`, `design:review-ui`. `playwright-cli` is not installed, so I drove the repo's Playwright and `axe-core` from scratchpad scripts. There is no mockup: the baseline is the spec and the rest of the app. `ds:check`: 0 errors, 29 warnings.

**Acceptance criteria**

| AC | Result | Observed |
|---|---|---|
| AC1 | met | Reduced motion: a single scroll step for desktop nav, mobile menu, both hero buttons and Back to top. Chromium, Firefox, WebKit at 375/768/1280. |
| AC2 | met | Motion allowed: the same controls pass through intermediate positions. Changing the preference with the page open applies to the next jump. |
| AC3 | met | "Back to top" with up arrow (`aria-hidden`). Click, Enter and Space reach the hero. |
| AC4 | met | Link is 1x1 until the first Tab, then 115x32 and on top of the header. |
| AC5 | met | Enter focuses `main`; next Tab reaches "Get in Touch". Also with JavaScript off (375). |
| AC6 | met | Every control and the skip link leave the target top at or below the header bottom (gap 0 to 3.4px after settled loads). 84 hero-button jumps at 320/375, at several delays, in three engines: minimum gap 2.8px. Hero height stays constant through title rotation at 320, 375, 414, 768 and 1280 (Chromium), so run 1's AC6 failure is fixed. |
| AC7 | met | README "Accessibility" section matches what I observed. |

**Screens** (route `/`)

| # | Screen and state | Width | Visual | A11y | Evidence |
|---|---|---|---|---|---|
| 1 | Initial load | 375, 768, 1280 | pass | pre-existing fails (5, 7) | `skip-link-hidden-*.png`, `axe-results.json` |
| 2 | Skip link focused, activated, next Tab; light and dark | 375, 768, 1280 | pass | pass | `skip-link-focused-*.png`, `skip-link-activated-*.png`, `skip-link-next-tab-*.png`, `contrast-nojs-results.json` |
| 3 | Mobile menu open | 375 | pass | no new axe violation | `mobile-menu-open-light-375.png`, `mobile-menu-open-dark-375.png` |
| 4 | Section jumps | 375, 768, 1280 | pass | n/a | `jumps-chromium.json`, `jumps-firefox.json`, `jumps-webkit.json`, `hero-jump-timing.json` |
| 5 | Footer and Back to top focus; light and dark | 375, 768, 1280 | pass | pass | `footer-*.png`, `back-to-top-keyboard-focus-*.png` |
| 6 | Whole-page Tab and Shift+Tab | 375, 768, 1280 | n/a | pre-existing fails (3, 4) | `keyboard-results.json` |
| 7 | 200% zoom (640x400) and reflow at 320 | 640, 320 | pass | pass | `zoom200-*.png`, `reflow320-*.png` |
| 8 | Hero with the shortest title | 320 | pass | see 5 | `hero-shortest-title-320.png` |

**Findings**

1. **Minor. An early hero-button jump lands low.** Pre-existing cause.
   - Where: "Get in Touch" or "View Projects", clicked right after load on a narrow phone.
   - Actual: target top is up to 47px below the header at 320 (Chromium; Firefox for Get in Touch) and 26px at 375 (Chromium). The target is not covered, so AC6 holds.
   - Cause: the typed name wraps mid-scroll and the hero grows (44px at 320, 23px at 375), `components/sections/hero-section.tsx:74-76` (`TypingText`, same at base).
   - Repeats: 3 of 3 at 320. Not seen at delays of 1.5s or more.
   - Evidence: `early-jump-contact-chromium-320.png`, `hero-jump-timing.json`, `recheck-results.json`.

2. **Minor, not counted against AC6. Loading `/#experience` at 375 leaves the section top 45px under the header** (4 of 4 loads).
   - Only empty section padding is covered; eyebrow and heading stay visible.
   - No site control produces this URL. The other hashes were clear at 375, and all were clear at 1280.
   - Cause: the Projects section shrinks from 3639 to 3591px just after load. The diff adds only `scroll-mt-17` there, so the shrink predates the feature (line not isolated). At base this section had no offset at all.
   - Evidence: `hash-load-experience-covered-375.png`, `hash-load-section-heights-375.json`.

3. **Major, pre-existing, 2.4.11 Focus Not Obscured.** Shift+Tab puts focus entirely behind the sticky header: an email link, an employer link and "Key Responsibilities" at 375, the message textarea at 768.
   - Reproduce: focus "Back to top", press Shift+Tab repeatedly.
   - Cause: no `scroll-padding-top` for the header (`components/layout/navigation.tsx` is unchanged).
   - Evidence: `shift-tab-focus-under-header-375.png`, `keyboard-results.json`.

4. **Major, pre-existing, 2.4.7 Focus Visible.** The Projects tab panel (`div[role=tabpanel]`) takes focus with no outline or ring at all three widths.
   - Reproduce: focus the first project tab, press Tab.
   - Cause: `components/sections/projects/projects-section.tsx` `TabsContent` (only the section class changed in this diff).
   - Evidence: `keyboard-results.json`.

5. **Major, pre-existing, 1.4.3 Contrast, dark theme.** `text-primary` text is 2.03-2.24:1 (13 axe nodes per width).
   - The rotating hero title uses the same colour and needs 3:1 as large text.
   - Evidence: `axe-results.json`, `skip-link-focused-dark-768.png`.

6. **Minor, pre-existing, 1.4.11.** Light-theme focus indicator on header nav buttons: ring 1.54:1, border 2.58:1 against the page (design-system default). "Back to top" overrides it and does not have this problem.
   - Evidence: `header-nav-focus-light-1280.png`, `contrast-nojs-results.json`.

7. **Minor, pre-existing, 2.5.3 Label in Name.** Seven project cards have an accessible name that omits their visible text (axe `label-content-name-mismatch`).
   - Evidence: `axe-results.json`.

8. **Major, pre-existing, 2.2.2 Pause, Stop, Hide.** The hero title rotates indefinitely and I saw no control to pause it (`hero-section.tsx`, `WordRotate`). The spec lists other animations as a non-goal.
   - Evidence: `misc-results.json` (the `rotation*` entries).

**Observations, not findings**
- At 320 a short title leaves a blank gap of about two lines below it. This is the deliberate height reservation.
- Escape does not close the mobile menu, and focus falls to `body` after a menu jump. Menu focus handling is a spec non-goal.

**Hand-off for `frontend-developer`:** nothing is required for this feature. If pre-existing issues are taken into scope: 3, 4, 5, 8, then 1, 2, 6, 7.

**Proposals**
- Reserve the height of the typed `h1`, as was done for the rotating title (1).
- Add `scroll-padding-top` equal to the header height, then re-check the existing section offsets so the two do not stack (3).

**Not checked**
- Real screen readers, real devices or Safari, the OS motion setting (emulated only).
- A production build: everything ran on `next dev`.
- The remaining axe "incomplete" contrast nodes.
- Project dialogs, accordion contents, form validation states. The contact form was not submitted.

**Repository:** `next dev` rewrote `next-env.d.ts`; it was clean beforehand, so I restored it with `git checkout`. `git status` shows only the untracked review files. The servers I started are stopped.
