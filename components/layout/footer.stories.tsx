import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Section } from "~/constants/sections";
import { portfolioPageFooterBuilder, portfolioPagePersonalInfoBuilder } from "~/tests/builders/portfolio-page.builder";
import { Footer } from "./footer";

/** Stands in for a page section above the footer; the caller removes it. */
function insertSectionAboveFooter(id: Section, height: string) {
  const section = document.createElement("section");
  section.id = id;
  section.style.height = height;
  document.body.prepend(section);
  return section;
}

/** The sRGB pixel the browser paints when the colours are stacked, bottom one first. */
function paint(colors: Array<string>) {
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("No 2D canvas context");
  }
  for (const color of ["white", ...colors]) {
    /** A canvas silently keeps the previous fill for a value it cannot parse. */
    if (!CSS.supports("color", color)) {
      throw new Error(`Not a colour: ${color}`);
    }
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
  }
  return Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3));
}

/** WCAG 2.x relative luminance. */
function getLuminance(rgb: Array<number>) {
  const [red = 0, green = 0, blue = 0] = rgb.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function getContrast(first: Array<number>, second: Array<number>) {
  const [darker = 0, lighter = 0] = [getLuminance(first), getLuminance(second)].sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Background colours behind the element, the page's first. */
function getBackdrop(element: Element) {
  const colors: Array<string> = [];
  for (let node = element.parentElement; node; node = node.parentElement) {
    colors.unshift(getComputedStyle(node).backgroundColor);
  }
  return colors;
}

/** A Tailwind ring is the box-shadow layer that has a spread and no offset or blur. */
function getRingColor(element: Element) {
  const color = getComputedStyle(element)
    .boxShadow.split(/,(?![^(]*\))/)
    .map((layer) => /^(.+\)) 0px 0px 0px [1-9][\d.]*px$/.exec(layer.trim())?.[1])
    .find((match) => match !== undefined);
  if (!color) {
    throw new Error("The focused element has no ring");
  }
  return color;
}

/**
 * WCAG 1.4.11 in the given theme: the focused element's border and ring against what surrounds it.
 * The preview forces the dark theme, so the light one is set on the root element directly.
 */
async function expectFocusIndicatorContrast(theme: "light" | "dark", focus: () => Promise<HTMLElement>) {
  const root = document.documentElement;
  const wasDark = root.classList.contains("dark");
  root.classList.toggle("dark", theme === "dark");

  try {
    const element = await focus();
    await expect(element).toHaveFocus();
    await expect(element.matches(":focus-visible")).toBe(true);
    /** The button transitions its colours, so they are read only once that has ended. */
    await Promise.all(element.getAnimations().map((animation) => animation.finished));

    const backdrop = getBackdrop(element);
    const surrounding = paint(backdrop);
    /** Guards against a theme switch that did not take effect. */
    await expect(getLuminance(surrounding) > 0.5).toBe(theme === "light");

    const border = paint([...backdrop, getComputedStyle(element).borderTopColor]);
    const ring = paint([...backdrop, getRingColor(element)]);
    await expect(getContrast(border, surrounding)).toBeGreaterThanOrEqual(3);
    await expect(getContrast(ring, surrounding)).toBeGreaterThanOrEqual(3);
  } finally {
    root.classList.toggle("dark", wasDark);
  }
}

const meta = preview.meta({
  args: {
    footer: portfolioPageFooterBuilder.one(),
    personalInfo: portfolioPagePersonalInfoBuilder.one()
  },
  component: Footer,
  parameters: {
    layout: "fullscreen"
  },
  title: "Components/Layout/Footer"
});

/**
 * Default story showing the Footer component with personal information,
 * social media links, and dynamic copyright year.
 */
export const Default = meta.story({ name: "Footer" });

Default.test("Shows a Back to top button with an up arrow", async ({ canvas }) => {
  const button = canvas.getByRole("button", { name: "Back to top" });

  await expect(button).toBeVisible();
  /** The icon is decorative, so only its lucide class tells an up arrow from any other icon. */
  await expect(button.querySelector("svg.lucide-arrow-up")).toBeVisible();
});

Default.test("Activating Back to top moves the page to the hero section", async ({ canvas, userEvent }) => {
  const hero = insertSectionAboveFooter(Section.HERO, "200vh");
  /** Sits above the hero, so neither the page top nor another section passes for the hero. */
  const otherSection = insertSectionAboveFooter(Section.CONTACT, "100vh");

  try {
    window.scrollTo({ behavior: "instant", top: document.documentElement.scrollHeight });
    await expect(hero.getBoundingClientRect().top).toBeLessThan(-100);

    await userEvent.click(canvas.getByRole("button", { name: "Back to top" }));

    await waitFor(() => expect(Math.abs(hero.getBoundingClientRect().top)).toBeLessThan(2), { timeout: 5000 });
  } finally {
    hero.remove();
    otherSection.remove();
    window.scrollTo({ behavior: "instant", top: 0 });
  }
});

Default.test("Activating Back to top without a hero section does nothing", async ({ canvas, userEvent }) => {
  await expect(document.getElementById(Section.HERO)).not.toBeInTheDocument();

  const original = { scrollIntoView: Element.prototype.scrollIntoView, scrollTo: window.scrollTo };
  const scrollIntoView = fn();
  const scrollTo = fn();
  const onError = fn();
  const hash = window.location.hash;
  Element.prototype.scrollIntoView = scrollIntoView;
  window.scrollTo = scrollTo;
  window.addEventListener("error", onError);

  try {
    await userEvent.click(canvas.getByRole("button", { name: "Back to top" }));

    await expect(onError).not.toHaveBeenCalled();
    await expect(scrollIntoView).not.toHaveBeenCalled();
    await expect(scrollTo).not.toHaveBeenCalled();
    await expect(window.location.hash).toBe(hash);
  } finally {
    window.removeEventListener("error", onError);
    Element.prototype.scrollIntoView = original.scrollIntoView;
    window.scrollTo = original.scrollTo;
  }
});

Default.test("Tab reaches Back to top after the last social link", async ({ canvas, userEvent, args }) => {
  const lastPlatform = args.personalInfo?.socialLinks?.at(-1)?.platform;
  if (!lastPlatform) {
    throw new Error("The story needs a social link to tab from");
  }
  const hero = insertSectionAboveFooter(Section.HERO, "1px");
  const scrollIntoView = fn();
  hero.scrollIntoView = scrollIntoView;

  try {
    canvas.getByLabelText(lastPlatform).focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Back to top" })).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(scrollIntoView).toHaveBeenCalledOnce();
  } finally {
    hero.remove();
  }
});

Default.test(
  "The focus indicator of Back to top has 3:1 contrast in the light theme",
  async ({ canvas, userEvent, args }) => {
    await expectFocusIndicatorContrast("light", async () => {
      canvas.getByLabelText(args.personalInfo?.socialLinks?.at(-1)?.platform ?? "").focus();
      await userEvent.tab();
      return canvas.getByRole("button", { name: "Back to top" });
    });
  }
);

Default.test(
  "The focus indicator of Back to top has 3:1 contrast in the dark theme",
  async ({ canvas, userEvent, args }) => {
    await expectFocusIndicatorContrast("dark", async () => {
      canvas.getByLabelText(args.personalInfo?.socialLinks?.at(-1)?.platform ?? "").focus();
      await userEvent.tab();
      return canvas.getByRole("button", { name: "Back to top" });
    });
  }
);

Default.test("Renders copyright text correctly", async ({ canvas, step, args }) => {
  await step("Verify footer has contentinfo role", async () => {
    const footer = canvas.getByRole("contentinfo");
    await expect(footer).toBeInTheDocument();
  });

  await step("Verify copyright text is displayed", async () => {
    if (args.footer?.copyrightText) {
      const copyrightText = canvas.getByText(new RegExp(args.footer.copyrightText, "i"));
      await expect(copyrightText).toBeVisible();
    }
  });

  await step("Verify current year is displayed", async () => {
    const currentYear = new Date().getFullYear();
    const yearText = canvas.getByText(new RegExp(`© ${currentYear}`));
    await expect(yearText).toBeVisible();
  });
});

Default.test("Renders social media links with correct attributes", async ({ canvas, step, args }) => {
  await step("Verify social links are present", async () => {
    if (args.personalInfo?.socialLinks && args.personalInfo.socialLinks.length > 0) {
      const firstLink = args.personalInfo.socialLinks[0];
      if (firstLink?.platform) {
        // Footer uses Button asChild with <a>, so links have role="button" with aria-label
        const linkButton = canvas.getByLabelText(firstLink.platform);
        await expect(linkButton).toBeInTheDocument();
        if (firstLink.url) {
          await expect(linkButton).toHaveAttribute("href", firstLink.url);
        }
        await expect(linkButton).toHaveAttribute("target", "_blank");
        await expect(linkButton).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });
});

Default.test("Accessibility features", async ({ canvas, step, args }) => {
  await step("Verify footer has contentinfo landmark role", async () => {
    const footer = canvas.getByRole("contentinfo");
    await expect(footer).toBeInTheDocument();
  });

  await step("Verify all social links are accessible via aria-label", async () => {
    if (args.personalInfo?.socialLinks) {
      for (const link of args.personalInfo.socialLinks) {
        if (link.platform) {
          const linkElement = canvas.getByLabelText(link.platform);
          await expect(linkElement).toHaveAccessibleName(link.platform);
        }
      }
    }
  });

  await step("Verify external link security attributes", async () => {
    if (args.personalInfo?.socialLinks) {
      for (const link of args.personalInfo.socialLinks) {
        if (link.platform) {
          const linkElement = canvas.getByLabelText(link.platform);
          const rel = linkElement.getAttribute("rel");
          if (rel) {
            await expect(rel).toContain("noopener");
            await expect(rel).toContain("noreferrer");
          }
        }
      }
    }
  });
});

Default.test("Keyboard navigation", async ({ canvas, step, userEvent, args }) => {
  if (!args.personalInfo?.socialLinks || args.personalInfo.socialLinks.length === 0) {
    return;
  }

  await step("Tab to first social link", async () => {
    await userEvent.tab();
    const firstLink = args.personalInfo?.socialLinks?.[0];
    if (firstLink?.platform) {
      const linkElement = canvas.getByLabelText(firstLink.platform);
      const isFocused = document.activeElement === linkElement || document.activeElement?.contains(linkElement);
      await expect(isFocused).toBeTruthy();
    }
  });

  if (args.personalInfo?.socialLinks && args.personalInfo.socialLinks.length > 1) {
    await step("Tab to next social link", async () => {
      await userEvent.tab();
      const secondLink = args.personalInfo?.socialLinks?.[1];
      if (secondLink?.platform) {
        const linkElement = canvas.getByLabelText(secondLink.platform);
        const isFocused = document.activeElement === linkElement || document.activeElement?.contains(linkElement);
        await expect(isFocused).toBeTruthy();
      }
    });
  }
});

export const WithoutContent = meta.story({
  args: {
    footer: null,
    personalInfo: null
  },
  name: "Footer Without Content"
});

WithoutContent.test("Keeps the Back to top button when the CMS returns nothing", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "Back to top" })).toBeVisible();
});
