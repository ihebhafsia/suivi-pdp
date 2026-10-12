import { createServer, type Server, type ServerResponse } from 'node:http';

import type { ComponentHealth, HealthReport } from '@pdp/shared-types';
import { LocalStorageProvider } from '@pdp/storage';
import { Worker } from 'bullmq';
import Redis from 'ioredis';
import pino, { type Logger } from 'pino';

export interface WorkerRuntimeConfiguration {
  appVersion: string;
  healthPort: number;
  redisUrl: string;
  storageRoot: string;
}

export class WorkerRuntime {
  private readonly logger: Logger;
  private readonly redis: Redis;
  private readonly queueWorker: Worker;
  private readonly storage: LocalStorageProvider;
  private readonly server: Server;

  constructor(private readonly configuration: WorkerRuntimeConfiguration) {
    this.logger = pino({
      base: { service: 'pdp-worker' },
      redact: {
        paths: ['*.password', '*.token', '*.secret'],
        censor: '[REDACTED]',
      },
    });
    this.redis = new Redis(configuration.redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: null,
    });
    this.storage = new LocalStorageProvider(configuration.storageRoot);
    this.queueWorker = new Worker(
      'pdp-document-jobs',
      async (job) => {
        this.logger.info({ jobId: job.id, jobName: job.name }, 'Job placeholder received');
      },
      {
        connection: this.redis,
        autorun: false,
      },
    );
    this.server = createServer((request, response) => {
      void this.handleHealthRequest(request.url ?? '/', response);
    });
  }

  async start(): Promise<void> {
    await this.storage.ensureReady();
    await this.redis.ping();
    this.queueWorker.run().catch((error: unknown) => {
      this.logger.error(
        { error: error instanceof Error ? error.message : 'unknown' },
        'Worker stopped',
      );
    });

    await new Promise<void>((resolve) => {
      this.server.listen(this.configuration.healthPort, '0.0.0.0', resolve);
    });
    this.logger.info({ port: this.configuration.healthPort }, 'Worker started');
  }

  async close(): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      this.server.close((error) => (error ? reject(error) : resolve()));
    });
    await this.queueWorker.close();
    this.redis.disconnect();
  }

  private async handleHealthRequest(url: string, response: ServerResponse): Promise<void> {
    if (url === '/health/live') {
      this.sendJson(response, 200, this.liveness());
      return;
    }

    if (url === '/health/ready') {
      const report = await this.readiness();
      this.sendJson(response, report.status === 'ok' ? 200 : 503, report);
      return;
    }

    this.sendJson(response, 404, { message: 'Not found' });
  }

  private liveness(): HealthReport {
    return {
      service: 'worker',
      status: 'ok',
      version: this.configuration.appVersion,
      timestamp: new Date().toISOString(),
    };
  }

  private async readiness(): Promise<HealthReport> {
    const redis = await this.measure(async () => {
      await this.redis.ping();
    });
    const storage = await this.measure(() => this.storage.health());
    const checks = { redis, storage };

    return {
      service: 'worker',
      status: Object.values(checks).every((check) => check.status === 'up') ? 'ok' : 'degraded',
      version: this.configuration.appVersion,
      timestamp: new Date().toISOString(),
      checks,
    };
  }

  private async measure(check: () => Promise<void>): Promise<ComponentHealth> {
    const startedAt = performance.now();
    try {
      await check();
      return { status: 'up', durationMs: Math.round(performance.now() - startedAt) };
    } catch {
      return {
        status: 'down',
        durationMs: Math.round(performance.now() - startedAt),
        message: 'Dépendance indisponible',
      };
    }
  }

  private sendJson(response: ServerResponse, statusCode: number, payload: unknown): void {
    response.writeHead(statusCode, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    });
    response.end(JSON.stringify(payload));
  }
}
