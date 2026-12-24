import { Redis } from 'ioredis';
import pg from 'pg';
import pino from 'pino';
import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { createChecks } from './health.js';

const config = loadConfig();
const logger = pino({ level: config.LOG_LEVEL, base: { service: 'api' } });

// pg reads PGHOST, PGUSER, PGPASSWORD and PGDATABASE from the environment by itself.
const db = new pg.Pool({ connectionTimeoutMillis: 2000 });
db.on('error', (err) => logger.error({ reason: err.message }, 'database connection lost'));

const redis = new Redis(config.REDIS_URL, { maxRetriesPerRequest: 1 });
redis.on('error', (err) => logger.warn({ reason: err.message }, 'redis connection problem'));

const checks = createChecks({
  db,
  redis,
  runnerUrl: config.RUNNER_URL,
  runnerToken: config.RUNNER_TOKEN,
});
const app = createApp({ checks, logger, webDir: config.WEB_DIR });
const server = app.listen(config.PORT, (err) => {
  if (err) throw err;
  logger.info({ port: server.address().port }, 'api started');
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => {
    logger.info({ signal }, 'api stopping');
    server.close(async () => {
      redis.disconnect();
      await db.end();
    });
    server.closeIdleConnections();
  });
}
