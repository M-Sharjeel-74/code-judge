import pino from 'pino';
import { loadConfig } from './config.js';
import { createServer } from './server.js';

const config = loadConfig();
const logger = pino({ level: config.LOG_LEVEL, base: { service: 'runner' } });
const server = createServer({ token: config.RUNNER_TOKEN });
server.listen(config.PORT, () =>
  logger.info({ port: server.address().port }, 'runner started'),
);

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => {
    logger.info({ signal }, 'runner stopping');
    server.close();
    server.closeIdleConnections();
  });
}
