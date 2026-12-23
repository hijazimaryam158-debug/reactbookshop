import BookCard from "./BookCard";

function BookList(props) {
  return (
    <div className="grid">
      {props.books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
