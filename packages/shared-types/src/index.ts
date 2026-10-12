export type ComponentHealthStatus = 'up' | 'down';
export type ServiceHealthStatus = 'ok' | 'degraded';

export interface ComponentHealth {
  status: ComponentHealthStatus;
  durationMs: number;
  message?: string;
}

export interface HealthReport {
  service: 'api' | 'worker';
  status: ServiceHealthStatus;
  version: string;
  timestamp: string;
  checks?: Record<string, ComponentHealth>;
}
