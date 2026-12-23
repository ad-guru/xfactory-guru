import postgres from "postgres";

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`${name} missing`);
  return v;
}

let client: ReturnType<typeof postgres> | undefined;
export function db() {
  client ??= postgres(requireEnv("DATABASE_URL"), {
    connection: { search_path: requireEnv("XFACTORY_PG_SCHEMA") },
    max: 5,
    idle_timeout: 30,
  });
  return client;
}

export const table = (name: string) => requireEnv("XFACTORY_SANDBOX_TABLE_PREFIX") + name;
