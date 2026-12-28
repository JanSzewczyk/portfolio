import type { Section, SectionHref } from "~/constants/sections";

/**
 * Options for the scrollToSection utility function.
 */
export interface ScrollToSectionOptions {
  /**
   * Scroll behavior for the scrollIntoView method.
   * @default getScrollBehavior()
   */
  behavior?: ScrollBehavior;

  /**
   * Block alignment for the scrollIntoView method.
   * @default "start"
   */
  block?: ScrollLogicalPosition;
  /**
   * Callback function to execute after scrolling to a section.
   * Useful for closing mobile menus or other UI cleanup.
   *
   * @example
   * ```tsx
   * scrollToSection("#hero", {
   *   onAfterScroll: () => setIsMobileMenuOpen(false)
   * });
   * ```
   */
  onAfterScroll?: () => void;
}

export function getScrollBehavior(): ScrollBehavior {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function scrollToSection(section: Section, options: ScrollToSectionOptions = {}): void {
  const { onAfterScroll, behavior = getScrollBehavior(), block = "start" } = options;

  const element = document.querySelector(getSectionHref(section));
  if (element) {
    element.scrollIntoView({ behavior, block });
    onAfterScroll?.();
  }
}
function getSectionHref(section: Section): SectionHref {
  return `#${section}`;
}
