import { NavLink } from 'react-router-dom'
import { useCart } from 'react-use-cart'

function Cart() {
  const { isEmpty, items, updateItemQuantity, removeItem, emptyCart, totalItems, totalUniqueItems, cartTotal } = useCart()

  if (isEmpty) {
    return (
      <div className="text-center py-5">
        <img src="/img/cart.svg" alt="empty cart" style={{ width: 160 }} />
        <h4 className="mt-3">Your Cart is Empty...</h4>
        <NavLink to="/product" className="btn btn-primary mt-2">Continue Shopping</NavLink>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-10 m-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="text-center m-0">Details of Your Products ({totalUniqueItems})</h4>
            <button className="btn btn-danger" onClick={() => emptyCart()}>Empty All</button>
          </div>
          <div className="table-responsive">
            <table className="table table-dark text-center align-middle">
              <thead>
                <tr><th>Image</th><th>ID</th><th>Name</th><th>Quantity</th><th>Price</th><th>Operation</th></tr>
              </thead>
              <tbody>
                {items.map((result) => (
                  <tr key={result.id}>
                    <td><img src={result.images[0]} style={{ height: '100px' }} alt={result.title} /></td>
                    <td>{result.id}</td>
                    <td>{result.title}</td>
                    <td>{result.quantity}</td>
                    <td>{Math.ceil(result.price * result.quantity)}$</td>
                    <td>
                      {/* arrow function, otherwise it runs on every render */}
                      <button className="btn btn-warning" onClick={() => updateItemQuantity(result.id, result.quantity - 1)}>-</button>
                      <button className="btn btn-success mx-2" onClick={() => updateItemQuantity(result.id, result.quantity + 1)}>+</button>
                      <button className="btn btn-danger" onClick={() => removeItem(result.id)}>&times;</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3">Total</td>
                  <td>{totalItems}</td>
                  <td>{Math.ceil(cartTotal)}$</td>
                  <td><NavLink to="/product" className="btn btn-primary">Continue Shopping</NavLink></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Cart
