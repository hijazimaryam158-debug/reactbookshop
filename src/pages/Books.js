import { useEffect, useState } from "react";
import { useBooks } from "../hooks/useBooks";
import BookList from "../components/BookList";
import Status from "../components/Status";


const GENRES = [
  { value: "all", label: "All categories" },
  { value: "fiction", label: "Fiction" },
  { value: "fantasy", label: "Fantasy" },
  { value: "science_fiction", label: "Science fiction" },
  { value: "mystery", label: "Mystery" },
  { value: "romance", label: "Romance" },
];

function Books() {

  const [genre, setGenre] = useState("all");
  const [search, setSearch] = useState("");

 
  const { books, loading, error } = useBooks(genre);

 
  useEffect(() => {
    document.title = "Books | Pageturner Books";
  }, []);

 
  const visibleBooks = books.filter((book) => {
    const text = (book.title + " " + book.author).toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <section>
      <h1>Books</h1>

      <div className="filters">
        <input
          type="search"
          placeholder="Search by title or author"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search by title or author"
        />

        <select
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          aria-label="Choose a genre"
        >
          {GENRES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <Status loading={loading} error={error} />
      {!loading && !error && visibleBooks.length === 0 && (
        <p className="status">No books match your search.</p>
      )}
      {!loading && !error && visibleBooks.length > 0 && (
        <BookList books={visibleBooks} />
      )}
    </section>
  );
}

export default Books;
