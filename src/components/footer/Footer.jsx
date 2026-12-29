
import React from "react";
import {
  FaHome,
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaInstagram,
  FaYoutube,
  FaChevronUp
} from "react-icons/fa";
import "./Footer.css";

const stores = [
  {
    name: "RL HANDICRAFTS VILAKKUKADAI | PORUR",
    address: "No.5 Ramakrishna Main Road, Karambakkam, Porur, Chennai - 600116, Tamil Nadu, India",
    phone: "082483 75030",
    email: "support@vilakkukadai.com"
  },
  {
    name: "RL HANDICRAFTS VILAKKUKADAI | THE TALE OF KANCHI",
    address: "NO.30 Nadu street Sheikpet Kanchipuram 631501",
    phone: "093448 25493",
    email: "support@vilakkukadai.com"
  },
  {
    name: "RL HANDICRAFTS VILAKKUKADAI | KOVILAMBAKKAM",
    address: "No. 4/889, 200 Feet Radial Road, S. Kolathur, Viduthalai Nagar, Kovilambakkam, Tambaram, Chennai - 600129, Tamil Nadu"
  }
];

const information = [
  "Vision And Mission",
  "Return Policy",
  "Shipping Policy",
  "Cancellation Policy",
  "Privacy Policy",
  "Terms And Conditions"
];

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">

        {/* STORE LOCATIONS */}
        <div className="footer-column store-column">
          {stores.map((store, index) => (
            <div className="footer-store" key={index}>
              <h3>{store.name}</h3>

              <p>
                <FaHome />
                <span>{store.address}</span>
              </p>

              {store.phone && (
                <p>
                  <FaPhone />
                  <a href={`tel:${store.phone}`}>
                    {store.phone}
                  </a>
                </p>
              )}

              {store.email && (
                <p>
                  <FaEnvelope />
                  <a href={`mailto:${store.email}`}>
                    {store.email}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* INFORMATION */}
        <div className="footer-column">
          <h3 className="footer-title">INFORMATION</h3>

          <ul className="footer-links">
            {information.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-column">
          <h3 className="footer-title">SUPPORT</h3>

          <ul className="footer-links">
            <li><a href="#">FAQ</a></li>
            <li><a href="#">NA- Google Map</a></li>
          </ul>

          <div className="language-section">
            <h3 className="footer-title">
              SELECT YOUR LANGUAGE
            </h3>

            <select defaultValue="English">
              <option value="English">English</option>
              <option value="Tamil">Tamil</option>
            </select>
          </div>
        </div>

        {/* RECAPTCHA AND SOCIAL */}
        <div className="footer-column">
          <h3 className="footer-title">
            PROTECTED BY RECAPTCHA
          </h3>

          <p className="recaptcha-text">
            This site is protected by reCAPTCHA and the Google
            Privacy Policy and Terms of Service apply.
          </p>

          <div className="footer-socials">
            <a href="#" className="facebook" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" className="whatsapp" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>

            <a href="#" className="telegram" aria-label="Telegram">
              <FaTelegramPlane />
            </a>

            <a href="#" className="instagram" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" className="youtube" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      <button
        className="footer-back-top"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: "smooth"
        })}
        aria-label="Back to top"
      >
        <FaChevronUp />
      </button>
    </footer>
  );
}

export default Footer;
