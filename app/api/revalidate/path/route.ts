import { getLogger } from "@logtape/logtape";
import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { env } from "~/data/env/server";
import { withRequestContext } from "~/lib/request-context";

type WebhookPayload = { path?: string };

const log = getLogger(["app", "revalidate", "api"]);

export function POST(req: NextRequest) {
  return withRequestContext(async () => {
    log.info("Revalidate webhook received");

    try {
      const { isValidSignature, body } = await parseBody<WebhookPayload>(req, env.SANITY_REVALIDATE_SECRET);

      if (!isValidSignature) {
        const message = "Invalid signature";
        log.warn("Invalid webhook signature", { isValidSignature, path: body?.path });
        return new Response(JSON.stringify({ body, isValidSignature, message }), {
          status: 401
        });
      }

      if (!body?.path) {
        const message = "Bad Request";
        log.warn("Missing path in webhook payload");
        return new Response(JSON.stringify({ body, message }), { status: 400 });
      }

      revalidatePath(body.path);
      // Regenerate the statically-prerendered sitemap so its <lastmod> reflects this publish.
      revalidatePath("/sitemap.xml");

      const message = `Updated route: ${body.path}`;
      log.info("Route revalidated successfully", { path: body.path });
      return NextResponse.json({ body, message });
    } catch (err) {
      log.error("Error during revalidation", { error: err });
      return new Response((err as Error).message, { status: 500 });
    }
  });
}
