import { db, table } from "../db";

export type Entry = { id: string; day: string; amount_ml: number; created_at: string };
export type DayTotal = { day: string; total: number };

let ready: Promise<void> | undefined;
function ensureTable() {
  ready ??= (async () => {
    const sql = db();
    const t = table("water_entries");
    await sql`CREATE TABLE IF NOT EXISTS ${sql(t)} (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      day DATE NOT NULL,
      amount_ml INTEGER NOT NULL CHECK (amount_ml > 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
    await sql`CREATE INDEX IF NOT EXISTS ${sql(t + "_day_idx")} ON ${sql(t)} (day)`;
  })().catch((e) => { ready = undefined; throw e; });
  return ready;
}

export async function addEntry(day: string, amount: number) {
  await ensureTable();
  const sql = db();
  await sql`INSERT INTO ${sql(table("water_entries"))} (day, amount_ml) VALUES (${day}, ${amount})`;
}

export async function deleteEntry(id: string) {
  await ensureTable();
  const sql = db();
  await sql`DELETE FROM ${sql(table("water_entries"))} WHERE id = ${id}`;
}

/** Totals for the 30 days ending at `today` (zeros included). */
export async function last30(today: string): Promise<DayTotal[]> {
  await ensureTable();
  const sql = db();
  const rows = await sql<DayTotal[]>`
    SELECT to_char(d::date, 'YYYY-MM-DD') AS day, COALESCE(SUM(e.amount_ml), 0)::int AS total
    FROM generate_series(${today}::date - 29, ${today}::date, interval '1 day') AS d
    LEFT JOIN ${sql(table("water_entries"))} e ON e.day = d::date
    GROUP BY d ORDER BY d`;
  return [...rows];
}

export async function recent(limit = 50): Promise<Entry[]> {
  await ensureTable();
  const sql = db();
  const rows = await sql<Entry[]>`
    SELECT id::text, to_char(day, 'YYYY-MM-DD') AS day, amount_ml, created_at::text
    FROM ${sql(table("water_entries"))}
    ORDER BY day DESC, created_at DESC LIMIT ${limit}`;
  return [...rows];
}
