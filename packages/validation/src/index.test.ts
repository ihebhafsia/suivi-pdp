import { describe, expect, it } from 'vitest';

import { parseApiEnvironment, parseWorkerEnvironment } from './index';

describe('environment validation', () => {
  it('applies safe worker defaults', () => {
    const environment = parseWorkerEnvironment({ NODE_ENV: 'test' });

    expect(environment.WORKER_HEALTH_PORT).toBe(3002);
    expect(environment.REDIS_URL).toBe('redis://localhost:6379');
  });

  it('rejects an API configuration without a database URL', () => {
    expect(() => parseApiEnvironment({ NODE_ENV: 'test' })).toThrow();
  });
});
