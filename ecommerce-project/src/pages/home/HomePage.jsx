import { useState, useEffect } from 'react';
import axios from 'axios'
import { Header } from '../Header'
import '../styles/Homepage.css'
import { HomePageProducts } from './HomePageProducts'


export function HomePage({ cart }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get('/api/products/')
      setProducts(response.data)
    }
    getHomeData()
  }, [])
  return (
    <>
      <title>Ecommerce Project</title>
      <Header cart={cart} />
      <div className="home-page">
        <div className="products-grid">
          <HomePageProducts products={products} />
        </div>
      </div>
    </>
  )
}
