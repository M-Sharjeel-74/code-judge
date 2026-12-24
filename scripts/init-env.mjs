// Creates .env from .env.example with random secrets. Never overwrites an existing .env.
import { randomBytes } from 'node:crypto';
import { chownSync, readFileSync, statSync, writeFileSync } from 'node:fs';

const text = readFileSync('.env.example', 'utf8').replace(
  /^(POSTGRES_PASSWORD|RUNNER_TOKEN)=\r?$/gm,
  (_, name) => `${name}=${randomBytes(32).toString('hex')}`,
);
try {
  writeFileSync('.env', text, { flag: 'wx', mode: 0o600 });
  // Inside a container this runs as root, so hand the file to the folder's owner.
  const { uid, gid } = statSync('.');
  if (process.getuid?.() === 0) chownSync('.env', uid, gid);
  console.log('Created .env with random secrets.');
} catch (err) {
  if (err.code !== 'EEXIST') throw err;
  console.log('.env already exists; left unchanged.');
}
