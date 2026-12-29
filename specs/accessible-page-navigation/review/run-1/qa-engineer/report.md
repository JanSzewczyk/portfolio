<!-- qa-team:qa-engineer · run 1 · 2026-12-28 · 0fa3829 -->
Result: FAIL

One minor defect leaves AC6 unmet. AC1-AC5 and AC7 pass.

`E/` = ``. Numbers for all flows are in `E/scroll-and-focus-measurements.txt` ("M" below).

Environment: at the given `http://127.0.0.1:3000` the page did not hydrate. Nav buttons had no React handlers, and Next blocked `/_next/hmr` as cross-origin (`allowedDevOrigins`). All results are from `http://localhost:3000` on `npm run dev`. This is outside the feature diff.

**Flows**

| # | Flow | Source | Surface | Status | Evidence |
|---|---|---|---|---|---|
| 1 | Reduced motion: desktop nav, mobile menu, hero buttons, Back to top jump instantly | AC1 | web 1280, 375 | pass | M §1 |
| 2 | Motion on: the same controls scroll smoothly | AC2 | web 1280, 375 | pass | M §1 |
| 3 | Footer "Back to top" with up arrow reaches the hero (click, Enter, Space) | AC3 | web | pass | `E/footer-back-to-top-1280.png`, `-375.png`, `E/footer-back-to-top-keyboard-focus-1280.png`, `E/after-back-to-top-1280.png` |
| 4 | First Tab focuses "Skip to content", hidden until focused | AC4 | web 1280, 375 | pass | `E/skip-link-hidden-1280.png`, `E/skip-link-focused-1280.png`, `-375.png` |
| 5 | Skip link focuses main; next Tab reaches its first focusable element ("Get in Touch") | AC5 | web, also with JS off | pass | `E/skip-link-activated-main-focused-1280.png`, `E/no-js-next-tab-after-skip-1280.png`, M §5 |
| 6 | Top of the target is not covered by the header after a jump | AC6 | web 375 | **fail** | `E/chromium-contact-top-under-header-after-get-in-touch-375.png`, `E/webkit-contact-top-under-header-after-get-in-touch-375.png`, M §4 |
| 7 | README describes the three behaviours, matching what I observed | AC7 | manual | pass | `README.md`, section "Accessibility" |
| 8 | Edge cases: preference changed without reload, no `matchMedia`, missing target | spec | web | pass | M §1 |

Also passing:
- Static section offsets: all jumps with no layout change landed at top 68 or at scroll 0, header bottom 65 (`E/jump-to-about-not-covered-1280.png`, `-375.png`).
- Mobile menu closed after each item (`E/mobile-menu-open-375.png`).
- A mouse click inside main does not send the next Tab back to the start of main.
- Skip link, reduced-motion and smooth jumps (About, Back to top) also behave in WebKit and Firefox. WebKit needs Option+Tab to reach links, which is the platform default.
- No console errors on `localhost` during the control runs.

**To fix**

1. **Minor, AC6.** A smooth jump at 375px can end with the section top under the header.
   - Expected: top at or below 65px (target 68).
   - Actual: `#contact` top is 45px in Chromium and 33px in WebKit.
   - Reproduce: 375x812, motion on, fresh load of `/`. Click hero "Get in Touch" 100-300 ms before the hero's rotating text shrinks, so it changes height during the scroll.
   - Frequency: Chromium 8 of 12 timed trials, repeated on rerun. WebKit 1 of 12, then 2 of 2 reruns of that timing.
   - Impact: only the section's empty top padding is covered; the eyebrow and heading stay visible.
   - Cause: the rotating text changes the hero height at 375 (748/771 px, and 806 in WebKit). Constant at 1280. The typing animation is not part of this diff, and changing it is a spec non-goal, but the AC6 outcome still fails.
   - Likely fix direction: reserve a constant height for that text at narrow widths.
   - Related: when the hero grows during the scroll, the landing is about 23px low (top ~91), which covers nothing.
   - Evidence: the two `*-contact-top-under-header-*` screenshots and M §4.

2. **Minor, not counted against AC6.** A direct load of `/#experience` at 375px ends with the section top at 20px.
   - Reproduced 3 of 3 times in Chromium, and also in WebKit. The other sections and 1280 are fine.
   - The top moves from 68 to 20 about 0.2 s after load while the scroll position stays the same. The hero does not change, and I did not find what does.
   - The heading stays fully visible.
   - I read AC6 as covering the site's own jumps, and I found no control that produces this URL. If direct hash links count, this is a second AC6 failure.
   - Evidence: `E/hash-load-covered-experience-375.png`, M §3.

**Not checked**
- Production build (dev server only).
- Firefox and WebKit beyond the checks listed above; no offset sweep over all sections there.
- The timed mid-scroll shrink was tried only with "Get in Touch"; other downward jumps from the hero are likely affected too.
- Whether finding 2 also happens without this diff.
- Real devices and screen readers.
- The contact form (not submitted) and the repository's test suites.

**Hand-off**
Failed flow: 6.

**Proposals**
- Give QA `http://localhost:3000` for `npm run dev`, or add `127.0.0.1` to `allowedDevOrigins`. See the environment note.
- `playwright-cli` is not on PATH. I used the npx-cached copy, and the repo's `playwright` library for WebKit and Firefox.
- A project PostToolUse hook runs Biome on files outside the repository and reported a failure for each throwaway script in the scratchpad.

**Cleanup**
- My browser and dev server are stopped and port 3000 is free.
- `next dev` rewrote two import paths in `next-env.d.ts`; I restored it with `git restore`.
- `git status` now matches the starting state. New files are only in the evidence folder.

AC unmet: AC6
