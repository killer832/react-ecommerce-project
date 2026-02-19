import '../styles/checkout/checkout-header.css'
import { Link } from 'react-router'
export function CheckoutPageHeader({paymentSummary}) {
   if (paymentSummary===null){
    return;
   }
   
  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link  to="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<Link className="return-to-home-link"
               to="/">{(paymentSummary.totalItems)} items</Link>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>
    </>
  )
}