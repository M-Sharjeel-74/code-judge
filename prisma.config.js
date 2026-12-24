import { defineConfig } from 'prisma/config';

const { PGHOST, PGUSER, PGPASSWORD, PGDATABASE } = process.env;
// Encoding keeps passwords with characters such as @ or / from breaking the address.
const enc = (value) => encodeURIComponent(value ?? '');

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    url: `postgresql://${enc(PGUSER)}:${enc(PGPASSWORD)}@${PGHOST ?? 'localhost'}:5432/${enc(PGDATABASE)}`,
  },
});
