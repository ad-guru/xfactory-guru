import { z } from "zod";
import { deleteEntry, getOverview, saveEntry } from "../../../features/water/queries";

const day = z.iso.date().refine((date) => !date.startsWith("0000-"));
const entry = z.object({ day, amount: z.number().int().positive().max(2147483647) });
const todaySchema = day.refine((date) => date >= "0001-01-30");

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function unavailable(operation: string, cause: unknown) {
  const code = (cause as { code?: string } | null)?.code ?? "unknown";
  console.error(`Water entries: ${operation} failed (${code})`);
  return error("Could not reach saved water entries. Please try again.", 503);
}

export async function GET(request: Request) {
  const today = todaySchema.safeParse(new URL(request.url).searchParams.get("today"));
  if (!today.success) return error("Choose a valid reference date.", 400);
  try {
    return Response.json(await getOverview(today.data), { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    return unavailable("load", cause);
  }
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return error("Send a JSON entry.", 415);
  const body = entry.safeParse(await request.json().catch(() => null));
  if (!body.success) return error("Enter a valid date and a positive whole number of millilitres.", 400);
  try {
    return Response.json(await saveEntry(body.data.day, body.data.amount), { status: 201 });
  } catch (cause) {
    return unavailable("save", cause);
  }
}

export async function DELETE(request: Request) {
  const id = z.uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return error("Invalid entry.", 400);
  try {
    return await deleteEntry(id.data) ? new Response(null, { status: 204 }) : error("That entry no longer exists.", 404);
  } catch (cause) {
    return unavailable("delete", cause);
  }
}
