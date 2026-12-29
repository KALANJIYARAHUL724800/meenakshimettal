
import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import "./BestSellers.css";

const products = [
  {
    id: 5,
    name: "Traditional Brass Kuthu Vilakku",
    price: 2999,
    oldPrice: 3599,
    image: "/images/kuthu-vilakku.jpg",
  },
  {
    id: 6,
    name: "Brass Lakshmi Deepam",
    price: 1799,
    oldPrice: 2299,
    image: "/images/lakshmi-deepam.jpg",
  },
  {
    id: 7,
    name: "Antique Brass Ganesha Idol",
    price: 2499,
    oldPrice: 3199,
    image: "/images/antique-ganesha.jpg",
  },
  {
    id: 8,
    name: "Panchaloha Murugan Statue",
    price: 3999,
    oldPrice: 4599,
    image: "/images/murugan-statue.jpg",
  },
];

function BestSellers() {
  return (
    <section className="best-sellers-section">
      <div className="best-sellers-heading">
        <span>OUR CUSTOMER FAVOURITES</span>
        <h2>Best Sellers</h2>
        <p>Discover the handcrafted creations loved by our customers.</p>
      </div>

      <div className="best-sellers-grid">
        {products.map((product) => (
          <div className="best-seller-card" key={product.id}>
            <div className="best-seller-image">
              <img src={product.image} alt={product.name} />

              <span className="best-seller-tag">BEST SELLER</span>

              <button className="best-seller-wishlist" aria-label="Add to wishlist">
                <FaHeart />
              </button>
            </div>

            <div className="best-seller-info">
              <h3>{product.name}</h3>

              <div className="best-seller-price">
                <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
              </div>

              <Link to={`/product/${product.id}`} className="best-seller-button">
                <FaShoppingCart /> View Product
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="best-sellers-bottom">
        <Link to="/products">Explore All Products</Link>
      </div>
    </section>
  );
}

export default BestSellers;
