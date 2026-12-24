// Run by Docker inside the worker container: exit code 0 = healthy, 1 = unhealthy.
import os from 'node:os';
import { Redis } from 'ioredis';
import { loadConfig } from './config.js';
import { isAlive } from './heartbeat.js';

const redis = new Redis(loadConfig().REDIS_URL, { maxRetriesPerRequest: 0, retryStrategy: null });
redis.on('error', () => {});
try {
  process.exitCode = (await isAlive(redis, os.hostname())) ? 0 : 1;
} catch {
  process.exitCode = 1;
} finally {
  redis.disconnect();
}
