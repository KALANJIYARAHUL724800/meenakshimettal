import React from "react";
import { Link } from "react-router-dom";

const orders = [
  {
    id: "AIM1001",
    date: "29 Dec 2026",
    product: "Brass Mayura Peacock Vilakku",
    price: 2199,
    status: "Delivered",
  },
  {
    id: "AIM1002",
    date: "28 Dec 2026",
    product: "Panchaloha Ganesha Statue",
    price: 3499,
    status: "Processing",
  },
];

function OrderHistory() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Orders</h2>

      {orders.map((order) => (
        <div className="card shadow-sm mb-3 p-3" key={order.id}>
          <div className="d-flex justify-content-between flex-wrap">
            <div>
              <h5>Order #{order.id}</h5>
              <p className="text-muted">{order.date}</p>
              <p>{order.product}</p>
              <h6>₹{order.price}</h6>
            </div>

            <div className="text-end">
              <span className={`badge ${
                order.status === "Delivered"
                  ? "bg-success"
                  : "bg-warning text-dark"
              }`}>
                {order.status}
              </span>
            </div>
          </div>
        </div>
      ))}

      <Link to="/" className="btn btn-dark mt-3">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderHistory;