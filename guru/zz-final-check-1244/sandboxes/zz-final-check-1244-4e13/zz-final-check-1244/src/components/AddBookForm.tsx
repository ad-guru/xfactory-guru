"use client";
import { useActionState, useEffect, useRef } from "react";
import { addBookAction, type FormState } from "../lib/books/actions";

export default function AddBookForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addBookAction, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state.ok) ref.current?.reset(); }, [state]);
  return (
    <form ref={ref} action={action} className="card form">
      <label>Title<input name="title" required maxLength={300} placeholder="e.g. Dune" /></label>
      <label>Author<input name="author" required maxLength={300} placeholder="e.g. Frank Herbert" /></label>
      <button className="btn primary" disabled={pending}>{pending ? "Adding…" : "Add to my shelf"}</button>
      {state.error && <p className="error" role="alert">{state.error}</p>}
    </form>
  );
}
