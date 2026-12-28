"use client";

import { Button } from "@szum-tech/design-system/components/button";
import * as React from "react";
import { MAIN_CONTENT_ID } from "~/constants/sections";

function getMainContent() {
  return document.getElementById(MAIN_CONTENT_ID);
}

function makeMainContentFocusable() {
  getMainContent()?.setAttribute("tabindex", "-1");
}

/** The `<a>` must be created in a Client Component, or `Button asChild` breaks hydration (see `IconLinkButton`). */
export function SkipLink() {
  /**
   * The server renders main focusable, so the link moves focus without script. A click inside would then focus main
   * too and send the next Tab back to its start: a mouse press drops `tabindex`, and the link restores it.
   */
  React.useEffect(() => {
    const main = getMainContent();

    function removeTabIndex() {
      main?.removeAttribute("tabindex");
    }

    main?.addEventListener("mousedown", removeTabIndex, { capture: true });
    return () => main?.removeEventListener("mousedown", removeTabIndex, { capture: true });
  }, []);

  return (
    /** `not-active`: WebKit takes focus off a pressed link. The DS hover fill is translucent and fails contrast. */
    <Button asChild className="hover:bg-primary fixed top-4 left-4 z-60 not-focus:not-active:sr-only">
      <a href={`#${MAIN_CONTENT_ID}`} onClick={makeMainContentFocusable}>
        Skip to content
      </a>
    </Button>
  );
}
