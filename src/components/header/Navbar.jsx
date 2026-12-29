
import React from "react";
import { Link } from "react-router-dom";
import MegaMenu from "./MegaMenu";

function Navbar() {
  return (
    <nav className="main-navigation">
      <div className="navigation-inner">

        <Link to="/" className="navigation-link active">
          HOME
        </Link>

        <Link to="/shop" className="navigation-link">
          SHOP
        </Link>

        <div className="navigation-dropdown">
          <Link to="/shop" className="navigation-link">
            CATEGORIES <span>⌄</span>
          </Link>
          <MegaMenu />
        </div>

        <Link to="/about" className="navigation-link">
          ABOUT US
        </Link>

        <Link to="/blog" className="navigation-link">
          BLOG
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
