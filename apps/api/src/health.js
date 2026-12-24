// Runs every check at the same time. A slow or failing dependency becomes "down"
// instead of making /health hang or crash.
export async function runChecks(checks, { timeoutMs = 2000, logger } = {}) {
  const entries = await Promise.all(
    Object.entries(checks).map(async ([name, check]) => {
      let timer;
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timed out')), timeoutMs);
      });
      try {
        await Promise.race([check(), timeout]);
        return [name, 'up'];
      } catch (err) {
        // The reason goes to our logs only; the public response just says "down".
        logger?.warn({ service: name, reason: err.message }, 'health check failed');
        return [name, 'down'];
      } finally {
        clearTimeout(timer);
      }
    }),
  );
  const services = Object.fromEntries(entries);
  const healthy = Object.values(services).every((s) => s === 'up');
  return { status: healthy ? 'ok' : 'degraded', services };
}

export function createChecks({ db, redis, runnerUrl, runnerToken, fetchFn = fetch }) {
  return {
    database: () => db.query('SELECT 1'),
    queue: () => redis.ping(),
    runner: async () => {
      const res = await fetchFn(new URL('/health', runnerUrl), {
        headers: { authorization: `Bearer ${runnerToken}` },
        signal: AbortSignal.timeout(2000),
      });
      if (!res.ok) throw new Error(`runner answered ${res.status}`);
    },
  };
}
