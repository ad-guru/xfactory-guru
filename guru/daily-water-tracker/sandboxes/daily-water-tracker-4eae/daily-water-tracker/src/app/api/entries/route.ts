import { NextResponse } from "next/server";
import { z } from "zod";
import { addEntry, last30, recent } from "../../../lib/water/queries";

export const dynamic = "force-dynamic";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const body = z.object({ day: date, amount: z.number().int().min(1).max(20000) });

export async function GET(req: Request) {
  const today = date.safeParse(new URL(req.url).searchParams.get("today"));
  if (!today.success) return NextResponse.json({ error: "today required" }, { status: 400 });
  const [days, entries] = await Promise.all([last30(today.data), recent()]);
  return NextResponse.json({ days, entries });
}

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter an amount of 1 to 20000 ml and a valid date." }, { status: 400 });
  await addEntry(parsed.data.day, parsed.data.amount);
  return NextResponse.json({ ok: true });
}
