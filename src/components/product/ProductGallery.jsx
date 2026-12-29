
import React, { useState } from "react";

function ProductGallery({ images = [], productName = "Product" }) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return <div>No product images available</div>;
  }

  return (
    <div className="product-gallery">

      <div className="main-product-image">
        <img
          src={images[activeImage]}
          alt={productName}
        />
      </div>

      <div className="product-thumbnails">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${productName} ${index + 1}`}
            className={activeImage === index ? "active" : ""}
            onClick={() => setActiveImage(index)}
          />
        ))}
      </div>

    </div>
  );
}

export default ProductGallery;
