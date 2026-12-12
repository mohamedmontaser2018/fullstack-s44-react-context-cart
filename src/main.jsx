import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { CartProvider } from 'react-use-cart'
import './index.css'
import App from './App'
import ProductPage from './Products/ProductPage'
import DetailsPage from './Details/DetailsPage'
import CartPage from './Cart/CartPage'
import { ApiData } from './Data/ApiData'

const ahmed = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/product', element: <ProductPage /> },
  { path: '/details/:sayed', element: <DetailsPage /> },
  { path: '/cart', element: <CartPage /> },
])

// every page can now use the products (ApiData) and the cart (CartProvider)
ReactDOM.createRoot(document.getElementById('root')).render(
  <ApiData>
    <CartProvider>
      <RouterProvider router={ahmed} />
    </CartProvider>
  </ApiData>
)
