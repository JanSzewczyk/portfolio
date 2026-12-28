import { Section } from "~/constants/sections";
import { getScrollBehavior, scrollToSection } from "~/lib/scroll-to-section";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Only the reduced motion query can match, so a helper asking for anything else reads "no preference". */
function stubMotionPreference(initiallyReduced: boolean) {
  const preference = { reduced: initiallyReduced };
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === REDUCED_MOTION_QUERY && preference.reduced,
    media: query
  }));
  return preference;
}

/** A page holding only the given section, found by its hash selector. */
function stubPageWithSection(section: Section) {
  const scrollIntoView = vi.fn<(options?: ScrollIntoViewOptions) => void>();
  vi.stubGlobal("document", {
    querySelector: (selector: string) => (selector === `#${section}` ? { scrollIntoView } : null)
  });
  return scrollIntoView;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getScrollBehavior", () => {
  test.each([
    { expected: "auto", reduced: true },
    { expected: "smooth", reduced: false }
  ])("returns $expected when reduced motion is $reduced", ({ reduced, expected }) => {
    stubMotionPreference(reduced);

    const behavior = getScrollBehavior();

    expect(behavior).toBe(expected);
  });

  test("returns smooth when the environment cannot report a motion preference", () => {
    vi.stubGlobal("matchMedia", undefined);

    const behavior = getScrollBehavior();

    expect(behavior).toBe("smooth");
  });
});

describe("scrollToSection", () => {
  test("jumps to the section instantly when reduced motion is on", () => {
    stubMotionPreference(true);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);

    scrollToSection(Section.PROJECTS);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ behavior: "auto", block: "start" });
  });

  test("scrolls to the section smoothly when reduced motion is off", () => {
    stubMotionPreference(false);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);

    scrollToSection(Section.PROJECTS);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ behavior: "smooth", block: "start" });
  });

  test.each([
    { after: "auto", before: "smooth", reducedAfter: true, reducedBefore: false },
    { after: "smooth", before: "auto", reducedAfter: false, reducedBefore: true }
  ])("follows a preference changed while the page is open: $before jump, then $after jump", (change) => {
    const preference = stubMotionPreference(change.reducedBefore);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);
    scrollToSection(Section.PROJECTS);

    preference.reduced = change.reducedAfter;
    scrollToSection(Section.PROJECTS);

    expect(scrollIntoView.mock.calls).toEqual([
      [{ behavior: change.before, block: "start" }],
      [{ behavior: change.after, block: "start" }]
    ]);
  });

  test("scrolls smoothly when the environment cannot report a motion preference", () => {
    vi.stubGlobal("matchMedia", undefined);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);

    scrollToSection(Section.PROJECTS);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ behavior: "smooth", block: "start" });
  });

  test.each<{ behavior: ScrollBehavior; reduced: boolean }>([
    { behavior: "smooth", reduced: true },
    { behavior: "auto", reduced: false },
    { behavior: "instant", reduced: false }
  ])("keeps an explicit $behavior behavior when reduced motion is $reduced", ({ behavior, reduced }) => {
    stubMotionPreference(reduced);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);

    scrollToSection(Section.PROJECTS, { behavior });

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ behavior, block: "start" });
  });

  test("runs onAfterScroll once after scrolling to a section on the page", () => {
    stubMotionPreference(false);
    stubPageWithSection(Section.PROJECTS);
    const onAfterScroll = vi.fn();

    scrollToSection(Section.PROJECTS, { onAfterScroll });

    expect(onAfterScroll).toHaveBeenCalledOnce();
  });

  test("does nothing when the target section is not on the page", () => {
    stubMotionPreference(false);
    const scrollIntoView = stubPageWithSection(Section.PROJECTS);
    const onAfterScroll = vi.fn();

    scrollToSection(Section.CONTACT, { onAfterScroll });

    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(onAfterScroll).not.toHaveBeenCalled();
  });
});
