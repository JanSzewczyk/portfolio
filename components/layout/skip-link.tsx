"use client";

import { Button } from "@szum-tech/design-system/components/button";
import { MAIN_CONTENT_ID } from "~/constants/sections";

/** The `<a>` must be created in a Client Component, or `Button asChild` breaks hydration (see `IconLinkButton`). */
export function SkipLink() {
  return (
    <Button asChild className="fixed top-4 left-4 z-60 not-focus:sr-only">
      <a href={`#${MAIN_CONTENT_ID}`}>Skip to content</a>
    </Button>
  );
}
