
import React from "react";
import QuantitySelector from "./QuantitySelector";

function ProductInfo({
  product,
  quantity,
  setQuantity,
  onAddToCart,
}) {
  if (!product) return null;

  return (
    <div className="product-info">

      <p className="product-category">
        {product.category}
      </p>

      <h1>{product.name}</h1>

      <div className="product-price">
        ₹{product.price}
        {product.oldPrice && (
          <del> ₹{product.oldPrice}</del>
        )}
      </div>

      <p className="product-description">
        {product.description}
      </p>

      <div className="product-quantity">
        <label>Quantity</label>

        <QuantitySelector
          quantity={quantity}
          setQuantity={setQuantity}
        />
      </div>

      <button
        className="add-cart-btn"
        onClick={() => onAddToCart?.(product, quantity)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductInfo;
