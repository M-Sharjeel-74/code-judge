import { expect, test, vi } from 'vitest';
import { createServer } from '../../runner/src/server.js';
import { createChecks, runChecks } from '../src/health.js';

const token = 't'.repeat(32);

test('a check that never answers is reported as down', async () => {
  const result = await runChecks({ database: () => new Promise(() => {}) }, { timeoutMs: 20 });
  expect(result).toEqual({ status: 'degraded', services: { database: 'down' } });
});

test('asks the database and redis', async () => {
  const db = { query: vi.fn() };
  const redis = { ping: vi.fn() };
  const checks = createChecks({ db, redis, runnerUrl: 'http://runner', runnerToken: token });
  await checks.database();
  await checks.queue();
  expect(db.query).toHaveBeenCalledOnce();
  expect(redis.ping).toHaveBeenCalledOnce();
});

test('talks to a real runner server, and fails with the wrong token', async () => {
  const server = createServer({ token });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const runnerUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    await createChecks({ runnerUrl, runnerToken: token }).runner();
    await expect(createChecks({ runnerUrl, runnerToken: 'wrong' }).runner()).rejects.toThrow('401');
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
