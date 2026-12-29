
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaEye
} from "react-icons/fa";

import { useCart } from "../../context/CartContext";

const products = [
  {
    id: 1,
    name: "Brass Mayura Peacock Vilakku",
    category: "Vilakku",
    price: 2199,
    oldPrice: 2750,
    discount: 20,
    image: "https://www.cultureshoppe.com/cdn/shop/files/Gemini_Generated_Image_5dwbwx5dwbwx5dwb.png?v=1775549832",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Traditional Brass Annam Vilakku",
    category: "Vilakku",
    price: 1610,
    oldPrice: 2015,
    discount: 20,
    image: "https://assetsvilva.blr1.cdn.digitaloceanspaces.com/ecomsaas/redisapi/M13MHS060824/uploads/1zPFJGwUJWXUWq9lyFQUX9YSh06jwkAoSQOx3jSm.webp",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Brass Ashtalakshmi Pooja Diya",
    category: "Pooja Items",
    price: 1250,
    oldPrice: 1550,
    discount: 19,
    image: "https://i.etsystatic.com/27626002/r/il/7a05b5/3324554574/il_fullxfull.3324554574_cklu.jpg",
    tag: "New"
  },
  {
    id: 4,
    name: "Brass Balaji Decorative Idol",
    category: "Idols",
    price: 3725,
    oldPrice: 4470,
    discount: 17,
    image: "https://vedanshcraft.com/cdn/shop/products/2E9A0560.jpg?crop=center&height=500&v=1681219344&width=600",
    tag: "Featured"
  },
  {
    id: 5,
    name: "Brass Mayur Standing Lamp",
    category: "Vilakku",
    price: 3250,
    oldPrice: 3900,
    discount: 17,
    image: "https://assets.wfcdn.com/im/19662321/resize-h800-w800%5Ecompr-r85/3974/397492631/Handmade%2B39%22%2BMayur%2BLamp%2BBrass%2BSculpture%2Bfrom%2BSouth%2BIndia%2B%E2%80%93%2BNila%2BVilakku%2BColumn%2C%2BPeacock%2BMotif%2C%2BPremium%2BRitual%2BAccent%2Bfor%2BTemples%2C%2BGardens%2B%26%2BLarge%2BD%C3%A9cor.jpg"
  },
  {
    id: 6,
    name: "Brass Kamakshi Vilakku",
    category: "Pooja Items",
    price: 2850,
    oldPrice: 3400,
    discount: 16,
    image: "https://sacredneeds.com/cdn/shop/files/SN01582.jpg?v=1729386297&width=1445"
  }
];

function ProductGrid({ selectedCategory, search, sort }) {

  const [wishlist, setWishlist] = useState([]);

  const { addToCart, cartCount } = useCart();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;

  }, [selectedCategory, search, sort]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  return (
    <section className="product-grid-section">

      <div className="product-results-heading">

        <p>
          Showing <strong>{filteredProducts.length}</strong> products
        </p>

        <span>
          Wishlist: {wishlist.length} | Cart: {cartCount}
        </span>

      </div>

      <div className="product-grid">

        {filteredProducts.map((product) => (

          <article className="shop-product-card" key={product.id}>

            <div className="product-image-wrap">

              {product.tag && (
                <span className="product-tag">
                  {product.tag}
                </span>
              )}

              <button
                className={`wishlist-btn ${
                  wishlist.includes(product.id) ? "wish-active" : ""
                }`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Add to wishlist"
              >
                <FaHeart />
              </button>

              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />
              </Link>

              <Link
                to={`/product/${product.id}`}
                className="quick-view"
              >
                <FaEye /> Quick View
              </Link>

            </div>

            <div className="product-card-info">

              <small>{product.category}</small>

              <Link
                to={`/product/${product.id}`}
                className="product-title"
              >
                {product.name}
              </Link>

              <div className="product-price">

                <strong>
                  ₹{product.price.toLocaleString("en-IN")}
                </strong>

                <del>
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </del>

                <span>{product.discount}% OFF</span>

              </div>

              <button
                className="add-cart-btn"
                onClick={() => handleAddToCart(product)}
              >
                <FaShoppingCart /> ADD TO CART
              </button>

            </div>

          </article>

        ))}

      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try another category or search keyword.</p>
        </div>
      )}

    </section>
  );
}

export default ProductGrid;
