"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { addBook, deleteBook } from "./queries";

const bookSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(300),
  author: z.string().trim().min(1, "Author is required").max(300),
});

export type FormState = { error?: string; ok?: boolean };

export async function addBookAction(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = bookSchema.safeParse({ title: form.get("title"), author: form.get("author") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await addBook(parsed.data.title, parsed.data.author);
  revalidatePath("/");
  return { ok: true };
}

export async function deleteBookAction(form: FormData) {
  const id = z.string().min(1).parse(form.get("id"));
  await deleteBook(id);
  revalidatePath("/");
}
