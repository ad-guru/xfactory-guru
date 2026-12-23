import { db, table } from "../db";

export type Book = { id: string; title: string; author: string; created_at: Date };

let ready: Promise<void> | undefined;
function ensureTable() {
  ready ??= (async () => {
    const sql = db();
    await sql`CREATE TABLE IF NOT EXISTS ${sql(table("books"))} (
      id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
      title TEXT NOT NULL, author TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    await sql`CREATE INDEX IF NOT EXISTS ${sql(table("books_created_idx"))}
      ON ${sql(table("books"))} (created_at DESC)`;
  })().catch((e) => { ready = undefined; throw e; });
  return ready;
}

export async function listBooks(): Promise<Book[]> {
  await ensureTable();
  const sql = db();
  return sql<Book[]>`SELECT id, title, author, created_at FROM ${sql(table("books"))}
    ORDER BY created_at DESC LIMIT 500`;
}

export async function addBook(title: string, author: string) {
  await ensureTable();
  const sql = db();
  await sql`INSERT INTO ${sql(table("books"))} (title, author) VALUES (${title}, ${author})`;
}

export async function deleteBook(id: string) {
  await ensureTable();
  const sql = db();
  await sql`DELETE FROM ${sql(table("books"))} WHERE id = ${id}`;
}
