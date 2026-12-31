import "server-only";

import { getLogger } from "@logtape/logtape";
import * as React from "react";

import { sanityFetch } from "~/lib/sanity/live";
import { seoQuery } from "~/lib/sanity/queries";
import type { SeoQueryResult } from "~/lib/sanity/types";

const log = getLogger(["app", "seo", "sanity"]);

/**
 * Retrieves SEO data from Sanity CMS.
 *
 * @returns Tuple [error, data] - error is null on success, data is null on error
 */
async function getSeoData(): Promise<[null, NonNullable<SeoQueryResult>] | [Error, null]> {
  const fnLog = log.with({ query: "seoQuery" });
  fnLog.debug("Fetching SEO data from Sanity");

  try {
    const { data } = await sanityFetch({ query: seoQuery });

    if (!data) {
      const error = new Error("No SEO data returned from Sanity");
      fnLog.warn("No SEO data returned from Sanity", { reason: "noData" });
      return [error, null];
    }

    // Log summary of fetched data
    const summary = {
      hasMetaDescription: !!data.seo?.metaDescription,
      hasMetaTitle: !!data.seo?.metaTitle,
      hasOgImage: !!data.seo?.ogImage?.asset?.url,
      hasOrganization: !!data.seo?.organizationName,
      hasPersonalInfo: !!data.personalInfo?.name,
      hasTwitterImage: !!data.seo?.twitterImage?.asset?.url,
      keywordsCount: data.seo?.keywords?.length ?? 0
    };

    fnLog.info("Successfully fetched SEO data from Sanity", { summary });

    return [null, data as NonNullable<SeoQueryResult>];
  } catch (error) {
    const apiError = error instanceof Error ? error : new Error("Unknown error fetching SEO data");
    fnLog.error("Failed to fetch SEO data from Sanity", { error: apiError });

    return [apiError, null];
  }
}

/**
 * Cached version of getSeoData to prevent duplicate requests during the same render.
 * This wraps the SEO data fetching with React's cache() utility to ensure
 * that multiple calls within the same request cycle return the same result.
 */
export const getCachedSeoData = React.cache(getSeoData);
