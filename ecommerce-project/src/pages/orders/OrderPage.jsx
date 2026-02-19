import axios from 'axios'
import { useState, useEffect, Fragment } from 'react'
import dayjs from 'dayjs'
import { Header } from '../Header'
import '../styles/OrdersPage.css'
import { Link } from 'react-router'
import { formatMoney } from '../../utils/money'
import { OrderDetails } from './orderDetails'

function formatDate(date) {
  return (
    dayjs(date).format('MMMM D')
  )
}
export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const getOrdersData = async () => {
      const response = await axios.get('/api/orders?expand=products')
      setOrders(response.data)
    }
    getOrdersData()
  }, [])
  return (
    <>
      <title>Orders</title>
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">

                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>
                        {formatDate(order.orderTimeMs)}
                      </div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formatMoney(order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>
                <OrderDetails formatDate={formatDate} order={order} />
              </div>
            );
          })}

        </div>
      </div>

    </>
  )
}