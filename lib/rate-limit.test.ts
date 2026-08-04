import { describe, expect, it } from "vitest";
import { isRateLimited, RATE_LIMIT_MAX_REQUESTS, RATE_LIMIT_WINDOW_MS } from "./rate-limit";

describe("rate limiter", () => {
  it("allows up to the limit, then blocks within the window", () => {
    const now = Date.now();
    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      expect(isRateLimited("ip-limit", now + i)).toBe(false);
    }
    expect(isRateLimited("ip-limit", now + RATE_LIMIT_MAX_REQUESTS)).toBe(true);
  });

  it("frees the slot after the window slides past old requests", () => {
    const now = Date.now();
    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      isRateLimited("ip-window", now + i);
    }
    expect(isRateLimited("ip-window", now + RATE_LIMIT_WINDOW_MS + 1000)).toBe(false);
  });

  it("tracks keys independently", () => {
    const now = Date.now();
    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      isRateLimited("ip-a", now + i);
    }
    expect(isRateLimited("ip-a", now + 100)).toBe(true);
    expect(isRateLimited("ip-b", now + 100)).toBe(false);
  });
});
