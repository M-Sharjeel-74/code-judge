import { healthSchema } from '@code-judge/shared/health';

// /health answers 503 with the same JSON when a service is down, so the body is read either way.
export async function fetchHealth(signal, fetchFn = fetch) {
  const res = await fetchFn('/health', { signal });
  return healthSchema.parse(await res.json());
}
