import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { healthSchema } from '@code-judge/shared/health';
import request from 'supertest';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { createApp } from '../src/app.js';

const up = async () => {};
const allUp = { database: up, queue: up, runner: up };
const makeLogger = () => ({ info: vi.fn(), warn: vi.fn(), error: vi.fn() });
const build = (options = {}) => createApp({ checks: allUp, logger: makeLogger(), ...options });

let webDir;
beforeAll(async () => {
  webDir = await mkdtemp(path.join(os.tmpdir(), 'web-'));
  await writeFile(path.join(webDir, 'index.html'), '<h1>page</h1>');
});
afterAll(() => rm(webDir, { recursive: true }));

test('/health is 200 when every service is up', async () => {
  const res = await request(build()).get('/health');
  expect(res.status).toBe(200);
  expect(healthSchema.parse(res.body).status).toBe('ok');
});

test.each(['database', 'queue', 'runner'])('/health is 503 when %s is down, without details', async (name) => {
  const checks = { ...allUp, [name]: async () => { throw new Error('secret-host refused'); } };
  const res = await request(build({ checks })).get('/health');
  expect(res.status).toBe(503);
  expect(healthSchema.parse(res.body)).toEqual({
    status: 'degraded',
    services: { database: 'up', queue: 'up', runner: 'up', [name]: 'down' },
  });
  expect(res.text).not.toContain('secret-host');
});

test('/health/live does not depend on other services', async () => {
  const checks = { database: () => Promise.reject(new Error('down')) };
  expect((await request(build({ checks })).get('/health/live')).status).toBe(200);
});

test('serves the page for React addresses', async () => {
  for (const url of ['/', '/tests/5']) {
    const res = await request(build({ webDir })).get(url);
    expect(res.status).toBe(200);
    expect(res.text).toContain('page');
  }
});

test('unknown API routes and missing files are real 404s', async () => {
  for (const url of ['/api/nope', '/assets/nope.js']) {
    const res = await request(build({ webDir })).get(url);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Not found' });
  }
});

test('unexpected errors are friendly and hide internals', async () => {
  const logger = makeLogger();
  const checks = { get database() { throw new Error('internal detail'); } };
  const res = await request(build({ checks, logger })).get('/health');
  expect(res.status).toBe(500);
  expect(res.body).toEqual({ error: 'Something went wrong' });
  expect(logger.error).toHaveBeenCalled();
});

test('a malformed address is a 400, not a crash', async () => {
  const res = await request(build({ webDir })).get('/%E0%A4%A');
  expect(res.status).toBe(400);
});

test('request logs leave out the query string', async () => {
  const logger = makeLogger();
  await request(build({ logger })).get('/health/live?token=abc');
  expect(JSON.stringify(logger.info.mock.calls)).not.toContain('abc');
});
