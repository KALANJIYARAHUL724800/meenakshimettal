
import React from "react";
import { FaChevronRight } from "react-icons/fa";

const categories = [
  "All",
  "Accessories",
  "Emporium Collection",
  "Home Decor",
  "Idols",
  "Kitchen Products",
  "Pooja Items",
  "Return Gifts",
  "Special Collections",
  "Varahi",
  "Vilakku"
];

function ShopSidebar({ selectedCategory, setSelectedCategory }) {
  return (
    <aside className="shop-sidebar">

      <h3>PRODUCT CATEGORIES</h3>

      <div className="sidebar-category-list">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category ? "selected" : ""
            }
            onClick={() => setSelectedCategory(category)}
          >
            <span>{category}</span>
            <FaChevronRight />
          </button>
        ))}
      </div>

      <div className="sidebar-info">
        <h4>Traditional Craftsmanship</h4>
        <p>Beautifully handcrafted collections for your home and pooja room.</p>
      </div>

    </aside>
  );
}

export default ShopSidebar;
