import "server-only";

import { getLogger } from "@logtape/logtape";
import { client } from "~/lib/sanity/client";
import { sanityFetch } from "~/lib/sanity/live";
import { portfolioPageQuery } from "~/lib/sanity/queries";
import type { PortfolioPageQueryResult } from "~/lib/sanity/types";

const log = getLogger(["app", "portfolio-page", "sanity"]);

/**
 * Retrieves portfolio page data from Sanity CMS.
 *
 * @returns Tuple [error, data] - error is null on success, data is null on error
 */
export async function getPortfolioPageData(): Promise<[null, NonNullable<PortfolioPageQueryResult>] | [Error, null]> {
  const fnLog = log.with({ query: "portfolioPageQuery" });
  fnLog.debug("Fetching portfolio page data from Sanity");

  try {
    const { data } = await sanityFetch({ query: portfolioPageQuery });

    if (!data) {
      const error = new Error("No portfolio page data returned from Sanity");
      // Distinct name lets callers map "no data" → notFound() and real failures → throw
      error.name = "PortfolioPageNotFoundError";
      fnLog.warn("No portfolio page data returned from Sanity", { reason: "noData" });
      return [error, null];
    }

    fnLog.info("Successfully fetched portfolio page data from Sanity");

    return [null, data as NonNullable<PortfolioPageQueryResult>];
  } catch (error) {
    const apiError = error instanceof Error ? error : new Error("Unknown error fetching portfolio page data");
    fnLog.error("Failed to fetch portfolio page data from Sanity", { error: apiError });

    return [apiError, null];
  }
}

/**
 * Retrieves the last-modified timestamp of the portfolio page document.
 *
 * Used by the sitemap to emit an honest `<lastmod>` tied to actual content changes
 * instead of the build time, which gives search engines a trustworthy re-crawl signal.
 *
 * @returns The document's `_updatedAt` as a Date, or null on missing data / error.
 */
export async function getPortfolioPageLastModified(): Promise<Date | null> {
  const fnLog = log.with({ query: "portfolioPageLastModified" });

  try {
    const updatedAt = await client.fetch<string | null>(`*[_type == "portfolioPage"][0]._updatedAt`);

    if (!updatedAt) {
      fnLog.warn("No portfolio page _updatedAt returned from Sanity", { reason: "noData" });
      return null;
    }

    return new Date(updatedAt);
  } catch (error) {
    const apiError = error instanceof Error ? error : new Error("Unknown error fetching portfolio _updatedAt");
    fnLog.error("Failed to fetch portfolio page _updatedAt from Sanity", { error: apiError });
    return null;
  }
}
