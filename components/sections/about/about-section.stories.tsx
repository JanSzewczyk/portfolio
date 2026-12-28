import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Navigation } from "~/components/layout/navigation";
import { Section } from "~/constants/sections";
import { scrollToSection } from "~/lib/scroll-to-section";
import { portfolioPageAboutBuilder, portfolioPagePersonalInfoBuilder } from "~/tests/builders/portfolio-page.builder";
import { AboutSection as AboutSectionComponent } from "./about-section";

const meta = preview.meta({
  args: {
    about: portfolioPageAboutBuilder.one(),
    documentId: "test-portfolio-id",
    documentType: "portfolioPage"
  },
  component: AboutSectionComponent,
  parameters: {
    layout: "fullscreen"
  },
  title: "Components/Sections/About Section"
});

export const AboutSection = meta.story({});

AboutSection.test("Renders section heading with title and description", async ({ canvas, args }) => {
  if (args.about?.heading?.title) {
    const label = canvas.getByText(args.about.heading.title);
    await expect(label).toBeVisible();
  }

  if (args.about?.heading?.description) {
    const heading = canvas.getByRole("heading", {
      level: 2,
      name: args.about.heading.description
    });
    await expect(heading).toBeVisible();
  }
});

AboutSection.test("Renders bio tagline with terminal icon", async ({ canvas, args }) => {
  if (args.about?.bioTagline) {
    const tagline = canvas.getByText(args.about.bioTagline);
    await expect(tagline).toBeVisible();
  }
});

AboutSection.test("Renders bio as markdown", async ({ canvasElement }) => {
  // bold elements rendered from markdown strong syntax (**text**)
  const boldElements = canvasElement.querySelectorAll("strong");
  await expect(boldElements.length).toBeGreaterThan(0);
});

AboutSection.test("Renders all stats labels", async ({ canvas, args }) => {
  const stats = args.about?.stats ?? [];

  for (const stat of stats) {
    if (stat.label) {
      const label = canvas.getByText(stat.label);
      await expect(label).toBeVisible();
    }
  }

  await expect(stats.length).toBe(4);
});

AboutSection.test("Renders location city", async ({ canvas, args }) => {
  const city = args.about?.location?.city;
  if (city) {
    const cityEl = canvas.getByText(city);
    await expect(cityEl).toBeVisible();
  }
});

AboutSection.test("Renders hobbies section label and items", async ({ canvas, args }) => {
  const sectionLabel = args.about?.hobbies?.sectionLabel;
  if (sectionLabel) {
    const label = canvas.getByText(sectionLabel);
    await expect(label).toBeVisible();
  }

  const items = args.about?.hobbies?.items ?? [];
  for (const item of items) {
    if (item.label) {
      const hobbyLabel = canvas.getByText(item.label);
      await expect(hobbyLabel).toBeVisible();
    }
  }
});

AboutSection.test("CV dropdown opens and shows download options", async ({ canvas, userEvent, args }) => {
  const downloads = args.about?.cvDownloads ?? [];
  if (!downloads.length) return;

  const trigger = canvas.getByRole("button", { name: /Download CV/i });
  await expect(trigger).toBeVisible();

  await userEvent.click(trigger);

  for (const item of downloads) {
    if (item.label) {
      // Dropdown renders in a Radix portal outside the canvas; use screen with role=menuitem.
      // waitFor retries until the menu finishes its fade-in animation (opacity 0 → 1).
      const name = new RegExp(item.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      await waitFor(async () => {
        const option = await screen.findByRole("menuitem", { name });
        await expect(option).toBeVisible();
      });
    }
  }
});

export const EmptyBio = meta.story({
  args: {
    about: portfolioPageAboutBuilder.one({
      overrides: {
        bio: ""
      }
    })
  }
});

EmptyBio.test("Handles empty bio gracefully", async ({ canvas }) => {
  const section = canvas.getByRole("region");
  await expect(section).toBeVisible();
});

export const NoStats = meta.story({
  args: {
    about: portfolioPageAboutBuilder.one({
      overrides: {
        stats: []
      }
    })
  }
});

NoStats.test("Handles empty stats array", async ({ canvas }) => {
  const section = canvas.getByRole("region");
  await expect(section).toBeVisible();
});

export const NoCvDownloads = meta.story({
  args: {
    about: portfolioPageAboutBuilder.one({
      overrides: {
        cvDownloads: []
      }
    })
  }
});

NoCvDownloads.test("Hides CV dropdown when no downloads configured", async ({ canvas }) => {
  const trigger = canvas.queryByRole("button", { name: /Download CV/i });
  await expect(trigger).toBeNull();
});

export const NoHobbies = meta.story({
  args: {
    about: portfolioPageAboutBuilder.one({
      overrides: {
        hobbies: null
      }
    })
  }
});

NoHobbies.test("Renders gracefully without hobbies", async ({ canvas }) => {
  const section = canvas.getByRole("region");
  await expect(section).toBeVisible();
});

AboutSection.test("Offsets its jump target by at least the sticky header's 65px", async ({ canvasElement }) => {
  const section = canvasElement.querySelector(`#${Section.ABOUT}`);
  if (!section) throw new Error("Section not found");
  await expect(Number.parseFloat(getComputedStyle(section).scrollMarginTop)).toBeGreaterThanOrEqual(65);
});

/** The section below the real sticky header, with room above and below so the jump is not clamped. */
export const BelowStickyHeader = meta.story({
  decorators: [
    (Story) => (
      <>
        <Navigation personalInfo={portfolioPagePersonalInfoBuilder.one()} />
        <div className="h-screen" />
        <Story />
        <div className="h-screen" />
      </>
    )
  ],
  tags: ["test-only"]
});

BelowStickyHeader.test(
  "A jump leaves the section top below the whole sticky header",
  async ({ canvas, canvasElement }) => {
    const header = canvas.getByRole("banner");
    const section = canvasElement.querySelector(`#${Section.ABOUT}`);
    await expect(section).toBeInTheDocument();

    scrollToSection(Section.ABOUT, { behavior: "instant" });

    await expect(header.getBoundingClientRect().top).toBe(0);
    await expect(section?.getBoundingClientRect().top).toBeGreaterThanOrEqual(header.getBoundingClientRect().bottom);
  }
);
