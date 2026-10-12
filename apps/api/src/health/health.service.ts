import { Injectable, type OnModuleDestroy } from '@nestjs/common';
import { createPrismaClient } from '@pdp/database';
import type { ComponentHealth, HealthReport } from '@pdp/shared-types';
import { LocalStorageProvider } from '@pdp/storage';
import Redis from 'ioredis';

import { loadApiConfiguration } from '../configuration';

@Injectable()
export class HealthService implements OnModuleDestroy {
  private readonly configuration = loadApiConfiguration();
  private readonly database = createPrismaClient();
  private readonly storage = new LocalStorageProvider(this.configuration.STORAGE_ROOT);

  liveness(): HealthReport {
    return {
      service: 'api',
      status: 'ok',
      version: this.configuration.APP_VERSION,
      timestamp: new Date().toISOString(),
    };
  }

  async readiness(): Promise<HealthReport> {
    const [database, redis, storage] = await Promise.all([
      this.measure(async () => {
        await this.database.$queryRaw`SELECT 1`;
      }),
      this.measure(async () => {
        const client = new Redis(this.configuration.REDIS_URL, {
          lazyConnect: true,
          maxRetriesPerRequest: 1,
          connectTimeout: 1_500,
        });
        try {
          await client.connect();
          await client.ping();
        } finally {
          client.disconnect();
        }
      }),
      this.measure(() => this.storage.health()),
    ]);
    const checks = { database, redis, storage };

    return {
      service: 'api',
      status: Object.values(checks).every((check) => check.status === 'up') ? 'ok' : 'degraded',
      version: this.configuration.APP_VERSION,
      timestamp: new Date().toISOString(),
      checks,
    };
  }

  async onModuleDestroy(): Promise<void> {
    await this.database.$disconnect();
  }

  private async measure(check: () => Promise<void>): Promise<ComponentHealth> {
    const startedAt = performance.now();
    try {
      await check();
      return {
        status: 'up',
        durationMs: Math.round(performance.now() - startedAt),
      };
    } catch {
      return {
        status: 'down',
        durationMs: Math.round(performance.now() - startedAt),
        message: 'Dépendance indisponible',
      };
    }
  }
}
