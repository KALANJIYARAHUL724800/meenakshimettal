
import React from "react";
import { Link } from "react-router-dom";


const categories = [
  { name: "Accessories", slug: "accessories" },
  { name: "Emporium Collection", slug: "emporium" },
  { name: "Home Decor", slug: "home-decor" },
  { name: "Idols", slug: "idols" },
  { name: "Kitchen Products", slug: "kitchen-products" },
  { name: "Pooja Items", slug: "pooja-items" },
  { name: "Return Gifts", slug: "return-gifts" },
  { name: "Special Collection", slug: "special-collection" },
  { name: "Varahi", slug: "varahi" },
  { name: "Vilakku", slug: "vilakku" },

  { name: "Panchaloha Idols", slug: "panchaloha-idols" },
  { name: "Brass Idols", slug: "brass-idols" },
  { name: "Bronze Idols", slug: "bronze-idols" },
  { name: "Silver Idols", slug: "silver-idols" },
  { name: "Copper Idols", slug: "copper-idols" },
  { name: "Gold Plated Idols", slug: "gold-plated-idols" },
  { name: "Ganesha Idols", slug: "ganesha-idols" },
  { name: "Lakshmi Idols", slug: "lakshmi-idols" },
  { name: "Murugan Idols", slug: "murugan-idols" },
  { name: "Shiva Idols", slug: "shiva-idols" },
  { name: "Vishnu Idols", slug: "vishnu-idols" },
  { name: "Krishna Idols", slug: "krishna-idols" },
  { name: "Nataraja Idols", slug: "nataraja-idols" },
  { name: "Hanuman Idols", slug: "hanuman-idols" },
  { name: "Sai Baba Idols", slug: "sai-baba-idols" },
  { name: "Buddha Idols", slug: "buddha-idols" },
  { name: "Durga Idols", slug: "durga-idols" },
  { name: "Saraswati Idols", slug: "saraswati-idols" },
  { name: "Ayyappan Idols", slug: "ayyappan-idols" },
  { name: "Navagraha Idols", slug: "navagraha-idols" },

  { name: "Kuthu Vilakku", slug: "kuthu-vilakku" },
  { name: "Annam Vilakku", slug: "annam-vilakku" },
  { name: "Peacock Vilakku", slug: "peacock-vilakku" },
  { name: "Lakshmi Vilakku", slug: "lakshmi-vilakku" },
  { name: "Agal Vilakku", slug: "agal-vilakku" },
  { name: "Hanging Vilakku", slug: "hanging-vilakku" },
  { name: "Deepam Stand", slug: "deepam-stand" },

  { name: "Pooja Bells", slug: "pooja-bells" },
  { name: "Aarti Plates", slug: "aarti-plates" },
  { name: "Pooja Kalash", slug: "pooja-kalash" },
  { name: "Incense Holders", slug: "incense-holders" },
  { name: "Pooja Trays", slug: "pooja-trays" },
  { name: "Temple Accessories", slug: "temple-accessories" },

  { name: "Brass Uruli", slug: "brass-uruli" },
  { name: "Brass Plates", slug: "brass-plates" },
  { name: "Brass Bowls", slug: "brass-bowls" },
  { name: "Brass Tumblers", slug: "brass-tumblers" },
  { name: "Brass Containers", slug: "brass-containers" },
  { name: "Traditional Kitchenware", slug: "traditional-kitchenware" },

  { name: "Wall Decor", slug: "wall-decor" },
  { name: "Decorative Plates", slug: "decorative-plates" },
  { name: "Brass Bells", slug: "brass-bells" },
  { name: "Brass Diyas", slug: "brass-diyas" },
  { name: "Traditional Gifts", slug: "traditional-gifts" },
  { name: "Wedding Gifts", slug: "wedding-gifts" },
  { name: "Housewarming Gifts", slug: "housewarming-gifts" },
  { name: "Corporate Gifts", slug: "corporate-gifts" },
  { name: "Miniature Idols", slug: "miniature-idols" },
  { name: "Custom Made Idols", slug: "custom-made-idols" },
  { name: "Temple Sculptures", slug: "temple-sculptures" },
  { name: "Antique Finish Collection", slug: "antique-finish-collection" }
];


function MegaMenu() {
  return (
    <div className="mega-menu">
      <div className="mega-menu-heading">
        <h3>SHOP BY CATEGORY</h3>
        <Link to="/shop">VIEW ALL →</Link>
      </div>

      <div className="mega-menu-items">
        {categories.map((item) => (
          <Link
            key={item.slug}
            to={`/category/${item.slug}`}
            className="mega-menu-item"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MegaMenu;
