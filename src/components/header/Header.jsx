
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaShoppingBag,
  FaBars
} from "react-icons/fa";

import TopBar from "./TopBar";
import Navbar from "./Navbar";
import { useCart } from "../../context/CartContext";
import "./Header.css";

function Header() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const navigate = useNavigate();
  const { cartCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search)}`);
    } else {
      navigate("/shop");
    }
  };

  return (
    <header className="site-header">

      <TopBar />

      <div className="main-header">
        <div className="main-header-inner">

          <Link to="/" className="brand-logo">
            <span className="lamp-symbol">🪔</span>
            <span className="brand-name">
              <strong>Vilakkukadai</strong>
              <small>Light your life!</small>
            </span>
          </Link>

          <form className="search-container" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search for products, categories, brands, sku..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All Categories</option>
              <option>Accessories</option>
              <option>Home Decor</option>
              <option>Idols</option>
              <option>Pooja Items</option>
              <option>Vilakku</option>
            </select>

            <button type="submit" aria-label="Search">
              <FaSearch />
            </button>
          </form>

          <Link to="/login" className="signin-box">
            <FaUser />
            <span>
              <small>HELLO,</small>
              <strong>SIGN IN</strong>
            </span>
          </Link>

          <Link to="/cart" className="cart-circle">
            <FaShoppingBag />

            <span className="cart-count">
              {cartCount}
            </span>
          </Link>

          <div className="mobile-header-menu">
            <FaBars />
          </div>

        </div>
      </div>

      <Navbar />

    </header>
  );
}

export default Header;
