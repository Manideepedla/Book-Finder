import { useState } from "react";
import { SearchBar } from "./SearchBar";
import { BookCard } from "./BookCard";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export const BookFinderApp = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async (query: string) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
      } else {
        setBooks(data.docs.slice(0, 20)); // limit to 20 results
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-literary">
      <header className="py-8 text-center">
        <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
          📚 Book Finder
        </h1>
        <p className="text-muted-foreground text-lg">Discover your next great read</p>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <SearchBar onSearch={searchBooks} />

        {loading && (
          <div className="flex justify-center mt-12">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <div className="text-center mt-8">
            <p className="text-destructive text-lg font-medium">{error}</p>
          </div>
        )}

        <div className="grid gap-8 mt-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}
        </div>
      </main>
    </div>
  );
};