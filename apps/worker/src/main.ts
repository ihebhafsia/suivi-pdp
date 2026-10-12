import { parseWorkerEnvironment } from '@pdp/validation';

import { WorkerRuntime } from './runtime';

const environment = parseWorkerEnvironment(process.env);
const runtime = new WorkerRuntime({
  appVersion: environment.APP_VERSION,
  healthPort: environment.WORKER_HEALTH_PORT,
  redisUrl: environment.REDIS_URL,
  storageRoot: environment.STORAGE_ROOT,
});

async function shutdown(): Promise<void> {
  await runtime.close();
  process.exit(0);
}

process.on('SIGINT', () => {
  void shutdown();
});
process.on('SIGTERM', () => {
  void shutdown();
});

void runtime.start();
