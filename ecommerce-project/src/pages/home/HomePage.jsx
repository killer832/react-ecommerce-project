import { useState, useEffect } from 'react';
import axios from 'axios'
import { Header } from '../Header'
import '../styles/Homepage.css'
import { HomePageProducts } from './HomePageProducts'

export function HomePage({ cart ,loadCart }) {
  const [products, setProducts] = useState([]);
  // controlled input value while the user types
  const [query, setQuery] = useState('');
  // actual search term used for the API request
  const [search, setSearch] = useState('');

  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get(`/api/products?search=${search}`)
      setProducts(response.data)
    }
    getHomeData()
  }, [search])

  // if user clears the input, automatically reset search term
  useEffect(() => {
    if (query === '') {
      setSearch('')
    }
  }, [query])

  function handleSearchChange(event) {
    setQuery(event.target.value)
  }

  function handleSearchSubmit() {
    // only update the search state when the user submits
    setSearch(query)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      handleSearchSubmit()
    }
  }

  return (
    <>
      <title>Ecommerce Project</title>
      <Header
        cart={cart}
        value={query}
        searchItems={handleSearchChange}
        handelkeyDown={handleKeyDown}
        onSearchClick={handleSearchSubmit}
      />
      <div className="home-page">
        <div className="products-grid">
          <HomePageProducts products={products} loadCart={loadCart} />
        </div>
      </div>
    </>
  )
}
