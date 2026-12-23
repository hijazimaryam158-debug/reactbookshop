import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../store/cartSlice";


const NO_COVER = "https://placehold.co/300x420/1d6b5f/ffffff?text=No+cover";

function CartItem(props) {
  const item = props.item;
  const dispatch = useDispatch();


  function handleImageError(event) {
    event.target.onerror = null; 
    event.target.src = NO_COVER;
  }

  return (
    <li className="cart-item">
      <div className="cart-thumb">
        <img
          src={item.image}
          alt={"Cover of " + item.title}
          onError={handleImageError}
        />
      </div>

      <div className="cart-info">
        <h3>{item.title}</h3>
        <p className="muted">
          {item.author} · ${item.price.toFixed(2)} each
        </p>
      </div>

      <div className="qty">
        <button
          className="btn btn-ghost"
          onClick={() => dispatch(decreaseQuantity(item.id))}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          className="btn btn-ghost"
          onClick={() => dispatch(increaseQuantity(item.id))}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <strong className="line-total">
        ${(item.price * item.quantity).toFixed(2)}
      </strong>

      <button
        className="btn btn-danger"
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        Remove
      </button>
    </li>
  );
}

export default CartItem;