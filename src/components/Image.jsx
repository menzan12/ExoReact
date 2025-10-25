import React from "react";
import product from "../product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="img-fluid rounded shadow mb-3"
      style={{ maxHeight: "250px", objectFit: "cover" }}
    />
  );
}

export default Image;
