import { useContext, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from 'react-use-cart'
import Navbar from '../Home/Navbar'
import { apiValue } from '../Data/ApiData'

function ProductPage() {
  const data = useContext(apiValue)      // no axios here any more – the data comes from the context
  const [search, setSearch] = useState('')
  const { addItem, inCart } = useCart()

  const getValue = (event) => setSearch(event.target.value)

  return (
    <div>
      <Navbar />
      <br />
      <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto mb-4">
            <input onChange={getValue} type="text" className="form-control" placeholder="Search.." />
          </div>
        </div>
        <div className="row">
          {data.length === 0 && <div className="text-center"><div className="spinner-border"></div></div>}
          {data.map((item) =>
            search === '' || item.title.toLowerCase().includes(search.toLowerCase()) ? (
              <div className="col-md-4 text-center mb-5" key={item.id}>
                <div className="card product-card h-100 p-3">
                  <img src={item.images[0]} className="w-100" alt={item.title} />
                  <h5 className="mt-2">Name: {item.title}</h5>
                  <h6>Price: {item.price}$</h6>
                  <h6 className="text-muted">ID: {item.id}</h6>
                  <NavLink to={`/details/${item.id}`} className="btn btn-dark form-control mt-auto">
                    <i className="fa-solid fa-eye me-1"></i> Details
                  </NavLink>
                  {/* react-use-cart needs an object with id and price */}
                  <button className="btn btn-dark form-control my-2" onClick={() => addItem(item)}>
                    <i className="fa-solid fa-cart-shopping me-1"></i> {inCart(item.id) ? 'Add One More' : 'Add To Cart'}
                  </button>
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </div>
  )
}
export default ProductPage
