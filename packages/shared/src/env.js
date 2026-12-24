// Reads settings from environment variables and stops with a clear message when one is wrong.
// Only the NAME of a bad setting is reported, never its value, because it may be a secret.
export function parseEnv(schema, env = process.env) {
  const result = schema.safeParse(env);
  if (!result.success) {
    const problems = result.error.issues.map((i) => `${i.path.join('.')}: ${i.code}`);
    throw new Error(`Invalid or missing settings: ${problems.join(', ')}`);
  }
  return result.data;
}
