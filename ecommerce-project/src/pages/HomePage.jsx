import { Header } from './Header'
import './styles/Homepage.css'
import {HomePageProducts} from './HomePageProducts'

export function HomePage() {
  
  return (
    <>
      <title>Ecommerce Project</title>
      <Header />
      <div className="home-page">
        <div className="products-grid">
         <HomePageProducts />
        </div>
      </div>
    </>
  ) 
}
