import { Header } from './Header'
import './styles/Homepage.css'
import {HomePageProducts} from './HomePageProducts'


export function HomePage({cart}) {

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
