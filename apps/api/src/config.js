import { z } from 'zod';
import { parseEnv } from '@code-judge/shared/env';

const schema = z.object({
  PORT: z.coerce.number().int().min(0).max(65535).default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  PGHOST: z.string().min(1),
  PGUSER: z.string().min(1),
  PGPASSWORD: z.string().min(1),
  PGDATABASE: z.string().min(1),
  REDIS_URL: z.url(),
  RUNNER_URL: z.url(),
  RUNNER_TOKEN: z.string().min(32),
  WEB_DIR: z.string().min(1).optional(),
});

export const loadConfig = (env) => parseEnv(schema, env);
