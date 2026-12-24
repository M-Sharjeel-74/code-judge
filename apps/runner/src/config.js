import { z } from 'zod';
import { parseEnv } from '@code-judge/shared/env';

const schema = z.object({
  PORT: z.coerce.number().int().min(0).max(65535).default(4000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  RUNNER_TOKEN: z.string().min(32),
});

export const loadConfig = (env) => parseEnv(schema, env);
