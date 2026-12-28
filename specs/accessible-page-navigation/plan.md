# Plan: Accessible In-page Navigation

**Spec:** `specs/accessible-page-navigation/spec.md`
**Status:** in-progress

## High-level approach

Make the one shared scroll helper choose the behaviour from the reduced-motion preference at call time, so header, hero and footer controls follow it without changes of their own (rejected: a CSS rule, which does not affect a scripted `behavior: "smooth"`; a React hook, which would push the preference into every caller). "Back to top" is the existing `ScrollButton` aimed at the hero section.

The skip link is a small client component with a native `<a href="#main-content">` inside the DS `Button asChild`, so the browser moves focus without script (rejected: `next/link`, which leaves focus untouched; an anchor created in the Server Component, which broke hydration before, see `components/ui/icon-link-button.tsx`). The link collapses only when neither focused nor pressed (`not-focus:not-active:sr-only`, WebKit takes focus off a pressed link) and has an opaque `hover:bg-primary` fill (the DS translucent one fails 4.5:1). A `mousedown` listener on `<main>` removes `tabindex` so clicks in the content do not focus it; activating the link restores it. Scroll offset is a `scroll-mt-17` class (the header is 65px) on each jump target (rejected: `scroll-padding-top` on `html`, which also shifts other scrolls).

## Contracts

- `getScrollBehavior(): ScrollBehavior` in `lib/scroll-to-section.ts`: `"auto"` when reduced motion is on, otherwise `"smooth"` (also when `matchMedia` is missing).
- `MAIN_CONTENT_ID = "main-content"` in `constants/sections.ts`: provided to the skip link and the page.

## File-by-file change list

### root (web · .)
- `lib/scroll-to-section.ts` — `getScrollBehavior`, used as the default `behavior` of `scrollToSection`
- `lib/scroll-to-section.test.ts` (new) — AC1, AC2 and the missing-`matchMedia` / missing-element cases
- `constants/sections.ts` — `MAIN_CONTENT_ID`
- `components/layout/footer.tsx` — "Back to top" with up arrow (reuses `ScrollButton`)
- `components/layout/footer.stories.tsx` — AC3
- `components/layout/skip-link.tsx` (new) — skip link, `sr-only` until focused or pressed
- `components/layout/skip-link.stories.tsx` (new) — AC4, AC5
- `components/layout/index.ts` — export `SkipLink`
- `app/(app)/page.tsx` — `SkipLink` before `Navigation`; `id`, `tabIndex={-1}` and scroll offset on `<main>`
- `components/sections/hero-section.tsx` — `scroll-mt-17`; its the hero also reserves the height of the tallest rotating title, so a word change does not move a jump target; its stories check the class and the reserved height (`hero-section.stories.tsx`)
- `components/sections/about/about-section.tsx` — `scroll-mt-17`
- `components/sections/skills/skills-section.tsx` — `scroll-mt-17`
- `components/sections/projects/projects-section.tsx` — `scroll-mt-17`
- `components/sections/experience-section.tsx` — `scroll-mt-17`
- `components/sections/education/education-section.tsx` — `scroll-mt-17`
- `components/sections/contact-section.tsx` — `scroll-mt-17`
- `tests/e2e/accessibility-navigation.e2e.ts` (new) — AC4, AC5, AC6 on the running page
- `README.md` — AC7

## Risks & mitigations

- **Existing e2e expects the logo as the first `banner` link** — the skip link is rendered outside the header.
- **Footer story keyboard test expects the first Tab on a social link** — "Back to top" goes after the social links in DOM order.
- **E2E and QA need a running app with Sanity env** — `.env.local` exists only in the main checkout; link it into the worktree for the run and remove it after.

## Testing

Unit (`lib/`, node environment with stubbed `matchMedia` and `document`), Storybook interaction tests (footer, skip link), Playwright for the page flow. Checks: `npm run test`, `npm run type-check`, `npm run biome:check`, `npm run ds:check`.

## Open questions for human review

- None.
