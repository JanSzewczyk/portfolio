"use client";

import { Button } from "@szum-tech/design-system/components/button";
import { type IconName, ReactIcon } from "~/components/ui/react-icon";

type IconLinkButtonProps = {
  href: string;
  icon: IconName;
  iconClassName?: string;
  label: string;
  variant: "ghost" | "outline";
};

/**
 * In `next dev`, an `<a>` created by a Server Component reaches `Button asChild` as a lazy reference during
 * server rendering, so the button attributes are dropped and hydration fails. Creating it here avoids that.
 */
export function IconLinkButton({ href, icon, iconClassName, label, variant }: IconLinkButtonProps) {
  return (
    <Button asChild size="icon" variant={variant}>
      <a aria-label={label} href={href} rel="noopener noreferrer" target="_blank">
        <ReactIcon className={iconClassName} name={icon} />
      </a>
    </Button>
  );
}
