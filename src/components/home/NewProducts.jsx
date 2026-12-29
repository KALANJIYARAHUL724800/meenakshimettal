
import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import "./NewProducts.css";

const products = [
  {
    id: 1,
    name: "Brass Mayura Peacock Vilakku",
    price: 2199,
    oldPrice: 2750,
    image: "/images/peacock-vilakku.jpg"
  },
  {
    id: 2,
    name: "Traditional Brass Ganesha",
    price: 3499,
    oldPrice: 4200,
    image: "/images/ganesha.jpg"
  },
  {
    id: 3,
    name: "Antique Brass Lakshmi Vilakku",
    price: 1899,
    oldPrice: 2400,
    image: "/images/lakshmi-vilakku.jpg"
  },
  {
    id: 4,
    name: "Panchaloha Natarajar Statue",
    price: 4999,
    oldPrice: 5999,
    image: "/images/natarajar.jpg"
  }
];

function NewProducts() {
  return (
    <section className="new-products-section">
      <div className="container-fluid px-4">

        <div className="new-products-heading">
          <h2>New Products</h2>
          <span></span>
          <p>Discover Our Latest Collections</p>
        </div>

        <div className="row g-3">
          {products.map((product) => {
            const discount = Math.round(
              ((product.oldPrice - product.price) /
                product.oldPrice) * 100
            );

            return (
              <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <div className="new-product-card">

                  <div className="new-product-image">
                    <span className="new-badge">NEW</span>

                    <button className="wishlist-btn" aria-label="Add to wishlist">
                      <FaHeart />
                    </button>

                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>
                  </div>

                  <div className="new-product-info">
                    <Link
                      to={`/product/${product.id}`}
                      className="product-name"
                    >
                      {product.name}
                    </Link>

                    <div className="product-pricing">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>

                      <span>{discount}% OFF</span>
                    </div>

                    <button className="add-cart-btn">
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

export default NewProducts;
