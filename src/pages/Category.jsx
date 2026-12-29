import React from "react";
import { useParams } from "react-router-dom";

function Category() {
  const { slug } = useParams();

  return (
    <div className="container py-5">
      <h1>Category: {slug}</h1>
    </div>
  );
}

export default Category;