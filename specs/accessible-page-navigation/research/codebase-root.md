<!-- codebase-surveyor · 2026-12-28 · 20880ca · brief: Where do section scrolling, header, footer, main container and README live, and what conventions and tests apply -->
## codebase · root (web · .)
### Facts
- Section scrolling is one util, `scrollToSection(section, {behavior="smooth", block="start", onAfterScroll})`, which does `document.querySelector("#<section>").scrollIntoView(...)`; behavior is hard-coded smooth by default and no reduced-motion check exists (`lib/scroll-to-section.ts:32-40`).
- Callers: header nav buttons, desktop and mobile (`components/layout/navigation.tsx:35-39`, `:75-79`); hero CTA buttons via `ScrollButton` wrapper (`components/sections/scroll-button.tsx:13`, `components/sections/hero-section.tsx:93-98`).
- Section ids come from `Section` const object: hero, about, skills, projects, experience, education, contact (`constants/sections.ts:1-13`). Nav labels/order: `constants/navigation.ts:15-23`.
- Only the hero section has `scroll-m-16` (`components/sections/hero-section.tsx:35`). The other section elements carry `id` and `py-24` only (`components/sections/about/about-section.tsx:24`, `skills/skills-section.tsx:29`, `projects/projects-section.tsx:78`, `experience-section.tsx:56`, `education/education-section.tsx:22`, `contact-section.tsx:24`).
- Header: `Navigation` client component using DS `Header` (`components/layout/navigation.tsx:4`, `:23`); logo `Link href="/"` is the only home/top link (`navigation.tsx:25`). Mobile menu is `fixed top-16` (`navigation.tsx:69`).
- Main container: `<main>` wraps the seven sections, no id or skip target (`app/(app)/page.tsx:50-86`). Navigation is rendered before `<main>` (`page.tsx:49`).
- Footer: `components/layout/footer.tsx:11-15` (no id, no link back to top). Rendered after `</main>` (`app/(app)/page.tsx:87`).
- Root layout: `app/layout.tsx:38-48`. Route group layout only handles draft-mode chrome (`app/(app)/layout.tsx:9-25`).
- Global CSS has no `scroll-behavior`, `prefers-reduced-motion` or `motion-reduce` rules (`app/globals.css`). Repo-wide grep finds no `matchMedia`, `useReducedMotion`, or skip-link markup.
- Hero has animated decoration (`animate-bounce` scroll indicator, `components/sections/hero-section.tsx:104`; TypingText and WordRotate, `:75`, `:85`) with no motion guard.
- README: no accessibility, motion or navigation section; headings are Features (`README.md:40`), Testing (`:233`), Styling (`:250`), Project Structure (`:317`).

### Files
- `lib/scroll-to-section.ts` — the scroll utility; listed in `vitest.config.ts:44`.
- `constants/sections.ts`, `constants/navigation.ts` — section ids, nav items; reuse.
- `components/layout/navigation.tsx`, `components/layout/footer.tsx`, `components/sections/scroll-button.tsx`.
- `app/(app)/page.tsx` — composes Navigation, `<main>`, Footer.
- `app/layout.tsx`, `app/globals.css`.
- `tests/e2e/main-page.e2e.ts` — uses `getByRole("banner")` (`:23`), `getByRole("contentinfo")` (`:34`), `#<section>` ids.

### Patterns to follow
- Colocated unit tests: `lib/logger.test.ts`, `lib/server-action.test.ts`.
- Storybook stories colocated as `*.stories.tsx` with `.test()` functions; `navigation.stories.tsx`, `footer.stories.tsx` exist.
- E2E files are `*.e2e.ts` under `tests/e2e/`.
- `function` declarations, `"use client"` for interactive ones, `Section` const object for ids.

### Risks
- `scrollToSection` default `behavior: "smooth"` ignores any user motion preference (`lib/scroll-to-section.ts:33`).
- Header height must stay in sync with `scroll-m-16` and mobile menu `top-16`; other sections have no scroll offset, so jumps land under the fixed header.
- Existing e2e assumes one `banner` link as the first link (`tests/e2e/main-page.e2e.ts:23`).
- Nav button labels are asserted exactly by e2e (`main-page.e2e.ts:17-19`).

### Open questions
- Whether DS `Header` renders a `<header>` (role banner): not verified in node_modules.
- README has no maintainer doc section for navigation behaviour.
- Whether `vitest.config.ts:44` excludes or includes `lib/scroll-to-section.ts` from coverage.
