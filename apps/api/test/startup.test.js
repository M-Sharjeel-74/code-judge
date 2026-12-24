// Starts the real entry point with fake Redis and PostgreSQL clients.
import { afterEach, expect, test, vi } from 'vitest';

const fakes = vi.hoisted(() => ({ log: null, redis: null, db: null }));
vi.mock('pino', () => ({ default: () => fakes.log }));
vi.mock('ioredis', () => ({ Redis: class { constructor() { return fakes.redis; } } }));
vi.mock('pg', () => ({ default: { Pool: class { constructor() { return fakes.db; } } } }));

afterEach(() => vi.unstubAllEnvs());

test('starts, reports a missing runner, and shuts down cleanly on SIGTERM', async () => {
  fakes.log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  fakes.redis = { on: vi.fn(), ping: vi.fn().mockResolvedValue('PONG'), disconnect: vi.fn() };
  fakes.db = { on: vi.fn(), query: vi.fn().mockResolvedValue({}), end: vi.fn().mockResolvedValue() };
  const settings = {
    PORT: '0', PGHOST: 'h', PGUSER: 'u', PGPASSWORD: 'p', PGDATABASE: 'd',
    REDIS_URL: 'redis://localhost:1', RUNNER_URL: 'http://127.0.0.1:1', RUNNER_TOKEN: 't'.repeat(32),
  };
  for (const [name, value] of Object.entries(settings)) vi.stubEnv(name, value);

  const before = process.listeners('SIGTERM');
  await import('../src/index.js');
  await vi.waitFor(() => expect(fakes.log.info).toHaveBeenCalledWith(expect.anything(), 'api started'));
  const { port } = fakes.log.info.mock.calls.find((c) => c[1] === 'api started')[0];

  const res = await fetch(`http://127.0.0.1:${port}/health`);
  expect(res.status).toBe(503);
  expect((await res.json()).services).toEqual({ database: 'up', queue: 'up', runner: 'down' });

  const [stop] = process.listeners('SIGTERM').filter((l) => !before.includes(l));
  stop('SIGTERM');
  await vi.waitFor(() => expect(fakes.db.end).toHaveBeenCalledOnce());
  expect(fakes.redis.disconnect).toHaveBeenCalledOnce();
  await expect(fetch(`http://127.0.0.1:${port}/health`)).rejects.toThrow();
});
