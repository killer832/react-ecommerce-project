import { useState, useEffect } from 'react';
import axios from 'axios'
import dayjs from 'dayjs'
import { CheckoutPageHeader } from './CheckoutPageHeader'
import { formatMoney } from '../../utils/money'
import '../styles/checkout/checkout.css'
import { PaymentSummaryPage } from './paymentSummery';
import { DeliveryOptions } from './deliveryOptions';

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    const getDeliveryOptions = async () => {
      const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
      setDeliveryOptions(response.data);
    }
    getDeliveryOptions();
  }, [])
  useEffect(() => {
    const getPaymentSummeryData = async () => {
      const response = await axios.get('/api/payment-summary')
      setPaymentSummary(response.data)
    }
    getPaymentSummeryData();
  }, [cart])
  return (
    <>
      <title>Checkout</title>
      <CheckoutPageHeader paymentSummary={paymentSummary} />
      <div className="page-title">Review your order</div>
      <div className="checkout-page">

        <div className="checkout-grid">
          <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {
              const selectedDeliveryOptions = deliveryOptions
                .find((deliveryOption) => {
                  return deliveryOption.id === cartItem.deliveryOptionId
                })
              const deleteCartItem = async () => {
                await axios.delete(`/api/cart-items/${cartItem.productId}`)
                loadCart();
              }
              return (
                <div key={cartItem.productId} className="cart-item-container">
                  <div className="delivery-date">
                    Delivery date: {dayjs(selectedDeliveryOptions.estimatedDeliveryTimeMs).format('dddd, MMMM D')
                    }
                  </div>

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
                          Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                        </span>
                        <span className="update-quantity-link link-primary">
                          Update
                        </span>
                        <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                          Delete
                        </span>
                      </div>
                    </div>
                    <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
                  </div>
                </div>
              )
            })}
          </div>
          {paymentSummary && (
            <PaymentSummaryPage paymentSummary={paymentSummary} loadCart={loadCart} />
          )
          }
        </div>
      </div>

    </>
  )
}