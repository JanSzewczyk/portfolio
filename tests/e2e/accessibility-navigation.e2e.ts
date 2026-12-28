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

/** WCAG 1.4.3 for text below the large size. */
const MIN_TEXT_CONTRAST = 4.5;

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

async function tabToSkipLink(page: Page, browserName: string) {
  await page.keyboard.press(getTabKey(browserName));
  await expect(getSkipLink(page)).toBeFocused();
  await expect.poll(() => getLargerSide(getSkipLink(page))).toBeGreaterThan(50);
}

async function moveMouseToCenter(page: Page, locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error("The element to point at has no box");
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
}

/**
 * Puts every state change at its end at once: a press or a colour read cannot land mid-transition. A style element
 * added by evaluate, because `addStyleTag` hangs with JavaScript disabled.
 */
async function disableTransitions(page: Page) {
  await page.evaluate(() => {
    const style = document.createElement("style");
    style.textContent = "* { transition: none !important; }";
    document.head.append(style);
  });
}

/** Press and release are separate, so that a link that moves away under the pointer is caught in the act. */
async function clickFocusedSkipLink(page: Page) {
  await disableTransitions(page);
  const skipLink = getSkipLink(page);
  await moveMouseToCenter(page, skipLink);
  await page.mouse.down();
  expect(await getLargerSide(skipLink), "the link collapsed under the pointer").toBeGreaterThan(50);
  await page.mouse.up();
}

/**
 * WCAG contrast of the label, painted on a canvas so that any CSS colour syntax works. The fill goes over the page
 * background and over the page's text colour: a translucent fill also has to hold with header text showing through.
 */
async function getLabelContrast(locator: Locator) {
  return locator.evaluate((element) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      throw new Error("No 2d context");
    }

    function getLuminance(context: CanvasRenderingContext2D, layers: Array<string>) {
      for (const layer of layers) {
        context.fillStyle = layer;
        context.fillRect(0, 0, 1, 1);
      }
      const [red = 0, green = 0, blue = 0] = [...context.getImageData(0, 0, 1, 1).data].map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    }

    const { backgroundColor: fill, color: label } = getComputedStyle(element);
    const page = getComputedStyle(document.body);
    const [overPage = 0, overText = 0] = [page.backgroundColor, page.color].map((backdrop) => {
      const behind = getLuminance(context, [backdrop, fill]);
      const text = getLuminance(context, [backdrop, fill, label]);
      return (Math.max(behind, text) + 0.05) / (Math.min(behind, text) + 0.05);
    });

    return { overPage, overText };
  });
}

async function expectReadableLabel(locator: Locator, state: string) {
  const { overPage, overText } = await getLabelContrast(locator);
  expect.soft(overPage, `${state}, over the page background`).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
  expect.soft(overText, `${state}, over header text`).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
}

/** The rotating hero word is hidden from assistive technology, so it has no role or name to query it by. */
function getRotatingTitle(page: Page) {
  return page.locator("#hero [data-slot=word-rotate]");
}

async function readRotatingTitle(page: Page) {
  return getRotatingTitle(page).evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    text: element.textContent
  }));
}

/** How far one step moves the fake clock; a title change is seen at most this long after it happens. */
const CLOCK_STEP_MS = 100;

/** Moves the paused clock until the hero shows its next title; a title stays for 3.3s. */
async function advanceToNextTitle(page: Page) {
  const { text } = await readRotatingTitle(page);

  for (let elapsed = 0; elapsed < 10_000; elapsed += CLOCK_STEP_MS) {
    await page.clock.runFor(CLOCK_STEP_MS);
    const title = await readRotatingTitle(page);
    if (title.text !== text) {
      return title;
    }
  }
  throw new Error(`The hero title "${text}" did not change`);
}

/**
 * Leaves the paused clock at the start of a title that the next one is shorter than, as a jump then has the most to
 * lose. Titles come from the CMS: when none is taller than the one after it, any title will do.
 */
async function advanceToTitleBeforeAShorterOne(page: Page) {
  const seen = new Set<string | null>();
  let current = await advanceToNextTitle(page);
  let target = current.text;

  while (!seen.has(current.text)) {
    seen.add(current.text);
    const next = await advanceToNextTitle(page);
    if (next.height < current.height) {
      target = current.text;
      break;
    }
    current = next;
  }

  while ((await advanceToNextTitle(page)).text !== target) {
    /** Each call moves the rotation on by one title. */
  }
  return target ?? "";
}

