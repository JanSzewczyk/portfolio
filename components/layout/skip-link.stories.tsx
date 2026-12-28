import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { MAIN_CONTENT_ID } from "~/constants/sections";
import { portfolioPagePersonalInfoBuilder } from "~/tests/builders/portfolio-page.builder";
import { Navigation } from "./navigation";
import { SkipLink } from "./skip-link";

function isCollapsed(element: Element) {
  const { width, height } = element.getBoundingClientRect();
  return width <= 1 && height <= 1;
}

/**
 * The test and Storybook frames carry `<base target="_parent">`, which the app does not: left in place, activating
 * the link navigates the parent frame and closes the test browser. The returned function restores the frame and puts
 * back the hash, focus and scroll position, which outlive a story.
 */
function followLinksInThisFrame() {
  const base = document.querySelector("base");
  const target = base?.getAttribute("target") ?? null;
  const url = window.location.href;
  base?.setAttribute("target", "_self");

  return function restore() {
    if (target !== null) {
      base?.setAttribute("target", target);
    }
    window.history.replaceState(window.history.state, "", url);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.scrollTo({ behavior: "instant", top: 0 });
  };
}

const meta = preview.meta({
  component: SkipLink,
  /** The link needs a header to skip and a focus target; both follow it in the order the page renders them. */
  decorators: [
    (Story) => (
      <>
        <Story />
        <Navigation personalInfo={portfolioPagePersonalInfoBuilder.one()} />
        <main id={MAIN_CONTENT_ID} tabIndex={-1}>
          <button type="button">First control in main</button>
        </main>
      </>
    )
  ],
  parameters: {
    layout: "fullscreen"
  },
  title: "Components/Layout/Skip Link"
});

export const HiddenSkipLink = meta.story({});

HiddenSkipLink.test("Is a link to the main content that takes no visible space", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "Skip to content" });

  await expect(link).toHaveAttribute("href", `#${MAIN_CONTENT_ID}`);
  await expect(isCollapsed(link)).toBe(true);
});

HiddenSkipLink.test(
  "First Tab focuses the link and shows it above the sticky header",
  async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Skip to content" });

    await userEvent.tab();

    await expect(link).toHaveFocus();
    await waitFor(() => expect(link.getBoundingClientRect().width).toBeGreaterThan(50));
    await waitFor(() => expect(link.getBoundingClientRect().height).toBeGreaterThan(20));

    const { left, top, width, height } = link.getBoundingClientRect();
    const center = { x: left + width / 2, y: top + height / 2 };
    /** Without an overlap with the header, the topmost-element check below would prove nothing. */
    await expect(center.y).toBeLessThan(canvas.getByRole("banner").getBoundingClientRect().bottom);
    await expect(link.contains(document.elementFromPoint(center.x, center.y))).toBe(true);
  }
);

HiddenSkipLink.test("Hides the link again once focus moves on", async ({ canvas, userEvent }) => {
  const link = canvas.getByRole("link", { name: "Skip to content" });

  await userEvent.tab();
  await waitFor(() => expect(isCollapsed(link)).toBe(false));
  await userEvent.tab();

  await expect(link).not.toHaveFocus();
  await waitFor(() => expect(isCollapsed(link)).toBe(true));
});

HiddenSkipLink.test(
  "Enter moves focus to the main content and the next Tab stays inside it",
  async ({ canvas, userEvent }) => {
    const restore = followLinksInThisFrame();

    try {
      await userEvent.tab();
      await userEvent.keyboard("{Enter}");

      await waitFor(() => expect(canvas.getByRole("main")).toHaveFocus());
      await expect(window.location.hash).toBe(`#${MAIN_CONTENT_ID}`);

      await userEvent.tab();
      await expect(canvas.getByRole("button", { name: "First control in main" })).toHaveFocus();
    } finally {
      restore();
    }
  }
);

HiddenSkipLink.test("A second activation moves focus to the main content again", async ({ canvas, userEvent }) => {
  const link = canvas.getByRole("link", { name: "Skip to content" });
  const main = canvas.getByRole("main");
  const restore = followLinksInThisFrame();

  try {
    link.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(main).toHaveFocus());

    /** The URL already ends in the target hash from here on. */
    link.focus();
    await expect(link).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(main).toHaveFocus());
  } finally {
    restore();
  }
});

export const FocusedSkipLink = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();

    const link = canvas.getByRole("link", { name: "Skip to content" });
    await expect(link).toHaveFocus();
    await waitFor(() => expect(isCollapsed(link)).toBe(false));
  }
});
