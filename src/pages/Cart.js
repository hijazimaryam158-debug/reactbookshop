import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from "../store/cartSlice";
import CartItem from "../components/CartItem";
import CheckoutForm from "../components/CheckoutForm";

function Cart() {
  const dispatch = useDispatch();


  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    document.title = "Cart (" + count + ") | Pageturner Books";
  }, [count]);


  function handleOrder(name) {
    setCustomerName(name);
    dispatch(clearCart());
  }


  if (customerName !== "") {
    return (
      <section className="status">
        <h1>Thank you, {customerName}!</h1>
        <p>Your order has been placed.</p>
        <Link to="/books" className="btn btn-primary">
          Keep browsing
        </Link>
      </section>
    );
  }


  if (items.length === 0) {
    return (
      <section className="status">
        <h1>Your cart is empty</h1>
        <p>Add a book from the books page to get started.</p>
        <Link to="/books" className="btn btn-primary">
          Browse books
        </Link>
      </section>
    );
  }


  return (
    <section>
      <h1>Your cart</h1>
      <div className="cart-layout">
        <div>
          <ul className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>

          <div className="cart-total">
            <span>Total ({count} items)</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <button
            className="btn btn-ghost"
            onClick={() => dispatch(clearCart())}
          >
            Empty cart
          </button>
        </div>

        <CheckoutForm onSubmitOrder={handleOrder} />
      </div>
    </section>
  );
}

export default Cart;
