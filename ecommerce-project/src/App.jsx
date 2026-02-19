// import './App.css'x
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/OrderPage'
import { TrackingPage } from './pages/TrackingPage'
import { Routes, Route } from 'react-router'
import { useState, useEffect } from 'react';
import axios from 'axios'
function App() {
  const [cart, setcart] = useState([]);
  useEffect(() => {
    axios.get('/api/cart-items?expand=product')
      .then((response) => {
        setcart(response.data)
      })
  }, [])

  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} />} ></Route>
        <Route path='/checkout' element={<CheckoutPage cart={cart} />} ></Route>
        <Route path='/orders' element={<OrdersPage cart={cart} />} ></Route>
        <Route path='/tracking' element={<TrackingPage />} ></Route>
      </Routes>

    </>
  )
}

export default App
