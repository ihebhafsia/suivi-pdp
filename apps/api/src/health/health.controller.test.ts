import { HttpException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from './health.controller';
import type { HealthService } from './health.service';

describe('HealthController', () => {
  it('returns the API liveness report', () => {
    const report = {
      service: 'api' as const,
      status: 'ok' as const,
      version: 'test',
      timestamp: new Date(0).toISOString(),
    };
    const service = {
      liveness: vi.fn(() => report),
    } as unknown as HealthService;

    expect(new HealthController(service).liveness()).toEqual(report);
  });

  it('returns 503 when a dependency is down', async () => {
    const service = {
      readiness: vi.fn(async () => ({
        service: 'api' as const,
        status: 'degraded' as const,
        version: 'test',
        timestamp: new Date(0).toISOString(),
      })),
    } as unknown as HealthService;

    await expect(new HealthController(service).readiness()).rejects.toBeInstanceOf(HttpException);
  });
});
