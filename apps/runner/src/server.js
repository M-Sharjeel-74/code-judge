// Placeholder runner: authenticated health endpoint only. Code execution arrives in P04.
// It uses Node's own http module so the most sensitive service has very few dependencies.
import { createHash, timingSafeEqual } from 'node:crypto';
import http from 'node:http';

const sha256 = (value) => createHash('sha256').update(value).digest();

// Hashing gives both sides equal length, and timingSafeEqual takes the same time for
// every wrong token, so response time does not reveal how close a guess was.
export const isAuthorized = (header, token) =>
  timingSafeEqual(sha256(header ?? ''), sha256(`Bearer ${token}`));

export function createServer({ token }) {
  return http.createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    if (!isAuthorized(req.headers.authorization, token)) return send(401, { error: 'Unauthorized' });
    if (req.method === 'GET' && req.url === '/health') return send(200, { status: 'ok' });
    return send(404, { error: 'Not found' });
  });
}
