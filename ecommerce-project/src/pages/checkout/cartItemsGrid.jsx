import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";
import { DeliveryOptions } from "./deliveryOptions";

export function CartItemsGrid({ cartItem, loadCart, deliveryOptions }) {
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false)
  const [quantity, setQuantity] = useState(cartItem.quantity)


  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`)
    loadCart();
  }


  const updateQuantity = () => {
    if (isUpdatingQuantity) {
      setIsUpdatingQuantity(false)
    }
    else {
      setIsUpdatingQuantity(true)
    }
  };

  const changedValue = (event) => {
    setQuantity(Number(event.target.value))
  }


  if(isUpdatingQuantity){
    axios.put(`/api/cart-items/${cartItem.productId}`,{
      quantity
    })
    loadCart()
  }

  return (
    <div className="cart-item-details-grid">
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{isUpdatingQuantity
              ? <input className='update-qunatity' min="0" type="number" value={quantity} onChange={changedValue} />
              : <span className="quantity-label">{cartItem.quantity}</span>}
          </span>
          <span className="update-quantity-link link-primary" onClick={updateQuantity}>
            Update
          </span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
      <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
    </div>
  )
}