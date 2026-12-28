# Tasks: Accessible In-page Navigation

**Spec:** `specs/accessible-page-navigation/spec.md`  **Plan:** `specs/accessible-page-navigation/plan.md`
**Epic:** APN

## Flow

```mermaid
flowchart LR
  T1["T1 Respect reduced motion in section"] --> T3["T3 Skip to content link"]
  T1 --> T5["T5 Document the accessibility behaviours"]
  T2["T2 Back to top button in"] --> T5
  T3 --> T5
  T4["T4 Scroll offset for the sections"]
```

## Epic: Accessible In-page Navigation

### T1: Respect reduced motion in section scrolling
project: root
status: review
depends_on: []
acceptance: AC1, AC2
plan: High-level approach, Contracts
scope:
- Add `getScrollBehavior` to the scroll helper: `"auto"` when reduced motion is on, else `"smooth"`, also `"smooth"` when `matchMedia` is missing
- Use it as the default `behavior` of `scrollToSection`, read at call time; an explicit `behavior` option still wins
- Add the `MAIN_CONTENT_ID` constant
files: lib/scroll-to-section.ts, lib/scroll-to-section.test.ts, constants/sections.ts
provides:
- `getScrollBehavior(): ScrollBehavior`
- `MAIN_CONTENT_ID = "main-content"` — the skip link and the page

### T2: Back to top button in the footer
project: root
status: review
depends_on: []
acceptance: AC3
plan: High-level approach, File-by-file change list › root
scope:
- Footer shows a ghost button "Back to top" with an up arrow that scrolls to the hero section, reusing `ScrollButton`
- Place it after the social links in DOM order; keep the existing footer story tests passing
- Story test: the button is present and activating it scrolls to the hero section
files: components/layout/footer.tsx, components/layout/footer.stories.tsx

### T3: Skip to content link
project: root
status: review
depends_on: [T1]
acceptance: AC4, AC5, AC6
plan: High-level approach, Contracts, Risks & mitigations
scope:
- New client component: DS `Button asChild` with a native `<a href="#main-content">` "Skip to content", `sr-only` until focused or pressed, visible above the sticky header when focused, opaque hover fill
- Render it first in the public page, before the header
- `<main>` gets the id, `tabIndex={-1}` (removed while the content is clicked) and `scroll-mt-17`
- Playwright test: first Tab focuses the link, Enter moves focus to main, next Tab stays inside main
files: components/layout/skip-link.tsx, components/layout/skip-link.stories.tsx, components/layout/index.ts, app/(app)/page.tsx, tests/e2e/accessibility-navigation.e2e.ts
uses:
- `MAIN_CONTENT_ID = "main-content"` — link target and main id
notes: the anchor must be created in the client component (see `components/ui/icon-link-button.tsx`); no `next/link`

### T4: Scroll offset for the sections
project: root
status: review
depends_on: []
acceptance: AC6
plan: High-level approach, File-by-file change list › root
scope:
- Add `scroll-mt-17` to the hero, about, skills, projects, experience, education and contact sections
- The hero reserves the height of the tallest rotating title (layout only, the animation is unchanged)
files: components/sections/about/about-section.tsx, components/sections/about/about-section.stories.tsx, components/sections/skills/skills-section.tsx, components/sections/skills/skills-section.stories.tsx, components/sections/projects/projects-section.tsx, components/sections/projects/projects-section.stories.tsx, components/sections/experience-section.tsx, components/sections/experience-section.stories.tsx, components/sections/education/education-section.tsx, components/sections/education/education-section.stories.tsx, components/sections/contact-section.tsx, components/sections/contact-section.stories.tsx, components/sections/hero-section.tsx, components/sections/hero-section.stories.tsx

### T5: Document the accessibility behaviours
project: root
status: review
depends_on: [T1, T2, T3]
acceptance: AC7
plan: File-by-file change list › root
scope:
- README section on reduced-motion scrolling, "Back to top" and the skip link
files: README.md
tests: none
notes: documentation only, no behaviour change

Order: T1 ∥ T2 ∥ T4 → T3 → T5
