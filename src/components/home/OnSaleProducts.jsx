
import React from "react";
import { Link } from "react-router-dom";
import { FaFire, FaHeart, FaShoppingCart } from "react-icons/fa";
import "./OnSaleProducts.css";

const saleProducts = [
  {
    id: 5,
    name: "Antique Brass Deepam",
    price: 1499,
    oldPrice: 2199,
    image: "/images/brass-deepam.jpg"
  },
  {
    id: 6,
    name: "Brass Standing Ganesha",
    price: 2799,
    oldPrice: 3999,
    image: "/images/standing-ganesha.jpg"
  },
  {
    id: 7,
    name: "Traditional Annapakshi Vilakku",
    price: 1899,
    oldPrice: 2599,
    image: "/images/annapakshi.jpg"
  },
  {
    id: 8,
    name: "Brass Lakshmi Statue",
    price: 3299,
    oldPrice: 4499,
    image: "/images/brass-lakshmi.jpg"
  }
];

function OnSaleProducts() {
  return (
    <section className="onsale-section">
      <div className="container-fluid px-4">

        <div className="onsale-heading">
          <span className="sale-label">
            <FaFire /> SPECIAL OFFERS
          </span>
          <h2>On Sale</h2>
          <p>Beautiful Collections at Special Prices</p>
        </div>

        <div className="row g-3">
          {saleProducts.map(product => {
            const discount = Math.round(
              ((product.oldPrice - product.price) /
                product.oldPrice) * 100
            );

            return (
              <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <div className="onsale-card">

                  <div className="onsale-image">
                    <span className="discount-badge">
                      {discount}% OFF
                    </span>

                    <button
                      className="onsale-heart"
                      aria-label="Add to wishlist"
                    >
                      <FaHeart />
                    </button>

                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </Link>
                  </div>

                  <div className="onsale-details">
                    <Link
                      to={`/product/${product.id}`}
                      className="onsale-name"
                    >
                      {product.name}
                    </Link>

                    <div className="onsale-prices">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>
                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>
                    </div>

                    <button className="onsale-cart">
                      <FaShoppingCart /> ADD TO CART
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default OnSaleProducts;
