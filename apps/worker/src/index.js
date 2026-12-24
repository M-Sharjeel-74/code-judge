// Placeholder worker: it only reports that it is alive. Judge jobs arrive in P05.
import os from 'node:os';
import { Redis } from 'ioredis';
import pino from 'pino';
import { loadConfig } from './config.js';
import { startHeartbeat } from './heartbeat.js';

const config = loadConfig();
const logger = pino({ level: config.LOG_LEVEL, base: { service: 'worker' } });
const redis = new Redis(config.REDIS_URL, { maxRetriesPerRequest: 1 });
redis.on('error', (err) => logger.warn({ reason: err.message }, 'redis connection problem'));

const stopHeartbeat = startHeartbeat(redis, os.hostname(), { logger });
logger.info('worker started');

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => {
    logger.info({ signal }, 'worker stopping');
    stopHeartbeat();
    redis.disconnect();
  });
}
