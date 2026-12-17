"use client";
import type { Entry } from "../lib/water/queries";

export default function History({ entries, onDelete }: { entries: Entry[]; onDelete: (id: string) => void }) {
  if (entries.length === 0) return <p className="muted">No entries yet. Add your first glass above.</p>;
  return (
    <div className="scroll">
      <table>
        <thead><tr><th>Date</th><th className="num">Amount</th><th /></tr></thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id}>
              <td>{e.day}</td>
              <td className="num">{e.amount_ml} ml</td>
              <td className="num">
                <button className="btn" type="button" aria-label={`Delete ${e.amount_ml} ml on ${e.day}`}
                  onClick={() => { if (confirm(`Delete ${e.amount_ml} ml on ${e.day}?`)) onDelete(e.id); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
