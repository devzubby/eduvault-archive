const events = new Map();
const MAX_KEYS = 2000;

export function recordRateLimitEvent({ key, route, allowed, limit, remaining, retryAfter = 0, now = Date.now() }) {
  const bucket = String(key || "anonymous");
  if (!events.has(bucket) && events.size >= MAX_KEYS) events.delete(events.keys().next().value);
  const current = events.get(bucket) || { route, requests: 0, blocked: 0, lastBlockedAt: null };
  current.route = route;
  current.requests += 1;
  if (!allowed) { current.blocked += 1; current.lastBlockedAt = now; }
  current.limit = limit; current.remaining = remaining; current.retryAfter = retryAfter;
  events.set(bucket, current);
  return { ...current };
}

export function getRateLimitTelemetry() { return [...events.values()].map((event) => ({ ...event })); }
export function resetRateLimitTelemetry() { events.clear(); }
