
import React from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {open && (
        <div className="mobile-menu-panel">
          {[
            ["Home", "/"],
            ["Shop All Products", "/shop"],
            ["Brass Lamps", "/shop"],
            ["Brass Idols", "/shop"],
            ["Pooja Items", "/shop"],
            ["About Us", "/shop"],
            ["Contact", "/shop"]
          ].map(([name, path]) => (
            <Link key={name} to={path} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default MobileMenu;
