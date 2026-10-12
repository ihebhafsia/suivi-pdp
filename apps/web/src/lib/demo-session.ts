export const DEMO_SESSION_COOKIE = 'pdp_demo_session';
export const DEMO_SESSION_VALUE = 'phase-1-active';

export function isDemoSession(value: string | undefined): boolean {
  return value === DEMO_SESSION_VALUE;
}
