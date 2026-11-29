import "server-only";

/**
 * Fixed-window in-memory rate limiter.
 * Suitable for a single server instance. For multi-instance / serverless
 * deployments, replace the store with Redis (e.g. Upstash) using the same interface.
 */
type Bucket = { count: number; resetAt: number };
const store = (globalThis as unknown as { scRate?: Map<string, Bucket> }).scRate ?? new Map<string, Bucket>();
(globalThis as unknown as { scRate?: Map<string, Bucket> }).scRate = store;

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const b = store.get(key);
  if (!b || b.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    if (store.size > 10_000) for (const [k, v] of store) if (v.resetAt <= now) store.delete(k);
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }
  b.count += 1;
  if (b.count > limit) return { ok: false, remaining: 0, retryAfter: Math.ceil((b.resetAt - now) / 1000) };
  return { ok: true, remaining: limit - b.count, retryAfter: 0 };
}

export function clientIp(headers: Headers) {
  // Only trust forwarding headers when deployed behind a proxy you control.
  const fwd = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || headers.get("x-real-ip") || "unknown";
}
