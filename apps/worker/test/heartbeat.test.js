import { afterEach, expect, test, vi } from 'vitest';
import { loadConfig } from '../src/config.js';
import { heartbeatKey, isAlive, startHeartbeat, TTL_SECONDS } from '../src/heartbeat.js';

afterEach(() => vi.useRealTimers());

test('beats at once, repeats, and stops', async () => {
  vi.useFakeTimers();
  const redis = { set: vi.fn().mockResolvedValue('OK') };
  const stop = startHeartbeat(redis, 'w1', { intervalMs: 5000 });
  expect(redis.set).toHaveBeenCalledWith(heartbeatKey('w1'), expect.any(String), 'EX', TTL_SECONDS);
  await vi.advanceTimersByTimeAsync(10000);
  expect(redis.set).toHaveBeenCalledTimes(3);
  stop();
  await vi.advanceTimersByTimeAsync(10000);
  expect(redis.set).toHaveBeenCalledTimes(3);
});

test('a Redis failure is logged and does not crash the worker', async () => {
  const logger = { warn: vi.fn() };
  const stop = startHeartbeat({ set: () => Promise.reject(new Error('gone')) }, 'w1', { logger });
  await vi.waitFor(() => expect(logger.warn).toHaveBeenCalled());
  stop();
});

test('isAlive follows the key', async () => {
  expect(await isAlive({ exists: async () => 1 }, 'w1')).toBe(true);
  expect(await isAlive({ exists: async () => 0 }, 'w1')).toBe(false);
});

test('needs a Redis address', () => {
  expect(() => loadConfig({})).toThrow('REDIS_URL');
});
