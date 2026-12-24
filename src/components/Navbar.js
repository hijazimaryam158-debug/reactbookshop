import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  
  const cartCount = useSelector(selectCartCount);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        PageTurner Books
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/cart">
          Cart
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </NavLink>
      </nav>

      <button className="btn btn-ghost" onClick={toggleTheme}>
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
    </header>
  );
}

export default Navbar;
