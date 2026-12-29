
import React from "react";
import {
  FaHeart,
  FaShoppingCart,
  FaEye,
  FaStar
} from "react-icons/fa";
import "./FeaturedProducts.css";

const products = [
  {
    id: 1,
    name: "Brass Mayura Peacock Vilakku",
    category: "Brass Vilakku",
    price: 2199,
    oldPrice: 2750,
    image: "/images/brass-mayura.jpg"
  },
  {
    id: 2,
    name: "Lord Ganesha Panchaloha Idol",
    category: "Panchaloha",
    price: 3499,
    oldPrice: 4200,
    image: "/images/ganesha-idol.jpg"
  },
  {
    id: 3,
    name: "Traditional Brass Diya",
    category: "Pooja Items",
    price: 1299,
    oldPrice: 1599,
    image: "/images/brass-diya.jpg"
  },
  {
    id: 4,
    name: "Lakshmi Brass Statue",
    category: "God Idols",
    price: 2899,
    oldPrice: 3500,
    image: "/images/lakshmi-idol.jpg"
  }
];

function FeaturedProducts() {
  return (
    <section className="featured-section">
      <div className="container">

        <div className="featured-heading">
          <span>HANDPICKED COLLECTION</span>
          <h2>Featured <b>Products</b></h2>
          <p>
            Explore our exclusive collection of traditional
            handcrafted masterpieces.
          </p>
        </div>

        <div className="featured-grid">
          {products.map((product) => (
            <div className="featured-card" key={product.id}>

              <div className="featured-image">
                <img src={product.image} alt={product.name} />

                <span className="discount-badge">
                  OFFER
                </span>

                <div className="featured-actions">
                  <button aria-label="Add to wishlist">
                    <FaHeart />
                  </button>
                  <button aria-label="Quick view">
                    <FaEye />
                  </button>
                </div>
              </div>

              <div className="featured-info">
                <span className="featured-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="featured-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                </div>

                <div className="featured-price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>

                <button className="add-cart-btn">
                  <FaShoppingCart />
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;
