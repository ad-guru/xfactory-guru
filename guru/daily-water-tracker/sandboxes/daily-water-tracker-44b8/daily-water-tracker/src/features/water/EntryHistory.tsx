import { Icon } from "../../components/Icon";
import { formatDay } from "./dates";
import { HISTORY_LIMIT, type Entry } from "./types";

type Props = { entries?: Entry[]; busy: string | null; failed: boolean; remove: (id: string) => Promise<boolean> };

export function EntryHistory({ entries, busy, failed, remove }: Props) {
  return (
    <section className="panel history" aria-labelledby="history-title">
      <div className="history-header">
        <div className="panel-title"><Icon name="history" /><h2 id="history-title">Entry history</h2></div>
        <p className="muted">Most recent entries by date{entries?.length === HISTORY_LIMIT ? ` (up to ${HISTORY_LIMIT})` : ""}.</p>
      </div>
      {!entries?.length ? (
        <div className="history-empty">
          <p>{entries ? "No entries yet" : failed ? "History is unavailable" : "Loading recent entries…"}</p>
          {entries && <span className="muted">Log your first drink to see it here.</span>}
        </div>
      ) : (
        <table>
          <thead><tr><th scope="col">Date</th><th scope="col">Amount</th><th scope="col">Action</th></tr></thead>
          <tbody>{entries.map((entry) => {
            const label = formatDay(entry.day, true);
            const amount = entry.amount.toLocaleString("en-US");
            return <tr key={entry.id}>
              <td><time dateTime={entry.day}>{label}</time></td>
              <td className="tabular">{amount} ml</td>
              <td><button type="button" className="button delete" disabled={!!busy} aria-label={`Delete ${amount} ml entry on ${label}`} onClick={() => void remove(entry.id)}><Icon name="trash" size={15} />{busy === entry.id ? "Deleting…" : "Delete"}</button></td>
            </tr>;
          })}</tbody>
        </table>
      )}
    </section>
  );
}
