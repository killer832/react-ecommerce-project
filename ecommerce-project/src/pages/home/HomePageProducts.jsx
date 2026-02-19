
// import axios from 'axios';
// import { formatMoney } from '../../utils/money';
import { Product } from './Products';
// import { useState } from 'react';

export function HomePageProducts({ products, loadCart }) {

  return (
    products.map((product) => {
      return (
        <Product  key={product.id}  loadCart={loadCart} product={product}/>
      )
    })
  )
}