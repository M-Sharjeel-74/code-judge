import os from 'node:os';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { heartbeatKey } from '../src/heartbeat.js';

const fakes = vi.hoisted(() => ({ redis: null }));
vi.mock('pino', () => ({ default: () => ({ info: vi.fn(), warn: vi.fn() }) }));
vi.mock('ioredis', () => ({ Redis: class { constructor() { return fakes.redis; } } }));

let exitCode;
beforeEach(() => {
  exitCode = process.exitCode;
  vi.resetModules();
  vi.stubEnv('REDIS_URL', 'redis://localhost:1');
  fakes.redis = { on: vi.fn(), set: vi.fn().mockResolvedValue('OK'), exists: vi.fn(), disconnect: vi.fn() };
});
afterEach(() => {
  process.exitCode = exitCode;
  vi.unstubAllEnvs();
});

test('sends a heartbeat on start and disconnects on SIGTERM', async () => {
  const before = process.listeners('SIGTERM');
  await import('../src/index.js');
  expect(fakes.redis.set.mock.calls[0][0]).toBe(heartbeatKey(os.hostname()));
  const [stop] = process.listeners('SIGTERM').filter((l) => !before.includes(l));
  stop('SIGTERM');
  expect(fakes.redis.disconnect).toHaveBeenCalledOnce();
});

test.each([
  ['healthy with a fresh heartbeat', async () => 1, 0],
  ['unhealthy without a heartbeat', async () => 0, 1],
  ['unhealthy when Redis is unreachable', async () => { throw new Error('gone'); }, 1],
])('healthcheck is %s', async (_, exists, expected) => {
  fakes.redis.exists = exists;
  await import('../src/healthcheck.js');
  expect(process.exitCode).toBe(expected);
  expect(fakes.redis.disconnect).toHaveBeenCalledOnce();
});
