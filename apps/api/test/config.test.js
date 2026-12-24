import { expect, test } from 'vitest';
import { loadConfig } from '../src/config.js';

const valid = {
  PGHOST: 'postgres',
  PGUSER: 'u',
  PGPASSWORD: 'p',
  PGDATABASE: 'd',
  REDIS_URL: 'redis://redis:6379',
  RUNNER_URL: 'http://runner:4000',
  RUNNER_TOKEN: 't'.repeat(32),
};

test('accepts valid settings and applies defaults', () => {
  expect(loadConfig(valid)).toMatchObject({ PORT: 3000, LOG_LEVEL: 'info' });
});

test.each(Object.keys(valid))('refuses to start without %s', (name) => {
  const env = { ...valid };
  delete env[name];
  expect(() => loadConfig(env)).toThrow(name);
});

test('refuses blank secrets', () => {
  expect(() => loadConfig({ ...valid, PGPASSWORD: '', RUNNER_TOKEN: '' })).toThrow(/PGPASSWORD.*RUNNER_TOKEN/);
});
