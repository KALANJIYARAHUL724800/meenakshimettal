import "./CategorySection.css";
import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaOm,
  FaFire,
  FaGem,
  FaPrayingHands,
  FaLandmark,
  FaGift
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "Panchaloha Silai",
    subtitle: "Traditional Divine Sculptures",
    icon: <FaOm />,
    image: "/images/panchaloha.jpg"
  },
  {
    id: 2,
    name: "Brass Vilakku",
    subtitle: "Beautiful Traditional Lamps",
    icon: <FaFire />,
    image: "/images/brass-vilakku.jpg"
  },
  {
    id: 3,
    name: "Silver Items",
    subtitle: "Premium Silver Collections",
    icon: <FaGem />,
    image: "/images/silver-items.jpg"
  },
  {
    id: 4,
    name: "Pooja Items",
    subtitle: "Sacred Pooja Essentials",
    icon: <FaPrayingHands />,
    image: "/images/pooja-items.jpg"
  },
  {
    id: 5,
    name: "Temple Sculptures",
    subtitle: "Artistic Temple Creations",
    icon: <FaLandmark />,
    image: "/images/temple-sculptures.jpg"
  },
  {
    id: 6,
    name: "Gift Collections",
    subtitle: "Special Gifts for Everyone",
    icon: <FaGift />,
    image: "/images/gift-collections.jpg"
  }
];

function CategorySection() {
  return (
    <section className="category-section">
      <div className="container">

        <div className="category-heading">
          <span className="category-label">
            OUR COLLECTIONS
          </span>

          <h2>
            Explore Our <span>Categories</span>
          </h2>

          <p>
            Discover timeless craftsmanship and traditional
            divine collections made with devotion and care.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/category/${category.id}`}
              className="category-card"
              key={category.id}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                />

                <div className="category-overlay">
                  <span className="category-icon">
                    {category.icon}
                  </span>

                  <div>
                    <h3>{category.name}</h3>
                    <p>{category.subtitle}</p>
                  </div>

                  <span className="category-arrow">
                    <FaArrowRight />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategorySection;
