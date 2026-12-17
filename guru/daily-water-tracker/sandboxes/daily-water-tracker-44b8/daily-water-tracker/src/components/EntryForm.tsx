"use client";
import { useState } from "react";

export default function EntryForm({ today, onAdd }: { today: string; onAdd: (day: string, amount: number) => Promise<string | null> }) {
  const [day, setDay] = useState(today);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const err = await onAdd(day, Number(amount));
    setError(err);
    if (!err) setAmount("");
    setBusy(false);
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Amount (ml)
        <input type="number" min={1} max={20000} step={1} required value={amount} placeholder="250"
          onChange={(e) => setAmount(e.target.value)} />
      </label>
      <label>Date
        <input type="date" required value={day} max={today} onChange={(e) => setDay(e.target.value)} />
      </label>
      <button className="btn primary go" type="submit" disabled={busy}>Log water</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
