import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";


const NO_COVER = "https://placehold.co/300x420/1d6b5f/ffffff?text=No+cover";

function BookCard(props) {
  const book = props.book;


  const dispatch = useDispatch();

  const [added, setAdded] = useState(false);

  function handleAddClick() {
    dispatch(addToCart(book)); 
    setAdded(true); 
  }


  function handleImageError(event) {
    event.target.onerror = null; 
    event.target.src = NO_COVER;
  }

  useEffect(() => {
    if (added === true) {
      const timer = setTimeout(() => setAdded(false), 1500);
   
      return () => clearTimeout(timer);
    }
  }, [added]);

  return (
    <article className="card">
      <div className="card-image">
        <img
          src={book.image}
          alt={"Cover of " + book.title}
          loading="lazy"
          onError={handleImageError}
        />
      </div>
      <div className="card-body">
        <h3 className="card-title">{book.title}</h3>
        <p className="card-meta">
          {book.author}
          {book.year && ", " + book.year}
        </p>
        <div className="card-footer">
          <span className="price">${book.price.toFixed(2)}</span>
          <button
            className={added ? "btn btn-success" : "btn btn-primary"}
            onClick={handleAddClick}
          >
            {added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;