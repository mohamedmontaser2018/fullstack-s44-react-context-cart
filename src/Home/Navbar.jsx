import { NavLink } from 'react-router-dom'
import { useCart } from 'react-use-cart'

function Navbar() {
  const { totalItems } = useCart()
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3 sticky-top">
      <NavLink className="navbar-brand fw-bold" to="/">Instant37 Store</NavLink>
      <div className="navbar-nav me-auto">
        <NavLink className="nav-link" to="/" end>Home</NavLink>
        <NavLink className="nav-link" to="/product">Products</NavLink>
      </div>
      <NavLink className="btn btn-outline-light position-relative" to="/cart">
        <i className="fa-solid fa-cart-shopping"></i>
        {totalItems > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{totalItems}</span>
        )}
      </NavLink>
    </nav>
  )
}
export default Navbar
