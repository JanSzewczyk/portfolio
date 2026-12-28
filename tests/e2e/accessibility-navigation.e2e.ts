import { expect, type Locator, type Page, test } from "@playwright/test";

const NAV_TARGETS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
] as const;

/**
 * A jump leaves 3px between the 65px header (64px of content, 1px border) and a target with `scroll-mt-17` (68px), or
 * 0px where the page top stops the scroll first, as for main and the hero. The fourth pixel absorbs rounding.
 */
const MAX_GAP_AFTER_JUMP_PX = 4;

/** Safari on macOS leaves links and buttons out of the plain Tab order; Option+Tab visits them. */
function getTabKey(browserName: string) {
  return browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
}

function getSkipLink(page: Page) {
  return page.getByRole("link", { name: "Skip to content" });
}

/** An `sr-only` element is "visible" to Playwright, so its size is what tells whether it is on screen. */
async function getLargerSide(locator: Locator) {
  const box = await locator.boundingBox();
  return box ? Math.max(box.width, box.height) : 0;
}

/** Distance from the bottom of the sticky header to the top of the target; negative means covered. */
async function getGapBelowHeader(page: Page, target: Locator) {
  const headerBottom = await page.getByRole("banner").evaluate((header) => header.getBoundingClientRect().bottom);
  const targetTop = await target.evaluate((element) => element.getBoundingClientRect().top);
  return targetTop - headerBottom;
}

async function skipToContentFromPageBottom(page: Page) {
  await page.evaluate(() => window.scrollTo({ behavior: "instant", top: document.documentElement.scrollHeight }));
  await expect.poll(() => getGapBelowHeader(page, page.getByRole("main"))).toBeLessThan(-100);

  await activateSkipLink(page);
}

async function activateSkipLink(page: Page) {
  await getSkipLink(page).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
}

/** A text that takes no focus, near the bottom of the page. The click is retried: before hydration it focuses main. */
async function clickContactHeading(page: Page) {
  await expect(async () => {
    await page.locator("#contact").getByRole("heading", { level: 2 }).click();
    await expect(page.getByRole("main")).not.toBeFocused({ timeout: 1000 });
  }).toPass({ timeout: 10_000 });
}

/** The first control after the contact heading. */
function getNameField(page: Page) {
  return page.locator("#contact").getByRole("textbox", { exact: true, name: "Name" });
}

/** Presses Tab after a click low on the page and returns how far that scrolled it; negative means upwards. */
async function tabFromClickedContent(page: Page, browserName: string) {
  const scrollBefore = await page.evaluate(() => window.scrollY);
  expect(scrollBefore, "the click was not low on the page").toBeGreaterThan(page.viewportSize()?.height ?? 0);

  await page.keyboard.press(getTabKey(browserName));

  return (await page.evaluate(() => window.scrollY)) - scrollBefore;
}

test.describe("Skip to content", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("the first Tab focuses the link, which is not visible until then", async ({ page, browserName }) => {
    const skipLink = getSkipLink(page);
    await expect.poll(() => getLargerSide(skipLink)).toBeLessThanOrEqual(1);

    await page.keyboard.press(getTabKey(browserName));

    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport({ ratio: 1 });
    await expect.poll(async () => (await skipLink.boundingBox())?.width).toBeGreaterThan(50);
    await expect.poll(async () => (await skipLink.boundingBox())?.height).toBeGreaterThan(20);
    /** A trial click fails when another element, such as the sticky header, is on top of the link. */
    await skipLink.click({ trial: true });
  });

  test("Enter moves focus to main and the next Tab reaches its first control", async ({ page, browserName }) => {
    const tabKey = getTabKey(browserName);

    await page.keyboard.press(tabKey);
    await expect(getSkipLink(page)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    await page.keyboard.press(tabKey);
    await expect(page.getByRole("main").getByRole("button", { name: /get in touch/i })).toBeFocused();
  });

  test("a second activation moves focus to main again", async ({ page }) => {
    const skipLink = getSkipLink(page);

    await skipLink.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    await skipLink.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });

  /** Strict reading of AC6: not even the header's border may lie over the target. */
  test("skipping from the page bottom leaves no pixel of main under the header (strict)", async ({ page }) => {
    await skipToContentFromPageBottom(page);

    const main = page.getByRole("main");
    await expect.poll(() => getGapBelowHeader(page, main)).toBeGreaterThanOrEqual(0);
    await expect.poll(() => getGapBelowHeader(page, main)).toBeLessThanOrEqual(MAX_GAP_AFTER_JUMP_PX);
  });
});

