import React from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  return <div className="container py-5"><h1>Product: {id}</h1></div>;
}

export default ProductDetails;