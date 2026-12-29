import "./TrustFeatures.css";
import React from "react";
import {
  FaTruck,
  FaAward,
  FaHandSparkles
} from "react-icons/fa";

const features = [
  {
    icon: <FaTruck />,
    title: "Free Shipping",
    subtitle: "Safe delivery across India"
  },
  {
    icon: <FaAward />,
    title: "Authentic Craftsmanship",
    subtitle: "Traditional metal artistry"
  },
  {
    icon: <FaHandSparkles />,
    title: "Handcrafted",
    subtitle: "Made with passion and care"
  }
];

function TrustFeatures() {
  return (
    <section className="trust-section container-fluid px-4">
      <div className="row g-0">
        {features.map((item, index) => (
          <div className="col-md-4" key={index}>
            <div className="trust-item">
              <div className="trust-icon">
                {item.icon}
              </div>

              <div>
                <h5>{item.title}</h5>
                <p>{item.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustFeatures;