test.describe("Keyboard use after a mouse click on content", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("click content, then Tab: focus goes to the next control and the page does not jump", async ({
    page,
    browserName
  }) => {
    await clickContactHeading(page);

    const scrolledBy = await tabFromClickedContent(page, browserName);

    await expect(getNameField(page)).toBeFocused();
    await expect(getNameField(page)).toBeInViewport();
    expect(scrolledBy, "Tab scrolled the page up").toBeGreaterThanOrEqual(-1);
  });

  test("click content, then an arrow key: main is neither focused nor outlined", async ({ page }) => {
    await clickContactHeading(page);

    await page.keyboard.press("ArrowDown");

    const main = page.getByRole("main");
    await expect(main).not.toBeFocused();
    await expect(main).toHaveCSS("outline-style", "none");
  });

  test("skip to content, click content, then Tab: focus continues from the click", async ({ page, browserName }) => {
    await activateSkipLink(page);
    await clickContactHeading(page);

    const scrolledBy = await tabFromClickedContent(page, browserName);

    await expect(getNameField(page)).toBeFocused();
    await expect(getNameField(page)).toBeInViewport();
    expect(scrolledBy, "Tab scrolled the page up").toBeGreaterThanOrEqual(-1);
  });

  test("click content, then skip to content twice: main takes focus both times", async ({ page, browserName }) => {
    await clickContactHeading(page);

    await activateSkipLink(page);
    await activateSkipLink(page);

    await page.keyboard.press(getTabKey(browserName));
    await expect(page.getByRole("main").getByRole("button", { name: /get in touch/i })).toBeFocused();
  });
});

test.describe("Skip to content without client-side scripting", () => {
  test.use({ javaScriptEnabled: false });

  test("the first Tab and Enter still move focus to main", async ({ page, browserName }) => {
    await page.goto("/");

    await page.keyboard.press(getTabKey(browserName));
    await expect(getSkipLink(page)).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.getByRole("main")).toBeFocused();
  });

  test("a second activation moves focus to main again", async ({ page }) => {
    await page.goto("/");

    await activateSkipLink(page);
    await activateSkipLink(page);

    await expect(page).toHaveURL(/#main-content$/);
  });
});

test.describe("Section jumps under the sticky header", () => {
  test("a jump from the header navigation leaves the top of each section uncovered", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const header = page.getByRole("banner");

    for (const { id, label } of NAV_TARGETS) {
      const section = page.locator(`#${id}`);

      /** Retried as a whole: a click before hydration does nothing. */
      await expect(async () => {
        /** The hero sits under the header at the page top already, so its jump starts from the bottom. */
        await page.evaluate(
          (isHero) => window.scrollTo({ behavior: "instant", top: isHero ? document.documentElement.scrollHeight : 0 }),
          id === "hero"
        );
        await header.getByRole("button", { exact: true, name: label }).click();

        await expect(section).toBeInViewport({ timeout: 1000 });
        const gap = await getGapBelowHeader(page, section);
        const isAtPageBottom = await page.evaluate(
          () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
        );
        expect(gap, `${id} is covered by the header`).toBeGreaterThanOrEqual(0);
        /** The last section may be too short to be scrolled all the way up. */
        expect(gap <= MAX_GAP_AFTER_JUMP_PX || isAtPageBottom, `the page did not jump to ${id}`).toBe(true);
      }).toPass({ timeout: 10_000 });
    }
  });
});
