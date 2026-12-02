import React, { useContext } from 'react'
import './Cart.css'
import { food_list } from '../../assets/frontend_assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom'

function Cart() {

  const navigate = useNavigate();
  const {cartItems,food_list,removeFromCart,calculateTotal} = useContext(StoreContext)

  return (
    <div className='cart'>
      <div className="cart-items">
      <div className="cart-items-title">
        <p>Items</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <br />
      <hr />
      
      {food_list.map((item,index)=>{
        if (cartItems[item._id]>0) {
          return(
            <div>

                <div className="cart-items-title cart-items-item" key={item._id}>

                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={()=>removeFromCart(item._id)} className='cross'>x</p>
                </div>

                <hr />
            </div>
          )
        }
      })}
      </div>

      <div className="cart-bottom">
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
          <button onClick={()=>navigate('/order')}>
          PROCEED TO CHECKOUT
        </button>
        </div>
        <div className="cart-promocode">
          <div className='name'>
            <p>If you have a promo code, Enter it here</p> 
            <div className="cart-promocode-input">
              <input type="text" placeholder='promo code'/>
            <button>
              submit
            </button>
            </div>
          </div>  
        </div>
      </div>
    </div>
  )
}

export default Cart