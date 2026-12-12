import { useContext } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { useCart } from 'react-use-cart'
import Navbar from '../Home/Navbar'
import { apiValue } from '../Data/ApiData'

function DetailsPage() {
  const { sayed } = useParams()
  const data = useContext(apiValue)
  const { addItem } = useCart()
  const item = data.find((p) => p.id === Number(sayed))   // same idea as data[sayed - 1]

  return (
    <div>
      <Navbar />
      <br />
      <div className="container">
        {data.length === 0 ? (
          <div className="text-center py-5"><div className="spinner-border"></div></div>
        ) : !item ? (
          <h3 className="text-center py-5">Product not found</h3>
        ) : (
          <div className="row">
            <div className="col-md-6"><img src={item.images[0]} className="w-100" alt={item.title} /></div>
            <div className="col-md-6 mt-5 pt-5 text-center">
              <h4 className="mt-3">Name: {item.title}</h4>
              <h6 className="mt-3">Brand: {item.brand || '—'}</h6>
              <h6 className="mt-3">Category: {item.category}</h6>
              <h6 className="mt-3">Stock: {item.stock}</h6>
              <h6 className="mt-3">Discount: {item.discountPercentage}%</h6>
              <h6 className="mt-3">Rating: {item.rating} of 5</h6>
              <h6 className="mt-3">Price: {item.price}$</h6>
              <h6 className="mt-3">ID: {item.id}</h6>
              <button className="btn btn-success form-control my-2" onClick={() => addItem(item)}>
                <i className="fa-solid fa-cart-shopping me-1"></i> Add To Cart
              </button>
              <NavLink to="/product" className="btn btn-dark form-control">Continue Shopping</NavLink>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
export default DetailsPage
