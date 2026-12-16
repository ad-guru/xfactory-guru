import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteEntry } from "../../../../lib/water/queries";

export const dynamic = "force-dynamic";

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const id = z.string().uuid().safeParse((await ctx.params).id);
  if (!id.success) return NextResponse.json({ error: "bad id" }, { status: 400 });
  await deleteEntry(id.data);
  return NextResponse.json({ ok: true });
}
