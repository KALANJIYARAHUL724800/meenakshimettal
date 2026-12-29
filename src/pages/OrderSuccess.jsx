
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";
import "./OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state;

  return (
    <div className="order-success-page">

      <div className="success-card">

        <FaCheckCircle className="success-icon" />

        <h1>Thank You!</h1>

        <h2>Your Order Has Been Placed</h2>

        <p>
          Thank you for shopping with Vilakkukadai.
          We appreciate your purchase!
        </p>

        {order && (
          <div className="success-order-details">
            <p>
              Order ID: <strong>{order.orderId}</strong>
            </p>

            <p>
              Total Amount: <strong>₹{order.total}</strong>
            </p>
          </div>
        )}

        <Link to="/shop" className="success-shop-btn">
          <FaShoppingBag /> Continue Shopping
        </Link>

      </div>

    </div>
  );
}

export default OrderSuccess;