/** A smooth scroll has no end event in every engine, so two equal positions in a row stand for one. */
async function waitForScrollToSettle(page: Page) {
  let previous = -1;
  await expect
    .poll(
      async () => {
        const current = await page.evaluate(() => window.scrollY);
        const isSettled = current > 0 && current === previous;
        previous = current;
        return isSettled;
      },
      { intervals: [250], timeout: 10_000 }
    )
    .toBe(true);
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

  test("a mouse click on the focused link moves focus to main and the next Tab stays inside it", async ({
    page,
    browserName
  }) => {
    await tabToSkipLink(page, browserName);

    await clickFocusedSkipLink(page);

    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.getByRole("main")).toBeFocused();
    await page.keyboard.press(getTabKey(browserName));
    await expect(page.getByRole("main").getByRole("button", { name: /get in touch/i })).toBeFocused();
  });

  test("a press released outside the link activates nothing and leaves no unfocused link on screen", async ({
    page,
    browserName
  }) => {
    const skipLink = getSkipLink(page);
    await tabToSkipLink(page, browserName);
    const viewport = page.viewportSize() ?? { height: 720, width: 1280 };

    await moveMouseToCenter(page, skipLink);
    await page.mouse.down();
    await page.mouse.move(viewport.width / 2, viewport.height / 2, { steps: 5 });
    await page.mouse.up();

    expect(new URL(page.url()).hash).toBe("");
    await expect(page.getByRole("main")).not.toBeFocused();
    /** Chromium and Firefox leave focus on the link, which then stays on screen; WebKit takes it away. */
    await expect
      .poll(async () => {
        const isFocused = await skipLink.evaluate((link) => link === document.activeElement);
        const side = await getLargerSide(skipLink);
        return isFocused ? side > 50 : side <= 1;
      })
      .toBe(true);
  });

  /** Strict reading of AC6: not even the header's border may lie over the target. */
  test("skipping from the page bottom leaves no pixel of main under the header (strict)", async ({ page }) => {
    await skipToContentFromPageBottom(page);

    const main = page.getByRole("main");
    await expect.poll(() => getGapBelowHeader(page, main)).toBeGreaterThanOrEqual(0);
    await expect.poll(() => getGapBelowHeader(page, main)).toBeLessThanOrEqual(MAX_GAP_AFTER_JUMP_PX);
  });
});

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`Skip to content label in the ${colorScheme} theme`, () => {
    test.use({ colorScheme });

    test("keeps 4.5:1 contrast while focused, hovered and pressed", async ({ page, browserName }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${colorScheme}\\b`));
      await disableTransitions(page);
      const skipLink = getSkipLink(page);

      await tabToSkipLink(page, browserName);
      await expectReadableLabel(skipLink, "focused");

      await moveMouseToCenter(page, skipLink);
      await expect.poll(() => skipLink.evaluate((link) => link.matches(":hover"))).toBe(true);
      await expectReadableLabel(skipLink, "focused and hovered");

      await page.mouse.down();
      await expect.poll(() => skipLink.evaluate((link) => link.matches(":active"))).toBe(true);
      await expectReadableLabel(skipLink, "pressed");
      await page.mouse.up();
    });
  });
}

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

  test("a mouse click on the focused link moves focus to main", async ({ page, browserName }) => {
    await page.goto("/");
    await tabToSkipLink(page, browserName);

    await clickFocusedSkipLink(page);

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

test.describe("A smooth jump from the hero on a phone", () => {
  test.use({ viewport: { height: 812, width: 375 } });

  test("a title change during the scroll does not leave contact under the header", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.clock.install();
    await page.goto("/");

    /** A changing title shows that the page has hydrated. */
    const initialTitle = (await readRotatingTitle(page)).text ?? "";
    await expect(getRotatingTitle(page)).not.toHaveText(initialTitle, { timeout: 10_000 });
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);

    const titleBeforeJump = await advanceToTitleBeforeAShorterOne(page);
    /** To just before the next change, so that it lands while the page is still scrolling. */
    await page.clock.runFor(3300 - CLOCK_STEP_MS * 2);
    await expect(getRotatingTitle(page)).toHaveText(titleBeforeJump);
    await page
      .getByRole("main")
      .getByRole("button", { name: /get in touch/i })
      .click();
    await page.clock.runFor(CLOCK_STEP_MS * 3);
    await expect(getRotatingTitle(page), "the title did not change during the jump").not.toHaveText(titleBeforeJump);
    await page.clock.resume();
    await waitForScrollToSettle(page);

    const gap = await getGapBelowHeader(page, page.locator("#contact"));
    expect(gap, "contact is covered by the header").toBeGreaterThanOrEqual(0);
    expect(gap, "the page did not jump to contact").toBeLessThanOrEqual(MAX_GAP_AFTER_JUMP_PX);
  });
});
