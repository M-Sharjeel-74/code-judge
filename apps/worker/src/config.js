import { z } from 'zod';
import { parseEnv } from '@code-judge/shared/env';

const schema = z.object({
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  REDIS_URL: z.url(),
});

export const loadConfig = (env) => parseEnv(schema, env);
