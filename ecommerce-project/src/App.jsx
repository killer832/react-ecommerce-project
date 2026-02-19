// import './App.css'x
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { TrackingPage } from './pages/TrackingPage'
import { Routes, Route } from 'react-router'
import { useState, useEffect } from 'react';
import axios from 'axios'
import { OrdersPage } from './pages/orders/OrderPage';
function App() {
  const [cart, setcart] = useState([]);
  const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setcart(response.data)
    }
  useEffect(() => {
    loadCart()
  }, [])

  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} loadCart={loadCart} />} ></Route>
        <Route path='/checkout' element={<CheckoutPage cart={cart} loadCart={loadCart}  />} ></Route>
        <Route path='/orders' element={<OrdersPage cart={cart} />} ></Route>
        <Route path='/tracking' element={<TrackingPage />} ></Route>
      </Routes>

    </>
  )
}

export default App
