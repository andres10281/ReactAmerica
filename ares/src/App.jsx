import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from './cartSlice'
import { decreaseQuantity, increaseQuantity, removeFromCart } from './cartSlice'
import './App.css'
import Navbar from './Navbar'

function Home() {
  return (
    <div className="home-bg">
      <div className="home-content">
        <h1>Paradise Nursery</h1>
        <p>Especialistas en plantas de interior para transformar tu espacio.</p>
        <Link to="/productos" className="start-btn">Comenzar</Link>
      </div>
    </div>
  );
}
function Products() {
  const products = [
    { id: 1, name: 'Lavanda', price: 120, category: 'Aromáticas', img: '/vite.svg' },
    { id: 2, name: 'Menta', price: 90, category: 'Aromáticas', img: '/vite.svg' },
    { id: 3, name: 'Aloe Vera', price: 150, category: 'Medicinales', img: '/vite.svg' },
    { id: 4, name: 'Romero', price: 110, category: 'Medicinales', img: '/vite.svg' },
    { id: 5, name: 'Helecho', price: 80, category: 'Decorativas', img: '/vite.svg' },
    { id: 6, name: 'Palma', price: 200, category: 'Decorativas', img: '/vite.svg' },
  ];
  const categories = ['Aromáticas', 'Medicinales', 'Decorativas'];
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  return (
    <div className="products-page">
      <h2>Nuestras plantas</h2>
      {categories.map(cat => (
        <div key={cat} className="category-block">
          <h3>{cat}</h3>
          <div className="products-list">
            {products.filter(p => p.category === cat).map(product => {
              const inCart = cartItems.some(item => item.id === product.id);
              return (
                <div key={product.id} className="product-card">
                  <img src={product.img} alt={product.name} className="product-img" />
                  <h4>{product.name}</h4>
                  <p>${product.price}</p>
                  <button
                    disabled={inCart}
                    onClick={() => dispatch(addToCart(product))}
                    className="add-cart-btn"
                  >{inCart ? 'Agregado' : 'Agregar al carrito'}</button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const totalPrice = useSelector(state => state.cart.totalPrice);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const dispatch = useDispatch();
  return (
    <div className="cart-page">
      <h2>Carrito de compras</h2>
      {cartItems.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map(item => (
                <tr key={item.id}>
                  <td><img src={item.img} alt={item.name} className="cart-img" /> {item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <button onClick={() => dispatch(decreaseQuantity(item.id))} disabled={item.quantity === 1}>-</button>
                    {item.quantity}
                    <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                  </td>
                  <td>${item.price * item.quantity}</td>
                  <td><button onClick={() => dispatch(removeFromCart(item.id))}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary">
            <p>Total artículos: {totalQuantity}</p>
            <p>Total a pagar: ${totalPrice}</p>
          </div>
          <div className="cart-actions">
            <Link to="/productos" className="cart-btn">Continuar comprando</Link>
            <button className="cart-btn" onClick={() => alert('Próximamente')}>Pagar</button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/carrito" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App
