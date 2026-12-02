import React, { useContext } from 'react'
import './PlacedOrder.css'
import { StoreContext } from '../../Context/StoreContext'

function PlacedOrder() {

  const {calculateTotal} = useContext(StoreContext)

  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" placeholder='First Name'/>
          <input type="text" placeholder='Last Name'/>
        </div>
        <input type="email" placeholder='Email Address'/>
        <input type="text" placeholder='Street'/>
        <div className="multi-fields">
          <input type="text" placeholder='City'/>
          <input type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input type="text" placeholder='Country'/>
          <input type="text" placeholder='Pincode'/>
        </div>
        <input type="number" placeholder='Contact Number' />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>
            Cart Totals
          </h2>
          <div>
            <div className="cart-total-detail">
            <p>Subtotal</p>
            <p>${calculateTotal()}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>$2</p>
          </div>
          <hr />
          <div className="cart-total-detail">
              <b>Total</b>
              <b>${calculateTotal()>0 ? calculateTotal() + 2 : 0}</b>
          </div>
          </div>
          <button>
          PROCEED TO PAYMENT
        </button>
        </div>
      </div>
    </form>
  )
}

export default PlacedOrder