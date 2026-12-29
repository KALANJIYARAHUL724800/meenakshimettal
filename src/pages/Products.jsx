
import React from "react";
import ProductGrid from "../components/product/ProductGrid";

const products = [
  {
    id: 1,
    name: "Lord Ganesha Panchaloha Idol",
    category: "Panchaloha",
    price: 2500,
    oldPrice: 3000,
    image: "/images/ganesha.jpg",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Lord Murugan Idol",
    category: "Panchaloha",
    price: 3500,
    image: "/images/murugan.jpg",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Lord Shiva Idol",
    category: "Panchaloha",
    price: 4500,
    image: "/images/shiva.jpg",
  },
  {
    id: 4,
    name: "Meenakshi Amman Idol",
    category: "Panchaloha",
    price: 5000,
    image: "/images/meenakshi.jpg",
  },
];

function Products() {
  const handleAddToCart = (product) => {
    alert(product.name + " added to cart!");
  };

  return (
    <div className="products-page container">
      <h1>Our Collections</h1>
      <p>Explore our handcrafted Panchaloha collections.</p>

      <ProductGrid
        products={products}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default Products;
