
import React from "react";
import { Link } from "react-router-dom";

function ShopBanner() {
  return (
    <section className="shop-banner">
      <div className="shop-banner-content">
        <p>VILAKKUKADAI COLLECTIONS</p>
        <h1>Shop All Products</h1>
        <div className="shop-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Shop</span>
        </div>
      </div>
    </section>
  );
}

export default ShopBanner;
