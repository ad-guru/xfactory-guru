import AddBookForm from "../components/AddBookForm";
import BookList from "../components/BookList";
import { listBooks } from "../lib/books/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const books = await listBooks();
  return (
    <main>
      <h1>My books</h1>
      <AddBookForm />
      <h2>Saved books ({books.length})</h2>
      <BookList books={books} />
    </main>
  );
}
