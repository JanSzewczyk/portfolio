<!-- frontend-team:frontend-reviewer · run 1 · 2026-12-28 · 0fa3829 -->
**PASS**

> **Approve.** 0 critical, 0 major, 3 minor. FAIL would need a critical or major finding, a failing gate or an unmet AC.

**AC unmet: none**

Root: `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6` (HEAD `0fa3829`, diff base `20880cad4f29`). Load judged against: one public single-page portfolio; the project names none. `git status` was the same before and after the gates.

**Gates**
| Command | Exit | Summary |
|---|---|---|
| `npx tsc --noEmit` | 0 | no output |
| `npx biome check .` | 0 | `Checked 162 files`, `Found 84 warnings.`, `Found 1 info.` |
| `npm run ds:check` | 0 | `0 error(s), 27 warning(s).` |
| `npx vitest run --project=unit` | 0 | `Tests  96 passed (96)` |
| `npx vitest run --project=storybook` | 0 | `Tests  271 passed (271)` |

I ran `tsc` against the existing generated types instead of `npm run type-check`, because `next typegen` is a code generator.

**Acceptance criteria**
| AC | Evidence |
|---|---|
| AC1, AC2 | Unit tests pass. CSS compiled from the design system's global stylesheet and the diff's classes has no `scroll-behavior`, and the app sets none, so `"auto"` is instant. All named controls go through `scrollToSection`. |
| AC3 | Footer stories pass (label, arrow, jump to hero). |
| AC4, AC5 | Skip-link stories pass (Chromium). Pointer activation also reproduced in Chromium, Firefox and WebKit. |
| AC6 | Header is 65px at desktop and 375px widths; the offset is 68px. Section offset tests pass. `<main>` starts at the header's bottom edge (code reading). |
| AC7 | README "Accessibility" section read; it matches the code. |

**Run 2 blockers: both fixed**
- **WebKit mouse click on the focused skip link.** Reproduced on a static page with the real compiled classes, not the running app. With the old `not-focus:sr-only` the link collapses to 1x1 on press and the hash stays empty. With HEAD it stays 115x32 and focus lands on `main`.
- **Hover contrast.** `hover:bg-primary` replaces the design system's `hover:bg-primary/80` in the merged class list. The label measures 6.28 (light) and 8.11 (dark).

**Rules loaded:** code-review-rules, typescript-rules, react-rules, nextjs-rules, ui-test-rules, storybook-rules, builder-rules-ts. I also read `.claude/rules/nextjs-page-layout-patterns.md`.

**Scorecard**
| Area | Worst | Count |
|---|---|---|
| Rules | none | 0 |
| Stack | none | 0 |
| Tests | minor | 1 |
| Change | minor | 1 |
| Project | minor | 1 |

**Findings**
| # | Sev | Where | Problem | Fix |
|---|---|---|---|---|
| 1 | minor | `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/tests/e2e/accessibility-navigation.e2e.ts:189`, `:215`, `:250` | Constitution §6 (`specs/constitution.md:231`): "Playwright (E2E happy paths only)". These are a repeat activation (also in `skip-link.stories.tsx:115`), a press released outside the link, and contrast checks. Raised in run 2 and not accepted. | Delete the repeat case. Move the other two to Storybook, or have the user accept them. |
| 2 | minor | `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/components/sections/hero-section.stories.tsx:257` | The changed line asserts a class name. ui-test-rules: "never state, class names or markup snapshots". | Assert computed `scrollMarginTop >= 65`, as the sibling stories do. |
| 3 | minor | `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/components/layout/footer.stories.tsx:193`, `:204` | The two contrast tests have identical focus callbacks (near-copies). | Extract one `focusBackToTop` helper. |

No Biome warning falls on a line this diff added.

Run 2 also listed the `text-mute` restyle, the JSDoc example fix, the `capabilities.yml` formatting and the SDD setup files as awaiting the user's acceptance. I count none of them as findings.

**Pre-existing**
- `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/components/layout/navigation.tsx:8`: named React import. Use `import * as React from "react"`.
- `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/vitest.config.ts:44`: `lib/scroll-to-section.ts` is excluded from coverage although it now has unit tests. Delete the line.
- `/Users/janszewczyk/Projekty/portfolio/.claude/worktrees/infallible-jepsen-8e67d6/components/sections/hero-section.stories.tsx:150`, `:159`: more class-name assertions.

**Follow-ups**
- **The header height is written in many places.** It appears as `scroll-mt-17` on 7 sections and `<main>`, `top-16` (`components/layout/navigation.tsx:69`), `4rem` (`components/sections/hero-section.tsx:35`, `:38`) and `65` in the section stories.
  - Cost: a header change means editing every copy.
  - Direction: one CSS variable in `app/globals.css`, used by all of them.

**Hand-off**
- Developer: findings 1-3, none blocking.
- Tester: the offset on `<main>` is proven only by the e2e test, which I did not run.

**Proposals**
- Constitution §6 "happy paths only" conflicts with regressions that only e2e can cover, since Storybook runs Chromium only (`vitest.config.ts`, browser instances). The WebKit press case is one. Consider allowing browser-specific and no-JavaScript cases there.

**Not checked**
- E2E at this HEAD, because it starts the app. The 78/78 in `review.md` predates the last fixes.
- `next build`, `next typegen`, and hydration on the real page.
- Real Safari; I used Playwright WebKit.

**Next:** no fix is required. Findings 1-3 are optional; re-review if they are changed.
