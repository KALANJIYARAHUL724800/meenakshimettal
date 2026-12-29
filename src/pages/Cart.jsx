
import React from "react";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, addToCart, removeFromCart, cartTotal } = useCart();

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      removeFromCart(item.id);
      addToCart(item, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  return (
    <div className="cart-page container py-5">

      <h1>Shopping Cart</h1>
      <p>Review your selected products</p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Explore our beautiful collections.</p>
          <Link to="/shop" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-layout">

            <div className="cart-products">

              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="cart-quantity">
                      <button onClick={() => decreaseQuantity(item)}>
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => addToCart(item, 1)}>
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    <strong>
                      ₹{item.price * item.quantity}
                    </strong>

                    <button
                      className="remove-cart"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>

                </div>
              ))}

            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div>
                <span>Subtotal</span>
                <strong>₹{cartTotal}</strong>
              </div>

              <div>
                <span>Shipping</span>
                <strong>Calculated at checkout</strong>
              </div>

              <hr />

              <div className="cart-grand-total">
                <span>Total</span>
                <strong>₹{cartTotal}</strong>
              </div>

              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>

              <Link to="/shop" className="continue-link">
                Continue Shopping
              </Link>
            </div>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
