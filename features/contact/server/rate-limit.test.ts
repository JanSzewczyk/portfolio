import { CONTACT_RATE_LIMIT, CONTACT_RATE_LIMIT_WINDOW_MS, checkContactRateLimit, getClientKey } from "./rate-limit";

describe("checkContactRateLimit", () => {
  test("allows submissions up to the limit and rejects the next one", () => {
    const key = "203.0.113.1";
    const now = 1_000_000;

    for (let attempt = 0; attempt < CONTACT_RATE_LIMIT; attempt++) {
      expect(checkContactRateLimit(key, now + attempt).allowed).toBe(true);
    }

    const rejected = checkContactRateLimit(key, now + CONTACT_RATE_LIMIT);

    expect(rejected.allowed).toBe(false);
    expect(rejected.retryAfterMs).toBe(CONTACT_RATE_LIMIT_WINDOW_MS - CONTACT_RATE_LIMIT);
  });

  test("allows submissions again once the oldest one leaves the window", () => {
    const key = "203.0.113.2";
    const now = 2_000_000;

    for (let attempt = 0; attempt < CONTACT_RATE_LIMIT; attempt++) {
      checkContactRateLimit(key, now);
    }

    expect(checkContactRateLimit(key, now + CONTACT_RATE_LIMIT_WINDOW_MS - 1).allowed).toBe(false);
    expect(checkContactRateLimit(key, now + CONTACT_RATE_LIMIT_WINDOW_MS).allowed).toBe(true);
  });

  test("counts each key separately", () => {
    const now = 3_000_000;

    for (let attempt = 0; attempt < CONTACT_RATE_LIMIT; attempt++) {
      checkContactRateLimit("203.0.113.3", now);
    }

    expect(checkContactRateLimit("203.0.113.3", now).allowed).toBe(false);
    expect(checkContactRateLimit("203.0.113.4", now).allowed).toBe(true);
  });
});

describe("getClientKey", () => {
  test("uses the first address from x-forwarded-for", () => {
    const headerList = new Headers({ "x-forwarded-for": "198.51.100.7, 10.0.0.1", "x-real-ip": "10.0.0.2" });

    expect(getClientKey(headerList)).toBe("198.51.100.7");
  });

  test("falls back to x-real-ip", () => {
    expect(getClientKey(new Headers({ "x-real-ip": "198.51.100.8" }))).toBe("198.51.100.8");
  });

  test("falls back to a shared key when no address header is present", () => {
    expect(getClientKey(new Headers())).toBe("unknown");
  });
});
