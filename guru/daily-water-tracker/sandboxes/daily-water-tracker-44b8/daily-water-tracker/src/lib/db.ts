import postgres from "postgres";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} missing`);
  return value;
}

const globalDb = globalThis as typeof globalThis & { waterDb?: ReturnType<typeof postgres> };

export function db() {
  return globalDb.waterDb ??= postgres(requireEnv("DATABASE_URL"), {
    max: 5, idle_timeout: 30, connect_timeout: 8, onnotice: () => {},
  });
}

export function waterTable() {
  const sql = db();
  return sql`${sql(requireEnv("XFACTORY_PG_SCHEMA"))}.${sql(requireEnv("XFACTORY_SANDBOX_TABLE_PREFIX") + "water_entries")}`;
}

let ready: Promise<void> | undefined;
export function ensureTables() {
  return ready ??= initialize().catch((error: unknown) => { ready = undefined; throw error; });
}

async function initialize() {
  const sql = db();
  const table = waterTable();
  const index = `${requireEnv("XFACTORY_SANDBOX_TABLE_PREFIX")}water_day_recent_idx`;
  await sql`CREATE TABLE IF NOT EXISTS ${table} (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    day date NOT NULL,
    amount_ml integer NOT NULL CHECK (amount_ml > 0),
    created_at timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS ${sql(index)} ON ${table} (day DESC, created_at DESC, id DESC)`;
}
