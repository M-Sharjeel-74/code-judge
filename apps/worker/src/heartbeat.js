// The worker proves it is alive by refreshing a Redis key that expires by itself.
// If the worker dies or hangs, the key disappears within TTL_SECONDS.
export const TTL_SECONDS = 15;
export const heartbeatKey = (id) => `worker:heartbeat:${id}`;

export const beat = (redis, id) =>
  redis.set(heartbeatKey(id), new Date().toISOString(), 'EX', TTL_SECONDS);

export const isAlive = async (redis, id) => (await redis.exists(heartbeatKey(id))) === 1;

export function startHeartbeat(redis, id, { logger, intervalMs = 5000 } = {}) {
  const tick = () =>
    beat(redis, id).catch((err) => logger?.warn({ reason: err.message }, 'heartbeat failed'));
  tick();
  const timer = setInterval(tick, intervalMs);
  return () => clearInterval(timer);
}
