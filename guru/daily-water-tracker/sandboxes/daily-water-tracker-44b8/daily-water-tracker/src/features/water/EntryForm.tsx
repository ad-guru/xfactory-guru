import { useState, type FormEvent } from "react";
import { Icon } from "../../components/Icon";

type Props = { today: string; busy: string | null; add: (day: string, amount: number) => Promise<boolean> };

export function EntryForm({ today, busy, add }: Props) {
  const [chosenDay, setChosenDay] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const day = chosenDay ?? today;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (await add(day, Number(amount))) setAmount("");
  }

  return (
    <section className="panel intake" aria-labelledby="log-title">
      <div className="panel-title"><Icon name="drop" /><h2 id="log-title">Log water intake</h2></div>
      <p className="muted">Add an entry for any date. Entries on the same day are added together.</p>
      <form onSubmit={submit}>
        <label htmlFor="amount">Amount</label>
        <div className="amount-field">
          <input id="amount" type="number" inputMode="numeric" min={1} max={2147483647} step={1} placeholder="e.g. 250" required value={amount} onChange={(e) => setAmount(e.target.value)} />
          <span>ml</span>
        </div>
        <label htmlFor="entry-day">Date</label>
        <input id="entry-day" type="date" min="0001-01-01" max="9999-12-31" required value={day} onChange={(e) => setChosenDay(e.target.value)} />
        <button className="button primary" type="submit" disabled={!today || !!busy}><Icon name="plus" size={16} />{busy === "save" ? "Saving…" : "Add entry"}</button>
      </form>
    </section>
  );
}
