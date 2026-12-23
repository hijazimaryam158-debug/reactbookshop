import { Link } from "react-router-dom";
import { useBooks } from "../hooks/useBooks";
import BookList from "../components/BookList";
import Status from "../components/Status";


function Home() {

  const { books, loading, error } = useBooks("fiction");

  return (
    <div>
      <section className="hero">
        <h1>Your next favourite book is on this page.</h1>
        <p>
          Browse fiction, fantasy, mystery and more, add the ones you want to
          your cart, and check out in a minute.
        </p>
        <Link to="/books" className="btn btn-primary">
          Browse all books
        </Link>
      </section>

      <section>
        <h2>Popular fiction</h2>
        <Status loading={loading} error={error} />
        {!loading && !error && <BookList books={books} />}
      </section>
    </div>
  );
}

export default Home;