/**
 * In-memory sliding-window limit for contact form submissions.
 * State lives in the server instance's memory, so on serverless hosting each instance keeps its own
 * counters: this caps bursts from one client, it is not a global guarantee.
 */
export const CONTACT_RATE_LIMIT = 3;
export const CONTACT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

type RateLimitResult = {
  allowed: boolean;
  retryAfterMs: number;
};

const submissionsByKey = new Map<string, Array<number>>();

function pruneExpired(now: number) {
  for (const [key, timestamps] of submissionsByKey) {
    const recent = timestamps.filter((timestamp) => now - timestamp < CONTACT_RATE_LIMIT_WINDOW_MS);

    if (recent.length === 0) {
      submissionsByKey.delete(key);
    } else {
      submissionsByKey.set(key, recent);
    }
  }
}

/**
 * Records a submission attempt for `key` and reports whether it is within the limit.
 * Rejected attempts are not recorded, so a blocked client regains access once its oldest accepted
 * submission leaves the window.
 */
export function checkContactRateLimit(key: string, now: number = Date.now()): RateLimitResult {
  pruneExpired(now);

  const timestamps = submissionsByKey.get(key) ?? [];

  if (timestamps.length >= CONTACT_RATE_LIMIT) {
    const oldest = timestamps[0] ?? now;

    return { allowed: false, retryAfterMs: CONTACT_RATE_LIMIT_WINDOW_MS - (now - oldest) };
  }

  submissionsByKey.set(key, [...timestamps, now]);

  return { allowed: true, retryAfterMs: 0 };
}

export function getClientKey(headerList: Headers): string {
  const forwardedFor = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();

  return forwardedFor || headerList.get("x-real-ip")?.trim() || "unknown";
}
