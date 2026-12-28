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
