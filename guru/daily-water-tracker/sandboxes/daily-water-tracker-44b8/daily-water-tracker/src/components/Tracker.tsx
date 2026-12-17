"use client";
import { useCallback, useEffect, useState } from "react";
import { apiUrl } from "../lib/url";
import type { DayTotal, Entry } from "../lib/water/queries";
import DayChart from "./DayChart";
import EntryForm from "./EntryForm";
import History from "./History";

function localToday() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export default function Tracker() {
  const [today, setToday] = useState<string | null>(null);
  const [days, setDays] = useState<DayTotal[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (t: string) => {
    const url = apiUrl("api/entries");
    url.searchParams.set("today", t);
    const res = await fetch(url);
    if (!res.ok) { setError("Could not load your entries."); return; }
    const data = await res.json();
    setDays(data.days); setEntries(data.entries); setError(null);
  }, []);

  useEffect(() => { const t = localToday(); setToday(t); load(t); }, [load]);

  async function add(day: string, amount: number) {
    const res = await fetch(apiUrl("api/entries"), {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day, amount }),
    });
    if (!res.ok) return (await res.json().catch(() => null))?.error ?? "Could not save the entry.";
    await load(today!);
    return null;
  }

  async function remove(id: string) {
    const res = await fetch(apiUrl(`api/entries/${id}`), { method: "DELETE" });
    if (!res.ok) setError("Could not delete the entry.");
    await load(today!);
  }

  if (!today) return <p className="muted">Loading…</p>;
  const total = days.reduce((s, d) => s + d.total, 0);
  return (
    <>
      <section className="card"><h2>Log water</h2><EntryForm today={today} onAdd={add} /></section>
      <section className="card">
        <h2>Last 30 days</h2>
        <p className="muted">{total} ml in total, {days.length ? Math.round(total / days.length) : 0} ml per day on average</p>
        <DayChart days={days} />
      </section>
      <section className="card"><h2>Recent entries</h2>
        {error && <p className="error" role="alert">{error}</p>}
        <History entries={entries} onDelete={remove} />
      </section>
    </>
  );
}
