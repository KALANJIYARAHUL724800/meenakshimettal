
import React from "react";

function TopBar() {
  return (
    <div className="top-announcement">
      <div className="announcement-left">
        FREE SHIPPING ACROSS INDIA <span>◆</span> SHIPS WORLDWIDE
      </div>

      <div className="announcement-right">
        <span>WELCOME TO VILAKKUKADAI!</span>
        <a href="/contact">CONTACT US</a>
        <select aria-label="Select language" defaultValue="English">
          <option>English</option>
          <option>Tamil</option>
        </select>
      </div>
    </div>
  );
}

export default TopBar;
