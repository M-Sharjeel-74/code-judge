import { renderToString } from 'react-dom/server';
import { expect, test } from 'vitest';
import { App } from '../src/App.jsx';
import { fetchHealth } from '../src/health.js';
import { StatusCard } from '../src/StatusCard.jsx';

const health = { status: 'degraded', services: { database: 'up', queue: 'up', runner: 'down' } };

test('the page renders with a loading message', () => {
  const html = renderToString(<App />);
  expect(html).toContain('Code Judge');
  expect(html).toContain('Checking services');
});

test('shows each service', () => {
  const html = renderToString(<StatusCard health={health} />);
  expect(html.match(/Working/g)).toHaveLength(2);
  expect(html.match(/Not available/g)).toHaveLength(1);
});

test('shows a friendly message when the server is unreachable', () => {
  expect(renderToString(<StatusCard failed />)).toContain('could not be reached');
});

test('reads a 503 health answer and rejects unexpected data', async () => {
  const reply = (body) => async () => new Response(JSON.stringify(body), { status: 503 });
  expect(await fetchHealth(undefined, reply(health))).toEqual(health);
  await expect(fetchHealth(undefined, reply({ hello: 1 }))).rejects.toThrow();
});
