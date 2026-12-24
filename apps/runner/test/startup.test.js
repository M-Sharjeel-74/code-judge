import { afterEach, expect, test, vi } from 'vitest';

const log = vi.hoisted(() => ({ info: vi.fn() }));
vi.mock('pino', () => ({ default: () => log }));

afterEach(() => vi.unstubAllEnvs());

test('starts with its own token and stops on SIGTERM', async () => {
  const token = 't'.repeat(32);
  vi.stubEnv('PORT', '0');
  vi.stubEnv('RUNNER_TOKEN', token);

  const before = process.listeners('SIGTERM');
  await import('../src/index.js');
  await vi.waitFor(() => expect(log.info).toHaveBeenCalledWith(expect.anything(), 'runner started'));
  const url = `http://127.0.0.1:${log.info.mock.calls[0][0].port}/health`;

  expect((await fetch(url)).status).toBe(401);
  expect((await fetch(url, { headers: { authorization: `Bearer ${token}` } })).status).toBe(200);

  const [stop] = process.listeners('SIGTERM').filter((l) => !before.includes(l));
  stop('SIGTERM');
  await vi.waitFor(() => expect(fetch(url)).rejects.toThrow());
});
