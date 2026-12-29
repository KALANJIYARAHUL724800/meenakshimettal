
import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./HeroBanner.css";

const slides = [
  {
    image: "https://vedabrass.com/static/front/images/categories/idols.jpg",
    title: "Let the celebration",
    highlight: "begins with lighting",
    subtitle: "Discover our traditional brass collections."
  },
  {
    image: "https://vishalakshi.store/assets/images/hero/hero-20260322-129dcfacca51.jpg",
    title: "Tradition meets",
    highlight: "timeless elegance",
    subtitle: "Bring beautiful handcrafted idols into your home."
  },
  {
    image: "https://vedanshcraft.com/cdn/shop/files/2E9A4494.jpg?v=1682941428",
    title: "Illuminate your home",
    highlight: "with divine beauty",
    subtitle: "Explore our exclusive brass collections."
  }
];

function HeroBanner() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-slider">

        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${current === index ? "active" : ""}`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>
                  {slide.title}
                  <span>{slide.highlight}</span>
                </h1>

                <p>{slide.subtitle}</p>

                <a href="/shop" className="hero-button">
                  EXPLORE COLLECTION
                </a>
              </div>
            </div>
          </div>
        ))}

        <button className="hero-arrow hero-prev"
          onClick={previousSlide}>
          <FaChevronLeft />
        </button>

        <button className="hero-arrow hero-next"
          onClick={nextSlide}>
          <FaChevronRight />
        </button>

        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={current === index ? "active" : ""}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default HeroBanner;
