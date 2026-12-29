<!-- qa-team:qa-engineer · run 2 · 2026-12-29 · ef868b0 -->
Result: PASS

AC unmet: none. 1 minor finding.

**Finding**

F1 (minor): on narrow phones, a smooth jump started in about the first 4 s after load lands low and leaves a strip of the previous section under the header. The target is never covered, so AC6 holds.
- Size: 23px low at 375 (Chromium, Firefox), 44px at 320 (Chromium) and at 375 (WebKit).
- The hero grows once, about 4.1 s after load, at 320-390px wide; 414px and up do not grow.
- Cause: the typing heading `Hi I'm <name>` wraps to a second line mid-scroll, `components/sections/hero-section.tsx:74-75`. The new height reservation covers only the rotating title.
- Base commit bfaf00cc7dc4: the same `TypingText` heading is there, so it is pre-existing (read from the code with `git show`, not run).
- Reproduce: 375x812, motion allowed, reload, activate "View Projects" at once. `#projects` top ends at 91px (header bottom 65); after 6 s it ends at 68px.
- Evidence: `view-projects-early-lands-low-375-no-preference.png`, `view-projects-early-lands-low-320-no-preference.png`, `jump-offset-get-in-touch-375-no-preference.png`, `jump-offset-view-projects-375-no-preference.png`, `hero-height-timeline.json`.

**Flows**

Evidence folder (all file names are in it): ``

Flow source: the acceptance criteria and the edge cases in `spec.md`. All are on the web surface.

| # | Flow | Status | Evidence |
|---|---|---|---|
| 1 | AC1 reduced motion: header nav (desktop, mobile menu, keyboard), both hero buttons and Back to top move in one step. Chromium, Firefox, WebKit | pass | `jump-measurements*.json`, `edge-cases.json`, `skip-link-style-footer-webkit.json` |
| 2 | AC2 motion allowed: the same controls pass through intermediate scroll positions | pass | same files |
| 3 | AC3 footer "Back to top" with up arrow (`lucide-arrow-up`) reaches the hero by click, Enter and Space; no horizontal overflow at 320-1280, light and dark | pass | `footer-375-light.png`, `footer-320-dark.png`, `footer-1280-light.png` |
| 4 | AC4 skip link is 1x1 and clipped until the first Tab, then 114x32 at top left (measured at 375, light and dark, 3 engines) | pass | `skip-link-before-tab-375.png`, `skip-link-focused-settled-chromium-light-375.png`, `skip-link-style-footer-webkit.json` |
| 5 | AC5 Enter focuses `main`, next Tab reaches "Get in Touch". Also with JavaScript off, after scrolling down, and after a mouse click in `main`. 1280 and 375, 3 engines (Alt+Tab in WebKit) | pass | `skip-link-and-back-to-top.json`, `skip-activated-375-js0.png` |
| 6 | AC6 every section and `main` end at or below the header bottom. Widths 320, 375, 768, 812x375 and 1280, from the top and from the bottom. Hero height stays constant while titles rotate, apart from the one growth in F1 | pass | `jump-measurements*.json`, `edge-cases.json`, `hero-height-timeline.json` |
| 7 | AC7 README "Accessibility" section covers reduced-motion scrolling, Back to top and the skip link; its claims match what I observed | pass | `README.md` |
| 8 | Edge cases: preference toggled while the page is open, `matchMedia` missing (scrolls smoothly), target section missing (nothing happens) | pass | `edge-cases.json` |

No console or page errors in the runs that collected them.

**Raw evidence that looks like failure but is not**
- `jump-measurements.json`: the 14 "dialog" timeouts at 375 come from a wrong locator in my script. `jump-measurements-mobile-menu-375.json` supersedes them.
- `webkit-btt-*` rows in `skip-link-and-back-to-top.json`: plain Tab did not reach the button in WebKit, so nothing was activated. The rerun in `skip-link-style-footer-webkit.json` passes.
- `skip-link-focused-{1280,375}-js*.png`: taken during the focus transition, so the link looks squashed.

**To fix:** no failed flows.

**Not checked**
- Production build (dev server only).
- Real Safari or Chrome with the OS motion setting, and real touch devices; motion preference and viewports were emulated.
- The settled skip-link size at 1280.
- Contact form submission (excluded by the task).

**Hand-off:** no failed flow numbers.

**Housekeeping**
- `playwright-cli` was not on PATH, so I drove the browsers with Playwright scripts kept in the scratchpad.
- `next dev` rewrote `next-env.d.ts`; I restored it with `git checkout`. `git status` shows only the untracked review files again.
- The server I started is stopped.
- I redacted the owner's name and an employer name from `skip-link-and-back-to-top.json`. Screenshots blur or mask personal details.
