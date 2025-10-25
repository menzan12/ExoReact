import React from "react";
import product from "../product";

function Price() {
  return <h4 className="text-success">Prix : {product.price} €</h4>;
}

export default Price;
