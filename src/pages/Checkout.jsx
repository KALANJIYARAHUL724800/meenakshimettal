
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <Link to="/shop">Continue Shopping</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order details submitted successfully!");
  };

  return (
    <div className="checkout-page container">

      <h1>Checkout</h1>
      <p>Complete your details to place your order.</p>

      <div className="checkout-layout">

        <form className="checkout-form" onSubmit={handleSubmit}>

          <h2>Billing Details</h2>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            required
          />

          <label>Address</label>
          <textarea placeholder="House number, street address" required />

          <div className="checkout-two-fields">
            <div>
              <label>City</label>
              <input type="text" required />
            </div>

            <div>
              <label>PIN Code</label>
              <input
                type="text"
                pattern="[0-9]{6}"
                required
              />
            </div>
          </div>

          <label>State</label>
          <input type="text" required />

          <h2>Payment Method</h2>

          <label className="payment-option">
            <input type="radio" name="payment" value="cod" defaultChecked />
            Cash on Delivery
          </label>

          <label className="payment-option">
            <input type="radio" name="payment" value="online" />
            Online Payment
          </label>

          <button type="submit" className="place-order-btn">
            PLACE ORDER
          </button>

        </form>

        <div className="checkout-summary">

          <h2>Your Order</h2>

          {cartItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
            </div>
          ))}

          <hr />

          <div className="checkout-total">
            <span>Subtotal</span>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>

          <div className="checkout-total">
            <span>Shipping</span>
            <strong>Calculated separately</strong>
          </div>

          <hr />

          <div className="checkout-total grand-total">
            <span>Total</span>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;
