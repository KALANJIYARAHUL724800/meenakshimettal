
import React from "react";
import ProductCard from "./ProductCard";

function ProductGrid({
  products = [],
  onAddToCart,
  onWishlist,
  onQuickView,
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onWishlist={onWishlist}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
