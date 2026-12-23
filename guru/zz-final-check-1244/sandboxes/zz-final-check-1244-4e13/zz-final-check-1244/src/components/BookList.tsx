import { deleteBookAction } from "../lib/books/actions";
import type { Book } from "../lib/books/queries";

export default function BookList({ books }: { books: Book[] }) {
  if (books.length === 0) {
    return <div className="card empty">No books yet. Add your first book above.</div>;
  }
  return (
    <ul className="card list">
      {books.map((b) => (
        <li key={b.id}>
          <div>
            <div className="title">{b.title}</div>
            <div className="muted">{b.author}</div>
          </div>
          <form action={deleteBookAction}>
            <input type="hidden" name="id" value={b.id} />
            <button className="btn danger" aria-label={`Delete ${b.title}`}>Delete</button>
          </form>
        </li>
      ))}
    </ul>
  );
}
