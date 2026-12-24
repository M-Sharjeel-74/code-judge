import { z } from 'zod';

export const serviceStatus = z.enum(['up', 'down']);

export const healthSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  services: z.object({ database: serviceStatus, queue: serviceStatus, runner: serviceStatus }),
});
