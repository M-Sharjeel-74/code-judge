import { expect, test } from 'vitest';
import { z } from 'zod';
import { parseEnv } from '../src/env.js';

const schema = z.object({ SECRET: z.string().min(32), PORT: z.coerce.number().default(3000) });

test('returns parsed settings with defaults', () => {
  expect(parseEnv(schema, { SECRET: 'x'.repeat(32) })).toEqual({ SECRET: 'x'.repeat(32), PORT: 3000 });
});

test('names a missing setting', () => {
  expect(() => parseEnv(schema, {})).toThrow(/SECRET/);
});

test('never prints the value of a bad setting', () => {
  let message;
  try {
    parseEnv(schema, { SECRET: 'too-short-secret' });
  } catch (err) {
    message = err.message;
  }
  expect(message).toContain('SECRET');
  expect(message).not.toContain('too-short-secret');
});
