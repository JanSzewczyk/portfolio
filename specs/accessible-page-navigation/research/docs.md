<!-- docs-researcher · 2026-12-28 · 20880ca · brief: What do the platform and installed libraries say about reduced-motion scrolling and skip links -->
## docs · scrollIntoView/matchMedia, WCAG 2.4.1, Next.js 16, @szum-tech/design-system, Tailwind
### Facts
- Installed: next 16.5.3, design-system 5.27.0, react 19.3.1 (package-lock.json:22194, :12656, :25775).
- scrollIntoView `behavior`: `smooth|instant|auto`; an explicit value overrides CSS `scroll-behavior` (https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView). `onAfterScroll` runs right after the call, not at scroll end (lib/scroll-to-section.ts:33-38).
- `matchMedia(q).matches` is a point-in-time read (https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia).
- WCAG 2.4.1 (A): bypass mechanism; sufficient: G1 skip link, ARIA11 landmarks, H69 headings. G1: first focusable control, visible always or on focus, moves focus into main content.
- 2.4.11 (AA): focused element must not be hidden by a sticky header; scroll-padding/margin is sufficient.
- Native fragment navigation moves the sequential focus starting point; Next router hash navigation only calls `scrollIntoView()` and leaves focus untouched (node_modules/next/dist/client/components/layout-router.js:153-158).
- Next 16 no longer overrides CSS smooth scrolling unless `<html data-scroll-behavior="smooth">` (next docs upgrading/version-16.md:990-1007).
- DS Header: native `header`, 64px, sticky; in-page targets need `scroll-mt-16` or more (agent/components/header.md:138-144).
- DS Button: `asChild` keeps the child's role; icon-only needs `aria-label`; documented round "Scroll up" icon button (agent/components/button.md:181-189).
- `<main>` has no id/tabindex (app/(app)/page.tsx:50); only hero has `scroll-m-16` (hero-section.tsx:35); footer has no return-to-top control.

### Patterns to follow
- `scroll-mt-16` on in-page targets (header.md:143) or `scroll-padding-top` on `html`.
- Tailwind `motion-reduce:` / `motion-safe:` variants.

### Risks
- A CSS-only reduced-motion rule does not affect a scripted `behavior: "smooth"` call.
- `next/link` to `#id` goes through the router, so the native focus move does not happen.
- Mobile menu items unmount on click, so keyboard focus is lost (navigation.tsx:68-87).

### Open questions
- No skip-link component in the DS component list.
- Whether the skip target needs `tabindex="-1"` for reliable focus across browsers.
- Research stopped: tool-call budget exceeded.
