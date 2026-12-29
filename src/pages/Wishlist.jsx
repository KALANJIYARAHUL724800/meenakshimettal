
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrash, FaShoppingCart } from "react-icons/fa";

function Wishlist() {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "Brass Mayura Peacock Vilakku",
      price: 2199,
      image: "/images/peacock-vilakku.jpg"
    },
    {
      id: 2,
      name: "Panchaloha Ganesha Statue",
      price: 3499,
      image: "/images/ganesha.jpg"
    },
    {
      id: 3,
      name: "Brass Lakshmi Vilakku",
      price: 1899,
      image: "/images/lakshmi-vilakku.jpg"
    }
  ]);

  const removeItem = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <FaHeart size={35} color="#C99A45" />
        <h2 className="fw-bold mt-2">My Wishlist</h2>
        <p className="text-muted">
          Your favourite traditional collections.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-5">
          <FaHeart size={50} color="#ccc" />
          <h4 className="mt-3">Your Wishlist is Empty</h4>
          <p className="text-muted">
            Start exploring our beautiful collections.
          </p>
          <Link to="/shop" className="btn btn-dark">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {wishlist.map(item => (
            <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{
                    height: "250px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body">
                  <h5 className="fw-bold">{item.name}</h5>

                  <h5 style={{ color: "#C99A45" }}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </h5>

                  <div className="d-flex gap-2 mt-3">
                    <Link
                      to={`/product/${item.id}`}
                      className="btn btn-dark flex-grow-1"
                    >
                      <FaShoppingCart className="me-2" />
                      View Product
                    </Link>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
