import { useEffect, useState } from "react";

const BOOKS_URL = "/books.json";


export function useBooks(genre) {
  const [allBooks, setAllBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await fetch(BOOKS_URL);
        if (!response.ok) {
          throw new Error("Could not load books.");
        }
        const data = await response.json();
        setAllBooks(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadBooks();
  }, []);


  let books = allBooks;
  if (genre !== "all") {
    books = allBooks.filter((book) => book.genre === genre);
  }

  return { books, loading, error };
}