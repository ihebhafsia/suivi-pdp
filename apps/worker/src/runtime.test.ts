import { describe, expect, it } from 'vitest';

import type { WorkerRuntimeConfiguration } from './runtime';

describe('worker configuration contract', () => {
  it('keeps health and queue configuration explicit', () => {
    const configuration: WorkerRuntimeConfiguration = {
      appVersion: 'test',
      healthPort: 3002,
      redisUrl: 'redis://localhost:6379',
      storageRoot: './storage/private',
    };

    expect(configuration.healthPort).toBe(3002);
    expect(configuration.redisUrl).toMatch(/^redis:\/\//);
  });
});
