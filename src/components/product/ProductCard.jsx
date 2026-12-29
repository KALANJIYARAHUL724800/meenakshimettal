import "./Product.css";
import React from "react";

function ProductCard({ product, onAddToCart, onWishlist, onQuickView }) {
  return (
    <div className="shop-product-card">

      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        {product.tag && (
          <span className="product-tag">{product.tag}</span>
        )}

        <div className="product-card-actions">
          <button onClick={() => onWishlist?.(product)}>
            ♡
          </button>

          <button onClick={() => onQuickView?.(product)}>
            👁
          </button>
        </div>
      </div>

      <div className="product-card-info">
        <p className="product-category">{product.category}</p>

        <h3 className="product-title">{product.name}</h3>

        <div className="product-price">
          <span>₹{product.price}</span>

          {product.oldPrice && (
            <del>₹{product.oldPrice}</del>
          )}
        </div>

        <button
          className="add-cart-btn"
          onClick={() => onAddToCart?.(product)}
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
