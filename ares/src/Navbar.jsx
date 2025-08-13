import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  return (
    <nav className="navbar">
      <div className="navbar-brand">Paradise Nursery</div>
      <ul className="navbar-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/carrito">Carrito</Link></li>
      </ul>
      <div className="navbar-cart">
        <Link to="/carrito">
          <span role="img" aria-label="cart">🛒</span>
          <span className="cart-count">{totalQuantity}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;