<!-- history-analyst · 2026-12-28 · 20880ca · brief: How and why did scrolling, header nav, footer and layout change before -->
## history · scrolling, header nav, footer, layout
### Facts
- `scrollToSection` and the `Section` const were added together (`lib/scroll-to-section.ts:6-40`, `642a538`, 2026-01-23). Default `"smooth"`, block `"start"`, optional `onAfterScroll` for the mobile menu.
- `ede314c` (2026-01-25) moved hero inline `scrollIntoView` handlers to `scrollToSection` and added `id={Section.HERO}`.
- `ScrollButton` (`components/sections/scroll-button.tsx`) introduced in `7c03333` (PR #96, review rate-limited).
- Footer social links moved to `IconLinkButton` in `105bf50` (PR #197): `Button asChild` with a Server Component anchor lost attributes in server HTML and broke hydration in `next dev`.
- `app/(app)/layout.tsx` changed in `4e17799` (PR #93): `SanityLive` mounts only in draft mode.
- Navigation stories and e2e main-page tests rewritten in `9786177`; `6c5eb0b` touched `app/(app)/page.tsx` and `tests/e2e/main-page.e2e.ts`.
- No README change related to navigation or motion found.

### Patterns to follow
- New jumps go through `scrollToSection`, not inline `scrollIntoView` (`642a538`, `ede314c`).
- Layout and nav changes ship story and e2e updates in the same commit (`9786177`, `6c5eb0b`).

### Risks
- `lib/scroll-to-section.ts:33` hard-codes `behavior = "smooth"`; no commit ever added a reduced-motion check.
- `Button asChild` with a server-rendered anchor is a known hydration failure (`105bf50`).

### Open questions
- No commit shows a skip link, a footer "back to top" control or focus management.
