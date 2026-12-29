
import React from "react";
import { Link } from "react-router-dom";
import "./ShopByCategory.css";

const categories = [
  {
    name: "Vilakku",
    image: "/images/category-vilakku.jpg",
    slug: "vilakku"
  },
  {
    name: "God Idols",
    image: "/images/category-idols.jpg",
    slug: "idols"
  },
  {
    name: "Pooja Items",
    image: "/images/category-pooja.jpg",
    slug: "pooja-items"
  },
  {
    name: "Home Decor",
    image: "/images/category-decor.jpg",
    slug: "home-decor"
  },
  {
    name: "Brass Accessories",
    image: "/images/category-accessories.jpg",
    slug: "accessories"
  },
  {
    name: "Panchaloha",
    image: "/images/category-panchaloha.jpg",
    slug: "panchaloha"
  }
];

function ShopByCategory() {
  return (
    <section className="shop-category-section">
      <div className="container-fluid px-4">

        <div className="category-heading">
          <h2>Shop By Category</h2>
          <span></span>
          <p>Explore Our Traditional Collections</p>
        </div>

        <div className="row g-3">
          {categories.map((category) => (
            <div
              className="col-6 col-md-4 col-lg-2"
              key={category.slug}
            >
              <Link
                to={`/category/${category.slug}`}
                className="category-card"
              >
                <img
                  src={category.image}
                  alt={category.name}
                />

                <div className="category-overlay">
                  <h5>{category.name}</h5>
                  <span>EXPLORE COLLECTION</span>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ShopByCategory;
