import request from 'supertest';
import { expect, test } from 'vitest';
import { loadConfig } from '../src/config.js';
import { createServer } from '../src/server.js';

const token = 't'.repeat(32);
const server = createServer({ token });

test.each([
  ['no token', undefined],
  ['a wrong token', 'Bearer wrong'],
  ['an empty token', 'Bearer '],
  ['a token without Bearer', token],
])('rejects %s on every path', async (_, header) => {
  for (const url of ['/health', '/anything']) {
    const req = request(server).get(url);
    if (header) req.set('authorization', header);
    expect((await req).status).toBe(401);
  }
});

test('answers health with the right token', async () => {
  const res = await request(server).get('/health').set('authorization', `Bearer ${token}`);
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

test('offers nothing else', async () => {
  const res = await request(server).post('/run').set('authorization', `Bearer ${token}`);
  expect(res.status).toBe(404);
});

test('refuses to start with a missing or short token', () => {
  expect(() => loadConfig({})).toThrow('RUNNER_TOKEN');
  expect(() => loadConfig({ RUNNER_TOKEN: 'short' })).toThrow('RUNNER_TOKEN');
  expect(loadConfig({ RUNNER_TOKEN: token }).PORT).toBe(4000);
});
