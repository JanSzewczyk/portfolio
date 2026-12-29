<!-- frontend-team:frontend-reviewer · run 2 · 2026-12-29 · ef868b0 -->
**PASS** — 0 critical, 0 major, 5 minor. HEAD `ef868b0`, scope `git diff bfaf00cc7dc4`. No tracked file changed; the gates and build wrote only ignored output.

**Gates**
- `type-check`: exit 0.
- `biome:check`: exit 0, "Found 84 warnings."
- `ds:check`: exit 0, "0 error(s), 29 warning(s)". The warnings I checked in changed files are on lines this diff did not add.
- Unit: "Tests 96 passed (96)".
- Storybook: "Tests 273 passed (273)".
- `npm run build`: exit 0. The prerendered home page has the skip link first in the body and `<main class="scroll-mt-17" id="main-content" tabindex="-1">`.

**Acceptance criteria**
- **AC1/AC2:** all header (desktop and mobile), hero and footer controls go through `scrollToSection`, and none passes an explicit `behavior`. The CSS linked by the home page sets no `scroll-behavior`, so `auto` is instant.
- **AC3, AC4, AC5:** covered by the passing footer and skip-link stories and by code reading.
- **AC6:** met on code reading and Storybook, not on the running page. All seven sections and `<main>` have a 68px offset against a 65px header. The 375px uneven-titles story passes after the hero height fix (`1076171`). The "AC6 unmet" in `review.md` predates that fix, and `review/run-2` holds no files. The direct load of `/#experience` at 375px was already accepted by you in `review.md`; I did not reproduce it.
- **AC7:** the README section is present.

**Findings (all minor)**

| # | Where | Problem | Fix | At base |
|---|---|---|---|---|
| 1 | `tests/e2e/accessibility-navigation.e2e.ts:285`, `:320`, `:345`, `:460` | Regression and edge cases (drag-off press, contrast, click then Tab, title change mid-scroll), while constitution §6 says "Playwright (E2E happy paths only)" | Move to Storybook where possible, or amend §6 | No, new file |
| 2 | `components/sections/hero-section.stories.tsx:303` | Asserts the class name `scroll-mt-17` (ui-test-rules: never assert class names); the other sections assert the computed `scrollMarginTop` | Assert `scrollMarginTop >= 65` | Same pattern at base line 257; this line was changed |
| 3 | `components/layout/navigation.stories.tsx:119-215` | Test gap: no test clicks a mobile menu item, so the mobile part of AC1/AC2 rests on reading `navigation.tsx:76` | Add a mobile story test that clicks an item and checks the scroll | Yes |
| 4 | `components/layout/footer.stories.tsx:190-210` | The light and dark contrast tests repeat the same focus callback | Extract it into one function | No |
| 5 | `specs/accessible-page-navigation/plan.md:29` | Garbled text: "its the hero also reserves" | Delete "its" | No, new file |

**Pre-existing, not counted**
- `review.md` records four major accessibility problems that I did not reproduce:
  - Shift+Tab leaves the focused control behind the sticky header.
  - Dark `text-primary` contrast is too low.
  - The Projects tab panel takes focus with no indicator.
  - The rotating hero word cannot be paused.
- `components/layout/navigation.tsx:7` uses a named React import (`useState`), against constitution §4. Use `React.useState`.

**Follow-ups:** none beyond the four accessibility items above.

**Rules loaded:** code-review-rules, typescript-rules, nextjs-rules, react-rules, ui-test-rules, storybook-rules.

**Scorecard**
- Rules: none found in the source changes.
- Stack: none found.
- Tests: 4 minor (1-4).
- Change: 1 minor (5).
- Project: finding 1 also breaks the constitution.

**Not checked**
- The e2e suite, because it needs a running app. That leaves unverified on the full page: focus movement, behaviour without JavaScript, Firefox and WebKit, and the smooth jump at 375px. The e2e results in `review.md` predate the hero fix.
- Visual and screen-reader checks.

**Next:** findings 1-5 are optional. Run `npm run build && npm run test:e2e` before merge to confirm AC4-AC6 on the running page.

AC unmet: none
