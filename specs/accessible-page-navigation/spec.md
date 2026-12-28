# Feature: Accessible In-page Navigation

**Branch:** feature/accessible-page-navigation
**Status:** in-progress
**Type:** feat  <!-- feat | fix | chore | refactor | docs -->
**Size:** M  <!-- S | M | L: how much research and plan review /sdd:clarify and /sdd:tasks run -->
**Owner:** JanSzewczyk
**Created:** 2026-12-28

---

## Summary (business)

<!-- What problem are we solving and for whom. DO NOT write HOW. -->

Visitors who use a keyboard or prefer reduced motion can move around the portfolio page comfortably: section jumps respect their motion preference, they can skip straight to the content, return to the top from the footer, and the behaviour is documented for maintainers.

## User stories

- As a **visitor who prefers reduced motion**, I want section jumps without animation, so that the page does not make me uncomfortable.
- As a **keyboard user**, I want to skip the header and reach the content, so that I do not tab through navigation every time.
- As a **visitor at the bottom of the page**, I want to return to the top from the footer, so that I do not scroll back by hand.

## Functional requirements

- [ ] FR1: Every in-page jump respects the reduced-motion preference of the operating system.
- [ ] FR2: The footer offers a "Back to top" control.
- [ ] FR3: A "Skip to content" link leads keyboard users past the header.
- [ ] FR4: Jump targets are not hidden under the sticky header.
- [ ] FR5: README describes these behaviours.

## Acceptance criteria

<!-- Concrete, measurable. Each AC maps to one test. -->

- [x] AC1: reduced motion is on → header navigation (desktop and mobile), hero buttons and "Back to top" move to the target instantly — verified by a test of the scroll behaviour with the preference emulated
- [x] AC2: reduced motion is off → the same controls scroll smoothly — verified by a test of the scroll behaviour
- [x] AC3: the footer shows a button labelled "Back to top" with an up arrow; activating it moves the page to the hero section — verified by a test of the footer
- [x] AC4: first Tab on a freshly loaded page focuses a "Skip to content" link, which is not visible until focused — verified by a test of the page
- [x] AC5: activating "Skip to content" moves focus to the main content; the next Tab reaches the first focusable element inside it — verified by a test of the page
- [ ] AC6: after a jump to any section or to the main content, its top is not covered by the sticky header — verified by a test of the sections' scroll offset
- [x] AC7: README has a section describing reduced-motion scrolling, "Back to top" and the skip link — verified by manual steps (read README)

## Edge cases

- The motion preference changes while the page is open → the next jump follows the new value.
- The environment cannot report a motion preference → jumps scroll smoothly, nothing fails.
- The page is rendered on the server → no error, the skip link works without client-side scripting.
- The target section is not on the page → nothing happens.

## Non-goals (out of scope)

- Other animations (typing text, rotating words, bouncing scroll indicator).
- Moving keyboard focus after header, hero or "Back to top" jumps.
- Focus handling in the mobile menu.
- A new design-system component.
- Sanity content or schema changes.

## Decisions

- D1: the skip link is the design system's button rendered as a plain anchor to the main content, visible only on focus (no skip-link component exists; decided by the user)
- D2: "Back to top" is a text button with an up arrow, always visible in the footer (decided by the user)
- D3: only the skip link moves focus; other jumps only scroll (decided by the user)
- D4: every section and the main content get a scroll offset for the 64px sticky header (decided by the user)
- D5: all scripted jumps keep going through the one shared scroll helper (decided by the code at `lib/scroll-to-section.ts`)
- D6: the offset is 68px (`scroll-mt-17`), replacing the 64px of D4: the header is 65px with its border (decided by the code at `components/layout/navigation.tsx`)

## Open questions

<!-- The /sdd:clarify phase fills these in. The owner answers them BEFORE /plan. -->

## Testing guidelines

<!-- Test framework, test file locations, what to test at each layer -->

- **TDD strategy:**
  - **Logic** (server actions, route handlers, hooks, utilities) → classic strict TDD: write failing test first, then implementation.
  - **UI components** (React/Next.js) → contract-first TDD in 3 phases: contract + skeleton (props interface inline in `.tsx`), then tests + Storybook story, then full implementation. This is required because a test importing a non-existent component fails with "Module not found" instead of a meaningful red.
- Unit:
- Integration:
- E2E:
- A11y (if UI):

## Dependencies & prerequisites

<!-- What must be ready beforehand (other features, env vars, infra). -->

- None.

## Notes

<!-- Links to Figma, design docs, ADRs -->
