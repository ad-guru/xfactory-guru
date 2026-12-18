import { db, ensureTables, waterTable } from "../../lib/db";
import { offsetDay } from "./dates";
import { HISTORY_LIMIT, type DayTotal, type Entry, type Overview } from "./types";

export async function getOverview(today: string): Promise<Overview> {
  await ensureTables();
  const sql = db();
  const table = waterTable();
  const start = offsetDay(today, -29);
  const [entries, daily] = await Promise.all([
    sql<Entry[]>`SELECT id, to_char(day, 'YYYY-MM-DD') AS day, amount_ml AS amount
      FROM ${table} ORDER BY ${table}.day DESC, created_at DESC, id DESC LIMIT ${HISTORY_LIMIT}`,
    sql<{ day: string; amount: string }[]>`SELECT to_char(day, 'YYYY-MM-DD') AS day, SUM(amount_ml)::text AS amount
      FROM ${table} WHERE ${table}.day BETWEEN ${start}::date AND ${today}::date
      GROUP BY ${table}.day ORDER BY ${table}.day LIMIT 30`,
  ]);
  const byDay = new Map(daily.map(({ day, amount }) => [day, Number(amount)]));
  const totals: DayTotal[] = Array.from({ length: 30 }, (_, i) => {
    const day = offsetDay(start, i);
    return { day, amount: byDay.get(day) ?? 0 };
  });
  return { entries, totals };
}

export async function saveEntry(day: string, amount: number) {
  await ensureTables();
  const sql = db();
  const [entry] = await sql<Entry[]>`INSERT INTO ${waterTable()} (day, amount_ml)
    VALUES (${day}::date, ${amount}) RETURNING id, to_char(day, 'YYYY-MM-DD') AS day, amount_ml AS amount`;
  return entry;
}

export async function deleteEntry(id: string) {
  await ensureTables();
  const sql = db();
  const result = await sql`DELETE FROM ${waterTable()} WHERE id = ${id}::uuid`;
  return result.count > 0;
}
