import { describe, expect, it } from 'vitest';

import { DEMO_SESSION_VALUE, isDemoSession } from './demo-session';

describe('demo session', () => {
  it('accepts only the expected opaque demonstration value', () => {
    expect(isDemoSession(DEMO_SESSION_VALUE)).toBe(true);
    expect(isDemoSession('invalid')).toBe(false);
    expect(isDemoSession(undefined)).toBe(false);
  });
});
