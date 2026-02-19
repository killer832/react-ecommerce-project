import { Fragment } from "react";
import { Link } from "react-router";

export function OrderDetails({ order, formatDate }) {
  return (
    <div className="order-details-grid">
      {(order.products).map((orderProduct) => {
        return (
          <Fragment key={crypto.randomUUID()}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">
                {orderProduct.product.name}
              </div>
              <div className="product-delivery-date">
                Arriving on: {formatDate(orderProduct.product.estimatedDeliveryTimeMs)}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.product.quantity}
              </div>
              <button className="buy-again-button button-primary">
                <img className="buy-again-icon" src="images/icons/buy-again.png" />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to="/tracking">
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  )
}