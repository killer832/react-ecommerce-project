import { useState, useEffect } from 'react';
import axios from 'axios'
import dayjs from 'dayjs'
import { CheckoutPageHeader } from './CheckoutPageHeader'
// import { formatMoney } from '../../utils/money'
import '../styles/checkout/checkout.css'
import { PaymentSummaryPage } from './paymentSummery';
import { DeliveryOptions } from './deliveryOptions';
import { CartItemsGrid } from './cartItemsGrid';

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
              return (
                <div key={cartItem.productId} className="cart-item-container">
                  <div className="delivery-date">
                    Delivery date: {dayjs(selectedDeliveryOptions.estimatedDeliveryTimeMs).format('dddd, MMMM D')
                    }
                  </div>

                  <CartItemsGrid cartItem={cartItem} loadCart={loadCart} deliveryOptions={deliveryOptions} />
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