import { describe, expect, it, beforeEach } from 'vitest';
import { getRateLimitTelemetry, recordRateLimitEvent, resetRateLimitTelemetry } from '../rateLimitTelemetry';

describe('rate-limit telemetry', () => {
  beforeEach(() => resetRateLimitTelemetry());

  it('counts accepted and blocked requests per client bucket', () => {
    recordRateLimitEvent({ key: 'upload:ip', route: '/api/upload', allowed: true, limit: 2, remaining: 1 });
    const blocked = recordRateLimitEvent({ key: 'upload:ip', route: '/api/upload', allowed: false, limit: 2, remaining: 0, retryAfter: 4 });
    expect(blocked).toMatchObject({ requests: 2, blocked: 1, retryAfter: 4 });
    expect(getRateLimitTelemetry()).toHaveLength(1);
  });
});
