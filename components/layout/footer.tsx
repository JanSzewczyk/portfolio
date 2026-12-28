import { ArrowUpIcon } from "lucide-react";
import { ScrollButton } from "~/components/sections/scroll-button";
import { IconLinkButton } from "~/components/ui/icon-link-button";
import type { IconName } from "~/components/ui/react-icon";
import { Section } from "~/constants/sections";
import { env } from "~/data/env/client";
import type { PortfolioPageQueryResult } from "~/lib/sanity/types";

type FooterProps = {
  footer: NonNullable<PortfolioPageQueryResult>["footer"];
  personalInfo: NonNullable<PortfolioPageQueryResult>["personalInfo"];
};

export function Footer({ footer, personalInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-semibold">{personalInfo?.name}</p>
            <p className="text-muted-foreground text-sm">{personalInfo?.title}</p>
          </div>

          <div className="flex items-center gap-2">
            {personalInfo?.socialLinks && personalInfo.socialLinks.length > 0
              ? personalInfo.socialLinks.map((link) => (
                  <IconLinkButton
                    href={link.url ?? "#"}
                    icon={link.icon as IconName}
                    iconClassName="size-5"
                    key={link._key}
                    label={link.platform ?? ""}
                    variant="ghost"
                  />
                ))
              : null}
          </div>
        </div>

        <div className="text-muted-foreground mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm md:flex-row">
          <p>{footer?.copyrightText ? `© ${currentYear} ${footer.copyrightText}` : null}</p>
          <ScrollButton
            /** The design system `ring` token is under 3:1 against the light page (WCAG 1.4.11). */
            className="focus-visible:border-primary-text focus-visible:ring-primary-text"
            size="sm"
            startIcon={<ArrowUpIcon data-icon="inline-start" />}
            targetSection={Section.HERO}
            variant="ghost"
          >
            Back to top
          </ScrollButton>
          <p className="text-muted-foreground">v{env.NEXT_PUBLIC_APP_VERSION}</p>
        </div>
      </div>
    </footer>
  );
}
