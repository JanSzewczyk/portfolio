import { getLogger } from "@logtape/logtape";
import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { withRequestContext } from "~/lib/request-context";

const log = getLogger(["app", "draft-mode", "api"]);

export function GET(request: NextRequest) {
  return withRequestContext(async () => {
    log.info("Draft mode disable requested");

    (await draftMode()).disable();

    log.info("Draft mode disabled, redirecting to home");
    return NextResponse.redirect(new URL("/", request.url));
  });
}
