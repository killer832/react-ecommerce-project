// import './App.css'x
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrdersPage } from './pages/OrderPage'
import { TrackingPage } from './pages/TrackingPage'
import { Routes, Route } from 'react-router'

function App() {


  return (
    <>
      <Routes>
        <Route index element={<HomePage />} ></Route>
        <Route path='/checkout' element={<CheckoutPage />} ></Route>
        <Route path='/orders' element={<OrdersPage />} ></Route>
        <Route path='/tracking' element={<TrackingPage />} ></Route>
      </Routes>
    
    </>
  )
}

export default App
