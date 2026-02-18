import { Header } from './Header'
import './styles/Homepage.css'
import {HomePageProducts} from './HomePageProducts'
import { useState, useEffect } from 'react';
import axios from 'axios'

export function HomePage() {
  const [cart, setcart] = useState([]);
    useEffect(()=>{
    axios.get('http://localhost:3000 /api/cart-items')
    .then((response)=>{
      setcart(response.data)
    })
  })
  return (
    <>
      <title>Ecommerce Project</title>
      <Header cart={cart} />
      <div className="home-page">
        <div className="products-grid">
         <HomePageProducts />
        </div>
      </div>
    </>
  ) 
}
