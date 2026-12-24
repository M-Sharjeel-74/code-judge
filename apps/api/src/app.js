import path from 'node:path';
import express from 'express';
import { runChecks } from './health.js';

export function createApp({ checks, logger, webDir }) {
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    const start = performance.now();
    res.on('finish', () => {
      // Log the path without its query string, which could carry tokens later on.
      const url = req.originalUrl.split('?')[0];
      const ms = Math.round(performance.now() - start);
      logger.info({ method: req.method, url, status: res.statusCode, ms }, 'request');
    });
    next();
  });

  // Liveness: "is this process answering?" Used by Docker for this container.
  app.get('/health/live', (req, res) => res.json({ status: 'ok' }));

  // Readiness: also checks the services we depend on.
  app.get('/health', async (req, res) => {
    const health = await runChecks(checks, { logger });
    res.status(health.status === 'ok' ? 200 : 503).json(health);
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  if (webDir) {
    const root = path.resolve(webDir);
    app.use(express.static(root));
    // Page addresses such as /tests/5 are handled by React, so send index.html.
    // Missing files such as /assets/x.js must stay a real 404.
    app.get('/{*page}', (req, res, next) => {
      if (path.extname(req.path)) return next();
      res.sendFile('index.html', { root });
    });
  }

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  // Express recognises an error handler by its four parameters.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) logger.error({ err }, 'request failed');
    res.status(status).json({ error: status === 500 ? 'Something went wrong' : 'Bad request' });
  });

  return app;
}
