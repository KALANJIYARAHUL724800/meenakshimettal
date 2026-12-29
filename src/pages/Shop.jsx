
import React, { useState } from "react";
import ShopBanner from "../components/shop/ShopBanner";
import ShopSidebar from "../components/shop/ShopSidebar";
import ProductGrid from "../components/shop/ProductGrid";
import "../components/shop/Shop.css";

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  return (
    <main className="shop-page">
      <ShopBanner />

      <div className="shop-container">

        <div className="shop-heading">
          <div>
            <h2>Our Collections</h2>
            <p>Discover traditional craftsmanship and timeless beauty.</p>
          </div>

          <div className="shop-toolbar">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Default Sorting</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="shop-layout">

          <ShopSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <ProductGrid
            selectedCategory={selectedCategory}
            search={search}
            sort={sort}
          />

        </div>
      </div>
    </main>
  );
}

export default Shop;
