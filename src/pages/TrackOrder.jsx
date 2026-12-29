
import React, { useState } from "react";
import { Link } from "react-router-dom";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);

  const trackOrder = () => {
    if (!orderId.trim()) {
      alert("Please enter your Order ID");
      return;
    }

    // Demo data - later connect Spring Boot API
    if (orderId === "AIM1001") {
      setOrder({
        id: "AIM1001",
        product: "Brass Mayura Peacock Vilakku",
        status: "Shipped",
        date: "29 Dec 2026",
        tracking: "TRK123456"
      });
    } else {
      setOrder(null);
      alert("Order not found!");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card shadow p-4">
            <h2 className="fw-bold text-center mb-3">
              Track Your Order
            </h2>

            <p className="text-muted text-center">
              Enter your Order ID to check delivery status.
            </p>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Order ID (AIM1001)"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />

            <button
              className="btn btn-dark w-100"
              onClick={trackOrder}
            >
              Track Order
            </button>

            {order && (
              <div className="mt-4 border rounded p-3">
                <h5>Order #{order.id}</h5>
                <p>{order.product}</p>
                <p>
                  Status:
                  <span className="badge bg-success ms-2">
                    {order.status}
                  </span>
                </p>
                <p>Order Date: {order.date}</p>
                <p>Tracking ID: {order.tracking}</p>
              </div>
            )}

            <Link to="/" className="btn btn-outline-dark mt-3">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackOrder;
